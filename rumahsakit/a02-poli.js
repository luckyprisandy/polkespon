/* AVATAR Virtual Hospital · A02.3 — Poliklinik, lantai 1 sayap timur.
   Ruang dalam: x 17,75..38,1, z -4,9..27,3, langit-langit 3,6 m. Masuk dari koridor atrium (z -0,3..2,3) atau pintu depan (x 26..29).
   Aula pendaftaran di barat laut, koridor di x 25..30, empat poli di sisi timur dan dua di sisi barat. */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,bangku,ranjang,troli,meja,layar,MONITOR,N}=VH.ALAT;
const X0=17.75,X1=38.1,Z0=-4.9,Z1=27.3,ATAP=3.6;
/* potongan atlas tanda-poli.webp */
const kartu=i=>[i%4*256,Math.floor(i/4)*256,255,255],pelat=i=>[i%4*256,768+Math.floor(i/4)*128,255,127],ANTREAN=[768,512,256,256];
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda4');
const KULIT=0x2f8f8a,KRIM=0xf1ece0;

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
function kursi(B,x,z,ar,col=W.teal){const[a,b]={u:[0,-1],s:[0,1],b:[-1,0],t:[1,0]}[ar];B.empuk(x,c+.46,z,.48,.1,.48,col);B.empuk(x+a*.25,c+.77,z+b*.25,a?.07:.46,.48,b?.07:.46,col);B.kotak(x+a*.25-.03,x+a*.25+.03,c+.42,c+.6,z+b*.25-.03,z+b*.25+.03,W.gelap);B.silinder(x,c,z,.04,.42,W.gelap,{seg:6});B.kotak(x-.22,x+.22,c,c+.04,z-.22,z+.22,W.gelap)}
/* meja konsultasi: dokter duduk di sisi dinding, dua kursi pasien di seberangnya */
function konsul(B,x,z,s){B.kotak(x-.4,x+.4,c+.72,c+.77,z-.8,z+.8,W.kayuM,{gain:1.3});for(const q of[-.74,.7])B.kotak(x-.36,x+.36,c,c+.72,z+q,z+q+.04,KRIM);layar(B,x+s*.12,z-.3,s>0?'b':'t');B.kotak(x-s*.05-.1,x-s*.05+.1,c+.77,c+.8,z+.25,z+.55,0xffffff);
 kursi(B,x+s*.85,z,s>0?'t':'b');for(const q of[-.45,.45])kursi(B,x-s*.85,z+q,s>0?'b':'t',0x5a6b70);B.halang(x-1.1,x+1.1,z-.85,z+.85)}
/* wastafel dan cermin pada dinding samping; ar = arah hadap */
function wastafel(B,x,zd,h){const z=zd+h*.28;B.kotak(x-.55,x+.55,c,c+.82,z-.26,z+.26,KRIM);B.kotak(x-.58,x+.58,c+.82,c+.87,z-.29,z+.29,W.batuT);B.silinder(x,c+.86,z,.2,.03,0xffffff,{seg:12});B.kotak(x-.02,x+.02,c+.87,c+1.12,z-h*.2-.02,z-h*.2+.02,N.logam);B.kotak(x-.02,x+.02,c+1.09,c+1.12,z-.12,z+.12,N.logam);
 B.kotak(x-.45,x+.45,c+1.25,c+2.05,zd-.02,zd+.02,0xbfd9da);B.kotak(x+.62,x+.78,c+1.2,c+1.45,zd-.06,zd+.06,0xffffff);B.halang(x-.6,x+.6,z-.3,z+.3)}
function lemari(B,x0,x1,zd,h,isi=1){const a=Math.min(zd,zd+h*.42),b=Math.max(zd,zd+h*.42),m=zd+h*.42;B.kotak(x0,x1,c,c+.85,a,b,KRIM);B.kotak(x0-.02,x1+.02,c+.85,c+.89,a-.02,b+.02,W.kayuM,{gain:1.3});
 const n=Math.round((x1-x0)/.6);for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n;B.kotak(x-.05,x+.05,c+.66,c+.69,m-.015,m+.015,W.gelap);if(i)B.kotak(x-(x1-x0)/n/2-.006,x-(x1-x0)/n/2+.006,c+.05,c+.83,m-.006,m+.006,0xb9b2a4)}
 if(isi){for(const y of[1.45,1.9])B.kotak(x0,x1,c+y,c+y+.03,Math.min(zd,zd+h*.28),Math.max(zd,zd+h*.28),W.kayuM,{gain:1.3});for(let i=0;i<n*3;i++){const x=x0+.14+i*(x1-x0-.2)/(n*3),t=.16+(i*7%5)*.03;B.kotak(x-.06,x+.06,c+(i%2?1.48:1.93),c+(i%2?1.48:1.93)+t,zd+h*.13-.05,zd+h*.13+.05,[0xffffff,W.tealM,0xd9e4e2,0xe2c58a][i%4])}}B.halang(x0,x1,a,b)}
