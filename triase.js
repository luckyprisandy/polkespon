/* AVATAR · Modul D1 Triase START: mesin bersama untuk semua skenario kecelakaan.
   Setiap halaman skenario (triase.html, triase-bus.html, triase-motor.html, triase-mobil.html)
   mengisi window.TRIASE dengan data skenario, lalu memuat file ini. */
{
const SCN=window.TRIASE;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const LAM=(c,o={})=>{const m=new THREE.MeshLambertMaterial(Object.assign({color:lin(c)},o));return m};

/* ================= Daftar skenario (untuk menu pindah skenario) ================= */
const SKENARIO=[['triase.html','Beruntun: bus, mobil, motor (senja)'],['triase-bus.html','Bus terguling (pagi berkabut)'],['triase-motor.html','Motor beruntun (malam)'],['triase-mobil.html','Mobil beruntun (siang)']];
const ANGKA=['Nol','Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Delapan','Sembilan','Sepuluh'];

/* ================= Data korban (triase START dewasa) ================= */
const TAGS={H:['HIJAU','#3fbf5a',0x3fbf5a,'Minor, dapat menunggu'],K:['KUNING','#f0c419',0xf0c419,'Tertunda, tidak mengancam nyawa segera'],M:['MERAH','#e0382c',0xe0382c,'Segera, prioritas utama'],X:['HITAM','#222222',0x222222,'Meninggal / harapan hidup sangat kecil']};
const VIC=SCN.vic;
const START_GUIDE=['§Alur triase START (dewasa)','•1. Dapat berjalan? Ya: HIJAU.','•2. Bernapas? Tidak: buka jalan napas. Tetap tidak: HITAM. Bernapas: MERAH.','•3. Frekuensi napas lebih dari 30 kali/menit: MERAH.','•4. Nadi radial tidak teraba atau CRT lebih dari 2 detik: MERAH (tekan perdarahan).','•5. Tidak dapat mengikuti perintah sederhana: MERAH.','•6. Semua di atas baik: KUNING.','Waktu ideal: kurang dari 60 detik per korban. Hanya dua tindakan yang boleh: buka jalan napas dan tekan perdarahan.'];
const QUIZ=[
 ['Langkah pertama triase START di lokasi kejadian adalah…',['Meminta korban yang dapat berjalan menuju titik kumpul','Memeriksa nadi semua korban','Memasang infus','Menghitung jumlah korban meninggal'],'Korban yang dapat berjalan diarahkan ke titik kumpul dan dikategorikan HIJAU.'],
 ['Korban tidak bernapas, lalu bernapas setelah jalan napas dibuka. Labelnya…',['MERAH','HITAM','KUNING','HIJAU'],'Napas yang muncul setelah jalan napas dibuka menandakan korban prioritas segera.'],
 ['Korban tetap tidak bernapas setelah jalan napas dibuka. Labelnya…',['HITAM','MERAH','KUNING','Lakukan RJP selama 30 menit'],'Pada triase korban massal, RJP tidak dilakukan saat triase karena sumber daya dibutuhkan korban lain.'],
 ['Batas frekuensi napas untuk label MERAH pada START dewasa adalah…',['Lebih dari 30 kali/menit','Lebih dari 20 kali/menit','Kurang dari 12 kali/menit saja','Lebih dari 40 kali/menit'],'RR di atas 30 menandakan gangguan pernapasan berat.'],
 ['CRT 3,5 detik pada korban yang bernapas 24 kali/menit menunjukkan…',['Perfusi buruk, sehingga MERAH','Normal, sehingga KUNING','HIJAU','HITAM'],'CRT lebih dari 2 detik atau nadi radial tidak teraba adalah kriteria MERAH.'],
 ['Korban bernapas 18 kali/menit, CRT 1,5 detik, tetapi tidak dapat menggenggam tangan sesuai perintah. Labelnya…',['MERAH','KUNING','HIJAU','HITAM'],'Status mental terganggu menunjukkan kemungkinan cedera kepala serius.'],
 ['Tindakan yang boleh dilakukan selama triase START adalah…',['Membuka jalan napas dan menekan perdarahan hebat','Memasang bidai dan infus','Menjahit luka','RJP lengkap'],'Triase harus cepat; hanya tindakan penyelamat nyawa singkat yang dilakukan.'],
 ['Sebelum mendekati korban di lokasi kecelakaan, petugas harus…',['Memastikan keamanan lokasi (api, lalu lintas, bahan berbahaya)','Langsung memeriksa korban terdekat','Memindahkan semua kendaraan','Memotret lokasi'],'Keselamatan penolong adalah prioritas pertama.'],
 ['Label KUNING diberikan bila korban…',['Tidak dapat berjalan tetapi napas, perfusi dan status mental baik','Dapat berjalan','Tidak bernapas','Bernapas 35 kali/menit'],'Korban kuning perlu penanganan, tetapi dapat ditunda sementara.'],
 ['Waktu ideal triase START per korban adalah…',['Kurang dari 60 detik','5 menit','10 menit','Tidak ada batas'],'Triase cepat memungkinkan semua korban terpilah dengan segera.'],
 ...(SCN.quiz||[])];

/* ================= Mesin ================= */
const K=VRKit.create({id:SCN.id,title:SCN.title,short:SCN.short,subtitle:'Keperawatan bencana · triase START · '+SCN.place+' · karakter Microsoft Rocketbox (MIT) · kendaraan Sketchfab (CC BY) · suara Freesound (CC0)',
  tag:'Keperawatan bencana · Modul D1',intro:SCN.intro,accent:'#e0602c',
  menu:[['Mulai triase (berwaktu)','brief'],['Panduan triase START','guide'],['Pilih skenario lain','scen']],quiz:QUIZ,examCount:8,modes:{},update,world:true,pedestal:false,rotate:false});
const {S}=K;
const cam=K.cam,rig=K.rig;

/* ---------- Langit, kabut, cahaya ---------- */
const E=SCN.env;
S.background=lin(E.bg);S.fog=new THREE.Fog(lin(E.fog[0]),E.fog[1],E.fog[2]);
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const sky=new THREE.Mesh(new THREE.SphereGeometry(38,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:ctex(16,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);
  E.sky.forEach(([s,c])=>g.addColorStop(s,c));x.fillStyle=g;x.fillRect(0,0,w,h)})}));
S.add(sky);
S.add(new THREE.HemisphereLight(lin(E.hemi[0]),lin(E.hemi[1]),E.hemi[2]));
const sun=new THREE.DirectionalLight(lin(E.sun[0]),E.sun[1]);sun.position.set(...E.sun[2]);S.add(sun);

