/* AVATAR · Kampus B — kamera udara, jalan kaki bertingkat, nama gedung, kontrol HP, dan VR. Memakai vrkit.js apa adanya. */
(function(){
const KB=window.KB,{X,Z,H,HA}=KB,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const henti=t=>{const d=document.createElement('div');d.id='ka-henti';d.setAttribute('role','alert');d.innerHTML='<div><p></p><a href="index.html">Kembali ke Menu AVATAR</a></div>';d.querySelector('p').textContent=t;document.body.appendChild(d)};
{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');if(!g){henti('Perangkat atau browser ini tidak mendukung tampilan 3D (WebGL).');return}const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
const K=VRKit.create({xrScale:1,id:'kampus-b',title:'Kampus B Poltekkes Pontianak',short:'Kampus B',subtitle:'Model 3D dari masterplan 27.10.2026',tag:'Kampus B',intro:'',accent:'#006b68',menu:[],quiz:[],world:true,env:false,pedestal:false,rotate:false,bg:0xdcebf1,update:dt=>update(dt),
 modes:{kb:{pick:true,explode:false,view:()=>panelVR(),onPick:(k,h)=>pilih(k,h)}}});
const{S,cam,rig,R}=K,XR=()=>R.xr.isPresenting,HP=matchMedia('(pointer:coarse)').matches||/OculusBrowser|Quest/.test(navigator.userAgent);
R.domElement.addEventListener('webglcontextlost',()=>henti('Tampilan 3D terhenti karena memori grafis habis. Muat ulang halaman ini.'));
S.children.forEach(o=>{if(o.isLight||o.isMesh&&o.geometry.type==='CircleGeometry')o.visible=false});if(K.logo3d)K.logo3d.visible=false;K.panel.material.depthTest=false;K.panel.renderOrder=50;

/* ---------- gedung dan keterangannya. p = letak nama, d = tujuan jalan [x, z, y, arah pandang] ---------- */
const DATA=KB.DATA=[
 {n:1,t:'Auditorium',i:'2 lantai, kapasitas 2.000 orang.',p:[X(1275),18.5,Z(1060)],d:[X(1275.5),Z(1246),0,0],k:[[1151,1400,825,1176,14.5]]},
 {n:2,t:'Rektorat',i:'3 lantai: rektorat serta administrasi keperawatan dan kebidanan.',p:[X(1128),22.5,Z(1300)],d:[X(1222),Z(1300),0,PI/2],k:[[1066,1191,1212,1390,19]]},
 {n:3,t:'Administrasi',i:'Administrasi Keperawatan dan Kebidanan di lantai 2 dan 3, laboratorium kegawatdaruratan di lantai 1.',p:[X(1107),20.5,Z(1045)],d:[X(1106),Z(1172),0,.15],k:[[1062,1150,901,1190,18]]},
 {n:4,t:'Bisnis dan Komersial',i:'Daycare dan tumbuh kembang, mini market, studio senam ibu hamil, dan baby spa.',p:[X(1444),20.5,Z(1045)],d:[X(1430),Z(1184),0,0],k:[[1401,1490,901,1190,18]]},
 {n:5,t:'Gedung Akademik',i:'4 lantai: laboratorium keperawatan dan kebidanan serta ruang kelas, di atas area parkir.',p:[X(1125),29,Z(700)],d:[X(1148),Z(815),0,.0],k:[[1080,1180,532,876,25],[1372,1471,532,876,25]]},
 {n:6,t:'Fasilitas Penunjang',i:'4 lantai: kantin, loker, perpustakaan, dan OSCE bersama.',p:[X(1275),29,Z(470)],d:[X(1275.5),Z(690),0,0],k:[[1080,1471,432,530,25]]},
 {n:7,t:'Asrama Putri',i:'7 lantai, kapasitas 420 orang.',p:[X(1409),34,Z(225)],d:[X(1386),Z(366),0,0],k:[[1338,1480,94,356,30]]},
 {n:8,t:'Asrama Putra',i:'4 lantai, kapasitas 120 orang.',p:[X(1167),22,Z(222)],d:[X(1242),Z(296),0,0],k:[[1060,1274,153,290,19]]},
 {n:9,t:'PLN dan MEP',i:'Ruang listrik dan utilitas.',p:[X(1140),7.5,Z(348)],d:[X(1212),Z(376),0,PI/2],k:[[1076,1206,332,365,5]]}];
const PADA={'Auditorium':1,'Gedung Rektorat':2,'Gedung Administrasi':3,'Bisnis dan Komersial':4,'Gedung Akademik A':5,'Gedung Akademik B':5,'Fasilitas Penunjang':6,'Asrama Putri':7,'Asrama Putra':8};

/* ---------- pemandangan ---------- */
const m0=performance.now();KB.gedung();for(const l of KB.LIFT)for(const y of l.ys)KB.bingkaiLift(l.s,l.g,l.u,y);KB.kawasan();KB.tanam();const kampus=KB.rakit(S);KB.siapkanGerak();KB.siapkanZona(S);KB.daunPintu(S);const lamaSusun=performance.now()-m0;
S.background=new THREE.Color(0xdcebf1);S.fog=new THREE.Fog(0xdcebf1,190,560);
S.add(new THREE.HemisphereLight(KB.lin(0xeaf2f9),KB.lin(0xc6bdb0),.84));
const surya=new THREE.DirectionalLight(KB.lin(0xfff4e4),.84);surya.position.set(105,150,95);surya.target.position.set(0,0,-6);surya.castShadow=true;
/* bayangan dihitung satu kali saja, karena gedung diam */
{const s=surya.shadow,c=s.camera,n=Math.min(HP?2048:4096,R.capabilities.maxTextureSize);s.mapSize.set(n,n);c.left=-125;c.right=125;c.top=112;c.bottom=-112;c.near=20;c.far=400;s.bias=-.0006;s.normalBias=HP?.12:.06}
S.add(surya,surya.target);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
const langit=new THREE.Mesh(new THREE.SphereGeometry(560,32,16),new THREE.MeshBasicMaterial({map:KB.LANGIT,side:THREE.BackSide,fog:false,depthWrite:false}));langit.renderOrder=0;S.add(langit);

/* ---------- nama gedung dan bidang pilih ---------- */
const gaib=new THREE.MeshBasicMaterial({visible:false}),KOTAK=[];
for(const d of DATA)for(const[a,b,c,e,t]of d.k){const m=new THREE.Mesh(new THREE.BoxGeometry(X(b)-X(a),t,Z(e)-Z(c)),gaib);m.position.set((X(a)+X(b))/2,t/2,(Z(c)+Z(e))/2);S.add(m);K.pick(m,'g:'+d.n);KOTAK.push(m)}
const LF=KB.pasangLift(S,K.pick);
/* bidang pijak mengikuti ketinggian kaki, untuk berpindah dengan ketukan */
const tanah=new THREE.Mesh(new THREE.PlaneGeometry(400,400),gaib);tanah.rotation.x=-PI/2;tanah.position.y=.05;S.add(tanah);K.pick(tanah,'tanah');
let nama=true;const LABEL=DATA.map(d=>{const c=document.createElement('canvas'),g=c.getContext('2d'),f='700 44px Inter,Arial,sans-serif';g.font=f;const w=Math.ceil(g.measureText(d.t).width)+110;c.width=w;c.height=72;
 g.fillStyle='rgba(8,44,44,.9)';g.beginPath();g.roundRect?g.roundRect(0,0,w,72,36):g.rect(0,0,w,72);g.fill();g.fillStyle='#c6dc1d';g.beginPath();g.arc(36,36,28,0,7);g.fill();g.font='700 34px Inter,Arial,sans-serif';g.fillStyle='#0a3232';g.textAlign='center';g.textBaseline='middle';g.fillText(d.n,36,38);g.font=f;g.fillStyle='#fff';g.textAlign='left';g.fillText(d.t,76,39);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false,depthTest:false,transparent:true}));s.position.set(...d.p);s.userData.r=w/72;s.renderOrder=20;S.add(s);return s});

