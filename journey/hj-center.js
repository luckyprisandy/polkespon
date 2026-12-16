/* AVATAR Human Journey — Human Journey Center (hub), Mission Briefing J01, dan Laporan.
   Hologram tubuh memakai Bank Data Model 3D (BodyParts3D © DBCLS, CC BY 4.0) pada skala tubuh asli. */
(function(){
const {V,lin,canvasTex,holoMaterial,portalMaterial,textPlane,glowTexture}=HJBio;
const F='Inter,system-ui,sans-serif';

/* ---------- lingkungan laboratorium futuristik ---------- */
function buildLab(ctx){const g=ctx.group;
  HJ.setLights({sky:0x9fe8ff,ground:0x06181c,hemi:.75,key:0xdff8ff,dir:.55,dir2:.15,bg:0x020b0e,fog:[0x020b0e,.045]});
  const floorT=canvasTex(1024,1024,(x,w,h)=>{const gr=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'#0a2a30');gr.addColorStop(.6,'#061a1f');gr.addColorStop(1,'#03100f');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.strokeStyle='rgba(70,230,255,.10)';x.lineWidth=2;for(let i=0;i<=32;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();x.beginPath();x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke()}
    x.strokeStyle='rgba(70,230,255,.28)';x.lineWidth=3;for(const r of[150,260,380]){x.beginPath();x.arc(w/2,h/2-160,r,0,7);x.stroke()}
    x.strokeStyle='rgba(188,220,18,.5)';x.lineWidth=5;x.beginPath();x.arc(w/2,h/2-160,128,0,7);x.stroke()});
  const fl=new THREE.Mesh(new THREE.CircleGeometry(8,64),new THREE.MeshStandardMaterial({map:floorT,roughness:.35,metalness:.3}));fl.rotation.x=-Math.PI/2;g.add(fl);
  const wallT=canvasTex(2048,512,(x,w,h)=>{x.fillStyle='#04161b';x.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){const X=i*128;x.fillStyle=i%2?'#051c22':'#06222a';x.fillRect(X+4,30,120,h-60);x.fillStyle='rgba(70,230,255,.55)';x.fillRect(X+2,30,2,h-60)}
    x.fillStyle='rgba(188,220,18,.75)';x.fillRect(0,h-92,w,4);
    for(const X of[260,1060,1600]){x.fillStyle='#021015';x.fillRect(X,120,300,170);x.strokeStyle='rgba(70,230,255,.6)';x.lineWidth=3;x.strokeRect(X,120,300,170);
      x.strokeStyle='#4fe3a0';x.lineWidth=3;x.beginPath();for(let k=0;k<=300;k+=3){const t=(k%100)/100;const y=t>.32&&t<.36?-60:t>.36&&t<.4?40:t>.18&&t<.24?-8:t>.55&&t<.68?-14*Math.sin((t-.55)/.13*Math.PI):0;x.lineTo(X+k,205+y)}x.stroke()}
    x.fillStyle='rgba(191,241,236,.85)';x.font=`700 54px ${F}`;x.fillText('HUMAN JOURNEY CENTER',700,90);x.font=`500 26px ${F}`;x.fillStyle='rgba(127,214,207,.8)';x.fillText('AVATAR · Academy of Virtual and Augmented Training for Applied Reality',640,h-40)},[1,1]);
  wallT.wrapS=THREE.RepeatWrapping;wallT.repeat.set(-2,1);
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(8.5,8.5,5,64,1,true),new THREE.MeshBasicMaterial({map:wallT,side:THREE.BackSide,color:0xbfdcdc}));wall.position.y=2.5;wall.rotation.y=Math.PI*.5;g.add(wall);
  const ceil=new THREE.Mesh(new THREE.CircleGeometry(8.5,48),new THREE.MeshBasicMaterial({color:0x030c0f}));ceil.rotation.x=Math.PI/2;ceil.position.y=5;g.add(ceil);
  for(const [r,c] of[[3,0x46e6ff],[5.6,0x1aa39f]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.03,6,96),new THREE.MeshBasicMaterial({color:c}));t.rotation.x=Math.PI/2;t.position.y=4.9;g.add(t)}
  /* platform holografik */
  const P=V(0,0,-2.6);const plat=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.12,.16,48),new THREE.MeshStandardMaterial({color:lin(0x14262b),roughness:.35,metalness:.6}));plat.position.copy(P).setY(.08);g.add(plat);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(1.0,.018,6,96),new THREE.MeshBasicMaterial({color:0xbcdc12}));r1.rotation.x=Math.PI/2;r1.position.copy(P).setY(.165);g.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(.72,.01,6,96),new THREE.MeshBasicMaterial({color:0x46e6ff}));r2.rotation.x=Math.PI/2;r2.position.copy(P).setY(.166);g.add(r2);
  const beamT=canvasTex(8,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(70,230,255,0)');gr.addColorStop(1,'rgba(70,230,255,.55)');x.fillStyle=gr;x.fillRect(0,0,w,h)});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.85,.98,2.3,40,1,true),new THREE.MeshBasicMaterial({map:beamT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,opacity:.45}));beam.position.copy(P).setY(1.31);g.add(beam);
  /* debu cahaya */
  const n=220,pp=new Float32Array(n*3);for(let i=0;i<n;i++){pp[i*3]=(Math.random()-.5)*12;pp[i*3+1]=Math.random()*4.5;pp[i*3+2]=(Math.random()-.5)*12}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.05,map:glowTexture('#7ff6ea'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55}));g.add(dust);
  return{P,dust,beam,r1}}

