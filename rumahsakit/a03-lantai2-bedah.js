/* AVATAR Virtual Hospital · A03.3 — Lantai 2 sayap barat bagian belakang: kamar operasi, cuci bedah, ruang ganti, dan ruang pulih.
   Dimuat setelah a03-lantai2-barat.js. Ruang x -38,1..-17,75, z -28,7..-12, masuk dari lorong di ujung utara koridor. */
(function(){
const VH=window.VH;VH.mulaiLantai(2);
const {W,BAHAN,L0:c,papan,pot,N,Alat,MONITOR,monitorPasien,tiangInfus,kursiBundar,troli,ranjang,sekat}=VH.ALAT,{lokal,halang,sekatX,PUTIH,ABU,HITAM,GELAP,KROM,ARAH,kepalaRawat,sekatKaca,pos,lemari,lis,tandaKritis,MODUL_AE,VENT}=VH.ALAT2,PI=Math.PI;
const X0=-38.1,X1=-17.75,Z0=-28.7,Z1=-12,ATAP=3.6,XI=-21.2,ZP=-17.4,ZC=-20.6,XG=-24.4,XO=-29.9; /* ZP: ruang pulih, ZC: cuci bedah, XG: ruang ganti, XO: batas dua kamar operasi */
const KAIN=0x3f8f86,MATRAS=0x2f3638;
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda9'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],PERIKSA=[0,250,1024,440],LAPAROSKOPI=[0,704,420,300];

/* ---- alat bedah ---- */
/* meja operasi memanjang z, kepala di -z lokal; bagian kaki tertutup kain steril */
function mejaOperasi(B,x,z){const A=new Alat(B,x,z);A.b(0,.08,.1,.52,.14,1.0,ABU,{r:.05});A.e(0,.42,.1,.3,.56,.38,N.logam,Object.assign({r:.03},KROM));A.b(0,.74,.05,.46,.12,1.1,GELAP,{r:.03});A.e(0,.83,0,.52,.04,1.9,N.logam,Object.assign({r:.01},KROM));
 A.b(0,.9,-1.05,.3,.09,.3,MATRAS,{r:.035});A.b(0,.9,-.38,.54,.1,.98,MATRAS,{r:.04});A.b(0,.9,.6,.54,.1,.92,MATRAS,{r:.04});for(const s of[-1,1]){A.e(s*.3,.85,-.2,.02,.04,1.3,N.logam,Object.assign({r:.006},KROM));A.b(s*.56,.89,-.6,.52,.06,.15,MATRAS,{r:.025});A.e(s*.56,.845,-.6,.46,.025,.09,N.logam,Object.assign({r:.006},KROM))}
 A.b(0,.965,.32,.66,.05,1.3,KAIN,{r:.022});for(const s of[-1,1])A.e(s*.335,.8,.32,.02,.36,1.28,KAIN,{r:.008});A.e(0,.8,.965,.64,.36,.02,KAIN,{r:.008});A.e(0,1.0,.05,.26,.012,.3,0x7fc4ba,{r:.004});
 A.b(.36,.62,.3,.04,.16,.09,HITAM,{r:.012});halang(A,B,-.85,.85,-1.2,1.0)}
/* lampu operasi dua kepala pada lengan plafon */
function lampuOperasi(B,x,z){const A=new Alat(B,x,z);A.s(0,3.37,0,.17,.16,PUTIH,{seg:16});A.s(0,3.1,0,.045,.5,ABU,{seg:10});
 for(const[a,s,y,r]of[[.42,.1,2.12,.36],[-.62,-.42,2.3,.27]]){A.p([[0,2.92+(a>0?0:.1),0],[a*1.5,2.92+(a>0?0:.1),s-.5],[a*1.6,2.86,s-.45],[a*1.5,y+.32,s-.25],[a,y+.2,s]],.03,PUTIH,{n:14});A.l(a,y,s,[[0,.13],[r*.5,.12],[r*.94,.05],[r,.015],[r*.97,0]],PUTIH,{seg:24});A.l(a,y,s,[[r*.97,0],[r*.96,-.004],[0,-.004]],0xdfe8ea,{seg:24});
  for(let i=0;i<8;i++){const q=i*PI/4;A.s(a+Math.cos(q)*r*.62,y-.006,s+Math.sin(q)*r*.62,r*.17,.008,0xfffbe8,{seg:10,terang:1.4})}A.s(a,y-.006,s,r*.24,.008,0xfffbe8,{seg:12,terang:1.4});A.s(a,y-.09,s,.022,.16,ABU,{seg:8})}}
/* mesin anestesi: laci, penguap obat bius, balon napas, layar, dan selang */
function mesinAnestesi(B,x,z,ar,k=1){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.32,.32])for(const s of[-.24,.26])A.roda(a,s,.06);A.b(0,.17,.02,.78,.08,.66,ABU,{r:.03});A.b(0,.52,0,.74,.62,.56,PUTIH,{r:.035});for(let i=0;i<3;i++){A.e(-.1,.31+i*.19,.285,.48,.165,.014,0xe3e9e8,{r:.006});A.e(-.1,.35+i*.19,.297,.18,.016,.018,N.logam,Object.assign({r:.005},KROM))}
 A.b(0,.86,.03,.8,.045,.62,ABU,{r:.018});A.b(0,1.3,-.2,.74,.84,.18,PUTIH,{r:.035});for(const[a,w]of[[-.24,0xe0b93a],[-.07,0x8a5fb0]]){A.b(a,1.13,-.06,.13,.22,.12,PUTIH,{r:.022});A.s(a,1.26,-.06,.055,.05,w,{seg:14});A.e(a,1.08,.003,.09,.05,.006,w,{r:.002})}
 /* balon napas dalam tabung bening dan penyerap CO2 */for(let i=0;i<5;i++)A.l(.26,.9+i*.045,.08,[[.06,0],[.082,.022],[.06,.045]],0x4a5559,{seg:12});A.l(.26,.885,.08,[[.105,0],[.105,.29],[.03,.33],[0,.33]],0xcfe6ea,{seg:16,k:'kaca',terang:.9});A.s(.33,.62,.36,.075,.2,0xf2f4f2,{seg:14});A.s(.33,.62,.36,.077,.09,0xd8c7e6,{seg:14});
 A.b(.02,1.5,-.06,.5,.38,.05,GELAP,{r:.02});lokal(A,B,VENT,ar,.02,1.5,-.031,.45,.335,'tanda8');A.p([[-.3,1.7,-.2],[-.3,1.86,-.18],[-.18,1.92,-.12]],.022,ABU,{n:6});const m=new THREE.Vector3(-.12,0,-.02).applyMatrix4(A.M);monitorPasien(B,m.x,2.06,m.z,ar,.46,{});
 for(const[s,w]of[[0,0x7fb6e0],[.05,0xf4f6f6]])A.p([[.12+s,.9,.26],[.16*k+s,.78,.42],[.55*k,.92+s,.62],[.85*k,1.1+s,.72]],.018,w,{n:14,seg:6});for(const[a,w]of[[-.16,0xf0f2f2],[.12,0x3f6fae]]){A.s(a,.75,-.42,.075,.95,w,{seg:12});A.l(a,1.22,-.42,[[.075,0],[.05,.05],[.02,.07],[0,.07]],w,{seg:12})}halang(A,B,-.46,.5,-.5,.42)}
