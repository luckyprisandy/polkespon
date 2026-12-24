/* AVATAR Sanitation Explorer — Inspection Engine (modular, dipakai ulang oleh skenario KL1–KL8)
   Dibangun DI ATAS vrkit.js tanpa mengubahnya: vrkit menyediakan renderer, WebXR, kontroler, panel kanvas, tombol Keluar VR,
   identitas mahasiswa, dan pengiriman nilai (VRKit.submit).
   Skenario = data (KL.registerScenario) + dunia 3D (KL.registerWorld). Lihat sanitasi/docs/ARSITEKTUR.md */
(function(){
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const row=(...b)=>({row:b});
const num=v=>String(v).replace('.',',');

const KL=window.KL={scenarios:{},worlds:{},version:'0.1.0-vertical-slice',V,LS,shuf};
KL.registerScenario=d=>{KL.scenarios[d.id]=d;return d};
KL.registerWorld=(id,builder)=>{KL.worlds[id]=builder};

KL.MODES={explore:['Explore','Jelajah bebas. Informasi akademik dan status setiap objek langsung terbuka. Tanpa nilai.'],
  guided:['Guided','Dipandu: penanda objek yang belum diperiksa, petunjuk instrumen, umpan balik langsung, boleh mencoba ulang. Invisible Hazard tersedia.'],
  practice:['Practice','Tanpa penanda objek. Umpan balik setelah setiap objek dicatat. Invisible Hazard terbuka setelah inspeksi selesai.'],
  assessment:['Assessment','Tanpa penanda, petunjuk, atau umpan balik sampai inspeksi selesai. Nilai dikirim ke rekap dosen.']};
const MODE_SHORT={explore:'jelajah bebas, tanpa nilai',guided:'dipandu, ada petunjuk & umpan balik',practice:'mandiri, umpan balik per objek',assessment:'evaluasi tanpa petunjuk, dinilai'};
const DEF={mode:'guided',stance:'stand',turn:30,showFps:false,quality:'medium',sound:true,labels:true};
KL.settings=Object.assign({},DEF,LS.get('kl_settings',{}));
KL.save=()=>LS.set('kl_settings',KL.settings);
const QUAL={low:{name:'Rendah',pr:1,xr:1.0},medium:{name:'Sedang',pr:1.5,xr:1.15},high:{name:'Tinggi',pr:2,xr:1.3}};

/* ---------- helper teks pada bidang (canvas texture) ---------- */
function textPlane(lines,o={}){const W=o.w||512,H=o.h||128,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const draw=(ls,opt={})=>{const oo=Object.assign({},o,opt);x.clearRect(0,0,W,H);x.fillStyle=oo.bg||'rgba(6,30,36,.88)';x.beginPath();if(x.roundRect)x.roundRect(2,2,W-4,H-4,oo.r||24);else x.rect(2,2,W-4,H-4);x.fill();
    if(oo.border){x.lineWidth=4;x.strokeStyle=oo.border;x.stroke()}
    let y=oo.pad||46;(Array.isArray(ls)?ls:[ls]).forEach((l,i)=>{const big=i===0;x.fillStyle=big?(oo.color||'#effffb'):(oo.sub||'#a8dcd5');x.font=`${big?700:500} ${big?(oo.fs||38):(oo.fs2||28)}px Inter,system-ui,sans-serif`;
      x.textAlign=oo.align||'center';x.fillText(l,oo.align==='left'?28:W/2,y);y+=big?(oo.lh||46):(oo.lh2||34)});t.needsUpdate=true};
  draw(lines);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(o.ww||.4,(o.ww||.4)*H/W),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.userData.redraw=draw;m.renderOrder=o.ro||5;return m}
KL.textPlane=textPlane;

KL.init=function(scId){
  const sc=KL.scenarios[scId];if(!sc)throw new Error('Skenario tidak ada: '+scId);KL.sc=sc;
  const OBJ={};sc.objects.forEach(o=>OBJ[o.id]=o);KL.OBJ=OBJ;
  const K=VRKit.create({id:sc.module,title:'AVATAR Sanitation Explorer',short:'Sanitation Explorer',
    subtitle:`${sc.code} · ${sc.title} · Kesehatan Lingkungan · vertical slice (halaman & dapur)`,
    tag:'Sanitation Explorer',intro:'',accent:'#08b3a6',world:true,env:false,pedestal:false,rotate:false,bg:0x9cc9e0,
    quiz:[],examCount:0,modes:{kl:{pick:true,explode:false,view:()=>view(),onPick:(k,h)=>onPick(k,h),update:(dt,t)=>update(dt,t)}}});
  KL.K=K;const {S,cam,rig,R}=K;
  S.children.forEach(o=>{if(o.isMesh&&o!==K.panel&&o.geometry&&o.geometry.type==='CircleGeometry')o.visible=false});
  K.logo3d&&(K.logo3d.visible=false);
  applyQuality();
  const tipEl=document.getElementById('vk-tip');if(tipEl)tipEl.textContent='Seret untuk menoleh · roda mouse / W-S untuk maju-mundur · klik lingkaran lantai untuk teleport · klik objek untuk inspeksi';

  /* panel = Inspection Tablet; selalu di depan geometri */
  K.panel.material.depthTest=false;K.panel.renderOrder=50;
  const hud=textPlane(['',''],{w:1024,h:150,ww:.72,fs:34,fs2:27,lh:48,pad:52,align:'left',bg:'rgba(4,26,30,.9)',border:'#1aa39f'});
  hud.position.set(0,.52,0);K.panel.add(hud);hud.material.depthTest=false;hud.renderOrder=51;KL._hud={mesh:hud,last:''};

  /* fade (bola hitam di kepala) untuk teleport — tanpa gerak kamera berkelanjutan */
  const fadeM=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0,side:THREE.BackSide,depthTest:false,depthWrite:false});
  const fade=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),fadeM);fade.renderOrder=999;fade.visible=false;cam.add(fade);
  KL._fade={m:fadeM,mesh:fade,a:0,target:0,cb:null,dur:.2};

  /* label nama objek saat disorot (sama untuk objek normal & bermasalah: bukan petunjuk jawaban) */
  const hov=textPlane(['',''],{w:768,h:96,ww:.5,fs:40,pad:62,bg:'rgba(6,30,36,.9)',border:'#bcdc12'});hov.material.depthTest=false;hov.renderOrder=40;hov.visible=false;S.add(hov);KL._hov={mesh:hov,key:null};

  /* penempatan panel: mengikuti arah kepala dengan malas (seperti Human Journey) */
  const head=V(0,0,0),fwd=V(0,0,0);let uiYaw=null;
  const headYaw=()=>{cam.getWorldDirection(fwd);return Math.atan2(-fwd.x,-fwd.z)};
  K.placeUI=force=>{const p=K.panel;cam.getWorldPosition(head);const yaw=headYaw();
    if(force||uiYaw===null||Math.abs(((yaw-uiYaw+Math.PI*3)%(Math.PI*2))-Math.PI)>.7)uiYaw=yaw;
    const el=R.domElement,portrait=!R.xr.isPresenting&&el.clientWidth/Math.max(1,el.clientHeight)<.9;
    const off=(R.xr.isPresenting?V(.36,-.2,-.66):portrait?V(0,-.4,-1.6):V(.62,-.28,-1.15)).applyAxisAngle(V(0,1,0),uiYaw);
    const want=head.clone().add(off);if(force)p.position.copy(want);else p.position.lerp(want,.08);p.lookAt(head)};
  KL.headYaw=headYaw;

  /* ---------- bangun dunia ---------- */
  const world=KL.worlds[sc.id]({K,sc,V,textPlane,pick:(m,k)=>K.pick(m,k)});KL.world=world;
  /* penanda teleport (cincin lantai) */
  KL.tps=[];world.spots.forEach((s,i)=>{const g=new THREE.Group();g.position.set(s.x,.02,s.z);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.26,.34,32),new THREE.MeshBasicMaterial({color:0x08b3a6,transparent:true,opacity:.75,depthWrite:false}));ring.rotation.x=-Math.PI/2;g.add(ring);
    const disc=new THREE.Mesh(new THREE.CircleGeometry(.34,24),new THREE.MeshBasicMaterial({color:0x08b3a6,transparent:true,opacity:.12,depthWrite:false}));disc.rotation.x=-Math.PI/2;g.add(disc);
    K.pick(disc,'tp:'+i);K.pick(ring,'tp:'+i);S.add(g);KL.tps.push({g,ring,s})});
  /* penanda Guided (hanya objek yang BELUM diperiksa, normal maupun bermasalah) */
  KL.marks={};const mkM=new THREE.MeshBasicMaterial({color:0xbcdc12,transparent:true,opacity:.9,depthWrite:false});
  for(const o of sc.objects){const a=world.objects[o.id];if(!a)continue;const m=new THREE.Mesh(new THREE.OctahedronGeometry(.06,0),mkM);m.position.copy(a.anchor).add(V(0,.22,0));m.visible=false;S.add(m);KL.marks[o.id]=m}

  /* ---------- instrumen virtual (model di tangan / pojok layar) ---------- */
  KL.tool='inspeksi';KL.toolModels=world.tools||{};
  const toolHolder=new THREE.Group();KL.toolHolder=toolHolder;
  for(const [k,m] of Object.entries(KL.toolModels)){m.visible=false;toolHolder.add(m)}
  const attachTool=()=>{if(R.xr.isPresenting){const c=KL.lastCtrl||K.ctrls[0];c.add(toolHolder);toolHolder.position.set(0,-.02,-.06);toolHolder.rotation.set(-.6,0,0)}else{cam.add(toolHolder);toolHolder.position.set(.2,-.17,-.42);toolHolder.rotation.set(.35,-.25,0)}};
  attachTool();KL.attachTool=attachTool;
  K.ctrls.forEach(c=>c.addEventListener('selectstart',()=>{if(KL.lastCtrl!==c){KL.lastCtrl=c;attachTool()}}));

  /* ---------- kontroler: stik kanan belok patah, B/Y jeda ---------- */
  let snapCD=0;const prevB={};
  K.panelResetBtns=[3];
  KL.readPads=dt=>{const s=R.xr.getSession&&R.xr.getSession();if(!s)return;if(K.panelGrabbing&&K.panelGrabbing())return;
    for(const src of s.inputSources){const gp=src.gamepad;if(!gp)continue;const id=src.handedness||'x';
      if(gp.axes.length>=4&&src.handedness==='right'&&KL.settings.turn>0){const x=gp.axes[2];snapCD-=dt;
        if(Math.abs(x)>.7&&snapCD<=0){snapCD=.35;cam.getWorldPosition(head);const before=head.clone();rig.rotation.y-=Math.sign(x)*KL.settings.turn*Math.PI/180;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.add(before.sub(head));K.placeUI(true)}}
      const b=!!(gp.buttons[5]&&gp.buttons[5].pressed);if(b&&!prevB[id]){KL.paused?resume():pause()}prevB[id]=b}};

  /* ---------- desktop: jalan pelan (roda/WASD) dibatasi area aman; ketuk lingkaran = teleport ---------- */
  K.walk=d=>{if(R.xr.isPresenting||KL.paused)return;const y=rig.rotation.y,nx=rig.position.x-Math.sin(y)*d*.5,nz=rig.position.z-Math.cos(y)*d*.5;if(world.walkable(nx,nz)){rig.position.x=nx;rig.position.z=nz;K.placeUI(true)}};
  const keys={};window.addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;keys[e.key.toLowerCase()]=true;if(e.key==='Escape'){KL.paused?resume():pause()}});
  window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
  KL.keyMove=dt=>{if(R.xr.isPresenting)return;let f=0,t=0;if(keys.w||keys.arrowup)f+=1;if(keys.s||keys.arrowdown)f-=1;if(keys.a||keys.arrowleft)t+=1;if(keys.d||keys.arrowright)t-=1;
    if(f)K.walk(f*dt*2.4);if(t){rig.rotation.y+=t*dt*1.4}};
  /* HP dan tablet: stik jalan di kiri bawah, tetap di dalam area aman. Menoleh cukup dengan menggeser layar */
  const bolehKe=(x,z)=>{if(!world.walkable(x,z))return false;rig.position.x=x;rig.position.z=z;return true};
  KL.sentuh=AVATARSentuh.pasang({wadah:document.getElementById('vk-stage'),aktif:()=>!R.xr.isPresenting&&!KL.paused,
    jalan:(maju,samping,lari,dt)=>{const v=1.2*(lari?2:1)*Math.min(dt,.1),y=rig.rotation.y,p=rig.position,dx=(-Math.sin(y)*maju+Math.cos(y)*samping)*v,dz=(-Math.cos(y)*maju-Math.sin(y)*samping)*v;
      if(bolehKe(p.x+dx,p.z+dz)||bolehKe(p.x+dx,p.z)||bolehKe(p.x,p.z+dz))K.placeUI(true)}});
  KL.sentuh.petunjuk(tipEl,'Stik kiri untuk berjalan · geser layar untuk menoleh · ketuk lingkaran lantai untuk pindah, ketuk objek untuk memeriksa');
  /* sorotan objek di bawah kursor/sinar */
  const ray=new THREE.Raycaster(),mouse={x:0,y:0,on:false};
  R.domElement.addEventListener('pointermove',e=>{const r=R.domElement.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*2-1;mouse.y=-(e.clientY-r.top)/r.height*2+1;mouse.on=e.pointerType==='mouse'});
  R.domElement.addEventListener('pointerleave',()=>{mouse.on=false});
  const tm=new THREE.Matrix4();
  KL.hoverTick=()=>{let key=null,pt=null;const tg=K.picks.filter(p=>p.visible&&visUp(p));
    const test=()=>{const hs=ray.intersectObjects([K.panel,...tg],false);const h=hs[0];if(h&&h.object!==K.panel){key=h.object.userData.key;pt=h.point}};
    if(R.xr.isPresenting){for(const c of K.ctrls){tm.identity().extractRotation(c.matrixWorld);ray.ray.origin.setFromMatrixPosition(c.matrixWorld);ray.ray.direction.set(0,0,-1).applyMatrix4(tm);test();if(key)break}}
    else if(mouse.on){ray.setFromCamera(mouse,cam);test()}
    KL.tps.forEach((t,i)=>{t.ring.material.opacity=key==='tp:'+i?1:.7;t.ring.material.color.setHex(key==='tp:'+i?0xbcdc12:0x08b3a6)});
    const okey=key&&key.startsWith('o:')?key.slice(2):null;
    if(okey!==KL._hov.key){KL._hov.key=okey;if(okey){const o=OBJ[okey];hov.userData.redraw([o.name]);hov.visible=true}else hov.visible=false}
    if(okey){const a=world.objects[okey].anchor;hov.position.copy(a).add(V(0,.32,0));cam.getWorldPosition(head);hov.lookAt(head)}};
  const visUp=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};

  R.xr.addEventListener('sessionstart',()=>{setTimeout(()=>{attachTool();KL.respawn()},60)});
  R.xr.addEventListener('sessionend',()=>{setTimeout(()=>{attachTool();KL.respawn()},80)});

  KL.page={kind:'brief'};
  K.menuBtn={t:'Kembali ke tablet',fn:()=>open('main')};
  K.start();K.go('kl');
  const q0=new URLSearchParams(location.search);KL.place(world.spots[+(q0.get('spot')||0)]||world.spots[0]);
  /* ?mode=…&start=1 untuk uji otomatis / dosen */
  const q=new URLSearchParams(location.search);if(q.get('mode')&&KL.MODES[q.get('mode')]&&q.get('start'))startRun(q.get('mode'));
};

