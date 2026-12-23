/* AVATAR Virtual Hospital · A06 — kulit sayap untuk lantai 3 dan 4, serta perabot rawat inap yang dipakai berulang.
   Sayap timur x 17,75..38,1 (s = 1), sayap barat cerminnya (s = -1). Koridor z -0,42..2,42. */
(function(){
const VH=window.VH,{W,L0:c,papan,pot,N,Alat}=VH.ALAT,{halang,sekatX,dinding,lampu,PUTIH,ABU,GELAP,KRIM,KROM,ARAH}=VH.ALAT2,PI=Math.PI;
const X0=17.75,X1=38.1,Z0=-11.85,Z1=9.9,ATAP=3.6,KU=-.42,KS=2.42;
/* dinding ujung sayap berjendela ke halaman: jendela = [z awal, z akhir] */
function ujung(B,dd,s,jendela){const a=s>0?X1:-X1-.2,b=a+.2,m=s*(X1+.1),M=(p,q)=>[Math.min(s*p,s*q),Math.max(s*p,s*q)];let z=Z0-.05;for(const[p,q]of jendela){dd(a,b,z,p);dd(a,b,p,q,c,1.05);dd(a,b,p,q,2.75);B.poli([[m,1.05,q],[m,1.05,p],[m,2.75,p],[m,2.75,q]],0xd9eeec,{k:'kaca',terang:1});B.kotak(...M(X1-.08,X1+.2),1.0,1.06,p,q,W.kayuM,{gain:1.3});for(const e of[p,(p+q)/2,q])B.kotak(m-.045,m+.045,1.05,2.75,e-.035,e+.035,N.logam);z=q}dd(a,b,z,Z1);B.halang(...M(X1,X1+1),Z0-.05,Z1)}
/* lantai, plafon, sambungan ke lobi lift, dinding luar, dan koridor. o: utara, selatan (bukaan dinding koridor, urut menurut x), warna garis, jendela */
function kulitSayap(B,s,o){const dd=dinding(B),nyala=lampu(B),M=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)],h=(a,b,d,e)=>B.halang(...M(a,b),d,e);
 B.kotak(...M(15.8,X1+.2),.02,c,-11.95,9.95,N.lantai,{k:'lantai'});B.kotak(...M(X0,X1),ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});B.kotak(...M(15.9,X0),2.6,2.7,-.3,2.3,0xfaf4e8,{terang:.95});for(const[p,q]of[[KU,-.3],[2.3,KS]])dd(...M(16,X0),p,q,c,2.7);h(15.7,X0+.1,-.6,-.25);h(15.7,X0+.1,2.25,2.6);
 dd(...M(17.6,X0),-11.9,-.3);dd(...M(17.6,X0),2.3,Z1);dd(...M(17.6,X0),-.3,2.3,2.6);h(17,X0,-12,-.3);h(17,X0,2.3,10);/* berhenti tepat di muka dinding tegak lurusnya, supaya cahaya di sudut tidak bocor */dd(...M(X0+.002,X1-.002),-12,Z0);h(17,39,-12.5,-11.8);dd(...M(17.6,X1+.2),Z1,10.05);h(17,39,9.85,10.5);ujung(B,dd,s,o.jendela);
 sekatX(B,dd,KU,-1,...M(X0,X1),o.utara,'kayu');sekatX(B,dd,KS,1,...M(X0,X1),o.selatan,'kayu');for(let x=20;x<38;x+=4)nyala(s*x,1);B.kotak(...M(X0,X1-.8),c,c+.012,.85,1.03,o.warna);pot(B,s*(X1-.6),1,.8);return{dd,nyala}}

