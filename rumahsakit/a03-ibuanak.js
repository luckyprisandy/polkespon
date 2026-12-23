/* AVATAR Virtual Hospital · A06 — bagian bersama lantai 2 sampai 4: lobi lift di tepi atrium, bayi, penghangat bayi, kursi rebah, tempat tidur anak, dan meja bermain. */
(function(){
const VH=window.VH,{W,D,rumpun,L0:c,papan,pot,bangku,N,Alat,MONITOR}=VH.ALAT,{lokal,halang,bening,PUTIH,ABU,HITAM,GELAP,KROM,ARAH}=VH.ALAT2,PI=Math.PI,ATAP=3.6;
const dinding=B=>(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85});
const lampu=B=>(x,z,p=0)=>B.kotak(x-(p?.3:.6),x+(p?.3:.6),ATAP-.04,ATAP,z-(p?.7:.3),z+(p?.7:.3),0xffffff,{terang:1.3});

/* bayi terbungkus selimut di (x, y, z) lokal, kepala ke -z lokal */
function bayi(A,x,y,z,w=0xf3dbe6){A.b(x,y+.055,z+.08,.17,.11,.34,w,{r:.05});A.b(x,y+.075,z-.03,.13,.08,.1,0xffffff,{r:.035});A.m(VH.geo('kepala',()=>new THREE.SphereGeometry(1,12,9)),x,y+.075,z-.14,.055,.055,.06,0xd9a37f);A.l(x,y+.078,z-.15,[[.057,0],[.056,.02],[.04,.045],[0,.058]],w===0xf3dbe6?0xc9708f:0x7fa9c9,{rx:-1.35,seg:12})}
/* penghangat bayi: kasur berdinding akrilik di bawah pemanas pancaran */
function penghangat(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.3,.3])for(const s of[-.05,.6])A.roda(a,s,.055);A.b(0,.17,.28,.7,.08,.8,ABU,{r:.03});A.b(0,.5,.0,.3,.6,.16,PUTIH,{r:.04});A.b(0,.62,.3,.6,.2,.5,PUTIH,{r:.03});for(const y of[.575,.67])A.e(0,y,.553,.54,.08,.01,0xe4e9e7,{r:.004});A.b(0,.86,.32,.76,.1,.66,PUTIH,{r:.035});A.b(0,.93,.32,.66,.05,.56,0xffffff,{r:.022});bayi(A,0,.95,.36);
 bening(A,B,-.37,.37,.91,1.1,.0,.64,0);A.b(0,1.4,-.08,.16,1.3,.1,PUTIH,{r:.03});A.b(0,2.06,.2,.72,.13,.36,PUTIH,{r:.045});A.e(0,1.99,.22,.56,.012,.14,0xff9a5a,{r:.003,terang:1.1});for(const s of[-1,1])A.e(s*.25,1.992,.34,.1,.01,.05,0xfff6dd,{r:.003,terang:1.3});
 A.b(0,1.52,-.0,.36,.26,.06,GELAP,{r:.02});lokal(A,B,MONITOR,ar,0,1.52,.034,.3,.21,'tanda3');A.s(.27,1.3,.0,.045,.2,0x2f8f4a,{seg:12});A.p([[.27,1.2,.02],[.34,1.05,.1],[.3,.98,.26],[.16,.99,.3]],.007,0xb8e0c0,{n:9});halang(A,B,-.45,.45,-.2,.72)}
/* kursi rebah untuk perawatan metode kanguru, bayi didekap orang tua di atasnya */
function kursiKanguru(B,x,z,ar,jok=0x8a9fc4){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,.2,.05,.66,.28,.62,jok,{r:.07});A.b(0,.4,.08,.56,.16,.6,jok,{r:.065});A.b(0,.8,-.3,.58,.86,.17,jok,{r:.07,rx:-.3});A.b(0,1.12,-.36,.36,.2,.1,0xffffff,{r:.045,rx:-.3});for(const s of[-1,1])A.b(s*.36,.5,.02,.15,.5,.66,jok,{r:.06});A.b(0,.3,.62,.5,.14,.42,jok,{r:.055,rx:.35});halang(A,B,-.45,.45,-.5,.85)}

