/* AVATAR Virtual Hospital · A03.1 — Lantai 2: lobi lift, kamar bersalin, dan NICU di sayap timur.
   Diunduh saat pengunjung naik lift. Koordinat sama dengan lantai 1: lobi x -16..16, z -4..4; sayap timur x 17,75..38,1.
   Sayap barat (ICU, HCU, PICU) ada di a03-lantai2-barat.js. */
(function(){
const VH=window.VH;VH.mulaiLantai(2);
const {W,BAHAN,L0:c,papan,pot,bangku,N,Alat,MONITOR,layar,monitorPasien,tiangInfus,kursiKerja,kursiTamu,kursiBundar,troli,tirai,wastafel,isiRak,mejaLab,sekat}=VH.ALAT,PI=Math.PI,{pelat,GENESIS,DIREKTORI,CTG}=VH.PAPAN_LIFT;
const {titik,lokal,halang,bening,sekatX,bola,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH,ROSA,dinding,lampu,bayi,penghangat,kursiKanguru,lobiAtrium}=VH.ALAT2;
const X0=17.75,X1=38.1,ATAP=3.6,KU=-.42,KS=2.42; /* koridor sayap timur: dinding utara dan selatan */
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda7');
/* dinding luar timur dengan jendela ke halaman: jendela = [z awal, z akhir] */
function luar(B,dd,z0,z1,jendela){let z=z0;for(const[p,q]of jendela){dd(X1,X1+.2,z,p);dd(X1,X1+.2,p,q,c,1.05);dd(X1,X1+.2,p,q,2.75);B.poli([[X1+.1,1.05,q],[X1+.1,1.05,p],[X1+.1,2.75,p],[X1+.1,2.75,q]],0xd9eeec,{k:'kaca',terang:1});B.kotak(X1-.08,X1+.2,1.0,1.06,p,q,W.kayuM,{gain:1.3});for(const e of[p,(p+q)/2,q])B.kotak(X1+.05,X1+.14,1.05,2.75,e-.035,e+.035,N.logam);z=q}dd(X1,X1+.2,z,z1);B.halang(X1,X1+1,z0,z1)}

/* ---- alat kebidanan ---- */
/* tempat tidur bersalin: kepala di pangkal, badan ke +z lokal; bagian kaki terpisah dan penyangga tungkai */
function ranjangBersalin(B,x,z,ar,jok=0xc9708f){const A=new Alat(B,x,z,ARAH[ar]);
 A.b(0,.12,.95,.62,.16,1.3,ABU,{r:.05});for(const a of[-.3,.3])for(const s of[.35,1.55])A.roda(a,s,.06);A.b(0,.36,.95,.42,.36,.8,PUTIH,{r:.06});A.b(0,.58,.95,.82,.08,1.5,ABU,{r:.03});
 A.b(0,.7,1.25,.84,.15,.72,jok,{r:.06});A.b(0,.92,.5,.84,.15,.98,jok,{r:.06,rx:.52});A.b(0,1.19,.17,.52,.12,.32,0xffffff,{r:.05,rx:.52});A.e(0,.95,.0,.8,.5,.04,PUTIH,{r:.02});
 /* bagian kaki lebih rendah */A.b(0,.5,1.98,.78,.13,.6,jok,{r:.055});A.b(0,.4,1.98,.7,.06,.56,ABU,{r:.02});A.b(0,.779,1.3,.8,.012,.6,0xeaf4f4,{r:.004});
 for(const s of[-1,1]){/* penyangga tungkai */A.p([[s*.42,.6,1.45],[s*.56,.72,1.55],[s*.58,1.02,1.62]],.022,N.logam,Object.assign({n:7},KROM));A.b(s*.57,1.08,1.72,.17,.09,.44,jok,{r:.04,rx:.12});A.b(s*.57,1.14,1.54,.17,.1,.1,jok,{r:.04});
  /* pegangan dan pagar */A.p([[s*.44,.62,.95],[s*.52,.72,.98],[s*.52,.92,1.05],[s*.52,.92,1.2]],.018,N.logam,Object.assign({n:8},KROM));A.b(s*.52,.92,1.18,.05,.05,.15,HITAM,{r:.02});A.p([[s*.47,.72,.18],[s*.47,1.12,.18],[s*.47,1.16,.26],[s*.47,1.06,.72],[s*.47,.98,.78],[s*.47,.7,.78]],.014,PUTIH,{n:12})}
 A.b(.47,.86,.5,.03,.13,.34,GELAP,{r:.012});for(let i=0;i<4;i++)A.k(.488,.86,.38+i*.08,.004,.04,.04,[0x7fd0c4,0x7fd0c4,0xd9b23c,0xc23b3b][i]);halang(A,B,-.62,.62,0,2.3)}
/* CTG beroda dengan dua sensor dan kertas rekaman */
function ctg(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);A.bintang(0,0,.27);A.s(0,.5,0,.022,.8,N.logam,Object.assign({seg:8},KROM));A.b(0,.9,0,.46,.03,.38,PUTIH,{r:.012});A.b(0,1.0,-.02,.4,.16,.32,PUTIH,{r:.04});A.b(0,1.22,-.08,.42,.3,.05,GELAP,{r:.018,rx:-.18});lokal(A,B,CTG,ar,0,1.225,-.035,.37,.2);A.e(-.05,1.0,.15,.2,.012,.12,0xfdf3ee,{r:.003,rx:.5});for(let i=0;i<3;i++)A.k(.1+i*.035,1.02,.142,.022,.022,.006,[0x3f8f4a,0xd9b23c,0x2f62a8][i]);
 A.b(0,.55,.02,.36,.14,.28,ABU,{r:.02});for(const[s,w]of[[-1,0x2f62a8],[1,ROSA]]){A.l(s*.24,.94,.1,[[0,0],[.04,0],[.045,.015],[.03,.03],[0,.032]],w,{seg:14});A.p([[s*.24,.96,.1],[s*.32,.8,.16],[s*.26,.66,.12],[s*.16,.95,.12]],.006,0x9aa7ab,{n:9})}halang(A,B,-.3,.3,-.28,.28)}
/* troli alat persalinan: baki, kom, dan klem */
function troliPartus(B,x,z){const A=new Alat(B,x,z);for(const a of[-.32,.32])for(const s of[-.2,.2]){A.roda(a,s,.045);A.s(a,.47,s,.012,.8,N.logam,Object.assign({seg:6},KROM))}for(const y of[.3,.86])A.e(0,y,0,.72,.025,.48,N.logam,Object.assign({r:.006},KROM));A.b(0,.885,0,.66,.02,.42,0x7fb0a8,{r:.008});for(const q of[-.2,.02])A.l(q,.895,.06,[[0,0],[.06,0],[.095,.07],[.09,.07],[.055,.012],[0,.01]],N.logam,Object.assign({seg:16},KROM));
 for(let i=0;i<5;i++){A.e(.16+i*.03,.9,-.05,.008,.006,.17,N.logam,Object.assign({r:.002},KROM));A.p([[.16+i*.03,.9,.04],[.15+i*.03,.9,.07],[.17+i*.03,.9,.07],[.16+i*.03,.9,.04]],.003,N.logam,Object.assign({n:6},KROM))}A.b(-.1,.36,0,.4,.1,.3,0x8fb7cf,{r:.03});B.halang(x-.4,x+.4,z-.28,z+.28)}
/* ---- NICU ---- */
/* satu tempat rawat: inkubator di depan dinding, monitor dan panel gas, pompa; biru = dengan lampu fototerapi */
function inkubator(B,x,z,ar,biru,w){const A=new Alat(B,x,z,ARAH[ar]);
 A.b(0,1.45,.03,2.4,.24,.06,W.kayuM,{r:.02});[[-.75,0x3f8f4a],[-.58,0xd9b23c],[-.41,0x2f62a8]].forEach(([a,k])=>A.s(a,1.45,.075,.034,.03,k,{rx:PI/2,seg:12}));A.p([[-.75,1.45,.1],[-.72,1.2,.16],[-.6,1.05,.3],[-.45,1.08,.42]],.008,0xb8e0c0,{n:9});
 A.p([[.75,1.7,.03],[.75,1.76,.12],[.75,1.86,.16]],.02,ABU,{n:5});const m=titik(A,.75,0,.27);monitorPasien(B,m.x,2.0,m.z,ar,.44,{kabel:1});
 for(const a of[-.36,.36])for(const s of[.4,.95])A.roda(a,s,.06);A.b(0,.19,.67,.86,.08,.66,ABU,{r:.03});A.b(0,.42,.67,.34,.4,.36,PUTIH,{r:.05});A.b(0,.6,.67,.7,.16,.5,PUTIH,{r:.03});A.e(0,.6,.925,.62,.12,.01,0xe1e7e6,{r:.004});
 A.b(0,.83,.67,1.02,.26,.62,PUTIH,{r:.05});A.b(0,.965,.67,.96,.03,.56,0x8fb7cf,{r:.012});A.b(0,.99,.67,.74,.04,.42,0xffffff,{r:.018});const C=new Alat(B,0,0);C.M=A.M.clone().multiply(new THREE.Matrix4().makeRotationY(PI/2).setPosition(.0,0,.67));bayi(C,0,1.0,.0,w);
 bening(A,B,-.48,.48,.97,1.4,.39,.95);for(const a of[-.48,.48])for(const s of[.39,.95])A.e(a,1.185,s,.022,.43,.022,PUTIH,{r:.006});for(const s of[.39,.95])A.e(0,1.405,s,.98,.02,.024,PUTIH,{r:.006});for(const a of[-.48,.48])A.e(a,1.405,.67,.024,.02,.56,PUTIH,{r:.006});
 /* dua lubang tangan di sisi depan */for(const a of[-.22,.22])A.l(a,1.18,.955,[[.075,0],[.1,.002],[.1,.016],[.075,.016]],0xe6eef0,{rx:PI/2,seg:20});
 A.b(.33,.83,.985,.26,.17,.03,HITAM,{r:.01});A.k(.29,.85,1.002,.13,.08,.003,0x7fd0c4,{terang:.95});for(let i=0;i<3;i++)A.k(.39,.87-i*.04,1.002,.04,.022,.004,[0x3f8f4a,0xd9b23c,0xc23b3b][i]);
 /* pompa suntik pada tiang */A.s(-.68,.95,.5,.016,1.5,N.logam,Object.assign({seg:8},KROM));A.e(-.68,.2,.5,.3,.03,.3,ABU,{r:.01});for(const y of[1.05,1.25,1.45]){A.b(-.68,y,.56,.27,.11,.12,PUTIH,{r:.025});A.k(-.72,y+.01,.622,.1,.04,.003,0x7fd0c4,{terang:.9});A.s(-.66,y+.065,.58,.012,.18,0xf0f4f4,{rz:PI/2,seg:8})}A.p([[-.55,1.31,.58],[-.5,1.42,.6],[-.46,1.3,.62],[-.3,1.1,.66]],.004,0xdcebee,{n:9});
 if(biru){A.p([[.62,.1,.35],[.62,1.6,.35],[.58,1.72,.42],[.3,1.74,.62]],.02,PUTIH,{n:9});A.b(0,1.73,.67,.7,.08,.34,PUTIH,{r:.03});A.e(0,1.685,.67,.62,.012,.27,0x4f86ff,{r:.003,terang:1.4})}
 halang(A,B,-.85,.62,0,1.02)}

/* ---- susunan lantai ---- */
const MODUL=[{f:'genesis.html',t:'AVATAR GENESIS',p:[23.6,1.75,-8.6],u:[.3,1.8,1.8]},{f:'genesis.html',t:'AVATAR GENESIS',p:[30.66,1.75,6.2],u:[.3,1.8,1.8]}];
function timur(B){const dd=dinding(B),nyala=lampu(B);
 B.kotak(15.8,38.3,.02,c,-11.95,9.95,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,-11.85,9.9,0xfcfaf4,{k:'plafon',gain:3});B.kotak(15.9,X0,2.6,2.7,-.3,2.3,0xfaf4e8,{terang:.95});for(const[p,q]of[[-.42,-.3],[2.3,2.42]])dd(16,X0,p,q,c,2.7);B.halang(15.7,X0+.1,-.6,-.25);B.halang(15.7,X0+.1,2.25,2.6);
 dd(17.6,X0,-11.9,-.3);dd(17.6,X0,2.3,9.9);dd(17.6,X0,-.3,2.3,2.6);B.halang(17,X0,-12,-.3);B.halang(17,X0,2.3,10);dd(17.6,38.3,-12,-11.85);B.halang(17,39,-12.5,-11.8);dd(17.6,38.3,9.9,10.05);B.halang(17,39,9.85,10.5);
 luar(B,dd,-11.9,9.9,[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1],[4.6,7.4]]);tanda(B,pelat(10),'b',X0+.03,3.08,1,1.55,.54);
 /* koridor */
 for(let x=20;x<38;x+=4)nyala(x,1);sekatX(B,dd,KU,-1,X0,X1,[['pintu',19.6,21.2],['kaca',24.6,29.6],['kaca',31.4,36.4]],'kayu');sekatX(B,dd,KS,1,X0,X1,[['pintu',18.4,20.2],['kaca',20.8,23],['pintu',24.4,26.2],['pintu',35.4,37.2]],'kayu');
 for(const[a,b]of[[21.4,24.4],[29.8,31.2]])B.kotak(a,b,c+.75,c+.95,KU,KU+.04,W.kayuM,{gain:1.4});B.kotak(26.5,35.1,c+.75,c+.95,KS-.04,KS,W.kayuM,{gain:1.4});
 tanda(B,pelat(9),'u',20.4,2.98,KU+.03,1.55,.54);tanda(B,pelat(2),'s',19.3,2.98,KS-.03,1.55,.54);tanda(B,pelat(0),'s',25.3,2.98,KS-.03,1.55,.54);tanda(B,pelat(1),'s',36.3,2.98,KS-.03,1.55,.54);tanda(B,pelat(3),'u',27.1,2.98,KU+.03,1.55,.54);
 for(const x of[28.6,32.6]){B.kotak(x-1,x+1,c+.4,c+.47,KS-.55,KS-.13,W.kayuM,{gain:1.4});for(const q of[-.8,.8])B.kotak(x+q-.04,x+q+.04,c,c+.4,KS-.5,KS-.18,W.gelap);B.halang(x-1,x+1,KS-.6,KS)}pot(B,37.5,1.0,.8);

 /* pos bidan */
 dd(23.4,23.52,KS+.12,9.9);B.halang(23.3,23.62,KS,9.9);B.kotak(18.6,22.4,c,c+1.05,5.0,5.3,W.kayuM,{gain:1.4});for(let x=18.8;x<22.4;x+=.42)B.kotak(x-.05,x+.05,c+.1,c+1,4.96,5,W.kayu);B.kotak(18.5,22.5,c+1.05,c+1.1,4.9,5.4,0xeae6da);B.kotak(18.6,22.4,c+.7,c+.75,5.3,6,0xeae6da);B.halang(18.5,22.5,4.9,6);for(const x of[19.6,21.4]){layar(B,x,5.55,'u',.75);kursiKerja(B,x,6.6,'s')}
 mejaLab(B,18.4,22.8,9.35,9.9);for(const y of[1.55,2.0]){B.kotak(18.4,22.8,c+y,c+y+.03,9.62,9.9,W.kayuM,{gain:1.3});for(let i=0;i<8;i++)isiRak(B,18.7+i*.55,c+y+.03,9.76,i*7+(y>1.6?3:0))}troli(B,18.4,8,ROSA);for(const z of[4.2,7.8])nyala(20.6,z);

 /* dua kamar bersalin, cermin satu sama lain */
 dd(30.7,30.82,KS+.12,9.9);B.halang(30.6,30.92,KS,9.9);
 for(const[s,xm]of[[1,27.6],[-1,34]]){/* s: arah sisi alat bayi */
  const a=s>0?23.52:30.82,b=s>0?30.7:X1;B.kotak(a,b,c,c+1.05,9.86,9.9,ROSA,{gain:1.2});B.kotak(a,b,c+1.03,c+1.08,9.85,9.9,W.kayu);
  ranjangBersalin(B,xm,9.75,'s',s>0?0xc9708f:0x7f9fcf);{const A=new Alat(B,xm,9.86,PI);A.b(0,1.5,.03,2.6,.24,.06,W.kayuM,{r:.02});[[-.95,0x3f8f4a],[-.78,0xd9b23c],[-.61,0x2f62a8]].forEach(([q,w])=>A.s(q,1.5,.075,.034,.03,w,{rx:PI/2,seg:12}));
   /* jam dinding dan lampu sorot plafon */A.l(0,2.55,.0,[[0,.05],[.17,.05],[.185,.03],[.185,0]],0xffffff,{rx:PI/2,seg:24});A.k(0,2.6,.055,.012,.11,.004,HITAM);A.k(.045,2.55,.055,.1,.012,.004,HITAM);A.s(0,3.5,1.9,.09,.1,PUTIH,{seg:14});A.p([[0,3.45,1.9],[.25,3.2,1.9],[.3,2.95,2],[0,2.75,2.05]],.026,PUTIH,{n:9});A.l(0,2.58,2.05,[[0,.16],[.1,.15],[.23,.05],[.24,0]],PUTIH,{seg:22});A.l(0,2.582,2.05,[[.215,0],[0,.001]],0xfff8e2,{seg:22,terang:1.35})}
  penghangat(B,xm+s*2.35,9.6,'s');ctg(B,xm-s*1.25,8.6,'s');tiangInfus(B,xm+s*1.05,9.3,PI);troliPartus(B,xm+s*1.3,7.3);bola(B,s>0?29.9:31.6,3.6);monitorPasien(B,xm-s*.95,2.15,9.62,'s',.46,{kabel:1});
  kursiTamu(B,xm-s*1.7,7.4,s>0?'b':'t',0x8a6f86);kursiBundar(B,xm+.1,6.7,ROSA);wastafel(B,s>0?28.4:33.2,KS+.12,1);tirai(B,s>0?26.6:31.4,s>0?30.2:35.0,5.2);
  for(const z of[4.2,7.8])for(const q of[-1.8,1.8])nyala(xm+q,z)}
 B.kotak(30.65,30.7,.85,2.65,5.3,7.1,W.kayuM,{gain:1.3});tanda(B,GENESIS,'t',30.64,1.75,6.2,1.7,1.7);

 /* ruang cuci tangan sebelum NICU */
 sekat(B,dd,23.42,1,-11.85,KU-.12,[['pintu',-4.4,-2.8]]);dd(X0,23.42,-6.12,-6);B.halang(X0,23.5,-6.2,-5.9);tanda(B,pelat(3),'t',23.39,2.98,-3.6,1.55,.54);for(const x of[18.9,20.9])wastafel(B,x,-6,1);nyala(20.6,-3.2);
 {const A=new Alat(B,X0+.02,-2.4,PI/2);A.b(0,1.0,.2,1.5,2.0,.38,KRIM,{r:.02});for(let i=0;i<3;i++){A.e(-.5+i*.5,1.0,.395,.47,1.88,.014,0xfaf6ec,{r:.006});A.e(-.33+i*.5,1.05,.41,.015,.14,.02,N.logam,Object.assign({r:.005},KROM))}halang(A,B,-.8,.8,0,.45)}
 for(let i=0;i<3;i++){const A=new Alat(B,22.4,-5.93+.02);A.s(-.2+i*.22,1.72,.05,.012,.09,N.logam,Object.assign({rx:PI/2,seg:6},KROM));A.b(-.2+i*.22,1.2,.08,.18,.95,.1,[0x9fc7e0,0xf0d27a,0x9fc7e0][i],{r:.04})}

 /* NICU */
 for(const[p,q,z,h]of[[23.54,X1,-11.85,1]]){B.kotak(p,q,c,c+1.05,z,z+.04,0xb9a7d6,{gain:1.2});B.kotak(p,q,c+1.03,c+1.08,z,z+.05,W.kayu)}
 [25.4,28.9,32.4,35.9].forEach((x,i)=>inkubator(B,x,-11.8,'u',i===1,i%2?0xf3dbe6:0xdbe8f3));[30.6,34.2].forEach((x,i)=>inkubator(B,x,KU-.14,'s',i===1,i%2?0xf3dbe6:0xdbe8f3));
 kursiKanguru(B,26.2,-1.35,'s');kursiKanguru(B,27.9,-1.35,'s',0xb08fc4);
 B.kotak(28.2,33.4,c,c+1.0,-6.3,-6.0,W.kayuM,{gain:1.4});for(let x=28.4;x<33.4;x+=.42)B.kotak(x-.05,x+.05,c+.1,c+.95,-6,-5.96,W.kayu);B.kotak(28.1,33.5,c+1.0,c+1.05,-6.4,-5.9,0xeae6da);B.kotak(28.2,33.4,c+.7,c+.75,-7,-6.3,0xeae6da);B.halang(28.1,33.5,-7,-5.9);for(const x of[29.4,32.2]){layar(B,x,-6.55,'s',.75);kursiKerja(B,x,-7.6,'u',0x8a6fb0)}troli(B,35.2,-6.4,0xb9a7d6);
 wastafel(B,24.6,KU-.12,-1);B.kotak(23.54,23.59,.85,2.65,-9.5,-7.7,W.kayuM,{gain:1.3});tanda(B,GENESIS,'b',23.6,1.75,-8.6,1.7,1.7);
 for(const z of[-10,-7,-3.4])for(const x of[25.6,29,32.4,35.8])nyala(x,z)}

