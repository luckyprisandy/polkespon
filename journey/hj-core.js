/* AVATAR Human Journey — inti (scene manager, kenyamanan VR, audio, misi & penilaian, pusat kendali fisiologi)
   Dibangun DI ATAS vrkit.js (tanpa mengubah vrkit.js): VRKit menyediakan renderer, WebXR, kontroler, panel kanvas, keluar VR.
   Setiap journey mendaftarkan scene lewat HJ.registerJourney / HJ.registerScene. Lihat journey/docs/ARSITEKTUR.md */
(function(){
const {V,textPlane}=HJBio;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const HJ=window.HJ={journeys:[],scenes:{},V,LS,shuf,clamp,version:'0.1.0-vertical-slice'};

/* ---------- Pengaturan (disimpan di perangkat) ---------- */
const DEF={mode:'guided',stance:'stand',turn:30,reduceMotion:false,quality:'medium',sound:true,narration:false,labels:true,bloodColor:'real',showFps:false};
HJ.settings=Object.assign({},DEF,LS.get('hj_settings',{}));
HJ.saveSettings=()=>LS.set('hj_settings',HJ.settings);
/* Parameter FISIOLOGI (model) dipisah dari parameter VISUALISASI (tampilan). */
HJ.phys={hr:75,hb:15,sao2:.98,svo2:.75,pao2:95};
HJ.vis={speed:.5,rbc:true,wbc:true,plt:true,opacity:1};
HJ.QUALITY={low:{name:'Rendah',pr:1,xr:1.0,cells:.55,mol:.55},medium:{name:'Sedang',pr:1.5,xr:1.2,cells:1,mol:1},high:{name:'Tinggi',pr:2,xr:1.4,cells:1.5,mol:1.4}};
HJ.q=()=>HJ.QUALITY[HJ.settings.quality]||HJ.QUALITY.medium;
HJ.MODES={explore:['Explore','Jelajah bebas tanpa penilaian.'],guided:['Guided','Dipandu langkah demi langkah dengan petunjuk dan umpan balik.'],practice:['Practice','Selesaikan misi sendiri; umpan balik setelah tiap jawaban.'],assessment:['Assessment','Evaluasi tanpa petunjuk; pembahasan di laporan akhir.']};

/* ---------- Kandungan O2 terikat Hb ----------
   CaO2-bound (mL O2/dL darah) = 1,34 (mL O2/g Hb) × Hb (g/dL) × SaO2 (fraksi). O2 terlarut plasma (0,003 × PaO2) TIDAK dihitung. */
HJ.cao2Bound=(hb=HJ.phys.hb,sat=HJ.phys.sao2)=>1.34*hb*sat;
HJ.num=(v,d=1)=>v.toFixed(d).replace('.',',');

/* ---------- Pendaftaran journey & scene ---------- */
HJ.registerJourney=j=>{HJ.journeys.push(j);return j};
HJ.registerScene=(id,def)=>{def.id=id;HJ.scenes[id]=def;return def};

/* Konfigurasi modul. Bawaan = Human Journey (Modul 12). Modul lain yang memakai inti ini (mis. AVATAR GENESIS)
   cukup memanggil HJ.init({...}) dengan nilai sendiri; tidak ada salinan mesin kedua. */
HJ.cfg={id:'m12-human-journey',title:'AVATAR Human Journey',short:'Human Journey',
  subtitle:'Modul 12 · An Immersive Journey Inside the Human Body · Journey 01 lengkap (menunggu validasi dosen)',
  tag:'Human Journey',accent:'#08b3a6',bg:0x031014,centerName:'Human Journey Center',modulPrefix:'m12-human-journey/',reportsKey:'hj_reports',
  reportTitle:run=>'Human Journey · The Blood Odyssey'+(run.patho&&HJ.PATHO?' · patologi: '+HJ.PATHO[run.patho].name:''),
  tip:'Seret untuk menoleh · klik objek, kartu, atau tombol panel · pengguna tetap diam (stasioner)'};
HJ.init=function(cfg){Object.assign(HJ.cfg,cfg||{});const C=HJ.cfg;
  const K=VRKit.create({id:C.id,title:C.title,short:C.short,
    subtitle:C.subtitle,
    tag:C.tag,intro:'',accent:C.accent,world:true,env:false,pedestal:false,rotate:false,bg:C.bg,
    quiz:[],examCount:0,modes:{hj:{pick:true,explode:false,view:()=>HJ.view(),onPick:(k,h)=>HJ.onPick(k,h),update:(dt,t)=>HJ.update(dt,t)}}});
  HJ.K=K;const {S,cam,rig,R}=K;
  /* sembunyikan lantai bawaan vrkit (mode dunia mengurus lingkungannya sendiri) */
  S.children.forEach(o=>{if(o.isMesh&&o!==K.panel&&o.geometry&&o.geometry.type==='CircleGeometry')o.visible=false});
  HJ.lights=S.children.filter(o=>o.isLight);
  K.walk=()=>{};                         // stasioner: roda mouse tidak menggerakkan pengguna
  K.menuBtn={t:'Kembali ke '+C.centerName,fn:()=>HJ.exitToCenter()};
  applyQuality(false);

  /* ---------- fade (bola hitam menempel di kepala) ---------- */
  const fadeM=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0,side:THREE.BackSide,depthTest:false,depthWrite:false});
  const fade=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),fadeM);fade.renderOrder=999;fade.visible=false;cam.add(fade);
  const fadeTxt=textPlane(['',''],{w:1024,h:256,ww:.22,bg:'rgba(0,0,0,0)',fs:64,fs2:40,lh:80,pad:100,ro:1000});fadeTxt.material.depthTest=false;fadeTxt.position.set(0,0,-.2);fadeTxt.visible=false;cam.add(fadeTxt);
  HJ._fade={m:fadeM,mesh:fade,txt:fadeTxt,a:0,target:0,cb:null};

  /* ---------- HUD kecil di atas panel (lokasi, fase, nilai, FPS) ---------- */
  const hud=textPlane(['',''],{w:1024,h:150,ww:.72,fs:34,fs2:28,lh:48,pad:52,align:'left',bg:'rgba(4,26,30,.88)',border:'#1aa39f'});
  hud.position.set(0,.52,0);K.panel.add(hud);
  /* panel & HUD selalu di depan geometri scene (tidak tertutup dinding/organ) */
  K.panel.material.depthTest=false;K.panel.renderOrder=50;hud.material.depthTest=false;hud.renderOrder=51;HJ._hud={mesh:hud,last:''};
  K.logo3d&&(K.logo3d.visible=false);
  const tip=document.getElementById('vk-tip');if(tip)tip.textContent=C.tip;

  /* ---------- penempatan panel: mengikuti arah kepala dengan malas ---------- */
  const head=V(0,0,0),fwd=V(0,0,0);let uiYaw=null;
  const headYaw=()=>{cam.getWorldDirection(fwd);return Math.atan2(-fwd.x,-fwd.z)};
  HJ.headYaw=headYaw;
  K.placeUI=force=>{const p=K.panel;cam.getWorldPosition(head);const yaw=headYaw();
    if(force||uiYaw===null||Math.abs(((yaw-uiYaw+Math.PI*3)%(Math.PI*2))-Math.PI)>.7)uiYaw=yaw;
    const el=R.domElement,portrait=!R.xr.isPresenting&&el.clientWidth/Math.max(1,el.clientHeight)<.9;
    const off=(R.xr.isPresenting?V(.36,-.22,-.66):portrait?V(0,-.38,-1.6):V(.62,-.3,-1.2)).applyAxisAngle(V(0,1,0),uiYaw);
    const want=head.clone().add(off);if(force)p.position.copy(want);else p.position.lerp(want,.08);p.lookAt(head)};

  /* ---------- audio (WebAudio, dibuat setelah gestur pertama) ---------- */
  const unlock=()=>HJ.audio.init();
  window.addEventListener('pointerdown',unlock);K.ctrls.forEach(c=>c.addEventListener('select',unlock));

  /* ---------- kontroler: stik kanan = belok patah; B/Y = jeda & pusat kendali ---------- */
  let snapCD=0;const prevB={};
  K.panelResetBtns=[3];
  HJ.readPads=dt=>{const s=R.xr.getSession&&R.xr.getSession();if(!s)return;if(K.panelGrabbing&&K.panelGrabbing())return;
    for(const src of s.inputSources){const gp=src.gamepad;if(!gp)continue;const id=src.handedness||'x';
      if(gp.axes.length>=4&&src.handedness==='right'&&HJ.settings.turn>0){const x=gp.axes[2];snapCD-=dt;
        if(Math.abs(x)>.7&&snapCD<=0){snapCD=.35;cam.getWorldPosition(head);const before=head.clone();rig.rotation.y-=Math.sign(x)*HJ.settings.turn*Math.PI/180;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.add(before.sub(head));K.placeUI(true)}}
      const b=!!(gp.buttons[5]&&gp.buttons[5].pressed);if(b&&!prevB[id]){HJ.togglePause()}prevB[id]=b}};

  R.xr.addEventListener&&R.xr.addEventListener('sessionstart',()=>{setTimeout(()=>{HJ.respawn();K.placeUI(true)},60)});
  R.xr.addEventListener&&R.xr.addEventListener('sessionend',()=>{setTimeout(()=>{HJ.respawn();K.placeUI(true)},80)});

  K.start();K.go('hj');
  HJ.go(new URLSearchParams(location.search).get('scene')||'center',{instant:true});
};