/* sekat kaca buram berbingkai kayu di antara tempat tidur, sepanjang z */
function sekatKaca(B,x,z0,z1){B.kotak(x-.03,x+.03,c+.06,c+.2,z0,z1,W.kayuM,{gain:1.3});B.kotak(x-.03,x+.03,c+2.0,c+2.08,z0,z1,W.kayuM,{gain:1.3});for(const z of[z0+.03,z1-.03])B.kotak(x-.035,x+.035,c,c+2.08,z-.03,z+.03,W.kayu);B.poli([[x,c+.2,z1],[x,c+.2,z0],[x,c+2,z0],[x,c+2,z1]],0xe4f1f0,{k:'kaca',terang:1.1});B.halang(x-.08,x+.08,z0,z1)}
/* tempat tidur anak berpagar tinggi; kepala di dinding, badan ke +z lokal */
function ranjangAnak(B,x,z,ar,kain){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.32,.32])for(const s of[.25,1.4])A.roda(a,s,.06);A.b(0,.2,.83,.66,.07,1.2,ABU,{r:.03});for(const s of[.45,1.2])A.e(0,.38,s,.3,.32,.12,PUTIH,{r:.02});A.b(0,.58,.83,.8,.08,1.5,PUTIH,{r:.03});
 A.b(0,.69,.83,.72,.13,1.42,0xffffff,{r:.05});A.b(0,.72,1.1,.75,.13,.86,kain,{r:.05});A.b(0,.8,.32,.46,.1,.28,0xffffff,{r:.045});
 for(const s of[-1,1]){for(const y of[.72,1.1])A.e(s*.4,y,.83,.028,.028,1.44,PUTIH,{r:.01});for(let i=0;i<9;i++)A.k(s*.4,.91,.17+i*.165,.014,.36,.014,PUTIH)}
 for(const s of[.08,1.58]){A.b(0,.93,s,.86,.62,.05,kain,{r:.024});A.b(0,1.0,s,.6,.3,.06,0xffffff,{r:.024})}
 /* boneka beruang */const C=(a,y,s,r,w)=>A.m(VH.geo('bulat-kecil',()=>new THREE.SphereGeometry(1,8,6)),a,y,s,r,r,r,w);C(.2,.86,.62,.085,0xb98a5a);C(.2,.985,.6,.065,0xc79a68);for(const s of[-1,1]){C(.2+s*.05,1.035,.59,.025,0xb98a5a);C(.2+s*.075,.84,.68,.035,0xc79a68)}C(.2,.975,.655,.028,0xf0dcc0);
 halang(A,B,-.48,.48,0,1.66)}
/* meja kecil dengan dua kursi anak dan balok susun */
function mejaMain(B,x,z){const A=new Alat(B,x,z);A.s(0,.42,0,.42,.04,0xf6f0e2,{seg:20});A.s(0,.2,0,.05,.4,W.kayuM,{seg:10});for(const[a,s,w]of[[-.62,.1,0xe07a5f],[.5,-.45,0x5f93c9]]){A.b(a,.25,s,.32,.06,.32,w,{r:.025});for(const p of[-.11,.11])for(const q of[-.11,.11])A.s(a+p,.11,s+q,.016,.22,W.kayu,{seg:6});A.b(a,.42,s-.14,.3,.24,.04,w,{r:.018})}[[-.12,.05,0xd9534f],[.06,.12,0xf0c24b],[.1,-.1,0x5fae6b]].forEach(([a,s,w])=>A.e(a,.48,s,.085,.085,.085,w,{r:.01}));A.e(-.04,.56,.06,.085,.085,.085,0x5f7fc9,{r:.01});B.halang(x-.8,x+.8,z-.6,z+.6)}