/* ---------- kualitas ---------- */
function applyQuality(){const K=KL.K,q=QUAL[KL.settings.quality]||QUAL.medium;if(!K.R.xr.isPresenting){K.R.setPixelRatio(Math.min(devicePixelRatio,q.pr));try{K.R.xr.setFramebufferScaleFactor(q.xr)}catch(e){}}
  try{K.R.xr.setFoveation&&K.R.xr.setFoveation(1)}catch(e){}}

/* ---------- penempatan & teleport ---------- */
KL.place=(p)=>{const {cam,rig,R}=KL.K,head=V();KL.spot=p;const seat=R.xr.isPresenting&&KL.settings.stance==='seat'?.45:0;
  if(R.xr.isPresenting){cam.updateMatrixWorld(true);const fw=V();cam.getWorldDirection(fw);const camYaw=Math.atan2(-fw.x,-fw.z)-rig.rotation.y;
    rig.rotation.y=(p.yaw||0)-camYaw;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.x+=p.x-head.x;rig.position.z+=p.z-head.z;rig.position.y=seat}
  else{rig.position.set(p.x,0,p.z);rig.rotation.y=p.yaw||0;cam.position.set(0,1.6,0);cam.rotation.order='YXZ';cam.rotation.set(p.pitch||-.12,0,0)}
  rig.updateMatrixWorld(true);KL.K.placeUI(true);
  if(p.zone&&KL.run){KL.run.visited[p.zone]=true}KL.zoneNow=p.zone};