/* ---------- pencahayaan per scene (memakai lampu bawaan vrkit: hemisfer + 2 directional) ---------- */
HJ.setLights=o=>{const [h,d1,d2]=HJ.lights;if(h){h.color.set(o.sky||0xffffff);h.groundColor.set(o.ground||0x333333);h.intensity=o.hemi!==undefined?o.hemi:.8}
  if(d1){d1.color.set(o.key||0xffffff);d1.intensity=o.dir!==undefined?o.dir:.8;if(o.keyPos)d1.position.set(...o.keyPos)}if(d2){d2.intensity=o.dir2!==undefined?o.dir2:.3}
  HJ.K.S.background=new THREE.Color(o.bg!==undefined?o.bg:0x031014);HJ.K.S.fog=o.fog?new THREE.FogExp2(o.fog[0],o.fog[1]):null};

/* ---------- kualitas grafis ---------- */
function applyQuality(){const K=HJ.K,q=HJ.q();if(!K)return;if(!K.R.xr.isPresenting){K.R.setPixelRatio(Math.min(devicePixelRatio,q.pr));try{K.R.xr.setFramebufferScaleFactor(q.xr)}catch(e){}}
  try{if(K.R.xr.setFoveation)K.R.xr.setFoveation(1)}catch(e){}}
