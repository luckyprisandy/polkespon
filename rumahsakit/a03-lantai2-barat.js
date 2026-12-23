/* AVATAR Virtual Hospital · A03.2 — Lantai 2 sayap barat: ICU, HCU, dan PICU.
   Dimuat setelah a03-lantai2.js. Sayap barat x -38,1..-17,75, z -12..10, masuk dari lobi lift lewat koridor z -0,42..2,42.
   Ujung lorong utara terbuka ke kamar operasi (a03-lantai2-bedah.js). */
(function(){
const VH=window.VH;VH.mulaiLantai(2);
const {W,BAHAN,L0:c,papan,pot,N,Alat,layar,monitorPasien,tiangInfus,kursiKerja,kursiTamu,troli,wastafel,defib,ranjang,sekat}=VH.ALAT,{titik,lokal,halang,sekatX,bola,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH}=VH.ALAT2,PI=Math.PI;
const X0=-38.1,X1=-17.75,Z0=-11.85,Z1=9.9,ATAP=3.6,KU=-.42,KS=2.42,XI=-21.2,XP=-28.4; /* XI: batas timur ICU, XP: batas HCU dan PICU */
const BIRU=0x9cc3e0,HIJAU=0xa3d3c4,JINGGA=0xf2c58f;
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda8'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],MODUL_AE=[0,370,255,255],VENT=[270,370,320,240],SENTRAL=[600,370,420,240],LUKISAN=[0,640,1024,200];

/* ---- alat rawat intensif ---- */
/* ventilator beroda: badan, layar kurva, pelembap udara, dan dua selang napas ke kepala tempat tidur */
function ventilator(B,x,z,ar,k=1){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.22,.22])for(const s of[-.2,.22])A.roda(a,s,.055);A.b(0,.16,.01,.54,.08,.52,ABU,{r:.03});A.b(0,.5,-.04,.18,.64,.2,PUTIH,{r:.04});
 A.b(0,.96,0,.46,.3,.38,PUTIH,{r:.045});A.e(0,.96,.192,.4,.22,.01,0xdfe6e6,{r:.004});A.e(-.21,.96,.0,.06,.3,.36,W.tealM,{r:.02});for(const a of[-.07,.07]){A.s(a,.9,.215,.034,.05,ABU,{rx:PI/2,seg:12});A.s(a,.9,.245,.022,.05,a<0?0x7fb6e0:0xf0f2f2,{rx:PI/2,seg:10})}
 A.s(0,1.15,-.04,.03,.12,GELAP,{seg:8});A.b(0,1.39,0,.5,.4,.06,GELAP,{r:.022});const p=titik(A,0,0,.034);papan(B.pilihAlat?B.pilihAlat(x,z):B,VENT,ar,p.x,1.39+c,p.z,.45,.335,'tanda8');A.k(0,1.605,0,.12,.02,.04,0x3f8f4a,{terang:1});
 /* pelembap udara */A.b(.31,.72,.06,.17,.09,.18,PUTIH,{r:.02});A.l(.31,.765,.06,[[0,0],[.066,0],[.07,.07],[.045,.1],[0,.105]],0xbfe0ea,{seg:14});A.e(.23,.72,.04,.06,.04,.06,GELAP,{r:.01});
 /* lengan penyangga selang */A.p([[.2,1.08,-.06],[.27,1.3,-.02],[.42*k,1.42,.0],[.78*k,1.36,-.1]],.014,N.logam,Object.assign({n:9},KROM));
 for(const[d,w,y]of[[0,0x7fb6e0,.9],[.05,0xf4f6f6,.9]])A.p([[(d?.07:-.07),y,.26],[(d?.12:-.08),.8,.4],[.36*k,.95+d,.36],[.6*k,1.3+d,.08],[.8*k,1.3+d,-.12],[.93*k,1.12+d,-.22]],.019,w,{n:20,seg:6});A.b(.95*k,1.12,-.24,.07,.05,.07,0xd9eef2,{r:.015});
 halang(A,B,-.35,.42,-.3,.38)}
