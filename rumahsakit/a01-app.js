/* AVATAR Virtual Hospital · A01 — enam kamera, jalan kaki, pintu, dan angka performa. Memakai vrkit.js apa adanya. */
(function(){
const VH=window.VH,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const TAMPAK={perspektif:{t:'Perspektif',p:[30,4,88],l:[2,10,6],f:46},depan:{t:'Depan',p:[0,16,150],l:[0,9,0],f:27},kanan:{t:'Kanan',p:[150,26,3],l:[0,8,3],f:27},kiri:{t:'Kiri',p:[-150,26,3],l:[0,8,3],f:27},belakang:{t:'Belakang',p:[0,30,-150],l:[0,8,0],f:27},atas:{t:'Atas',p:[0,190,30],l:[0,0,9],f:38},jalan:{t:'Halaman depan'},lobi:{t:'Lobi lantai 1'},lt2:{t:'Lift lantai 2'},igd:{t:'IGD'},poli:{t:'Poliklinik'},lab:{t:'Lab dan radiologi'},farmasi:{t:'Farmasi dan hemodialisis'},bersalin:{t:'Kamar bersalin'},nicu:{t:'NICU'},icu:{t:'ICU'},hcu:{t:'HCU'},picu:{t:'PICU'},operasi:{t:'Kamar operasi'},pulih:{t:'Ruang pulih'},lt3:{t:'Lift lantai 3'},nifas:{t:'Nifas dan rawat gabung'},perina:{t:'Perinatologi'},konseling:{t:'Konseling'},anak:{t:'Rawat inap anak'},bermain:{t:'Ruang bermain'},tindakan:{t:'Ruang tindakan anak'},lt4:{t:'Lift lantai 4'},interna:{t:'Rawat inap interna'},geriatri:{t:'Geriatri'},rawatbedah:{t:'Rawat inap bedah'},isolasi:{t:'Isolasi'},rehab:{t:'Rehabilitasi'},lt5:{t:'Lift lantai 5'},skill:{t:'Skill lab'},osce:{t:'Stasiun OSCE'},pantau:{t:'Ruang pantau penguji'},kelas:{t:'Virtual classroom'},debrief:{t:'Debriefing'},ipe:{t:'IPE Center'},galeri:{t:'Galeri anatomi'},lt0:{t:'Lift basement'},gizi:{t:'Dapur gizi'},ahligizi:{t:'Ahli gizi'},ipal:{t:'IPAL'},limbah:{t:'Limbah medis'},cssd:{t:'CSSD'},steril:{t:'Gudang steril'},laundry:{t:'Laundry'},logistik:{t:'Logistik'},ipsrs:{t:'IPSRS'},listrik:{t:'Panel listrik'}};
/* titik mulai menjelajah, ruangan yang bisa dituju langsung, dan lantai tiap tujuan (selain lantai 1) */
const MULAI=['jalan','lobi','lt2','lt3','lt4','lt5','lt0'],RUANG=['igd','poli','lab','farmasi','bersalin','nicu','icu','hcu','picu','operasi','pulih','nifas','perina','konseling','anak','bermain','tindakan','interna','geriatri','rawatbedah','isolasi','rehab','gizi','ahligizi','ipal','limbah','cssd','steril','laundry','logistik','ipsrs','listrik','skill','osce','pantau','kelas','debrief','ipe','galeri'],LANTAI_TUJUAN={lt4:4,interna:4,geriatri:4,rawatbedah:4,isolasi:4,rehab:4,lt3:3,nifas:3,perina:3,konseling:3,anak:3,bermain:3,tindakan:3,lt5:5,skill:5,osce:5,pantau:5,kelas:5,debrief:5,ipe:5,galeri:5,lt2:2,bersalin:2,nicu:2,icu:2,hcu:2,picu:2,operasi:2,pulih:2,lt0:0,gizi:0,ahligizi:0,ipal:0,limbah:0,cssd:0,steril:0,laundry:0,logistik:0,ipsrs:0,listrik:0};
/* perangkat tanpa WebGL: beri keterangan, bukan layar kosong */
const henti=(t,ulang)=>{const d=document.createElement('div');d.id='a01-henti';d.setAttribute('role','alert');d.innerHTML='<div><p></p>'+(ulang?'<button onclick="location.reload()">Muat ulang</button> ':'')+'<a href="index.html">Kembali ke Menu AVATAR</a></div>';d.querySelector('p').textContent=t;document.body.appendChild(d)};
{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');if(!g){henti('Perangkat atau browser ini tidak mendukung tampilan 3D (WebGL).');return}const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
const K=VRKit.create({xrScale:1,id:'a01-hospital',title:'AVATAR Virtual Hospital',short:'AVATAR Virtual Hospital',subtitle:'Basement dan lantai 1 sampai 5 · dalam pengembangan',tag:'A01',intro:'Eksterior rumah sakit.',accent:'#006b68',menu:[],quiz:[],world:true,env:false,pedestal:false,rotate:false,bg:0xbfe0f2,update:dt=>update(dt),
 modes:{a01:{pick:true,explode:false,view:()=>view(),onPick:(k,h)=>onPick(k,h)}}});
const {S,cam,rig,R}=K,XR=()=>R.xr.isPresenting;
R.domElement.addEventListener('webglcontextlost',()=>henti('Tampilan 3D terhenti karena memori grafis habis.',true));
cam.near=.08;cam.far=600;S.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='CircleGeometry')o.visible=false});if(K.logo3d)K.logo3d.visible=false;K.panel.material.depthTest=false;K.panel.renderOrder=50;
VH.bangun(S);VH.pasangCahaya().then(()=>{for(const k of['sayap-barat','sayap-timur'])VH.urutTinggi(VH.zona[k],6);antre.push(...Object.values(VH.zona))});
/* pemanasan: ruangan yang belum terlihat dikirim ke kartu grafis lebih dulu, satu per frame, supaya langkah tidak tersendat saat ruangan itu pertama kali muncul */
const antre=[];
function panaskan(daftar){const ingat=[],set=(o,v)=>{ingat.push([o,'visible',o.visible]);o.visible=v},ukuran=R.getViewport(new THREE.Vector4());for(const o of S.children)set(o,false);
 for(const z of daftar){for(let o=z;o&&o!==S;o=o.parent)set(o,true);z.traverse(m=>{if(m.isMesh){set(m,true);ingat.push([m,'frustumCulled',m.frustumCulled]);m.frustumCulled=false}})}
 R.setViewport(0,0,1,1);try{R.render(S,cam)}finally{R.setViewport(ukuran);for(const[o,k,v]of ingat.reverse())o[k]=v}}