/* meja instrumen berkain steril dengan alat tersusun */
function mejaInstrumen(B,x,z,w=1.3,ry=0){const A=new Alat(B,x,z,ry);for(const a of[-w/2+.08,w/2-.08])for(const s of[-.22,.22]){A.roda(a,s,.04);A.s(a,.47,s,.013,.8,N.logam,Object.assign({seg:6},KROM))}A.e(0,.87,0,w,.03,.56,N.logam,Object.assign({r:.008},KROM));A.b(0,.895,0,w+.03,.04,.6,KAIN,{r:.016});for(const s of[-1,1])A.e(0,.74,s*.302,w+.03,.3,.016,KAIN,{r:.006});for(const s of[-1,1])A.e(s*(w/2+.012),.74,0,.016,.3,.58,KAIN,{r:.006});
 A.e(-w*.18,.922,.03,w*.52,.014,.36,N.logam,Object.assign({r:.005},KROM));for(let i=0;i<8;i++){const a=-w*.4+i*w*.063;A.e(a,.935,-.02,.009,.007,.2,N.logam,Object.assign({r:.002},KROM));if(i%2)A.e(a,.935,.12,.034,.007,.05,N.logam,Object.assign({r:.003},KROM))}
 for(const[a,s]of[[w*.24,-.1],[w*.38,.08]])A.l(a,.916,s,[[0,0],[.05,0],[.085,.065],[.08,.065],[.048,.01],[0,.008]],N.logam,Object.assign({seg:14},KROM));for(let i=0;i<3;i++)A.b(w*.2+i*.02,.935+i*.02,.15,.11,.02,.11,0xffffff,{r:.008});halang(A,B,-w/2-.05,w/2+.05,-.34,.34)}
