/* AVATAR GENESIS — GENESIS CENTER (hub), Scene 01 Mission Briefing G01, Laporan, dan panel kendali GENESIS.
   Memakai inti Human Journey (HJ: scene manager, kenyamanan, misi/penilaian, audio) dan vrkit.js tanpa salinan mesin. */
(function(){
const {V,lin,canvasTex,portalMaterial,textPlane,glowTexture}=HJBio;
const {reproTract,REPRO_PTS,CM,earlyStage}=GNBio;
const F='Inter,system-ui,sans-serif';
const VIOLET='#a77bd8',ROSE='#e3a98c',LIME='#bcdc12',CYAN='#46e6ff';

/* ---------- laboratorium embriologi ---------- */
function buildLab(ctx){const g=ctx.group;
  HJ.setLights({sky:0xd8e8ff,ground:0x120a1c,hemi:.8,key:0xfff1ea,dir:.7,dir2:.25,bg:0x060a12,fog:[0x060a12,.04]});
  const floorT=canvasTex(1024,1024,(x,w,h)=>{const gr=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'#141a2a');gr.addColorStop(.6,'#0b1220');gr.addColorStop(1,'#060a12');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.strokeStyle='rgba(70,230,255,.08)';x.lineWidth=2;for(let i=0;i<=32;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();x.beginPath();x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke()}
    x.strokeStyle='rgba(167,123,216,.35)';x.lineWidth=3;for(const r of[150,250,370]){x.beginPath();x.arc(w/2,h/2-154,r,0,7);x.stroke()}
    x.strokeStyle='rgba(227,169,140,.7)';x.lineWidth=5;x.beginPath();x.arc(w/2,h/2-154,128,0,7);x.stroke()});
  const fl=new THREE.Mesh(new THREE.CircleGeometry(8,64),new THREE.MeshStandardMaterial({map:floorT,roughness:.4,metalness:.3}));fl.rotation.x=-Math.PI/2;g.add(fl);
  const wallT=canvasTex(2048,512,(x,w,h)=>{x.fillStyle='#0a0f1a';x.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){const X=i*128;x.fillStyle=i%2?'#0c1322':'#0e1628';x.fillRect(X+4,30,120,h-60);x.fillStyle='rgba(70,230,255,.45)';x.fillRect(X+2,30,2,h-60)}
    x.fillStyle='rgba(188,220,18,.7)';x.fillRect(0,h-92,w,4);x.fillStyle='rgba(227,169,140,.6)';x.fillRect(0,h-84,w,2);
    /* panel dinding: siklus ovarium (estrogen/LH) dan diagram tahap awal — dekoratif, bukan data */
    for(const X of[220,1080,1620]){x.fillStyle='#070b14';x.fillRect(X,120,300,170);x.strokeStyle='rgba(167,123,216,.7)';x.lineWidth=3;x.strokeRect(X,120,300,170);
      x.fillStyle='rgba(227,169,140,.85)';for(let k=0;k<5;k++){x.beginPath();x.arc(X+40+k*55,205,10+k*3,0,7);x.fill()}}
    x.fillStyle='rgba(233,225,255,.9)';x.font=`700 54px ${F}`;x.fillText('GENESIS CENTER',780,90);x.font=`500 26px ${F}`;x.fillStyle='rgba(200,180,240,.8)';x.fillText('AVATAR GENESIS · The Journey of Human Life · Poltekkes Kemenkes Pontianak',560,h-40)},[1,1]);
  wallT.wrapS=THREE.RepeatWrapping;wallT.repeat.set(-2,1);
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(8.5,8.5,5,64,1,true),new THREE.MeshBasicMaterial({map:wallT,side:THREE.BackSide,color:0xc8d0e0}));wall.position.y=2.5;wall.rotation.y=Math.PI*.5;g.add(wall);
  const ceil=new THREE.Mesh(new THREE.CircleGeometry(8.5,48),new THREE.MeshBasicMaterial({color:0x05070d}));ceil.rotation.x=Math.PI/2;ceil.position.y=5;g.add(ceil);
  for(const [r,c] of[[3,0x46e6ff],[5.6,0xa77bd8]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.03,6,96),new THREE.MeshBasicMaterial({color:c}));t.rotation.x=Math.PI/2;t.position.y=4.9;g.add(t)}
  const P=V(0,0,-2.5);const plat=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.12,.16,48),new THREE.MeshStandardMaterial({color:lin(0x1a1e2c),roughness:.35,metalness:.6}));plat.position.copy(P).setY(.08);g.add(plat);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(1.0,.018,6,96),new THREE.MeshBasicMaterial({color:0xe3a98c}));r1.rotation.x=Math.PI/2;r1.position.copy(P).setY(.165);g.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(.72,.01,6,96),new THREE.MeshBasicMaterial({color:0x46e6ff}));r2.rotation.x=Math.PI/2;r2.position.copy(P).setY(.166);g.add(r2);
  const beamT=canvasTex(8,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(167,123,216,0)');gr.addColorStop(1,'rgba(120,200,255,.4)');x.fillStyle=gr;x.fillRect(0,0,w,h)});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.85,.98,2.3,40,1,true),new THREE.MeshBasicMaterial({map:beamT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,opacity:.3}));beam.position.copy(P).setY(1.31);g.add(beam);
  const n=160,pp=new Float32Array(n*3);for(let i=0;i<n;i++){pp[i*3]=(Math.random()-.5)*12;pp[i*3+1]=Math.random()*4.5;pp[i*3+2]=(Math.random()-.5)*12}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.045,map:glowTexture('#d9c7ff'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.45}));g.add(dust);
  return{P,dust,beam}}