/* ---------- Tanah & jalan ---------- */
const noiseTex=(base,var_,size,rep,extra)=>{const t=ctex(size,size,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*var_;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0);extra&&extra(x,w,h)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);return t};
const asphalt=noiseTex(E.asphalt||'#3a3a3d',38,512,[18,3],(x,w,h)=>{for(let i=0;i<40;i++){x.strokeStyle='rgba(20,20,22,.5)';x.lineWidth=1+Math.random()*2;x.beginPath();x.moveTo(Math.random()*w,Math.random()*h);x.lineTo(Math.random()*w,Math.random()*h);x.stroke()}});
const road=new THREE.Mesh(new THREE.PlaneGeometry(120,8.4),E.wet?new THREE.MeshPhongMaterial({color:lin(0xffffff),map:asphalt,shininess:70,specular:lin(0x2a2e36)}):LAM(0xffffff,{map:asphalt}));road.rotation.x=-Math.PI/2;road.position.y=.005;S.add(road);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),LAM(0xffffff,{map:noiseTex(E.grass||'#4a4a30',50,256,[60,60],(x,w,h)=>{for(let i=0;i<300;i++){x.fillStyle=`rgba(${60+Math.random()*40|0},${70+Math.random()*40|0},30,.5)`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}})}));ground.rotation.x=-Math.PI/2;S.add(ground);
const shoulder=noiseTex('#6a6256',45,256,[40,1]);
for(const z of[-5.6,5.6]){const s=new THREE.Mesh(new THREE.PlaneGeometry(120,2.8),LAM(0xffffff,{map:shoulder}));s.rotation.x=-Math.PI/2;s.position.set(0,.003,z);S.add(s)}
const lineMat=new THREE.MeshBasicMaterial({color:lin(0xe8e4d6)});
for(const z of[-4,4]){const l=new THREE.Mesh(new THREE.PlaneGeometry(120,.15),lineMat);l.rotation.x=-Math.PI/2;l.position.set(0,.012,z);S.add(l)}
for(let x=-58;x<60;x+=6){const l=new THREE.Mesh(new THREE.PlaneGeometry(3,.13),lineMat);l.rotation.x=-Math.PI/2;l.position.set(x,.012,0);S.add(l)}
// bekas rem, genangan oli, darah
const decal=(w,h,draw,pos,rot=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:ctex(256,256,draw)}));m.rotation.set(-Math.PI/2,0,rot);m.position.set(pos[0],.015,pos[1]);S.add(m);return m};
const skid=(x,w,h)=>{x.strokeStyle='rgba(15,15,15,.55)';x.lineWidth=14;for(const y of[80,176]){x.beginPath();x.moveTo(0,y);x.bezierCurveTo(90,y-6,170,y+18,256,y+40);x.stroke()}};
const skid1=(x,w,h)=>{x.strokeStyle='rgba(15,15,15,.55)';x.lineWidth=18;x.beginPath();x.moveTo(0,128);x.bezierCurveTo(90,122,170,146,256,168);x.stroke()};
(SCN.skids||[]).forEach(([w,h,p,r,one])=>decal(w,h,one?skid1:skid,p,r));
const pool=(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(10,8,12,.85)');g.addColorStop(.7,'rgba(20,16,24,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(w/2,h/2,w/2,h/2.6,0,0,7);x.fill()};
(SCN.pools||[]).forEach(([w,h,p])=>decal(w,h,pool,p));
const blood=(x,w,h)=>{for(let i=0;i<6;i++){const g=x.createRadialGradient(128+(Math.random()-.5)*80,128+(Math.random()-.5)*80,4,128,128,70);g.addColorStop(0,'rgba(90,6,8,.85)');g.addColorStop(1,'rgba(60,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}};
(SCN.blood||[]).forEach(([s,p])=>decal(s,s,blood,p));

/* ---------- Pembatas jalan, lampu, pohon ---------- */
const concrete=LAM(0x9a968c,{map:noiseTex('#9a968c',30,128,[6,1])});
const gap=SCN.gap||[0,0];
for(let x=-40;x<40;x+=2.05){if(x>gap[0]&&x<gap[1])continue;const b=new THREE.Mesh(new THREE.BoxGeometry(2,.42,.5),concrete);b.position.set(x,.21,6.2);S.add(b)}
(SCN.blocks||[]).forEach(([x,z,ry,sx])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(2,.42,.5),concrete);b.position.set(x,.21,z);b.rotation.y=ry;b.scale.set(sx,1,1);S.add(b)});
const rail=LAM(0xb8bcc0);
for(let x=-40;x<40;x+=2){const p=new THREE.Mesh(new THREE.BoxGeometry(.12,.75,.12),LAM(0x6a6e72));p.position.set(x,.37,-7.6);S.add(p)}
{const r=new THREE.Mesh(new THREE.BoxGeometry(80,.32,.06),rail);r.position.set(0,.62,-7.52);S.add(r)}
const poleM=LAM(0x5a5e62);
for(const x of[-24,0,24]){const g=new THREE.Group();g.position.set(x,0,-8.4);S.add(g);const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,8,8),poleM);p.position.y=4;g.add(p);const a=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,2.2),poleM);a.position.set(0,7.9,1.1);g.add(a);
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(.4,.12,.7),new THREE.MeshBasicMaterial({color:lin(E.lampsOn===false?0x8a8a86:0xffe2a8)}));lamp.position.set(0,7.82,2.1);g.add(lamp);
  if(E.lampLights){const l=new THREE.PointLight(lin(0xffd49a),E.lampLights,22,1.6);l.position.set(x,7.4,-6.3);S.add(l)}}
const treeM=LAM(E.tree||0x1f2a1e),trunkM=LAM(0x3a2b20);
for(let i=0;i<46;i++){const side=i%2?1:-1,x=-60+Math.random()*120,z=side*(12+Math.random()*22);const s=1.4+Math.random()*1.6;
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.18*s,1.6*s,6),trunkM);t.position.set(x,.8*s,z);S.add(t);
  const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3*s,0),treeM);c.position.set(x,2.4*s,z);c.scale.y=1.2;S.add(c)}
const blob=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:ctex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)})});
const shadow=(w,d,x,z,r=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),blob);m.rotation.set(-Math.PI/2,0,r);m.position.set(x,.02,z);S.add(m)};

/* ---------- Model kendaraan asli (Sketchfab, CC BY): dimuat sekali, lalu disalin ---------- */
const VEH='triase/kendaraan/';
const VEH_GL=new THREE.GLTFLoader();const vehCache={};
const loadVeh=url=>vehCache[url]||(vehCache[url]=new Promise(ok=>VEH_GL.load(url,g=>ok(g.scene),undefined,()=>ok(null))));
function swapModel(grp,url,o){loadVeh(url).then(src=>{if(!src)return;const m=src.clone(true);m.rotation.y=o.rotY||0;
    const drop=[];m.traverse(c=>{if(!c.isMesh)return;c.material=Array.isArray(c.material)?c.material.map(x=>x.clone()):c.material.clone();const mats=Array.isArray(c.material)?c.material:[c.material];
      for(const mt of mats){if(o.paint&&o.paint.test(mt.name||''))mt.color=lin(o.color);if(/kaca|glass/i.test(mt.name||'')){mt.transparent=true;mt.opacity=.55;mt.color=lin(0x223038)}
        if(mt.metalness!==undefined){mt.metalness=Math.min(mt.metalness,.35);mt.roughness=Math.max(mt.roughness,.45)}if(/shadow/i.test(mt.name||''))drop.push(c)}});
    drop.forEach(c=>c.visible=false);
    m.updateMatrixWorld(true);let b=new THREE.Box3();m.traverse(c=>{if(c.isMesh&&c.visible){if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();const bb=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);
        if(o.dropFlat&&bb.max.y-bb.min.y<.06*(bb.max.x-bb.min.x)){c.visible=false;return}b.union(bb)}});
    const sz=b.getSize(V(0,0,0));const k=o.len/Math.max(sz.x,sz.z);m.scale.setScalar(k);m.updateMatrixWorld(true);
    b=new THREE.Box3();m.traverse(c=>{if(c.isMesh&&c.visible){const bb=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);b.union(bb)}});
    const c0=b.getCenter(V(0,0,0));m.position.set(-c0.x,-b.min.y+(o.dy||0),-c0.z);
    const holder=new THREE.Group();holder.add(m);if(o.tilt)holder.rotation.x=o.tilt;if(o.lift)holder.position.y=o.lift;
    grp.children.forEach(c=>{if(!o.keep||!o.keep.includes(c))c.visible=false});grp.add(holder);if(o.after)o.after(holder)})}

/* ---------- Bus terguling (bentuk sederhana sampai model asli termuat) ---------- */
function busTex(side){return ctex(1024,256,(x,w,h)=>{x.fillStyle='#e9e4d8';x.fillRect(0,0,w,h);x.fillStyle='#0f7d79';x.fillRect(0,h*.68,w,h*.12);x.fillStyle='#e56b2a';x.fillRect(0,h*.82,w,h*.05);
  if(side){for(let i=0;i<9;i++){const X=80+i*100;x.fillStyle='#1b2630';x.fillRect(X,h*.14,86,h*.42);
      if(i===2||i===5||i===6){x.fillStyle='#0a0d10';x.beginPath();x.moveTo(X+10,h*.2);x.lineTo(X+70,h*.18);x.lineTo(X+80,h*.5);x.lineTo(X+18,h*.52);x.fill();x.strokeStyle='rgba(220,230,240,.7)';x.lineWidth=2;for(let k=0;k<6;k++){x.beginPath();x.moveTo(X+43,h*.35);x.lineTo(X+Math.random()*86,h*(.14+Math.random()*.42));x.stroke()}}
      else{x.fillStyle='rgba(140,170,190,.25)';x.fillRect(X+4,h*.16,30,h*.38)}}
    x.fillStyle='#24303a';x.fillRect(20,h*.14,44,h*.66)}
  x.fillStyle='#0f5b58';x.font='bold 40px sans-serif';x.fillText('PARIWISATA',side?300:20,h*.95);
  for(let i=0;i<30;i++){x.fillStyle=`rgba(60,50,40,${Math.random()*.25})`;x.fillRect(Math.random()*w,Math.random()*h,Math.random()*60,Math.random()*20)}})}