/* unit elektrokauter dan tabung isap pada troli kecil, muka ke +z lokal */
function kauter(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.2,.2])for(const s of[-.18,.18]){A.roda(a,s,.045);A.s(a,.5,s,.014,.86,N.logam,Object.assign({seg:6},KROM))}for(const y of[.28,.9])A.e(0,y,0,.5,.03,.44,PUTIH,{r:.012});A.b(0,1.0,0,.42,.17,.36,PUTIH,{r:.03});A.e(0,1.0,.182,.36,.12,.008,GELAP,{r:.003});for(const[a,w]of[[-.1,0xf0d23a],[.08,0x3f7fc0]]){A.k(a,1.02,.188,.1,.045,.004,w,{terang:1});A.k(a,.965,.188,.07,.02,.004,0x9aa7ab)}
 for(const a of[-.1,.12]){A.l(a,.3,0,[[0,0],[.075,0],[.085,.24],[.07,.27],[0,.27]],0xd9e9ec,{seg:14});A.s(a,.58,0,.082,.03,0xc23b3b,{seg:14})}A.p([[.12,.6,0],[.24,.75,.12],[.3,.5,.24],[.42,.1,.36],[.6,.06,.5]],.01,0xdfe9ea,{n:12});for(const[a,w]of[[-.12,0xf0d23a],[.06,0x3f7fc0]])A.b(a,.04,.46,.13,.05,.17,w,{r:.02});halang(A,B,-.32,.32,-.3,.3)}
/* menara laparoskopi: layar besar, kamera, sumber cahaya, dan insuflator */
function menara(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.27,.27])for(const s of[-.24,.24])A.roda(a,s,.06);A.b(0,.16,0,.68,.07,.6,ABU,{r:.025});for(const s of[-1,1])A.b(s*.31,.75,-.05,.04,1.15,.44,PUTIH,{r:.015});
 for(let i=0;i<4;i++){const y=.3+i*.27;A.e(0,y,0,.6,.022,.5,PUTIH,{r:.008});if(i<4){A.b(0,y+.095,.01,.5,.15,.42,i%2?0xdfe5e6:GELAP,{r:.018});A.k(-.1,y+.1,.223,.18,.06,.004,[0x7fd0c4,0xf0d27a,0x8fc0f0,0x7fd0c4][i],{terang:.95});A.s(.14,y+.1,.225,.026,.02,N.logam,Object.assign({rx:PI/2,seg:10},KROM))}}
 A.s(0,1.48,-.12,.035,.3,ABU,{seg:10});A.b(0,1.86,-.06,.94,.68,.06,HITAM,{r:.022});lokal(A,B,LAPAROSKOPI,ar,0,1.86,-.026,.87,.62,'tanda9');A.p([[.14,.95,.23],[.3,.8,.4],[.42,.9,.62],[.5,1.0,.8]],.009,0x2f3a3d,{n:12});halang(A,B,-.42,.42,-.35,.35)}