/* tiang dengan susunan pompa suntik dan pompa infus */
function pompa(B,x,z,ar,n=5){const A=new Alat(B,x,z,ARAH[ar]);A.bintang(0,0,.28);A.s(0,1.05,0,.017,1.95,N.logam,Object.assign({seg:8},KROM));A.p([[-.16,1.98,0],[-.17,1.94,0],[0,2.02,0],[.17,1.94,0],[.16,1.98,0]],.007,N.logam,Object.assign({n:10},KROM));
 for(let i=0;i<n;i++){const y=.86+i*.135;A.e(.02,y,.085,.31,.115,.14,PUTIH,{r:.018});A.k(-.05,y+.018,.158,.12,.045,.004,i%2?0x7fd0c4:0xf0d27a,{terang:.95});for(let j=0;j<3;j++)A.k(.07+j*.032,y+.012,.158,.02,.02,.004,[0x3f8f4a,0x8d989b,0xc23b3b][j]);A.s(.02,y+.066,.11,.012,.2,0xf0f4f4,{rz:PI/2,seg:8});A.e(.13,y+.066,.11,.02,.045,.05,GELAP,{r:.006})}
 for(const s of[-1,1]){A.b(s*.16,1.8,0,.11,.24,.045,0xe3f0f4,{r:.02});A.e(s*.16,1.8,.024,.075,.11,.004,0xffffff,{r:.001});A.p([[s*.16,1.67,0],[s*.19,1.45,.05],[s*.17,1.1,.17],[s*.1,.95,.2]],.005,0xdcebee,{n:9})}
 A.p([[-.13,1.2,.12],[-.22,.92,.24],[-.3,.78,.45],[-.45,.76,.66]],.005,0xdcebee,{n:9});halang(A,B,-.28,.28,-.25,.28)}
/* panel kepala tempat tidur dan monitor pada lengan; lokal +z menjauhi dinding */
function kepalaRawat(B,x,z,ar,L=2.8,w=.58){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,1.47,.03,L,.34,.06,W.kayuM,{r:.02});A.e(0,1.45,.066,L-.25,.17,.02,PUTIH,{r:.01});A.k(0,1.655,.05,L-.2,.022,.07,0xfff8e6,{terang:1.15});
 for(const s of[-1,1])[[.5,0x3f8f4a],[.64,0xd9b23c],[.78,0x2f62a8]].forEach(([a,k])=>{A.s(s*a,1.45,.088,.034,.03,k,{rx:PI/2,seg:9});A.s(s*a,1.45,.108,.017,.025,N.logam,Object.assign({rx:PI/2,seg:5},KROM))});for(const a of[-1.05,-.94,.94,1.05])A.k(a,1.45,.08,.085,.085,.01,0xffffff);
 A.s(.64,1.34,.15,.034,.13,0xe7d9a4,{seg:10});A.p([[.64,1.28,.15],[.58,1.05,.22],[.45,.95,.34]],.007,0xe9e2bd,{n:8});
 A.p([[-.72,1.72,.03],[-.72,1.86,.14],[-.72,1.98,.2]],.022,ABU,{n:6});const m=titik(A,-.72,0,.32);monitorPasien(B,m.x,2.12,m.z,ar,w,{kabel:1})}