/* ---------- hologram tubuh ---------- */
function buildHolo(ctx,P){const holo=new THREE.Group();holo.position.copy(P).setY(.17);ctx.group.add(holo);
  const st={sys:null,base:null,sysWrap:null,mats:[],loading:false,msg:'Memuat hologram…'};
  const mk=(c,s)=>{const m=holoMaterial(c,s);st.mats.push(m);return m};
  const place=(wrap)=>{wrap.traverse(o=>{if(o.isMesh&&!o.geometry.attributes.normal)o.geometry.computeVertexNormals()});wrap.scale.setScalar(1);wrap.children[0].position.set(0,0,0);wrap.updateMatrixWorld(true)};
  /* siluet + kardiovaskular sebagai dasar */
  HJ.K.loadModel('bp3d-sirkulasi.glb',{parent:holo,pick:false,explode:false,size:1,onLoad:(wrap,parts)=>{if(!ctx.group.parent)return;place(wrap);st.base={wrap,parts};
      const ORG=['paru','paru_ki','otak','hati','ginjal','usus','lambung'];
      for(const [k,arr] of Object.entries(parts))arr.forEach(m=>{m.material.dispose();m.material=k==='kulit'?mk(0x46e6ff,.8):ORG.includes(k)?mk(0x46e6ff,.3):mk(0xff5a5a,1.5);m.userData.sk=k;m.userData.org=ORG.includes(k);ctx.pick(m,'holo')});
      /* pusatkan: kaki di atas platform */
      const ry=holo.rotation.y;holo.rotation.y=0;holo.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(wrap),hp=holo.getWorldPosition(V());holo.rotation.y=ry;
      wrap.position.set(-((b.min.x+b.max.x)/2-hp.x),-(b.min.y-hp.y),-((b.min.z+b.max.z)/2-hp.z));st.off=wrap.position.clone();
      st.msg='';setSys(st.want||'kardio');HJ.K.draw()},onError:()=>{st.msg='Hologram gagal dimuat (buka lewat situs online / server lokal).';HJ.K.draw()}});
  function setSys(id){st.want=id;if(!st.base)return;const S=HJ.SYSTEMS.find(s=>s.id===id);st.sys=S;
    if(st.sysWrap){const w=st.sysWrap;w.traverse(o=>{if(o.isMesh){const i=HJ.K.picks.indexOf(o);if(i>=0)HJ.K.picks.splice(i,1);o.geometry.dispose()}});holo.remove(w);st.sysWrap=null}
    const kard=id==='kardio';
    for(const [k,arr] of Object.entries(st.base.parts))arr.forEach(m=>{if(k==='kulit')return;m.visible=kard;if(!m.userData.org)m.material.uniforms.uC.value.set(S.color)});
    if(S.model&&!kard){st.loading=true;HJ.K.loadModel(S.model,{parent:holo,pick:false,explode:false,size:1,onLoad:(wrap,parts)=>{st.loading=false;if(!ctx.group.parent||st.sys!==S){wrap.parent&&wrap.parent.remove(wrap);return}
        place(wrap);wrap.position.copy(st.off);st.sysWrap=wrap;for(const [k,arr] of Object.entries(parts))arr.forEach(m=>{m.material.dispose();m.material=k==='kulit'||k==='otak'||k==='panggul'||k==='rusuk'?mk(S.color,.18):mk(S.color,.75);ctx.pick(m,'holo')});HJ.K.draw()},
        onError:()=>{st.loading=false}})}
    HJ.K.draw()}
  st.setSys=setSys;st.holo=holo;
  st.tick=(dt,t)=>{holo.rotation.y+=dt*.18;for(const m of st.mats)m.uniforms.uT.value=t};
  return st}

