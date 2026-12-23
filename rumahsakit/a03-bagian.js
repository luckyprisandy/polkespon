/* AVATAR Virtual Hospital · A03 — bagian yang dipakai bersama oleh lantai 2 ke atas dan basement: dinding berpintu, meja petugas, lemari, dan alat bantu letak. */
(function(){
const VH=window.VH,{W,L0:c,papan,N,Alat,layar,kursiKerja}=VH.ALAT,PI=Math.PI;
const PUTIH=0xf3f4f0,ABU=0xc3cacb,HITAM=0x24292b,GELAP=0x3a4245,KRIM=0xf1ece0,KROM={k:'logam'},ARAH={u:0,s:PI,b:PI/2,t:-PI/2},ROSA=0xdf9fbd;
const titik=(A,x,y,z)=>new THREE.Vector3(x,y,z).applyMatrix4(A.M);
const lokal=(A,B,r,ar,x,y,z,w,h,k='tanda7')=>{const p=titik(A,x,y,z);papan(B,r,ar,p.x,p.y,p.z,w,h,k)};
const halang=(A,B,x0,x1,z0,z1)=>{const p=titik(A,x0,0,z0),q=titik(A,x1,0,z1);B.halang(Math.min(p.x,q.x),Math.max(p.x,q.x),Math.min(p.z,q.z),Math.max(p.z,q.z))};
/* kotak bening: empat sisi dan tutup */
const bening=(A,B,x0,x1,y0,y1,z0,z1,tutup=1)=>{const f=(...P)=>B.poli(P.map(p=>titik(A,...p).toArray()),0xd9f0f2,{k:'kaca',terang:.95});f([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);f([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);f([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);if(tutup)f([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0])};

/* dinding sepanjang x di z..z+s*0,12 dengan pintu dan jendela: buka = [jenis, x awal, x akhir] */
/* sisi koridor: panel setinggi pinggang, pegangan tangan, dan pita ornamen di bawah plafon. gaya: 'kayu' atau warna panel yang mudah dibersihkan */
function sisiKoridor(B,z,s,x0,x1,buka,gaya){const kayu=gaya==='kayu',m=(P,e)=>P.map(([x,y])=>[x,y,z-s*e]),bidang=(p,q,y0,y1,e)=>m(s<0?[[p,y0],[q,y0],[q,y1],[p,y1]]:[[q,y0],[p,y0],[p,y1],[q,y1]],e);
 const ruas=(p,q)=>{if(q-p<.12)return;B.poli(bidang(p,q,c+.1,c+.86,.006),kayu?W.kayuM:gaya,{gain:kayu?1.5:1.15});B.poli(bidang(p,q,c,c+.1,.012),kayu?0x4a3527:0x6d8683);
  const a=z-s*.045,b=z-s*.085;B.kotak(p+.03,q-.03,c+.84,c+.92,Math.min(a,b),Math.max(a,b),kayu?W.kayu:0xf4f3ec,{gain:1.2});for(const x of[p+.12,q-.12])B.kotak(x-.02,x+.02,c+.86,c+.9,Math.min(z,a),Math.max(z,a),N.logam)};
 let x=x0;for(const[j,p,q]of buka)if(j==='pintu'){ruas(x,p-.05);x=q+.05}ruas(x,x1);
 const u=(x1-x0)/.96;B.poli(bidang(x0,x1,3.36,3.6,.008),0xffffff,{k:'pita',gain:1.2,uv:[[0,0],[u,0],[u,1],[0,1]]})}
function sekatX(B,dd,z,s,x0,x1,buka,gaya){if(gaya)sisiKoridor(B,z,s,x0,x1,buka,gaya);const a=Math.min(z,z+s*.12),b=a+.12,y=c+.95;let x=x0;for(const[j,p,q]of buka){if(p>x)dd(x,p,a,b);dd(p,q,a,b,2.5);
  if(j==='pintu'){for(const e of[p,q])B.kotak(e-.05,e+.05,c,2.55,a-.03,b+.03,W.kayu);B.kotak(p,q,2.47,2.55,a-.03,b+.03,W.kayu)}
  else{dd(p,q,a,b,c,y);const m=z+s*.06;B.poli([[p,y,m],[q,y,m],[q,2.5,m],[p,2.5,m]],0xd9eeec,{k:'kaca',terang:.95});for(const[f,g]of[[y-.03,y+.03],[2.46,2.52]])B.kotak(p,q,f,g,a-.03,b+.03,W.kayu);const n=Math.max(1,Math.round((q-p)/2.2));for(let i=0;i<=n;i++){const e=p+(q-p)*i/n;B.kotak(e-.035,e+.035,y,2.5,a-.02,b+.02,W.kayu)}}
  B.halang(x,j==='pintu'?p:q,z-.15,z+.15);x=q}
 if(x<x1){dd(x,x1,a,b);B.halang(x,x1,z-.15,z+.15)}}
/* bola latihan persalinan dan alasnya */
function bola(B,x,z){const A=new Alat(B,x,z);A.m(VH.geo('bola-besar',()=>new THREE.SphereGeometry(1,20,14)),0,.35,0,.33,.32,.33,0x8a6fb0);A.l(0,.01,0,[[.17,.0],[.23,.01],[.23,.06],[.17,.05]],ABU,{seg:18});B.halang(x-.35,x+.35,z-.35,z+.35)}
/* meja pos perawat: muka kayu di z muka, petugas di sisi lain (s = arah petugas) */
function pos(B,x0,x1,z,s,monitor){const a=Math.min(z,z+s*.3),b=a+.3;B.kotak(x0,x1,c,c+1.0,a,b,W.kayuM,{gain:1.4});const m=s>0?a-.04:b;for(let x=x0+.2;x<x1;x+=.42)B.kotak(x-.05,x+.05,c+.1,c+.95,m,m+.04,W.kayu);B.kotak(x0-.1,x1+.1,c+1.0,c+1.05,a-.1,b+.1,0xeae6da);const d=z+s*.3,e=z+s*1.0;B.kotak(x0,x1,c+.7,c+.75,Math.min(d,e),Math.max(d,e),0xeae6da);for(const x of[x0+.03,x1-.03])B.kotak(x-.03,x+.03,c,c+.7,Math.min(d,e),Math.max(d,e),PUTIH);B.halang(x0-.1,x1+.1,Math.min(z,e),Math.max(z,e));
 for(const x of monitor){layar(B,x,z+s*.55,s>0?'u':'s',.75);kursiKerja(B,x,z+s*1.6,s>0?'s':'u',0x4f7fa8)}}
/* lemari alat bersih, muka ke +z lokal */
function lemari(B,x,z,ar,w=1.8){const A=new Alat(B,x,z,ARAH[ar]),n=Math.round(w/.6);A.b(0,1.0,.2,w,2.0,.38,KRIM,{r:.02});for(let i=0;i<n;i++){const a=-w/2+(i+.5)*w/n;A.e(a,1.0,.395,w/n-.03,1.88,.014,0xfaf6ec,{r:.006});A.e(a+w/n*.36,1.05,.41,.015,.14,.02,N.logam,Object.assign({r:.005},KROM))}halang(A,B,-w/2-.05,w/2+.05,0,.45)}

/* bidang warna setinggi pinggang pada dinding, dengan lis kayu */
const lis=(B,x0,x1,z0,z1,w)=>{const t=x1-x0<.1;B.kotak(x0,x1,c,c+1.05,z0,z1,w,{gain:1.2});B.kotak(x0-(t?.005:0),x1+(t?.005:0),c+1.03,c+1.08,z0-(t?0:.005),z1+(t?0:.005),W.kayu)};

/* dinding lift: pita ornamen di bawah plafon, dan taman tegak di kedua ujungnya bila diminta */
function hiasLift(B,taman){for(const[a,b]of[[-15.8,-.9],[.9,15.8]])B.poli([[a,3.3,-3.822],[b,3.3,-3.822],[b,3.602,-3.822],[a,3.602,-3.822]],0xffffff,{k:'pita',gain:1.5,uv:[[0,0],[13,0],[13,1],[0,1]]});if(taman)for(const a of[-13.9,10.1])VH.tamanTegak(B,a,-3.83)}
VH.ALAT2={hiasLift,titik,lokal,halang,bening,sekatX,bola,pos,lemari,lis,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH,ROSA};
})();