/* ---------- Interactive Reproductive System (hologram skematis) ---------- */
HJ.gnRepro=function(ctx,pos,o={}){const K=HJ.K,root=new THREE.Group();root.position.copy(pos);ctx.add(root);
  const st={scale:o.scale||5.4,rotY:0,auto:!!o.auto,cut:false,trans:false,hi:null};
  const full=reproTract({}),cut=reproTract({cut:true});cut.visible=false;
  const spin=new THREE.Group();spin.add(full,cut);root.add(spin);spin.position.y=-.2*CM;
  const all=[full,cut];
  for(const t of all)for(const [k,arr] of Object.entries(t.userData.parts))arr.forEach(m=>{ctx.pick(m,'r:'+k);m.userData.glow=true;m.userData.baseE=0});
  Object.entries(HJ.GN_INFO).forEach(([k,v])=>ctx.names['r:'+k]=v.nm);
  /* label (sisi kanan model saja agar tidak penuh) */
  const lbl=[];const LS=o.labelSize||.05;
  for(const [k,p] of Object.entries(REPRO_PTS)){if(k==='fundus')continue;const I=HJ.GN_INFO[k];if(!I)continue;
    const s=ctx.label(I.nm.replace(' (miometrium & perimetrium)',''),V(p[0]*CM,p[1]*CM,1.6*CM),spin,LS/st.scale);lbl.push(s)}
  /* papan keterangan skematis */
  const note=textPlane(['Model skematis prosedural','bukan hasil pemindaian · tampak frontal'],{w:640,h:130,ww:.46,fs:30,fs2:22,lh:38,pad:44,bg:'rgba(10,8,20,.82)',border:VIOLET});
  note.position.set(0,-.2,0);root.add(note);
  function apply(){spin.scale.setScalar(st.scale);full.visible=!st.cut;cut.visible=st.cut;
    for(const t of all){const M=t.userData.mats;for(const k of['uterus','serviks','vagina']){const m=M[k];if(!m)continue;const tr=st.trans&&!st.cut||k==='vagina'&&st.cut;m.transparent=tr;m.opacity=tr?.28:1;m.depthWrite=!tr;m.needsUpdate=true}}
    K.draw()}
  function highlight(key){st.hi=key;for(const t of all)for(const [k,arr] of Object.entries(t.userData.parts))arr.forEach(m=>m.material.emissive&&m.material.emissive.set(('r:'+k)===key?0x5a4a10:0x000000))}
  apply();
  return{root,spin,st,highlight,labels:lbl,
    rotate:d=>{st.rotY+=d;st.auto=false},zoom:f=>{st.scale=Math.max(3,Math.min(11,st.scale*f));apply()},
    toggleCut:()=>{st.cut=!st.cut;apply()},toggleTrans:()=>{st.trans=!st.trans;apply()},toggleAuto:()=>{st.auto=!st.auto;K.draw()},
    reset:()=>{st.rotY=0;st.scale=o.scale||5.4;st.cut=false;st.trans=false;apply()},
    tick:(dt)=>{if(st.auto&&!HJ.settings.reduceMotion)st.rotY+=dt*.15;spin.rotation.y+=(st.rotY-spin.rotation.y)*.12},
    rows:()=>[K.row({t:'⟲ Putar',fn:()=>{HJ._rp.rotate(-.5);K.draw()}},{t:'⟳ Putar',fn:()=>{HJ._rp.rotate(.5);K.draw()}},{t:'＋ Perbesar',fn:()=>HJ._rp.zoom(1.2)},{t:'－ Perkecil',fn:()=>HJ._rp.zoom(1/1.2)}),
      K.row({t:'Penampang: '+(st.cut?'ya':'tidak'),fn:()=>HJ._rp.toggleCut()},{t:'Transparan: '+(st.trans?'ya':'tidak'),fn:()=>HJ._rp.toggleTrans()},{t:'Label: '+(HJ.settings.labels?'ya':'tidak'),fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}},{t:'Reset',fn:()=>HJ._rp.reset()})]}};

/* info smart hotspot → halaman panel */
HJ.gnInfoView=(k,back,extra=[])=>{const I=HJ.gnInfo?HJ.gnInfo(k):HJ.GN_INFO[k];if(!I)return null;
  return{tag:'Smart hotspot · '+(I.cat||'anatomi reproduksi wanita'),title:I.nm,body:['·Istilah: '+I.lat,I.fn,'§Perkembangan & keterkaitan',I.dev,I.rel,'§Relevansi kebidanan',I.keb,'·Sumber: '+I.ref],opts:[...extra,back]}};