/* ketajaman menyesuaikan kemampuan perangkat di layar biasa: diturunkan bila gambar tersendat, dinaikkan lagi bila longgar. Mode VR tidak disentuh */
const TAJAM={maks:Math.min(devicePixelRatio||1,1.5),min:.6,kini:0,jumlah:0,waktu:0,lega:0,sebelum:0,uji:0,batas:9,diam:1.5};TAJAM.kini=TAJAM.maks;R.setPixelRatio(TAJAM.maks);
function aturTajam(){const w=performance.now(),d=w-(TAJAM.w||w);TAJAM.w=w;if(XR()||document.hidden||sibuk||antre.length||d>500){TAJAM.jumlah=TAJAM.waktu=0;return}
 if(TAJAM.diam>0){TAJAM.diam-=d/1000;return}
 TAJAM.jumlah++;TAJAM.waktu+=d;if(TAJAM.waktu<1000)return;const ms=TAJAM.waktu/TAJAM.jumlah;TAJAM.jumlah=TAJAM.waktu=0;
 const ganti=v=>{TAJAM.kini=v;R.setPixelRatio(v);TAJAM.diam=.4};
 /* penurunan yang tidak menolong berarti hambatannya bukan jumlah piksel: kembalikan dan berhenti mencoba */
 if(TAJAM.uji){const u=TAJAM.uji;TAJAM.uji=0;if(ms>TAJAM.sebelum*.94){ganti(u);TAJAM.mati=1;return}}
 if(ms>24&&!TAJAM.mati&&TAJAM.kini>TAJAM.min){TAJAM.sebelum=ms;TAJAM.uji=TAJAM.kini;TAJAM.batas=Math.min(TAJAM.batas,TAJAM.kini-.01);TAJAM.lega=0;ganti(Math.max(TAJAM.min,TAJAM.kini*.8))}
 else if(ms<17.5&&TAJAM.kini*1.25<=Math.min(TAJAM.maks+.01,TAJAM.batas)){if(++TAJAM.lega>5){TAJAM.lega=0;ganti(Math.min(TAJAM.maks,TAJAM.kini*1.25))}}else TAJAM.lega=0}