HJ.applyQuality=applyQuality;

/* ---------- penempatan pengguna (stasioner + teleport) ---------- */
HJ.spawn={x:0,z:0,yaw:0,y:0,pitch:0};
HJ.place=(p,o={})=>{const {cam,rig,R}=HJ.K,head=V();HJ.spawnNow=p;
  const seat=R.xr.isPresenting&&HJ.settings.stance==='seat'?.45:0;
  const yawWant=p.yaw||0;
  if(R.xr.isPresenting){cam.updateMatrixWorld(true);const fw=V();cam.getWorldDirection(fw);const camYaw=Math.atan2(-fw.x,-fw.z)-rig.rotation.y;
    rig.rotation.y=yawWant-camYaw;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.x+=p.x-head.x;rig.position.z+=p.z-head.z;
    rig.position.y=(p.headY!==undefined?p.headY-cam.position.y:(p.y||0))+seat}
  else{rig.position.set(p.x,(p.headY!==undefined?p.headY-1.6:(p.y||0)),p.z);rig.rotation.y=yawWant;cam.position.set(0,1.6,0);cam.rotation.order='YXZ';cam.rotation.set(p.pitch||0,0,0)}
  rig.updateMatrixWorld(true);HJ.K.placeUI(true)};
HJ.respawn=()=>HJ.place(HJ.spawnNow||HJ.spawn);
HJ.teleport=(p)=>HJ.fadeThen(()=>HJ.place(p),{dur:.22});

/* ---------- fade ---------- */
HJ.fadeThen=(cb,o={})=>{const f=HJ._fade;f.dur=o.dur||.35;f.target=1;f.cb=cb;f.hold=o.hold||0;f.mesh.visible=true;
  if(o.text){f.txt.userData.redraw(o.text,{bg:'rgba(0,0,0,0)',color:'#bff1ec',sub:'#7fd6cf'});f.txt.visible=true}else f.txt.visible=false;
  if(o.instant){f.a=1;f.m.opacity=1}};
function fadeTick(dt){const f=HJ._fade;if(!f.mesh.visible)return;
  if(f.target===1){f.a=Math.min(1,f.a+dt/f.dur);if(f.a>=1){if(f.hold>0){f.hold-=dt}else{const cb=f.cb;f.cb=null;f.target=0;if(cb)cb()}}}
  else{f.a=Math.max(0,f.a-dt/(f.dur*1.2));if(f.a<=0){f.mesh.visible=false;f.txt.visible=false}}
  f.m.opacity=f.a;f.txt.material.opacity=Math.min(1,f.a*1.5)}

/* ---------- scene manager ---------- */
HJ.cur=null;HJ.page=null;HJ.paused=false;HJ.simT=0;
HJ.go=(id,o={})=>{const def=HJ.scenes[id];if(!def){console.warn('Scene tidak ada:',id);return}
  const swap=()=>{HJ.say('');disposeScene();HJ.page=null;HJ.paused=false;buildScene(def,o.arg);HJ.K.draw()};
  if(o.instant){swap();return}
  HJ.fadeThen(swap,{text:o.text,hold:o.text?1.4:0,dur:.4})};
function buildScene(def,arg){const K=HJ.K,group=new THREE.Group();K.S.add(group);
  const ctx={def,group,names:{},picks:[],labels:[],tickers:[],disposables:[],arg,
    pick:(m,k)=>{K.pick(m,k);ctx.picks.push(m);return m},
    label:(t,p,parent,size)=>{const s=K.label(t,p,parent||group,size);ctx.labels.push(s);s.visible=HJ.settings.labels;return s},
    add:(o)=>{group.add(o);return o},own:(x)=>{ctx.disposables.push(x);return x}};
  HJ.cur=ctx;HJ.T=null;HJ.uiHandlers={};
  const inst=def.build(ctx)||{};Object.assign(ctx,inst);
  HJ.spawn=Object.assign({x:0,z:0,yaw:0},inst.spawn||{});HJ.place(HJ.spawn);
  HJ.audio.ambient(inst.ambient||null);
  if(HJ.run&&def.journey){HJ.run.visited[def.id]=true;HJ.run.sceneNow=def.id}
  HJ.fpsReset(def.id)}