/* bak cuci bedah: tiga keran leher angsa dengan pengatur lutut; muka ke -z */
function bakCuci(B,x,z){const A=new Alat(B,x,z,PI),n=3,w=2.4;A.e(0,.96,.3,w,.07,.62,N.logam,Object.assign({r:.02},KROM));A.e(0,.78,.33,w-.1,.32,.46,N.logam,Object.assign({r:.05},KROM));A.k(0,.997,.34,w-.16,.004,.42,0x7f8c90);A.e(0,1.22,.03,w,.5,.04,N.logam,Object.assign({r:.01},KROM));A.b(0,.36,.16,w-.4,.6,.28,PUTIH,{r:.03});
 for(let i=0;i<n;i++){const a=(i-1)*.78;A.p([[a,1.2,.05],[a,1.4,.08],[a,1.52,.2],[a,1.46,.33],[a,1.34,.35]],.016,N.logam,Object.assign({n:12},KROM));A.b(a+.26,1.38,.09,.1,.2,.1,PUTIH,{r:.02});A.e(a+.26,1.25,.12,.04,.05,.05,W.tealM,{r:.01});A.e(a,.62,.55,.16,.12,.03,ABU,{r:.012})}halang(A,B,-w/2-.05,w/2+.05,0,.66)}
/* deret loker, muka ke +z lokal */
function loker(B,x,z,ar,n){const A=new Alat(B,x,z,ARAH[ar]),w=.42*n;A.b(0,1.0,.22,w,1.96,.44,ABU,{r:.015});for(let i=0;i<n;i++)for(const y of[.52,1.48]){const a=-w/2+.21+i*.42;A.e(a,y,.445,.395,.93,.014,(i+(y>1?1:0))%2?0x7fa9b8:0x9cc3c9,{r:.005});A.e(a+.13,y,.456,.02,.1,.016,N.logam,Object.assign({r:.004},KROM));for(let j=0;j<3;j++)A.k(a,y+.33+j*.03,.4535,.2,.01,.002,0x5b6f77)}halang(A,B,-w/2,w/2,0,.5)}

