/* AVATAR Virtual Hospital · A02.3 — Poliklinik, lantai 1 sayap timur.
   Ruang dalam: x 17,75..38,1, z -4,9..27,3, langit-langit 3,6 m. Masuk dari koridor atrium (z -0,3..2,3) atau pintu depan (x 26..29).
   Aula pendaftaran di barat laut, koridor di x 25..30, empat poli di sisi timur dan dua di sisi barat. */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,bangku,ranjang,troli,meja,layar,MONITOR,N,Alat,kursiKerja,kursiTamu,monitorPasien,usg,unitGigi,treadmill,wastafel,isiRak,tabung,boksBayi}=VH.ALAT;
const X0=17.75,X1=38.1,Z0=-4.9,Z1=27.3,ATAP=3.6;
/* potongan atlas tanda-poli.webp */
const kartu=i=>[i%4*256,Math.floor(i/4)*256,255,255],pelat=i=>[i%4*256,768+Math.floor(i/4)*128,255,127],ANTREAN=[768,512,256,256];
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda4');
const KRIM=0xf1ece0;

/* s: 1 = pintu di x 30 dan ruang ke timur, -1 = pintu di x 25 dan ruang ke barat. modul: [halaman, judul, nomor kartu] */
const RUANG=[
 {n:'jantung',s:1,z0:Z0,z1:3,pelat:2,warna:0xd98a86,modul:[['jantung.html','Jantung',0],['sirkulasi.html','Peredaran darah',1],['tekanan.html','Tekanan darah',2]]},
 {n:'paru',s:1,z0:3.12,z1:11,pelat:3,warna:0x8db4d9,modul:[['respirasi.html','Respirasi',3],['napas.html','Mekanika napas dan kapasitas vital',4]]},
 {n:'dalam',s:1,z0:11.12,z1:19.1,pelat:4,warna:0xe0b27a,modul:[['digesti.html','Sistem digesti',5],['hepar.html','Hepar, empedu, dan pankreas',6],['endokrin.html','Sistem endokrin',7]]},
 {n:'kia',s:1,z0:19.22,z1:Z1,pelat:1,warna:0xdf9fbd,modul:[['genesis.html','AVATAR GENESIS',8]]},
 {n:'gigi',s:-1,z0:11.12,z1:19.1,pelat:0,warna:0x8fcac4,modul:[['gigi.html','Perjalanan ke dalam mulut',9]]},
 {n:'gizi',s:-1,z0:19.22,z1:Z1,pelat:5,warna:0xa9cf98,modul:[['absorpsi.html','Digesti dan absorpsi',10]]}];
const LEBAR=1.7,JARAK=2;
for(const r of RUANG){const xb=r.s>0?X1:X0,zc=(r.z0+r.z1)/2;r.papan=r.modul.map(([f,t,k],i)=>({f,t,k,p:[xb-r.s*.08,1.75,zc+(i-(r.modul.length-1)/2)*JARAK],u:[.3,1.8,1.8]}));VH.PAPAN_MODUL.push(...r.papan)}

/* ---- perabot ---- */
/* meja konsultasi: dokter duduk di sisi dinding, dua kursi pasien di seberangnya */
function konsul(B,x,z,s){B.kotak(x-.4,x+.4,c+.72,c+.77,z-.8,z+.8,W.kayuM,{gain:1.3});for(const q of[-.74,.7])B.kotak(x-.36,x+.36,c,c+.72,z+q,z+q+.04,KRIM);layar(B,x+s*.02,z-.3,s>0?'b':'t',.77);B.kotak(x-s*.05-.1,x-s*.05+.1,c+.77,c+.8,z+.25,z+.55,0xffffff);
 kursiKerja(B,x+s*.85,z,s>0?'t':'b');for(const q of[-.45,.45])kursiTamu(B,x-s*.85,z+q,s>0?'b':'t');B.halang(x-1.1,x+1.1,z-.85,z+.85)}
