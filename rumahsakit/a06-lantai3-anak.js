/* AVATAR Virtual Hospital · A06.1 — Lantai 3 sayap barat: rawat inap anak, ruang bermain, kamar anak, ruang tindakan, dan pos perawat. Dimuat setelah a06-lantai3-ibu.js. */
(function(){
const VH=window.VH;VH.mulaiLantai(3);
const {W,BAHAN,L0:c,papan,pot,N,Alat,tiangInfus,kursiTamu,kursiBundar,troli,wastafel}=VH.ALAT,{titik,halang,bola,pos,lemari,lis,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH,sekatKaca,ranjangAnak,mejaMain,MODUL_AE=[0,370,255,255]}=VH.ALAT2,PI=Math.PI;
const {X0,X1,Z0,Z1,KU,KS,kulitSayap,panelInap,nakas,jam,sofa,bingkai,nama,poster}=VH.ALAT3,JINGGA=0xf2c58f,LANGIT=0xa9d0e6,HIJAU=0xb4d8a8,LUKISAN=[0,640,1024,200];
const KAIN=[0xf0b45e,0x8fc0de,0x9ccf9a,0xe39a9a],BULAT=()=>VH.geo('bulat-kecil',()=>new THREE.SphereGeometry(1,8,6));
/* gambar dinding pemandangan, lebar sepanjang z atau x */
const lukisan=(B,ar,x,y,z,w)=>{const h=w*200/1024;bingkai(B,ar,x,y,z,w+.1,h+.1);papan(B,LUKISAN,ar,x,y,z,w,h,'tanda8')};
/* satu tempat rawat anak: panel, tempat tidur, nakas, dan sofa penunggu */
function rawatAnak(B,x,z,ar,i,o={}){panelInap(B,x,z,ar);const A=new Alat(B,x,z,ARAH[ar]),p=(a,s)=>{const q=titik(A,a,0,s);return[q.x,q.z]};ranjangAnak(B,...p(0,.16),ar,KAIN[i%4]);nakas(B,...p(-.82,.02),ar);kursiTamu(B,...p(1.0,1.15),ar,KAIN[(i+1)%4]);if(o.infus)tiangInfus(B,...p(.72,.35),ar==='u'?0:PI);if(o.uap)nebulizer(B,...p(-.95,1.25),ar)}
/* nebulizer pada troli kecil dengan masker anak */
function nebulizer(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);A.bintang(0,0,.24);A.s(0,.42,0,.018,.7,N.logam,Object.assign({seg:8},KROM));A.b(0,.78,0,.38,.03,.32,PUTIH,{r:.012});A.b(-.04,.88,0,.24,.17,.2,0x8fc0de,{r:.05});A.s(-.04,.88,.102,.03,.012,PUTIH,{rx:PI/2,seg:12});A.p([[.08,.86,.05],[.2,.84,.12],[.24,.7,.18],[.14,.82,.16]],.006,0xdcebee,{n:9});A.l(.12,.8,.12,[[.0,.05],[.02,.05],[.045,0],[.04,0],[0,.04]],0xbfe6d2,{seg:12});halang(A,B,-.25,.25,-.22,.22)}

/* ---- rawat inap anak: empat tempat tidur ---- */
const TT=[-36.2,-32.9,-29.6,-26.3];
function bangsal(B,nyala){lis(B,-X1,-24.5,Z0,Z0+.04,LANGIT);lis(B,-24.54,-24.5,Z0,KU-.12,LANGIT);TT.forEach((x,i)=>rawatAnak(B,x,Z0,'u',i,{infus:i===1||i===3,uap:i===2}));for(const x of[-34.55,-31.25,-27.95])sekatKaca(B,x,Z0+.04,-9.6);
 lukisan(B,'t',-24.52,1.95,-6.9,5.4);wastafel(B,-29.9,KU-.12,-1);lemari(B,-24.52,-2.7,'t',1.8);
 /* karpet dan meja kecil di tengah ruangan */B.kotak(-33.6,-30.2,c,c+.014,-6.2,-3.6,0xf3d38a,{k:'lantai'});mejaMain(B,-31.9,-4.9);troli(B,-27.4,-5.6,0x5f93c9);sofa(B,-37.9,-6.6,'b',0x8fc0de,1.3);jam(B,-31.25,2.6,Z0,'u');for(const x of TT)for(const z of[-9.6,-5.8,-2.4])nyala(x,z)}

/* ---- ruang bermain ---- */
function bermain(B,nyala){const xb=-24.38,x0=-X0;lis(B,xb,x0,Z0,Z0+.04,JINGGA);lis(B,x0-.04,x0,Z0,KU-.12,JINGGA);B.kotak(-23.6,-18.5,c,c+.014,-10.9,-6.2,0x9ccf9a,{k:'lantai'});B.kotak(-22.4,-19.2,c+.014,c+.022,-9.9,-7.2,0xf3d38a,{k:'lantai'});
 lukisan(B,'u',-21.1,2.05,Z0+.03,5.4);mejaMain(B,-22.3,-8.6);mejaMain(B,-20,-7.4);bola(B,-18.7,-9.4);
 /* rumah-rumahan */{const A=new Alat(B,-19.3,Z0+.75);for(const a of[-.62,.62])A.b(a,.55,0,.06,1.1,1.1,0xf6efe0,{r:.02});A.b(0,.55,-.5,1.2,1.1,.06,0xf6efe0,{r:.02});for(const s of[-1,1])A.b(s*.4,.55,.5,.44,1.1,.06,0xf6efe0,{r:.02});for(const s of[-1,1])A.b(s*.37,1.32,0,.98,.06,1.3,0xe07a5f,{r:.02,rz:-s*.62});for(const s of[-.5,.5])A.b(0,1.22,s,.78,.3,.05,0xf6efe0,{r:.02});A.b(-.42,.72,.535,.22,.22,.02,0x8fc0de,{r:.008});halang(A,B,-.72,.72,-.75,.6)}
 /* rak buku dan mainan rendah */{const A=new Alat(B,xb+.02,-5.4,PI/2);for(const y of[.06,.44,.82])A.b(0,y,.18,2.4,.035,.34,W.kayuM,{r:.01});for(const a of[-1.2,-.4,.4,1.2])A.b(a,.44,.18,.035,.8,.34,W.kayuM,{r:.01});const K=[0xe07a5f,0x5f93c9,0xf0c24b,0x5fae6b,0xb08fc4,0xf6efe0];for(let j=0;j<2;j++)for(let r=0;r<3;r++){if((r+j)%2)for(let i=0;i<9;i++)A.k(-1.12+r*.8+i*.075,.08+j*.38+.13,.2,.05,.24-(i%3)*.03,.2,K[(i*2+r+j)%6]);else A.b(-.8+r*.8,.08+j*.38+.13,.2,.6,.24,.28,K[(r+j*2)%6],{r:.03})}
  /* boneka beruang duduk di atas rak */const C=(a,y,s,r,w)=>A.m(BULAT(),a,y,s,r,r,r,w);for(const[a,w,v]of[[-.7,0xb98a5a,0xc79a68],[.5,0x9aa7b8,0xb4bfcc]]){C(a,.96,.18,.12,w);C(a,1.13,.19,.09,v);for(const s of[-1,1]){C(a+s*.07,1.205,.18,.035,w);C(a+s*.09,.9,.29,.05,v);C(a+s*.12,1.0,.22,.042,v)}C(a,1.115,.265,.038,0xf0dcc0)}halang(A,B,-1.25,1.25,0,.4)}
 /* balok besar */for(const[x,y,z,w,r]of[[-23.2,0,-10.7,0xe07a5f,.2],[-22.75,0,-10.9,0x5f93c9,-.1],[-23.0,.36,-10.8,0xf0c24b,.35]]){const A=new Alat(B,x,z,r);A.b(0,y+.2,0,.36,.36,.36,w,{r:.03})}B.halang(-23.5,-22.5,-11.2,-10.4);
 sofa(B,-17.77,-3.2,'t',0x7fb0a8,1.6);poster(B,3,'t',-17.78,1.95,-3.2,1.9);pot(B,-23.8,-1.3,.7);for(const x of[-22.6,-19.6])for(const z of[-9.4,-5.8,-2.4])nyala(x,z)}

/* ---- pos perawat, kamar anak, dan ruang tindakan di sisi selatan ---- */
function posAnak(B,nyala){jam(B,-21.4,2.6,Z1,'s');pos(B,-22.7,-19.1,5.0,1,[-21.8,-20]);lemari(B,-21.4,Z1-.02,'s',3);troli(B,-18.4,7.6,0x5f93c9);nebulizer(B,-23.3,7.4,'b');for(const z of[4.2,7.8])nyala(-20.8,z)}
function kamar(B,nyala){lis(B,-30.88,-24,Z1-.04,Z1,HIJAU);rawatAnak(B,-29.2,Z1,'s',2);rawatAnak(B,-25.9,Z1,'s',1,{infus:1});sekatKaca(B,-27.6,7.6,Z1-.04);lukisan(B,'b',-30.85,1.95,5.4,4);sofa(B,-24.02,5.6,'t',0x9ccf9a,1.4);wastafel(B,-29,KS+.12,1);for(const x of[-29.2,-25.9])for(const z of[4.2,7.8])nyala(x,z)}
/* meja tindakan anak: kasur tipis, laci, dan tiang ukur tinggi badan di dinding */
function tindakan(B,nyala){lis(B,-X1,-31,Z1-.04,Z1,LANGIT);{const A=new Alat(B,-34.6,7.6);A.b(0,.4,0,1.7,.72,.66,KRIM,{r:.03});for(let i=0;i<3;i++){A.e(-.56+i*.56,.42,-.335,.52,.58,.014,0xfaf6ec,{r:.006});A.e(-.56+i*.56,.62,-.35,.16,.016,.02,N.logam,Object.assign({r:.005},KROM))}A.b(0,.82,0,1.8,.11,.7,0x8fc0de,{r:.045});A.b(.68,.9,0,.32,.08,.46,0xffffff,{r:.035});A.b(-.25,.882,0,1.0,.012,.6,0xf4f7f6,{r:.004});halang(A,B,-.92,.92,-.38,.38);
  /* lampu periksa dari plafon */A.s(0,3.4,.5,.08,.1,PUTIH,{seg:14});A.p([[0,3.35,.5],[.25,3.1,.45],[.28,2.7,.25],[0,2.5,.05]],.024,PUTIH,{n:9});A.l(0,2.33,.02,[[0,.16],[.1,.15],[.21,.05],[.22,0]],PUTIH,{seg:20});A.l(0,2.332,.02,[[.195,0],[0,.001]],0xfff8e2,{seg:20,terang:1.35})}
 kursiBundar(B,-34.6,6.5,0x5f93c9);troli(B,-33.0,8.2,0xc23b3b);tiangInfus(B,-35.9,8.5,PI);lemari(B,-32.4,Z1-.02,'s',1.8);wastafel(B,-36.6,KS+.12,1);
 /* tiang ukur tinggi badan */{const A=new Alat(B,-31.02,4.9,-PI/2);A.b(0,.03,.2,.42,.05,.4,GELAP,{r:.02});A.b(0,1.0,.03,.14,1.9,.04,PUTIH,{r:.012});for(let i=0;i<18;i++)A.k(-.03,.25+i*.1,.052,i%5?.05:.09,.007,.003,i%5?0x66727a:0xc23b3b);A.b(0,1.22,.14,.2,.03,.22,0xe07a5f,{r:.01});halang(A,B,-.25,.25,0,.42)}
 bingkai(B,'b',-X1+.03,1.75,8.35,1.8,1.8);papan(B,MODUL_AE,'b',-X1+.05,1.75,8.35,1.7,1.7,'tanda8');for(const x of[-36.3,-33])for(const z of[4.2,7.8])nyala(x,z)}

function barat(B){const{dd,nyala}=kulitSayap(B,-1,{warna:0xf0a24b,jendela:[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1],[4.0,6.8]],utara:[['kaca',-37,-32.6],['pintu',-28.4,-26.4],['kaca',-23.6,-21.2],['pintu',-20.6,-18.6]],selatan:[['pintu',-33.8,-32],['kaca',-30.4,-27.6],['pintu',-26.4,-24.6],['kaca',-23.4,-20.8],['pintu',-20.2,-18.4]]});
 papan(B,VH.PAPAN_LIFT.pelat(5),'t',-X0-.03,3.08,1,1.55,.54,'tanda7');nama(B,6,'u',-27.4,KU+.03);nama(B,8,'u',-19.6,KU+.03);nama(B,9,'s',-32.9,KS-.03);nama(B,7,'s',-25.5,KS-.03);nama(B,11,'s',-19.3,KS-.03);
 dd(-24.5,-24.38,Z0,KU-.12);B.halang(-24.6,-24.28,Z0,KU);for(const x of[-31,-24]){dd(x,x+.12,KS+.12,Z1);B.halang(x-.1,x+.22,KS,Z1)}
 bangsal(B,nyala);bermain(B,nyala);posAnak(B,nyala);kamar(B,nyala);tindakan(B,nyala)}