if(SCN.bus){const B=SCN.bus,bus=new THREE.Group();S.add(bus);
  const L=11,H=3.1,W=2.5;const side=LAM(0xffffff,{map:busTex(true)}),side2=LAM(0xffffff,{map:busTex(false)}),roof=LAM(0xd8d3c6),end=LAM(0xd5d0c3),glass=LAM(0x1a2630);
  const body=new THREE.Mesh(new THREE.BoxGeometry(L,H,W),[end,end,roof,LAM(0x3a3a3a),side,side2]);body.position.y=H/2+.35;bus.add(body);
  const ws=new THREE.Mesh(new THREE.BoxGeometry(.06,1.4,W*.9),glass);ws.position.set(L/2+.01,H*.62+.35,0);bus.add(ws);
  const wheelG=new THREE.CylinderGeometry(.52,.52,.36,20);wheelG.rotateX(Math.PI/2);const tire=LAM(0x161616);
  for(const x of[-3.8,-2.6,3.6])for(const z of[-1.1,1.1]){const w=new THREE.Mesh(wheelG,tire);w.position.set(x,.52,z);bus.add(w)}
  // terguling ke samping: atap menghadap arah (sin ry, 0, cos ry), sisi bawah di titik B.p
  bus.rotation.order='YXZ';bus.rotation.set(Math.PI/2*.97,B.ry,0);bus.position.set(...B.p);
  shadow(12,4.2,...B.sh);
  swapModel(bus,VEH+'bus.glb',{len:11.5,rotY:Math.PI/2})}

/* ---------- Mobil & motor (bentuk sederhana sampai model asli termuat) ---------- */
function car(color,crush){const g=new THREE.Group();const sh=new THREE.Shape();[[0,.35],[0,.78],[.9,.88],[1.5,.97],[2.0,1.42],[3.25,1.42],[3.75,.98],[4.2,.86],[4.2,.35]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();
  const geo=new THREE.ExtrudeGeometry(sh,{depth:1.66,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:2});geo.translate(-2.1,0,-.83);
  const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){let x=pos.getX(i);if(crush>0&&x>1.1){x=1.1+(x-1.1)*(1-crush);pos.setX(i,x);pos.setY(i,pos.getY(i)+Math.sin(i*1.7)*.05*crush)}
    if(crush<0&&x<-1.1){x=-1.1+(x+1.1)*(1+crush);pos.setX(i,x);pos.setY(i,pos.getY(i)+Math.sin(i*2.3)*.05)}}geo.computeVertexNormals();
  const paint=new THREE.MeshPhongMaterial({color:lin(color),shininess:60,specular:lin(0x555555)});g.add(new THREE.Mesh(geo,paint));
  const gs=new THREE.Shape();[[2.08,1.0],[2.12,1.36],[3.2,1.36],[3.62,1.0]].forEach(([x,y],i)=>i?gs.lineTo(x,y):gs.moveTo(x,y));gs.closePath();
  const gg=new THREE.ExtrudeGeometry(gs,{depth:1.74,bevelEnabled:false});gg.translate(-2.1,0,-.87);g.add(new THREE.Mesh(gg,new THREE.MeshPhongMaterial({color:lin(0x121a22),shininess:90,specular:lin(0x8899aa)})));
  const wg=new THREE.CylinderGeometry(.32,.32,.24,16);wg.rotateX(Math.PI/2);const tire=LAM(0x111111);
  for(const x of[-1.35,1.3])for(const z of[-.82,.82]){const w=new THREE.Mesh(wg,tire);w.position.set(x,.32,z);g.add(w)}
  const hl=new THREE.MeshBasicMaterial({color:lin(0xfff2cc)}),tl=new THREE.MeshBasicMaterial({color:lin(0xb01818)});
  for(const z of[-.6,.6]){const h=new THREE.Mesh(new THREE.BoxGeometry(.05,.12,.3),hl);h.position.set(crush>0?2.1-1*crush:2.12,.78,z);g.add(h);const t=new THREE.Mesh(new THREE.BoxGeometry(.05,.12,.28),tl);t.position.set(crush<0?-2.12-crush:-2.12,.82,z);g.add(t)}
  if(crush>0){const hood=new THREE.Mesh(new THREE.BoxGeometry(1.1,.04,1.5),paint);hood.position.set(1.15,1.02,0);hood.rotation.z=.35;g.add(hood)}
  S.add(g);return g}
// k: 'ringsek' (mobil remuk) atau 'mpv' (dicat ulang sesuai warna c); crush>0 depan penyok, crush<0 belakang penyok
(SCN.cars||[]).forEach(o=>{const g=car(o.c,o.crush||0);g.position.set(o.p[0],0,o.p[1]);g.rotation.y=o.ry;shadow(4.6,2.2,o.p[0],o.p[1],-o.ry);
  if(o.k==='ringsek')swapModel(g,VEH+'mobil-ringsek.glb',{len:4.3,rotY:Math.PI/2});
  else swapModel(g,VEH+'mobil-mpv.glb',{len:4.2,rotY:-Math.PI/2,paint:/^Warna$/,color:o.c})});
function moto(color){const g=new THREE.Group();const tire=LAM(0x151515),metal=LAM(0x8a8d90),paint=new THREE.MeshPhongMaterial({color:lin(color),shininess:70});
  for(const x of[-.65,.65]){const w=new THREE.Mesh(new THREE.TorusGeometry(.28,.07,8,20),tire);w.position.set(x,.35,0);g.add(w);const r=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.05,14),metal);r.rotation.x=Math.PI/2;r.position.set(x,.35,0);g.add(r)}
  const body=new THREE.Mesh(new THREE.BoxGeometry(.9,.28,.3),paint);body.position.set(0,.62,0);g.add(body);
  const seat=new THREE.Mesh(new THREE.BoxGeometry(.6,.08,.28),LAM(0x1a1a1a));seat.position.set(-.25,.8,0);g.add(seat);
  const fork=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.7,6),metal);fork.position.set(.55,.65,0);fork.rotation.z=.4;g.add(fork);
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.7,6),metal);bar.rotation.x=Math.PI/2;bar.position.set(.45,.98,0);g.add(bar);
  g.rotation.x=Math.PI/2*.95;g.position.y=.15;const w=new THREE.Group();w.add(g);S.add(w);return w}
(SCN.motors||[]).forEach(o=>{const w=moto(o.c);w.position.set(o.p[0],0,o.p[1]);w.rotation.y=o.ry;
  swapModel(w,VEH+'motor-skuter.glb',{len:1.85,rotY:-Math.PI/2,dropFlat:true,paint:/^Body$/,color:o.c,tilt:Math.PI/2*.93,lift:.33})});
const helmet=(c,x,z)=>{const h=new THREE.Mesh(new THREE.SphereGeometry(.15,14,10,0,Math.PI*2,0,Math.PI*.6),new THREE.MeshPhongMaterial({color:lin(c),shininess:90}));h.position.set(x,.12,z);h.rotation.set(1.8,0,.6);S.add(h)};
(SCN.helmets||[]).forEach(h=>helmet(...h));
// serpihan kaca & barang
const shard=new THREE.MeshPhongMaterial({color:lin(0xcfe6f0),shininess:120,specular:lin(0xffffff),transparent:true,opacity:.7});
{const C=SCN.shards||[];if(C.length)for(let i=0;i<160;i++){const t=new THREE.Mesh(new THREE.PlaneGeometry(.04+Math.random()*.05,.04+Math.random()*.04),shard);const a=Math.random()*Math.PI*2,r=Math.random()*3.5;
  const c=C[i%C.length];t.position.set(c[0]+Math.cos(a)*r,.013,c[1]+Math.sin(a)*r);t.rotation.set(-Math.PI/2,0,Math.random()*3);S.add(t)}}
