/* AVATAR Virtual Hospital · A05.1 — Lantai 5: lobi lift, skill lab, dan ruang alat simulasi di sayap timur.
   Lantai ini mundur di bawah atap, jadi sayapnya berakhir di |x| = 37,4. Stasiun OSCE di sayap barat ada di a05-osce.js.
   Virtual classroom, debriefing, IPE Center, dan galeri anatomi dibangun pada tahap berikutnya; pintunya diberi keterangan. */
(function(){
const VH=window.VH;VH.mulaiLantai(5);
const {W,D,BAHAN,L0:c,papan,rumpun,pot,bangku,N,Alat,ranjang,monitorPasien,tiangInfus,kursiBundar,troli,wastafel,defib}=VH.ALAT,{titik,halang,sekatX,lemari,lis,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH}=VH.ALAT2,PI=Math.PI;
const X0=17.75,X1=37.4,Z0=-11.85,Z1=9.9,ATAP=3.6,KU=-.42,KS=2.42,KULIT=0xd9a37f,BAJU=0x9cc4d6;
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda11'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119];
const dinding=B=>(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85}),lampu=B=>(x,z,p=0)=>B.kotak(x-(p?.3:.6),x+(p?.3:.6),ATAP-.04,ATAP,z-(p?.7:.3),z+(p?.7:.3),0xffffff,{terang:1.3});

/* ---- manekin latihan ---- */
/* telentang, kepala di -z lokal, puncak kepala di z; o.tubuh: hanya kepala dan badan (RJP), o.hamil: perut hamil */
function manekin(A,x,y,z,o={}){const bola=VH.geo('kepala',()=>new THREE.SphereGeometry(1,12,9)),kecil=VH.geo('bulat-kecil',()=>new THREE.SphereGeometry(1,8,6)),w=o.baju||BAJU,T=(a,b,d,r,h,q,col=KULIT,m={})=>A.s(x+a,y+b,z+d,r,h,col,Object.assign({rx:PI/2,r2:q,seg:9},m));
 A.m(bola,x,y+.105,z+.12,.078,.1,.115,KULIT);A.m(kecil,x,y+.205,z+.135,.013,.02,.018,KULIT);for(const s of[-1,1]){A.k(x+s*.03,y+.194,z+.105,.028,.006,.008,0x3a2a22);A.m(kecil,x+s*.08,y+.1,z+.13,.012,.02,.03,KULIT)}A.k(x,y+.196,z+.175,.04,.005,.009,0xa85a4a);
 T(0,.095,.26,.05,.12,.052);A.b(x,y+.105,z+.56,.38,.2,.54,w,{r:.085});for(const s of[-1,1])A.m(bola,x+s*.2,y+.1,z+.36,.07,.07,.075,w);
 if(o.hamil)A.m(VH.geo('bola-besar',()=>new THREE.SphereGeometry(1,20,14)),x,y+.17,z+.66,.17,.17,.21,KULIT);
 if(o.tubuh){A.k(x,y+.208,z+.52,.05,.004,.05,0xf4f4ef);return}
 A.b(x,y+.09,z+.9,.35,.17,.24,o.hamil?0xc98aa4:w,{r:.07});
 for(const s of[-1,1]){T(s*.095,.085,1.2,.06,.46,.078);T(s*.095,.075,1.6,.042,.38,.055);A.b(x+s*.095,y+.1,z+1.81,.075,.2,.075,KULIT,{r:.035});
  T(s*.25,.075,.55,.036,.32,.043,KULIT,{ry:s*-.06});T(s*.265,.065,.84,.026,.26,.034);A.b(x+s*.268,y+.06,z+1.02,.07,.035,.15,KULIT,{r:.016})}}
/* lengan latihan infus dan ambil darah: bantalan, lengan, pembuluh, selang, dan botol darah tiruan */
function lengan(B,x,z,ry,y=.77){const A=new Alat(B,x,z,ry,c+y);A.b(0,.02,0,.24,.04,.72,0x2f5f86,{r:.018});A.s(0,.085,-.1,.04,.4,KULIT,{rx:PI/2,r2:.05,seg:12});A.s(0,.08,.18,.028,.18,KULIT,{rx:PI/2,r2:.04,seg:12});A.b(0,.07,.32,.085,.035,.13,KULIT,{r:.017});for(let i=0;i<4;i++)A.s(-.03+i*.02,.068,.42,.0095,.09,KULIT,{rx:PI/2,seg:6});
 A.p([[-.01,.122,-.16],[.006,.118,.02],[-.004,.108,.16]],.005,0x4f6fae,{n:8});A.p([[0,.09,-.3],[.05,.06,-.36],[.16,.02,-.3],[.2,.04,-.1]],.006,0xb8323a,{n:9});A.l(.2,0,-.08,[[0,0],[.035,0],[.037,.1],[.018,.13],[.018,.15],[0,.15]],0xb8323a,{seg:12});A.e(0,.128,.05,.05,.006,.04,0xf4f6f4,{r:.002})}
/* kepala latihan jalan napas pada papan, dengan laringoskop dan pipa */
function kepalaNapas(B,x,z,ry,y=.77){const A=new Alat(B,x,z,ry,c+y),b=VH.geo('kepala',()=>new THREE.SphereGeometry(1,12,9));A.b(0,.015,.1,.34,.03,.62,0xe4e8e6,{r:.012});A.m(b,0,.12,-.08,.08,.1,.115,KULIT,{rx:-.25});A.k(0,.21,-.01,.045,.012,.02,0x7a2f2c);A.s(0,.09,.08,.05,.14,KULIT,{rx:PI/2,seg:12});A.b(0,.08,.24,.3,.13,.2,KULIT,{r:.055});for(const s of[-1,1])A.b(s*.075,.07,.38,.12,.09,.13,0xd98a86,{r:.045});A.p([[0,.2,-.02],[0,.28,.02],[.03,.36,.1]],.009,0xe8f4f6,{n:7});A.b(.035,.38,.115,.035,.03,.04,0x3f7fc0,{r:.01});
 A.s(.25,.03,.05,.014,.14,N.logam,Object.assign({rx:PI/2,seg:8},KROM));A.p([[.25,.03,-.02],[.25,.08,-.05],[.25,.1,-.14]],.007,N.logam,Object.assign({n:7},KROM))}
/* meja latihan berkaki logam, permukaan pada y 0,77 */
function mejaLatih(B,x,z,w,d,ry=0){const A=new Alat(B,x,z,ry);A.b(0,.75,0,w,.04,d,KRIM,{r:.014});for(const a of[-w/2+.06,w/2-.06])for(const s of[-d/2+.06,d/2-.06])A.s(a,.365,s,.02,.73,N.logam,Object.assign({seg:6},KROM));A.e(0,.2,-d/2+.06,w-.12,.025,.025,N.logam,Object.assign({r:.008},KROM));halang(A,B,-w/2,w/2,-d/2,d/2);return A}
/* dua daun pintu tertutup pada dinding di z, menghadap arah s */
function pintuTutup(B,x,z,s,i){const K=(a,b,y0,y1,t,w,o)=>B.kotak(a,b,y0,y1,Math.min(z,z+s*t),Math.max(z,z+s*t),w,o);K(x-.95,x+.95,c,2.5,.05,0x8a9496,{gain:1.2});K(x-.012,x+.012,c,2.5,.06,GELAP);for(const q of[-.48,.48])K(x+q-.28,x+q+.28,1.3,2.15,.06,0xdff0ef,{terang:.75});for(const q of[-1,1])K(x+q-.05,x+q+.05,c,2.6,.09,W.kayu);K(x-1.05,x+1.05,2.5,2.6,.09,W.kayu);tanda(B,pelat(i),s>0?'u':'s',x,2.98,z+s*.03,1.55,.54)}
/* dinding ujung sayap berjendela di |x| = X1: jendela = [z awal, z akhir] */
function luar(B,dd,s,z0,z1,jendela){const a=s>0?X1:-X1-.2,b=a+.2,m=s*(X1+.1);let z=z0;for(const[p,q]of jendela){dd(a,b,z,p);dd(a,b,p,q,c,1.05);dd(a,b,p,q,2.75);B.poli([[m,1.05,q],[m,1.05,p],[m,2.75,p],[m,2.75,q]],0xd9eeec,{k:'kaca',terang:1});B.kotak(Math.min(s*(X1-.08),s*(X1+.2)),Math.max(s*(X1-.08),s*(X1+.2)),1.0,1.06,p,q,W.kayuM,{gain:1.3});for(const e of[p,(p+q)/2,q])B.kotak(m-.045,m+.045,1.05,2.75,e-.035,e+.035,N.logam);z=q}dd(a,b,z,z1);B.halang(s>0?X1:-X1-1,s>0?X1+1:-X1,z0,z1);
 /* tepi tanaman di atap lantai 4, di luar jendela */B.kotak(Math.min(s*38.5,s*39.9),Math.max(s*38.5,s*39.9),-.4,.95,z0,z1,W.hijau)}
/* kulit sayap: s = 1 timur, -1 barat */
function kulit(B,s,utara,selatan,warna,jendela,i){const dd=dinding(B),nyala=lampu(B),M=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)],h=(a,b,d,e)=>B.halang(...M(a,b),d,e);
 B.kotak(...M(15.8,X1+.2),.02,c,-11.95,9.95,N.lantai,{k:'lantai'});B.kotak(...M(X0,X1),ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});B.kotak(...M(15.9,X0),2.6,2.7,-.3,2.3,0xfaf4e8,{terang:.95});for(const[p,q]of[[-.42,-.3],[2.3,2.42]])dd(...M(16,X0),p,q,c,2.7);h(15.7,X0+.1,-.6,-.25);h(15.7,X0+.1,2.25,2.6);
 dd(...M(17.6,X0),-11.9,-.3);dd(...M(17.6,X0),2.3,Z1);dd(...M(17.6,X0),-.3,2.3,2.6);h(17,X0,-12,-.3);h(17,X0,2.3,10);dd(...M(17.6,X1+.2),-12,Z0);h(17,39,-12.5,-11.8);dd(...M(17.6,X1+.2),Z1,10.05);h(17,39,9.85,10.5);luar(B,dd,s,-11.9,Z1,jendela);
 sekatX(B,dd,KU,-1,...M(X0,X1),utara);sekatX(B,dd,KS,1,...M(X0,X1),selatan);for(let x=20;x<37;x+=4)nyala(s*x,1);B.kotak(...M(X0,X1-.6),c,c+.012,.85,1.03,warna);tanda(B,pelat(9),s>0?'b':'t',s*(X0+.03),3.08,1,1.55,.54);pot(B,s*(X1-.5),1.95,.8);return{dd,nyala}}