const NICU=[23.4,38.2,-12,-.4],B1=[23.4,30.75,KS,10],B2=[30.75,38.2,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
const T={ranjang:'Tempat tidur bersalin: bagian kakinya bisa diturunkan, dengan penyangga tungkai dan pegangan untuk ibu saat mengejan.',hangat:'Penghangat bayi: panas pancaran menjaga suhu bayi baru lahir selama dinilai dan dirawat.',ctg:'CTG (kardiotokografi): merekam denyut jantung janin dan kontraksi rahim.',ink:'Inkubator: menjaga suhu dan kelembapan bagi bayi yang lahir kurang bulan atau belum stabil.',biru:'Fototerapi: cahaya biru membantu menurunkan kadar bilirubin pada bayi kuning.'};
/* papan khas lantai 2 di lobi lift */
const lobi=B=>lobiAtrium(B,{lt:2,depan:B=>{tanda(B,DIREKTORI,'u',-10,1.9,-3.83,1.78,2.34);tanda(B,pelat(10),'u',10,2.5,-3.83,2.6,.91)},sisi:B=>{tanda(B,pelat(8),'t',15.77,3.05,1,1.9,.66);papan(B,pelat(3),'b',-15.77,3.05,1,1.9,.66,'tanda8')}});
VH.zonaRuang('l2lobi',lobi,BAHAN,{lobi:[-16.2,16.2,-4.2,4.2]});
VH.zonaRuang('l2timur',timur,BAHAN,{bidan:[17,23.46,KS,10],bersalin1:B1,bersalin2:B2,cuci:[17,23.4,-6.1,-.4],nicuutara:[23.4,38.3,-12,-9],nicutengah:[23.4,38.3,-9,-4],nicuselatan:[23.4,38.3,-4,-.4]});
VH.selesaiLantai(2,{
 tinggi:(x,z)=>(Math.abs(x)<15.9&&z>-4&&z<4)||(x>=15.8&&x<17.8&&z>-.3&&z<2.3)||(x>17.6&&x<38.2&&z>-12&&z<10)?c:0,
 papan:MODUL,
 ket:[ket(T.ranjang,[27.6,1,8.6],[1.3,1,2.2],B1),ket(T.ranjang,[34,1,8.6],[1.3,1,2.2],B2),ket(T.hangat,[29.95,1.3,9.3],[.9,1.8,.9],B1),ket(T.hangat,[31.65,1.3,9.3],[.9,1.8,.9],B2),ket(T.ctg,[26.35,1.1,8.6],[.6,.9,.6],B1),ket(T.ctg,[35.25,1.1,8.6],[.6,.9,.6],B2),
  ...[25.4,32.4,35.9].map(x=>ket(T.ink,[x,1.2,-11.1],[1.2,1,.9],NICU)),ket(T.ink,[30.6,1.2,-1.2],[1.2,1,.9],NICU),ket(T.biru,[28.9,1.4,-11.1],[1.2,1.2,.9],NICU),ket(T.biru,[34.2,1.4,-1.2],[1.2,1.2,.9],NICU),
  ket('Kursi metode kanguru: orang tua mendekap bayi dengan kontak kulit ke kulit supaya bayi tetap hangat.',[27,.9,-1.4],[2.7,1.2,1.2],NICU),ket('Cuci tangan sebelum masuk NICU membantu mencegah infeksi pada bayi.',[19.9,1.3,-5.7],[3.2,1.6,.7],[17.7,23.5,-6,-.4])]});
})();