const bag=(c,x,z,s=1)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.45*s,.28*s,.3*s),LAM(c));b.position.set(x,.14*s,z);b.rotation.y=Math.random()*3;S.add(b)};
(SCN.bags||[]).forEach(b=>bag(...b));
const cone=(x,z)=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.17,.55,14),LAM(0xff5a12));c.position.y=.3;g.add(c);const s=new THREE.Mesh(new THREE.CylinderGeometry(.115,.13,.08,14),new THREE.MeshBasicMaterial({color:lin(0xeeeeee)}));s.position.y=.32;g.add(s);
  const b=new THREE.Mesh(new THREE.BoxGeometry(.38,.04,.38),LAM(0x222222));b.position.y=.02;g.add(b);g.position.set(x,0,z);S.add(g)};
[[16,-1],[16.8,.6],[17.6,2.2],[-9,-1.6],[-9.8,.2],[-10.6,2]].forEach(p=>cone(...p));

/* ---------- Ambulans & mobil polisi (lampu berkedip) ---------- */
function vanTex(t){return ctex(512,256,(x,w,h)=>{x.fillStyle='#f4f4f0';x.fillRect(0,0,w,h);x.fillStyle='#d42020';x.fillRect(0,h*.55,w,h*.12);x.fillStyle='#d42020';x.font='bold 46px sans-serif';x.fillText(t,40,h*.45)})}
const amb=new THREE.Group();S.add(amb);
{const b=new THREE.Mesh(new THREE.BoxGeometry(5,2.2,2),[LAM(0xf4f4f0),LAM(0xf4f4f0),LAM(0xf4f4f0),LAM(0x333333),LAM(0xffffff,{map:vanTex('AMBULANS')}),LAM(0xffffff,{map:vanTex('AMBULANS')})]);b.position.y=1.45;amb.add(b);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(.05,.8,1.7),LAM(0x18222a));cab.position.set(2.51,1.9,0);amb.add(cab);
  const wg=new THREE.CylinderGeometry(.38,.38,.3,16);wg.rotateX(Math.PI/2);for(const x of[-1.6,1.6])for(const z of[-.95,.95]){const w=new THREE.Mesh(wg,LAM(0x111111));w.position.set(x,.38,z);amb.add(w)}
  amb.position.set(-17,0,2.2);amb.rotation.y=.15;shadow(5.6,2.6,-17,2.2,-.15)}
const pol=car(0x1d2a52,0);pol.position.set(18.5,0,-2.6);pol.rotation.y=2.9;
const beacons=[];const mkBeacon=(parent,pos,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.25,.14,.4),new THREE.MeshBasicMaterial({color:lin(c)}));m.position.copy(pos);parent.add(m);beacons.push(m);return m};
mkBeacon(amb,V(2.1,2.62,-.5),0xff2020);mkBeacon(amb,V(2.1,2.62,.5),0x2050ff);mkBeacon(pol,V(.3,1.5,-.35),0xff2020);mkBeacon(pol,V(.3,1.5,.35),0x2050ff);
swapModel(pol,VEH+'mobil-mpv.glb',{len:4.2,rotY:-Math.PI/2,paint:/^Warna$/,color:0x1d2a52,keep:beacons.slice(2),after(){beacons[2].position.y=beacons[3].position.y=1.78}});
const flash=new THREE.PointLight(lin(0xff2020),0,14,2);flash.position.set(-15.5,2.8,2.2);S.add(flash);
const flash2=new THREE.PointLight(lin(0x2050ff),0,12,2);flash2.position.set(18,1.8,-2.6);S.add(flash2);
// titik kumpul hijau
const assembly=V(-11,0,9.2);
{const g=new THREE.Group();g.position.copy(assembly);S.add(g);const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.6,8),LAM(0xdddddd));p.position.y=1.3;g.add(p);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),new THREE.MeshBasicMaterial({side:THREE.DoubleSide,map:ctex(256,160,(x,w,h)=>{x.fillStyle='#2f9e47';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 34px sans-serif';x.fillText('TITIK',70,70);x.fillText('KUMPUL',45,118)})}));f.position.set(.52,2.25,0);g.add(f);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,1.75,48),new THREE.MeshBasicMaterial({color:lin(0x3fbf5a),transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.02;g.add(ring)}

/* ---------- Api, asap, bara (satu draw call per lapisan) ---------- */
const sprTex=(inner,outer)=>{const t=ctex(64,64,(x,w,h)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,inner);g.addColorStop(.45,outer);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});t.encoding=THREE.LinearEncoding;return t};
function particleLayer(n,tex,blending,cfg){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));geo.setAttribute('size',new THREE.BufferAttribute(new Float32Array(n),1));geo.setAttribute('col',new THREE.BufferAttribute(new Float32Array(n*4),4));
  const mat=new THREE.ShaderMaterial({uniforms:{map:{value:tex},scale:{value:cfg&&cfg.scale||900}},transparent:true,depthWrite:false,blending,
    vertexShader:'attribute float size;attribute vec4 col;varying vec4 vC;uniform float scale;void main(){vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*scale/max(.1,-mv.z);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform sampler2D map;varying vec4 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC.rgb*t.rgb,vC.a*t.a);}'});
  const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;S.add(pts);const P=[];for(let i=0;i<n;i++)P.push({life:-1});return{pts,P,n,cfg}}
const fireT=sprTex('rgba(255,255,230,1)','rgba(255,150,40,.7)'),smokeT=sprTex('rgba(90,86,84,.55)','rgba(70,68,68,.25)'),emberT=sprTex('rgba(255,220,140,1)','rgba(255,120,30,.6)');
const FIRES=SCN.fires.map(f=>({p:V(...f.p),r:f.r,k:f.k,smoke:!!f.smoke}));   // smoke: hanya asap (mesin berasap), tanpa nyala
const FLAMES=FIRES.filter(f=>!f.smoke);
const fireL=particleLayer(FLAMES.length?170:1,fireT,THREE.AdditiveBlending),smokeL=particleLayer(90,smokeT,THREE.NormalBlending),emberL=particleLayer(FLAMES.length?60:1,emberT,THREE.AdditiveBlending);
const fireLights=FLAMES.slice(0,2).map(f=>{const l=new THREE.PointLight(lin(0xff8a30),2,12,2);l.position.copy(f.p).add(V(0,.6,0));S.add(l);return l});
function stepLayer(L,dt,spawn,upd){const pos=L.pts.geometry.attributes.position,sz=L.pts.geometry.attributes.size,cl=L.pts.geometry.attributes.col;
  for(let i=0;i<L.n;i++){const q=L.P[i];if(q.life<=0){spawn(q,i)}q.life-=dt/q.max;upd(q,dt);
    const a=Math.max(0,q.life);pos.setXYZ(i,q.x,q.y,q.z);sz.setX(i,q.s);cl.setXYZW(i,q.r,q.g,q.b,q.a*a)}
  pos.needsUpdate=sz.needsUpdate=cl.needsUpdate=true}