function monitorTroli(B,x,z,ar,col=N.putih){troli(B,x,z,col);const t=ar==='s'||ar==='u';B.kotak(x-.03,x+.03,c+.98,c+1.25,z-.03,z+.03,W.gelap);B.kotak(x-(t?.27:.03),x+(t?.27:.03),c+1.22,c+1.62,z-(t?.03:.27),z+(t?.03:.27),W.gelap);const d=.035;papan(B,MONITOR,ar,x+(ar==='b'?d:ar==='t'?-d:0),c+1.42,z+(ar==='u'?d:ar==='s'?-d:0),.48,.34,'tanda3')}
/* timbangan dengan tiang pengukur tinggi */
function ukurBadan(B,x,zd,h){const z=zd+h*.35;B.kotak(x-.25,x+.25,c,c+.08,z-.25,z+.25,W.gelap);B.kotak(x-.04,x+.04,c+.08,c+2.1,zd+h*.05-.03,zd+h*.05+.03,N.putih);for(let i=0;i<12;i++)B.kotak(x-.04,x+(i%2?0:.03),c+1+i*.08,c+1.012+i*.08,zd+h*.085-.005,zd+h*.085+.005,W.gelap);B.kotak(x-.1,x+.1,c+1.72,c+1.76,Math.min(zd,z),Math.max(zd,z),W.tealM);B.kotak(x-.14,x+.14,c+1.05,c+1.22,zd+h*.09-.02,zd+h*.09+.02,W.gelap);B.halang(x-.3,x+.3,z-.35,z+.35)}

/* unit gigi: kursi rebah, lampu, meja alat, mangkuk kumur. Kepala ke arah dinding belakang (-x) */
function unitGigi(B,x,z){const k=(a,y,l,t,w,rz=0,col=KULIT)=>B.empuk(x+a,c+y,z,l,t,w,col,{rz,r:.045});
 B.kotak(x-.35,x+.4,c,c+.1,z-.3,z+.3,N.putih);B.kotak(x-.12,x+.15,c+.1,c+.45,z-.16,z+.16,N.putih);k(.1,.54,.62,.13,.56);k(-.52,.72,.82,.12,.54,-.5);k(-1.02,.99,.3,.1,.3,-.5);k(.75,.47,.78,.1,.48,-.16);k(1.12,.43,.1,.2,.46,0,W.gelap);for(const s of[-1,1])B.kotak(x-.3,x+.2,c+.76,c+.8,z+s*.36-.04,z+s*.36+.04,W.gelap);
 B.silinder(x-.5,c,z+.78,.17,.92,N.putih,{seg:10});B.silinder(x-.5,c+.92,z+.78,.17,.06,0xdfeef0,{seg:12,r2:.21});B.silinder(x-.5,c,z+.95,.04,2.05,N.putih,{seg:8});B.balok(x-.5,c+2.02,z+.55,.05,.05,.85,N.putih);B.balok(x-.62,c+1.9,z+.16,.34,.09,.2,N.putih,{rz:.3});B.balok(x-.63,c+1.845,z+.16,.26,.02,.14,0xfff6dc,{rz:.3,terang:1.3});
 B.balok(x+.05,c+1.25,z-.5,.05,.05,.9,N.logam);B.kotak(x-.18,x+.34,c+1,c+1.04,z-.3,z+.05,N.logam);for(let i=0;i<4;i++)B.balok(x-.1+i*.11,c+1.09,z-.12,.02,.02,.2,i%2?W.tealM:0xe8eeee,{rx:.4});B.silinder(x+.05,c,z-.95,.035,1.27,N.logam,{seg:6});B.kotak(x-.1,x+.2,c,c+.05,z-1.1,z-.8,W.gelap);
 B.silinder(x-1.25,c+.5,z-.6,.2,.08,KULIT,{seg:12});B.silinder(x-1.25,c,z-.6,.03,.5,N.logam,{seg:6});B.silinder(x-1.25,c,z-.6,.22,.04,W.gelap,{seg:8});B.halang(x-1.5,x+1.2,z-1.1,z+1)}

