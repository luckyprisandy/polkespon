/* AVATAR Virtual Hospital · A05.2 — Lantai 5 sayap barat: enam stasiun OSCE, satu untuk tiap jurusan, ruang pantau penguji di belakangnya, dan ruang pengarahan.
   Stasiun 1 paling dekat dengan lobi. Peserta berjalan ke barat dan berpindah stasiun lewat koridor. */
(function(){
const VH=window.VH;VH.mulaiLantai(5);
const {W,BAHAN,L0:c,papan,N,Alat,ranjang,monitorPasien,unitGigi,layar,kursiKerja,kursiTamu,kursiBundar,mejaLab,mikroskop,rakTabung}=VH.ALAT,{halang,sekatX,lemari,lis,PUTIH,ABU,HITAM,GELAP,KROM}=VH.ALAT2,PI=Math.PI;
const {X0,X1,Z0,Z1,ATAP,KU,KS,KULIT,tanda,pelat,manekin,lengan,mejaLatih,pintuTutup,kulit}=VH.ALAT5;
const ZB=-6.6,SX=i=>-22.4-3*i,WARNA=[0xa9c4e0,0xe3b7c9,0xa8d4d2,0xc4b5dc,0xb5d3a8,0xe4cda2],WAKTU=[0,724,220,110],ALUR=[224,724,360,220],KAMERA=[588,724,436,220]; /* SX: tepi barat stasiun i */
const bulat=(A,x,y,z,r,w,sy=1)=>A.m(VH.geo('bulat-kecil',()=>new THREE.SphereGeometry(1,8,6)),x,y,z,r,r*sy,r,w);

/* meja penguji dengan tablet dan lembar nilai; penguji duduk menghadap peserta di utara */
function penguji(B,x,z){const A=mejaLatih(B,x,z,.8,.5);A.e(-.16,.785,.02,.2,.012,.27,GELAP,{r:.004});A.k(-.16,.793,.02,.17,.002,.23,0x9fd8d0,{terang:.9});A.e(.17,.78,.02,.21,.008,.29,0xffffff,{r:.002});for(let i=0;i<5;i++)A.k(.17,.786,-.08+i*.045,.15,.001,.008,0x8a9698);A.s(.3,.785,.03,.006,.14,0x2f62a8,{rx:PI/2,seg:6});kursiKerja(B,x,z+.72,'s',0x4f7fa8)}

const ISI=[
 /* 1 keperawatan: tanda vital */(B,w)=>{ranjang(B,w+1.75,ZB+.25,'z',0xe6ecea,.03);manekin(new Alat(B,w+1.75,ZB+.25),0,.69,.16);const A=mejaLatih(B,w+.55,ZB+1.0,.6,.5);A.b(.0,.79,.0,.3,.05,.2,0x2f62a8,{r:.02});A.p([[.12,.8,.05],[.2,.86,.12],[.1,.79,.2]],.008,GELAP,{n:7});A.s(-.18,.785,.12,.01,.12,PUTIH,{rx:PI/2,seg:8});A.s(0,.93,-.17,.018,.34,N.logam,Object.assign({seg:8},KROM));A.b(0,.785,-.17,.2,.025,.12,GELAP,{r:.01});monitorPasien(B,w+.55,1.27,ZB+.86,'u',.42)},
 /* 2 kebidanan: pemeriksaan kehamilan */(B,w)=>{ranjang(B,w+1.75,ZB+.25,'z',0xf3dbe6,.03);manekin(new Alat(B,w+1.75,ZB+.25),0,.69,.16,{hamil:1,baju:0xe3b7c9});const A=mejaLatih(B,w+.55,ZB+1.0,.6,.5);A.b(-.05,.82,0,.18,.1,.13,PUTIH,{r:.025});A.k(-.05,.83,.067,.1,.04,.003,0x7fd0c4,{terang:1});A.p([[.04,.82,0],[.14,.87,.08],[.2,.79,.12]],.006,GELAP,{n:7});A.s(.2,.79,.15,.017,.1,0xc98aa4,{rx:PI/2,seg:10});A.l(-.18,.775,.14,[[.02,0],[.045,0],[.045,.02],[.02,.02]],0xf0d25a,{seg:16})},
 /* 3 kesehatan gigi */(B,w)=>unitGigi(B,w+1.66,ZB+1.7),
 /* 4 laboratorium medis */(B,w)=>{mejaLab(B,w+.2,w+2.8,ZB+.08,ZB+.78);mikroskop(B,w+.8,ZB+.42,'u');rakTabung(B,w+1.45,ZB+.42);rakTabung(B,w+1.75,ZB+.42);kursiBundar(B,w+.8,ZB+1.25,0x8a6fb0);mejaLatih(B,w+2.35,ZB+1.85,.75,1.0);lengan(B,w+2.35,ZB+1.85,-PI/2);const A=new Alat(B,w+2.35,ZB+2.2,0,c+.77);A.b(0,.04,0,.24,.08,.12,0xf0c828,{r:.015})},
 /* 5 gizi: antropometri dan konseling */(B,w)=>{const A=new Alat(B,w+.6,ZB+.5);A.b(0,.06,0,.42,.1,.46,PUTIH,{r:.03});A.s(0,.98,-.2,.025,1.85,N.logam,Object.assign({seg:8},KROM));A.b(0,1.25,-.17,.26,.14,.06,PUTIH,{r:.02});A.k(0,1.26,-.138,.16,.06,.004,0x7fd0c4,{terang:1});A.e(0,1.75,-.06,.12,.02,.28,W.tealM,{r:.006});halang(A,B,-.25,.25,-.3,.28);
  const M=mejaLatih(B,w+1.95,ZB+1.6,1.5,.75);M.l(-.25,.77,0,[[0,0],[.12,0],[.17,.022],[.16,.025],[.11,.008],[0,.008]],0xffffff,{seg:20});for(let i=0;i<4;i++)bulat(M,-.31+(i%2)*.04,.8,-.05+i*.025,.03,0xfbf8ee,.8);for(let i=0;i<4;i++)bulat(M,-.2+(i%2)*.035,.8,-.06+i*.03,.026,0x5f9f4a,.8);M.b(-.25,.8,.09,.07,.03,.05,0x9a5530,{r:.012});for(const[a,k]of[[.15,0xc9432f],[.28,0xf0c83a],[.41,0xf08a2f]])bulat(M,a,.815,-.1,.045,k);M.e(.3,.777,.15,.3,.01,.2,0xffffff,{r:.003});M.k(.3,.784,.15,.24,.002,.03,0x5f9f6a);kursiTamu(B,w+1.95,ZB+.72,'u',0x7fae6a);kursiKerja(B,w+1.95,ZB+2.5,'s',0x5f9f6a)},
 /* 6 kesehatan lingkungan: contoh air dan pencahayaan */(B,w)=>{mejaLab(B,w+.2,w+2.8,ZB+.08,ZB+.78);const A=new Alat(B,w+1.5,ZB+.42,0,c+.9);[0x7a6a4a,0x84865a,0x6fb5ac,0xa8dcec].forEach((k,i)=>{A.l(-1.05+i*.26,0,0,[[0,0],[.06,0],[.064,.02],[.064,.17],[.03,.21],[.03,.24]],k,{seg:14});A.s(-1.05+i*.26,.255,0,.034,.035,0x2f62a8,{seg:10});A.k(-1.05+i*.26,.1,.064,.08,.06,.002,0xffffff)});
  A.b(.25,.03,.02,.1,.045,.2,0xf0c83a,{r:.016});A.k(.25,.054,.05,.07,.003,.06,0x9fd8b0,{terang:1});A.s(.25,.05,-.12,.03,.03,0xffffff,{seg:14});A.b(.68,.09,0,.34,.17,.26,0x3f7fb8,{r:.03});A.b(.68,.185,0,.36,.03,.28,PUTIH,{r:.012});for(let i=0;i<5;i++)A.s(1.0+i*.05,.06,0,.014,.12,[0xd96c5a,0xe8a03c,0xf0d25a,0x8fbf5a,0x5fa9c0][i],{seg:8});A.e(1.1,.025,0,.32,.04,.09,W.tealM,{r:.01});kursiBundar(B,w+1.5,ZB+1.3,0xc9963f)}];

function barat(B){const U=[];for(let i=5;i>=0;i--){const w=SX(i);U.push(['pintu',w+.3,w+1.4],['kaca',w+1.7,w+2.75])}U.push(['pintu',-19.15,-18.05]);
 const{dd,nyala}=kulit(B,-1,U,[['kaca',-25,-21.2],['pintu',-20.4,-18.6]],0x3f7fb8,[[-10.6,-7.8],[-.1,2.1]],1);
 tanda(B,pelat(4),'u',-18.6,2.98,KU+.03,1.3,.455);tanda(B,pelat(3),'s',-19.5,2.98,KS-.03,1.55,.54);pintuTutup(B,-29,KS,-1,7);pintuTutup(B,-34.2,KS,-1,8);
 /* dinding belakang stasiun dengan kaca pantau, lalu dinding antarstasiun */
 const K=[];for(let i=5;i>=0;i--)K.push(['kaca',SX(i)+.5,SX(i)+2.5]);sekatX(B,dd,ZB,-1,-X1,-19.34,K);for(let i=0;i<6;i++){const x=SX(i)+3;dd(x-.06,x+.06,ZB,KU-.12);B.halang(x-.1,x+.1,ZB,KU)}
 for(let i=0;i<6;i++){const w=SX(i);ISI[i](B,w);penguji(B,w+2.2,-1.95);tanda(B,pelat(12+i),'u',w+1.5,2.98,KU+.03,1.75,.61);tanda(B,WAKTU,'u',w+1.5,3.0,ZB+.03,.9,.45);
  /* pita warna jurusan pada dinding dan lembar soal di samping pintu */B.kotak(w+2.9,w+2.94,c,c+1.05,ZB,KU-.12,WARNA[i],{gain:1.2});B.kotak(w+2.89,w+2.945,c+1.03,c+1.08,ZB,KU-.12,W.kayu);B.kotak(w+1.48,w+1.64,1.35,1.6,KU,KU+.03,0xffffff);for(let j=0;j<4;j++)B.kotak(w+1.5,w+1.62,1.4+j*.045,1.41+j*.045,KU+.03,KU+.033,GELAP);
  nyala(w+1.5,-2.2);nyala(w+1.5,-5);const A=new Alat(B,w+.35,-.95);A.l(0,3.34,0,[[0,0],[.05,.02],[.065,.06],[.07,.11]],HITAM,{seg:12})}
 /* ruang pantau: meja panjang menghadap kaca, layar kamera di dinding utara, dan meja rapat penguji */
 lis(B,-X1,-X0,Z0,Z0+.04,0xe9c9a0);for(const[a,b]of[[-36.4,-31.4],[-30.4,-25.4],[-24.4,-19.9]]){B.kotak(a,b,c+.7,c+.75,-7.5,-6.85,W.kayuM,{gain:1.4});for(const x of[a+.04,b-.04])B.kotak(x-.04,x+.04,c,c+.7,-7.45,-6.9,W.kayu);B.halang(a,b,-7.55,-6.7);for(const x of[a+1.2,b-1.2]){layar(B,x,-7.1,'s',.75);kursiKerja(B,x,-8.15,'u',0xc9853a)}}
 for(const x of[-33,-28,-23]){B.kotak(x-1.75,x+1.75,1.25,3.07,Z0+.03,Z0+.07,HITAM);tanda(B,KAMERA,'u',x,2.16,Z0+.085,3.4,1.72)}
 for(const x of[-35,-31,-27,-23,-19.4]){nyala(x,-8.2);nyala(x,-10.6)}nyala(-18.6,-3.4,1);
 /* ruang pengarahan: kursi peserta menghadap layar alur ujian di dinding barat */
 dd(-25.92,-25.8,KS+.12,Z1);B.halang(-26,-25.7,KS,Z1);B.kotak(-25.8,-25.76,1.0,2.95,4.4,7.8,W.kayuM,{gain:1.3});tanda(B,ALUR,'b',-25.74,1.98,6.1,3.1,1.89);tanda(B,WAKTU,'b',-25.76,3.0,8.8,.9,.45);for(let i=0;i<3;i++)for(let j=0;j<4;j++)kursiTamu(B,-22.9+i*1.15,4.5+j*1.05,'t',0x4f7fa8);for(let i=0;i<3;i++)B.halang(-23.2+i*1.15,-22.6+i*1.15,4.2,7.95);lemari(B,-21.6,Z1-.01,'s',3);{const A=mejaLatih(B,-25.0,8.9,.9,.5);A.b(-.1,.86,0,.16,.18,.16,0xd9b23c,{r:.05});A.e(.22,.78,0,.21,.02,.3,0xffffff,{r:.004})}for(const x of[-24.4,-21,-18.8])for(const z of[4.4,7.8])nyala(x,z)}

const Q=i=>[SX(i),SX(i)+3,ZB,-.4],ket=(t,p,u,q)=>({t,p,u,q}),PT=[-37.5,-17.7,-12,ZB],PG=[-25.9,-17.7,KS,10];
VH.zonaRuang('l5barat',barat,BAHAN,{osce1:[-25.4,-17,ZB,-.4],osce2:[-28.4,-25.4,ZB,-.4],osce3:[-31.4,-28.4,ZB,-.4],osce4:[-34.4,-31.4,ZB,-.4],osce5:[-37.4,-34.4,ZB,-.4],osce6:[-40.4,-37.4,ZB,-.4],pantau1:[-38,-27.9,-12,ZB],pantau2:[-27.9,-17,-12,ZB],arahan:[-26,-17,KS,10]});
VH.selesaiLantai(5,{
 tinggi:(x,z)=>(x<=-15.8&&x>-17.8&&z>-.3&&z<2.3)||(x<-17.6&&x>-37.5&&z>-12&&z<2.5)||(x<-17.6&&x>-25.85&&z>=2.5&&z<10)?c:0,
 pintu:{ipe:{nama:'IPE Center',p:[-29,1.4,KS-.05],u:[2,2.6,.3]},galeri:{nama:'Galeri anatomi',p:[-34.2,1.4,KS-.05],u:[2,2.6,.3]}},papan:[],
 ket:[...['Stasiun 1, Keperawatan: mengukur tekanan darah, nadi, napas, dan suhu pada manekin.','Stasiun 2, Kebidanan: mengukur tinggi puncak rahim, meraba letak janin, dan mendengarkan denyut jantungnya.','Stasiun 3, Kesehatan Gigi: menyiapkan unit gigi, lalu memeriksa keadaan gigi dan gusi.','Stasiun 4, Laboratorium Medis: mengambil darah pada lengan latihan, lalu membaca sediaan di mikroskop.','Stasiun 5, Gizi: mengukur berat dan tinggi badan, lalu memberi konseling porsi makan.','Stasiun 6, Kesehatan Lingkungan: memeriksa contoh air dan mengukur pencahayaan ruangan.'].map((t,i)=>ket(t,[SX(i)+1.5,1,-5.4],[2.7,1.1,2],Q(i))),
  ...[0,1,2,3,4,5].map(i=>ket('Meja penguji: penguji mengamati dan mengisi daftar nilai tanpa membantu peserta.',[SX(i)+2.2,.9,-1.7],[.9,.5,.9],Q(i))),...[-33,-28,-23].map(x=>ket('Layar kamera: penguji memantau keenam stasiun sekaligus tanpa mengganggu peserta.',[x,2.16,-11.75],[3.4,1.8,.3],PT)),ket('Alur ujian: peserta membaca soal, masuk saat bel berbunyi, mengerjakan tugas, lalu pindah ke stasiun berikutnya.',[-25.7,1.98,6.1],[.3,1.9,3.1],PG)]});
})();