/* ---- lobi lift: teras kaca di puncak gedung, menghadap halaman ---- */
function lobi(B){const dd=dinding(B),nyala=lampu(B),ZK=3.9;B.kotak(-16,16,.02,c,-4,4,N.lantai,{k:'lantai'});B.kotak(-15.8,15.8,ATAP,ATAP+.1,-3.9,4.1,0xfcfaf4,{k:'plafon',gain:3});
 for(const s of[-1,1])B.kotak(Math.min(s,s*15.8),Math.max(s,s*15.8),c,ATAP,-4,-3.88,W.kayuM,{gain:1.5});B.kotak(-1,1,2.5,ATAP,-4,-3.88,W.kayuM,{gain:1.5});for(let x=-15.4;x<15.6;x+=.55)if(Math.abs(x)>5.4)B.kotak(x-.05,x+.05,c,ATAP,-3.88,-3.83,W.kayu);for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,-3.9,-3.82,W.gelap);B.kotak(-1.08,1.08,2.5,2.62,-3.9,-3.82,W.gelap);
 for(const x of[-3.4,3.4]){B.kotak(x-1.05,x+1.05,c,2.65,-3.88,-3.82,W.gelap);for(const q of[-.46,.46])B.kotak(x+q-.44,x+q+.44,c+.02,2.5,-3.82,-3.79,0xb9c0c2);B.kotak(x-.3,x+.3,2.72,2.86,-3.88,-3.83,W.lime,{terang:1})}for(const x of[-2.1,1.4])B.kotak(x-.07,x+.07,1.1,1.4,-3.88,-3.84,0xdfe6e6);papan(B,VH.PAPAN_LIFT.pelat(5),'u',0,3.22,-3.81,1.55,.54,'tanda7');
 /* tirai kaca selatan dengan pegangan kayu */
 B.poli([[-15.8,c,ZK],[15.8,c,ZK],[15.8,3.35,ZK],[-15.8,3.35,ZK]],0xd9eeec,{k:'kaca',terang:1});B.kotak(-15.8,15.8,3.35,ATAP,ZK-.1,ZK+.12,W.kayuM,{gain:1.4});B.kotak(-15.8,15.8,c,c+.1,ZK-.06,ZK+.08,W.gelap);for(let i=0;i<=12;i++){const x=-15.8+i*2.6333;B.kotak(x-.05,x+.05,c,3.35,ZK-.07,ZK+.09,W.gelap)}B.kotak(-15.8,15.8,c+1.0,c+1.06,ZK-.2,ZK-.12,W.kayuM,{gain:1.4});B.halang(-16.5,16.5,3.6,4.8);
 for(const s of[-1,1]){const a=s<0?-16:15.8;for(const[p,q]of[[-4,-.3],[2.3,4]])dd(a,a+.2,p,q);dd(a,a+.2,-.3,2.3,2.6);B.halang(s<0?-17:15.7,s<0?-15.7:17,-4,-.3);B.halang(s<0?-17:15.7,s<0?-15.7:17,2.3,4.3)}tanda(B,pelat(0),'t',15.77,3.05,1,1.9,.66);tanda(B,pelat(1),'b',-15.77,3.05,1,1.9,.66);
 /* papan arah tergantung di plafon */
 B.kotak(-2.75,2.75,2.72,3.5,2.3,2.38,W.kayuM,{gain:1.3});tanda(B,[0,948,584,76],'s',0,3.11,2.285,5.3,.69);for(const x of[-2.3,2.3])B.kotak(x-.02,x+.02,3.5,ATAP,2.32,2.36,W.gelap);
 B.kotak(-.18,.18,c,c+.012,-3.6,.85,0xd9b23c);B.kotak(-.18,15.8,c,c+.012,.85,1.03,0x1ca69c);B.kotak(-15.8,-.18,c,c+.012,.85,1.03,0x3f7fb8);
 for(const x of[-12,-6,0,6,12]){nyala(x,-1.6);nyala(x,1.4)}for(const x of[-10.6,-6.6,6.6,10.6])bangku(B,x,2.7,4,1);for(const x of[-13.6,-3.8,3.8,13.6])pot(B,x,3,.9);pot(B,-15.1,-3.2,1);pot(B,15.1,-3.2,1);
 /* di luar kaca: taman atap, atap lobi depan jauh di bawah, dan kedua sayap */
 B.kotak(-16,16,-.5,.02,4.1,6.3,0xe9e4d8);B.kotak(-15.6,15.6,.02,.42,4.7,6.1,W.hijau);for(let x=-14;x<=14;x+=4)rumpun(B,x,.35,5.4,2.4,1.1,D.perdu,x);
 B.kotak(-6.6,16,-13.6,-12.9,6.4,30.6,W.atap);B.kotak(-5.6,15,-12.9,-12.3,7.5,26.5,W.hijau);B.kotak(0,29,-12.4,-11.6,30.6,46,W.atap);
 for(const s of[-1,1]){const K=(p,q,...r)=>B.kotak(Math.min(s*p,s*q),Math.max(s*p,s*q),...r);K(16.3,40,-18,-.4,6.3,25.8,W.kaca);for(let n=0;n<5;n++)K(16.1,40.1,n*4.5-18.35,n*4.5-17.25-(n>3?.75:0),n>3?10.1:6.3,26.2,W.putih);K(18.6,37.4,.3,4.4,10.2,26,W.kaca);K(18.2,37.8,4.4,5.4,10.1,26.4,W.atap);K(16.3,17.5,.4,1.2,6.4,25.6,W.hijau);K(17.5,17.58,0,3.7,4.3,10.1,W.kaca)}}