/* langit dan kabut jarak jauh */
S.fog=new THREE.Fog(VH.lin(0xd8eaf2),150,410);
VH.LANGIT.repeat.set(2,1);const langit=new THREE.Mesh(new THREE.SphereGeometry(440,32,12,0,PI*2,0,PI/2+.02),new THREE.MeshBasicMaterial({map:VH.LANGIT,side:THREE.BackSide,fog:false,depthWrite:false}));langit.renderOrder=4.5;S.add(langit);
/* bidang ketuk untuk berpindah */
const lantai=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshBasicMaterial({visible:false}));lantai.rotation.x=-PI/2;lantai.position.y=.05;S.add(lantai);K.pick(lantai,'tanah');
/* pintu ke bagian yang belum dibangun: bisa dipilih, hanya memberi keterangan */
const NAMA={servis:'Akses servis dan basement',courtyard:'Pintu courtyard'};let pesan='',jeda=0,modul=null;
/* bidang pilih: papan modul, keterangan alat, dan pintu. Hanya aktif di lantai dan ruangan tempat pengunjung berdiri, supaya tidak terpilih dari balik dinding */
const didalam=(q,x,z)=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3],BIDANG=[];
const bidang=(p,u,kunci,syarat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...u),lantai.material);m.position.set(...p);S.add(m);K.pick(m,'b:'+BIDANG.length);BIDANG.push({m,kunci,syarat})};
for(const k in NAMA){const a=VH.ANCHOR[k].p;bidang([a[0],2.1,a[2]],[5.4,4.2,.6],{pintu:NAMA[k]},()=>lt===1&&VH.tinggi(kep.x,kep.z)===0)}
for(const o of VH.PAPAN_MODUL)bidang(o.p,o.u,{modul:o},()=>lt===1);
for(const o of VH.KETERANGAN){const q=o.q||Object.values(VH.ALAT_BAGIAN).find(q=>didalam(q,o.p[0],o.p[2]));bidang(o.p,o.u,{alat:o},()=>lt===1&&didalam(q,kep.x,kep.z))}
bidang([0,1.6,-3.8],[2.3,2.9,.3],{lift:1},()=>!diKabin()&&didalam([-16,16,-4,6],kep.x,kep.z));
for(const o of VH.TOMBOL_LIFT)bidang(o.p,o.u,{tombol:o.n},()=>diKabin());
/* benda pilih milik lantai yang baru dimuat */
const terdaftar={};function daftarkan(n){if(n===1||terdaftar[n])return;terdaftar[n]=1;const L=VH.LANTAI_GEDUNG[n];for(const o of L.papan)bidang(o.p,o.u,{modul:o},()=>lt===n);for(const o of L.ket)bidang(o.p,o.u,{alat:o},()=>lt===n&&didalam(o.q,kep.x,kep.z));for(const k in L.pintu){const o=L.pintu[k];bidang(o.p,o.u,{pintu:o.nama},()=>lt===n)}}
const pintu=VH.PINTU.map(p=>({...p,buka:0,daun:VH.buatPintu(p)}));for(const p of pintu)p.daun.forEach(g=>S.add(g));const [pLab,pFar]=pintu;
const keluarKe=f=>{const s=XR()&&R.xr.getSession(),ke=()=>location.href=f;s?s.end().then(ke,ke):ke()};
/* titik mulai di dalam gedung: x, z, arah */
const DALAM={lobi:[0,-1,PI],lt2:[0,-1,PI],lt0:[0,-1,PI],lt3:[0,-1,PI],nifas:[25.3,3.3,-PI*.85],perina:[25.3,-1.5,-PI*.2],konseling:[20.1,-1.4,0],anak:[-27.4,-1.6,PI*.22],bermain:[-19.6,-1.6,PI*.1],tindakan:[-32.9,3.3,PI*.85],lt4:[0,-1,PI],interna:[19.5,-1.5,-PI*.2],geriatri:[25.7,3.4,-PI*.8],rawatbedah:[-29.5,-1.5,PI*.15],isolasi:[-19.9,-1.5,PI*.4],rehab:[-29.7,3.3,PI*.85],lt5:[0,-1,PI],skill:[20.1,-1.4,-PI*.2],osce:[-20.4,1,PI/2],pantau:[-20.6,-9.4,PI*.42],kelas:[27.3,3.3,-PI*.72],debrief:[33.6,3.2,-PI*.88],ipe:[-29,3.2,PI],galeri:[-34.2,3.1,PI],gizi:[20.2,-1.6,-PI*.25],ahligizi:[25.9,3.4,-PI*.8],ipal:[-20,-2.4,PI*.3],limbah:[-29.6,3.4,PI*.8],cssd:[40.4,-1.5,-PI*.2],steril:[54,-1.5,-PI*.2],laundry:[46.4,3.4,-PI*.8],logistik:[-44.2,-1.5,PI*.2],ipsrs:[-41.4,3.4,PI*.8],listrik:[-50.4,3.4,PI*.8],bersalin:[25.3,1.6,PI],nicu:[24.4,-3.6,-PI/2],icu:[-23.4,-1.6,PI/4],hcu:[-29.7,3.4,PI*.8],picu:[-26.7,3.4,-PI*.8],operasi:[-33.3,-21.5,.1],pulih:[-22,-15.2,PI/2],igd:[-18.6,21.5,PI/2],poli:[18.8,1,-PI/2],lab:[-23,-6.4,0],farmasi:[27.7,-6.4,0]};
let kini='perspektif',fov=46,panel=false;const kep=V(0,0,0),arah=V(0,0,0);
const boleh=(x,z)=>Math.abs(x)<73&&Math.abs(z)<73&&(lt===1||VH.tinggi(x,z)>0)&&!liftMenutup(x,z)&&!VH.halangan.some(o=>x>o[0]-.35&&x<o[1]+.35&&z>o[2]-.35&&z<o[3]+.35);
function hadap(p,l){const d=V(l[0]-p[0],l[1]-p[1],l[2]-p[2]);rig.rotation.y=Math.atan2(-d.x,-d.z);cam.rotation.set(Math.atan2(d.y,Math.hypot(d.x,d.z)),0,0)}
function tempatkan(k){kini=k;const t=TAMPAK[k];if(k==='jalan'||DALAM[k]||XR()){fov=70;const d=DALAM[k]||[0,62,0];rig.position.set(d[0],VH.tinggi(d[0],d[1]),d[1]);cam.position.set(0,1.6,0);rig.rotation.y=d[2];if(!XR())cam.rotation.set(DALAM[k]?0:.1,0,0)}else{const j=Math.max(1,1.5/cam.aspect),q=Math.min(1.35,j);fov=Math.atan(Math.tan(t.f*PI/360)*q)*360/PI;const m=Math.pow(j/q,.96),p=t.p.map((v,i)=>i===1&&k!=='atas'?v:t.l[i]+(v-t.l[i])*m);cam.position.set(0,0,0);rig.position.set(...p);hadap(p,t.l)}tombol()}
/* pindah ke titik mulai, ruangan, atau kamera; lantai lain dimuat dulu di balik layar gelap */
function tampak(k){if(sibuk)return Promise.resolve();const n=lantaiDari(k);bersihkan();if(n===lt){tempatkan(k);return Promise.resolve()}return pindah(n,()=>tempatkan(k))}
const jalanKah=()=>kini==='jalan'||!!DALAM[kini];
/* ketinggian lantai mengikuti posisi: halaman 0, lobi 0,15 */
const pijak=()=>{cam.getWorldPosition(kep);rig.position.y=VH.tinggi(kep.x,kep.z)};
const klik=(x,z)=>{if(sibuk)return;cam.getWorldPosition(kep);if(boleh(x,z)){rig.position.x+=x-kep.x;rig.position.z+=z-kep.z;pijak()}};
function onPick(k,h){if(!jalanKah()&&!XR()||sibuk)return;if(k==='tanah'){klik(h.point.x,h.point.z);return}
 const o=BIDANG[+k.slice(2)].kunci;if(o.lift){tawarkanLift();return}if(o.tombol!==undefined){tekanLantai(o.tombol);return}
 modul=o.modul||null;pesan=modul?'Modul dipilih: '+modul.t+'.':o.alat?o.alat.t:o.pintu+' belum tersedia. Dibangun pada tahap berikutnya.';jeda=o.pintu?5:12;segarkan()}