function lemari(B,x0,x1,zd,h,isi=1){const a=Math.min(zd,zd+h*.42),b=Math.max(zd,zd+h*.42),m=zd+h*.42;B.kotak(x0,x1,c,c+.85,a,b,KRIM);B.kotak(x0-.02,x1+.02,c+.85,c+.89,a-.02,b+.02,W.kayuM,{gain:1.3});
 const n=Math.round((x1-x0)/.6);for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n;B.kotak(x-.05,x+.05,c+.66,c+.69,m-.015,m+.015,W.gelap);if(i)B.kotak(x-(x1-x0)/n/2-.006,x-(x1-x0)/n/2+.006,c+.05,c+.83,m-.006,m+.006,0xb9b2a4)}
 if(isi){for(const y of[1.45,1.9])B.kotak(x0,x1,c+y,c+y+.03,Math.min(zd,zd+h*.28),Math.max(zd,zd+h*.28),W.kayuM,{gain:1.3});for(let i=0;i<n*3;i++)isiRak(B,x0+.14+i*(x1-x0-.2)/(n*3),c+(i%2?1.48:1.93),zd+h*.13,i*7)}B.halang(x0,x1,a,b)}
function monitorTroli(B,x,z,ar,col=0xb9d3d6){troli(B,x,z,col);const A=new Alat(B,x,z);A.s(0,1.05,0,.022,.24,N.logam,{k:'logam',seg:8});monitorPasien(B,x,c+1.36,z,ar,.46,{kabel:1})}
/* timbangan dengan tiang pengukur tinggi */
function ukurBadan(B,x,zd,h){const z=zd+h*.35;B.kotak(x-.25,x+.25,c,c+.08,z-.25,z+.25,W.gelap);B.kotak(x-.04,x+.04,c+.08,c+2.1,zd+h*.05-.03,zd+h*.05+.03,N.putih);for(let i=0;i<12;i++)B.kotak(x-.04,x+(i%2?0:.03),c+1+i*.08,c+1.012+i*.08,zd+h*.085-.005,zd+h*.085+.005,W.gelap);B.kotak(x-.1,x+.1,c+1.72,c+1.76,Math.min(zd,z),Math.max(zd,z),W.tealM);B.kotak(x-.14,x+.14,c+1.05,c+1.22,zd+h*.09-.02,zd+h*.09+.02,W.gelap);B.halang(x-.3,x+.3,z-.35,z+.35)}

/* dinding depan dengan pintu, jendela kaca, pelat nama, serta dinding belakang bersemu warna poli */
function ruang(B,r,dd){const s=r.s,xf=s>0?30:25,a=Math.min(xf,xf+s*.12),b=a+.12,z0=r.z0,z1=r.z1,p0=z0+.7,p1=p0+1.8,k0=p1+.7,k1=z1-1.2,xb=s>0?X1:X0;
 dd(a,b,z0,p0);dd(a,b,p1,k0);dd(a,b,k1,z1);dd(a,b,p0,p1,2.5);dd(a,b,k0,k1,2.5);dd(a,b,k0,k1,c,1);
 B.poli([[xf+s*.06,1,k0],[xf+s*.06,1,k1],[xf+s*.06,2.5,k1],[xf+s*.06,2.5,k0]],0xd9eeec,{k:'kaca',terang:.95});for(const[d,e,f,g]of[[k0,k1,.97,1.03],[k0,k1,2.46,2.52]])B.kotak(a-.03,b+.03,f,g,d,e,W.kayu);for(const z of[k0,(k0+k1)/2,k1])B.kotak(a-.02,b+.02,1,2.5,z-.035,z+.035,W.kayu);
 for(const z of[p0,p1])B.kotak(a-.03,b+.03,c,2.55,z-.05,z+.05,W.kayu);B.kotak(a-.03,b+.03,2.47,2.55,p0,p1,W.kayu);
 /* daun pintu terbuka ke dalam */B.kotak(Math.min(b,b+s*1.2),Math.max(b,b+s*1.2),c+.02,2.45,p0-.08,p0-.03,W.kayuM,{gain:1.3});if(s<0)B.kotak(a-1.2,a,c+.02,2.45,p0-.08,p0-.03,W.kayuM,{gain:1.3});
 tanda(B,pelat(r.pelat),s>0?'t':'b',xf-s*.03,3,(p0+p1)/2,1.7,.84*.85);
 const h=s>0?[xf-.1,xf+.25]:[xf-.25,xf+.1];B.halang(h[0],h[1],z0,p0);B.halang(h[0],h[1],p1,z1);
 VH.lapisDinding(B,s>0?'t':'b',xf,[[z0-.061,p0-.05],[p1+.05,z1+.061]],W.kayuM,[z0-.061,z1+.061]);
 /* dinding belakang */B.kotak(Math.min(xb,xb-s*.03),Math.max(xb,xb-s*.03),c,1.0,z0,z1,r.warna,{gain:1.25});B.kotak(Math.min(xb,xb-s*.05),Math.max(xb,xb-s*.05),.98,1.04,z0,z1,W.kayu);
 for(const o of r.papan){const z=o.p[2];B.kotak(Math.min(xb,xb-s*.07),Math.max(xb,xb-s*.07),1.75-LEBAR/2-.05,1.75+LEBAR/2+.05,z-LEBAR/2-.05,z+LEBAR/2+.05,W.kayuM,{gain:1.3});tanda(B,kartu(o.k),s>0?'t':'b',xb-s*.08,1.75,z,LEBAR,LEBAR)}
 /* jalur lantai dari pintu */B.kotak(Math.min(xf+s*.12,xb-s*.1),Math.max(xf+s*.12,xb-s*.1),c,c+.012,p0,p1,r.warna,{k:'lantai'});
 /* lampu */for(const q of[2.4,5.8])for(const e of[.3,.75]){const x=xf+s*q,z=z0+(z1-z0)*e;B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3})}}