KL.respawn=()=>KL.place(KL.spot||KL.world.spots[0]);
KL.teleport=p=>fadeThen(()=>KL.place(p));
function fadeThen(cb){const f=KL._fade;f.target=1;f.cb=cb;f.mesh.visible=true}
function fadeTick(dt){const f=KL._fade;if(!f.mesh.visible)return;
  if(f.target===1){f.a=Math.min(1,f.a+dt/f.dur);if(f.a>=1){const cb=f.cb;f.cb=null;f.target=0;cb&&cb()}}else{f.a=Math.max(0,f.a-dt/(f.dur*1.3));if(f.a<=0)f.mesh.visible=false}
  f.m.opacity=f.a}

/* ---------- jeda ---------- */
KL.paused=false;
function pause(){KL.paused=true;open('pause')}
function resume(){KL.paused=false;open('main')}
KL.pause=pause;KL.resume=resume;

/* ---------- loop ---------- */
KL.fps={now:0,acc:0,n:0,min:999,sum:0,cnt:0};
function update(dt,t){fadeTick(dt);KL.readPads(dt);KL.keyMove(dt);KL.sentuh.perbarui(dt);KL.K.placeUI(false);KL.hoverTick();
  const f=KL.fps;f.acc+=dt;f.n++;if(f.acc>=1){f.now=Math.round(f.n/f.acc);f.acc=0;f.n=0;if(t>3){f.min=Math.min(f.min,f.now);f.sum+=f.now;f.cnt++}}
  const run=KL.run,guided=run&&run.mode==='guided'&&run.phase==='inspect';
  for(const [id,m] of Object.entries(KL.marks)){m.visible=!!guided&&!(run.rec[id]&&run.rec[id].status);if(m.visible){m.rotation.y=t*1.5;m.position.y=KL.world.objects[id].anchor.y+.22+Math.sin(t*3)*.03}}
  if(!KL.paused)KL.world.update(dt,t);
  hudTick()}
function hudTick(){const run=KL.run,sc=KL.sc;const z=sc.zones.find(z=>z.id===KL.zoneNow);
  let l1=`${sc.code} · ${z?z.name:'Rumah'}`;if(KL.settings.showFps)l1+=`  ·  ${KL.fps.now} FPS`;
  let l2=run?`${KL.MODES[run.mode][0]} · alat: ${toolName(KL.tool)} · ${prog().done}/${prog().all} objek dicatat`:'Pilih mode belajar di tablet';
  if(KL.paused)l2='⏸ Dijeda · tekan Lanjutkan (atau tombol B/Y, Esc)';
  const s=l1+'|'+l2;if(s===KL._hud.last)return;KL._hud.last=s;KL._hud.mesh.userData.redraw([l1,l2],{align:'left'})}
const toolName=id=>{const i=KL.sc.instruments.find(x=>x.id===id);return i?i.short:id};
function prog(){const r=KL.run;const all=KL.sc.objects.length;if(!r)return{done:0,all};return{done:KL.sc.objects.filter(o=>r.rec[o.id]&&r.rec[o.id].status).length,all}}

/* ======================================================================
   SESI INSPEKSI
   ====================================================================== */
function startRun(mode){KL.settings.mode=mode;KL.save();
  KL.run={mode,t0:performance.now(),phase:'inspect',rec:{},visited:{},wrongTool:0,toolUses:[],fixed:{},intervTries:{},hazardSeen:{},sent:''};
  KL.sc.objects.forEach(o=>KL.run.rec[o.id]={meas:{},saved:{},status:null,risk:null,action:null,first:{},measuredBefore:false});
  KL.world.reset&&KL.world.reset();setHazards({});KL.tool='inspeksi';showTool();
  KL.teleport(Object.assign({},KL.world.spots[0]));open('main')}
KL.startRun=startRun;
function showTool(){for(const [k,m] of Object.entries(KL.toolModels))m.visible=k===KL.tool}
function setTool(id){KL.tool=id;showTool();open('main')}
KL.setTool=setTool;

/* ---------- interaksi ---------- */
function onPick(k){if(KL._fade.mesh.visible)return;
  if(k.startsWith('tp:')){const s=KL.world.spots[+k.slice(3)];if(s)KL.teleport(s);return}
  if(!k.startsWith('o:'))return;const id=k.slice(2),o=KL.OBJ[id],r=KL.run;
  if(!r){open({kind:'needmode'});return}
  if(r.phase==='interv'&&KL.tool==='inspeksi'){open({kind:'iv',id});return}
  if(r.phase==='eval'){open('eval');return}
  if(KL.tool==='inspeksi'){open({kind:'obj',id});return}
  measure(id)}
KL.onPick=onPick;
function measure(id){const o=KL.OBJ[id],r=KL.run,rec=r.rec[id],tool=KL.tool;
  const fixed=r.fixed[id]||(o.linked&&r.fixed[o.linked]);
  const src=fixed&&o.readingAfter?o.readingAfter:o.reading;
  if(!src||src[tool]===undefined){r.wrongTool++;r.toolUses.push({id,tool,ok:false});KL.world.toolDisplay&&KL.world.toolDisplay(tool,'—');
    open({kind:'meas',id,tool,bad:true});return}
  const val=src[tool];rec.meas[tool]={val,after:!!fixed,t:Math.round((performance.now()-r.t0)/1000)};r.toolUses.push({id,tool,ok:true});
  if(!rec.status)rec.measuredBefore=true;
  if(r.phase==='final'||fixed){if(o.linked&&r.fixed[o.linked])r.fixed[id]=true}
  KL.world.toolDisplay&&KL.world.toolDisplay(tool,tool==='lux'?String(val):'OK');open({kind:'meas',id,tool})}