/* ---------- kartu perjalanan (kanvas) ---------- */
function drawIcon(x,j){x.save();x.translate(400,170);x.lineWidth=6;
  const rbc=(cx,cy,s,a)=>{x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle='#b3202a';x.beginPath();x.ellipse(0,0,40*s,26*s,0,0,7);x.fill();x.fillStyle='#7d1119';x.beginPath();x.ellipse(0,0,18*s,10*s,0,0,7);x.fill();x.restore()};
  switch(j.id){
  case'J01':x.strokeStyle='rgba(255,160,150,.6)';x.beginPath();x.moveTo(-90,-70);x.quadraticCurveTo(0,-110,90,-70);x.moveTo(-90,70);x.quadraticCurveTo(0,110,90,70);x.stroke();rbc(-35,-10,1,.4);rbc(30,25,.9,-.3);rbc(45,-40,.7,.9);break;
  case'J02':for(const [a,b] of[[-40,-20],[30,10],[-10,45]]){x.fillStyle='#e8483f';x.beginPath();x.arc(a-14,b,20,0,7);x.arc(a+14,b,20,0,7);x.fill()}break;
  case'J03':x.fillStyle='#f0b27a';for(let i=-2;i<=2;i++){x.beginPath();x.ellipse(i*34,10,14,60,0,0,7);x.fill()}break;
  case'J04':x.strokeStyle='#c9b2ff';x.lineWidth=12;x.beginPath();x.moveTo(0,70);x.lineTo(0,0);x.lineTo(-45,-55);x.moveTo(0,0);x.lineTo(45,-55);x.stroke();break;
  case'J05':x.fillStyle='#b9584e';x.beginPath();x.ellipse(-30,0,40,70,.2,0,7);x.fill();x.beginPath();x.ellipse(40,0,40,70,-.2,0,7);x.fill();break;
  case'J06':x.strokeStyle='#f3ec6a';x.beginPath();x.arc(-40,0,28,0,7);x.moveTo(-12,0);x.lineTo(90,0);for(const a of[-1,-.5,.5,1]){x.moveTo(-40+Math.cos(a+3.1)*28,Math.sin(a+3.1)*28);x.lineTo(-40+Math.cos(a+3.1)*70,Math.sin(a+3.1)*70)}x.stroke();break;
  case'J07':x.fillStyle='#3fc2a0';x.beginPath();x.ellipse(0,0,80,32,-.5,0,7);x.fill();x.fillStyle='#e9fffb';x.beginPath();x.ellipse(-24,16,40,26,-.5,0,Math.PI);x.fill();break;
  case'J08':x.strokeStyle='#ff9ad5';for(const [a,b] of[[-40,0],[30,-30],[30,40]]){x.beginPath();for(let k=0;k<7;k++){const q=k/6*Math.PI*2;x.lineTo(a+Math.cos(q)*28,b+Math.sin(q)*28)}x.stroke()}break}
  x.restore()}