function disposeScene(){const c=HJ.cur;if(!c)return;const K=HJ.K;
  if(c.dispose)try{c.dispose()}catch(e){console.error(e)}
  for(const m of c.picks){const i=K.picks.indexOf(m);if(i>=0)K.picks.splice(i,1)}
  const seen=new Set();const free=o=>{if(!o||seen.has(o))return;seen.add(o);o.dispose&&o.dispose()};
  c.group.traverse(o=>{if(o.geometry)free(o.geometry);const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];
    for(const m of ms){for(const k of['map','bumpMap','normalMap','emissiveMap','alphaMap','roughnessMap'])if(m[k])free(m[k]);free(m)}});
  c.disposables.forEach(free);K.S.remove(c.group);HJ.cur=null;K.clearSel()}
HJ.disposeScene=disposeScene;
HJ.labelsVisible=on=>{HJ.settings.labels=on;HJ.saveSettings();if(HJ.cur)HJ.cur.labels.forEach(s=>s.visible=on)};

/* ---------- loop ---------- */
HJ.update=(dt,t)=>{fadeTick(dt);HJ.readPads(dt);HJ.K.placeUI(false);fpsTick(dt);
  const sdt=HJ.paused?0:dt*HJ.vis.speed;HJ.simT+=sdt;
  const c=HJ.cur;if(c&&c.update)c.update(dt,sdt,t);
  HJ.audio.tick(dt);hudTick()};

/* ---------- HUD ---------- */
HJ.hudText=null;
function hudTick(){const c=HJ.cur;let l1=c?(c.place||c.def.title):'',l2=c&&c.status?c.status():'';
  if(HJ.paused)l2='⏸ Dijeda · tekan Lanjutkan (atau tombol B/Y)';
  if(HJ.patho)l1='⚠ '+HJ.PATHO[HJ.patho].short+' · '+l1;if(HJ.settings.showFps)l1+=`   ·   ${HJ.fps.now} FPS`;
  const s=l1+'|'+l2;if(s===HJ._hud.last)return;HJ._hud.last=s;HJ._hud.mesh.userData.redraw([l1,l2],{align:'left'})}

/* ---------- FPS (diukur nyata, termasuk saat di headset) ---------- */
HJ.fps={now:0,acc:0,n:0,per:{}};
HJ.fpsReset=id=>{HJ.fps.scene=id;HJ.fps.per[id]=HJ.fps.per[id]||{min:999,sum:0,n:0}};
function fpsTick(dt){const f=HJ.fps;f.acc+=dt;f.n++;if(f.acc>=1){f.now=Math.round(f.n/f.acc);f.acc=0;f.n=0;const p=f.per[f.scene];if(p&&!HJ._fade.mesh.visible){p.min=Math.min(p.min,f.now);p.sum+=f.now;p.n++}}}

/* ---------- interaksi ---------- */
HJ.uiHandlers={};
HJ.onPick=(k,h)=>{if(HJ._fade.mesh.visible)return;
  if(k.startsWith('tp:')){const c=HJ.cur;const vp=c&&c.viewpoints&&c.viewpoints[+k.slice(3)];if(vp)HJ.teleport(vp);return}
  if(HJ.uiHandlers[k]){HJ.uiHandlers[k](h);return}
  if(HJ.T&&HJ.T.active&&HJ.taskPick(k))return;
  const c=HJ.cur;if(c&&c.onPick)c.onPick(k,h)};

/* ---------- panel ---------- */
HJ.view=()=>{if(HJ.page)return pageView(HJ.page);const c=HJ.cur;if(!c)return{title:'Memuat…'};
  if(HJ.T&&HJ.T.active)return HJ.taskView();return c.view?c.view():{title:c.def.title}};
HJ.open=p=>{HJ.page=typeof p==='string'?{kind:p}:p;HJ.K.draw()};
HJ.close=()=>{HJ.page=null;HJ.K.draw()};
HJ.togglePause=()=>{HJ.paused=!HJ.paused;if(HJ.paused)HJ.open('control');else HJ.close()};
const row=(...b)=>({row:b});
HJ.globalRow=()=>row({t:'⏸ Jeda / Kendali',fn:()=>{HJ.paused=true;HJ.open('control')}},{t:'⚙ Kenyamanan',fn:()=>HJ.open('comfort')},{t:'🗺 Peta',fn:()=>HJ.open('map')});