/* ---------- penilaian satu objek ---------- */
function verdictOk(o,rec){return rec.status===(o.normal?'ok':'temuan')}
function measText(o,tool,m){if(tool==='lux'){const st=KL.sc.standards.lux;return `${m.val} lux (data simulasi) · acuan: ${st.param.toLowerCase()} ${st.rule} [${KL.sc.refs[st.ref].short}]`}return m.val}

/* ======================================================================
   PANEL / INSPECTION TABLET
   ====================================================================== */
function open(p){KL.page=typeof p==='string'?{kind:p}:p;KL.K.draw()}
KL.open=open;
const back={t:'‹ Kembali ke tablet',fn:()=>open('main')};
function view(){const p=KL.page||{kind:'main'};const fn=PAGES[p.kind]||PAGES.main;return fn(p)}
const navRow=()=>row({t:'🗺 Zona',fn:()=>open('zones')},{t:'📋 Data & temuan',fn:()=>open('data')},{t:'👁 Hazard',fn:()=>open('hazard')},{t:'⏸ Jeda',fn:pause});

const PAGES={
brief(){const sc=KL.sc;return{tag:`Sanitation Explorer · ${sc.code} · Kesehatan Lingkungan`,title:sc.title,
  body:['§'+sc.house,sc.brief[0],'·'+sc.disclaimer,'§Pilih mode belajar'],
  opts:Object.entries(KL.MODES).map(([k,[n,d]])=>({t:n+' · '+MODE_SHORT[k],fn:()=>{if(k==='assessment'&&(!KL.K.id.nama||!KL.K.id.nim)){open('needid');return}startRun(k)}})).concat([row({t:'⚙ Kenyamanan',fn:()=>open('comfort')},{t:'ℹ Tentang modul',fn:()=>open('about')})])}},
needid(){return{tag:'Assessment',title:'Isi identitas dulu',body:['Lepas headset sebentar (atau keluar VR), tekan tombol Identitas di atas halaman, isi Nama dan NIM, lalu Simpan.','Nilai Assessment dikirim ke rekap dosen bersama identitas ini.'],opts:[{t:'‹ Kembali',fn:()=>open('brief')}]}},
needmode(){return{tag:'Inspection Tablet',title:'Mulai inspeksi dulu',body:['Pilih mode belajar sebelum memeriksa objek.'],opts:[{t:'Pilih mode',fn:()=>open('brief')}]}},
main(){const r=KL.run,sc=KL.sc;if(!r)return PAGES.brief();
  if(r.phase==='interv')return PAGES.ivlist();if(r.phase==='final')return PAGES.final();
  const p=prog(),zs=sc.zones.filter(z=>z.available);
  const perZone=zs.map(z=>{const os=sc.objects.filter(o=>o.zone===z.id);return `${z.name}: ${os.filter(o=>r.rec[o.id].status).length}/${os.length} dicatat`});
  const tools=sc.instruments.filter(i=>i.available);
  return{tag:`Inspection Tablet · ${sc.code} · ${KL.MODES[r.mode][0]}`,title:'Inspeksi rumah sehat',
    body:[`• ${sc.house}`,...perZone.map(s=>'• '+s),`§Alat aktif: ${toolName(KL.tool)}`,
      KL.tool==='inspeksi'?'Klik / arahkan sinar ke objek untuk mengamati dan mencatat.':'Klik objek atau titik ukur untuk mengukur. '+(sc.instruments.find(i=>i.id===KL.tool).desc),
      ...(r.mode==='guided'?['·Penanda kuning = objek yang belum diperiksa (normal maupun bermasalah). Lingkaran lantai = titik teleport.']:[])],
    opts:[row(...tools.map(i=>({t:(KL.tool===i.id?'● ':'')+i.short,fn:()=>setTool(i.id)})),{t:'Alat lain',fn:()=>open('instr')}),
      navRow(),row({t:'⚙ Kenyamanan',fn:()=>open('comfort')},{t:'ℹ Standar & sumber',fn:()=>open('refs')}),
      {t:`Selesai inspeksi → evaluasi (${p.done}/${p.all} objek dicatat)`,fn:()=>open('confirmEnd')}]}},
instr(){const sc=KL.sc;return{tag:'Virtual Inspection Equipment',title:'Instrumen',body:sc.instruments.map(i=>`${i.available?'•':'·'} ${i.name}${i.available?'':' — belum aktif di vertical slice'}: ${i.desc}`).concat(['·Semua angka instrumen adalah data simulasi dari skenario, bukan hasil alat ukur nyata.']),
  opts:[...sc.instruments.filter(i=>i.available).map(i=>({t:'Pakai '+i.name,fn:()=>setTool(i.id)})),back]}},
zones(){const sc=KL.sc,W=KL.world;return{tag:'Peta zona inspeksi',title:'Zona rumah',
  body:sc.zones.map(z=>`${z.available?(z.id===KL.zoneNow?'>':'•'):'·'} ${z.n}. ${z.name}${z.available?'':' — tahap berikutnya'}`),
  opts:[...W.spots.map((s,i)=>({s,i})).filter(x=>x.s.zone).reduce((acc,x)=>{acc.push({t:`Teleport: ${x.s.name}`,fn:()=>{KL.teleport(x.s);open('main')}});return acc},[]),back]}},
confirmEnd(){const r=KL.run,p=prog();const left=KL.sc.objects.filter(o=>!r.rec[o.id].status).length;
  return{tag:'Selesai inspeksi',title:left?`${left} objek belum dicatat`:'Semua objek sudah dicatat',body:[left?'Objek yang belum dicatat dihitung sebagai belum diperiksa; temuan di dalamnya dihitung terlewat.':'Lanjutkan ke evaluasi inspeksi.',
    'Setelah evaluasi, catatan inspeksi dikunci dan Anda melanjutkan ke intervensi perbaikan.'],
    opts:[{t:'Ya, akhiri inspeksi dan lihat evaluasi',fn:()=>{r.phase='eval';r.tInspect=Math.round((performance.now()-r.t0)/1000);open('eval')}},back]}},
obj(p){return objView(p)},
meas(p){const o=KL.OBJ[p.id],r=KL.run,rec=r.rec[p.id],inst=KL.sc.instruments.find(i=>i.id===p.tool);
  if(p.bad)return{tag:`${inst.name} · ${o.name}`,title:'Instrumen tidak sesuai',flag:'#ffab97',body:[`${inst.name} tidak memberi data yang relevan untuk objek ini. Pilih instrumen lain atau inspeksi visual.`,...(r.mode==='guided'&&o.needs?['·Petunjuk: objek ini diperiksa dengan '+toolName(o.needs)+'.']:[])],
    opts:[row({t:'Ganti alat',fn:()=>open('instr')},{t:'Inspeksi visual',fn:()=>{setTool('inspeksi');open({kind:'obj',id:p.id})}}),back]};
  const m=rec.meas[p.tool],saved=rec.saved[p.tool]&&rec.saved[p.tool].val===m.val;
  const body=[`§Hasil ${inst.name}${m.after?' (sesudah intervensi)':''}`,measText(o,p.tool,m),'·Angka/temuan ini adalah data simulasi skenario.'];
  if((r.mode==='explore'||r.mode==='guided'||r.phase!=='inspect')&&p.tool==='lux'){const st=KL.sc.standards.lux;body.push(m.val>=st.min?'✓ Di atas nilai minimal 60 lux.':'✗ Di bawah nilai minimal 60 lux.')}
  return{tag:`${inst.name} · ${o.name}`,title:o.name,body:[...body,...(saved?['✓ Sudah disimpan ke tablet.']:[])],
    opts:[...(saved?[]:[{t:'Simpan hasil ke tablet',fn:()=>{rec.saved[p.tool]=Object.assign({},m);open({kind:'obj',id:p.id})}}]),{t:'Buka catatan objek',fn:()=>open({kind:'obj',id:p.id})},back]}},
data(){const r=KL.run,sc=KL.sc;if(!r)return PAGES.brief();
  const ms=[],fs=[];for(const o of sc.objects){const rec=r.rec[o.id];for(const [k,m] of Object.entries(rec.saved))ms.push(`• ${o.name}: ${k==='lux'?m.val+' lux':m.val}${m.after?' (sesudah)':''}`);
    if(rec.status)fs.push(`${rec.status==='temuan'?'•':'·'} ${o.name}: ${rec.status==='temuan'?'TEMUAN':'memenuhi syarat'}${rec.status==='temuan'&&rec.action!==null?' · rekomendasi: '+o.action.opts[rec.action].split(/[;(:]/)[0]:''}`)}
  return{tag:'Inspection Tablet · data',title:'Hasil pemeriksaan',body:['§Data pengukuran (simulasi)',...(ms.length?ms:['·Belum ada data yang disimpan.']),'§Catatan status & rekomendasi',...(fs.length?fs.slice(0,10):['·Belum ada objek yang dicatat.']),...(fs.length>10?[`·…dan ${fs.length-10} lainnya`]:[])],
    opts:[{t:'Catatan per objek',fn:()=>open('objlist')},back]}},
objlist(){const r=KL.run,sc=KL.sc;return{tag:'Inspection Tablet · objek',title:'Pilih objek',body:['Objek di bawah ini sudah Anda periksa atau ukur.'],
  opts:[...sc.objects.filter(o=>r.rec[o.id].status||Object.keys(r.rec[o.id].meas).length).map(o=>({t:`${o.name}${r.rec[o.id].status?' · '+(r.rec[o.id].status==='temuan'?'temuan':'memenuhi'):''}`,fn:()=>open({kind:'obj',id:o.id})})),back]}},
hazard(){return hazardView()},
refs(){const sc=KL.sc;return{tag:'Standar & sumber',title:'Dasar akademik',body:[...Object.entries(sc.refs).map(([k,r])=>`• [${k}] ${r.short}`),
  '§Standar yang dipakai instrumen',`• Lux meter: ${sc.standards.lux.param}, ${sc.standards.lux.rule} [${sc.standards.lux.ref}]`,
  '·Teks lengkap, tautan resmi, dan status berlakunya ada di sanitasi/docs/AKADEMIK.md. Standar tidak dikarang: objek tanpa standar numerik resmi dinilai secara kualitatif.'],
  opts:[{t:'Detail R1 (pencahayaan)',fn:()=>open({kind:'ref',k:'R1'})},row(...['R2','R3','R4','R5'].map(k=>({t:k,fn:()=>open({kind:'ref',k})}))),back]}},
ref(p){const r=KL.sc.refs[p.k];return{tag:'Sumber '+p.k,title:r.short,body:[r.full,...(r.status?['·Status: '+r.status]:[]),'·'+r.url],opts:[{t:'‹ Standar & sumber',fn:()=>open('refs')}]}},
about(){const sc=KL.sc;return{tag:'Tentang modul',title:'AVATAR Sanitation Explorer',body:[...sc.brief.slice(1),`Versi ${KL.version}. Kode ${sc.code}. Vertical slice: zona halaman (pengendalian vektor) dan dapur (higiene sanitasi pangan), Lux Meter dan Magnifier, inspeksi, intervensi, evaluasi.`,
  'Zona kamar mandi, ruang keluarga & kamar tidur, sampah, dan drainase serta instrumen thermohygrometer, pH meter, dan anemometer ditampilkan sebagai tahap berikutnya.',
  '·'+sc.disclaimer,'·Uji Meta Quest 2 fisik belum dilakukan; target 72 FPS belum terverifikasi.'],opts:[{t:'‹ Kembali',fn:()=>open(KL.run?'main':'brief')}]}},
comfort(){return comfortView()},
pause(){return{tag:'Jeda',title:'Dijeda',body:['Animasi lingkungan dihentikan. Lepas headset atau duduk bila pusing.'],
  opts:[{t:'▶ Lanjutkan',fn:resume},row({t:'↻ Reset arah',fn:()=>KL.respawn()},{t:'⚙ Kenyamanan',fn:()=>open('comfort')}),
    {t:'Ulangi skenario dari awal',fn:()=>{KL.paused=false;KL.run=null;KL.world.reset&&KL.world.reset();setHazards({});open('brief')}},
    {t:'Keluar ke menu AVATAR',fn:()=>{location.href='index.html'}},...(KL.K.R.xr.isPresenting?[{t:'✕ Keluar VR',fn:()=>{const s=KL.K.R.xr.getSession();s&&s.end()}}]:[])]}},
eval(){return evalView()},
ivlist(){return ivListView()},
iv(p){return ivView(p)},
final(){return finalView()}
};