/* ---- skill lab dan ruang alat simulasi ---- */
const RANJANG=[20.6,24.6,28.6,32.6],MATRAS=[21.4,23.7,26],Zm=-4.1;
function timur(B){const{dd,nyala}=kulit(B,1,[['pintu',19.2,21],['kaca',23,28.8],['kaca',30.4,36.4]],[['pintu',18.6,20.4],['kaca',21,23.6]],0x1ca69c,[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1]],0);
 tanda(B,pelat(0),'u',20.1,2.98,KU+.03,1.55,.54);tanda(B,pelat(2),'s',19.5,2.98,KS-.03,1.55,.54);pintuTutup(B,27.4,KS,-1,5);pintuTutup(B,33.4,KS,-1,6);bangku(B,30.4,1.95,3,-1);
 /* empat ranjang latihan di dinding utara */
 lis(B,X0,X1,Z0,Z0+.04,0xb9d8d2);RANJANG.forEach((x,i)=>{ranjang(B,x,Z0+.2,'z',0xe6ecea,.03);const A=new Alat(B,x,Z0+.2);manekin(A,0,.69,.16,{hamil:i===2,baju:[BAJU,0xa9c79a,0xe3b7c9,0xd8c59a][i]});
  const P=new Alat(B,x,Z0+.04);P.b(0,1.45,.03,2.3,.24,.06,W.kayuM,{r:.02});[[-.85,0x3f8f4a],[-.68,0xd9b23c],[-.51,0x2f62a8]].forEach(([a,w])=>P.s(a,1.45,.075,.034,.03,w,{rx:PI/2,seg:12}));P.p([[.75,1.7,.03],[.75,1.8,.12],[.75,1.92,.16]],.02,ABU,{n:5});monitorPasien(B,x+.75,2.06,Z0+.31,'u',.46,{kabel:1});if(i===1)tiangInfus(B,x-.85,Z0+.7,.3);if(i<3)B.kotak(x+1.96,x+2.04,c,2.1,Z0+.04,Z0+1.9,0xdfe9e6,{gain:1.2});B.halang(x+1.9,x+2.1,Z0,i<3?Z0+1.95:Z0)});
 troli(B,RANJANG[0]+1.1,Z0+1.4,W.tealM);troli(B,RANJANG[3]+1.15,Z0+1.4,0xc9584a);{/* baki perawatan luka */const x=RANJANG[1]+1.15,A=mejaLatih(B,x,Z0+1.3,.7,.46);A.e(0,.785,0,.56,.02,.34,N.logam,Object.assign({r:.006},KROM));A.l(-.15,.795,.04,[[0,0],[.05,0],[.08,.05],[.075,.05],[.045,.01],[0,.008]],N.logam,Object.assign({seg:14},KROM));A.b(.05,.815,-.05,.12,.03,.1,0xffffff,{r:.01});for(let j=0;j<3;j++)A.e(.15+j*.03,.8,.05,.008,.006,.15,N.logam,Object.assign({r:.002},KROM))}
 {/* ranjang ketiga: pita ukur dan doppler */const A=mejaLatih(B,RANJANG[2]+1.15,Z0+1.3,.7,.46);A.b(-.1,.8,0,.12,.06,.2,PUTIH,{r:.02});A.p([[-.1,.83,.08],[.05,.86,.14],[.15,.79,.05]],.006,GELAP,{n:7});A.s(.16,.79,.02,.018,.1,0xc98aa4,{rx:PI/2,seg:10});A.l(.2,.775,-.12,[[.02,0],[.045,0],[.045,.02],[.02,.02]],0xf0d25a,{seg:16})}
 for(const x of RANJANG)kursiBundar(B,x-1.05,Z0+1.7,W.tealM);
 /* area bantuan hidup dasar: tiga manekin RJP di atas matras, masing-masing dengan AED latihan */
 B.kotak(20.3,27.1,c,c+.012,-5.5,-2.7,0x2f7f78);MATRAS.forEach((x,i)=>{const A=new Alat(B,x,Zm-.75);A.b(0,.035,.75,1.0,.05,1.75,0x3a6ea5,{r:.02});manekin(A,0,.06,.35,{tubuh:1,baju:[0xc9584a,0x3f7fc0,0x4f9a5a][i]});for(const s of[-1,1])A.b(s*.62,.05,1.0,.34,.07,.42,0x2a3a40,{r:.03});defib(B,x+.72,.012,Zm-.35,'u');halang(A,B,-.42,.42,.1,1.5)});
 papan(B,[341,330,340,329],'b',X0+.06,1.75,-4.1,1.9,1.84,'tanda3');B.kotak(X0,X0+.05,.75,2.75,-5.15,-3.05,W.kayuM,{gain:1.3});papan(B,[0,370,255,255],'b',X0+.06,1.75,-8.3,1.7,1.7,'tanda8');B.kotak(X0,X0+.05,.85,2.65,-9.2,-7.4,W.kayuM,{gain:1.3});tanda(B,[588,948,435,75],'b',X0+.04,3.05,-4.1,2.3,.4);
 /* dua meja latihan: lengan infus serta jalan napas */
 mejaLatih(B,30.4,-4.2,2.6,1.1);for(const x of[29.6,30.4,31.2])lengan(B,x,-4.2,0);mejaLatih(B,34.4,-4.2,2.6,1.1);for(const x of[33.7,35.0])kepalaNapas(B,x,-4.25,0);for(const x of[29.6,31.2,33.7,35])kursiBundar(B,x,-3.0,0x4f7fa8);for(const[x,i]of[[30.4,10],[34.4,11]]){const A=new Alat(B,x,-4.72,0,c+.77);A.e(0,.13,0,.72,.26,.02,W.kayuM,{r:.006});tanda(B,pelat(i),'u',x,c+.9,-4.705,.66,.23)}
 wastafel(B,29.6,KU-.12,-1);lemari(B,X1-.02,-9.2+1.7,'t',.6);for(const x of[20,24,28,32,35.8])for(const z of[-9.6,-6.4,-2.6])nyala(x,z);
 /* ruang alat simulasi */
 dd(24.4,24.52,KS+.12,Z1);B.halang(24.3,24.62,KS,Z1);lemari(B,X0+.02,6.2,'b',3);rak(B,20.7,Z1,'s',4.8);rak(B,24.38,6.4,'t',3.6);{const A=mejaLatih(B,21,6,1.7,.9);manekin(A,0,.77,-.42,{tubuh:1,baju:0xc9584a})}for(const x of[19.6,22.6])for(const z of[4.4,7.8])nyala(x,z)}