// api terbesar mendapat partikel terbanyak (bobot sesuai urutan: 4/7, 2/7, 1/7)
const pickFire=i=>FLAMES.length===1?FLAMES[0]:FLAMES.length===2?FLAMES[i%3<2?0:1]:FLAMES[i%7<4?0:i%7<6?1:2];
const hideP=q=>{q.x=q.y=q.z=0;q.vy=0;q.max=1;q.life=1;q.s=0;q.r=q.g=q.b=q.a=0};
function fireTick(dt,t){
  stepLayer(fireL,dt,(q,i)=>{if(!FLAMES.length)return hideP(q);const f=pickFire(i);const a=Math.random()*6.28,r=Math.random()*f.r;q.x=f.p.x+Math.cos(a)*r;q.z=f.p.z+Math.sin(a)*r*.7;q.y=f.p.y;q.vy=(.8+Math.random()*1.2)*f.k;q.max=.5+Math.random()*.6;q.life=1;q.s0=(.45+Math.random()*.5)*f.k;q.f=f},
    (q,dt)=>{if(!FLAMES.length)return;q.y+=q.vy*dt;q.x+=Math.sin(t*6+q.y*3)*.25*dt;const l=Math.max(0,q.life);q.s=q.s0*(.6+.8*Math.sin(Math.PI*Math.min(1,1-l+.15)));q.r=1;q.g=.35+.6*l;q.b=.08+.5*l*l;q.a=.85*Math.min(1,l*2)});
  stepLayer(smokeL,dt,(q,i)=>{const f=FIRES[i%FIRES.length];q.x=f.p.x+(Math.random()-.5)*f.r;q.z=f.p.z+(Math.random()-.5)*f.r;q.y=f.p.y+(f.smoke?.1:.6*f.k);q.vy=(.6+Math.random()*.5)*f.k;q.max=3+Math.random()*2.5;q.life=1;q.s0=(.5+Math.random()*.5)*f.k},
    (q,dt)=>{q.y+=q.vy*dt;q.x+=.35*dt;q.z+=.1*dt;const l=Math.max(0,q.life);q.s=q.s0*(1+3.2*(1-l));q.r=q.g=q.b=.42;q.a=.22*Math.min(1,(1-l)*3)*l});
  stepLayer(emberL,dt,(q,i)=>{if(!FLAMES.length)return hideP(q);const f=FLAMES[i%FLAMES.length];q.x=f.p.x+(Math.random()-.5)*f.r;q.z=f.p.z+(Math.random()-.5)*f.r;q.y=f.p.y+.2;q.vy=1.2+Math.random()*1.8;q.vx=(Math.random()-.5)*.8;q.max=1+Math.random()*1.4;q.life=1;q.s0=.04+Math.random()*.04},
    (q,dt)=>{if(!FLAMES.length)return;q.y+=q.vy*dt;q.x+=(q.vx+Math.sin(t*3+q.y))*dt*.6;q.s=q.s0;q.r=1;q.g=.6;q.b=.2;q.a=1});
  fireLights.forEach((l,i)=>{l.intensity=(i?1.3:2.2)*(0.75+.25*Math.sin(t*17+i)+.15*Math.sin(t*31+i*2))});
  const on=Math.floor(t*3)%2;beacons.forEach((b,i)=>b.visible=(i%2)===on);flash.intensity=on?1.6:0;flash2.intensity=on?0:1.2}

/* ---------- Korban (Rocketbox) ---------- */
const GL=new THREE.GLTFLoader(),TL=new THREE.TextureLoader();
const texCache={};const tex=(n,png)=>{if(texCache[n])return texCache[n];const t=TL.load('triase/tex/'+n+(png?'.png':'.jpg'));t.encoding=THREE.sRGBEncoding;t.flipY=false;return texCache[n]=t};
const clips={};const loadClip=n=>clips[n]||(clips[n]=new Promise(ok=>GL.load('triase/'+n+'.glb',g=>ok(g.animations[0]),undefined,()=>ok(null))));
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion();
/* Rocketbox: kulit dibentuk dalam pose A, sedangkan posisi tulang tersimpan dalam pose lain.
   Karena itu arah anggota tubuh dihitung dari arah yang TERLIHAT (lengan menyerong 45° ke bawah, kaki lurus). */
const VIS={L_UpperArm:V(.72,-.69,0),L_Forearm:V(.72,-.69,0),R_UpperArm:V(-.72,-.69,0),R_Forearm:V(-.72,-.69,0),L_Thigh:V(.08,-1,0),L_Calf:V(.08,-1,0),R_Thigh:V(-.08,-1,0),R_Calf:V(-.08,-1,0)};
const CHILD={L_UpperArm:'L_Forearm',R_UpperArm:'R_Forearm',L_Thigh:'L_Calf',R_Thigh:'R_Calf'};
function poser(root){root.updateMatrixWorld(true);const cur={};for(const k in VIS)cur[k]=VIS[k].clone();
  return(k,dir)=>{const b=root.getObjectByName('Bip01_'+k);if(!b)return;const dq=new THREE.Quaternion().setFromUnitVectors(cur[k].clone().normalize(),dir.clone().normalize());
    b.getWorldQuaternion(q1);b.parent.getWorldQuaternion(q2);b.quaternion.copy(q2.invert().multiply(dq.clone().multiply(q1)));root.updateMatrixWorld(true);
    cur[k].applyQuaternion(dq);if(CHILD[k])cur[CHILD[k]].applyQuaternion(dq)}}
const POSES={
 back:m=>{const a=poser(m);a('L_UpperArm',V(.35,-1,.1));a('L_Forearm',V(.25,-1,.35));a('R_UpperArm',V(-.5,-1,-.05));a('R_Forearm',V(-.7,-.6,.1));
   a('L_Thigh',V(.12,-1,0));a('R_Thigh',V(-.18,-1,.25));a('R_Calf',V(-.1,-1,-.2))},
 side:m=>{const a=poser(m);a('L_UpperArm',V(.1,-.4,1));a('L_Forearm',V(-.4,.2,1));a('R_UpperArm',V(-.1,-1,.4));a('R_Forearm',V(.3,-.2,1));
   a('R_Thigh',V(-.05,-.55,1));a('R_Calf',V(0,-1,-.15));a('L_Thigh',V(.05,-1,.25));a('L_Calf',V(0,-1,-.3))},
 prone:m=>{const a=poser(m);a('L_UpperArm',V(.6,.7,.1));a('L_Forearm',V(.1,1,.1));a('R_UpperArm',V(-.4,-1,.1));a('R_Forearm',V(-.3,-1,0));
   a('L_Thigh',V(.2,-1,0));a('R_Thigh',V(-.1,-1,.35));a('R_Calf',V(-.1,-.7,-.8))}};
const mixers=[];const tagGroup=new THREE.Group();S.add(tagGroup);
const upright=v=>v.pose==='walk'||v.pose==='sit';
function labelTex(txt,bg,fg='#fff'){return ctex(256,96,(x,w,h)=>{x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(4,4,w-8,h-8,40):x.rect(4,4,w-8,h-8);x.fill();x.fillStyle=fg;x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+2)})}
function loadVictim(v){return new Promise(ok=>GL.load('triase/'+v.av+'.glb',async g=>{const m=g.scene;
  m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;const ms=Array.isArray(o.material)?o.material:[o.material];o.material=ms.map(mt=>{const op=mt.name.includes('opacity');
      const nm=new THREE.MeshLambertMaterial({skinning:!!o.isSkinnedMesh,map:tex(mt.name,op),transparent:op,alphaTest:op?.4:0,depthWrite:!op,side:op?THREE.DoubleSide:THREE.FrontSide});nm.name=mt.name;return nm});if(o.material.length===1)o.material=o.material[0]}});
  const root=new THREE.Group();root.add(m);
  if(POSES[v.pose]){POSES[v.pose](m);if(v.head){const h=m.getObjectByName('Bip01_Head');if(h)h.rotateY(v.head)}}
  if(v.pose==='back'){m.rotation.x=-Math.PI/2;m.position.set(0,.14,.9)}
  if(v.pose==='prone'){m.rotation.x=Math.PI/2;m.position.set(0,.16,-.9);const h=m.getObjectByName('Bip01_Head');if(h)h.rotateY(1.1)}
  if(v.pose==='side'){m.rotation.set(-Math.PI/2,0,0);const w=new THREE.Group();w.add(m);m.position.set(0,0,.9);w.rotation.z=Math.PI/2;w.position.y=.2;root.add(w)}
  root.position.set(...v.p);root.rotation.y=v.r;S.add(root);v.root=root;v.model=m;
  if(v.anim){const c=await loadClip(v.anim);if(c){const mx=new THREE.AnimationMixer(m);const a=mx.clipAction(c);a.play();a.time=Math.random()*c.duration;mixers.push(mx);v.mixer=mx}}
  v.chest=m.getObjectByName('Bip01_Spine2');v.chest0=v.chest&&v.chest.scale.clone();
  // bayangan, penanda nomor, kotak sentuh
  const up=upright(v);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(up?.9:2.1,up?.9:1.0),blob);sh.rotation.x=-Math.PI/2;sh.position.set(...v.p);sh.position.y=.021;sh.rotation.z=-v.r+(up?0:Math.PI/2);S.add(sh);v.shadow=sh;
  const tall=v.pose==='walk'?1.85:v.pose==='sit'?1.35:.5;
  const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex(String(v.id),'rgba(20,30,34,.85)'),depthTest:false,transparent:true}));lab.scale.set(.42,.16,1);lab.renderOrder=8;tagGroup.add(lab);v.lab=lab;v.labY=tall+.35;
  const box=new THREE.Mesh(new THREE.BoxGeometry(up?.8:2.0,tall+.2,up?.8:1.0),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
  box.position.set(...v.p);box.position.y=(tall+.2)/2;box.rotation.y=v.r+(up?0:Math.PI/2);S.add(box);K.pick(box,'v'+v.id);v.box=box;
  const ring=new THREE.Mesh(new THREE.RingGeometry(.55,.68,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(v.p[0],.03,v.p[2]);S.add(ring);v.ring=ring;
  ok()},undefined,()=>{v.err=true;ok()}))}