function pageView(p){const s=HJ.settings,K=HJ.K;if(HJ.pageViews&&HJ.pageViews[p.kind])return HJ.pageViews[p.kind](p);
  if(p.kind==='control'){const ph=HJ.phys,vi=HJ.vis,c=HJ.cur;const cao=HJ.cao2Bound();
    const step=(o,k,d,a,b)=>{o[k]=Math.round(clamp(o[k]+d,a,b)*100)/100;K.draw()};
    return{tag:'Physiology Control Center · '+(c?c.def.title:''),title:HJ.paused?'Dijeda':'Berjalan',
      body:['§Parameter fisiologi (model)',`• Denyut jantung ${ph.hr} kali/menit · Hb ${ph.hb} g/dL · SaO₂ ${Math.round(ph.sao2*100)}%`,
        `• CaO₂ terikat Hb = 1,34 × ${ph.hb} × ${HJ.num(ph.sao2,2)} = ${HJ.num(cao)} mL O₂/dL darah`,
        '·Rumus hanya O₂ yang terikat hemoglobin; O₂ terlarut plasma (±1,5%) tidak dihitung. Mengubah angka di sini tidak mengubah tampilan sel; untuk itu pilih kondisi di Pathology Mode.',`• Kondisi: ${HJ.pathoName?HJ.pathoName():'Normal'}`,
        '§Parameter visualisasi (tampilan, bukan pengukuran klinis)',`• Kecepatan animasi ${vi.speed}× · transparansi struktur ${Math.round(vi.opacity*100)}% · eritrosit ${vi.rbc?'tampil':'sembunyi'} · leukosit ${vi.wbc?'tampil':'sembunyi'} · trombosit ${vi.plt?'tampil':'sembunyi'}`],
      opts:[row({t:'HR −5',fn:()=>step(ph,'hr',-5,40,180)},{t:'HR +5',fn:()=>step(ph,'hr',5,40,180)},{t:'Hb −1',fn:()=>step(ph,'hb',-1,6,20)},{t:'Hb +1',fn:()=>step(ph,'hb',1,6,20)}),
        row({t:'SaO₂ −2%',fn:()=>step(ph,'sao2',-.02,.7,1)},{t:'SaO₂ +2%',fn:()=>step(ph,'sao2',.02,.7,1)},{t:'Normal',fn:()=>{if(HJ.patho)HJ.setPatho(null);else{Object.assign(ph,{hr:75,hb:15,sao2:.98,svo2:.75});K.draw()}}}),
        ...(HJ.PATHO?[row({t:'⚠ Pathology Mode: '+(HJ.patho?HJ.PATHO[HJ.patho].short:'Normal')+' ›',fn:()=>HJ.open('patho')})]:[]),
        row({t:'Animasi −',fn:()=>step(vi,'speed',-.25,.25,1.5)},{t:'Animasi +',fn:()=>step(vi,'speed',.25,.25,1.5)},{t:'Transparan −',fn:()=>{step(vi,'opacity',-.2,.2,1);HJ.cur&&HJ.cur.onVis&&HJ.cur.onVis()}},{t:'Transparan +',fn:()=>{step(vi,'opacity',.2,.2,1);HJ.cur&&HJ.cur.onVis&&HJ.cur.onVis()}}),
        row({t:'Eritrosit',fn:()=>{vi.rbc=!vi.rbc;HJ.cur&&HJ.cur.onVis&&HJ.cur.onVis();K.draw()}},{t:'Leukosit',fn:()=>{vi.wbc=!vi.wbc;HJ.cur&&HJ.cur.onVis&&HJ.cur.onVis();K.draw()}},{t:'Trombosit',fn:()=>{vi.plt=!vi.plt;HJ.cur&&HJ.cur.onVis&&HJ.cur.onVis();K.draw()}}),
        row({t:HJ.paused?'▶ Lanjutkan':'⏸ Jeda',fn:()=>{HJ.paused=!HJ.paused;K.draw()}},{t:'↺ Ulang scene',fn:()=>{const id=HJ.cur.def.id;HJ.go(id)}},{t:'🗺 Peta',fn:()=>HJ.open('map')}),
        row({t:'Tutup panel',fn:()=>{HJ.paused=false;HJ.close()}},{t:'Keluar ke Center',fn:()=>HJ.exitToCenter()})]}}
  if(p.kind==='comfort'){const tog=(k,v)=>{s[k]=v;HJ.saveSettings();K.draw()};
    return{tag:'Pengaturan kenyamanan & kualitas',title:'Kenyamanan VR',
      body:[`• Posisi: ${s.stance==='seat'?'Duduk (tinggi pandang dinaikkan 45 cm di headset)':'Berdiri / stasioner'}`,`• Belok dengan stik kanan: ${s.turn?s.turn+'° patah (snap)':'mati'}`,
        `• Kurangi gerak latar: ${s.reduceMotion?'aktif (aliran sel diperlambat kuat)':'tidak'} · Label anatomi: ${s.labels?'tampil':'sembunyi'}`,
        `• Kualitas: ${HJ.q().name} (berlaku penuh di scene berikutnya; skala resolusi VR berlaku saat masuk VR berikutnya) · FPS di HUD: ${s.showFps?'ya':'tidak'}`,
        `• Suara: ${s.sound?'aktif':'mati'} · Narasi suara (Guided): ${s.narration?'aktif':'mati'}${HJ.audio.voice()?'':' (suara Bahasa Indonesia tidak tersedia di peramban ini)'}`,
        '·Kamera tidak pernah digerakkan atau diputar otomatis. Perpindahan memakai fade. Bila pusing: berhenti, lepas headset, duduk.'],
      opts:[row({t:'Berdiri',fn:()=>{tog('stance','stand');HJ.respawn()}},{t:'Duduk',fn:()=>{tog('stance','seat');HJ.respawn()}},{t:'↻ Reset arah',fn:()=>HJ.respawn()}),
        row({t:'Belok 30°',fn:()=>tog('turn',30)},{t:'45°',fn:()=>tog('turn',45)},{t:'Belok mati',fn:()=>tog('turn',0)}),
        row({t:'Kurangi gerak: '+(s.reduceMotion?'ya':'tidak'),fn:()=>tog('reduceMotion',!s.reduceMotion)},{t:'Label: '+(s.labels?'ya':'tidak'),fn:()=>{HJ.labelsVisible(!s.labels);K.draw()}}),
        row({t:'Rendah',fn:()=>{tog('quality','low');applyQuality()}},{t:'Sedang',fn:()=>{tog('quality','medium');applyQuality()}},{t:'Tinggi',fn:()=>{tog('quality','high');applyQuality()}},{t:'FPS',fn:()=>tog('showFps',!s.showFps)}),
        row({t:'Suara: '+(s.sound?'ya':'tidak'),fn:()=>{tog('sound',!s.sound);HJ.audio.ambient(HJ.cur&&HJ.cur.ambient)}},{t:'Narasi: '+(s.narration?'ya':'tidak'),fn:()=>tog('narration',!s.narration)}),
        {t:'Tutup',fn:()=>HJ.close()}]}}
  if(p.kind==='map')return HJ.mapView();
  if(p.kind==='info')return{tag:p.tag||'Info',title:p.title,body:p.body,opts:[...(p.opts||[]),{t:'Tutup',fn:()=>HJ.close()}]};
  return{title:'…'}}