/* satu tempat rawat ICU: kepala di dinding z, s = sisi ventilator */
function rawatIcu(B,x,z,ar,o={}){kepalaRawat(B,x,z,ar);const A=new Alat(B,x,z,ARAH[ar]),q=titik(A,0,0,.2),v=titik(A,-1.05,0,.85),p=titik(A,1.0,0,.55);ranjang(B,q.x,q.z,ar==='u'?'z':'s',o.selimut||0x5b86ad,.55);if(o.vent)ventilator(B,v.x,v.z,ar);pompa(B,p.x,p.z,ar,o.pompa||5)}
/* sekat kaca buram berbingkai kayu di antara tempat tidur, sepanjang z */
function sekatKaca(B,x,z0,z1){B.kotak(x-.03,x+.03,c+.06,c+.2,z0,z1,W.kayuM,{gain:1.3});B.kotak(x-.03,x+.03,c+2.0,c+2.08,z0,z1,W.kayuM,{gain:1.3});for(const z of[z0+.03,z1-.03])B.kotak(x-.035,x+.035,c,c+2.08,z-.03,z+.03,W.kayu);B.poli([[x,c+.2,z1],[x,c+.2,z0],[x,c+2,z0],[x,c+2,z1]],0xe4f1f0,{k:'kaca',terang:1.1});B.halang(x-.08,x+.08,z0,z1)}
/* tempat tidur anak berpagar tinggi; kepala di dinding, badan ke +z lokal */
function ranjangAnak(B,x,z,ar,kain){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.32,.32])for(const s of[.25,1.4])A.roda(a,s,.06);A.b(0,.2,.83,.66,.07,1.2,ABU,{r:.03});for(const s of[.45,1.2])A.e(0,.38,s,.3,.32,.12,PUTIH,{r:.02});A.b(0,.58,.83,.8,.08,1.5,PUTIH,{r:.03});
 A.b(0,.69,.83,.72,.13,1.42,0xffffff,{r:.05});A.b(0,.72,1.1,.75,.13,.86,kain,{r:.05});A.b(0,.8,.32,.46,.1,.28,0xffffff,{r:.045});
 for(const s of[-1,1]){for(const y of[.72,1.1])A.e(s*.4,y,.83,.028,.028,1.44,PUTIH,{r:.01});for(let i=0;i<9;i++)A.k(s*.4,.91,.17+i*.165,.014,.36,.014,PUTIH)}
 for(const s of[.08,1.58]){A.b(0,.93,s,.86,.62,.05,kain,{r:.024});A.b(0,1.0,s,.6,.3,.06,0xffffff,{r:.024})}
 /* boneka beruang */const C=(a,y,s,r,w)=>A.m(VH.geo('bulat-kecil',()=>new THREE.SphereGeometry(1,8,6)),a,y,s,r,r,r,w);C(.2,.86,.62,.085,0xb98a5a);C(.2,.985,.6,.065,0xc79a68);for(const s of[-1,1]){C(.2+s*.05,1.035,.59,.025,0xb98a5a);C(.2+s*.075,.84,.68,.035,0xc79a68)}C(.2,.975,.655,.028,0xf0dcc0);
 halang(A,B,-.48,.48,0,1.66)}
/* meja pos perawat: muka kayu di z muka, petugas di sisi lain (s = arah petugas) */
function pos(B,x0,x1,z,s,monitor){const a=Math.min(z,z+s*.3),b=a+.3;B.kotak(x0,x1,c,c+1.0,a,b,W.kayuM,{gain:1.4});const m=s>0?a-.04:b;for(let x=x0+.2;x<x1;x+=.42)B.kotak(x-.05,x+.05,c+.1,c+.95,m,m+.04,W.kayu);B.kotak(x0-.1,x1+.1,c+1.0,c+1.05,a-.1,b+.1,0xeae6da);const d=z+s*.3,e=z+s*1.0;B.kotak(x0,x1,c+.7,c+.75,Math.min(d,e),Math.max(d,e),0xeae6da);for(const x of[x0+.03,x1-.03])B.kotak(x-.03,x+.03,c,c+.7,Math.min(d,e),Math.max(d,e),PUTIH);B.halang(x0-.1,x1+.1,Math.min(z,e),Math.max(z,e));
 for(const x of monitor){layar(B,x,z+s*.55,s>0?'u':'s',.75);kursiKerja(B,x,z+s*1.6,s>0?'s':'u',0x4f7fa8)}}
/* lemari alat bersih, muka ke +z lokal */
function lemari(B,x,z,ar,w=1.8){const A=new Alat(B,x,z,ARAH[ar]),n=Math.round(w/.6);A.b(0,1.0,.2,w,2.0,.38,KRIM,{r:.02});for(let i=0;i<n;i++){const a=-w/2+(i+.5)*w/n;A.e(a,1.0,.395,w/n-.03,1.88,.014,0xfaf6ec,{r:.006});A.e(a+w/n*.36,1.05,.41,.015,.14,.02,N.logam,Object.assign({r:.005},KROM))}halang(A,B,-w/2-.05,w/2+.05,0,.45)}