let loaded=0,ready=false;
Promise.all(VIC.map(v=>loadVictim(v).then(()=>{loaded++;K.draw()}))).then(()=>{ready=true;placeLabels();K.draw()});
function placeLabels(){for(const v of VIC){if(!v.root)continue;const p=v.root.position;v.lab.position.set(p.x,v.labY,p.z)}}

/* ---------- Status latihan ---------- */
let G=null;   // sesi triase
function newGame(){G={t0:performance.now(),t1:0,cur:null,called:false,done:false,vs:VIC.map(v=>({id:v.id,found:[],tag:null,airway:false,press:false,dt:0,tIn:0}))};
  VIC.forEach(v=>{if(!v.root)return;v.ring.material.opacity=0;v.lab.material.map=labelTex(String(v.id),'rgba(20,30,34,.85)');v.lab.scale.set(.42,.16,1);v.walking=null;v.root.position.set(...v.p);v.root.rotation.y=v.r;v.box.position.x=v.p[0];v.box.position.z=v.p[2];v.shadow.position.x=v.p[0];v.shadow.position.z=v.p[2];v.ring.position.x=v.p[0];v.ring.position.z=v.p[2]});placeLabels()}
const vsOf=id=>G&&G.vs.find(s=>s.id===id);
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const elapsed=()=>G?((G.done?G.t1:performance.now())-G.t0)/1000:0;
function setTag(v,tg){const s=vsOf(v.id);s.tag=tg;const T=TAGS[tg];v.ring.material.color.setHex(T[2]);v.ring.material.color.convertSRGBToLinear();v.ring.material.opacity=.85;v.lab.material.map=labelTex(v.id+' · '+T[0],T[1],tg==='K'?'#222':'#fff');v.lab.scale.set(.8,.3,1);K.sound&&K.sound('tick')}
function callWalkers(){G.called=true;for(const v of VIC){if(v.walk&&v.root){v.walking={from:v.root.position.clone(),to:assembly.clone().add(V((Math.random()-.5)*1.5,0,(Math.random()-.5)*1.5)),k:0};const s=vsOf(v.id);s.found.push('Berjalan sendiri ke titik kumpul.');setTag(v,'H')}}K.draw()}

/* ---------- Navigasi: pindah ke dekat korban, berjalan, menoleh ---------- */
const head=new THREE.Vector3(),hq=new THREE.Quaternion(),fwd=new THREE.Vector3();
function headYaw(){cam.getWorldDirection(fwd);return Math.atan2(-fwd.x,-fwd.z)}
function goTo(x,z,lookX,lookZ,pitch=-.5){const yawWant=Math.atan2(-(lookX-x),-(lookZ-z));
  if(K.R.xr.isPresenting){const camYawLocal=headYaw()-rig.rotation.y;rig.rotation.y=yawWant-camYawLocal;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.x+=x-head.x;rig.position.z+=z-head.z}
  else{rig.position.set(x,0,z);rig.rotation.y=yawWant;cam.rotation.x=pitch}
  K.placeUI(true)}
const home=()=>goTo(0,10.5,2,0,-.1);
function goVictim(v){const p=v.root.position;const d=V(p.x-rig.position.x,0,p.z-rig.position.z);let a=Math.atan2(d.z,d.x);const r=upright(v)?1.1:1.35;
  goTo(p.x-Math.cos(a)*r,p.z-Math.sin(a)*r,p.x,p.z)}
K.walk=d=>{cam.getWorldDirection(fwd);fwd.y=0;fwd.normalize();rig.position.addScaledVector(fwd,d)};
const PANEL_OFF=()=>K.R.xr.isPresenting?V(.62,-.42,-1.35):V(.58,-.34,-1.15);
let uiYaw=null;
/* ---------- Geser panel dengan kontroler (grip) ---------- */
let pGrab=null,manOff=null;const gRay=new THREE.Raycaster(),gM=new THREE.Matrix4();
function ctrlRay(c){gM.identity().extractRotation(c.matrixWorld);gRay.ray.origin.setFromMatrixPosition(c.matrixWorld);gRay.ray.direction.set(0,0,-1).applyMatrix4(gM);return gRay.ray}
(K.ctrls||[]).forEach(c=>{
  c.addEventListener('squeezestart',()=>{if(!K.panel)return;ctrlRay(c);const h=gRay.intersectObject(K.panel,true)[0];if(h)pGrab={c,dist:h.distance}});
  c.addEventListener('squeezeend',()=>{if(!pGrab||pGrab.c!==c)return;pGrab=null;cam.getWorldPosition(head);
    manOff=K.panel.position.clone().sub(head).applyAxisAngle(V(0,1,0),-rig.rotation.y)}) });
function panelGrabTick(){if(!pGrab||!K.panel)return;const r=ctrlRay(pGrab.c);K.panel.position.copy(r.origin).addScaledVector(r.direction,pGrab.dist);cam.getWorldPosition(head);K.panel.lookAt(head)}
const btnPrev={};
function panelButtons(dt){const s=K.R.xr.getSession&&K.R.xr.getSession();if(!s)return;
  for(const src of s.inputSources){const gp=src.gamepad;if(!gp)continue;const b=gp.buttons[5]&&gp.buttons[5].pressed;const k=src.handedness;
    if(b&&!btnPrev[k]){manOff=null;K.placeUI(true)}btnPrev[k]=b;
    if(pGrab&&gp.axes.length>=4&&Math.abs(gp.axes[3])>.2)pGrab.dist=Math.min(3,Math.max(.45,pGrab.dist-gp.axes[3]*1.2*dt))}}
K.placeUI=force=>{const p=K.panel;if(!p||pGrab)return;cam.getWorldPosition(head);const yaw=headYaw();
  if(force||uiYaw===null||Math.abs(((yaw-uiYaw+Math.PI*3)%(Math.PI*2))-Math.PI)>.65)uiYaw=yaw;
  const man=K.R.xr.isPresenting&&manOff;const off=man?manOff.clone().applyAxisAngle(V(0,1,0),rig.rotation.y):PANEL_OFF().applyAxisAngle(V(0,1,0),uiYaw);const want=head.clone().add(off);if(!K.R.xr.isPresenting)want.y=head.y+off.y;else want.y=man?head.y+off.y:Math.max(.9,head.y+off.y);
  if(force)p.position.copy(want);else p.position.lerp(want,.08);p.lookAt(head)};
let snapCD=0;
function locomotion(dt){const s=K.R.xr.getSession&&K.R.xr.getSession();if(!s)return;
  for(const src of s.inputSources){const gp=src.gamepad;if(!gp||gp.axes.length<4)continue;if(pGrab)continue;const x=gp.axes[2],y=gp.axes[3];
    if(src.handedness==='left'&&Math.hypot(x,y)>.2){cam.getWorldDirection(fwd);fwd.y=0;fwd.normalize();const right=V(-fwd.z,0,fwd.x);rig.position.addScaledVector(fwd,-y*1.6*dt).addScaledVector(right,x*1.6*dt)}
    if(src.handedness==='right'){snapCD-=dt;if(Math.abs(x)>.7&&snapCD<=0){snapCD=.35;cam.getWorldPosition(head);const before=head.clone();rig.rotation.y-=Math.sign(x)*Math.PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.add(before.sub(head))}}}}