function langkah(dx,dz){if(sibuk)return;cam.getWorldPosition(kep);const x=kep.x,z=kep.z;if(boleh(x+dx,z+dz)){rig.position.x+=dx;rig.position.z+=dz}else if(boleh(x+dx,z))rig.position.x+=dx;else if(boleh(x,z+dz))rig.position.z+=dz;rig.updateMatrixWorld(true);pijak()}
const maju=(f,s)=>{cam.getWorldDirection(arah);arah.y=0;arah.normalize();langkah(arah.x*f-arah.z*s,arah.z*f+arah.x*s)};
K.walk=d=>{if(jalanKah())for(let i=0;i<4;i++)maju(d*.25,0)};
const tk={};const isi=e=>/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'');addEventListener('keydown',e=>{if(isi(e))return;tk[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});addEventListener('keyup',e=>{tk[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in tk)tk[k]=0});
/* pengukur kelancaran: mencatat jarak antar-frame selama 20 detik, lalu menggambar panel satu kali saja */
let ukur=null,hasil='';const mulaiUkur=()=>{hasil='Mengukur 20 detik. Berjalanlah dan lihat sekeliling.';ukur=[];K.go('a01')};
function catat(){const w=performance.now();if(!ukur)return;if(ukur.t)ukur.push(w-ukur.t);ukur.t=w;ukur.m=ukur.m||w;if(w-ukur.m<20000)return;const s=ukur.slice(5).sort((a,b)=>a-b),r=s.reduce((a,b)=>a+b,0)/s.length,p=s[Math.floor(s.length*.95)];ukur=null;const f=v=>v.toFixed(1).replace('.',',');hasil=`Rata-rata ${Math.round(1000/r)} fps. 95% frame selesai dalam ${f(p)} ms, terlama ${f(s[s.length-1])} ms.`;VH.hasilUkur=hasil;K.go('a01')}
/* ---- lift dan perpindahan lantai ---- */
let lt=1,sibuk=false,tawaran=null,menu='',liftBuka=0,liftMau=false,tibaJeda=0,gelap=0,gelapMau=0,gelapSelesai=null;
const G=VH.buatLift();G.daun.concat(G.angka,G.tutup).forEach(g=>S.add(g));const penunjuk=()=>G.angka.forEach(g=>g.visible=g.userData.n===lt);penunjuk();
function diKabin(){return VH.diLift(kep.x,kep.z)&&kep.z<-4.1}
/* pintu lift yang belum terbuka menahan langkah di ambangnya */
function liftMenutup(x,z){return liftBuka<.85&&Math.abs(x)<1.6&&z>-4.6&&z<-3.1}
/* tirai gelap di depan mata: layar meredup tanpa gerakan */
const tirai=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8),new THREE.MeshBasicMaterial({color:0,side:THREE.BackSide,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));tirai.renderOrder=60;tirai.frustumCulled=false;tirai.visible=false;S.add(tirai);
const redup=v=>new Promise(ok=>{gelapMau=v;gelapSelesai=ok}),tunggu=ms=>new Promise(ok=>setTimeout(ok,ms));
function setLantai(n){lt=VH.lantaiKini=n;VH.halangan=VH.HALANGAN[n];daftarkan(n);VH.potongHub(n);const y=-(n-1)*VH.UKURAN.FH;for(const k of['kawasan','hub','sayap-barat','sayap-timur'])VH.zona[k].position.y=y;for(const k in VH.LANTAI_GEDUNG){const g=VH.LANTAI_GEDUNG[k].grup;if(g)g.visible=+k===n}penunjuk();pilihZona()}
async function pindah(n,tempat){sibuk=true;await redup(1);let gagal='';try{await VH.muatLantai(n,S);setLantai(n);const L=VH.LANTAI_GEDUNG[n];if(!XR()&&L.grup)panaskan(Object.values(L.zona))}catch(e){gagal=VH.LANTAI_GEDUNG[n].nama+' belum bisa dimuat. Periksa koneksi internet, lalu coba lagi.'}if(!gagal&&tempat)tempat();rig.updateMatrixWorld(true);cam.getWorldPosition(kep);await redup(0);sibuk=false;if(gagal){pesan=gagal;jeda=8}segarkan()}
function tawarkanLift(){pesan='';modul=null;tawaran={batas:Math.max(2.6,Math.hypot(kep.x,kep.z+3.7)+.8),t:'Anda di depan lift.',o:[{t:'Masuk lift',fn:masukLift}]};segarkan()}
async function masukLift(){if(sibuk)return;sibuk=true;bersihkan();liftMau=true;await tunggu(900);await redup(1);kini=lt===1?'lobi':'lt'+lt;rig.rotation.y=PI;cam.position.set(0,XR()?cam.position.y:1.6,0);if(!XR())cam.rotation.set(0,0,0);rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x-=kep.x;rig.position.z+=-5.5-kep.z;pijak();await redup(0);sibuk=false;menuLift()}
function menuLift(){tawaran={kabin:1,t:'Pilih lantai.',o:Object.keys(VH.LANTAI_GEDUNG).reverse().map(n=>({t:VH.LANTAI_GEDUNG[n].nama+(+n===lt?' (di sini)':''),fn:()=>tekanLantai(+n)}))};segarkan()}
async function tekanLantai(n){if(sibuk)return;const L=VH.LANTAI_GEDUNG[n];if(!L){pesan='Lantai '+n+' belum tersedia. Dibangun pada tahap berikutnya.';jeda=5;segarkan();return}bersihkan();if(n===lt){liftMau=true;pesan='Anda sudah di '+L.nama.toLowerCase()+'. Silakan maju keluar lift.';jeda=6;segarkan();return}
 /* pintu menutup, layar meredup selagi lantai dimuat, lalu pintu membuka di lantai tujuan */
 sibuk=true;liftMau=false;await tunggu(850);await pindah(n);kini=n===1?'lobi':'lt'+n;tombol();liftMau=true;tibaJeda=8;pesan='Anda tiba di '+VH.LANTAI_GEDUNG[lt].nama.toLowerCase()+'. Silakan maju keluar lift.';jeda=6;segarkan()}