/* dinding luar barat dengan jendela ke halaman: jendela = [z awal, z akhir] */
function luar(B,dd,jendela){let z=Z0-.05;for(const[p,q]of jendela){dd(X0-.2,X0,z,p);dd(X0-.2,X0,p,q,c,1.05);dd(X0-.2,X0,p,q,2.75);B.poli([[X0-.1,1.05,p],[X0-.1,1.05,q],[X0-.1,2.75,q],[X0-.1,2.75,p]],0xd9eeec,{k:'kaca',terang:1});B.kotak(X0-.2,X0+.08,1.0,1.06,p,q,W.kayuM,{gain:1.3});for(const e of[p,(p+q)/2,q])B.kotak(X0-.14,X0-.05,1.05,2.75,e-.035,e+.035,N.logam);z=q}dd(X0-.2,X0,z,Z1);B.halang(X0-1,X0,Z0,Z1)}
/* bidang warna setinggi pinggang pada dinding, dengan lis kayu */
const lis=(B,x0,x1,z0,z1,w)=>{const t=x1-x0<.1;B.kotak(x0,x1,c,c+1.05,z0,z1,w,{gain:1.2});B.kotak(x0-(t?.005:0),x1+(t?.005:0),c+1.03,c+1.08,z0-(t?0:.005),z1+(t?0:.005),W.kayu)};

Object.assign(VH.ALAT2,{pompa,kepalaRawat,sekatKaca,pos,lemari,lis,tandaKritis:tanda,MODUL_AE,VENT});