/* ---------- kamera udara ---------- */
const UDARA={tenggara:{t:'Dari tenggara',y:.72,p:-.5,j:215,l:[0,6,6]},depan:{t:'Dari depan',y:0,p:-.5,j:205,l:[0,4,24]},baratdaya:{t:'Dari barat daya',y:-.72,p:-.5,j:215,l:[0,6,6]},halaman:{t:'Halaman tengah',y:0,p:-.62,j:84,l:[0,6,-28]},timurlaut:{t:'Dari timur laut',y:2.4,p:-.52,j:215,l:[0,4,-10]},baratlaut:{t:'Dari barat laut',y:-2.4,p:-.52,j:215,l:[0,4,-10]},atas:{t:'Tepat dari atas',y:0,p:-1.45,j:250,l:[0,0,-4]}};
let mode='udara',kini='tenggara',jarak=215,titik=V(0,6,6),kaki=0;const kep=V(0,0,0),arah=V(0,0,0);
function udara(k){const u=UDARA[k];LF.sembunyi();mode='udara';kini=k;jarak=u.j;titik.set(...u.l);kaki=0;KB.tutupZona();rig.rotation.set(0,u.y,0);cam.position.set(0,0,0);cam.rotation.set(u.p,0,0);pesan(null);tombol();orbit()}
/* layar tegak mendapat jarak lebih jauh supaya seluruh kampus tetap terlihat */
const faktor=()=>Math.max(1,1.05/cam.aspect);
function orbit(){const kb=jarak*faktor();S.fog.near=Math.max(190,kb*1.05);S.fog.far=S.fog.near+370;cam.rotation.x=Math.max(-1.5,Math.min(-.06,cam.rotation.x));const p=cam.rotation.x,y=rig.rotation.y;rig.position.set(titik.x+Math.sin(y)*Math.cos(p)*kb,Math.max(2,titik.y-Math.sin(p)*kb),titik.z+Math.cos(y)*Math.cos(p)*kb)}
const dekatkan=f=>{jarak=Math.max(28,Math.min(330,jarak*f))};