const BG=[-38.2,-24.4,-12,-.4],MN=[-24.5,-17.7,-12,-.4],KM=[-31,-23.9,KS,10],TD=[-38.2,-30.9,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.zonaRuang('l3barat',barat,BAHAN,{anak1:[-38.4,-31.25,-12,-8.6],anak2:[-31.25,-24.44,-12,-8.6],anaktengah:[-38.4,-24.44,-8.6,-.4],main:[-24.44,-17,-12,-.4],pos:[-23.94,-17,KS,10],kamar:[-30.94,-23.94,KS,10],tindakan:[-38.4,-30.94,KS,10]});
const TA='Tempat tidur anak: pagar selalu terpasang dan roda terkunci supaya anak tidak jatuh. Orang tua boleh menemani di sampingnya.';
VH.selesaiLantai(3,{
 tinggi:(x,z)=>(x>-17.8&&x<=-15.8&&z>-.3&&z<2.3)||(x>-38.2&&x<-17.6&&z>-12&&z<10)?c:0,
 papan:[{f:'keperawatan.html',t:'Pengkajian awal A sampai E',p:[-X1+.05,1.75,8.35],u:[.3,1.8,1.8]}],
 ket:[...TT.map(x=>ket(TA,[x,.95,-10.85],[.95,1,1.7],BG)),...[-29.2,-25.9].map(x=>ket(TA,[x,.95,8.9],[.95,1,1.7],KM)),ket('Nebulizer: mengubah obat cair menjadi uap halus yang dihirup anak lewat masker.',[-30.55,.9,-10.6],[.5,.7,.5],BG),
  ket('Ruang bermain: bermain membantu anak mengurangi rasa takut dan tetap berkembang selama dirawat.',[-21.2,.5,-8],[3.6,1,2.2],MN),ket('Rak mainan dan buku: mainan dibersihkan setelah dipakai untuk mencegah penularan infeksi.',[-24.15,.7,-5.4],[.5,1.2,2.4],MN),
  ket('Meja tindakan: tindakan yang menimbulkan nyeri dilakukan di ruang ini, supaya tempat tidur tetap terasa aman bagi anak.',[-34.6,.8,7.6],[1.8,.9,.7],TD),ket('Tiang ukur tinggi badan: tinggi dan berat badan dipakai untuk menilai status gizi. Dosis obat anak umumnya dihitung dari berat badan.',[-31.2,1.1,4.9],[.4,2,.5],TD)]});
})();