/* ---- susunan ---- */
function bedah(B){const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85}),nyala=(x,z)=>B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});
 B.kotak(-38.3,-17.6,.02,c,-28.85,-11.95,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 /* dinding luar: jendela ruang pulih di barat dan jendela lorong di utara */
 dd(X0-.2,X0,-28.85,-16.4);dd(X0-.2,X0,-13.4,Z1);dd(X0-.2,X0,-16.4,-13.4,c,1.05);dd(X0-.2,X0,-16.4,-13.4,2.75);B.poli([[X0-.1,1.05,-16.4],[X0-.1,1.05,-13.4],[X0-.1,2.75,-13.4],[X0-.1,2.75,-16.4]],0xd9eeec,{k:'kaca',terang:1});B.kotak(X0-.2,X0+.08,1.0,1.06,-16.4,-13.4,W.kayuM,{gain:1.3});for(const e of[-16.4,-14.9,-13.4])B.kotak(X0-.14,X0-.05,1.05,2.75,e-.035,e+.035,N.logam);B.halang(X0-1,X0,Z0,Z1);
 dd(X1,-17.6,-28.85,Z1);B.halang(X1,-17,-29,Z1);sekatX(B,dd,Z0,-1,X0,X1,[['kaca',-20.6,-18.4]]);B.halang(-39,-17,-29.5,Z0);

 /* lorong bersih */
 sekat(B,dd,XI,1,Z0,Z1,[['pintu',-25.4,-23.4],['pintu',-19.9,-18.5],['pintu',-16.4,-14.6]]);for(const z of[-14,-18,-22,-26])nyala(-19.45,z);
 for(const[a,b]of[[-23.2,-20.1],[-18.3,-16.6]])B.kotak(XI+.12,XI+.16,c+.75,c+.95,a,b,W.kayuM,{gain:1.4});B.kotak(X1-.04,X1,c+.75,c+.95,-28,-12.4,W.kayuM,{gain:1.4});
 tanda(B,pelat(1),'b',XI+.15,2.98,-24.4,1.55,.54);tanda(B,pelat(4),'b',XI+.15,2.98,-19.2,1.4,.49);tanda(B,pelat(2),'b',XI+.15,2.98,-15.5,1.55,.54);tanda(B,pelat(5),'t',X1-.03,2.2,-13.6,1.55,.54);
 pot(B,-18.3,-28,.8);

 /* ruang pulih: empat tempat rawat, kepala di dinding selatan */
 dd(X0,XI,Z1-.03,Z1);lis(B,X0,XI,Z1-.07,Z1-.03,0x9cc3e0);sekatX(B,dd,ZP,-1,X0,XI,[]);
 [-36.4,-33.2,-30,-26.8].forEach((x,i)=>{kepalaRawat(B,x,Z1,'s',2.5,.5);ranjang(B,x,Z1-.2,'s',i%2?0x7aa79c:0x5b86ad,.35);tiangInfus(B,x-.85,Z1-.55,PI)});for(const x of[-34.8,-31.6,-28.4])sekatKaca(B,x,Z1-2.2,Z1-.04);
 pos(B,-33.2,-30.2,-15.2,-1,[-32.4,-31]);troli(B,-25,-16.9,0xc23b3b);lemari(B,-27.4,ZP,'u',1.8);B.kotak(XI-.05,XI,.85,2.65,-14.25,-12.4,W.kayuM,{gain:1.3});tandaKritis(B,MODUL_AE,'t',XI-.06,1.75,-13.32,1.7,1.7);
 for(const x of[-36.4,-32.2,-28,-23.6])for(const z of[-13.6,-16.2])nyala(x,z);

 /* ruang ganti, lalu cuci bedah di depan kedua kamar operasi */
 sekat(B,dd,XG,1,ZC,ZP-.12,[['pintu',-19.9,-18.5]]);tanda(B,pelat(3),'b',XG+.15,2.98,-19.2,1.4,.49);loker(B,-22.8,ZC,'u',5);{const A=new Alat(B,-22.75,-18.0);A.b(0,.46,0,1.5,.06,.34,W.kayuM,{r:.02});for(const s of[-.6,.6])A.e(s,.22,0,.05,.44,.28,GELAP,{r:.01});halang(A,B,-.8,.8,-.2,.2);
  A.b(-.5,.55,0,.34,.1,.24,0x4f9a90,{r:.03});A.b(-.08,.55,0,.34,.1,.24,0x5f93c9,{r:.03});A.b(.4,.56,0,.3,.14,.22,0xf2f4f2,{r:.02})}nyala(-22.8,-19);
 for(const x of[-34.6,-28])bakCuci(B,x,ZP-.12);for(const x of[-36.4,-33,-29.6,-26.2])nyala(x,-19);
 sekatX(B,dd,ZC,-1,X0,XI,[['pintu',-34.2,-32.4],['kaca',-31.8,-30.2],['pintu',-28.9,-27.1],['kaca',-26.4,-24.8]]);tanda(B,pelat(0),'u',-33.3,2.98,ZC+.03,1.55,.54);tanda(B,pelat(1),'u',-28,2.98,ZC+.03,1.55,.54);

 /* dua kamar operasi */
 sekat(B,dd,XO,1,Z0,ZC-.12,[]);
 [[X0,XO,-34,1],[XO+.12,XI,-25.5,2]].forEach(([a,b,x,no])=>{const z=-24.7,H=0xb9d8d2;B.kotak(a,b,c,ATAP,Z0,Z0+.03,H,{gain:1.35});B.kotak(a,a+.03,c,ATAP,Z0,ZC-.12,H,{gain:1.35});if(no===1)B.kotak(b-.03,b,c,ATAP,Z0,ZC-.12,H,{gain:1.35});
  mejaOperasi(B,x,z);lampuOperasi(B,x,z);mesinAnestesi(B,x-1.5,z-1.7,'u');mejaInstrumen(B,x+1.75,z+.5,1.4,PI/2);mejaInstrumen(B,x+.35,z+1.75,.8);kauter(B,x+1.9,z-1.5,'t');tiangInfus(B,x+.75,z-1.75,PI);kursiBundar(B,x-.75,z-1.9,0x3f8f86);kursiBundar(B,x-1.9,z+1.4,0x3f8f86);
  if(no===2)menara(B,x-1.8,z+.4,'b');else{troli(B,a+.5,z+1.2,0x3f7fc0)}
  lemari(B,b-1.4-(no===2?.1:0),Z0,'u',2.4);B.kotak(x-1.25,x+1.45,1.0,2.24,Z0+.03,Z0+.06,W.kayuM,{gain:1.3});tanda(B,PERIKSA,'u',x+.1,1.62,Z0+.07,2.6,1.12);
  /* jam dinding */{const A=new Alat(B,x+.1,Z0+.03);A.l(0,2.62,0,[[0,.05],[.17,.05],[.185,.03],[.185,0]],0xffffff,{rx:PI/2,seg:20});A.k(0,2.67,.055,.012,.11,.004,HITAM);A.k(.045,2.62,.055,.1,.012,.004,HITAM)}
  for(const p of[-2.4,2.4])for(const q of[-2.2,0,2.2])nyala(x+p,z+q)})}