/* rak simpan: kepala, badan latihan, dan kotak alat */
function rak(B,x,z,ar,L){const A=new Alat(B,x,z,ARAH[ar]),b=VH.geo('kepala',()=>new THREE.SphereGeometry(1,12,9));for(const a of[-L/2+.03,0,L/2-.03])for(const s of[.04,.5])A.k(a,1.05,s,.04,2.1,.04,ABU);for(let j=0;j<4;j++){const y=.18+j*.6;A.e(0,y,.27,L,.03,.52,0xd9dcd6,{r:.006});if(j===3)break;for(let i=0;i<Math.floor(L/.6);i++){const a=-L/2+.36+i*.6,k=(i+j*2)%4;if(k===0){A.m(b,a,y+.13,.27,.08,.115,.095,KULIT);A.b(a,y+.035,.27,.2,.05,.2,GELAP,{r:.015})}else if(k===1)A.b(a,y+.13,.27,.46,.24,.4,[0x3f7fc0,0xc9584a,0x4f9a5a][j],{r:.02});else if(k===2)A.b(a,y+.11,.27,.36,.18,.42,[BAJU,0xe3b7c9,0xa9c79a][j],{r:.075});else{A.k(a,y+.15,.27,.4,.28,.36,0xb98f5e);A.k(a,y+.17,.452,.2,.1,.004,0xffffff)}}}halang(A,B,-L/2,L/2,0,.55)}