/* ---------- Kontrol laptop: tombol panah / WASD + mouse ---------- */
const keys={};
const isField=e=>/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'');
addEventListener('keydown',e=>{if(isField(e))return;const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','q','e','shift','pageup','pagedown'].includes(k)){keys[k]=true;if(k.startsWith('arrow')||k.startsWith('page'))e.preventDefault()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
function keyboard(dt){if(K.R.xr.isPresenting)return;const run=keys.shift?2.2:1;
  const f=(keys.arrowup||keys.w?1:0)-(keys.arrowdown||keys.s?1:0),turn=(keys.arrowleft||keys.a?1:0)-(keys.arrowright||keys.d?1:0),side=(keys.e?1:0)-(keys.q?1:0);
  if(turn)rig.rotation.y+=turn*1.7*dt;
  if(f||side){cam.getWorldDirection(fwd);fwd.y=0;fwd.normalize();const right=V(-fwd.z,0,fwd.x);rig.position.addScaledVector(fwd,f*2.4*run*dt).addScaledVector(right,side*2.4*run*dt)}
  if(keys.pageup)cam.rotation.x=Math.min(1,cam.rotation.x+dt);if(keys.pagedown)cam.rotation.x=Math.max(-1.2,cam.rotation.x-dt);
  rig.position.x=Math.max(-30,Math.min(30,rig.position.x));rig.position.z=Math.max(-12,Math.min(16,rig.position.z))}
{const tip=document.getElementById('vk-tip');if(tip)tip.innerHTML='<b>Laptop:</b> tombol panah / W A S D = jalan &amp; belok · Shift = lari · Q / E = geser · seret mouse = menoleh · gulir = maju-mundur · klik korban = mendekat';}

/* ---------- Suara: sirene ambulans, api, teriakan, dan suara korban (rekaman CC0 Freesound) ---------- */
const SND='triase/suara/';let AC=null;const BUF={};const loops=[];
const VOICE=SCN.voice;
function loadBuf(n){if(BUF[n])return BUF[n];BUF[n]=fetch(SND+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>AC.decodeAudioData(a,ok,no))).catch(()=>null);return BUF[n]}
function panner(p,ref,max){const pn=AC.createPanner();pn.panningModel='HRTF';pn.distanceModel='inverse';pn.refDistance=ref||2;pn.maxDistance=max||60;pn.rolloffFactor=1.2;
  if(pn.positionX){pn.positionX.value=p.x;pn.positionY.value=p.y;pn.positionZ.value=p.z}else pn.setPosition(p.x,p.y,p.z);pn.connect(AC.destination);return pn}
async function play(n,p,o={}){if(!AC)return null;const b=await loadBuf(n);if(!b)return null;const s=AC.createBufferSource();s.buffer=b;s.loop=!!o.loop;const g=AC.createGain();g.gain.value=o.gain||1;
  s.connect(g).connect(p?panner(p,o.ref,o.max):AC.destination);s.start(0,o.loop?Math.random()*b.duration*.8:0);return{s,g}}
function synthFallback(){const len=AC.sampleRate*2,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(Math.random()<.002?3:.35);
  const src=AC.createBufferSource();src.buffer=buf;src.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.6;const g=AC.createGain();g.gain.value=.05;src.connect(bp).connect(g).connect(AC.destination);src.start()}
let voiceT=6,shoutT=14;const vPlaying={};
function startAudio(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  play('sirene_ambulans',V(-17,2,2.2),{loop:true,gain:1.1,ref:5}).then(r=>{if(!r)synthFallback()});
  FLAMES.slice(0,2).forEach(f=>play('api',f.p,{loop:true,gain:1,ref:1.5,max:30}).then(r=>{if(!r&&!loops.length){loops.push(1);synthFallback()}}));
  for(const k in VOICE)if(VOICE[k].f)loadBuf(VOICE[k].f);loadBuf('teriak_tolong')}
const lf=new THREE.Vector3(),lu=new THREE.Vector3();
function audioTick(dt){if(!AC)return;cam.getWorldPosition(head);cam.getWorldDirection(lf);lu.set(0,1,0).applyQuaternion(cam.getWorldQuaternion(hq));const L=AC.listener;
  if(L.positionX){L.positionX.value=head.x;L.positionY.value=head.y;L.positionZ.value=head.z;L.forwardX.value=lf.x;L.forwardY.value=lf.y;L.forwardZ.value=lf.z;L.upX.value=lu.x;L.upY.value=lu.y;L.upZ.value=lu.z}
  else{L.setPosition(head.x,head.y,head.z);L.setOrientation(lf.x,lf.y,lf.z,lu.x,lu.y,lu.z)}
  // korban sesekali bersuara (pelan, dari posisinya) — membantu menemukan korban
  voiceT-=dt;if(voiceT<=0){voiceT=5+Math.random()*6;const c=VIC.filter(v=>v.root&&VOICE[v.id]&&VOICE[v.id].f&&!VOICE[v.id].after&&!v.walking);const v=c[Math.floor(Math.random()*c.length)];if(v)victimSound(v,.55)}
  shoutT-=dt;if(shoutT<=0){shoutT=28+Math.random()*25;play('teriak_tolong',V(...(SCN.shoutAt||[-5,1.5,-8.5])).add(V(Math.random()*4-2,0,0)),{gain:.6,ref:4})}}
const voiceY=v=>v.pose==='walk'?1.6:v.pose==='sit'?1.1:.3;
function victimSound(v,gain){const vc=VOICE[v.id];if(!vc||!vc.f||vPlaying[v.id])return;vPlaying[v.id]=1;const p=v.root.position.clone();p.y=voiceY(v);
  play(vc.f,p,{gain,ref:1.2,max:25}).then(r=>{if(!r){vPlaying[v.id]=0;return}r.s.onended=()=>{vPlaying[v.id]=0}})}
let idVoice=null;function pickVoice(){const vs=speechSynthesis.getVoices();idVoice=vs.find(x=>/^id/i.test(x.lang))||null}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function speak(v){const vc=VOICE[v.id];if(!vc||!vc.say||!window.speechSynthesis||!idVoice)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(vc.say);u.voice=idVoice;u.lang=idVoice.lang;u.rate=.82;u.pitch=vc.g==='f'?1.15:.8;u.volume=.9;setTimeout(()=>speechSynthesis.speak(u),900)}
function helpCall(v){const p=v.root.position.clone();p.y=voiceY(v);play('teriak_tolong',p,{gain:1.2,ref:1.5,max:30})}
function victimVoice(v,airwayJustOpened){startAudio();const vc=VOICE[v.id];if(!vc)return;const s=G&&vsOf(v.id);
  if(vc.after){if(airwayJustOpened||(s&&s.airway&&v.airway))victimSound(v,1.3);return}
  if(vc.help){helpCall(v);setTimeout(()=>{vPlaying[v.id]=0;victimSound(v,1.3)},1500)}else victimSound(v,1.3);
  if(!vc.f)speak(v)}
addEventListener('pointerdown',startAudio,{once:true});
K.R.xr.addEventListener('sessionstart',()=>{startAudio();home()});

/* ---------- Mode ---------- */
function victimView(v){const s=vsOf(v.id);const T=s.tag?TAGS[s.tag]:null;
  const act=(t,fn,dis)=>({t,fn:dis?null:()=>{fn();K.draw()}});
  const opts=[];
  if(!G.called)opts.push(act('Seru: "Yang bisa berjalan, ke titik kumpul!"',callWalkers));
  opts.push(K.row(act('Cek napas',()=>{s.found.push(v.br?'Napas spontan ada.':'Tidak ada napas spontan.')}),act('Hitung napas',()=>{s.found.push(v.br||s.airway&&v.airway?'Frekuensi napas '+v.rr+' kali/menit'+(v.rr>30?' (cepat, dangkal).':v.rr<10?' (lambat).':'.'):'Tidak ada napas untuk dihitung.')})));
  opts.push(K.row(act('Buka jalan napas',()=>{const was=s.airway;s.airway=true;if(!was&&!v.br&&v.airway)victimVoice(v,true);s.found.push(v.br?'Jalan napas sudah terbuka.':(v.airway?'Head-tilt chin-lift: napas spontan MUNCUL ('+v.rr+' kali/menit).':'Head-tilt chin-lift: tetap TIDAK bernapas.'))}),act('Nadi radial & CRT',()=>{s.found.push(!v.br&&!(s.airway&&v.airway)?'Tidak dinilai (korban tidak bernapas).':(v.radial?'Nadi radial teraba, CRT '+String(v.crt).replace('.',',')+' detik.':'Nadi radial TIDAK teraba, CRT '+String(v.crt).replace('.',',')+' detik.'))})));
  opts.push(K.row(act('Perintah: "Genggam tangan saya"',()=>{s.found.push(!v.br&&!(s.airway&&v.airway)?'Tidak ada respons.':(v.obey?'Mampu menggenggam sesuai perintah.':(v.noObey||'Tidak mengikuti perintah, bingung, bergumam.')))}),act('Tekan perdarahan',()=>{s.press=true;s.found.push(v.bleed?(v.bleedTxt||'Perdarahan ditekan, darah mulai terkendali.'):'Tidak ada perdarahan hebat.')})));
  opts.push({row:Object.keys(TAGS).map(k=>({t:(s.tag===k?'● ':'')+TAGS[k][0],fn:()=>{setTag(v,k);K.draw()}}))});
  opts.push(K.row({t:'◂ Daftar korban',fn:()=>{G.cur=null;K.clearSel();K.draw()}},{t:'Dengarkan korban',fn:()=>victimVoice(v)},{t:'Selesai & nilai',fn:finish}));
  return{tag:'Korban '+v.id+' · '+fmt(elapsed()),title:T?'Label: '+T[0]:'Belum diberi label',flag:T?T[1]:null,body:[v.desc,...(VOICE[v.id]?['Tampak: '+VOICE[v.id].look]:[]),...(VOICE[v.id]&&VOICE[v.id].say?['>Korban: "'+VOICE[v.id].say+'"']:[]),...s.found.slice(-3).map(f=>'>'+f)],opts}}
function listView(){const n=G.vs.filter(s=>s.tag).length;const rows=[];
  for(let i=0;i<VIC.length;i+=4)rows.push({row:VIC.slice(i,i+4).map(v=>{const s=vsOf(v.id);return{t:v.id+(s.tag?' · '+TAGS[s.tag][0]:''),fn:()=>selectVictim(v)}})});
  return{tag:'Triase START · '+fmt(elapsed()),title:n+' dari '+VIC.length+' korban berlabel',
    body:[G.called?'Korban yang dapat berjalan sudah diarahkan ke titik kumpul.':'Mulai dengan menyeru korban yang dapat berjalan menuju titik kumpul.','Tunjuk korban (angka di atasnya) untuk mendekat dan memeriksa. Di headset: tuas kiri untuk berjalan, tuas kanan untuk berbelok.'],
    opts:[...(!G.called?[{t:'Seru: "Yang bisa berjalan, ke titik kumpul!"',fn:callWalkers}]:[]),...rows,
      K.row({t:'Kembali ke posisi awal',fn:home},{t:'Selesai & nilai',fn:finish}),K.menuBtn]}}
function selectVictim(v){if(!G||G.done||!v.root)return;G.cur=v.id;K.sel='v'+v.id;goVictim(v);victimVoice(v);K.draw()}
function finish(){if(!G||G.done)return;G.done=true;G.t1=performance.now();K.draw()}
function resultView(){const ok=G.vs.filter(s=>s.tag===VIC.find(v=>v.id===s.id).tag).length;const tt=elapsed();
  const wrong=VIC.filter(v=>vsOf(v.id).tag!==v.tag);const pg=G.page||0;
  if(pg>0){const v=wrong[pg-1];const s=vsOf(v.id);
    return{tag:'Pembahasan '+pg+' dari '+wrong.length,title:'Korban '+v.id+': seharusnya '+TAGS[v.tag][0],flag:TAGS[v.tag][1],
      body:['Label Anda: '+(s.tag?TAGS[s.tag][0]:'tanpa label')+'.',v.why],
      opts:[K.row({t:'◂ Sebelumnya',fn:()=>{G.page=pg-1;K.draw()}},...(pg<wrong.length?[{t:'Berikutnya ▸',fn:()=>{G.page=pg+1;K.draw()}}]:[{t:'Ringkasan',fn:()=>{G.page=0;K.draw()}}])),K.menuBtn]}}
  return{tag:'Hasil triase · waktu '+fmt(tt),title:'Tepat '+ok+' dari '+VIC.length+(ok===VIC.length?' — sempurna!':''),flag:ok===VIC.length?'#8fe3b9':ok>=VIC.length-2?'#ffd27a':'#ffab97',
    body:[...VIC.map(v=>{const s=vsOf(v.id);const good=s.tag===v.tag;return(good?'✓ ':'✗ ')+'Korban '+v.id+': '+(s.tag?TAGS[s.tag][0]:'tanpa label')+(good?'':' → '+TAGS[v.tag][0])}),
      '>Rata-rata '+Math.round(tt/VIC.length)+' detik per korban (target < 60 detik).'],
    opts:[...(wrong.length?[{t:'Pembahasan yang keliru ('+wrong.length+')',fn:()=>{G.page=1;K.draw()}}]:[]),K.row({t:'Ulangi triase',fn:()=>{newGame();home();K.go('tri')}},{t:'Panduan START',fn:()=>K.go('guide')}),K.menuBtn]}}
K.cfg.modes.brief={explode:false,enter:home,view(){return{tag:'Keperawatan bencana · Triase',title:SCN.briefTitle,
  body:[...SCN.brief,ready?ANGKA[VIC.length]+' korban siap.':'Memuat korban… '+loaded+'/'+VIC.length],
  opts:[...(ready?[{t:'Mulai triase (waktu berjalan)',fn:()=>{newGame();K.go('tri')}}]:[]),{t:'Panduan triase START',fn:()=>K.go('guide')},K.menuBtn]}}};
K.cfg.modes.guide={explode:false,view(){return{tag:'Panduan',title:'Triase START (Simple Triage and Rapid Treatment)',body:START_GUIDE,opts:[{t:'Mulai triase',fn:()=>K.go('brief')},K.menuBtn]}}};
const here=(location.pathname.split('/').pop()||'triase.html');
K.cfg.modes.scen={explode:false,view(){return{tag:'Modul D1 · Skenario',title:'Pilih skenario kecelakaan',
  body:['Semua skenario memakai alur triase START yang sama, dengan lokasi, waktu, dan korban yang berbeda.'],
  opts:[...SKENARIO.map(([f,t])=>({t:(f===here?'● ':'')+t,fn:()=>{if(f!==here)location.href=f}})),K.menuBtn]}}};
K.cfg.modes.tri={pick:true,explode:false,enter(){if(!G)newGame()},
  onPick(k){const v=VIC.find(v=>'v'+v.id===k);if(v)selectVictim(v)},
  view(){if(!G)newGame();if(G.done)return resultView();const v=G.cur&&VIC.find(v=>v.id===G.cur);return v?victimView(v):listView()}};
let drawT=0;
function update(dt,t){
  cam.getWorldPosition(head);sky.position.set(head.x,0,head.z);
  fireTick(dt,t);audioTick(dt);mixers.forEach(m=>m.update(dt));locomotion(dt);panelButtons(dt);panelGrabTick();keyboard(dt);K.placeUI(false);
  for(const v of VIC){if(!v.root||!v.ring)continue;
    if(v.chest&&!upright(v)){const s=G&&vsOf(v.id);const breathing=v.br||(s&&s.airway&&v.airway);const f=breathing?(v.rr||16)/60:0;const a=breathing?.035:0;const k=1+a*Math.sin(t*f*Math.PI*2);v.chest.scale.set(v.chest0.x*k,v.chest0.y*k,v.chest0.z*(1+a*.6*Math.sin(t*f*Math.PI*2)))}
    if(v.walking){const w=v.walking;w.k=Math.min(1,w.k+dt*.12);v.root.position.lerpVectors(w.from,w.to,w.k);v.root.position.y=Math.abs(Math.sin(w.k*60))*.03;const d=w.to.clone().sub(w.from);v.root.rotation.y=Math.atan2(d.x,d.z);
      v.box.position.x=v.shadow.position.x=v.root.position.x;v.box.position.z=v.shadow.position.z=v.root.position.z;v.ring.position.x=v.root.position.x;v.ring.position.z=v.root.position.z;if(w.k>=1)v.walking=null;placeLabels()}
    if(v.ring.material.opacity>0)v.ring.material.opacity=.6+.25*Math.sin(t*4)}
  if(G&&!G.done&&K.mode==='tri'){drawT+=dt;if(drawT>1){drawT=0;K.draw()}}
}
{const pp=document.querySelector('.vk-t p');if(pp)pp.insertAdjacentHTML('beforeend',' · <a href="triase/kendaraan/KREDIT.txt" target="_blank">Kredit aset</a>')}
home();
K.start();
}