const O1=[-38.2,-29.8,-28.8,-20.6],O2=[-29.9,-21.2,-28.8,-20.6],P=[-38.2,-21.2,-17.4,-12],CB=[-38.2,-24.3,-20.6,-17.4],RG=[-24.4,-21.1,-20.6,-17.4],ket=(t,p,u,q)=>({t,p,u,q});
VH.zonaRuang('l2bedah',bedah,BAHAN,{ok1:[-38.4,-29.9,-29,-20.7],ok2:[-29.9,-21.2,-29,-20.7],cuci:[-38.4,-21.2,-20.7,-17.45],pulih:[-38.4,-21.2,-17.45,-11.9]});
VH.selesaiLantai(2,{
 tinggi:(x,z)=>x>-38.2&&x<-17.6&&z>-28.8&&z<=-11.8?c:0,
 papan:[{f:'keperawatan.html',t:'Pengkajian awal A sampai E',p:[-21.26,1.75,-13.32],u:[.3,1.8,1.8]}],
 ket:[...[[-34,O1],[-25.5,O2]].flatMap(([x,q])=>[ket('Meja operasi: tinggi dan kemiringannya bisa diatur sesuai jenis pembedahan.',[x,.9,-24.6],[1.2,.7,2.1],q),ket('Lampu operasi: banyak titik cahaya dari beberapa arah mengurangi bayangan tangan pada daerah operasi.',[x,2.35,-24.7],[1.8,.7,1.1],q),
   ket('Mesin anestesi: mengalirkan oksigen dan obat bius, membantu napas, dan memantau pasien selama operasi.',[x-1.5,1.2,-26.4],[.9,2,.9],q),ket('Meja instrumen steril: alat disusun berurutan, lalu dihitung sebelum dan sesudah operasi.',[x+1.75,.95,-24.2],[.7,.6,1.5],q),ket('Elektrokauter dan alat isap: menghentikan perdarahan dengan panas listrik dan mengisap cairan.',[x+1.9,.7,-26.2],[.6,1.2,.7],q),
   ket('Daftar periksa keselamatan bedah: sign in sebelum pembiusan, time out sebelum sayatan, dan sign out sebelum pasien meninggalkan kamar operasi.',[x+.1,1.62,-28.6],[2.7,1.3,.2],q)]),
  ket('Menara laparoskopi: kamera kecil menampilkan bagian dalam perut di layar, sehingga sayatan cukup kecil.',[-27.3,1.2,-24.3],[.7,2.1,1],O2),...[-34.6,-28].map(x=>ket('Bak cuci bedah: tangan dicuci dari ujung jari sampai siku sesuai prosedur, dengan posisi tangan lebih tinggi daripada siku.',[x,1.15,-17.85],[2.5,1,.7],CB)),
  ket('Ruang ganti: petugas memakai baju, topi, masker, dan alas kaki khusus sebelum masuk zona bersih.',[-22.8,1.1,-20.35],[2.2,2.1,.6],RG),...[-36.4,-33.2,-30,-26.8].map(x=>ket('Tempat tidur ruang pulih: jalan napas, pernapasan, peredaran darah, dan kesadaran pasien dipantau sampai aman dipindahkan.',[x,.9,-13.3],[1,.9,1.9],P))]});
})();