/* ---------- kartu perjalanan ---------- */
function drawIcon(x,j){x.save();x.translate(400,165);x.lineWidth=5;
  const cell=(cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  switch(j.id){
  case'G01':x.strokeStyle='rgba(220,235,245,.8)';x.beginPath();x.arc(0,0,62,0,7);x.stroke();cell(0,0,48,'#e9d3b8');for(let i=0;i<14;i++){const a=i/14*7;cell(Math.cos(a)*76,Math.sin(a)*76,9,'#e8b9a5')}
    x.strokeStyle='#e9e2d6';x.lineWidth=3;x.beginPath();x.moveTo(-160,60);x.quadraticCurveTo(-130,40,-115,62);x.quadraticCurveTo(-100,80,-90,62);x.stroke();cell(-88,60,7,'#e9e2d6');break;
  case'G02':for(const [a,b] of[[-30,-25],[25,-25],[-30,25],[25,25]])cell(a,b,26,'#e8c9aa');x.strokeStyle='rgba(220,235,245,.7)';x.beginPath();x.arc(0,0,64,0,7);x.stroke();break;
  case'G03':x.fillStyle='#8fd0a0';x.beginPath();x.ellipse(0,0,30,70,0,0,7);x.fill();x.fillStyle='#4f9c6a';x.fillRect(-4,-60,8,120);break;
  case'G04':x.strokeStyle='#f0c96a';x.beginPath();x.arc(0,0,70,0,7);x.stroke();x.fillStyle='#f0c96a';x.beginPath();x.moveTo(0,0);x.lineTo(0,-55);x.lineTo(8,-55);x.closePath();x.fill();x.fillRect(-3,-3,48,6);break;
  case'G05':x.fillStyle='#b95a6f';x.beginPath();x.ellipse(0,-10,80,45,0,0,7);x.fill();x.strokeStyle='#e8a0b0';x.lineWidth=10;x.beginPath();x.moveTo(0,30);x.bezierCurveTo(30,70,-30,90,10,120);x.stroke();break;
  case'G06':x.strokeStyle='#e06a6a';x.lineWidth=12;x.beginPath();x.arc(0,0,55,.3,5.6);x.stroke();x.strokeStyle='#7fa8e0';x.beginPath();x.arc(0,0,30,3.5,8.5);x.stroke();break;
  case'G07':x.strokeStyle='#e8e0d0';x.lineWidth=9;x.beginPath();x.ellipse(0,0,80,55,0,0,7);x.stroke();cell(0,0,30,'#f0c9b0');break;
  case'G08':x.strokeStyle='#7fd6cf';x.lineWidth=7;for(const s of[-1,1]){x.beginPath();x.ellipse(s*36,10,30,58,s*.15,0,7);x.stroke()}x.beginPath();x.moveTo(0,-70);x.lineTo(0,-20);x.stroke();break}
  x.restore()}
function cardMesh(j){const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
  const draw=(on)=>{const av=j.status==='available';x.clearRect(0,0,512,384);const g=x.createLinearGradient(0,0,512,384);g.addColorStop(0,'#141026');g.addColorStop(1,av?'#3a1a3a':'#10141e');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(4,4,504,376,30):x.rect(4,4,504,376);x.fill();
    x.lineWidth=on?8:4;x.strokeStyle=on?LIME:av?ROSE:'rgba(170,160,210,.35)';x.stroke();x.globalAlpha=av?1:.5;drawIcon(x,j);x.globalAlpha=1;
    x.fillStyle='rgba(200,180,240,.9)';x.font=`700 30px ${F}`;x.fillText('G'+j.n,28,52);
    x.fillStyle='#fff';x.font=`800 38px ${F}`;x.fillText(j.name,28,290);x.fillStyle='#cfc4e8';x.font=`500 24px ${F}`;x.fillText(j.materi.length>34?j.materi.slice(0,33)+'…':j.materi,28,326);x.fillText('⏱ '+j.dur.split(' (')[0],28,360);
    x.fillStyle=av?LIME:'#4e4a62';x.beginPath();x.roundRect?x.roundRect(300,24,190,44,22):x.rect(300,24,190,44);x.fill();x.fillStyle=av?'#1b1a06':'#e6e2f2';x.font=`700 24px ${F}`;x.textAlign='center';x.fillText(av?'TERSEDIA':'SEGERA HADIR',395,54);x.textAlign='left';tex.needsUpdate=true};
  draw(false);const m=new THREE.Mesh(new THREE.PlaneGeometry(.52,.39),new THREE.MeshBasicMaterial({map:tex,transparent:true}));m.userData.redraw=draw;return m}

/* ---------- Pregnancy Time Machine: konsol (membuka G04) ---------- */
const WEEKS=[4,8,12,16,20,24,28,32,36,40];
function tmView(s,K,back){const w=s.w||12,dev=w-2;
  const g4=HJ.journeyOf('G04'),av=g4&&g4.status==='available';
  return{tag:'Pregnancy Time Machine · konvensi usia',title:`Usia gestasional ${w} minggu`,
    body:[`• Usia gestasional (dihitung dari hari pertama haid terakhir, HPHT): ${w} minggu`,`• Perkiraan usia perkembangan / sejak fertilisasi: ±${dev} minggu`,
      '·Selisih ±2 minggu adalah pendekatan umum untuk siklus 28 hari dengan ovulasi sekitar hari ke-14. Tanggal fertilisasi sebenarnya biasanya tidak diketahui pasti dan panjang siklus bervariasi.',
      ...(av?['§Visualisasi','Visualisasi tiap usia (model skematis per periode, rentang ukuran, dan mode perbandingan) ada di perjalanan G04 The Growing Life.']:['§Status','✗ Visualisasi janin per usia belum tersedia.']),
      '·Sumber konvensi usia: '+HJ.GN_REFS.R2+'; '+HJ.GN_REFS.R4],
    opts:[K.row(...WEEKS.slice(0,5).map(x=>({t:(x===w?'● ':'')+x,fn:()=>{s.w=x;K.draw()}}))),K.row(...WEEKS.slice(5).map(x=>({t:(x===w?'● ':'')+x,fn:()=>{s.w=x;K.draw()}}))),...(av?[{t:'▶ Buka G04 The Growing Life',fn:()=>HJ.go(g4.entry,{text:['Mission Briefing','G04 · The Growing Life']})}]:[]),back]}}

/* =================== SCENE: GENESIS Center / Briefing / Laporan =================== */
/* kind: 'center' | 'brief' | 'report'; jid: 'G01'…'G08' (briefing & laporan dipakai semua journey) */
function hubScene(kind,jid){const BR=kind==='brief';return{journey:kind==='center'?null:jid,title:BR?'Mission Briefing':kind==='report'?'Laporan perjalanan':'GENESIS Center',
 build(ctx){const lab=buildLab(ctx),K=HJ.K;const report=kind==='report';const J=jid&&HJ.journeyOf(jid);
  const rp=HJ._rp=HJ.gnRepro(ctx,V(lab.P.x,1.2,lab.P.z),{scale:5.4,auto:kind==='center'});
  const st={sub:BR?{brief:0}:report?{report:0}:{home:1},selJ:null};
  /* rak perkembangan manusia (pratinjau G02) */
  const shelf=new THREE.Group();shelf.position.set(-2.3,0,-1.15);shelf.lookAt(0,0,0);ctx.add(shelf);
  const bar=new THREE.Mesh(new THREE.BoxGeometry(1.6,.05,.28),new THREE.MeshStandardMaterial({color:lin(0x1a1e2c),metalness:.6,roughness:.35}));bar.position.y=1.05;shelf.add(bar);
  const bt=textPlane(['Hologram perkembangan awal','oosit → blastokista (dibahas di G01–G02)'],{w:768,h:130,ww:.9,fs:34,fs2:24,lh:40,pad:46,bg:'rgba(10,8,20,.8)',border:VIOLET});bt.position.set(0,1.62,0);shelf.add(bt);
  HJ.GN_STAGES.forEach((S,i)=>{const e=earlyStage(S.k);e.scale.setScalar(.085);e.position.set(-.66+i*.22,1.18,0);shelf.add(e);
    e.traverse(m=>{if(m.isMesh){ctx.pick(m,'stage:'+i);m.userData.glow=true}});const l=ctx.label(S.nm.split(' (')[0],V(-.66+i*.22,1.33,0),shelf,.026);});
  /* kartu perjalanan */
  const cards=[];const slots=[[48,1.72],[48,1.26],[68,1.72],[68,1.26],[88,1.72],[88,1.26],[108,1.72],[108,1.26]];
  if(kind==='center')HJ.journeys.forEach((j,i)=>{const m=cardMesh(j),[a,y]=slots[i],r=2.3,q=a*Math.PI/180;m.position.set(Math.sin(q)*r,y,-Math.cos(q)*r);m.lookAt(0,y,0);ctx.add(m);ctx.pick(m,'ui:card:'+j.id);cards.push(m);
    HJ.uiHandlers['ui:card:'+j.id]=()=>selectJ(j)});
  function selectJ(j){st.selJ=j;cards.forEach((c,i)=>c.userData.redraw(HJ.journeys[i]===j));st.sub={journey:j.id};if(portal)portal.material.uniforms.uOn.value=j.status==='available'?1:.3;K.draw()}
  /* konsol Pregnancy Time Machine */
  let tm=null;if(!report){tm=textPlane(['⏳ Pregnancy Time Machine','usia gestasional vs usia perkembangan',HJ.journeyOf('G04').status==='available'?'G04 · ketuk untuk membuka':'G04 · Segera Hadir'],{w:640,h:200,ww:.62,fs:36,fs2:26,lh:44,pad:52,bg:'rgba(20,14,34,.9)',border:'#f0c96a'});
    tm.position.set(-1.75,.95,-.4);tm.lookAt(0,1.2,0);ctx.add(tm);ctx.pick(tm,'ui:tm');HJ.uiHandlers['ui:tm']=()=>{st.sub={tm:1,w:12};K.draw()}}
  /* portal */
  let portal=null;
  if(!report){portal=new THREE.Mesh(new THREE.CircleGeometry(.42,48),portalMaterial());portal.position.set(-1.3,1.4,-2.35);portal.lookAt(0,1.4,0);ctx.add(portal);ctx.pick(portal,'ui:portal');
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.44,.03,8,64),new THREE.MeshStandardMaterial({color:lin(0xe3a98c),emissive:lin(0x4a2a40),metalness:.6,roughness:.3}));ring.userData.glow=true;portal.add(ring);
    const pl=textPlane([BR?'Mulai perjalanan':'Portal perjalanan'],{w:512,h:96,ww:.42,fs:34,pad:62});pl.position.set(0,-.64,0);portal.add(pl);
    portal.material.uniforms.uOn.value=BR?1:.3;
    HJ.uiHandlers['ui:portal']=()=>{if(BR){st.sub={brief:B.length};K.draw();return}const sj=st.selJ&&st.selJ.status==='available'?st.selJ:null;if(sj)HJ.go(sj.entry,{text:['Mission Briefing','G'+sj.n+' · '+sj.name]});else selectJ(HJ.journeys.find(j=>j.status==='available'))}}
  if(report&&HJ.run&&!HJ.run.sent){HJ.run.sent='mengirim…';HJ.submitReport().then(s=>{HJ.run.sent=s==='sent'?'Nilai terkirim ke rekap dosen.':s==='queued'?'Belum terkirim (offline); akan dikirim otomatis.':s==='none'?'Mode Explore: tidak ada nilai.':'Rekap dosen belum diatur; laporan tersimpan di perangkat ini.';K.draw()})}

  const back={t:'‹ Kembali',fn:()=>{st.sub=BR?{brief:B.length}:report?{report:0}:{home:1};K.draw()}};
  const holoBack={t:'‹ Kembali',fn:()=>{st.sub={holo:1};K.draw()}};
  function view(){const s=st.sub;
    if(s.home)return{tag:'AVATAR GENESIS · Modul KB1 · Kebidanan',title:'Selamat datang di GENESIS Center',body:['Pusat pembelajaran perkembangan manusia. Di tengah: hologram sistem reproduksi wanita (ketuk strukturnya). Di kiri: hologram tahap awal perkembangan dan konsol Pregnancy Time Machine. Di kanan: delapan kartu perjalanan.',
        '·'+HJ.journeys.filter(j=>j.status==='available').length+' dari 8 perjalanan dapat dimainkan.','·Media pendidikan, bukan alat diagnosis atau pengambilan keputusan klinis.'],
      opts:[...rowsOf(HJ.journeys.filter(j=>j.status==='available').map(j=>({t:'▶ G'+j.n,fn:()=>selectJ(j)}))),K.row({t:'Hologram reproduksi',fn:()=>{st.sub={holo:1};K.draw()}},{t:'Daftar 8 perjalanan',fn:()=>{st.sub={list:1};K.draw()}}),
        K.row({t:'⚙ Kenyamanan & kualitas',fn:()=>HJ.open('comfort')},{t:'Tentang & sumber',fn:()=>{st.sub={about:1};K.draw()}}),
        ...(HJ.LS.get(HJ.cfg.reportsKey,[]).length?[{t:'Laporan terakhir',fn:()=>{st.sub={last:1};K.draw()}}]:[]),
        ...(K.R.xr.isPresenting?[]:[{t:'← Menu utama AVATAR',fn:()=>{location.href='index.html'}}])]};
    if(s.holo)return{tag:'Interactive Reproductive System',title:'Sistem reproduksi wanita',body:['Ketuk struktur untuk membuka informasi. Gunakan tombol untuk memutar, memperbesar, melihat penampang frontal (miometrium, endometrium, rongga, kanal serviks), dan transparansi jaringan.',
        '·Model skematis prosedural dengan ukuran rujukan dewasa nulipara. Tuba dan ovarium digambar dalam susunan diagram frontal buku ajar; ligamentum latum tidak ditampilkan. Bank Data Model 3D AVATAR belum memiliki model reproduksi wanita hasil pemindaian.'],
      opts:[...rp.rows(),{t:'Putar otomatis: '+(rp.st.auto?'ya':'tidak'),fn:()=>rp.toggleAuto()},kind==='center'?{t:'‹ Kembali',fn:()=>{st.sub={home:1};K.draw()}}:back]};
    if(s.info)return HJ.gnInfoView(s.info,s.from==='holo'?holoBack:back,[...rp.rows()]);
    if(s.stage!==undefined){const S=HJ.GN_STAGES[s.stage];return{tag:'Hologram perkembangan awal',title:S.nm,body:[`• Waktu perkiraan: ${S.t}`,S.info,'·Waktu bervariasi antarindividu; angka di sini perkiraan rujukan, bukan patokan.','·Model sel prosedural skematis (ukuran relatif disederhanakan).','·Sumber: '+S.ref],opts:[back]}}
    if(s.list)return{tag:'GENESIS · katalog',title:'Delapan perjalanan',body:HJ.journeys.map(j=>(j.status==='available'?'✓ ':'· ')+`G${j.n} ${j.name} — ${j.materi}${j.status==='available'?'':' (Segera Hadir)'}`),
      opts:[K.row(...HJ.journeys.slice(0,4).map(j=>({t:'G'+j.n,fn:()=>selectJ(j)}))),K.row(...HJ.journeys.slice(4).map(j=>({t:'G'+j.n,fn:()=>selectJ(j)}))),back]};
    if(s.journey){const j=HJ.journeyOf(s.journey),av=j.status==='available';
      return{tag:`Journey G${j.n} · ${av?'Tersedia':'Segera Hadir'}`,title:j.name,body:[j.desc,`• Materi: ${j.materi}`,`• Estimasi durasi: ${j.dur}`,'§Tujuan pembelajaran',...j.goals.map(g=>'· '+g),...(av?[]:['✗ Belum dapat dijalankan. '+(j.note||'')])],
        opts:[...(av?[{t:'▶ Mulai Mission Briefing',fn:()=>HJ.go(j.entry,{text:['Mission Briefing','G'+j.n+' · '+j.name]})}]:[]),back]}}
    if(s.tm)return tmView(s,K,back);
    if(s.about)return{tag:'AVATAR GENESIS · tentang',title:'Tentang & sumber',body:['AVATAR GENESIS — The Journey of Human Life. Modul Kebidanan (KB1), dibangun di atas mesin AVATAR (vrkit.js) dan inti Human Journey.',
        '§Rujukan utama',...['R1','R2','R3','R4','R6'].map(k=>'· '+HJ.GN_REFS[k]),'·Daftar lengkap (termasuk artikel jurnal) ada di genesis/docs/AKADEMIK.md. Isi belum divalidasi dosen Kebidanan.','·Semua model 3D GENESIS saat ini prosedural (dibuat dari kode) dan skematis; lihat genesis/docs/ASSET-LICENSES.md.'],opts:[back]};
    if(s.last){const L=HJ.LS.get(HJ.cfg.reportsKey,[]).slice(-1)[0];return{tag:'Laporan terakhir (perangkat ini)',title:`Nilai ${L.nilai} · mode ${L.mode}`,body:[`${L.nama||'(tanpa nama)'} · ${new Date(L.waktu).toLocaleString('id-ID')}`,`Benar ${L.skor}/${L.total}, durasi ${L.durasi_detik} detik.`,...(L.topik_ulang&&L.topik_ulang.length?['§Materi untuk diulang',...L.topik_ulang.map(t=>'· '+t)]:['✓ Tidak ada materi yang perlu diulang.'])],opts:[back]}}
    if(s.brief!==undefined)return briefView(s);
    if(s.report!==undefined)return reportView(s);
    return{title:'…'}}

  /* ---------- Scene 01 Mission Briefing ---------- */
  const B=(J&&J.brief)||[];
  function briefMission(){HJ.startTasks(J.tasks[J.entry]||[],()=>{HJ.run.done[J.entry]=true;st.sub={brief:B.length+1};K.draw()})}
  function startJourney(){HJ.go(J.first,{text:J.firstText})}
  function briefView(s){const i=s.brief,n=B.length;
    if(i<n){const p=B[i];if(HJ.settings.narration)HJ.say(p.title+'. '+p.body.filter(b=>b[0]!=='·').join(' '));
      return{tag:`Scene 01 · Mission Briefing · ${i+1}/${n+1}`,title:p.title,body:p.body,opts:[K.row({t:'‹ Sebelumnya',fn:i>0?()=>{s.brief--;K.draw()}:null},{t:'Berikutnya ›',fn:()=>{s.brief++;K.draw()}}),
        ...(p.holo?[{t:'Buka kendali hologram',fn:()=>{st.sub={holo:1};K.draw()}}]:[]),{t:'Lewati ke pilihan mode ›',fn:()=>{s.brief=n;K.draw()}},{t:'Keluar ke GENESIS Center',fn:()=>HJ.exitToCenter()}]}}
    if(i===n){const cur=HJ.settings.mode;
      return{tag:`Scene 01 · Mission Briefing · ${n+1}/${n+1}`,title:'Pilih mode belajar',body:Object.entries(HJ.MODES).map(([k,[nm,d]])=>(k===cur?'>':'·')+`${nm}: ${d}`).concat(['·Penilaian hanya pada mode Practice & Assessment, dan bukan sertifikasi kompetensi klinis.']),
        opts:[K.row(...Object.entries(HJ.MODES).map(([k,[nm]])=>({t:(k===cur?'● ':'')+nm,fn:()=>{HJ.settings.mode=k;HJ.saveSettings();K.draw()}}))),
          K.row({t:'⚙ Kenyamanan',fn:()=>HJ.open('comfort')},{t:'‹ Sebelumnya',fn:()=>{s.brief--;K.draw()}}),
          {t:(J.tasks[J.entry]||[]).length?'▶ Mulai: misi briefing':'▶ Mulai',fn:()=>{HJ.startRun(jid,HJ.settings.mode);HJ.run.visited[J.entry]=true;if(HJ.run.mode==='explore'){HJ.run.done[J.entry]=true;s.brief=n+1;K.draw()}else briefMission()}}]}}
    return{tag:'Scene 01 · Mission Briefing selesai',title:'Siap berangkat',body:['✓ Mission briefing selesai. Masuki portal atau tekan tombol di bawah untuk berangkat.',`·Mode: ${HJ.MODES[HJ.run?HJ.run.mode:HJ.settings.mode][0]}`],
      opts:[{t:'▶ '+J.firstText[0],fn:startJourney},HJ.globalRow()]}}
  if(portal&&BR)HJ.uiHandlers['ui:portal']=()=>{if(st.sub.brief>B.length){startJourney()}else{st.sub={brief:B.length};K.draw()}};

  /* ---------- Laporan ---------- */
  function reportView(s){const R=HJ.report(),run=HJ.run;
    if(!R)return{tag:'Laporan',title:'Belum ada perjalanan',body:['Mulai perjalanan dari GENESIS Center.'],opts:[{t:'GENESIS Center',fn:()=>HJ.go('center')}]};
    const wrong=R.items.filter(i=>!i.ok),pg=['ringkas','salah','fps'][s.report%3];const j=HJ.journeyOf(run.journey);
    const nav=K.row({t:'Ringkasan',fn:()=>{s.report=0;s.w=0;K.draw()}},{t:'Kesalahan ('+wrong.length+')',fn:()=>{s.report=1;s.w=0;K.draw()}},{t:'Performa',fn:()=>{s.report=2;K.draw()}});
    const end=[K.row({t:'↺ Ulangi perjalanan',fn:()=>HJ.go(j.entry)},{t:'GENESIS Center',fn:()=>HJ.go('center')})];
    if(pg==='ringkas'){const byType={};R.items.forEach(it=>{const k=it.type==='seq'?'Urutan perkembangan':it.type==='pick'?'Identifikasi struktur':'Konsep & mekanisme';(byType[k]=byType[k]||[0,0]);byType[k][1]++;if(it.ok)byType[k][0]++});
      return{tag:`Laporan · G${j.n} ${j.name} · mode ${HJ.MODES[R.mode][0]}`,title:R.total?`Skor ${R.nilai} (${R.score}/${R.total} benar pada percobaan pertama)`:'Mode Explore — tanpa penilaian',
      body:[`${K.id.nama?K.id.nama+' · '+K.id.nim+' · ':''}durasi ${Math.floor(R.dur/60)} menit ${R.dur%60} detik (informasi, tidak dinilai)`,run.sent||'',`• Scene dilewati: ${R.visited.length} dari ${j.scenes.length}`,
        ...Object.entries(byType).map(([k,[a,b]])=>`• ${k}: ${a}/${b}`),
        ...(R.topics.length?['§Materi yang perlu dipelajari ulang',...R.topics.map(t=>'· '+t)]:R.total?['✓ Semua checkpoint benar pada percobaan pertama.']:[]),
        '·Skor adalah umpan balik belajar, bukan sertifikasi kompetensi klinis.'],opts:[nav,...end]}}
    if(pg==='salah'){const k=s.w||0,it=wrong[k];if(!it)return{tag:'Laporan · kesalahan',title:'Tidak ada kesalahan',body:['✓ Semua jawaban benar pada percobaan pertama.'],opts:[nav,...end]};
      return{tag:`Kesalahan ${k+1}/${wrong.length} · ${it.sceneTitle}`,title:it.q,flag:'#ffab97',body:[`✗ Jawaban Anda: ${it.wrong.join(' · ')||'(tidak lengkap)'}`,`✓ Jawaban tepat: ${it.correct}`,it.why,`·Topik: ${it.topic}${it.ref?' · Sumber: '+it.ref:''}`],
        opts:[K.row({t:'‹',fn:k>0?()=>{s.w=k-1;K.draw()}:null},{t:'›',fn:k<wrong.length-1?()=>{s.w=k+1;K.draw()}:null}),nav,...end]}}
    return{tag:'Laporan · performa perangkat ini',title:'FPS terukur per scene',body:[...Object.entries(R.fps).filter(([,v])=>v.n).map(([k,v])=>`• ${(HJ.scenes[k]||{}).title||k}: rata-rata ${Math.round(v.sum/v.n)} FPS, minimum ${v.min} FPS (${v.n} detik)`),
      '·Diukur di perangkat yang sedang dipakai. Target uji Quest 2: stabil 72 FPS. Angka dari laptop/emulator bukan angka Quest.'],opts:[nav,...end]}}

  return{ambient:'hub',spawn:{x:0,z:0,yaw:0},place:BR?'GENESIS Center · Mission Briefing':report?'GENESIS Center · Laporan':'GENESIS Center',
    status:()=>BR?`G${J.n} ${J.name} · scene 01/${String(J.scenes.length).padStart(2,'0')}`:report?'Perjalanan selesai':st.selJ?`Dipilih: G${st.selJ.n} · ${st.selJ.name}`:'Pilih perjalanan, ketuk hologram, atau rak perkembangan',
    view,highlight:k=>rp.highlight(k),
    onPick:(k)=>{if(k.startsWith('r:')){st.sub={info:k.slice(2),from:st.sub.holo?'holo':''};rp.highlight(k);K.draw();return}
      if(k.startsWith('stage:')){st.sub={stage:+k.slice(6)};K.draw()}},
    update(dt,sdt,t){rp.tick(dt);if(portal)portal.material.uniforms.uT.value=t;lab.dust.rotation.y+=dt*.01;lab.beam.material.opacity=.26+.06*Math.sin(t*1.3);
      shelf.children.forEach((c,i)=>{if(c.type==='Group'&&!HJ.settings.reduceMotion)c.rotation.y+=dt*.3})}}}}}