function gerakLift(dt){const kabin=diKabin(),d=Math.hypot(kep.x,kep.z+3.7);if(!sibuk&&!kabin&&d>2.4)liftMau=false;liftBuka=Math.max(0,Math.min(1,liftBuka+(liftMau?dt:-dt)/.75));const e=liftBuka*liftBuka*(3-2*liftBuka);for(const g of G.daun)g.position.x=g.userData.s*.99*e;
 if(tibaJeda>0)tibaJeda-=dt;if(!sibuk&&(jalanKah()||XR())){const dekat=d<2.1&&Math.abs(kep.z)<4.2;if(kabin&&!tawaran&&tibaJeda<=0&&!jeda)menuLift();else if(!kabin&&dekat&&!tawaran&&liftBuka===0)tawarkanLift();else if(tawaran&&(tawaran.kabin?!kabin:d>tawaran.batas)){tawaran=null;segarkan()}}
 if(gelap!==gelapMau){gelap=gelapMau>gelap?Math.min(gelapMau,gelap+dt/.35):Math.max(gelapMau,gelap-dt/.45);tirai.material.opacity=gelap}if(gelap===gelapMau&&gelapSelesai){const f=gelapSelesai;gelapSelesai=null;f()}tirai.visible=gelap>0;if(tirai.visible)tirai.position.copy(kep)}