/* dinding depan dengan pintu, jendela kaca, pelat nama, serta dinding belakang bersemu warna poli */
function ruang(B,r,dd){const s=r.s,xf=s>0?30:25,a=Math.min(xf,xf+s*.12),b=a+.12,z0=r.z0,z1=r.z1,p0=z0+.7,p1=p0+1.8,k0=p1+.7,k1=z1-1.2,xb=s>0?X1:X0;
 dd(a,b,z0,p0);dd(a,b,p1,k0);dd(a,b,k1,z1);dd(a,b,p0,p1,2.5);dd(a,b,k0,k1,2.5);dd(a,b,k0,k1,c,1);
 B.poli([[xf+s*.06,1,k0],[xf+s*.06,1,k1],[xf+s*.06,2.5,k1],[xf+s*.06,2.5,k0]],0xd9eeec,{k:'kaca',terang:.95});for(const[d,e,f,g]of[[k0,k1,.97,1.03],[k0,k1,2.46,2.52]])B.kotak(a-.03,b+.03,f,g,d,e,W.kayu);for(const z of[k0,(k0+k1)/2,k1])B.kotak(a-.02,b+.02,1,2.5,z-.035,z+.035,W.kayu);
 for(const z of[p0,p1])B.kotak(a-.03,b+.03,c,2.55,z-.05,z+.05,W.kayu);B.kotak(a-.03,b+.03,2.47,2.55,p0,p1,W.kayu);
 /* daun pintu terbuka ke dalam */B.kotak(Math.min(b,b+s*1.2),Math.max(b,b+s*1.2),c+.02,2.45,p0-.08,p0-.03,W.kayuM,{gain:1.3});if(s<0)B.kotak(a-1.2,a,c+.02,2.45,p0-.08,p0-.03,W.kayuM,{gain:1.3});
 tanda(B,pelat(r.pelat),s>0?'t':'b',xf-s*.03,3,(p0+p1)/2,1.7,.84*.85);
 const h=s>0?[xf-.1,xf+.25]:[xf-.25,xf+.1];B.halang(h[0],h[1],z0,p0);B.halang(h[0],h[1],p1,z1);
 /* dinding belakang */B.kotak(Math.min(xb,xb-s*.03),Math.max(xb,xb-s*.03),c,1.0,z0,z1,r.warna,{gain:1.25});B.kotak(Math.min(xb,xb-s*.05),Math.max(xb,xb-s*.05),.98,1.04,z0,z1,W.kayu);
 for(const o of r.papan){const z=o.p[2];B.kotak(Math.min(xb,xb-s*.07),Math.max(xb,xb-s*.07),1.75-LEBAR/2-.05,1.75+LEBAR/2+.05,z-LEBAR/2-.05,z+LEBAR/2+.05,W.kayuM,{gain:1.3});tanda(B,kartu(o.k),s>0?'t':'b',xb-s*.08,1.75,z,LEBAR,LEBAR)}
 /* jalur lantai dari pintu */B.kotak(Math.min(xf+s*.12,xb-s*.1),Math.max(xf+s*.12,xb-s*.1),c,c+.012,p0,p1,r.warna,{k:'lantai'});
 /* lampu */for(const q of[2.4,5.8])for(const e of[.3,.75]){const x=xf+s*q,z=z0+(z1-z0)*e;B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3})}}