HJ.gnLab=buildLab;
HJ.registerScene('center',hubScene('center'));
/* daftarkan briefing & laporan sebuah journey: id '<entry>' dan '<prefix>-report' */
HJ.gnHub=(jid,prefix)=>{HJ.registerScene(prefix+'-brief',hubScene('brief',jid));HJ.registerScene(prefix+'-report',hubScene('report',jid))};
const rowsOf=a=>{const r=[];for(let i=0;i<a.length;i+=4)r.push(K_row(...a.slice(i,i+4)));return r};const K_row=(...b)=>({row:b});

/* ---------- UI scene perjalanan GENESIS (dipakai semua journey): pengantar, tahapan animasi, misi, info, titik pandang ----------
   o={id,n,title,intro[],steps?,onStep(i,instant),onMission(),tasks,next:{id,label,text},extra()} */
HJ.gnSceneUI=function(ctx,o){const K=HJ.K;if(!HJ.run)HJ.startRun(ctx.def.journey,HJ.settings.mode);
  const st={sel:null,step:0,seen:o.steps?0:-1,done:!!HJ.run.done[o.id]};const explore=()=>HJ.run.mode==='explore';
  const steps=o.steps||null,j=HJ.journeyOf(ctx.def.journey);
  const goStep=(i,instant)=>{st.step=Math.max(0,Math.min(steps.length-1,i));st.seen=Math.max(st.seen,st.step);o.onStep&&o.onStep(st.step,instant);
    const S=steps[st.step];if(HJ.settings.narration)HJ.say(S.t+'. '+S.x);K.draw()};
  const allSeen=()=>!steps||st.seen>=steps.length-1;
  function info(k){return HJ.gnInfoView(k,{t:'Tutup info',fn:()=>{st.sel=null;K.clearSel();ctx.highlight&&ctx.highlight(null);K.draw()}},o.infoExtra?o.infoExtra(k):[])}
  const startMission=()=>{o.onMission&&o.onMission();HJ.startTasks(o.tasks,()=>{st.done=true})};
  const ui={st,goStep,
    view(){if(st.sel){const v=info(st.sel);if(v)return v}
      const canNext=st.done||explore(),S=steps&&steps[st.step];
      return{tag:`G${j.n} · Scene ${o.n} · mode ${HJ.MODES[HJ.run.mode][0]}`,title:o.title,
        body:[...(S?[`§Tahap ${st.step+1}/${steps.length}: ${S.t}`,S.x,'·Sumber: '+S.ref]:o.intro),...(S&&st.step===0&&o.intro?o.intro.slice(0,1):[]),(o.simpl||HJ.GN_SIMPL),...(canNext&&!explore()?['✓ Misi scene ini selesai.']:[])],
        opts:[...(steps?[K.row({t:'‹ Tahap',fn:st.step>0?()=>goStep(st.step-1):null},{t:'↺ Ulang tahap',fn:()=>goStep(st.step)},{t:'Tahap ›',fn:st.step<steps.length-1?()=>goStep(st.step+1):null})]:[]),
          ...(!explore()&&!st.done?[allSeen()?{t:'▶ Mulai misi & knowledge checkpoint',fn:startMission}:{t:'Ikuti semua tahap untuk membuka misi'}]:[]),
          ...(o.extra?o.extra():[]),
          ...(ctx.viewpoints&&ctx.viewpoints.length>1?[K.row(...ctx.viewpoints.map(vp=>({t:'⌖ '+vp.name,fn:()=>HJ.teleport(vp)})))]:[]),
          canNext?{t:o.next.label+' ›',fn:()=>HJ.go(o.next.id,{text:o.next.text})}:K.row({t:'Selesaikan misi untuk melanjutkan'}),HJ.globalRow()]}},
    onPick(k){if(o.pick&&o.pick(k))return;const key=k.includes(':')?k.split(':')[1]:k;if(HJ.gnInfo(key)){st.sel=key;ctx.highlight&&ctx.highlight(k);K.draw()}}};
  /* skala spesimen & transparansi dari Control Center (parameter tampilan) */
  ctx.onVis=()=>{const s=HJ.vis.scale||1;(ctx.scaleTargets||[]).forEach(([o,b])=>o.scale.setScalar(b*s));
    (ctx.opMats||[]).forEach(m=>{if(m.userData.op0===undefined)m.userData.op0=m.opacity;m.transparent=true;m.opacity=m.userData.op0*HJ.vis.opacity})};
  setTimeout(()=>{ctx.onVis();if(steps)goStep(0,true)},0);
  return ui};