/* lobi lift lantai 2 sampai 4: balkon di atas atrium, dengan pagar kaca, tanaman, dan pandangan ke halaman lewat tirai kaca */
function lobiAtrium(B,o){const lt=o.lt,bawah=-4.5*(lt-1)+.1,atas=22.5-4.5*lt,dd=dinding(B),nyala=lampu(B);
 B.kotak(-16,16,.02,c,-4,3.9,N.lantai,{k:'lantai'});B.kotak(-15.8,15.8,ATAP,ATAP+.1,-3.9,2,0xfcfaf4,{k:'plafon',gain:3});B.kotak(-16,16,ATAP-.02,ATAP+.42,1.9,2.02,W.kayuM,{gain:1.4});
 for(const s of[-1,1])B.kotak(Math.min(s,s*15.8),Math.max(s,s*15.8),c,ATAP,-4,-3.88,W.kayuM,{gain:1.5});B.kotak(-1,1,2.5,ATAP,-4,-3.88,W.kayuM,{gain:1.5});for(let x=-15.4;x<15.6;x+=.55)if(Math.abs(x)>5.4&&(x<-12.2||x>-7.8)&&(x<7.6||x>12.4))B.kotak(x-.05,x+.05,c,ATAP,-3.88,-3.83,W.kayu);
 for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,-3.9,-3.82,W.gelap);B.kotak(-1.08,1.08,2.5,2.62,-3.9,-3.82,W.gelap);
 for(const x of[-3.4,3.4]){B.kotak(x-1.05,x+1.05,c,2.65,-3.88,-3.82,W.gelap);for(const q of[-.46,.46])B.kotak(x+q-.44,x+q+.44,c+.02,2.5,-3.82,-3.79,0xb9c0c2);B.kotak(x-.3,x+.3,2.72,2.86,-3.88,-3.83,W.lime,{terang:1})}for(const x of[-2.1,1.4])B.kotak(x-.07,x+.07,1.1,1.4,-3.88,-3.84,0xdfe6e6);
 VH.ALAT2.hiasLift(B);papan(B,VH.PAPAN_LIFT.pelat(5),'u',0,3.22,-3.81,1.55,.54,'tanda7');B.kotak(-11.25,-8.75,.62,3.12,-3.88,-3.84,W.kayuM,{gain:1.2});o.depan(B);
 /* dinding samping, terbuka ke koridor kedua sayap */
 for(const s of[-1,1]){const a=s<0?-16:15.8,sisi=(p,q,y0,y1)=>B.kotak(a,a+.2,y0,y1,p,q,N.dinding,{gain:1.35});sisi(-4,-.3,c,ATAP);sisi(2.3,4,c,ATAP);sisi(-.3,2.3,2.6,ATAP);/* menerus sampai tirai kaca dan atap atrium */sisi(4,6.3,bawah,atas);sisi(1.95,4,ATAP,atas);sisi(1.95,4,bawah,c);B.halang(s<0?-17:15.7,s<0?-15.7:17,-4,-.3);B.halang(s<0?-17:15.7,s<0?-15.7:17,2.3,4.3)}
 o.sisi(B);
 /* bak tanaman di tepi atrium, tepat di bawah rumpun yang sudah ada pada pelat lantai gedung */
 for(const x of[-13,-6.5,6.5,13]){B.kotak(x-1.6,x+1.6,c,c+.5,2.5,3.35,W.batu,{gain:1.1});B.kotak(x-1.5,x+1.5,c+.5,c+.53,2.58,3.27,W.tanah);B.halang(x-1.7,x+1.7,2.4,4)}B.halang(-16.5,16.5,3.45,4.6);
 /* lantai 3 dan 4: balkon gedung dilepas (VH.potongHub), jadi tepi lantai, pagar kaca, dan perdunya dibuat di sini */if(o.balkon){B.kotak(-16,16,-.4,.02,3.6,3.9,0xfbefdc,{gain:1.35});B.kotak(-16,16,c,1.15,3.82,3.88,W.kacaT,{k:'kaca'});B.kotak(-16,16,1.15,1.2,3.8,3.9,W.kayuM,{gain:1.4});for(const x of[-13,-6.5,6.5,13])for(const q of[-.8,.8])rumpun(B,x+q,c+.45,2.92,1.9,1.25,D.perdu,x+q);/* tajuk pohon atrium di luar pagar */if(lt===3)for(const x of[-9,9]){B.silinder(x,-8.9,4.85,.15,9.9,W.tanah,{seg:6,r2:.08});rumpun(B,x,.2,4.85,1.9,2.9,D.tajuk,.5)}}
 for(const x of[-12,-6,0,6,12])nyala(x,-1);for(const x of[-9,-3,3,9])nyala(x,1);
 /* muka dalam kedua sayap, terlihat menyerong lewat tirai kaca */
 for(const s of[-1,1]){const K=(p,q,...r)=>B.kotak(Math.min(s*p,s*q),Math.max(s*p,s*q),...r);K(16.3,17.2,bawah,atas,6.3,25.8,W.kaca);for(let n=2-lt;n<6-lt;n++)K(16.1,17.2,n*4.5-.35,n*4.5+.75,6.3,26.2,W.putih);for(let n=2-lt;n<5-lt;n++)for(let z=8;z<25;z+=6)for(let i=0;i<6;i++)K(16,16.3,n*4.5+.6,n*4.5+4.3,z+i*.5,z+i*.5+.2,W.kayu)}
 /* ruang tunggu keluarga */for(const x of[-9.7,-6.3])bangku(B,x,1.4,4,-1);for(const x of[6.3,9.7])bangku(B,x,1.4,4,-1);B.kotak(-11.6,-4.4,c,c+.012,.4,2.2,0x9dbfb6,{k:'lantai'});B.kotak(4.4,11.6,c,c+.012,.4,2.2,0x9dbfb6,{k:'lantai'});for(const x of[8,-8])papan(B,VH.PAPAN_LIFT.pelat(4),'s',x,3.05,1.88,1.55,.54,'tanda7');
 pot(B,-6.6,-3.3,.9);pot(B,6.6,-3.3,.9);pot(B,-15.1,-3.2,1);pot(B,15.1,-3.2,1);
 B.kotak(-.18,.18,c,c+.012,-3.6,1,0xd9b23c)}

Object.assign(VH.ALAT2,{dinding,lampu,bayi,penghangat,kursiKanguru,sekatKaca,ranjangAnak,mejaMain,lobiAtrium});
})();