/* ---------- Peta perjalanan ---------- */
HJ.mapView=()=>{const j=HJ.journeyOf(HJ.cur&&HJ.cur.def.journey)||HJ.journeys[0],run=HJ.run;
  return{tag:'Peta perjalanan · '+j.name,title:j.route||'Rute',body:j.scenes.map(sc=>{const d=HJ.scenes[sc.id],now=HJ.cur&&HJ.cur.def.id===sc.id;
    const done=run&&run.done[sc.id];const avail=!!d&&d.build&&!sc.locked;
    return (now?'>':avail?(done?'✓ ':'·'):'·')+`${sc.n} ${sc.name}${avail?'':' — belum dibangun'}`}),
    opts:[{t:'Tutup',fn:()=>HJ.close()}]}};
HJ.journeyOf=id=>HJ.journeys.find(j=>j.id===id);

/* ---------- Narasi ---------- */
HJ.say=text=>{try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();if(!text||!HJ.settings.narration)return;const v=HJ.audio.voice();if(!v)return;
  const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=1;ss.speak(u)}catch(e){}};

/* ---------- Audio ---------- */
HJ.audio=(function(){let AC=null,master=null,amb=null,ambKind=null,pulse=0;
  const A={};
  A.init=()=>{if(AC){AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);A.ambient(ambKind)}catch(e){AC=null}};
  A.voice=()=>{try{const vs=speechSynthesis.getVoices();return vs.find(v=>/^id/i.test(v.lang))||null}catch(e){return null}};
  function noiseBuf(){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.5}return b}
  A.ambient=kind=>{ambKind=kind;if(!AC)return;if(amb){const g=amb.g;g.gain.setTargetAtTime(0,AC.currentTime,.3);const nodes=amb.nodes;setTimeout(()=>nodes.forEach(n=>{try{n.stop()}catch(e){}}),1500);amb=null}
    if(!kind||!HJ.settings.sound)return;const g=AC.createGain();g.gain.value=0;g.connect(master);const nodes=[];
    if(kind==='hub'){[110,164.81,220.5].forEach((f,i)=>{const o=AC.createOscillator();o.type='sine';o.frequency.value=f;const og=AC.createGain();og.gain.value=[.05,.03,.015][i];o.connect(og).connect(g);o.start();nodes.push(o)});
      const lfo=AC.createOscillator();lfo.frequency.value=.07;const lg=AC.createGain();lg.gain.value=.015;lfo.connect(lg).connect(g.gain);lfo.start();nodes.push(lfo)}
    else{const src=AC.createBufferSource();src.buffer=noiseBuf();src.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind==='lung'?900:380;src.connect(lp).connect(g);src.start();nodes.push(src)}
    g.gain.setTargetAtTime(kind==='hub'?.6:.5,AC.currentTime,.8);amb={g,nodes,kind}};
  /* desir aliran mengikuti denyut (dipanggil scene pada awal sistol) */
  A.pulse=()=>{if(!AC||!amb||amb.kind==='hub')return;const t=AC.currentTime,g=amb.g.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(.95,t+.08);g.linearRampToValueAtTime(.4,t+.45)};
  /* bunyi jantung S1/S2 sintetis, posisional (HRTF) */
  A.heart=(type,pos)=>{if(!AC||!HJ.settings.sound)return;const t=AC.currentTime,p=AC.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1.5;
    if(p.positionX){p.positionX.value=pos.x;p.positionY.value=pos.y;p.positionZ.value=pos.z}else p.setPosition(pos.x,pos.y,pos.z);p.connect(master);
    const f=type==='S1'?52:68,d=type==='S1'?.14:.1;[f,f*1.5].forEach((ff,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(ff,t);o.frequency.exponentialRampToValueAtTime(ff*.7,t+d);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?.25:.9,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(p);o.start(t);o.stop(t+d+.05)})};
  A.blip=(ok)=>{if(!AC||!HJ.settings.sound)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(ok?660:220,t);if(ok)o.frequency.setValueAtTime(880,t+.08);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(master);o.start(t);o.stop(t+.3)};
  const P=V(),F=V(),U=V();
  A.tick=()=>{if(!AC)return;const cam=HJ.K.cam,L=AC.listener;cam.getWorldPosition(P);cam.getWorldDirection(F);U.set(0,1,0).applyQuaternion(cam.getWorldQuaternion(new THREE.Quaternion()));
    if(L.positionX){L.positionX.value=P.x;L.positionY.value=P.y;L.positionZ.value=P.z;L.forwardX.value=F.x;L.forwardY.value=F.y;L.forwardZ.value=F.z;L.upX.value=U.x;L.upY.value=U.y;L.upZ.value=U.z}
    else{L.setPosition(P.x,P.y,P.z);L.setOrientation(F.x,F.y,F.z,U.x,U.y,U.z)}};
  return A})();