const ISI={
 jantung(B,r){ranjang(B,31.6,r.z1-.75,'x',0xc9574f);monitorTroli(B,34.4,r.z1-.5,'s');/* treadmill uji latih jantung */treadmill(B,36.3,.4);
  konsul(B,33.4,-.1,1);wastafel(B,32.2,Z0,1);lemari(B,34.2,36.6,Z0,1)},
 paru(B,r){/* bilik ukur paru */const x=35.8,z=r.z1-1.1,g=.62;B.kotak(x-g,x+g,c,c+.12,z-g,z+g,N.logam);B.kotak(x-g,x+g,c+2.1,c+2.2,z-g,z+g,N.logam);for(const a of[-g,g])for(const b of[-g,g])B.kotak(x+a-.04,x+a+.04,c+.1,c+2.1,z+b-.04,z+b+.04,N.logam);for(const[a,b,d,e]of[[-g,-g,g,-g],[g,-g,g,g],[-g,g,-g,-g]])B.poli([[x+a,c+.12,z+b],[x+d,c+.12,z+e],[x+d,c+2.1,z+e],[x+a,c+2.1,z+b]],0xcfe6ea,{k:'kaca',terang:.95});kursiTamu(B,x,z+.1,'s',0x2f62a8);B.silinder(x+.3,c+1.15,z-.25,.05,.2,0xffffff,{seg:8,rz:1.57});B.halang(x-.75,x+.75,z-.75,z+.75);
  monitorTroli(B,34.4,r.z1-.5,'s');ranjang(B,31.4,r.z1-.75,'x',0x5d8fc4);for(const q of[0,.36,.72]){const X=36.4+q;tabung(B,X,r.z0+.3,q===.36?0x2f62a8:0xf4f4ef)}B.kotak(36.2,37.3,c+.85,c+.9,r.z0+.02,r.z0+.48,N.logam);B.halang(36.2,37.4,r.z0,r.z0+.5);
  konsul(B,33.4,8.1,1);wastafel(B,32.2,r.z0,1);lemari(B,33.4,35.8,r.z0,1)},
 dalam(B,r){ranjang(B,31.6,r.z1-.75,'x',0xd9a05a);monitorTroli(B,34.4,r.z1-.5,'s');ukurBadan(B,35.8,r.z1,-1);konsul(B,33.4,16.1,1);wastafel(B,32.2,r.z0,1);lemari(B,33.4,36.4,r.z0,1)},
 kia(B,r){ranjang(B,31.6,r.z1-.75,'x',0xd986a9);usg(B,34.35,r.z1-.5,'s');/* boks bayi */for(const z of[24.6,25.9])boksBayi(B,36.4,z);
  /* timbangan bayi di atas meja */{const x=36,z=20;meja(B,x-.6,x+.6,z-.75,z-.05);B.kotak(x-.25,x+.25,c+1.01,c+1.08,z-.6,z-.2,N.putih);B.balok(x,c+1.13,z-.4,.62,.04,.36,0xdcebf0);for(const q of[-1,1])B.balok(x,c+1.17,z-.4+q*.18,.62,.1,.03,0xdcebf0,{rx:q*.4})}
  konsul(B,33.4,24.2,1);wastafel(B,32.2,r.z0,1);lemari(B,33.3,35,r.z0,1)},
 gigi(B,r){unitGigi(B,20.6,13.3);unitGigi(B,20.6,16.6);lemari(B,21.8,24,r.z1,-1);wastafel(B,20.8,r.z1,-1);B.silinder(24.2,c,11.55,.25,.6,N.putih,{seg:12});B.halang(23.9,24.5,11.2,11.9);kursiTamu(B,22.6,11.5,'u',W.tealM);B.halang(22.3,22.9,11.2,11.8);troli(B,22.6,15,0x8fcac4)},
 gizi(B,r){ukurBadan(B,20.4,r.z1,-1);ukurBadan(B,19.3,r.z1,-1);lemari(B,21.4,24.2,r.z1,-1);wastafel(B,20.4,r.z0,1);konsul(B,21.6,24.4,-1);
  /* meja peraga makanan: isi piring dan bahan pangan */{const x=22.4,z=22.3;B.kotak(x-1.1,x+1.1,c+.74,c+.8,z-.45,z+.45,W.kayuM,{gain:1.3});for(const a of[-1,.95])for(const b of[-.38,.33])B.kotak(x+a,x+a+.06,c,c+.74,z+b,z+b+.06,W.kayu);for(const q of[-.65,.1]){B.silinder(x+q,c+.8,z,.24,.025,0xffffff,{seg:18});B.bola(x+q-.09,c+.84,z+.06,.09,0xf6efdc,{sy:.5});B.bola(x+q+.1,c+.84,z+.05,.075,0x5f9a45,{sy:.6});B.bola(x+q,c+.84,z-.12,.07,0xa35a34,{sy:.55})}
   [0xd8432f,0xe8a02c,0x7fae3f,0xf0cf4a].forEach((w,i)=>B.bola(x+.62+(i%2)*.2,c+.88,z-.12+(i>>1)*.22,.085,w,{seg:8}));B.halang(x-1.15,x+1.15,z-.5,z+.5)}}};