/* ---------- berjalan: kaki mengikuti pijakan, dinding menahan ---------- */
const diLahan=(x,z)=>{const B=KB.BATAS;let d=false;for(let i=0,j=B.length-1;i<B.length;j=i++){const[a,b]=B[i],[c,e]=B[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d&&x>B[0][0]+.4&&x<B[1][0]-.1||z>Z(1400)&&z<Z(KB.tepiJalan(x/.163+1275)+40)&&x>X(1050)&&x<X(1508)};
const pijakan=(x,z,y)=>LF.gerak&&LF.di(x,z)?kaki:KB.pijakan(x,z,y,diLahan(x,z)),tertahan=(x,z,h)=>KB.terhalang(x,z,h)||LF.tutup(x,z,h),boleh=(x,z,y=kaki)=>{const h=pijakan(x,z,y);return h!==null&&!tertahan(x,z,h)};
let naik=0;/* ketinggian rig dihaluskan supaya naik tangga tidak tersentak */
const taruhKaki=(x,z,h)=>{cam.getWorldPosition(kep);rig.position.x+=x-kep.x;rig.position.z+=z-kep.z;kaki=h;rig.updateMatrixWorld(true)};
function langkah(dx,dz){cam.getWorldPosition(kep);for(const[a,b]of[[dx,dz],[dx,0],[0,dz]]){if(!a&&!b)continue;const h=pijakan(kep.x+a,kep.z+b,kaki);if(h===null||tertahan(kep.x+a,kep.z+b,h))continue;taruhKaki(kep.x+a,kep.z+b,h);return true}return false}
function maju(f,s){cam.getWorldDirection(arah);arah.y=0;if(arah.lengthSq()<1e-6)return;arah.normalize();const n=Math.max(1,Math.ceil(Math.hypot(f,s)/.15));for(let i=0;i<n;i++)langkah((arah.x*f-arah.z*s)/n,(arah.z*f+arah.x*s)/n)}
/* titik kosong terdekat, di ruang yang sama bila r diberikan */
function kosong(x,z,y,r){for(let j=0;j<9;j+=.3)for(let i=0;i<16;i++){const a=i/16*2*PI,q=x+Math.sin(a)*j,w=z+Math.cos(a)*j;if(r&&(q<r.x0+.3||q>r.x1-.3||w<r.z0+.3||w>r.z1-.3))continue;if(boleh(q,w,y))return[q,w,pijakan(q,w,y)]}return[x,z,y]}
function berdiri(x,z,y,yaw,r){LF.sembunyi();mode='jalan';S.fog.near=190;S.fog.far=560;KB.aturZona(x,y,z,true);const q=kosong(x,z,y,r);if(XR()){rig.updateMatrixWorld(true);cam.getWorldDirection(arah);rig.rotation.y+=yaw-Math.atan2(-arah.x,-arah.z);rig.updateMatrixWorld(true)}else{cam.position.set(0,1.6,0);cam.rotation.set(0,0,0);rig.rotation.set(0,yaw,0);rig.position.set(q[0],0,q[1]);rig.updateMatrixWorld(true)}taruhKaki(q[0],q[1],q[2]);naik=q[2];rig.position.y=naik;pesan(null);tombol()}
function jalan(k){if(k==='halaman'){kini=k;berdiri(X(1275.5),Z(770),0,0);return}if(k==='gerbang'){kini=k;berdiri(X(1492),Z(1478),0,.35);return}const d=DATA[+k-1];if(!d)return;kini=String(k);berdiri(d.d[0],d.d[1],d.d[2],d.d[3])}
/* masuk ke sebuah ruang: berdiri di dekat pintunya, menghadap ke dalam */
const cariPintu=r=>{for(const[sb,g,a,b,s]of[['x',r.z0,r.x0,r.x1,1],['x',r.z1,r.x0,r.x1,-1],['z',r.x0,r.z0,r.z1,1],['z',r.x1,r.z0,r.z1,-1]]){const d=KB.lubangPada(sb,g,a,b,r.y,r.y+r.h).find(d=>d.jenis!=='lift'&&Math.abs(d.y-r.y)<1);if(d)return{d,sb,g,s}}return null};
function keRuang(i){const r=KB.RUANG[+i];if(!r)return;kini=String(PADA[r.gd]);const p=cariPintu(r);if(!p){berdiri((r.x0+r.x1)/2,(r.z0+r.z1)/2,r.y,0,r);return}const j=p.s*Math.min(1.55,Math.max(.7,(p.sb==='x'?r.z1-r.z0:r.x1-r.x0)*.45)),x=p.sb==='x'?p.d.u:p.g+j,z=p.sb==='x'?p.g+j:p.d.u,tx=(r.x0+r.x1)/2-x,tz=(r.z0+r.z1)/2-z,yaw=Math.atan2(-tx,-tz);berdiri(x,z,r.y,yaw,r)}
K.walk=d=>{if(mode==='udara')dekatkan(d>0?.92:1.087);else maju(d,0)};
const tk={},isi=e=>/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'');addEventListener('keydown',e=>{if(isi(e))return;tk[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault();if(diLift&&/^[1-9]$/.test(e.key))keLantai(+e.key-1)});addEventListener('keyup',e=>{tk[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in tk)tk[k]=0});
/* cubit dua jari pada kamera udara */
const jari=new Map();let cubit=0;const el=R.domElement,lepas=e=>{jari.delete(e.pointerId);cubit=0};el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')jari.set(e.pointerId,e)},true);el.addEventListener('pointermove',e=>{if(!jari.has(e.pointerId))return;jari.set(e.pointerId,e);if(jari.size<2)return;e.stopImmediatePropagation();const[a,b]=[...jari.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(cubit&&mode==='udara'&&d>10)dekatkan(cubit/d);cubit=d},true);for(const n of['pointerup','pointercancel'])el.addEventListener(n,lepas,true);

/* ---------- memilih gedung dan berpindah dengan ketukan ---------- */
let kabarKini=null,jeda=0;
function pilih(k,h){if(k.startsWith('lift:')){if(diLift)keLantai(+k.slice(5));return}if(k==='tanah'){if(mode!=='jalan'&&!XR())return;cam.getWorldPosition(kep);const dx=h.point.x-kep.x,dz=h.point.z-kep.z,l=Math.hypot(dx,dz);if(!l)return;const n=Math.ceil(Math.min(l,16)/.15);for(let i=0;i<n;i++)if(!langkah(dx/l*.15,dz/l*.15))break;return}
 pesan(DATA[+k.slice(2)-1])}
function pesan(d){kabarKini=d;jeda=d&&!d.lift?12:0;kabar.hidden=!d;if(d){kabar.innerHTML='<b></b><span></span>';kabar.firstChild.textContent=d.t;kabar.children[1].textContent=d.i;if(d.n){const b=document.createElement('button');b.type='button';b.textContent='Berjalan ke sini';b.onclick=()=>jalan(String(d.n));kabar.append(b)}if(d.b){const b=document.createElement('button');b.type='button';b.textContent=d.b.t;b.onclick=d.b.fn;kabar.append(b)}if(d.o){const w=document.createElement('div');w.className='lantai';w.setAttribute('role','group');w.setAttribute('aria-label','Pilih lantai');for(const o of d.o){const b=document.createElement('button');b.type='button';b.textContent=o.n;b.setAttribute('aria-label','Lantai '+o.n);b.setAttribute('aria-pressed',!!o.sini);b.onclick=o.fn;w.append(b)}kabar.append(w)}}if(XR())K.go('kb')}
/* ---------- lift: pintunya membuka saat didekati, lantai dipilih di dalam kabin ---------- */
let diLift=false,depanLift=false;const gdLift=()=>DATA[PADA[LF.l.gd]-1].t;
function menuLift(){const n=LF.l.ys.length;pesan({lift:1,t:`Lift ${gdLift()} · Lantai ${LF.i+1}`,i:'Pilih lantai tujuan, atau maju untuk keluar.',o:Array.from({length:n},(_,i)=>({n:String(i+1),sini:i===LF.i,fn:()=>keLantai(i)}))})}
/* seperti di RS Virtual: di depan pintu ditawari masuk, lalu pengunjung berdiri di kabin menghadap pintu */
function tawarkanLift(){pesan({lift:1,t:`Lift ${gdLift()}`,i:'Maju ke depan, atau tekan tombol ini.',b:{t:'Masuk lift',fn:masukLift}})}
function masukLift(){if(!depanLift||!LF.l)return;const[x,z]=LF.dunia(LF.l,0,1.35),[a,b]=LF.dunia(LF.l,0,0);taruhKaki(x,z,kaki);if(!XR()){rig.rotation.y=Math.atan2(x-a,z-b);cam.rotation.x=0;rig.updateMatrixWorld(true);taruhKaki(x,z,kaki)}}
function keLantai(i){if(!diLift||!LF.pilih(i))return;/* penumpang ditarik dari ambang pintu supaya pintu bisa menutup */cam.getWorldPosition(kep);const[u,v]=LF.lokal(LF.l,kep.x,kep.z);if(v<.62||Math.abs(u)>.75){const q=LF.dunia(LF.l,Math.max(-.7,Math.min(.7,u)),Math.max(.65,v));taruhKaki(q[0],q[1],kaki)}pesan({lift:1,t:`Menuju lantai ${i+1}`,i:'Lift '+gdLift()})}
function gerakLift(dt){let tiba=false;const h=LF.perbarui(dt,kep.x,kep.z,kaki,a=>{if(a==='tiba')tiba=true;else KB.tutupZona()});
 if(h!==null){kaki=naik=h;rig.position.y=h;tanah.position.y=h+.03;rig.updateMatrixWorld(true);cam.getWorldPosition(kep)}
 if(tiba){KB.aturZona(kep.x,kaki,kep.z,true);jz=.12}
 const di=!!LF.gerak||LF.di(kep.x,kep.z);const dp=!di&&LF.depan(kep.x,kep.z,kaki);if(di!==diLift||dp!==depanLift||tiba){diLift=di;depanLift=dp;if(di)menuLift();else if(dp)tawarkanLift();else if(kabarKini&&kabarKini.lift)pesan(null)}}
/* ruang dikelompokkan menurut gedung dan lantai; nama yang sama digabung */
const lantaiDi=g=>[...new Set(KB.RUANG.filter(r=>PADA[r.gd]===g).map(r=>r.lt))].sort((a,b)=>a-b);
const ruangDi=(g,l)=>{const ada=new Set();return KB.RUANG.map((r,i)=>({r,i})).filter(({r})=>PADA[r.gd]===g&&r.lt===l&&r.jenis!=='koridor'&&!r.o.sambung).filter(({r})=>{const k=r.gd+r.nama;if(ada.has(k))return false;ada.add(k);return true}).map(({r,i})=>({i,t:r.nama+(g===5?r.gd.slice(-2):'')}))};
let menu='',hal=0,gd=0,lt=0;const buka=(m,f)=>()=>{menu=m;hal=0;f&&f();K.go('kb')};
function panelVR(){const pasang=L=>{const o=[];for(let i=0;i<L.length;i+=2)o.push(L[i+1]?K.row(L[i],L[i+1]):L[i]);return o},tag='Kampus B · Poltekkes Pontianak';
 if(menu==='tempat')return{tag,title:'Pindah ke',body:[],opts:[K.row({t:'Gerbang masuk',fn:()=>{menu='';jalan('gerbang')}},{t:'Halaman tengah',fn:()=>{menu='';jalan('halaman')}}),...pasang(DATA.map(d=>({t:d.t,fn:()=>{menu='';jalan(String(d.n))}}))),{t:'Kembali',fn:buka('')}]};
 if(menu==='gedung')return{tag,title:'Masuk ke gedung',body:[],opts:[...pasang(DATA.filter(d=>lantaiDi(d.n).length).map(d=>({t:d.t,fn:buka('lantai',()=>{gd=d.n})}))),{t:'Kembali',fn:buka('')}]};
 if(menu==='lantai')return{tag,title:DATA[gd-1].t,body:[],opts:[...pasang(lantaiDi(gd).map(l=>({t:'Lantai '+l,fn:buka('ruang',()=>{lt=l})}))),{t:'Kembali',fn:buka('gedung')}]};
 if(menu==='ruang'){const L=ruangDi(gd,lt),n=Math.ceil(L.length/10);hal=(hal+n)%n;return{tag,title:`${DATA[gd-1].t} · Lantai ${lt}`,body:n>1?[`Halaman ${hal+1} dari ${n}`]:[],opts:[...pasang(L.slice(hal*10,hal*10+10).map(o=>({t:o.t,fn:()=>{menu='';keRuang(o.i);K.go('kb')}}))),...(n>1?[K.row({t:'Sebelumnya',fn:()=>{hal--;K.go('kb')}},{t:'Berikutnya',fn:()=>{hal++;K.go('kb')}})]:[]),{t:'Kembali',fn:buka('lantai')}]}}
 const pulang={t:'Kembali ke Menu AVATAR',fn:()=>{const s=R.xr.getSession(),p=()=>location.href='index.html';s?s.end().then(p,p):p()}};
 if(kabarKini&&kabarKini.lift)return{tag,title:kabarKini.t,body:[kabarKini.i],opts:kabarKini.o?[...pasang(kabarKini.o.map(o=>({t:'Lantai '+o.n+(o.sini?' (di sini)':''),fn:o.fn})).reverse()),pulang]:kabarKini.b?[kabarKini.b,pulang]:[]};
 return{tag,title:kabarKini?kabarKini.t:'Kampus B',body:[kabarKini?kabarKini.i:'Tuas kiri untuk berjalan, tuas kanan untuk berputar. Pintu terbuka sendiri. Tangga dan lift bisa dinaiki.'],opts:[{t:'Masuk ke ruang',fn:buka('gedung')},{t:'Pindah ke gedung lain',fn:buka('tempat')},{t:nama?'Sembunyikan nama gedung':'Tampilkan nama gedung',fn:()=>{gantiNama();K.go('kb')}},pulang]}}
K.placeUI=paksa=>{const p=K.panel;if(!p||K.panelGrabbing&&K.panelGrabbing())return;if(!XR()){p.position.set(0,-900,0);return}cam.getWorldPosition(kep);cam.getWorldDirection(arah);const y=Math.atan2(-arah.x,-arah.z),w=kep.clone().add(V(.6,-.32,-1.2).applyAxisAngle(V(0,1,0),y));paksa?p.position.copy(w):p.position.lerp(w,.06);p.lookAt(kep)};

/* ---------- tombol di layar ---------- */
const ui=document.createElement('div');ui.id='ka-ui';ui.innerHTML=`<p id="ka-info"></p><p id="ka-kabar" role="status" hidden></p><div id="ka-bawah" role="group" aria-label="Kamera dan tujuan"><select id="ka-udara" aria-label="Kamera udara"><option value="">Kamera udara</option>${Object.keys(UDARA).map(k=>`<option value="${k}">${UDARA[k].t}</option>`).join('')}</select><select id="ka-jalan" aria-label="Berjalan ke"><option value="">Berjalan ke</option><option value="gerbang">Gerbang masuk</option><option value="halaman">Halaman tengah</option>${DATA.map(d=>`<option value="${d.n}">${d.n}. ${d.t}</option>`).join('')}</select><select id="ka-ruang" aria-label="Masuk ke ruang"><option value="">Masuk ke ruang</option>${DATA.map(d=>lantaiDi(d.n).map(l=>`<optgroup label="${d.t} · Lantai ${l}">${ruangDi(d.n,l).map(o=>`<option value="${o.i}">${o.t}</option>`).join('')}</optgroup>`).join('')).join('')}</select><button type="button" id="ka-nama" aria-pressed="true">Nama<i> gedung</i></button></div><button type="button" id="ka-mulai" hidden>Mulai berjalan</button>`;
document.getElementById('vk-stage').appendChild(ui);const q=s=>ui.querySelector(s),info=q('#ka-info'),kabar=q('#ka-kabar'),sU=q('#ka-udara'),sJ=q('#ka-jalan'),sR=q('#ka-ruang'),bN=q('#ka-nama');
sU.onchange=()=>{if(sU.value)udara(sU.value);sU.blur()};sJ.onchange=()=>{if(sJ.value)jalan(sJ.value);sJ.blur()};sR.onchange=()=>{const v=sR.value;if(v)keRuang(v);sR.value='';sR.blur()};function gantiNama(){nama=!nama;bN.setAttribute('aria-pressed',nama)}bN.onclick=gantiNama;
let ringkas=false;function tombol(){sU.value=mode==='udara'?kini:'';sJ.value=mode==='jalan'&&!ringkas?kini:'';if(sJ.selectedIndex<0)sJ.value='';sU.classList.toggle('aktif',mode==='udara');sJ.classList.toggle('aktif',mode==='jalan'&&!!sJ.value);ui.classList.toggle('jalan',mode==='jalan')}
/* kontrol sentuh sama dengan RS Virtual. Tombol Pilih memilih benda di tengah layar: tombol lantai di kabin, atau gedung di luar; di depan lift, tombol itu menerima tawaran masuk */
const sinar=new THREE.Raycaster(),TENGAH=new THREE.Vector2(0,0),dibidik=()=>{cam.updateMatrixWorld(true);sinar.setFromCamera(TENGAH,cam);sinar.far=diLift?4:90;const h=sinar.intersectObjects(diLift?LF.tombol.filter(m=>m.visible):KOTAK.filter(m=>m.visible),false)[0];return h||null};
let sdt=0;const sentuh=AVATARSentuh.pasang({bidik:()=>depanLift||!!dibidik(),pilih:()=>{if(depanLift){masukLift();return}const h=dibidik();if(h)pilih(h.object.userData.key,h)},
 wadah:ui,aktif:()=>mode==='jalan'&&!XR(),jalan:(f,s,lari)=>{const v=(lari?9:3.6)*sdt;maju(f*v,s*v)},menoleh:(x,y)=>{rig.rotation.y-=x*2.1*sdt;cam.rotation.x=Math.max(-1.1,Math.min(1.1,cam.rotation.x-y*1.3*sdt))}});
AVATARSentuh.layarPenuh({wadah:ui,pesan:t=>pesan({t:'Layar penuh',i:t})});

/* di HP: tulisan daftar dipendekkan supaya utuh, dan ada tombol besar untuk mulai berjalan */
const mulai=q('#ka-mulai');mulai.onclick=()=>jalan('gerbang');const ringkasDaftar=()=>{ringkas=true;sU.options[0].textContent='Kamera';sJ.options[0].textContent='Lokasi';sR.options[0].textContent='Ruang';tombol()};

/* ketajaman menyesuaikan kemampuan perangkat di layar biasa */
let tajam=Math.min(devicePixelRatio||1,HP?1.5:2);R.setPixelRatio(tajam);const batasTajam=[.7,tajam];let hitung=0,waktu=0,diam=2;
function aturTajam(dt){if(XR()||document.hidden)return;if((diam-=dt)>0)return;hitung++;waktu+=dt;if(waktu<1.5)return;const ms=waktu/hitung*1000;hitung=waktu=0;if(ms>28&&tajam>batasTajam[0]){tajam=Math.max(batasTajam[0],tajam*.82);batasTajam[1]=tajam;R.setPixelRatio(tajam);diam=1}}

/* nama gedung: ukuran tetap di layar, yang bertumpuk disembunyikan, dan hilang saat berada di dalam ruang */
const pt=V(0,0,0);let ruangKini=null;function aturNama(){const di=mode!=='jalan'&&!XR(),pakai=[],tg=Math.tan(cam.fov*PI/360)*2;if(di)cam.updateMatrixWorld(true);
 const urut=LABEL.map(s=>({s,j:s.position.distanceTo(kep)})).sort((a,b)=>a.j-b.j);
 for(const{s,j}of urut){const h=di?tg*j*(cam.aspect<.9?.02:.028):Math.max(.5,j*.036);s.scale.set(h*s.userData.r,h,1);let ada=nama&&!ruangKini&&!diLift&&(di||j<75&&kaki<3);
  if(ada&&di){pt.copy(s.position).project(cam);const l=h*s.userData.r/(tg*j*cam.aspect),t=h/(tg*j),k=[pt.x-l,pt.x+l,pt.y-t,pt.y+t];ada=!pakai.some(q=>k[0]<q[1]&&k[1]>q[0]&&k[2]<q[3]&&k[3]>q[2]);if(ada)pakai.push(k)}
  s.visible=ada;if(s.material.depthTest===di){s.material.depthTest=!di;s.material.needsUpdate=true}}}

/* ---------- tiap frame ---------- */
let snap=0,tik=0,acc=0,n=0,jz=0;
const lantaiKini=()=>ruangKini?ruangKini.lt:kaki<1?1:kep.z<Z(400)?1+[2,3,4,5,6,7].filter(l=>kaki>HA(l)-.7).length:1+H.slice(1).filter(y=>kaki>y-.7).length;
function update(dt){aturTajam(dt);sdt=Math.min(dt,.1);
 if(XR()){const ss=R.xr.getSession();if(ss)for(const i of ss.inputSources){const g=i.gamepad;if(!g||g.axes.length<4)continue;const x=g.axes[2],y=g.axes[3];if(i.handedness==='left'&&Math.hypot(x,y)>.2)maju(-y*3*sdt,x*3*sdt);if(i.handedness==='right'){snap-=dt;if(Math.abs(x)>.7&&snap<=0){snap=.35;cam.getWorldPosition(kep);const a=kep.clone();rig.rotation.y-=Math.sign(x)*PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=a.x-kep.x;rig.position.z+=a.z-kep.z}}}}
 else{const f=(tk.w||tk.arrowup?1:0)-(tk.s||tk.arrowdown?1:0),b=(tk.a||tk.arrowleft?1:0)-(tk.d||tk.arrowright?1:0);
  if(mode==='jalan'){if(f)maju(f*(tk.shift?10:3.6)*sdt,0);if(b)rig.rotation.y+=b*1.5*dt}
  else{if(f)dekatkan(1-f*dt*.8);if(b)rig.rotation.y-=b*dt*.9;if(mode==='udara')orbit()}
  const dekat=mode==='udara'?1.5:.1,sudut=mode==='bebas'?58:mode==='udara'?45:cam.aspect<.8?82:70;if(cam.fov!==sudut||cam.near!==dekat||cam.far!==1200){cam.fov=sudut;cam.near=dekat;cam.far=1200;cam.updateProjectionMatrix()}}
 if(mode==='jalan'){naik+=(kaki-naik)*Math.min(1,dt*14);if(Math.abs(kaki-naik)>1.5)naik=kaki;rig.position.y=naik;tanah.position.y=kaki+.03}
 rig.updateMatrixWorld(true);cam.getWorldPosition(kep);langit.position.copy(kep);
 if(mode==='jalan'){gerakLift(sdt);if(!(LF.gerak&&LF.gerak.jalan)&&(jz-=dt)<=0){jz=.12;KB.aturZona(kep.x,kaki,kep.z);const r=KB.ruangDi(kep.x,kep.z,kaki);ruangKini=diLift?null:r}KB.gerakPintu(kep.x,kaki,kep.z,sdt)}else if(mode==='udara'){ruangKini=null;if(diLift||depanLift){diLift=depanLift=false;pesan(null)}}
 /* tribun auditorium tertutup rapat, jadi bagian luar kampus tidak perlu digambar dari sana */
 kampus.visible=!(LF.gerak&&LF.gerak.jalan)&&!(mode==='jalan'&&kaki>4.9&&kaki<10.6&&kep.x>X(1153)&&kep.x<X(1398)&&kep.z>Z(877)&&kep.z<Z(1173)&&(kep.z<Z(1116)||kep.x>X(1202)&&kep.x<X(1349)));
 for(const m of KOTAK)m.visible=!ruangKini&&!diLift&&kaki<1;
 aturNama();sentuh.perbarui(dt);ui.classList.toggle('sentuh',sentuh.sentuh);if(sentuh.sentuh&&!ringkas)ringkasDaftar();mulai.hidden=!sentuh.sentuh||mode==='jalan'||XR();if(jeda>0&&(jeda-=dt)<=0)pesan(null);K.placeUI(false);
 acc+=dt;n++;if((tik+=dt)>.5){const fps=Math.round(n/acc),di=mode==='jalan'&&(ruangKini||diLift||kaki>1)?`${diLift?'Lift '+gdLift()+' · ':ruangKini?ruangKini.nama+' · '+ruangKini.gd+' · ':''}Lantai ${lantaiKini()} · `:'';info.textContent=di?di+fps+' fps':sentuh.sentuh?(mode==='udara'?'Seret: putar · cubit: dekat · ':'')+fps+' fps':(mode==='udara'?'Seret untuk memutar, gulir untuk mendekat, klik gedung untuk keterangan':'W A S D untuk jalan, Shift untuk lari, seret untuk menoleh. Pintu terbuka sendiri')+` · ${fps} fps`;tik=acc=n=0}}
R.xr.addEventListener('sessionstart',()=>{cam.near=.1;cam.updateProjectionMatrix();setTimeout(()=>{const s=R.xr.getSession(),l=s&&s.renderState.baseLayer;if(l&&'fixedFoveation' in l)l.fixedFoveation=.7;if(mode==='jalan'){cam.getWorldPosition(kep);berdiri(rig.position.x,rig.position.z,LF.gerak?LF.gerak.ke:kaki,rig.rotation.y)}else jalan('gerbang');menu='';K.go('kb');K.placeUI(true)},120)});R.xr.addEventListener('sessionend',()=>setTimeout(()=>{cam.getWorldPosition(kep);berdiri(kep.x,kep.z,LF.gerak?LF.gerak.ke:kaki,rig.rotation.y)},120));
K.start();K.go('kb');rig.rotation.order='YXZ';const par=new URLSearchParams(location.search),awal=par.get('ke'),kr=par.get('ruang');if(kr!==null&&KB.RUANG[+kr])keRuang(kr);else awal&&(awal==='gerbang'||awal==='halaman'||DATA[+awal-1])?jalan(awal):udara(UDARA[awal]?awal:'tenggara');
window.__KB={K,KB,S,R,cam,rig,udara,jalan,keRuang,berdiri,boleh,maju,langkah,pilih,kosong,kampus,LF,masukLift,dibidik,get depanLift(){return depanLift},keLantai,surya,lamaSusun,DATA,PADA,cariPintu,get kaki(){return kaki},get mode(){return mode},get ruang(){return ruangKini},get diLift(){return diLift},set(p,l){mode='bebas';kaki=0;rig.position.set(...p);cam.position.set(0,0,0);rig.rotation.set(0,0,0);const d=V(l[0]-p[0],l[1]-p[1],l[2]-p[2]);rig.rotation.y=Math.atan2(-d.x,-d.z);cam.rotation.set(Math.atan2(d.y,Math.hypot(d.x,d.z)),0,0)}};
})();