function barat(B){const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85}),nyala=(x,z)=>B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});
 /* lantai, plafon, sambungan ke lobi lift, dan dinding luar */
 B.kotak(-38.3,-15.8,.02,c,-11.95,9.95,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});B.kotak(X1,-15.9,2.6,2.7,-.3,2.3,0xfaf4e8,{terang:.95});for(const[p,q]of[[-.42,-.3],[2.3,2.42]])dd(X1,-16,p,q,c,2.7);B.halang(X1-.1,-15.7,-.6,-.25);B.halang(X1-.1,-15.7,2.25,2.6);
 dd(X1,-17.6,-11.9,-.3);dd(X1,-17.6,2.3,9.9);dd(X1,-17.6,-.3,2.3,2.6);B.halang(X1,-17,-12,-.3);B.halang(X1,-17,2.3,10);dd(-38.3,-20.7,-12,Z0);/* tidak menyentuh kusen dan dinding luar, supaya cahayanya terhitung */dd(-18.228,-17.752,-12,Z0);dd(-20.7,-18.228,-12,Z0,2.6);B.halang(-39,-20.7,-12.15,-11.8);B.halang(-18.3,-17,-12.15,-11.8);dd(-38.3,-17.6,Z1,10.05);B.halang(-39,-17,9.85,10.5);
 luar(B,dd,[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1],[4.0,6.8]]);papan(B,VH.PAPAN_LIFT.pelat(10),'t',X1-.03,3.08,1,1.55,.54,'tanda7');

 /* koridor */
 for(let x=-20;x>-38;x-=4)nyala(x,1);
 sekatX(B,dd,KU,-1,X0,X1,[['kaca',-37,-32.6],['kaca',-31.4,-27],['pintu',-24.6,-22.4],['pintu',-20.6,-18.4]]);sekatX(B,dd,KS,1,X0,X1,[['kaca',-37,-32.4],['pintu',-30.8,-28.8],['pintu',-27.8,-25.8],['kaca',-24.8,-20.4]]);
 for(const[a,b]of[[-26.8,-24.8],[-22.2,-20.8]])B.kotak(a,b,c+.75,c+.95,KU,KU+.04,W.kayuM,{gain:1.4});for(const[a,b]of[[-32.2,-31],[-20.2,-17.8]])B.kotak(a,b,c+.75,c+.95,KS-.04,KS,W.kayuM,{gain:1.4});
 tanda(B,pelat(0),'u',-23.5,2.98,KU+.03,1.55,.54);tanda(B,pelat(1),'s',-29.8,2.98,KS-.03,1.55,.54);tanda(B,pelat(2),'s',-26.8,2.98,KS-.03,1.55,.54);tanda(B,pelat(4),'u',-19.5,2.98,KU+.03,1.55,.54);
 pot(B,-37.5,1,.8);

 /* lorong utara menuju kamar operasi */
 sekat(B,dd,XI,1,Z0,KU-.12,[]);for(const z of[-3.4,-8.4])nyala(-19.4,z);
 for(const x of[-20.72,-18.28])B.kotak(x-.05,x+.05,c,2.68,-12.03,Z0+.03,W.kayu);B.kotak(-20.77,-18.23,2.58,2.68,-12.03,Z0+.03,W.kayu);B.kotak(-20.67,-18.33,c,c+.012,-11.6,-11.48,0xc23b3b);tanda(B,pelat(4),'u',-19.5,3.02,Z0+.04,1.55,.54);
 lemari(B,XI+.14,-8.6,'b');ranjang(B,-18.35,-6.2,'z',0x7aa79c,.2);

 /* ICU: empat tempat rawat di dinding utara, pos perawat menghadap semuanya */
 lis(B,X0,XI,Z0,Z0+.04,BIRU);lis(B,XI-.04,XI,Z0,-2.6,BIRU);
 [-36,-32.2,-28.4,-24.6].forEach((x,i)=>rawatIcu(B,x,Z0,'u',{vent:i!==1,pompa:i%2?4:6}));for(const x of[-34.1,-30.3,-26.5])sekatKaca(B,x,Z0+.04,-9.5);
 pos(B,-33.4,-27.4,-6.5,1,[-32.4,-30.4,-28.4]);
 /* monitor sentral pada dua tiang di pos perawat */{const A=new Alat(B,-30.4,-6.35);for(const s of[-1,1])A.s(s*.55,1.45,0,.02,.9,N.logam,Object.assign({seg:8},KROM));A.b(0,2.05,0,1.5,.88,.06,GELAP,{r:.02});A.b(0,2.05,-.035,1.3,.7,.03,GELAP,{r:.012});tanda(B,SENTRAL,'u',-30.4,2.05+c,-6.315,1.4,.8)}
 troli(B,-25.6,-6.0,0xc23b3b);defib(B,-25.6,c+.945,-6.0,'b');lemari(B,XI-.14,-8.3,'t',2.4);wastafel(B,-25.7,KU-.12,-1);tanda(B,pelat(5),'s',-25.7,2.75,KU-.15,1.3,.45);
 B.kotak(XI-.05,XI,.85,2.65,-5.4,-3.6,W.kayuM,{gain:1.3});tanda(B,MODUL_AE,'t',XI-.06,1.75,-4.5,1.7,1.7);
 for(const x of[-36,-32.2,-28.4,-24.6])for(const z of[-9.6,-5,-2.2])nyala(x,z);

 /* HCU: tiga tempat rawat di dinding selatan */
 dd(XP,XP+.12,KS+.12,Z1);B.halang(XP-.1,XP+.22,KS,Z1);lis(B,X0,XP,Z1-.04,Z1,HIJAU);lis(B,XP-.04,XP,4.4,Z1,HIJAU);
 [-36.4,-33.2,-30].forEach((x,i)=>{kepalaRawat(B,x,Z1,'s',2.5,.5);ranjang(B,x,Z1-.2,'s',0x5fa08c,.45);if(i===1)pompa(B,x-.95,Z1-.6,'s',3);else tiangInfus(B,x-.85,Z1-.55,PI);kursiTamu(B,x+.95,Z1-1.6,'s',0x4f8c7c)});for(const x of[-34.8,-31.6])sekatKaca(B,x,7.7,Z1-.04);
 pos(B,-35.4,-32.4,5.4,-1,[-34.6,-33.2]);wastafel(B,-37,KS+.12,1);troli(B,-37.5,6.2,0x3f8f7c);for(const x of[-36.4,-33.2,-30])for(const z of[4.2,7.6])nyala(x,z);

 /* PICU: tiga tempat rawat anak, gambar dinding, dan sudut bermain */
 lis(B,XP+.12,X1,Z1-.04,Z1,JINGGA);lis(B,X1-.04,X1,KS+.12,Z1,JINGGA);
 [[-26.4,0xf0b45e],[-23,0x8fc0de],[-19.6,0x9ccf9a]].forEach(([x,w],i)=>{kepalaRawat(B,x,Z1,'s',2.5,.5);ranjangAnak(B,x,Z1-.15,'s',w);if(i===1)ventilator(B,x+1.05,Z1-.85,'s');pompa(B,x-.9,Z1-.6,'s',i===1?4:3);if(i!==1)kursiTamu(B,x+.95,Z1-1.3,'s',w)});
 papan(B,LUKISAN,'t',X1-.03,1.95,6.1,6.4,1.25,'tanda8');for(const y of[1.3,2.6])B.kotak(X1-.05,X1,y-.025,y+.025,2.9,9.3,W.kayu);
 pos(B,-24.4,-21.8,5.6,-1,[-23.1]);wastafel(B,-24.0,KS+.12,1);
 B.kotak(-20.4,-18,c,c+.014,3.2,5.8,0xf3d38a,{k:'lantai'});bola(B,-18.6,5.3);{const A=new Alat(B,-19.4,4.4);A.s(0,.42,0,.42,.04,0xf6f0e2,{seg:20});A.s(0,.2,0,.05,.4,W.kayuM,{seg:10});for(const[a,s,w]of[[-.62,.1,0xe07a5f],[.5,-.45,0x5f93c9]]){A.b(a,.25,s,.32,.06,.32,w,{r:.025});for(const p of[-.11,.11])for(const q of[-.11,.11])A.s(a+p,.11,s+q,.016,.22,W.kayu,{seg:6});A.b(a,.42,s-.14,.3,.24,.04,w,{r:.018})}[[-.12,.05,0xd9534f],[.06,.12,0xf0c24b],[.1,-.1,0x5fae6b]].forEach(([a,s,w])=>A.e(a,.48,s,.085,.085,.085,w,{r:.01}));A.e(-.04,.56,.06,.085,.085,.085,0x5f7fc9,{r:.01});B.halang(-20.2,-18.6,3.8,5)}
 for(const x of[-26.4,-23,-19.6])for(const z of[4.2,7.6])nyala(x,z)}