/* ---------- halaman objek (alur catat: status → risiko → rekomendasi) ---------- */
function objView(p){const o=KL.OBJ[p.id],r=KL.run,rec=r.rec[p.id],mode=r.mode,sc=KL.sc;
  const tag=`${o.kind} · ${sc.zones.find(z=>z.id===o.zone).name}`;
  const meas=Object.entries(rec.saved).map(([k,m])=>'• Data tersimpan: '+measText(o,k,m));
  const unsaved=Object.entries(rec.meas).filter(([k])=>!rec.saved[k]).map(([k,m])=>'· Hasil ukur belum disimpan ke tablet: '+(k==='lux'?m.val+' lux':m.val));
  if(mode==='explore'){return{tag,title:o.name,body:['§Kondisi teramati',o.cond,...meas,...unsaved,
      `§Status dalam skenario: ${o.normal?'memenuhi syarat':'TEMUAN'}`,...(o.normal?[]:['Risiko: '+o.risk.opts[0],'Tindakan: '+o.action.opts[0]]),o.info,'·Sumber: '+o.refs.map(k=>sc.refs[k].short).join('; ')],
    opts:[...(o.needs?[{t:'Pakai '+toolName(o.needs),fn:()=>{setTool(o.needs);measure(o.id)}}]:[]),back]}}
  const step=p.step||(rec.status&&r.phase==='inspect'&&!p.edit?'done':'status');
  if(r.phase!=='inspect')return{tag,title:o.name,body:[o.cond,...meas,'·Catatan inspeksi sudah dikunci.'],opts:[back]};
  const hint=mode==='guided'&&o.needs&&!rec.saved[o.needs]?['·Petunjuk: ukur/periksa dulu dengan '+toolName(o.needs)+' lalu simpan hasilnya ke tablet.']:[];
  if(step==='done'){const fb=mode==='practice'&&p.fb?practiceFb(o,rec):[];
    return{tag,title:o.name,flag:fb.length?(fb.ok?'#8fe3b9':'#ffab97'):undefined,body:[o.cond,...meas,`§Catatan Anda: ${rec.status==='temuan'?'TEMUAN':'memenuhi syarat'}`,
      ...(rec.status==='temuan'&&rec.risk!==null?['• Risiko: '+o.risk.opts[rec.risk]]:[]),...(rec.status==='temuan'&&rec.action!==null?['• Rekomendasi: '+o.action.opts[rec.action]]:[]),...fb.lines||[],
      ...(mode==='assessment'?['·Tercatat. Umpan balik diberikan setelah inspeksi selesai.']:[])],
      opts:[...(mode==='assessment'?[{t:'Ubah catatan',fn:()=>open({kind:'obj',id:o.id,edit:true})}]:[]),back]}}
  if(step==='status'){return{tag,title:o.name,body:['§Kondisi teramati',o.cond,...meas,...unsaved,...hint,...(p.msg?['✗ '+p.msg]:[]),'§Bagaimana status objek ini?'],
    opts:[{t:'Memenuhi syarat (tidak ada temuan)',fn:()=>decide(o,'ok')},{t:'Temuan: kondisi berisiko',fn:()=>decide(o,'temuan')},
      ...(o.needs?[{t:'Pakai '+toolName(o.needs)+' pada objek ini',fn:()=>{setTool(o.needs);measure(o.id)}}]:[]),back]}}
  if(step==='risk'||step==='action'){const key=step,q=o[key];p.order=p.order||shuf(q.opts.map((_,i)=>i));
    return{tag,title:key==='risk'?'Apa risiko kesehatan lingkungannya?':'Rekomendasi perbaikan yang tepat?',body:[o.name,...(p.msg?['✗ '+p.msg]:[])],
      opts:[...p.order.map(i=>({t:q.opts[i],fn:()=>choose(o,key,i,p)})),back]}}
  return{title:'…'}}