function cardMesh(j,sel){const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
  const draw=(on)=>{x.clearRect(0,0,512,384);const g=x.createLinearGradient(0,0,512,384);g.addColorStop(0,'#06262c');g.addColorStop(1,j.status==='available'?'#3a1014':'#0d1d22');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(4,4,504,376,30):x.rect(4,4,504,376);x.fill();
    x.lineWidth=on?8:4;x.strokeStyle=on?'#bcdc12':j.status==='available'?'#46e6ff':'rgba(127,214,207,.35)';x.stroke();
    x.globalAlpha=j.status==='available'?1:.55;drawIcon(x,j);x.globalAlpha=1;
    x.fillStyle='rgba(127,214,207,.9)';x.font=`700 30px ${F}`;x.fillText('JOURNEY '+j.n,28,52);
    x.fillStyle='#ffffff';x.font=`800 40px ${F}`;x.fillText(j.name,28,290);x.fillStyle='#a9d8d2';x.font=`500 25px ${F}`;x.fillText(j.materi,28,326);x.fillText('⏱ '+j.dur.split(' (')[0],28,360);
    const av=j.status==='available';x.fillStyle=av?'#bcdc12':'#51646a';x.beginPath();x.roundRect?x.roundRect(300,24,190,44,22):x.rect(300,24,190,44);x.fill();x.fillStyle=av?'#06323a':'#e6eeee';x.font=`700 24px ${F}`;x.textAlign='center';x.fillText(av?'TERSEDIA':'SEGERA HADIR',395,54);x.textAlign='left';tex.needsUpdate=true};
  draw(sel);const m=new THREE.Mesh(new THREE.PlaneGeometry(.52,.39),new THREE.MeshBasicMaterial({map:tex,transparent:true}));m.userData.redraw=draw;return m}

/* ---------- peta sirkulasi (kanvas) untuk laporan ---------- */
function drawMap(x,w,h,run){x.fillStyle='#04161b';x.fillRect(0,0,w,h);x.fillStyle='#bff1ec';x.font=`700 40px ${F}`;x.fillText('Peta perjalanan · The Blood Odyssey',40,62);
  const j=HJ.journeyOf('J01'),cx=w/2,cy=h/2+30,R=200;const pts=j.scenes.map((s,i)=>{const a=-Math.PI/2+i/j.scenes.length*Math.PI*2;return[cx+Math.cos(a)*R*1.6,cy+Math.sin(a)*R]});
  x.lineWidth=6;for(let i=0;i<pts.length;i++){const [a,b]=pts[i],[c,d]=pts[(i+1)%pts.length];const done=run&&run.visited[j.scenes[i].id]&&run.visited[j.scenes[(i+1)%pts.length].id];x.strokeStyle=done?'#bcdc12':'rgba(127,214,207,.25)';x.setLineDash(done?[]:[12,10]);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}x.setLineDash([]);
  j.scenes.forEach((s,i)=>{const [a,b]=pts[i],v=run&&run.visited[s.id];x.fillStyle=v?'#08b3a6':s.locked?'#26363a':'#0b3a40';x.beginPath();x.arc(a,b,34,0,7);x.fill();x.fillStyle='#fff';x.font=`800 28px ${F}`;x.textAlign='center';x.fillText(s.n,a,b+10);
    x.font=`500 21px ${F}`;x.fillStyle=v?'#e9fffb':'#7f9a9a';const lbl=s.name.split(':')[0].replace('Mission Briefing (Journey Center)','Briefing');x.fillText(lbl.length>26?lbl.slice(0,25)+'…':lbl,a,b+(b<cy?-46:62));x.textAlign='left'});
  x.fillStyle='#7fd6cf';x.font=`500 22px ${F}`;x.fillText('● dilewati   ○ belum   - - - belum dibangun',40,h-30)}