const ISI={
 jantung(B,r){ranjang(B,31.6,r.z1-.75,'x',0xc9574f);monitorTroli(B,34.4,r.z1-.5,'s');/* treadmill uji latih jantung */const x=36.3,z=.4;B.kotak(x-.95,x+.95,c,c+.2,z-.42,z+.42,W.gelap);B.kotak(x-.85,x+.8,c+.2,c+.215,z-.28,z+.28,0x4b5457);for(const q of[-.4,.4]){B.balok(x+.8,c+.75,z+q,.06,1.15,.06,N.logam,{rz:-.12});B.kotak(x-.05,x+.88,c+1.05,c+1.1,z+q-.03,z+q+.03,W.gelap)}B.balok(x+.92,c+1.38,z,.07,.32,.8,W.gelap,{rz:-.3});papan(B,MONITOR,'t',x+.84,c+1.4,z,.5,.22,'tanda3');B.halang(x-1,x+1.05,z-.5,z+.5);
  konsul(B,33.4,-.1,1);wastafel(B,32.2,Z0,1);lemari(B,34.2,36.6,Z0,1)},
 paru(B,r){/* bilik ukur paru */const x=35.8,z=r.z1-1.1,g=.62;B.kotak(x-g,x+g,c,c+.12,z-g,z+g,N.logam);B.kotak(x-g,x+g,c+2.1,c+2.2,z-g,z+g,N.logam);for(const a of[-g,g])for(const b of[-g,g])B.kotak(x+a-.04,x+a+.04,c+.1,c+2.1,z+b-.04,z+b+.04,N.logam);for(const[a,b,d,e]of[[-g,-g,g,-g],[g,-g,g,g],[-g,g,-g,-g]])B.poli([[x+a,c+.12,z+b],[x+d,c+.12,z+e],[x+d,c+2.1,z+e],[x+a,c+2.1,z+b]],0xcfe6ea,{k:'kaca',terang:.95});kursi(B,x,z+.1,'s',0x2f62a8);B.silinder(x+.3,c+1.15,z-.25,.05,.2,0xffffff,{seg:8,rz:1.57});B.halang(x-.75,x+.75,z-.75,z+.75);
  monitorTroli(B,34.4,r.z1-.5,'s');ranjang(B,31.4,r.z1-.75,'x',0x5d8fc4);for(const q of[0,.36,.72]){const X=36.4+q;B.silinder(X,c,r.z0+.3,.14,1.25,q===.36?0x2f62a8:0xf4f4ef,{seg:10});B.silinder(X,c+1.25,r.z0+.3,.13,.12,0xf4f4ef,{seg:10,r2:.05});B.kotak(X-.05,X+.05,c+1.36,c+1.46,r.z0+.25,r.z0+.35,N.logam)}B.kotak(36.2,37.3,c+.85,c+.9,r.z0+.02,r.z0+.48,N.logam);B.halang(36.2,37.4,r.z0,r.z0+.5);
  konsul(B,33.4,8.1,1);wastafel(B,32.2,r.z0,1);lemari(B,33.4,35.8,r.z0,1)},
 dalam(B,r){ranjang(B,31.6,r.z1-.75,'x',0xd9a05a);monitorTroli(B,34.4,r.z1-.5,'s');ukurBadan(B,35.8,r.z1,-1);konsul(B,33.4,16.1,1);wastafel(B,32.2,r.z0,1);lemari(B,33.4,36.4,r.z0,1)},
 kia(B,r){ranjang(B,31.6,r.z1-.75,'x',0xd986a9);monitorTroli(B,34.4,r.z1-.5,'s',0xf3dbe6);/* boks bayi */for(const z of[24.6,25.9]){const x=36.4;B.kotak(x-.42,x+.42,c+.5,c+.75,z-.27,z+.27,N.putih);B.kotak(x-.38,x+.38,c+.75,c+.83,z-.23,z+.23,0xf3c9d9);for(const q of[-.28,.28])B.poli([[x-.42,c+.75,z+q],[x+.42,c+.75,z+q],[x+.42,c+1.05,z+q],[x-.42,c+1.05,z+q]],0xdcf0f2,{k:'kaca',terang:.95});for(const a of[-.38,.38])for(const b of[-.23,.23])B.kotak(x+a-.02,x+a+.02,c,c+.5,z+b-.02,z+b+.02,N.logam);B.halang(x-.45,x+.45,z-.3,z+.3)}
  /* timbangan bayi di atas meja */{const x=36,z=20;meja(B,x-.6,x+.6,z-.75,z-.05);B.kotak(x-.25,x+.25,c+1.01,c+1.08,z-.6,z-.2,N.putih);B.balok(x,c+1.13,z-.4,.62,.04,.36,0xdcebf0);for(const q of[-1,1])B.balok(x,c+1.17,z-.4+q*.18,.62,.1,.03,0xdcebf0,{rx:q*.4})}
  konsul(B,33.4,24.2,1);wastafel(B,32.2,r.z0,1);lemari(B,33.3,35,r.z0,1)},
 gigi(B,r){unitGigi(B,20.6,13.3);unitGigi(B,20.6,16.6);lemari(B,21.8,24,r.z1,-1);wastafel(B,20.8,r.z1,-1);B.silinder(24.2,c,11.55,.25,.6,N.putih,{seg:12});B.halang(23.9,24.5,11.2,11.9);kursi(B,22.6,11.5,'u',W.tealM);B.halang(22.3,22.9,11.2,11.8);troli(B,22.6,15,0x8fcac4)},
 gizi(B,r){ukurBadan(B,20.4,r.z1,-1);ukurBadan(B,19.3,r.z1,-1);lemari(B,21.4,24.2,r.z1,-1);wastafel(B,20.4,r.z0,1);konsul(B,21.6,24.4,-1);
  /* meja peraga makanan: isi piring dan bahan pangan */{const x=22.4,z=22.3;B.kotak(x-1.1,x+1.1,c+.74,c+.8,z-.45,z+.45,W.kayuM,{gain:1.3});for(const a of[-1,.95])for(const b of[-.38,.33])B.kotak(x+a,x+a+.06,c,c+.74,z+b,z+b+.06,W.kayu);for(const q of[-.65,.1]){B.silinder(x+q,c+.8,z,.24,.025,0xffffff,{seg:18});B.bola(x+q-.09,c+.84,z+.06,.09,0xf6efdc,{sy:.5});B.bola(x+q+.1,c+.84,z+.05,.075,0x5f9a45,{sy:.6});B.bola(x+q,c+.84,z-.12,.07,0xa35a34,{sy:.55})}
   [0xd8432f,0xe8a02c,0x7fae3f,0xf0cf4a].forEach((w,i)=>B.bola(x+.62+(i%2)*.2,c+.88,z-.12+(i>>1)*.22,.085,w,{seg:8}));B.halang(x-1.15,x+1.15,z-.5,z+.5)}}};