const SL=[17.7,37.5,-12,-.4],AS=[17.7,24.5,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.ALAT5={X0,X1,Z0,Z1,ATAP,KU,KS,KULIT,tanda,pelat,manekin,lengan,mejaLatih,pintuTutup,kulit};
VH.zonaRuang('l5lobi',lobi,BAHAN,{lobi:[-16.2,16.2,-4.2,4.2]});
VH.zonaRuang('l5timur',timur,BAHAN,{ranjang1:[17,26.55,-12,-8],ranjang2:[26.55,38,-12,-8],rjp:[17,28,-8,-.4],meja:[28,38,-8,-.4],alat:[17,24.5,KS,10]});
const RJ='Manekin RJP: latihan 30 kompresi dan 2 napas bantuan, sedalam 5 sampai 6 cm, dengan laju 100 sampai 120 kali per menit.';
VH.selesaiLantai(5,{
 tinggi:(x,z)=>(Math.abs(x)<15.9&&z>-4&&z<3.8)||(x>=15.8&&x<17.8&&z>-.3&&z<2.3)||(x>17.6&&x<37.5&&z>-12&&z<2.5)||(x>17.6&&x<24.5&&z>=2.5&&z<10)?c:0,
 pintu:{kelas:{nama:'Virtual classroom',p:[27.4,1.4,KS-.05],u:[2,2.6,.3]},debrief:{nama:'Debriefing',p:[33.4,1.4,KS-.05],u:[2,2.6,.3]}},
 papan:[{f:'bhd.html',t:'BHD dan RJP dewasa',p:[X0+.05,1.75,-4.1],u:[.3,2,2]},{f:'keperawatan.html',t:'Pengkajian awal A sampai E',p:[X0+.05,1.75,-8.3],u:[.3,1.8,1.8]}],
 ket:[...['Manekin pengkajian fisik: latihan memeriksa kesadaran, napas, nadi, dan tekanan darah.','Manekin perawatan: latihan memasang infus, merawat luka, dan mengganti balutan.','Manekin kebidanan: latihan meraba letak janin dan mendengarkan denyut jantungnya.','Manekin gawat darurat: latihan menangani pasien yang memburuk bersama tim.'].map((t,i)=>ket(t,[RANJANG[i],1,-10.6],[1.1,.7,2.1],SL)),
  ...MATRAS.map(x=>ket(RJ,[x-.1,.4,Zm],[.9,.5,1.5],SL)),...MATRAS.map(x=>ket('AED latihan: memberi petunjuk suara dan meniru kejut listrik tanpa arus sungguhan.',[x+.72,.35,Zm-.35],[.45,.45,.4],SL)),
  ket('Lengan latihan: pembuluh tiruan berisi cairan merah untuk belajar memasang infus dan mengambil darah.',[30.4,1.05,-4.1],[2.5,.35,.9],SL),ket('Kepala latihan jalan napas: belajar membuka jalan napas dan memasang pipa napas sebelum bertemu pasien.',[34.4,1.1,-4.1],[2.5,.5,.9],SL),ket('Rak alat simulasi: manekin dibersihkan, diperiksa, dan disimpan kembali setelah latihan.',[21.4,1.2,9.6],[4.8,2,.7],AS)]});
})();