/* ======================================================================
   MISI & KNOWLEDGE CHECKPOINT
   tipe: info | mcq | pick | dir | seq     (lihat journey/docs/ARSITEKTUR.md)
   ====================================================================== */
HJ.startRun=(journeyId,mode)=>{HJ.run={journey:journeyId,mode,patho:HJ.patho||null,pdone:{},t0:performance.now(),items:[],visited:{},done:{},sceneNow:null};HJ.settings.mode=mode;HJ.saveSettings()};
HJ.startTasks=(list,onDone)=>{const mode=HJ.run?HJ.run.mode:'explore';
  const L=list.filter(t=>mode==='guided'?true:t.type!=='info');
  if(mode==='explore'||!L.length){onDone&&onDone();return}
  HJ.T={list:L,i:0,active:true,onDone,mode};enterTask();HJ.K.draw()};
function enterTask(){const T=HJ.T,t=T.list[T.i];T.phase='ask';T.tries=0;T.wrong=[];T.built=[];T.order=t.type==='mcq'?shuf(t.opts.map((_,i)=>i)):t.type==='seq'?shuf(t.items.map((_,i)=>i)):null;
  T.msg='';const c=HJ.cur;
  /* label anatomi disembunyikan saat misi identifikasi di mode Practice/Assessment (tanpa petunjuk jawaban) */
  if(c)c.labels.forEach(s=>s.visible=HJ.settings.labels&&!((t.type==='pick'||t.type==='dir')&&T.mode!=='guided'));
  if(c&&c.highlight)c.highlight(T.mode==='guided'&&(t.type==='pick'||t.type==='dir')?t.answer:null);
  if(T.mode==='guided')HJ.say(t.type==='info'?t.text:t.q)}
function record(t,ok){const T=HJ.T;HJ.run.items.push({scene:HJ.cur.def.id,sceneTitle:HJ.cur.def.title,id:t.id,q:t.q,topic:t.topic,ok,tries:T.tries,wrong:[...T.wrong],why:t.why,correct:correctText(t),ref:t.ref,type:t.type})}
function correctText(t){if(t.type==='mcq')return t.opts[0];if(t.type==='seq')return t.items.join(' → ');return t.answerText||''}
function nextTask(){const T=HJ.T;T.i++;if(T.i>=T.list.length){T.active=false;const c=HJ.cur;if(c&&c.highlight)c.highlight(null);if(c)c.labels.forEach(s=>s.visible=HJ.settings.labels);HJ.run.done[HJ.cur.def.id]=true;const cb=T.onDone;HJ.T=null;cb&&cb();HJ.K.draw();return}enterTask();HJ.K.draw()}
function answer(ok,label){const T=HJ.T,t=T.list[T.i];T.tries++;if(!ok)T.wrong.push(label);HJ.audio.blip(ok);
  if(T.mode==='assessment'){record(t,ok);nextTask();return}
  if(ok){record(t,T.tries===1);T.phase='fb';T.fbOk=true;HJ.K.draw();return}
  if(T.mode==='guided'){T.msg='Belum tepat. '+(t.hint||'Coba lagi.');HJ.K.draw();return}
  record(t,false);T.phase='fb';T.fbOk=false;HJ.K.draw()}