function decide(o,status){const r=KL.run,rec=r.rec[o.id],mode=r.mode;
  if(rec.first.status===undefined)rec.first.status=status;
  if(mode==='guided'&&status!==(o.normal?'ok':'temuan')){open({kind:'obj',id:o.id,step:'status',msg:'Belum tepat. Perhatikan kembali kondisi teramati'+(o.needs?' dan hasil '+toolName(o.needs):'')+'.'});KL.world.blip&&KL.world.blip(false);return}
  rec.status=status;if(status==='ok'){rec.risk=null;rec.action=null;finishObj(o);return}
  rec.risk=null;rec.action=null;
  if(o.normal){ /* salah identifikasi: tetap minta risiko & rekomendasi agar alasan mahasiswa tercatat */
    rec.falseNote=true;finishObj(o);return}
  open({kind:'obj',id:o.id,step:'risk'})}
function choose(o,key,i,p){const r=KL.run,rec=r.rec[o.id],mode=r.mode;
  if(rec.first[key]===undefined)rec.first[key]=i;
  if(mode==='guided'&&i!==0){KL.world.blip&&KL.world.blip(false);open({kind:'obj',id:o.id,step:key,order:p.order,msg:'Belum tepat. Lihat kembali sumber: '+KL.sc.refs[o[key].ref].short+'.'});return}
  rec[key]=i;if(key==='risk'){open({kind:'obj',id:o.id,step:'action'});return}finishObj(o)}
function finishObj(o){const r=KL.run;KL.world.blip&&KL.world.blip(true);
  if(r.mode==='guided'){const rec=r.rec[o.id];open({kind:'info',o,rec});return}
  open({kind:'obj',id:o.id,step:'done',fb:r.mode==='practice'})}
PAGES.info=p=>{const o=p.o;return{tag:'Guided · umpan balik',title:'Tepat',flag:'#8fe3b9',body:[o.name+': '+(o.normal?'memenuhi syarat.':'temuan.'),o.info,'·Sumber: '+o.refs.map(k=>KL.sc.refs[k].short).join('; ')],
  opts:[...(o.hazard&&o.hazard.length?[{t:'Lihat Invisible Hazard terkait',fn:()=>{const on={};o.hazard.forEach(h=>on[h]=true);setHazards(on);open('hazard')}}]:[]),back]}};
function practiceFb(o,rec){const lines=[];let ok=verdictOk(o,rec);
  if(!ok)lines.push(`✗ Status tepat: ${o.normal?'memenuhi syarat':'temuan'}.`);else lines.push('✓ Status tepat.');
  if(!o.normal&&rec.status==='temuan'){if(rec.risk===0)lines.push('✓ Risiko tepat.');else{ok=false;lines.push('✗ Risiko tepat: '+o.risk.opts[0])}
    if(rec.action===0)lines.push('✓ Rekomendasi tepat.');else{ok=false;lines.push('✗ Rekomendasi tepat: '+o.action.opts[0])}}
  if(o.needs&&!rec.saved[o.needs]){lines.push('✗ Data '+toolName(o.needs)+' belum disimpan sebelum mencatat.');}
  lines.push(o.info);lines.push('·Sumber: '+o.refs.map(k=>KL.sc.refs[k].short).join('; '));const res={lines,ok};res.length=lines.length;return res}

/* ======================================================================
   ASSESSMENT ENGINE
   Bobot & dasar penilaian didokumentasikan di sanitasi/docs/PENILAIAN.md
   ====================================================================== */
KL.WEIGHTS={ident:35,instr:15,catat:10,rekom:25,misi:15};
KL.score=()=>{const r=KL.run,sc=KL.sc,W=KL.WEIGHTS,os=sc.objects;
  const first=(rec,k)=>r.mode==='guided'||r.mode==='practice'?(rec.first[k]!==undefined?rec.first[k]:rec[k]):rec[k];
  let ident=0,missed=[],falseId=[],notInspected=[];
  for(const o of os){const rec=r.rec[o.id];const st=first(rec,'status');if(!rec.status)notInspected.push(o);
    if(o.normal){if(st==='ok')ident+=1;else if(st==='temuan')falseId.push(o)}
    else{if(st==='temuan'){ident+=.5;if(first(rec,'risk')===0)ident+=.5}else missed.push(o)}}
  const need=os.filter(o=>o.needs);let instrOk=0,catOk=0;
  for(const o of need){const rec=r.rec[o.id];if(rec.measuredBefore&&rec.meas[o.needs])instrOk++;
    if(rec.saved[o.needs]&&rec.status&&first(rec,'status')===(o.normal?'ok':'temuan'))catOk++}
  const temuan=os.filter(o=>!o.normal);let rekOk=0;for(const o of temuan){const rec=r.rec[o.id];if(first(rec,'status')==='temuan'&&first(rec,'action')===0)rekOk++}
  const inspected=os.length-notInspected.length,fixable=temuan.filter(o=>o.interv),fixed=fixable.filter(o=>r.fixed[o.id]).length;
  const instrRaw=need.length?instrOk/need.length:1,instrPen=Math.min(instrRaw,r.wrongTool*.05);
  const parts={ident:ident/os.length*W.ident,instr:Math.max(0,instrRaw-instrPen)*W.instr,catat:(need.length?catOk/need.length:1)*W.catat,rekom:rekOk/temuan.length*W.rekom,
    misi:(inspected/os.length)*W.misi*2/3+(fixable.length?fixed/fixable.length:1)*W.misi/3};
  const total=Math.round(Object.values(parts).reduce((a,b)=>a+b,0));
  return{parts,total,missed,falseId,notInspected,instrOk,needN:need.length,catOk,rekOk,temuanN:temuan.length,wrongTool:r.wrongTool,inspected,fixed,fixableN:fixable.length}};