/* pesan, papan modul, dan tawaran lift tampil di kotak kabar (layar) serta di panel (VR) */
function bersihkan(){pesan='';modul=null;tawaran=null;jeda=0;menu='';segarkan()}
function segarkan(){const isi=modul?modul.t:pesan||(tawaran?tawaran.t:'');kabar.textContent=isi;if(modul){const a=document.createElement('a');a.href=modul.f;a.textContent='Buka modul';kabar.appendChild(a)}else if(!pesan&&tawaran)for(const o of tawaran.o){const b=document.createElement('button');b.type='button';b.textContent=o.t;b.onclick=o.fn;kabar.appendChild(b)}kabar.hidden=!isi;if(XR())K.go('a01')}
const buka=m=>()=>{menu=m;K.go('a01')};
const lantaiDari=k=>k in LANTAI_TUJUAN?LANTAI_TUJUAN[k]:1,LANTAI_RUANG=()=>[...new Set(RUANG.map(lantaiDari))].sort((a,b)=>a-b);
function view(){const tag=VH.LANTAI_GEDUNG[lt].nama+' · dalam pengembangan',kembali={t:'Kembali',fn:buka('')},ke=k=>({t:TAMPAK[k].t,fn:()=>tampak(k)});
 if(tawaran&&!modul&&!pesan)return{tag,title:tawaran.kabin?'Pilih lantai':'Lift',body:[tawaran.t],opts:tawaran.o};
 if(menu==='mulai')return{tag,title:'Pilih titik mulai',body:['Di lobi dan di depan lift, Anda membelakangi lift. Tinggal maju ke depan.'],opts:[...MULAI.map(ke),kembali]};
 /* ruangan dikelompokkan per lantai, dua tombol sebaris, supaya panel di headset tetap pendek */
 if(menu==='ruang')return{tag,title:'Pilih ruangan',body:['Pilih lantainya dulu.'],opts:[...LANTAI_RUANG().map(n=>({t:VH.LANTAI_GEDUNG[n].nama,fn:buka('ruang-'+n)})),kembali]};
 if(menu.startsWith('ruang-')){const n=+menu.slice(6),L=RUANG.filter(k=>lantaiDari(k)===n).map(ke),o=[];for(let i=0;i<L.length;i+=2)o.push(L[i+1]?K.row(L[i],L[i+1]):L[i]);return{tag,title:'Ruangan di '+VH.LANTAI_GEDUNG[n].nama.toLowerCase(),body:[],opts:[...o,{t:'Pilih lantai lain',fn:buka('ruang')}]}}
 return{tag,title:'AVATAR Virtual Hospital',body:[pesan||'Rumah sakit pendidikan virtual, 5 lantai. Yang sudah dibuka: '+LANTAI_RUANG().map(n=>VH.LANTAI_GEDUNG[n].nama.toLowerCase()).join(', ')+'.','Arahkan ke lantai lalu tekan pelatuk untuk berpindah.',...(hasil?[hasil]:[])],opts:[...(modul?[{t:'Buka: '+modul.t,fn:()=>keluarKe(modul.f)}]:[]),{t:'Pilih titik mulai',fn:buka('mulai')},{t:'Pilih ruangan',fn:buka('ruang')},{t:'Ukur kelancaran (20 detik)',fn:mulaiUkur},{t:'Kembali ke Menu AVATAR',fn:()=>keluarKe('index.html')}]}}