const ICU=[-38.2,-21.2,-12,-.4],HCU=[-38.2,-28.3,KS,10],PICU=[-28.4,-17.7,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.zonaRuang('l2barat',barat,BAHAN,{icu1:[-38.4,-30.3,-12,-7.5],icu2:[-30.3,-21.2,-12,-7.5],icupos:[-38.4,-21.2,-7.5,-.4],lorong:[-21.2,-17,-12,-.4],hcu:[-38.4,-28.4,KS,10],picutimur:[-24.6,-17,7.4,10],picu:[-28.4,-17,KS,10]});
const VT='Ventilator: membantu atau menggantikan napas pasien. Layarnya menampilkan tekanan, aliran, dan volume udara.';
VH.selesaiLantai(2,{
 tinggi:(x,z)=>(x>-17.8&&x<=-15.8&&z>-.3&&z<2.3)||(x>-38.2&&x<-17.6&&z>-12&&z<10)?c:0,
 papan:[{f:'keperawatan.html',t:'Pengkajian awal A sampai E',p:[-21.26,1.75,-4.5],u:[.3,1.8,1.8]}],
 ket:[...[-36,-28.4,-24.6].map(x=>ket(VT,[x-1.05,1.2,-11],[.7,1.5,.8],ICU)),...[-36,-32.2,-28.4,-24.6].map(x=>ket('Tempat tidur ICU: kepala ditinggikan 30 sampai 45 derajat, bila tidak ada larangan, untuk membantu mencegah pneumonia terkait ventilator.',[x,.9,-10.4],[1,.9,1.9],ICU)),
  ...[-36,-32.2,-28.4,-24.6].map(x=>ket('Pompa suntik: memberikan obat dengan kecepatan tetap dan sangat teliti, misalnya obat penopang tekanan darah.',[x+1,1.3,-11.2],[.5,1.4,.6],ICU)),ket('Monitor sentral: menampilkan tanda vital semua tempat tidur di pos perawat.',[-30.4,2.2,-6.35],[1.6,1,.3],ICU),ket('Troli gawat darurat dan defibrilator: siap dipakai saat pasien henti jantung.',[-25.6,.9,-6],[.9,1.6,.8],ICU),
  ...[-36.4,-33.2,-30].map(x=>ket('Tempat tidur HCU: untuk pasien yang perlu pemantauan ketat, tetapi belum memerlukan perawatan ICU.',[x,.9,8.4],[1,.9,1.9],HCU)),
  ket(VT,[-21.95,1.2,9.05],[.7,1.5,.8],PICU),...[-26.4,-23,-19.6].map(x=>ket('Tempat tidur anak: pagarnya tinggi supaya anak tidak jatuh. Dosis obat dan ukuran alat disesuaikan dengan berat badan anak.',[x,.95,8.9],[.95,1,1.7],PICU)),ket('Sudut bermain: membantu mengurangi rasa takut anak dan memberi ruang bagi keluarga.',[-19.4,.5,4.4],[1.6,.9,1.3],PICU)]});
})();