function evalView(){const r=KL.run,s=KL.score(),W=KL.WEIGHTS,f=v=>Math.round(v);
  return{tag:`Evaluasi inspeksi · ${KL.MODES[r.mode][0]}`,title:`Skor inspeksi sementara ${f(s.parts.ident+s.parts.instr+s.parts.catat+s.parts.rekom)} / ${W.ident+W.instr+W.catat+W.rekom}`,
    body:[`• Identifikasi risiko: ${f(s.parts.ident)}/${W.ident} · instrumen: ${f(s.parts.instr)}/${W.instr} (instrumen tidak sesuai ${s.wrongTool}×)`,
      `• Pencatatan hasil: ${f(s.parts.catat)}/${W.catat} · rekomendasi: ${f(s.parts.rekom)}/${W.rekom}`,
      `• Temuan terlewat: ${s.missed.length?s.missed.map(o=>o.name).join(', '):'tidak ada'}`,
      `• Kesalahan identifikasi (objek normal dicatat temuan): ${s.falseId.length?s.falseId.map(o=>o.name).join(', '):'tidak ada'}`,
      ...(s.notInspected.length?[`• Belum diperiksa: ${s.notInspected.map(o=>o.name).join(', ')}`]:[]),
      '·Penyelesaian misi (15) dihitung setelah intervensi. Invisible Hazard kini terbuka sebagai umpan balik.','·'+KL.sc.disclaimer],
    opts:[{t:'Pembahasan per objek',fn:()=>open({kind:'review',i:0})},{t:'Lihat Invisible Hazard',fn:()=>open('hazard')},{t:'Lanjut ke intervensi perbaikan →',fn:()=>{r.phase='interv';KL.tool='inspeksi';showTool();open('ivlist')}}]}}
PAGES.review=p=>{const r=KL.run,os=KL.sc.objects,o=os[p.i],rec=r.rec[o.id];const ok=rec.status&&verdictOk(o,rec)&&(o.normal||(rec.risk===0&&rec.action===0));
  return{tag:`Pembahasan ${p.i+1}/${os.length}`,title:o.name,flag:ok?'#8fe3b9':'#ffab97',body:[`Catatan Anda: ${rec.status?(rec.status==='temuan'?'temuan':'memenuhi syarat'):'(belum diperiksa)'} · yang tepat: ${o.normal?'memenuhi syarat':'temuan'}`,
    ...(!o.normal?[(rec.risk===0?'✓ ':'✗ ')+'Risiko: '+o.risk.opts[0],(rec.action===0?'✓ ':'✗ ')+'Rekomendasi: '+o.action.opts[0]]:[]),
    ...(o.needs?[(rec.saved[o.needs]?'✓ ':'✗ ')+`Instrumen: ${toolName(o.needs)}${rec.saved[o.needs]?' (data disimpan)':' (tidak dipakai/disimpan)'}`]:[]),o.info,'·Sumber: '+o.refs.map(k=>KL.sc.refs[k].short).join('; ')],
    opts:[row({t:'‹ Sebelumnya',fn:p.i>0?()=>open({kind:'review',i:p.i-1}):null},{t:'Berikutnya ›',fn:p.i<os.length-1?()=>open({kind:'review',i:p.i+1}):null}),{t:'‹ Evaluasi',fn:()=>open(r.phase==='final'?'final':'eval')}]}};

/* ---------- intervensi ---------- */
function ivListView(){const r=KL.run,sc=KL.sc;const list=sc.objects.filter(o=>!o.normal);
  return{tag:'Environmental Intervention',title:'Lakukan perbaikan',body:['Pilih temuan, lalu pilih tindakan. Perubahan sebelum–sesudah tampil di lingkungan. Klik objek di lingkungan juga membuka intervensinya.',
    ...list.map(o=>`${r.fixed[o.id]?'✓ ':'• '}${o.name}${o.interv?'':' — ukur ulang dengan Lux Meter setelah jendela dibuka'}`)],
    opts:[...list.filter(o=>!r.fixed[o.id]).slice(0,6).map(o=>({t:o.interv?o.name:'Ukur ulang: '+o.name,fn:()=>{if(o.interv)open({kind:'iv',id:o.id});else{const s=KL.world.viewOf(o.id);s&&KL.teleport(s);setTool(o.needs);KL.open({kind:'ivhint',id:o.id})}}})),
      row({t:'👁 Hazard',fn:()=>open('hazard')},{t:'🗺 Zona',fn:()=>open('zones')},{t:'⏸ Jeda',fn:pause}),{t:'Selesai → evaluasi akhir',fn:()=>{r.phase='final';open('final')}}]}}
PAGES.ivhint=p=>{const o=KL.OBJ[p.id];return{tag:'Intervensi',title:'Ukur ulang',body:[`Lux meter sudah aktif. Klik ${o.name} untuk mengukur ulang. ${KL.run.fixed[o.linked]?'':'Buka jendela samping terlebih dahulu agar ada perubahan.'}`],opts:[{t:'‹ Daftar intervensi',fn:()=>{KL.tool='inspeksi';showTool();open('ivlist')}}]}};
function ivView(p){const o=KL.OBJ[p.id],r=KL.run;
  if(!o.interv){return PAGES.ivhint({id:o.id})}
  if(r.fixed[o.id])return{tag:'Intervensi · selesai',title:o.name,flag:'#8fe3b9',body:['§Sebelum',o.cond,'§Sesudah',o.readingAfter?Object.values(o.readingAfter)[0]+'':'Kondisi diperbaiki: '+o.interv.label+'.',...(o.id==='jendela'?['·Ukur ulang titik meja kompor dengan Lux Meter untuk melihat perubahan pencahayaan.']:[])],
    opts:[...(o.needs?[{t:'Periksa ulang dengan '+toolName(o.needs),fn:()=>{setTool(o.needs);measure(o.id)}}]:[]),{t:'‹ Daftar intervensi',fn:()=>open('ivlist')}]};
  p.order=p.order||shuf([o.interv.label,...o.interv.alt].map((_,i)=>i));const opts=[o.interv.label,...o.interv.alt];
  return{tag:'Environmental Intervention',title:o.name,body:[o.cond,...(p.msg?['✗ '+p.msg]:[]),'§Tindakan apa yang dilakukan?'],
    opts:[...p.order.map(i=>({t:opts[i],fn:()=>{r.intervTries[o.id]=(r.intervTries[o.id]||0)+1;
      if(i===0){r.fixed[o.id]=true;KL.world.applyFix(o.id,true);KL.world.blip&&KL.world.blip(true);const s=KL.world.viewOf(o.id);if(s&&!near(s))KL.teleport(s);open({kind:'iv',id:o.id})}
      else{KL.world.blip&&KL.world.blip(false);open({kind:'iv',id:o.id,order:p.order,msg:'Tindakan ini tidak menghilangkan sumber risiko. Rujuk: '+KL.sc.refs[o.action.ref].short+'.'})}}})),{t:'‹ Daftar intervensi',fn:()=>open('ivlist')}]}}
function near(s){const p=KL.K.rig.position;return Math.hypot(p.x-s.x,p.z-s.z)<3.5}