K.placeUI=paksa=>{const p=K.panel;if(!p||K.panelGrabbing()||!XR())return;cam.getWorldPosition(kep);cam.getWorldDirection(arah);const y=Math.atan2(-arah.x,-arah.z);const w=kep.clone().add(V(.6,-.32,-1.2).applyAxisAngle(V(0,1,0),y));paksa?p.position.copy(w):p.position.lerp(w,.06);p.lookAt(kep)};
/* tombol tampak */
const ui=document.createElement('div');ui.id='a01-ui';const opsi=(id,label,isi)=>`<select id="${id}" aria-label="${label}"><option value="">${label}</option>${isi.map(k=>`<option value="${k}">${TAMPAK[k].t}</option>`).join('')}</select>`;
ui.innerHTML='<div id="a01-tampak" role="group" aria-label="Titik mulai dan ruangan">'+MULAI.map(k=>`<button data-k="${k}">${TAMPAK[k].t}</button>`).join('')+`<select id="a01-ruang" aria-label="Ke ruangan"><option value="">Ke ruangan</option>${LANTAI_RUANG().map(n=>`<optgroup label="${VH.LANTAI_GEDUNG[n].nama}">${RUANG.filter(k=>lantaiDari(k)===n).map(k=>`<option value="${k}">${TAMPAK[k].t}</option>`).join('')}</optgroup>`).join('')}</select>`+opsi('a01-kamera','Kamera luar',Object.keys(TAMPAK).filter(k=>TAMPAK[k].p))+'</div><p id="a01-info"></p><p id="a01-kabar" role="status" hidden></p>';document.getElementById('vk-stage').appendChild(ui);
ui.querySelectorAll('#a01-tampak button').forEach(b=>b.onclick=()=>tampak(b.dataset.k));ui.querySelectorAll('select').forEach(e=>e.onchange=()=>{if(e.value)tampak(e.value);e.blur()});const info=ui.querySelector('#a01-info'),kabar=ui.querySelector('#a01-kabar');addEventListener('resize',()=>{if(!XR()&&!jalanKah())tampak(kini)});function tombol(){ui.querySelectorAll('#a01-tampak button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kini));for(const e of ui.querySelectorAll('select')){const ada=[...e.options].some(o=>o.value===kini);e.value=ada?kini:'';e.classList.toggle('aktif',ada)}}
const tip=document.getElementById('vk-tip');if(tip)tip.style.display='none';
let snap=0,tik=0,acc=0,n=0;
/* yang tidak mungkin terlihat tidak digambar: ruang dalam yang jauh, alat di ruangan lain, dan bagian gedung yang tertutup dinding */
const RUANG_DALAM={igd:[-38,-15.8,-5,27.4],poli:[15.8,38,-5,28.4]};
const jarak=q=>Math.hypot(Math.max(q[0]-kep.x,0,kep.x-q[1]),kep.y-1.6,Math.max(q[2]-kep.z,0,kep.z-q[3])),atur=(k,v)=>{VH.zona[k].visible=v};
function pilihZona(){cam.getWorldPosition(kep);const x=kep.x,z=kep.z,dalam=VH.tinggi(x,z)>0,diLab=dalam&&VH.diLab(x,z),diFar=dalam&&VH.diFarmasi(x,z),belakang=diLab||diFar,diIgd=dalam&&!diLab&&x<-17.5,diPoli=dalam&&!diFar&&x>17.5,batas=!dalam?18:Math.abs(x)<16&&z<6?36:27;
 for(const b of BIDANG)b.m.visible=!!b.syarat();atur('lift',Math.abs(x)<9&&z<8&&z>-7);G.tutup.visible=lt===1&&!diKabin();for(const g of G.daun)g.visible=dalam||lt!==1;
 /* dari dalam sayap, lantai atas sayap itu sendiri tidak terlihat; begitu pula sayap timur dari lobi depan yang berdinding timur */
 for(const m of VH.zona.kawasan.children)m.visible=true;VH.batasTinggi(VH.zona['sayap-barat'],lt===1&&diIgd);VH.batasTinggi(VH.zona['sayap-timur'],lt===1&&(diPoli||dalam&&Math.abs(x)<17.5&&z>7));
 if(lt!==1){pilihAtas(x,z);return}
 atur('igd',belakang?diLab&&pLab.buka>0:jarak(RUANG_DALAM.igd)<batas);atur('poli',belakang?diFar&&pFar.buka>0:jarak(RUANG_DALAM.poli)<batas);atur('lab',diLab||diIgd&&pLab.buka>0);atur('farmasi',diFar||diPoli&&pFar.buka>0);
 for(const k in VH.ALAT_BAGIAN){const induk=VH.zona[k.split('-')[0]].visible,d=jarak(VH.ALAT_BAGIAN[k]),dekat=d<(k==='igd-tengah'?(x>-12?13:18):diIgd&&k.startsWith('igd')?14:dalam?(diPoli&&x>29.9?7.5:10):5);atur(k,induk&&dekat&&!(diPoli&&(k==='farmasi-gudang'||k==='farmasi-racik')));if(VH.zona[k+'-jauh'])atur(k+'-jauh',induk&&!dekat&&(dalam||k==='igd-selatan'||k==='igd-tengah'))}
 atur('taman',!dalam);atur('sayap-timur',!belakang&&!(dalam&&x<-18));atur('sayap-barat',!belakang&&!(dalam&&x>18));atur('hub',!belakang);atur('kawasan',!belakang||diFar&&pFar.buka>0);for(const g of pLab.daun)g.visible=diLab||diIgd;for(const g of pFar.daun)g.visible=diFar||diPoli}
/* lantai 2 ke atas: gedung lantai 1 disembunyikan, kecuali halaman dan tirai kaca yang terlihat dari lobi lift.
   Sayap seberang hanya digambar bila pengunjung berada di garis koridor, tempat kedua sayap saling terlihat */
function pilihAtas(x,z){const L=VH.LANTAI_GEDUNG[lt],lobi=Math.abs(x)<17.7&&!diKabin(),lurus=z>-.5&&z<2.5,awal='l'+lt,/* bagian bedah di belakang sayap barat, terlihat lewat lorong */bedah=lt===2&&x<-17.6&&z<-11.9,lorong=x<-17.6&&x>-21.3;for(const k in VH.zona)if(k!=='lift')VH.zona[k].visible=lt>0&&(k==='kawasan'?!diKabin()||liftBuka>0:k==='hub'&&lt<5&&(lobi||liftBuka>0));for(const k in L.zona)if(k in L.bagian){const d=jarak(L.bagian[k]);L.zona[k].visible=k.startsWith(awal+'lobi')?!bedah&&Math.abs(x)<24:d<(L.bagian[k][4]||(lt===5?8:9))&&(!lobi||Math.abs(x)>2)&&(k.startsWith(awal+'bedah')?bedah:!bedah||k===awal+'barat-lorong')}else L.zona[k].visible=k===awal+'bedah'?bedah||lorong&&z<2.5:k===awal+'timur'||k===awal+'timur2'?!bedah&&(x>-17.7||lurus):k===awal+'barat'||k===awal+'barat2'?bedah?lorong:x<17.7||lurus:!bedah/* lobi terlihat menyerong lewat pintu ruangan */;for(const p of pintu)for(const g of p.daun)g.visible=false/* kendaraan di halaman depan tidak terlihat dari ujung sayap */;const cat=VH.zona.kawasan.children.find(m=>m.name.endsWith('-kilau'));if(cat)cat.visible=Math.abs(x)<24}
/* pintu geser otomatis membuka bila pengunjung kurang dari 4 m */
function gerakPintu(dt){for(const p of pintu){const mau=Math.hypot(kep.x-p.x,kep.z-p.z)<4;p.buka=Math.max(0,Math.min(1,p.buka+(mau?dt:-dt)/.6));const e=p.buka*p.buka*(3-2*p.buka);for(const g of p.daun)g.position.x=g.userData.s*p.lebar*e}}
function update(dt){aturTajam();if(antre.length&&!XR())panaskan([antre.shift()]);pilihZona();gerakPintu(dt);gerakLift(dt);catat();K.panel.visible=XR();if(!XR()&&(cam.fov!==fov||cam.far!==600)){cam.far=600;cam.fov=fov;cam.updateProjectionMatrix()}
 if(XR()){const ss=R.xr.getSession();if(ss)for(const i of ss.inputSources){const g=i.gamepad;if(!g||g.axes.length<4)continue;const x=g.axes[2],y=g.axes[3];if(i.handedness==='left'&&Math.hypot(x,y)>.2)maju(-y*2*dt,x*2*dt);if(i.handedness==='right'){snap-=dt;if(Math.abs(x)>.7&&snap<=0){snap=.35;cam.getWorldPosition(kep);const a=kep.clone();rig.rotation.y-=Math.sign(x)*PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=a.x-kep.x;rig.position.z+=a.z-kep.z}}}}
 else if(jalanKah()){const v=(tk.shift?7:3)*dt,f=(tk.w||tk.arrowup?1:0)-(tk.s||tk.arrowdown?1:0),b=(tk.a||tk.arrowleft?1:0)-(tk.d||tk.arrowright?1:0);if(f)maju(f*v,0);if(b)rig.rotation.y+=b*1.5*dt}
 if(jeda>0&&(jeda-=dt)<=0){jeda=0;pesan='';modul=null;segarkan()}
 K.placeUI(false);acc+=dt;n++;if((tik+=dt)>.5){const r=R.info.render;info.textContent=`${r.triangles.toLocaleString('id-ID')} segitiga · ${r.calls} draw call · ${Math.round(n/acc)} fps di perangkat ini`+(jalanKah()?' · W A S D untuk jalan, seret untuk menoleh, ketuk tanah untuk pindah':'');tik=acc=n=0}}
R.xr.addEventListener('sessionstart',()=>setTimeout(()=>{const s=R.xr.getSession(),l=s&&s.renderState.baseLayer;if(l&&'fixedFoveation' in l)l.fixedFoveation=.6; /* tepi pandangan digambar lebih kasar */if(!jalanKah())tempatkan('lobi');menu='mulai';K.go('a01');K.placeUI(true)},120));R.xr.addEventListener('sessionend',()=>setTimeout(()=>{menu='';tempatkan(jalanKah()?kini:'jalan')},120));
K.start();K.go('a01');rig.rotation.order='YXZ';tampak(TAMPAK[new URLSearchParams(location.search).get('tampak')]?new URLSearchParams(location.search).get('tampak'):'perspektif');
window.__A01={pilihZona,gerakPintu,pindah,setLantai,tempatkan,masukLift,tekanLantai,status:()=>({lt,sibuk,liftBuka,gelap,tawaran:tawaran&&tawaran.t,kini}),mulaiUkur,K,VH,tampak,boleh,klik,TAJAM,antre};
})();