/* sorotan emisif untuk kunci pilih (dipakai Guided & saat info dibuka) */
HJ.gnHighlighter=(ctx)=>{const base=new Map();return key=>{for(const m of HJ.K.picks){const mt=m.material;if(!mt||!mt.emissive)continue;if(!base.has(mt))base.set(mt,mt.emissive.getHex());
  const on=key&&(Array.isArray(key)?key.includes(m.userData.key):m.userData.key===key);mt.emissive.setHex(on?0x5a4a10:base.get(mt))}}};
/* penanda teleport */
HJ.gnMarkers=(ctx,vps)=>{vps.forEach((vp,i)=>{if(i===0||vp.noMarker)return;const m=new THREE.Mesh(new THREE.RingGeometry(.14,.2,32),new THREE.MeshBasicMaterial({color:0xc9a8ff,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));
  m.position.set(vp.x,vp.floor!==undefined?vp.floor:.02,vp.z);m.rotation.x=-Math.PI/2;ctx.add(m);ctx.pick(m,'tp:'+i);
  const l=textPlane(['⌖ '+vp.name],{w:640,h:96,ww:.42,fs:36,pad:62});l.position.set(vp.x,(vp.floor||0)+.3,vp.z);l.lookAt(0,1.6,0);ctx.add(l)})};

/* ---------- panggung spesimen generik (latar gradien, lantai cincin, lampu) ---------- */
HJ.gnStage=(ctx,o={})=>{const g=ctx.group,top=o.top||'#1a1030',bot=o.bot||'#05060c';
  HJ.setLights(Object.assign({sky:0xeef0ff,ground:0x1a1424,hemi:.85,key:0xfff6ee,dir:.8,dir2:.3,bg:new THREE.Color(bot).getHex(),fog:null},o.lights||{}));
  const t=canvasTex(16,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bot);x.fillStyle=gr;x.fillRect(0,0,w,h)});
  g.add(new THREE.Mesh(new THREE.SphereGeometry(18,24,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,depthWrite:false})));
  if(o.floor!==false){/* tanpa piringan lantai: piringan besar menimpa spesimen dekat pada renderer tertentu */
    const r=new THREE.Mesh(new THREE.TorusGeometry(1.1,.012,6,96),new THREE.MeshBasicMaterial({color:0xe3a98c}));r.rotation.x=Math.PI/2;r.position.set(0,.01,-2.2);g.add(r)}
  const ttl=o.title?textPlane(o.title,{w:1024,h:150,ww:1.3,fs:46,fs2:28,lh:54,pad:60,bg:'rgba(10,8,20,.75)',border:VIOLET}):null;if(ttl){ttl.position.set(0,3.05,-3.4);ttl.lookAt(0,1.6,0);g.add(ttl)}
  return{}};