HJ.taskPick=k=>{const T=HJ.T;if(!T||T.phase!=='ask')return false;const t=T.list[T.i];if(t.type!=='pick'&&t.type!=='dir')return false;
  const ans=Array.isArray(t.answer)?t.answer:[t.answer];const nm=(HJ.cur.names&&HJ.cur.names[k])||k;answer(ans.includes(k),nm);return true};
HJ.taskView=()=>{const T=HJ.T,t=T.list[T.i],n=T.list.length,mode=HJ.MODES[T.mode][0];const tag=`${mode} · ${HJ.cur.def.title} · tugas ${T.i+1}/${n}`;
  if(t.type==='info')return{tag,title:t.title||'Amati',body:[t.text],opts:[{t:'Lanjut ›',fn:nextTask},HJ.globalRow()]};
  if(T.phase==='fb'){const ok=T.fbOk;return{tag,title:ok?'Tepat':'Belum tepat',flag:ok?'#4fd18b':'#ff8a73',body:[...(ok?[]:['Jawaban tepat: '+correctText(t)]),t.why,...(t.ref?['·Sumber: '+t.ref]:[])],opts:[{t:T.i===n-1?'Selesai ›':'Tugas berikutnya ›',fn:nextTask}]}}
  const hint=T.mode==='guided'&&t.hint?['·Petunjuk: '+t.hint]:[];const msg=T.msg?['✗ '+T.msg]:[];
  if(t.type==='mcq')return{tag,title:t.q,body:[...msg],opts:[...T.order.map(i=>({t:t.opts[i],fn:()=>answer(i===0,t.opts[i])})),HJ.globalRow()]};
  if(t.type==='pick'||t.type==='dir')return{tag,title:t.q,body:[t.how||'Arahkan sinar kontroler / klik objek di scene.',...hint,...msg],opts:[HJ.globalRow()]};
  if(t.type==='seq'){const need=t.items.length;
    return{tag,title:t.q,body:[...(T.built.length?['Urutan Anda: '+T.built.map(i=>t.items[i]).join(' → ')]:['Pilih langkah pertama.']),...hint,...msg],
      opts:[...T.order.filter(i=>!T.built.includes(i)).map(i=>({t:t.items[i],fn:()=>{const want=T.built.length;
        if(T.mode==='assessment'){T.built.push(i);if(i!==want)T.wrong.push(t.items[i]);if(T.built.length===need){T.tries=1;const ok=T.wrong.length===0;HJ.audio.blip(ok);record(t,ok);nextTask()}else HJ.K.draw();return}
        if(i===want){T.built.push(i);T.msg='';if(T.built.length===need){T.tries=T.wrong.length+1;HJ.audio.blip(true);record(t,T.wrong.length===0);T.phase='fb';T.fbOk=T.wrong.length===0;if(!T.fbOk)T.fbOk=true}HJ.K.draw()}
        else{T.wrong.push(t.items[i]);HJ.audio.blip(false);T.msg=T.mode==='guided'?('Belum tepat. '+(t.hint||'')):'Belum tepat, coba langkah lain.';HJ.K.draw()}}})),HJ.globalRow()]}}
  return{title:'?'}};

/* ---------- Laporan ---------- */
HJ.report=()=>{const r=HJ.run;if(!r)return null;const items=r.items,ok=items.filter(i=>i.ok).length,tot=items.length;
  const topics=[...new Set(items.filter(i=>!i.ok).map(i=>i.topic))];
  return{mode:r.mode,score:ok,total:tot,nilai:tot?Math.round(ok/tot*100):null,dur:Math.round((performance.now()-r.t0)/1000),items,topics,visited:Object.keys(r.visited),fps:HJ.fps.per}};
HJ.submitReport=()=>{const rep=HJ.report(),K=HJ.K;if(!rep||!rep.total)return Promise.resolve('none');
  const rec={waktu:new Date().toISOString(),nama:K.id.nama,nim:K.id.nim,modul:HJ.cfg.modulPrefix+HJ.run.journey,judul:HJ.cfg.reportTitle(HJ.run),kondisi:HJ.run.patho||'normal',mode:rep.mode,skor:rep.score,total:rep.total,nilai:rep.nilai,durasi_detik:rep.dur,
    jawaban:rep.items.map((it,i)=>`${i+1}:${it.ok?'B':'S'}`).join(' ')};
  const hist=LS.get(HJ.cfg.reportsKey,[]);hist.push(Object.assign({},rec,{topik_ulang:rep.topics}));LS.set(HJ.cfg.reportsKey,hist.slice(-50));
  return VRKit.submit(rec)};

HJ.exitToCenter=()=>{HJ.T=null;HJ.go('center',{text:['Kembali ke '+HJ.cfg.centerName,'']})};
})();
