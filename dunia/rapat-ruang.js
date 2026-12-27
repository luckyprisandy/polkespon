/* AVATAR · Dunia bersama — ruang rapat virtual: lantai tersendiri di atas rooftop Rumah Sakit AVATAR (nomor 7), lewat window.__A01.
   Dicapai lewat lift atau daftar ruangan. Meja berbentuk U dengan 16 kursi, terbuka ke arah layar. Isi layarnya diatur rapat.js. */
(function(){
const A=window.__A01;if(!A)return;
const{VH,K}=A,{Alat,N}=VH.ALAT,{rig,cam,S}=K,PI=Math.PI,NO=7,c=.15,X=7.2,Z0=-4,Z1=11.6,H=5.55,KAYU=0xb67a45,TUA=0x9a5f33,NAIK=VH.UKURAN.ATAP-c+4.25,GELAP=0x23292b,TEAL=0x006b68,PUTIH=0xf3efe4;
/* layar: lebar, tinggi, tengahnya */
const LAYAR={w:8.25,h:4.64,y:c+.6+2.32,z:Z1-.13},SISI=[2.45,3.4,4.35,5.3,6.25,7.2],BELAKANG=[-1.65,-.55,.55,1.65],KURSI=[];
/* arah hadap kursi: ke layar, tetapi tetap cukup menghadap mejanya. a = 0 berarti ke +z */
for(const s of[-1,1])for(const z of SISI)KURSI.push([s*3.12,z,-s*Math.max(Math.atan2(3.12,LAYAR.z-z),.7)]);
for(const x of BELAKANG)KURSI.push([x,.88,Math.atan2(-x,LAYAR.z-.88)]);
const CARPET=()=>{const k=document.createElement('canvas');k.width=k.height=256;const g=k.getContext('2d');for(let i=0;i<4;i++){const x=i%2*128,y=(i>>1)*128;g.fillStyle=(i===1||i===2)?'#4d6668':'#526c6e';g.fillRect(x,y,128,128);for(let j=0;j<900;j++){g.fillStyle=`rgba(${j%2?'255,255,255':'0,0,0'},${.03+Math.random()*.05})`;(i===1||i===2)?g.fillRect(x+Math.random()*126,y+Math.random()*112,1.5,16):g.fillRect(x+Math.random()*112,y+Math.random()*126,16,1.5)}}const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(X,(Z1-Z0)/2);t.anisotropy=4;return t};
function kursi(B,x,z,a){const q=new Alat(B,x,z,a),w=TEAL;q.bintang(0,0,.29);q.s(0,.25,0,.026,.32,N.logam,{seg:8});q.b(0,.465,0,.52,.1,.5,w,{r:.045});q.b(0,.86,-.26,.48,.62,.08,w,{r:.038,rx:-.1});for(const s of[-1,1]){q.k(s*.29,.56,0,.03,.2,.04,GELAP);q.b(s*.29,.67,0,.06,.03,.28,GELAP,{r:.014})}}
function bangun(){const B=new VH.Zona('l7rapat',VH.ALAT.BAHAN);B.dalam=true;const T=VH.ALAT.BAHAN;
 /* dinding belakang dengan pintu lift */const kayu={k:'kayu',gain:1.25};B.kotak(-X,-1,c,H,Z0-.12,Z0,KAYU,kayu);B.kotak(1,X,c,H,Z0-.12,Z0,KAYU,kayu);B.kotak(-1,1,2.5,H,Z0-.12,Z0,KAYU,kayu);
 for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,Z0+.0,Z0+.08,GELAP);B.kotak(-1.08,1.08,2.5,2.62,Z0,Z0+.08,GELAP);
 /* dinding layar: gelap di belakang layar supaya tulisannya menonjol */B.kotak(-X,X,c,H,Z1,Z1+.15,0x3b4b4e,{gain:1.1});for(const s of[-1,1])for(let i=0;i<8;i++){const x=s*(4.6+i*.32);B.kotak(x-.09,x+.09,c,H,Z1-.05,Z1,TUA,kayu)}
 B.kotak(-LAYAR.w/2-.09,LAYAR.w/2+.09,LAYAR.y-LAYAR.h/2-.09,LAYAR.y+LAYAR.h/2+.09,Z1-.12,Z1,0x111517);
 /* sisi kiri dan kanan: jendela dari dekat lantai sampai hampir plafon */
 for(const s of[-1,1]){const k=(z0,z1,y0,y1,w,o)=>B.kotak(Math.min(s*X,s*(X+.14)),Math.max(s*X,s*(X+.14)),y0,y1,z0,z1,w,o);k(Z0,-2.6,c,H,PUTIH,{gain:1.5});k(Z1-1.2,Z1,c,H,PUTIH,{gain:1.5});k(-2.6,Z1-1.2,c,.62,KAYU,kayu);k(-2.6,Z1-1.2,4.75,H,PUTIH,{gain:1.5});for(let i=0;i<=6;i++){const z=-2.6+i*(Z1+1.4)/6;B.kotak(s*(X+.07)-.045,s*(X+.07)+.045,.62,4.75,z-.04,z+.04,GELAP)}
  const P=[[s*(X+.07),.62,Z1-1.2],[s*(X+.07),.62,-2.6],[s*(X+.07),4.75,-2.6],[s*(X+.07),4.75,Z1-1.2]];B.poli(s>0?P:P.reverse(),0xd9eeec,{k:'kaca',terang:.5});B.halang(s>0?X-.05:-X-1,s>0?X+1:-X+.05,Z0,Z1);
  /* tepi atap di luar jendela */B.kotak(Math.min(s*(X+.14),s*(X+4)),Math.max(s*(X+.14),s*(X+4)),-.4,-.25,Z0-2,Z1+2,0xc9b797,{k:'batu'});B.kotak(Math.min(s*(X+3.8),s*(X+4)),Math.max(s*(X+3.8),s*(X+4)),-.25,.45,Z0-2,Z1+2,0xc9b797,{k:'batu'})}
 B.halang(-X-1,X+1,Z1-.35,Z1+1);B.halang(-X,-1,Z0-.4,Z0+.05);B.halang(1,X,Z0-.4,Z0+.05);
 /* plafon dan lampu memanjang */B.poli([[-X,H,Z0],[X,H,Z0],[X,H,Z1],[-X,H,Z1]],0xffffff,{k:'plafon',gain:1.35});for(const x of[-5,-1.7,1.7,5])for(const z of[-2.2,1.6,5.4])B.kotak(x-.12,x+.12,H-.05,H-.01,z-1.2,z+1.2,0xffffff,{terang:1.3});
 /* meja U */const t=(x0,x1,z0,z1)=>{B.kotak(x0,x1,c+.71,c+.76,z0,z1,TUA,Object.assign({},kayu,{gain:1.5}));B.kotak(x0+.03,x1-.03,c+.69,c+.71,z0+.03,z1-.03,GELAP)};t(-2.65,-1.85,1.35,7.75);t(1.85,2.65,1.35,7.75);t(-1.85,1.85,1.35,2.1);
 for(const s of[-1,1])B.kotak(Math.min(s*1.9,s*1.96),Math.max(s*1.9,s*1.96),c+.08,c+.69,2.1,7.65,PUTIH,{gain:1.3});B.kotak(-1.9,1.9,c+.08,c+.69,2.0,2.06,PUTIH,{gain:1.3});for(const s of[-1,1])for(const z of[1.45,4.6,7.65])B.kotak(s*2.25-.3,s*2.25+.3,c,c+.69,z-.03,z+.03,GELAP);
 B.halang(-2.55,-1.95,1.45,7.65);B.halang(1.95,2.55,1.45,7.65);B.halang(-2.5,2.5,1.45,2);
 for(const[x,z,a]of KURSI){kursi(B,x,z,a);B.halang(x-.12,x+.12,z-.12,z+.12);/* buku catatan dan mikrofon meja */const meja=Math.abs(x)>2.6,q=new Alat(B,meja?Math.sign(x)*2.38:x,meja?z:1.62,meja?-Math.sign(x)*PI/2:0);q.e(-.12,.768,0,.2,.012,.28,0xffffff,{r:.003});q.l(.2,.76,.08,[[0,0],[.045,0],[.045,.015],[0,.02]],GELAP,{seg:12});q.s(.2,.86,.08,.006,.18,GELAP,{seg:6});q.s(.2,.965,.08,.013,.05,GELAP,{seg:8})}
 /* mimbar kecil, tanaman */{const q=new Alat(B,-5.5,9.9,PI*.8);q.b(0,.55,0,.6,1.08,.45,TUA,{r:.03});q.e(0,1.12,.02,.72,.04,.55,PUTIH,{r:.01,rx:.12});B.halang(-5.85,-5.15,9.55,10.25)}
 for(const[x,z]of[[5.9,10.5],[-6.3,-3.2],[6.3,-3.2]])VH.ALAT.pot(B,x,z,1.1);return B}
/* bayangan lembut di bawah meja dan kursi */
function bayangan(){const k=document.createElement('canvas'),u=48;k.width=X*2*u;k.height=(Z1-Z0)*u;const g=k.getContext('2d'),q=(x0,x1,z0,z1,b,a)=>{g.filter=`blur(${b}px)`;g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect((x0+X)*u,(z0-Z0)*u,(x1-x0)*u,(z1-z0)*u)};
 q(-2.75,-1.75,1.3,7.8,9,.42);q(1.75,2.75,1.3,7.8,9,.42);q(-1.8,1.8,1.3,2.15,9,.42);for(const[x,z]of KURSI)q(x-.27,x+.27,z-.27,z+.27,8,.4);q(-X,X,Z1-.5,Z1,14,.4);q(-X,X,Z0,Z0+.3,12,.35);for(const s of[-1,1])q(s>0?X-.3:-X,s>0?X:-X+.3,Z0,Z1,12,.3);q(-5.9,-5.1,9.5,10.3,8,.45);for(const[x,z]of[[5.9,10.5],[-6.3,-3.2],[6.3,-3.2]])q(x-.35,x+.35,z-.35,z+.35,8,.45);
 const t=new THREE.CanvasTexture(k),m=new THREE.Mesh(new THREE.PlaneGeometry(X*2,Z1-Z0),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(0,c+.004,(Z0+Z1)/2);m.renderOrder=1;return m}
/* Lantai 6 dilihat dari luar gedung dan dari Rooftop: kotak kaca di atas lobi lift atap, ditopang tiang di sisi depan. y dihitung dari tanah */
function luar(){VH.ltBangun=1;const B=new VH.Zona('l7luar',VH.ALAT.BAHAN),y=NAIK+c,a=X+.5,P=(x0,x1,y0,y1,z0,z1,w,o)=>B.kotak(x0,x1,y+y0,y+y1,z0,z1,w,o),b={k:'batu'};
 P(-a,a,-.4,0,Z0-3,Z1+.6,0xf3efe4,b);P(-a,a,H-.15,H+.3,Z0-3,Z1+.6,0xf3efe4,b);P(-a+.4,a-.4,H+.3,H+.45,Z0-2.6,Z1+.2,0x59626a);
 P(-X,X,0,H-.15,Z1-.1,Z1,KAYU,{k:'kayu'});P(-X,X,0,H-.15,Z0-2.6,Z0-2.5,0xdccdb3,b);for(const s of[-1,1]){const k=(x0,x1,y0,y1,z0,z1,w,o)=>P(Math.min(s*x0,s*x1),Math.max(s*x0,s*x1),y0,y1,z0,z1,w,o);k(X-.1,X,0,H-.15,Z0-2.6,-2.6,0xdccdb3,b);k(X-.1,X,0,.5,-2.6,Z1,KAYU,{k:'kayu'});k(X-.1,X,.5,4.6,-2.6,Z1,0x2c4a50);k(X-.1,X,4.6,H-.15,-2.6,Z1,0xf3efe4);for(let i=0;i<=8;i++){const z=-2.6+i*(Z1+2.6)/8;k(X-.02,X+.06,.5,4.6,z-.05,z+.05,0x23292b)}}
 /* nama di muka depan */const k=document.createElement('canvas');k.width=1024;k.height=256;const g=k.getContext('2d');g.fillStyle='#006b68';g.fillRect(0,0,1024,256);g.fillStyle='#fff';g.font='700 118px Inter,system-ui,sans-serif';g.textAlign='center';g.fillText('Ruang Rapat',512,166);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(8,2),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,y+2.7,Z1+.03);const G=B.bangun();G.add(m);return G}
const kain=document.createElement('canvas'),HP=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<700;kain.width=HP?1280:1920;kain.height=HP?720:1080;
function kosong(){const g=kain.getContext('2d'),w=kain.width,h=kain.height,u=h/1080,G=g.createLinearGradient(0,0,w,h);G.addColorStop(0,'#00514f');G.addColorStop(1,'#0a7f78');g.fillStyle=G;g.fillRect(0,0,w,h);g.fillStyle='#c6dc1d';g.fillRect(140*u,360*u,120*u,12*u);g.fillStyle='#fff';g.font=`700 ${128*u}px Inter,system-ui,sans-serif`;g.fillText('Ruang Rapat',136*u,520*u);g.font=`500 ${52*u}px Inter,system-ui,sans-serif`;g.fillText('Lantai 6 · Rumah Sakit AVATAR',140*u,610*u);g.fillStyle='#d5efec';g.font=`500 ${42*u}px Inter,system-ui,sans-serif`;g.fillText('Pilih Bagikan layar atau Buka berkas untuk mulai presentasi.',140*u,760*u)}
kosong();
/* tulisan kecil: pakai tingkat gambar yang lebih rinci daripada pilihan bawaan, supaya tidak buram */
const tajam=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',THREE.ShaderChunk.map_fragment.replace('texture2D( map, vUv )','texture2D( map, vUv, -.8 )'))};return m};
/* selama duduk menonton presentasi, pandangan mendekat sampai layarnya hampir memenuhi tampilan. Menoleh dari layar mengembalikannya */
let fokus=false,dekat=0;const sudut=new THREE.Vector3(),UJUNG=[[-1,-1],[1,-1],[1,1],[-1,1]];
function mendekat(dt){let mau=0,tg=0;if(fokus&&VH.lantaiKini===NO&&!K.R.xr.isPresenting){cam.updateMatrixWorld();const h=K.R.domElement.clientHeight||600,kv=Math.max(.7,1-130/h);sudut.set(0,LAYAR.y,LAYAR.z).applyMatrix4(cam.matrixWorldInverse);const s=Math.atan2(Math.hypot(sudut.x,sudut.y),-sudut.z);mau=1-THREE.MathUtils.smoothstep(s,.2,.55);
  for(const[a,b]of UJUNG){sudut.set(a*LAYAR.w/2,LAYAR.y+b*LAYAR.h/2,LAYAR.z).applyMatrix4(cam.matrixWorldInverse);const d=Math.max(.1,-sudut.z);tg=Math.max(tg,Math.abs(sudut.y)/d/kv,Math.abs(sudut.x)/d/.96/cam.aspect)}}
 dekat+=(mau-dekat)*(1-Math.exp(-dt*4));if(dekat<.01&&!mau){dekat=0;return}if(tg)mendekat.tg=tg;const asal=Math.tan(cam.fov*PI/360),t=Math.min(asal,mendekat.tg||asal);cam.fov=Math.atan(asal+(t-asal)*dekat)*360/PI;cam.updateProjectionMatrix()}
/* rumah sakit menurunkan ketajaman saat perangkat berat; selama membaca layar rapat ketajamannya ditahan penuh */
const PENUH=Math.min(devicePixelRatio||1,1.5),aturPR=K.R.setPixelRatio.bind(K.R);K.R.setPixelRatio=v=>{mau0=v;const w=tahan?Math.max(v,PENUH):v;if(w!==K.R.getPixelRatio())aturPR(w)};let mau0=K.R.getPixelRatio(),tahan=false;
function tahanTajam(v){if(v===tahan)return;tahan=v;/* tombol pindah lantai dan stik disembunyikan supaya tidak menutupi slide */document.documentElement.classList.toggle('du-fokus',v);K.R.setPixelRatio(mau0)}
let gambar=null;function siapkan(L){if(L.grup)return;const g=new THREE.Group();VH.ltBangun=1;const B=bangun();g.add(L.zona.l7rapat=B.bangun());
 const lantai=new THREE.Mesh(new THREE.PlaneGeometry(X*2,Z1-Z0),new THREE.MeshBasicMaterial({map:CARPET()}));lantai.rotation.x=-PI/2;lantai.position.set(0,c,(Z0+Z1)/2);L.zona.l7rapat.add(lantai,bayangan());
 gambar=new THREE.CanvasTexture(kain);gambar.encoding=THREE.sRGBEncoding;gambar.anisotropy=8;gambar.minFilter=THREE.LinearMipmapLinearFilter;const m=new THREE.Mesh(new THREE.PlaneGeometry(LAYAR.w,LAYAR.h),tajam(new THREE.MeshBasicMaterial({map:gambar,fog:false})));m.rotation.y=PI;m.position.set(0,LAYAR.y,LAYAR.z);L.zona.l7rapat.add(m);
 VH.HALANGAN[NO]=[...B.halangan,[-1.6,-1,-6.8,-3.9],[1,1.6,-6.8,-3.9],[-1.6,1.6,-7,-6.35]];S.add(L.grup=g);g.visible=false}
const L=VH.LANTAI_GEDUNG[NO]={no:NO,nama:'Lantai 6',alas:NAIK,papan:[],ket:[],pintu:{},bagian:{},zona:{},grup:null};
VH.TINGGI[NO]=(x,z)=>Math.abs(x)<X&&z>Z0-.2&&z<Z1?c:0;
/* lantai lain dilepas dari memori saat berpindah; ruang rapat tidak ikut dilepas karena ringan dan caranya dibangun berbeda */
const LUAR=luar();S.add(LUAR);
const muat=VH.muatLantai;VH.muatLantai=async(n,s)=>{if(n===NO){siapkan(L);return L}const g=L.grup;L.grup=null;try{return await muat(n,s)}finally{L.grup=g;if(g)g.visible=false}};
const pilih=document.querySelector('#a01-ruang');{const g=document.createElement('optgroup');g.label='Lantai 6';g.innerHTML='<option value="rapat">Ruang rapat virtual</option>';pilih.insertBefore(g,pilih.children[1])}
/* keterangan di kepala halaman */
{const p=document.querySelector('.vk-h p'),w=p&&document.createTreeWalker(p,4);for(let n;w&&(n=w.nextNode());)n.data=n.data.replace('lantai 1 sampai 5, dan rooftop','lantai 1 sampai 6, dan rooftop')}
/* tombol di samping tombol lift lantai lain */
{const t=document.createElement('button');t.type='button';t.textContent='Lantai 6, ruang rapat';t.onclick=()=>masuk();t.id='a01-rapat';const w=document.getElementById('a01-tampak');w.insertBefore(t,pilih)}
/* papan di samping pintu lift tiap lantai */
const PAPAN=(()=>{const k=document.createElement('canvas');k.width=512;k.height=256;const g=k.getContext('2d');g.fillStyle='#006b68';g.fillRect(0,0,512,256);g.fillStyle='#c6dc1d';g.fillRect(36,40,14,176);g.fillStyle='#fff';g.font='700 66px Inter,system-ui,sans-serif';g.fillText('Ruang Rapat',76,112);g.font='500 46px Inter,system-ui,sans-serif';g.fillText('Lantai 6, naik lift',76,186);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(1,.5),new THREE.MeshBasicMaterial({map:t}));m.position.set(-1.85,1.72,-3.78);S.add(m);return m})();
async function masuk(){const s=A.status();if(s.sibuk)return false;if(s.lt!==NO)await A.pindah(NO,()=>A.tempatkan('lobi'));return VH.lantaiKini===NO}
document.getElementById('a01-ui').addEventListener('change',e=>{if(e.target.value!=='rapat')return;e.stopImmediatePropagation();masuk();e.target.blur()},true);
/* rumah sakit tidak mengenal titik bernama 'lt7': sesudah naik lift, namanya disamakan dengan lobi supaya pengunjung bisa berjalan */
const asli=K.cfg.update,p=new THREE.Vector3(),r=new THREE.Euler(),q=new THREE.Euler();K.cfg.update=(dt,t)=>{asli(dt,t);mendekat(dt);tahanTajam(dekat>.5);/* terlihat dari halaman, kamera luar, dan Rooftop */const n=VH.lantaiKini;cam.getWorldPosition(p);LUAR.position.y=VH.zona.kawasan.position.y;PAPAN.visible=n!==NO&&Math.abs(p.x)<17&&p.z>-4&&(n!==1||VH.tinggi(p.x,p.z)>0);LUAR.visible=n===6||n===1&&VH.tinggi(p.x,p.z)===0;if(n!==NO){const w=document.getElementById('a01-rapat');if(w.getAttribute('aria-pressed')!=='false')w.setAttribute('aria-pressed',false);return}const s=A.status();if(s.kini==='lt'+NO&&!s.sibuk){p.copy(rig.position);r.copy(rig.rotation);q.copy(cam.rotation);A.tempatkan('lobi');rig.position.copy(p);rig.rotation.copy(r);if(!K.R.xr.isPresenting)cam.rotation.copy(q)}
 const w=document.getElementById('a01-rapat');if(w.getAttribute('aria-pressed')!=='true'){w.setAttribute('aria-pressed',true);for(const t of document.querySelectorAll('#a01-tampak button[data-k]'))t.setAttribute('aria-pressed',false)}
 if(pilih.value!=='rapat'){pilih.value='rapat';pilih.classList.add('aktif')}};
window.DuniaRapat={NO,LAYAR,KURSI,masuk,kain,kosong,LUAR,set fokus(v){fokus=v},get dekat(){return dekat},segar(){if(gambar)gambar.needsUpdate=true},di:()=>VH.lantaiKini===NO,
 /* arah pandang dan tengadah dari (x, y, z) ke tengah layar */
 pandang:(x,y,z)=>[Math.atan2(x,z-LAYAR.z),Math.atan2(LAYAR.y-y,Math.hypot(x,z-LAYAR.z))]};
})();