HJ.gnYaw=(x,z,tx,tz)=>Math.atan2(-(tx-x),-(tz-z));

/* ---------- GENESIS Control Center (menggantikan halaman 'control' bawaan Human Journey) ---------- */
HJ.pageViews={control(){const K=HJ.K,vi=HJ.vis,c=HJ.cur,s=HJ.settings,clamp=HJ.clamp;
  const step=(k,d,a,b)=>{vi[k]=Math.round(clamp(vi[k]+d,a,b)*100)/100;c&&c.onVis&&c.onVis();K.draw()};
  const j=c&&HJ.journeyOf(c.def.journey);const sc=j&&j.scenes.find(x=>x.id===c.def.id);
  return{tag:'GENESIS Control Center',title:(j?`G${j.n} ${j.name}`:'GENESIS Center')+(HJ.paused?' · dijeda':''),
    body:[`• Tahap: ${sc?sc.n+' '+sc.name:c?c.def.title:'-'} · mode ${HJ.MODES[(HJ.run&&HJ.run.mode)||s.mode][0]}`,
      `• Kecepatan animasi ${vi.speed}× · skala spesimen ${Math.round((vi.scale||1)*100)}% · transparansi ${Math.round(vi.opacity*100)}% · label ${s.labels?'tampil':'sembunyi'}`,
      `• Kualitas ${HJ.q().name} · suara ${s.sound?'aktif':'mati'} · narasi ${s.narration?'aktif':'mati'}${HJ.audio.voice()?'':' (suara Bahasa Indonesia tidak tersedia di peramban ini)'} · FPS ${HJ.fps.now}`,
      '·Kecepatan, skala, dan transparansi adalah parameter tampilan, bukan nilai biologis.'],
    opts:[K.row({t:HJ.paused?'▶ Lanjutkan':'⏸ Jeda',fn:()=>{HJ.paused=!HJ.paused;K.draw()}},{t:'↺ Ulang scene',fn:()=>HJ.go(c.def.id)},{t:'🗺 Peta',fn:()=>HJ.open('map')}),
      K.row({t:'Animasi −',fn:()=>step('speed',-.25,.25,1.5)},{t:'Animasi +',fn:()=>step('speed',.25,.25,1.5)},{t:'Skala −',fn:()=>{vi.scale=vi.scale||1;step('scale',-.25,.5,2)}},{t:'Skala +',fn:()=>{vi.scale=vi.scale||1;step('scale',.25,.5,2)}}),
      K.row({t:'Transparan −',fn:()=>step('opacity',-.2,.2,1)},{t:'Transparan +',fn:()=>step('opacity',.2,.2,1)},{t:'Label: '+(s.labels?'ya':'tidak'),fn:()=>{HJ.labelsVisible(!s.labels);K.draw()}}),
      K.row({t:'⚙ Kualitas, audio, kenyamanan',fn:()=>HJ.open('comfort')},{t:'↻ Reset arah',fn:()=>HJ.respawn()},{t:'FPS: '+(s.showFps?'ya':'tidak'),fn:()=>{s.showFps=!s.showFps;HJ.saveSettings();K.draw()}}),
      K.row({t:'Tutup panel',fn:()=>{HJ.paused=false;HJ.close()}},{t:'Keluar ke GENESIS Center',fn:()=>HJ.exitToCenter()})]}}};
})();