function poli(){const B=new VH.Zona('poli',BAHAN);B.dalam=true;
 /* selubung */
 B.kotak(17.6,38.2,0,c,-5,28,N.lantai,{k:'lantai'});B.kotak(26,29,0,c,28,28.42,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.6});
 dd(X1,38.2,Z0,Z1);dd(17.6,38.2,-5,Z0);dd(17.7,26,Z1,27.4);dd(29,38.2,Z1,27.4);dd(26,29,Z1,27.4,2.9);for(const[d,e]of[[Z0,-.3],[2.3,Z1]])dd(17.7,X0,d,e);dd(17.7,X0,-.3,2.3,2.9);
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
 meja(B,18.9,25.1,-3.3,-2.6);for(const x of[20,22,24]){layar(B,x,-2.95,'s');kursi(B,x,-3.8,'u')}B.halang(18.9,25.1,-4.9,-3.2);B.kotak(18.6,25.4,c,3.2,Z0,Z0+.06,W.kayuM,{gain:1.4});for(let x=18.75;x<25.4;x+=.42)B.kotak(x-.05,x+.05,c,3.2,Z0+.06,Z0+.12,W.kayu);tanda(B,pelat(6),'u',22,2.3,Z0+.14,2.4,1.2);
 for(const[z,a]of[[4.7,-1],[6.6,1],[8.9,-1]])bangku(B,21.6,z,8,a);B.kotak(19,24.4,c,c+.012,3.9,9.8,0xb9d6cf,{k:'lantai'});
 B.kotak(X0,X0+.06,1.7,3.1,5.9,7.5,W.gelap);tanda(B,ANTREAN,'b',X0+.07,2.4,6.7,1.48,1.32);B.kotak(X0,24.9,c+.75,c+.95,10.96,11,W.kayuM,{gain:1.4});for(const[d,e]of[[Z0,-.3],[2.3,11]])B.kotak(X0,X0+.04,c+.75,c+.95,d,e,W.kayuM,{gain:1.4});
 /* kisi kayu di bawah langit-langit koridor dan bangku di depan ruang poli */
 for(let z=12;z<27;z+=.6)B.kotak(26,29,3.42,3.52,z-.04,z+.04,W.kayu);
 for(const[x,z]of[[29.65,1],[29.65,9],[29.65,17],[29.65,25],[25.35,17],[25.35,25]]){B.kotak(x-.22,x+.22,c+.4,c+.47,z-1,z+1,W.kayuM,{gain:1.4});for(const q of[-.8,.8])B.kotak(x-.18,x+.18,c,c+.4,z+q-.04,z+q+.04,W.gelap);B.halang(x-.25,x+.25,z-1,z+1)}
 pot(B,18.4,-1.1,1);pot(B,18.4,3,1);pot(B,18.4,10.3,1);pot(B,25.6,10.2,1);pot(B,27.5,-4.2,1);pot(B,25.5,26.7,.8);pot(B,29.5,26.8,.8);
 return B}
VH.MODUL_ZONA.poli=poli;
})();