/* ---- perabot rawat inap; semua menempel ke dinding di z lokal 0 dan menghadap +z lokal ---- */
/* panel kepala tempat tidur: papan kayu, stopkontak, gas, lampu baca, dan bel perawat */
function panelInap(B,x,z,ar,L=2.2){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,1.42,.03,L,.26,.06,W.kayuM,{r:.02});A.k(0,1.575,.05,L-.2,.022,.07,0xfff8e6,{terang:1.15});[[-.6,0x3f8f4a],[-.45,0xd9b23c]].forEach(([a,w])=>A.s(a,1.42,.075,.032,.03,w,{rx:PI/2,seg:10}));for(const a of[.45,.57,.8])A.k(a,1.42,.064,.085,.085,.01,0xffffff);A.p([[.8,1.42,.07],[.82,1.2,.1],[.7,1.0,.2],[.55,.85,.34]],.005,PUTIH,{n:8});A.b(.55,.83,.36,.04,.03,.09,0xc23b3b,{r:.012});return A}
/* nakas dengan laci, gelas, dan tisu */
function nakas(B,x,z,ar,w=W.kayuM){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,.4,.24,.46,.68,.42,KRIM,{r:.02});A.e(0,.755,.24,.5,.03,.46,w,{r:.01});for(const y of[.6,.32]){A.e(0,y,.455,.41,y>.5?.18:.32,.012,0xfaf6ec,{r:.005});A.e(0,y+.03,.468,.12,.014,.016,N.logam,Object.assign({r:.004},KROM))}A.l(-.12,.77,.2,[[0,0],[.032,0],[.037,.11],[.033,.11],[.028,.01]],0xdcecf0,{seg:10});A.b(.1,.8,.24,.2,.07,.12,0x9cc3e0,{r:.015});halang(A,B,-.26,.26,0,.5)}
/* meja makan pasien beroda yang melintang di atas tempat tidur; x, z = pusat papan meja */
function mejaMakan(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const s of[-.2,.2])for(const a of[-.05,.42])A.roda(a,s,.04);A.e(.18,.09,0,.6,.04,.06,ABU,{r:.01});A.e(.42,.09,0,.06,.04,.46,ABU,{r:.01});A.e(-.05,.09,0,.06,.04,.46,ABU,{r:.01});A.b(.42,.52,0,.07,.86,.05,PUTIH,{r:.02});A.b(0,.97,0,.9,.03,.4,W.kayuM,{r:.012});A.b(-.12,.995,0,.4,.018,.28,0xf4f1e8,{r:.006});A.l(-.2,1.0,0,[[0,0],[.06,0],[.095,.022],[.09,.026],[.055,.008],[0,.006]],0xffffff,{seg:16});A.b(-.2,1.022,0,.08,.03,.07,0xf0dfae,{r:.014});A.l(.02,1.0,-.05,[[0,0],[.03,0],[.034,.09],[.03,.09],[.026,.01]],0xdcecf0,{seg:10});A.b(.02,1.02,.07,.07,.05,.07,0xe39a3f,{r:.024})}
/* jam dinding */
function jam(B,x,y,z,ar){const A=new Alat(B,x,z,ARAH[ar]);A.l(0,y,0,[[.19,0],[.19,.03],[.175,.046],[0,.046]],W.tealM,{rx:PI/2,seg:22});A.l(0,y,0,[[.16,.049],[0,.049]],0xffffff,{rx:PI/2,seg:22});A.k(0,y+.05,.055,.012,.11,.004,GELAP);A.k(.045,y,.055,.1,.012,.004,GELAP)}
/* sofa penunggu dua dudukan */
function sofa(B,x,z,ar,w=0x7d9aa8,L=1.5){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,.2,.4,L,.22,.66,w,{r:.05});for(const s of[-1,1]){A.b(s*L/4,.38,.42,L/2-.03,.16,.6,w,{r:.055});A.b(s*L/4,.68,.13,L/2-.04,.5,.17,w,{r:.065,rx:-.12});A.b(s*(L/2+.06),.36,.4,.13,.54,.7,w,{r:.05});for(const q of[.12,.68])A.s(s*(L/2),.05,q,.02,.1,W.kayu,{seg:6})}halang(A,B,-L/2-.13,L/2+.13,0,.78)}
/* poster pada papan kayu */
const bingkai=(B,ar,x,y,z,w,h)=>{const u=ar==='s'||ar==='u',t=ar==='s'||ar==='t'?1:-1,a=t*.012,b=t*.05;u?B.kotak(x-w/2,x+w/2,y-h/2,y+h/2,z+Math.min(a,b),z+Math.max(a,b),W.kayuM,{gain:1.3}):B.kotak(x+Math.min(a,b),x+Math.max(a,b),y-h/2,y+h/2,z-w/2,z+w/2,W.kayuM,{gain:1.3})};
VH.ALAT3=Object.assign(VH.ALAT3||{},{X0,X1,Z0,Z1,ATAP,KU,KS,kulitSayap,panelInap,nakas,mejaMakan,jam,sofa,bingkai});
})();