function poli(B){
 /* selubung */
 B.kotak(17.6,38.2,0,c,-5,28,N.lantai,{k:'lantai'});B.kotak(26,29,0,c,28,28.42,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.6});
 dd(X1,38.2,Z0,Z1);dd(17.6,26.6,-5,Z0);dd(28.8,38.2,-5,Z0);dd(26.6,28.8,-5,Z0,2.6);B.kotak(25.5,29.9,2.62,2.72,Z0,Z0+.1,N.logam);papan(B,[390,720,340,119],'u',27.7,3.08,Z0+.05,1.8,.63,'tanda6');dd(17.7,26,Z1,27.4);dd(29,38.2,Z1,27.4);dd(26,29,Z1,27.4,2.9);for(const[d,e]of[[Z0,-.3],[2.3,Z1]])dd(17.7,X0,d,e);dd(17.7,X0,-.3,2.3,2.9);
 /* koridor pendek ke atrium lobi */
 B.kotak(15.8,17.8,0,c,-.3,2.3,N.lantai,{k:'lantai'});for(const[d,e]of[[-.4,-.3],[2.3,2.4]])B.kotak(15.95,17.75,c,2.9,d,e,N.dinding,{gain:1.3});B.kotak(15.95,17.75,2.9,3,-.3,2.3,0xfaf4e8,{terang:.95});papan(B,VH.PELAT.lobi,'b',X0+.03,3.24,1,2.3,.56);
 /* pintu depan sendiri, dekat tempat turun penumpang */
 for(const x of[26,29])B.kotak(x-.06+(x<27?-.06:.06),x+.06+(x<27?-.06:.06),c,2.9,27.4,28.25,N.dinding,{gain:1.3});B.kotak(26,29,2.9,3,27.4,28.3,0xfaf4e8,{terang:.95});for(const[a,b]of[[24.6,26],[29,30.4]])B.kotak(a,b,.05,2.95,28.44,28.5,W.kacaT);papan(B,VH.PELAT.poli,'u',27.5,3.5,28.44,3,.72);tanda(B,pelat(7),'s',27.5,3.25,Z1-.03,1.2,.6);
 /* dinding antarruang */
 for(const z of[3,11,19.1]){dd(30.12,X1,z,z+.12);B.halang(30,X1,z-.05,z+.17)}for(const z of[11,19.1]){dd(X0,24.88,z,z+.12);B.halang(X0,25,z-.05,z+.17)}
 for(const r of RUANG){ruang(B,r,dd);ISI[r.n](B,r)}
 /* lampu aula dan koridor */
 for(const z of[-2.5,1.5,5.5,9])for(const x of[20.5,24.5])B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});for(let z=-2.5;z<27;z+=4)B.kotak(27.2,27.8,ATAP-.04,ATAP,z-.7,z+.7,0xffffff,{terang:1.3});
 /* aula: pendaftaran, layar antrean, dan kursi tunggu */
 meja(B,18.9,25.1,-3.3,-2.6);for(const x of[20,22,24]){layar(B,x,-2.95,'s');kursiKerja(B,x,-3.8,'u')}B.halang(18.9,25.1,-4.9,-3.2);B.kotak(18.6,25.4,c,3.2,Z0,Z0+.06,W.kayuM,{gain:1.4});for(let x=18.75;x<25.4;x+=.42)B.kotak(x-.05,x+.05,c,3.2,Z0+.06,Z0+.12,W.kayu);tanda(B,pelat(6),'u',22,2.3,Z0+.14,2.4,1.2);
 for(const[z,a]of[[4.7,-1],[6.6,1],[8.9,-1]])bangku(B,21.6,z,8,a);B.kotak(19,24.4,c,c+.012,3.9,9.8,0xb9d6cf,{k:'lantai'});
 B.kotak(X0,X0+.06,1.7,3.1,5.9,7.5,W.gelap);tanda(B,ANTREAN,'b',X0+.07,2.4,6.7,1.48,1.32);B.kotak(X0,24.9,c+.75,c+.95,10.96,11,W.kayuM,{gain:1.4});for(const[d,e]of[[Z0,-.3],[2.3,11]])B.kotak(X0,X0+.04,c+.75,c+.95,d,e,W.kayuM,{gain:1.4});
 /* kisi kayu di bawah langit-langit koridor dan bangku di depan ruang poli */
 for(let z=12;z<27;z+=.6)B.kotak(26,29,3.42,3.52,z-.04,z+.04,W.kayu);
 for(const[x,z]of[[29.65,1],[29.65,9],[29.65,17],[29.65,25],[25.35,17],[25.35,25]]){B.kotak(x-.22,x+.22,c+.4,c+.47,z-1,z+1,W.kayuM,{gain:1.4});for(const q of[-.8,.8])B.kotak(x-.18,x+.18,c,c+.4,z+q-.04,z+q+.04,W.gelap);B.halang(x-.25,x+.25,z-1,z+1)}
 pot(B,18.4,-1.1,1);pot(B,18.4,3,1);pot(B,18.4,10.3,1);pot(B,25.6,10.2,1);pot(B,25.5,26.7,.8);pot(B,29.5,26.8,.8);}
VH.zonaRuang('poli',poli,BAHAN,Object.assign({aula:[17,29.9,-5,11]},...RUANG.map(r=>({[r.n]:r.s>0?[30,38.2,r.z0,r.z1]:[17,25,r.z0,r.z1]}))));
})();