/* ---------- evaluasi akhir & pengiriman ---------- */
function finalView(){const r=KL.run,s=KL.score(),W=KL.WEIGHTS,f=v=>Math.round(v);
  if(!r.tEnd)r.tEnd=Math.round((performance.now()-r.t0)/1000);
  const scored=r.mode!=='explore';
  return{tag:`Evaluasi akhir · ${KL.MODES[r.mode][0]}`,title:scored?`Skor latihan ${s.total} / 100`:'Mode Explore (tanpa nilai)',
    body:[`• Identifikasi ${f(s.parts.ident)}/${W.ident} · instrumen ${f(s.parts.instr)}/${W.instr} · pencatatan ${f(s.parts.catat)}/${W.catat}`,
      `• Rekomendasi ${f(s.parts.rekom)}/${W.rekom} · penyelesaian misi ${f(s.parts.misi)}/${W.misi} (diperiksa ${s.inspected}/${KL.sc.objects.length}, intervensi ${s.fixed}/${s.fixableN})`,
      `• Temuan terlewat ${s.missed.length} · kesalahan identifikasi ${s.falseId.length} · instrumen tidak sesuai ${s.wrongTool}×`,
      `• Durasi ${Math.floor(r.tEnd/60)} menit ${r.tEnd%60} detik · FPS rata-rata ${KL.fps.cnt?Math.round(KL.fps.sum/KL.fps.cnt):'-'} (min ${KL.fps.min<999?KL.fps.min:'-'})`,
      ...(r.mode==='guided'||r.mode==='practice'?['·Nilai Guided/Practice memakai jawaban percobaan pertama.']:[]),
      '·'+KL.sc.disclaimer,...(r.sent?[r.sent]:[])],
    opts:[{t:'Pembahasan per objek',fn:()=>open({kind:'review',i:0})},
      ...(scored&&!r.sentDone?[{t:'Kirim hasil ke rekap dosen',fn:()=>submit()}]:[]),
      row({t:'↺ Ulangi',fn:()=>{KL.run=null;KL.world.reset&&KL.world.reset();setHazards({});open('brief')}},{t:'👁 Hazard',fn:()=>open('hazard')},{t:'Menu AVATAR',fn:()=>{location.href='index.html'}})]}}
function submit(){const r=KL.run,s=KL.score(),K=KL.K;r.sentDone=true;r.sent='mengirim…';K.draw();
  const rec={waktu:new Date().toISOString(),nama:K.id.nama,nim:K.id.nim,modul:KL.sc.module+'/'+KL.sc.id,judul:'Sanitation Explorer · '+KL.sc.title,mode:r.mode,skor:s.total,total:100,nilai:s.total,durasi_detik:r.tEnd,
    jawaban:KL.sc.objects.map((o,i)=>{const x=r.rec[o.id];return `${i+1}:${!x.status?'-':verdictOk(o,x)&&(o.normal||(x.risk===0&&x.action===0))?'B':'S'}`}).join(' ')};
  const hist=LS.get('kl_reports',[]);hist.push(Object.assign({},rec,{rincian:s.parts,terlewat:s.missed.map(o=>o.id),salah_identifikasi:s.falseId.map(o=>o.id),instrumen_salah:s.wrongTool}));LS.set('kl_reports',hist.slice(-50));
  return VRKit.submit(rec).then(v=>{r.sent=v==='sent'?'✓ Hasil dikirim ke rekap dosen.':v==='queued'?'Belum terkirim (offline); akan dikirim otomatis nanti.':'Rekap dosen belum diatur; hasil tersimpan di perangkat ini.';K.draw()})}
KL.submit=submit;

/* ---------- Invisible Hazard Mode ---------- */
KL.hz={};
function hazardAllowed(){const r=KL.run;if(!r)return false;return r.mode==='explore'||r.mode==='guided'||r.phase!=='inspect'}
function setHazards(on){KL.hz=on;for(const h of KL.sc.hazards){const g=KL.world.hazards[h.id];if(g)g.visible=!!on[h.id]}if(KL.run)Object.keys(on).forEach(k=>{if(on[k])KL.run.hazardSeen[k]=true})}
KL.setHazards=setHazards;
function hazardView(){const sc=KL.sc,ok=hazardAllowed();
  if(!ok)return{tag:'Invisible Hazard Mode',title:'Belum tersedia',body:['Pada mode '+KL.MODES[KL.run?KL.run.mode:'assessment'][0]+' visualisasi bahaya tak kasatmata dibuka setelah inspeksi selesai, agar tidak menjadi petunjuk jawaban.'],opts:[back]};
  const on=sc.hazards.filter(h=>KL.hz[h.id]);
  const last=sc.hazards.find(h=>h.id===KL.hzLast&&KL.hz[h.id])||on[on.length-1];
  return{tag:'Invisible Hazard Mode · visualisasi edukatif',title:'Bahaya yang tidak terlihat',
    body:[...(on.length?[`Aktif: ${on.map(h=>h.name.toLowerCase()).join(', ')}.`,`§Keterbatasan · ${last.name}`,last.limit]:['Pilih lapisan di bawah. Keterbatasan setiap lapisan ditampilkan saat lapisan dinyalakan.']),'·Visualisasi menyesuaikan kondisi: setelah intervensi, sumber bahaya yang sudah diperbaiki tidak ditampilkan lagi.'],
    opts:[...sc.hazards.map(h=>({t:(KL.hz[h.id]?'● ':'○ ')+h.name,fn:()=>{const n=Object.assign({},KL.hz);n[h.id]=!n[h.id];KL.hzLast=h.id;setHazards(n);KL.K.draw()}})),
      row({t:'Semua',fn:()=>{const n={};sc.hazards.forEach(h=>n[h.id]=true);setHazards(n);KL.K.draw()}},{t:'Matikan',fn:()=>{setHazards({});KL.K.draw()}}),
      {t:'‹ Kembali',fn:()=>open(KL.run&&KL.run.phase==='eval'?'eval':'main')}]}}

/* ---------- kenyamanan ---------- */
function comfortView(){const s=KL.settings,K=KL.K,tog=(k,v)=>{s[k]=v;KL.save();K.draw()};
  return{tag:'Kenyamanan & kualitas VR',title:'Kenyamanan',
    body:[`• Posisi: ${s.stance==='seat'?'Duduk (tinggi pandang dinaikkan 45 cm di headset)':'Berdiri / stasioner'}`,`• Belok stik kanan: ${s.turn?s.turn+'° patah (snap)':'mati'}`,
      `• Kualitas: ${(QUAL[s.quality]||QUAL.medium).name} · FPS di HUD: ${s.showFps?'ya':'tidak'} · Suara: ${s.sound?'ya':'tidak'}`,
      '·Berpindah hanya dengan teleport (fade singkat); kamera tidak pernah digerakkan otomatis. Tombol B/Y = jeda. Bila pusing: berhenti, lepas headset, duduk.'],
    opts:[row({t:'Berdiri',fn:()=>{tog('stance','stand');KL.respawn()}},{t:'Duduk',fn:()=>{tog('stance','seat');KL.respawn()}},{t:'↻ Reset arah',fn:()=>KL.respawn()}),
      row({t:'Belok 30°',fn:()=>tog('turn',30)},{t:'45°',fn:()=>tog('turn',45)},{t:'Belok mati',fn:()=>tog('turn',0)}),
      row({t:'Rendah',fn:()=>{tog('quality','low');applyQuality()}},{t:'Sedang',fn:()=>{tog('quality','medium');applyQuality()}},{t:'Tinggi',fn:()=>{tog('quality','high');applyQuality()}},{t:'FPS',fn:()=>tog('showFps',!s.showFps)}),
      row({t:'Suara: '+(s.sound?'ya':'tidak'),fn:()=>tog('sound',!s.sound)}),
      {t:'‹ Kembali',fn:()=>open(KL.paused?'pause':KL.run?'main':'brief')}]}}
})();