/* =================== SCENE: Journey Center =================== */
function hubScene(kind){return{journey:kind==='center'?null:'J01',title:kind==='bo-brief'?'Mission Briefing':kind==='bo-report'?'Laporan perjalanan':'Human Journey Center',
 build(ctx){const lab=buildLab(ctx),holo=kind==='bo-report'?null:buildHolo(ctx,lab.P);const K=HJ.K;
  const st={sub:kind==='bo-brief'?{brief:0}:kind==='bo-report'?{report:0}:{home:1},selJ:null,sys:'kardio'};
  /* tombol sistem tubuh */
  const pills=[];
  if(holo)HJ.SYSTEMS.forEach((s,i)=>{const m=textPlane([s.name],{w:512,h:120,ww:.34,fs:44,pad:76,bg:'rgba(4,30,36,.9)',border:'#'+s.color.toString(16).padStart(6,'0')});
    m.position.set(-1.2,1.85-i*.15,-2.05);m.lookAt(0,1.6,0);ctx.add(m);ctx.pick(m,'ui:sys:'+s.id);pills.push(m);
    HJ.uiHandlers['ui:sys:'+s.id]=()=>{st.sys=s.id;holo.setSys(s.id);st.sub={system:s.id};K.draw()}});
  /* kartu perjalanan */
  const cards=[];const slots=[[-56,1.72],[-56,1.26],[-78,1.72],[-78,1.26],[56,1.72],[56,1.26],[78,1.72],[78,1.26]];
  if(kind==='center')HJ.journeys.forEach((j,i)=>{const m=cardMesh(j,false),[a,y]=slots[i],r=2.25,q=a*Math.PI/180;m.position.set(Math.sin(q)*r,y,-Math.cos(q)*r);m.lookAt(0,y,0);ctx.add(m);ctx.pick(m,'ui:card:'+j.id);cards.push(m);
    HJ.uiHandlers['ui:card:'+j.id]=()=>selectJ(j)});
  function selectJ(j){st.selJ=j;cards.forEach((c,i)=>c.userData.redraw(HJ.journeys[i]===j));st.sub={journey:j.id};if(portal)portal.material.uniforms.uOn.value=j.status==='available'?1:.3;K.draw()}
  /* portal */
  let portal=null;
  if(kind!=='bo-report'){portal=new THREE.Mesh(new THREE.CircleGeometry(.5,48),portalMaterial());portal.position.set(1.3,1.35,-2.25);portal.lookAt(0,1.4,0);ctx.add(portal);ctx.pick(portal,'ui:portal');
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.52,.035,8,64),new THREE.MeshStandardMaterial({color:lin(0x1aa39f),emissive:lin(0x0a5a58),metalness:.5,roughness:.3}));portal.add(ring);
    const pl=textPlane([kind==='bo-brief'?'Mulai perjalanan':'Portal · Blood Odyssey'],{w:512,h:96,ww:.42,fs:36,pad:62});pl.position.set(0,-.66,0);portal.add(pl);
    portal.material.uniforms.uOn.value=kind==='bo-brief'?1:.3;
    HJ.uiHandlers['ui:portal']=()=>{if(kind==='bo-brief'){startJourney();return}selectJ(HJ.journeyOf('J01'))}}
  /* papan laporan */
  let board=null;
  if(kind==='bo-report'){const tx=canvasTex(1280,800,(x,w,h)=>drawMap(x,w,h,HJ.run));board=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.25),new THREE.MeshBasicMaterial({map:tx}));board.position.set(-.35,1.55,-2.5);board.lookAt(0,1.55,0);ctx.add(board)}
  if(kind==='bo-brief'&&holo)holo.setSys('kardio');
  if(kind==='bo-report'&&HJ.run&&!HJ.run.sent){HJ.run.sent='mengirim…';HJ.submitReport().then(s=>{HJ.run.sent=s==='sent'?'Nilai terkirim ke rekap dosen.':s==='queued'?'Belum terkirim (offline); akan dikirim otomatis.':s==='none'?'Mode Explore: tidak ada nilai.':'Rekap dosen belum diatur; laporan tersimpan di perangkat ini.';K.draw()})}

  function startJourney(){const mode=HJ.settings.mode;HJ.startRun('J01',mode);HJ.run.visited['bo-brief']=true;HJ.run.done['bo-brief']=true;
    HJ.go('bo-mini',{text:['Miniaturisasi…','Skala diperkecil hingga ukuran sel: 1 m di sini ≈ 10 µm']})}

  /* ---------- panel ---------- */
  const back={t:'‹ Kembali',fn:()=>{st.sub={home:1};K.draw()}};
  function view(){const s=st.sub;
    if(s.home)return{tag:'Modul 12 · Human Journey Center',title:'Selamat datang di Human Journey',body:['Anda berada di laboratorium virtual. Pilih kartu perjalanan di kiri-kanan, atau ketuk nama sistem tubuh di samping hologram untuk melihat perjalanan terkait.',
        '·Journey 01 The Blood Odyssey tersedia lengkap (scene 01–08). Journey 02–08 belum dibangun dan ditandai Segera Hadir.',holo&&holo.msg?'·'+holo.msg:''].filter(Boolean),
      opts:[{t:'▶ Journey 01 · The Blood Odyssey',fn:()=>selectJ(HJ.journeyOf('J01'))},{t:'Daftar 8 perjalanan',fn:()=>{st.sub={list:1};K.draw()}},
        K.row({t:'⚙ Kenyamanan & kualitas',fn:()=>HJ.open('comfort')},{t:'Tentang & sumber',fn:()=>{st.sub={about:0};K.draw()}}),
        ...(HJ.LS.get('hj_reports',[]).length?[{t:'Laporan terakhir',fn:()=>{st.sub={last:1};K.draw()}}]:[]),
        ...(K.R.xr.isPresenting?[]:[{t:'← Menu utama AVATAR',fn:()=>{location.href='index.html'}}])]}
    if(s.list)return{tag:'Human Journey · katalog',title:'Delapan perjalanan',body:HJ.journeys.map(j=>(j.status==='available'?'✓ ':'· ')+`${j.n} ${j.name} — ${j.materi}${j.status==='available'?'':' (Segera hadir)'}`),
      opts:[K.row(...HJ.journeys.slice(0,4).map(j=>({t:j.n,fn:()=>selectJ(j)}))),K.row(...HJ.journeys.slice(4).map(j=>({t:j.n,fn:()=>selectJ(j)}))),back]};
    if(s.journey){const j=HJ.journeyOf(s.journey),av=j.status==='available';
      return{tag:`Journey ${j.n} · ${av?'Tersedia':'Segera hadir'}`,title:j.name,body:[j.desc,`• Materi: ${j.materi}`,`• Estimasi durasi: ${j.dur}`,'§Tujuan pembelajaran',...j.goals.map(g=>'· '+g),
        ...(av?[]:['✗ Belum dapat dimainkan. Perjalanan ini dikembangkan setelah The Blood Odyssey disetujui (Fase 6).'])],
        opts:[...(av?[{t:'▶ Mulai Mission Briefing',fn:()=>HJ.go('bo-brief',{text:['Mission Briefing','The Blood Odyssey']})}]:[]),back]}}
    if(s.system){const S=HJ.SYSTEMS.find(x=>x.id===s.system),js=HJ.journeys.filter(j=>j.systems.includes(S.id));
      return{tag:'Hologram · sistem tubuh',title:'Sistem '+S.name.toLowerCase(),body:[S.info,'§Perjalanan terkait',...js.map(j=>(j.status==='available'?'✓ ':'· ')+`${j.n} ${j.name}${j.status==='available'?'':' (Segera hadir)'}`),
        `·Model: ${S.model?'Bank Data Model 3D AVATAR (BodyParts3D © DBCLS, CC BY 4.0), skala tubuh asli. Warna hologram bukan warna jaringan asli.':'belum tersedia di bank data.'}${holo.loading?' Memuat…':''}`],
        opts:[...js.filter(j=>j.status==='available').map(j=>({t:'▶ '+j.name,fn:()=>selectJ(j)})),back]}}
    if(s.about!==undefined)return HJ.aboutView(s,()=>K.draw(),back);
    if(s.last){const L=HJ.LS.get('hj_reports',[]).slice(-1)[0];return{tag:'Laporan terakhir (perangkat ini)',title:`Nilai ${L.nilai} · mode ${L.mode}`,body:[`${L.nama||'(tanpa nama)'} · ${new Date(L.waktu).toLocaleString('id-ID')}`,`Benar ${L.skor}/${L.total}, durasi ${L.durasi_detik} detik.`,...(L.topik_ulang&&L.topik_ulang.length?['§Materi untuk diulang',...L.topik_ulang.map(t=>'· '+t)]:['✓ Tidak ada materi yang perlu diulang.'])],opts:[back]}}
    if(s.brief!==undefined)return briefView(s);
    if(s.report!==undefined)return reportView(s);
    return{title:'…'}}
  /* ---------- Mission Briefing (Scene 01) ---------- */
  const B=HJ.BO_BRIEF;
  function briefView(s){const i=s.brief,n=B.length;const nav=K.row({t:'‹ Sebelumnya',fn:i>0?()=>{s.brief--;K.draw()}:null},{t:i<n?'Berikutnya ›':'',fn:i<n?()=>{s.brief++;K.draw()}:null});
    if(i<n){const p=B[i];if(HJ.settings.narration)HJ.say(p.title+'. '+p.body.join(' '));return{tag:`Scene 01 · Mission Briefing · ${i+1}/${n+1}`,title:p.title,body:p.body,opts:[nav,{t:'Lewati ke pilihan mode ›',fn:()=>{s.brief=n;K.draw()}},{t:'Keluar ke Journey Center',fn:()=>HJ.exitToCenter()}]}}
    const cur=HJ.settings.mode;
    return{tag:`Scene 01 · Mission Briefing · ${n+1}/${n+1}`,title:'Pilih mode belajar',body:Object.entries(HJ.MODES).map(([k,[nm,d]])=>(k===cur?'>':'·')+`${nm}: ${d}`).concat(['·Penilaian hanya pada mode Practice & Assessment dan bukan sertifikasi kompetensi klinis.',`§Kondisi tubuh (Pathology Mode): ${HJ.pathoName?HJ.pathoName():'Normal'}`,'·Normal = fisiologi sehat. Kondisi patologi mengubah nilai fisiologi dan tampilan sel, serta menambah checkpoint patologi.']),
      opts:[K.row(...Object.entries(HJ.MODES).map(([k,[nm]])=>({t:(k===cur?'● ':'')+nm,fn:()=>{HJ.settings.mode=k;HJ.saveSettings();K.draw()}}))),
        ...(HJ.PATHO?[K.row(...[null,...Object.keys(HJ.PATHO)].map(id=>({t:(HJ.patho===id?'● ':'')+(id?HJ.PATHO[id].short:'Normal'),fn:()=>{HJ.setPatho(id,{rebuild:false});K.draw()}})))]:[]),
        K.row({t:'⚙ Kenyamanan',fn:()=>HJ.open('comfort')},{t:'‹ Sebelumnya',fn:()=>{s.brief--;K.draw()}}),{t:'▶ Mulai perjalanan (atau masuki portal)',fn:startJourney}]}}
  /* ---------- Laporan akhir perjalanan ---------- */
  function reportView(s){const R=HJ.report(),run=HJ.run;
    if(!R)return{tag:'Laporan',title:'Belum ada perjalanan',body:['Mulai The Blood Odyssey dari Journey Center.'],opts:[{t:'Journey Center',fn:()=>HJ.go('center')}]};
    const wrong=R.items.filter(i=>!i.ok),pages=['ringkas','salah','fps'];const pg=pages[s.report%3];
    const nav=K.row({t:'Ringkasan',fn:()=>{s.report=0;s.w=0;K.draw()}},{t:'Kesalahan ('+wrong.length+')',fn:()=>{s.report=1;s.w=0;K.draw()}},{t:'Performa',fn:()=>{s.report=2;K.draw()}});
    const end=[K.row({t:'↺ Ulangi perjalanan',fn:()=>HJ.go('bo-brief')},{t:'Journey Center',fn:()=>HJ.go('center')})];
    if(pg==='ringkas')return{tag:`Laporan · The Blood Odyssey · mode ${HJ.MODES[R.mode][0]}`,title:R.total?`Skor ${R.nilai} (${R.score}/${R.total} benar pada percobaan pertama)`:'Mode Explore — tanpa penilaian',
      body:[`${K.id.nama?K.id.nama+' · '+K.id.nim+' · ':''}durasi ${Math.floor(R.dur/60)} menit ${R.dur%60} detik (informasi tambahan, tidak dinilai)`,run.sent||'',
        `• Scene dilewati: ${R.visited.length} dari 8`,`• Kondisi: ${run.patho&&HJ.PATHO?HJ.PATHO[run.patho].name:'Normal'}`,...(R.topics.length?['§Materi yang perlu dipelajari ulang',...R.topics.map(t=>'· '+t)]:R.total?['✓ Semua checkpoint benar pada percobaan pertama.']:[]),
        '·Skor modul adalah umpan balik belajar, bukan sertifikasi kompetensi klinis.'],opts:[nav,...end]};
    if(pg==='salah'){const k=s.w||0,it=wrong[k];if(!it)return{tag:'Laporan · kesalahan',title:'Tidak ada kesalahan',body:['✓ Semua jawaban benar pada percobaan pertama.'],opts:[nav,...end]};
      return{tag:`Kesalahan ${k+1}/${wrong.length} · ${it.sceneTitle}`,title:it.q,flag:'#ffab97',body:[`✗ Jawaban Anda: ${it.wrong.join(' · ')||'(tidak lengkap)'}`,`✓ Jawaban tepat: ${it.correct}`,it.why,`·Topik: ${it.topic}${it.ref?' · Sumber: '+it.ref:''}`],
        opts:[K.row({t:'‹',fn:k>0?()=>{s.w=k-1;K.draw()}:null},{t:'›',fn:k<wrong.length-1?()=>{s.w=k+1;K.draw()}:null}),nav,...end]}}
    const f=R.fps;return{tag:'Laporan · performa perangkat ini',title:'FPS terukur per scene',body:[...Object.entries(f).filter(([,v])=>v.n).map(([k,v])=>`• ${(HJ.scenes[k]||{}).title||k}: rata-rata ${Math.round(v.sum/v.n)} FPS, minimum ${v.min} FPS (${v.n} detik)`),
      '·Angka ini diukur di perangkat yang sedang dipakai. Target uji yang diusulkan untuk Quest 2: stabil 72 FPS. Catat hasil dari headset fisik ke laporan pengujian.'],opts:[nav,...end]}}

  return{ambient:'hub',spawn:{x:0,z:0,yaw:0},place:kind==='bo-brief'?'Human Journey Center · Mission Briefing':kind==='bo-report'?'Human Journey Center · Laporan':'Human Journey Center',
    status:()=>kind==='bo-brief'?'Journey 01 · The Blood Odyssey · scene 01/08':kind==='bo-report'?'Perjalanan selesai':st.selJ?`Dipilih: Journey ${st.selJ.n} · ${st.selJ.name}`:'Pilih perjalanan atau sistem tubuh',
    view,onPick:(k)=>{if(k==='holo'){st.sub={system:st.sys};K.draw()}},
    update(dt,sdt,t){if(holo)holo.tick(dt,t);if(portal)portal.material.uniforms.uT.value=t;lab.dust.rotation.y+=dt*.01;lab.beam.material.opacity=.38+.08*Math.sin(t*1.3)}}}}}
HJ.registerScene('center',hubScene('center'));
HJ.registerScene('bo-brief',hubScene('bo-brief'));
HJ.registerScene('bo-report',hubScene('bo-report'));
})();
