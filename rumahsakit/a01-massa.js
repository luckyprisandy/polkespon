/* AVATAR Virtual Hospital · A01.2 — massa, fasad, papan nama, jalan, courtyard, dan tanaman.
   Mengikuti docs/hospital-handoff/references/01-approved-hero.png dan DESIGN_SPEC.md. Motif ukir dibuat prosedural (rumahsakit/alat/tekstur.py), bukan salinan motif adat tertentu. */
(function(){
const VH=window.VH;
const U=VH.UKURAN={X:40,Z:30,SAYAP:24,FH:4.5,LANTAI:5,TINGGI:22.5,KAWASAN:75,BENTANG:6,MIRING:4};
const PI=Math.PI,W={batu:0xdccdb3,batuT:0xc9b797,putih:0xf3efe4,kayu:0x9a5f33,kayuM:0xb67a45,kaca:0x2c4a50,kacaT:0x7fb6b5,atap:0x34393c,atapA:0x59626a,teal:0x006b68,tealM:0x1ca69c,lime:0xc6dc1d,merah:0x9e2a2b,hijau:0x4f7c42,hijauM:0x6b9a4e,tanah:0x6a5138,aspal:0x565b5e,pave:0xc9c1b1,rumput:0x6c9449,gelap:0x23292b,hangat:0xffe2ae};
/* warna -> bahan bertekstur */
const BAHAN={[W.batu]:'batu',[W.batuT]:'batu',[W.pave]:'batu',[W.kayu]:'kayu',[W.kayuM]:'kayu',[W.kaca]:'jendela',[W.rumput]:'tanah',[W.aspal]:'tanah'};
/* potongan atlas (piksel) */
const T={nama:[0,0,1024,300],igd:[0,300,640,150],prasasti:[0,450,640,160],lobi:[640,300,384,100],pintuIgd:[640,400,384,100],servis:[640,500,384,100],courtyard:[640,600,384,100]};
const D={palem:[4,2,980,252],tajuk:[4,262,504,500],perdu:[520,330,500,308],bunga:[520,680,500,344],gantung:[4,768,504,250]};
const muka=(B,r,x0,x1,y0,y1,z,o)=>B.atlas('tanda',[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],r,o);
/* dua kartu daun bersilang */
function rumpun(B,x,y,z,w,h,r,a=0){for(let i=0;i<2;i++){const t=a+i*1.57,c=Math.cos(t)*w/2,s=Math.sin(t)*w/2;B.atlas('daun',[[x-c,y,z-s],[x+c,y,z+s],[x+c,y+h,z+s],[x-c,y+h,z-s]],r,{g:[.62,.62,1.12,1.12]})}}
/* sulur gantung di tepi lantai: ar 'x' atau 'z' */
function gantung(B,ar,a0,a1,y,m,h=1.7){const n=Math.max(1,Math.round((a1-a0)/3.4)),d=(a1-a0)/n;for(let i=0;i<n;i++){const p=a0+i*d,q=p+d,g=[.8,.8,1.1,1.1],k=h*(.75+.25*((i*7)%4)/3);B.atlas('daun',ar==='x'?[[p,y-k,m],[q,y-k,m],[q,y,m],[p,y,m]]:[[m,y-k,p],[m,y-k,q],[m,y,q],[m,y,p]],D.gantung,{g})}}
const YA=U.ATAP=23.4; /* permukaan dek rooftop */
const FH=U.FH,Y5=18; /* L1–L4 menyatu di fasad, L5 mundur di bawah atap */
/* titik sambung untuk tahap berikutnya */
VH.ANCHOR={lobi:{p:[8,0,25.4],t:'Lobi utama'},igd:{p:[-19,0,21.5],t:'Instalasi Gawat Darurat'},servis:{p:[-28,0,-30.2],t:'Akses servis dan basement'},courtyard:{p:[0,0,-14.2],t:'Pintu courtyard'},lift:{p:[0,0,-3.8],t:'Lift'},koridorIgd:{p:[-17,0,1],t:'Koridor IGD'},lab:{p:[-23,0,-5],t:'Laboratorium dan radiologi'},farmasi:{p:[27.7,0,-5],t:'Farmasi dan hemodialisis'},poli:{p:[17,0,1],t:'Poliklinik'}};

/* atap lebar: sisi bawah kayu naik ke arah tepi, tepi charcoal, atas landai */
function atap(B,x0,x1,z0,z1,y,o={}){const ov=o.ov||6,ox0=x0-(o.w||ov),ox1=x1+(o.e||ov),oz0=z0-(o.n||ov),oz1=z1+(o.s||ov+1),up=o.naik||.9,f=o.depan||.9,t=.5;const hs=y+up+f,hn=y+up;
 const I=[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],O=[[ox0,hs,oz1],[ox1,hs,oz1],[ox1,hn,oz0],[ox0,hn,oz0]],T=O.map(p=>[p[0],p[1]+t,p[2]]);
 if(o.dek)return dekAtap(B,I,O,T,o.dek);
 for(let i=0;i<4;i++){const j=(i+1)%4;B.poli([I[i],O[i],O[j],I[j]].reverse(),W.kayuM,{gain:i===0?2.2:1.95,g:[.62,1.05,1.05,.62].reverse()});B.poli([O[i],O[j],T[j],T[i]],W.atap)}
 const d=5,R=[[x0+d,y+up+1.9,z1-d],[x1-d,y+up+1.9,z1-d],[x1-d,y+up+1.9,z0+d],[x0+d,y+up+1.9,z0+d]];for(let i=0;i<4;i++){const j=(i+1)%4;B.poli([T[i],T[j],R[j],R[i]],W.atapA)}B.poli(R,W.atapA,{gain:1.12})}


/* atap berteras: tepi, sisi bawah, dan bibir charcoal tetap; bagian tengahnya menjadi dek datar berparapet */
function dekAtap(B,I,O,T,k){const y=k.y,m=1.2,P=[[I[0][0]-m,I[0][2]+m],[I[1][0]+m,I[1][2]+m],[I[2][0]+m,I[2][2]-m],[I[3][0]-m,I[3][2]-m]],h=y+1.1,l=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 for(let i=0;i<4;i++){const j=(i+1)%4,ruas=(u,v)=>{const a=l(I[i],I[j],u),b=l(O[i],O[j],u),c=l(O[i],O[j],v),d=l(I[i],I[j],v),e=l(T[i],T[j],u),f=l(T[i],T[j],v),g=[P[i][0]+(P[j][0]-P[i][0])*u,h,P[i][1]+(P[j][1]-P[i][1])*u],q=[P[i][0]+(P[j][0]-P[i][0])*v,h,P[i][1]+(P[j][1]-P[i][1])*v];
  B.poli([a,b,c,d].reverse(),W.kayuM,{gain:i===0?2.2:1.95,g:[.62,1.05,1.05,.62].reverse()});B.poli([b,c,f,e],W.atap);B.poli([e,f,q,g],W.atapA);const g0=[g[0],y-.2,g[2]],q0=[q[0],y-.2,q[2]];B.poli([q0,g0,g,q],W.putih);if(u>0)B.poli([a,b,e,g,g0].reverse(),W.putih);if(v<1)B.poli([d,c,f,q,q0],W.putih)};
  if(i===k.sisi){const z0=I[i][2],z1=I[j][2],t=z=>(z-z0)/(z1-z0),a=t(k.z[0]),b=t(k.z[1]);ruas(0,Math.min(a,b));ruas(Math.max(a,b),1)}else ruas(0,1)}
 /* lantai dek; isinya digambar oleh a11-rooftop.js saat pengunjung berada di sana */
 B.poli(P.map(q=>[q[0],y-.06,q[1]]),W.pave,{gain:.72});if(k.heli){const[x,z]=k.heli,c=(R,t,w)=>B.poli(Array.from({length:36},(_,i)=>[x+Math.sin(i/18*PI)*R,y-t,z+Math.cos(i/18*PI)*R]),w,{k:'padat'});c(9.6,.045,0xeef0ec);c(9.1,.04,0x4d5558);for(const[a,b]of[[1.7,5.2],[5.2,1.7]])B.kotak(x-a,x+a,y-.05,y-.025,z-b,z+b,0xf4f5f2,{k:'padat'})}}
/* panel kisi kayu: dinding kayu gelap tipis + bilah menonjol. arah: 'x' (menghadap ±z) atau 'z' (menghadap ±x) */
function kisi(B,ar,a0,a1,y0,y1,muka,s,o={}){const n=Math.max(3,Math.round((a1-a0)/(o.jarak||.55)));for(let i=0;i<n;i++){const a=a0+(i+.5)*(a1-a0)/n;ar==='x'?B.kotak(a-.1,a+.1,y0,y1,Math.min(muka,muka+s*.32),Math.max(muka,muka+s*.32),W.kayu):B.kotak(Math.min(muka,muka+s*.32),Math.max(muka,muka+s*.32),y0,y1,a-.1,a+.1,W.kayu)}}

/* satu sayap 24 x 60 m. s=-1 barat, 1 timur */
function sayap(s){const B=new VH.Zona(s<0?'sayap-barat':'sayap-timur',BAHAN);const x0=s<0?-40:16,x1=x0+24,zb=-30,zf=30-U.MIRING;
 const zi=y=>30-U.MIRING*(y-FH)/(Y5-FH); /* bidang muka miring, L2–L4 */
 /* L1: kaca mundur, kolom batu */
 if(s>0){/* sayap timur: bagian depan berongga untuk Poliklinik (a02-poli.js) dengan pintu sendiri di sisi depan, bagian belakang untuk farmasi dan hemodialisis (a02-farmasi.js) */
  const dd=(a,b,c,d,y0=0,y1=FH)=>{B.kotak(a,b,y0,y1,c,d,W.kaca);if(!y0)B.kotak(a-(a<18?.1:0),b+(b>38?.1:0),0,.5,c,d+(d>28?.1:0),W.batuT)};
  dd(38.25,38.4,-29,28.4);dd(17.6,38.4,-29,-28.85);B.kotak(17.5,38.5,0,.5,-29.1,-29,W.batuT);dd(17.6,17.68,-29,-5);dd(17.6,26,28.25,28.4);dd(29,38.4,28.25,28.4);dd(26,29,28.25,28.4,3);for(const[c,d]of[[-5,-.3],[2.3,28.4]])dd(17.6,17.68,c,d);dd(17.6,17.68,-.3,2.3,3)}
 else{/* sayap barat: bagian depan berongga untuk IGD (a02-igd.js), bagian belakang untuk lab dan radiologi (a02-lab.js) */
  const dd=(a,b,c,d,y0=0,y1=FH)=>{B.kotak(a,b,y0,y1,c,d,W.kaca);if(!y0)B.kotak(a-(a<-38?.1:0),b+(b>-18?.1:0),0,.5,c,d+(d>28?.1:0),W.batuT)};
  dd(-38.4,-38.25,-29,28.4);dd(-38.4,-17.6,-29,-28.85);B.kotak(-38.5,-17.5,0,.5,-29.1,-29,W.batuT);dd(-17.68,-17.6,-29,-5);dd(-38.4,-17.6,28.25,28.4);for(const[c,d]of[[-5,-.3],[2.3,18],[25,28.4]])dd(-17.68,-17.6,c,d);dd(-17.68,-17.6,18,25,3.1);dd(-17.68,-17.6,-.3,2.3,3)}
 for(let z=zb+3;z<zf;z+=U.BENTANG)for(const x of[x0+.8,x1-.8])if(s>0||z!==21||x<-20)B.kotak(x-.45,x+.45,0,FH,z-.45,z+.45,W.batu);
 for(const x of[x0+.8,x0+8,x1-8,x1-.8])B.prisma(x-.6,x+.6,[[28,0],[29.6,0],[30,FH],[27.4,FH]],W.batu);
 /* L2–L4: inti kaca gelap + pelat putih tiap lantai */
 B.prisma(x0+.7,x1-.7,[[zb+.7,FH],[29.3,FH],[zf-.7,Y5],[zb+.7,Y5]],W.kaca);
 for(let n=1;n<=4;n++){const y=n*FH,b=n===4?1.25:1.1,z=zi(Math.max(FH,y));B.prisma(x0,x1,[[zb,y-.35],[z+(n===1?.02:.1),y-.35],[zi(Math.min(Y5,y+b-.35))+.02,y+b-.35],[zb,y+b-.35]],W.putih)}
 /* sisi panjang: tiap bentang 6 m = kisi 3 m + jendela 3 m */
 for(const[X,d]of[[x0,-1],[x1,1]]){for(let n=1;n<4;n++){const y=n*FH+.75,h=FH-1.1;for(let z=zb+.4;z<zf-5;z+=U.BENTANG){const dalam=(s<0?d>0:d<0)&&z+3>-14&&z<6;if(dalam)continue;kisi(B,'z',z,z+3,y-.5,y+h+.45,X-d*.12,d);B.kotak(Math.min(X-d*.55,X-d*.4),Math.max(X-d*.55,X-d*.4),y,y+h,z+4.4,z+4.52,W.gelap)}}}
 /* pilar batu miring di kedua sudut depan */
 for(const[a,b]of[[x0-.25,x0+1.1],[x1-1.1,x1+.25]])B.prisma(a,b,[[24.6,FH-.4],[30.25,FH-.4],[zf+.3,Y5+.95],[zf-4.4,Y5+.95]],W.batu);
 const P=(x,y,o)=>[x,y,zi(y)+o],bid=(a,b,c,d,y0,y1,o,col)=>B.poli([P(a,y0,o),P(b,y0,o),P(c,y1,o),P(d,y1,o)],col);
 const rx=-Math.atan(U.MIRING/(Y5-FH)),pj=(Y5-FH)/Math.cos(rx),ym=(Y5+FH)/2;
 if(s<0){/* muka barat: jendela dan kisi berselang di kiri, panel teal diagonal, pilar batu miring di kanan */
  bid(-26.6,-16.9,-16.9,-19.6,FH+.7,Y5-.3,.16,W.batu);{const y0=FH+.7,y1=Y5-.3,u=x=>(x+31.1)/11.5*400/1024,a=0,b=412/1024;B.poli([P(-31.1,y0,.2),P(-26.6,y0,.2),P(-19.6,y1,.2),P(-24.1,y1,.2)],0xffffff,{k:'tanda',terang:1,uv:[[u(-31.1),a],[u(-26.6),a],[u(-19.6),b],[u(-24.1),b]]})}
  for(let n=1;n<4;n++){const y=n*FH+.8,h=FH-1.2,m=y+h/2,xr=-31.1+(m-FH)/(Y5-FH)*7;for(let x=-38.6;x<xr-.7;x+=.55)if((x+38.6)%6.6<3.8)B.balok(x,m,zi(m)+.12,.2,h+.5,.3,W.kayu,{rx})}
 }else{/* muka timur: dinding kisi penuh untuk nama gedung, segitiga batu di kanan */
  for(let x=17.4;x<38.6;x+=.55){const y0=x>33?FH+.7+(x-33)*2:FH+.7,l=Y5-.4-y0;if(l<1)continue;const m=y0+l/2;B.balok(x,m,zi(m)+.18,.24,l/Math.cos(rx),.34,W.kayu,{rx})}
  bid(17.1,39,39,17.1,FH+.7,Y5-.3,.14,0x5c3a22);B.poli([P(32.4,FH+.7,.5),P(39,FH+.7,.5),P(39,Y5-.6,.5)],0xffffff,{k:'tanda',terang:1,uv:[[413/1024,0],[627/1024,0],[627/1024,410/1024]]});
  /* papan nama di atas kisi */const n0=10.1,n1=15.2;B.atlas('tanda',[P(17.6,n0,.62),P(35,n0,.62),P(35,n1,.62),P(17.6,n1,.62)],T.nama,{terang:1.05})}
 for(const[a,b]of s<0?[[x0+1.3,-24.5]]:[[17.2,39]])gantung(B,'x',a,b,Y5+1,zi(Y5)+.45,1.2);
 gantung(B,'z',zb+1,zf-5,Y5+1.4,x0-.12);gantung(B,'z',zb+1,zf-5,Y5+1.4,x1+.12);
 /* tepi tanaman di atas L4 + L5 mundur dengan pita ornamen */
 for(const[a,b,c,d]of[[x0+.1,x0+1.5,zb+1,zf-5],[x1-1.5,x1-.1,zb+1,zf-5]]){B.kotak(a,b,Y5+.6,Y5+1.5,c,d,W.hijau);}
 B.kotak(x0+2.6,x1-2.6,Y5,U.TINGGI-1.6,zb+2.6,zf-2,W.kaca);B.kotak(x0+2.4,x1-2.4,U.TINGGI-1.7,U.TINGGI,zb+2.4,zf-1.8,0xffffff,{k:'pita'});B.kotak(x0+2.4,x1-2.4,Y5+.6,Y5+1.1,zb+2.4,zf-1.8,W.batuT);
 for(let z=zb+3;z<zf-2;z+=U.BENTANG)for(const X of[x0+2.45,x1-2.45])B.kotak(X-.2,X+.2,Y5,U.TINGGI,z-.2,z+.2,W.gelap);
 /* muka utara */
 for(let n=1;n<4;n++)for(const x of[x0+1.5,x0+9.5,x0+17.5])kisi(B,'x',x,x+4,n*FH+.25,n*FH+3.85,zb+.12,-1);
 atap(B,x0+2.4,x1-2.4,zb+2.4,zf-1.8,U.TINGGI,s<0?{e:4.6,dek:{y:YA,sisi:1,z:[-12,4],heli:[-28,-17.2]}}:{w:4.6,dek:{y:YA,sisi:3,z:[-12,4]}});
 if(s<0){/* IGD: kanopi merah di sisi dalam sayap barat, menghadap halaman ambulans */
  B.kotak(-16.6,-8.6,3.6,5.6,13,36,W.merah);B.poli([[-16.4,3.52,13.2],[-8.8,3.52,13.2],[-8.8,3.52,35.8],[-16.4,3.52,35.8]],W.kayuM,{gain:2.6});for(let z=14.4;z<35.6;z+=1.53)if(Math.abs((z-17)%5)>.6&&Math.abs((z-17)%5)<4.4)B.kotak(-16.2,-9,3.42,3.52,z-.06,z+.06,W.kayu);for(const z of[14,26.6,35]){B.kotak(-10.2,-9.2,0,3.5,z-.5,z+.5,W.batu);B.halang(-10.4,-9,z-.7,z+.7)}
  B.atlas('tanda',[[-16.6,3.66,36.03],[-8.6,3.66,36.03],[-8.6,5.54,36.03],[-16.6,5.54,36.03]],T.igd);B.atlas('tanda',[[-8.57,3.68,35],[-8.57,3.68,27],[-8.57,5.55,27],[-8.57,5.55,35]],T.igd);
  for(const z of[17,22,27,32])B.kotak(-13.2,-12,3.46,3.5,z-.3,z+.3,0xfff4dd,{terang:1.2});
  /* dok servis dan landaian basement (reservasi) di belakang */
  B.kotak(-34,-22,0,3.8,-30.6,-28.9,W.gelap);for(const x of[-31,-25])B.kotak(x-2,x+2,0,3.4,-30.75,-30.6,0x9aa4a6);B.kotak(-36,-20,3.9,4.3,-35,-29.5,W.atap);B.atlas('tanda',[[-26,2.2,-30.8],[-30,2.2,-30.8],[-30,3.24,-30.8],[-26,3.24,-30.8]],T.servis);
 }
 if(s>0){B.halang(15.6,40.4,zb-.9,-28.6);B.halang(38,40.4,-29,29.7);B.halang(15.6,17.8,-29,-4.85);B.halang(15.6,26.6,-5.15,-4.85);B.halang(28.8,40.4,-5.15,-4.85);B.halang(15.6,26,27.2,29.7);B.halang(29,40.4,27.2,29.7);for(const[c,d]of[[-5,-.3],[2.3,29.7]])B.halang(15.6,17.9,c,d)}else{B.halang(-40.4,-15.6,zb-.9,-28.6);B.halang(-40.4,-38,-29,29.7);B.halang(-17.8,-15.6,-29,-4.85);B.halang(-40.4,-24.2,-5.15,-4.85);B.halang(-21.8,-15.6,-5.15,-4.85);B.halang(-40.4,-15.6,27.2,29.7);for(const[c,d]of[[-5,-.3],[2.3,18],[25,29.7]])B.halang(-17.9,-15.6,c,d)}return B}

/* lobi utama dan atrium lantai 1. Lantai jadi di y = 0,15; langit-langit lobi 4,25. */
const L0=VH.LANTAI_LOBI=.15,X0=-5.6,X1=15.8,Z1=27.6;
/* ketinggian lantai yang bisa diinjak; tiap lantai gedung memakai koordinat yang sama dengan alas y = 0,15 */
VH.lantaiKini=1;VH.TINGGI={};VH.diLift=(x,z)=>Math.abs(x)<1.2&&z>-6.5&&z<=-3.9;
VH.tinggi=(x,z)=>VH.diLift(x,z)?L0:VH.TINGGI[VH.lantaiKini](x,z);
VH.TINGGI[1]=(x,z)=>(x>X0&&x<16&&z>6&&z<27.9)||(Math.abs(x)<16&&z>-4&&z<=6)||VH.diIGD(x,z)||VH.diPoli(x,z)||VH.diLab(x,z)||VH.diFarmasi(x,z)?L0:0;
VH.diIGD=(x,z)=>(x<-17.5&&x>-38.2&&z>-5&&z<27.4)||(x<=-15.9&&x>-18&&z>-.4&&z<2.4);
VH.diFarmasi=(x,z)=>x>17.6&&x<38.2&&z>-28.9&&z<=-5;
VH.diLab=(x,z)=>x<-17.6&&x>-38.2&&z>-28.9&&z<=-5;
VH.diPoli=(x,z)=>(x>17.5&&x<38.2&&z>-5&&z<27.4)||(x>=15.9&&x<18&&z>-.4&&z<2.4)||(x>26&&x<29&&z>=27.4&&z<28.6);
const D2=VH.PELAT={direktori:[0,0,600,800],lift:[612,0,412,99],igd:[612,100,412,99],poli:[612,200,412,99],daftar:[612,300,412,99],tunggu:[612,400,412,99],info:[612,500,412,99],lobi:[612,600,412,99],kios:[612,712,240,312]};
/* papan dalam: menghadap 'u' (+z), 's' (-z), 'b' (+x), 't' (-x); c = pusat */
function papan(B,r,ar,x,y,z,w,h,k='tanda2'){const a=w/2,b=h/2,P={u:[[-a,0],[a,0]],s:[[a,0],[-a,0]],b:[[0,a],[0,-a]],t:[[0,-a],[0,a]]}[ar],[p,q]=P;B.atlas(k,[[x+p[0],y-b,z+p[1]],[x+q[0],y-b,z+q[1]],[x+q[0],y+b,z+q[1]],[x+p[0],y+b,z+p[1]]],r)}
function bangku(B,x,z,n,arah){/* kursi tunggu berderet, arah 1 menghadap +z */
 const w=n*.6;B.kotak(x-w/2,x+w/2,L0+.34,L0+.4,z-.06,z+.06,W.gelap);for(const q of[-w/2+.3,w/2-.3])B.kotak(x+q-.04,x+q+.04,L0,L0+.36,z-.24,z+.24,W.gelap);
 for(let i=0;i<n;i++){const c=x-w/2+.3+i*.6;B.empuk(c,L0+.435,z,.54,.08,.5,W.tealM);B.empuk(c,L0+.72,z-arah*.28,.54,.5,.07,W.teal,{rx:-arah*.16})}B.halang(x-w/2,x+w/2,z-.35,z+.35)}
function pot(B,x,z,s,r){B.silinder(x,L0,z,.36*s,.55*s,W.putih,{seg:12,r2:.46*s});B.silinder(x,L0+.5*s,z,.42*s,.06,W.tanah,{seg:12});rumpun(B,x,L0+.5*s,z,1.7*s,1.7*s,r||D.perdu,x+z);B.halang(x-.45*s,x+.45*s,z-.45*s,z+.45*s)}
/* taman tegak selebar 3,8 m berbingkai kayu; z = muka dinding, menghadap +z */
function tamanTegak(B,a,z){const b=a+3.8;B.kotak(a,b,.75,3.4,z,z+.08,0x2c3a2c);for(const[p,q,d,e]of[[a-.08,b+.08,.67,.75],[a-.08,b+.08,3.4,3.48],[a-.08,a,.75,3.4],[b,b+.08,.75,3.4]])B.kotak(p,q,d,e,z,z+.22,W.kayu);
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=a+.05+i*.93+(j%2)*.08,y=.78+j*.84,k=(i*2+j)%3,r=k===0?D.tajuk:k===1?D.perdu:D.gantung,w=1.12,h=k===2?.95:1.02;B.atlas('daun',[[x-.05,y,z+.12],[x+w-.05,y,z+.12],[x+w-.05,Math.min(3.42,y+h),z+.18+.06*(i%2)],[x-.05,Math.min(3.42,y+h),z+.18+.06*(i%2)]],r,{g:[.85,.85,1.15,1.15]})}}
VH.tamanTegak=tamanTegak;
/* lapisan dinding dalam: panel setinggi pinggang dan pita ornamen di bawah plafon. arah papan: u, s, b, t; m = muka dinding; ruas = [awal, akhir] sepanjang dinding */
VH.lapisDinding=(B,ar,m,ruas,w,pita,tinggi=.86)=>{const f=(p,q,y0,y1,e)=>({u:[[p,y0,m+e],[q,y0,m+e],[q,y1,m+e],[p,y1,m+e]],s:[[q,y0,m-e],[p,y0,m-e],[p,y1,m-e],[q,y1,m-e]],b:[[m+e,y0,q],[m+e,y0,p],[m+e,y1,p],[m+e,y1,q]],t:[[m-e,y0,p],[m-e,y0,q],[m-e,y1,q],[m-e,y1,p]]})[ar],kayu=w===W.kayuM;
 for(const[p,q]of ruas){B.poli(f(p,q,L0+.1,L0+tinggi,.006),w,{gain:kayu?1.5:1.15});B.poli(f(p,q,L0,L0+.1,.012),kayu?0x4a3527:0x6d8683);if(kayu)B.poli(f(p,q,L0+tinggi-.06,L0+tinggi,.02),W.kayu)}
 if(pita){const u=Math.round((pita[1]-pita[0])/.96);B.poli(f(pita[0],pita[1],3.36,3.6,.008),0xffffff,{k:'pita',gain:1.2,uv:[[0,0],[u,0],[u,1],[0,1]]})}};
function lobi(B,zi,zf){const lantai=0xfaeed8,plaf=0xf8efdd,c=L0;
 /* lantai dan jalur pemandu dari pintu ke meja informasi */
 B.kotak(X0,16,0,L0,zf,28,lantai,{k:'lantai'});B.kotak(-16,16,0,L0,zi,zf,lantai,{k:'lantai'});B.kotak(7.76,8.24,L0,L0+.008,19.2,26,0xcf9f3a);for(const x of[7.84,7.97,8.1])B.kotak(x,x+.06,L0,L0+.016,19.2,26,0xe6bb58);
 /* keset pintu, lis lantai, dan bintang delapan di tengah atrium */
 B.kotak(5.5,10.5,L0,L0+.014,26,27.45,0x3b4346);for(let i=0;i<9;i++)B.kotak(5.6,10.4,L0+.014,L0+.018,26.1+i*.15,26.16+i*.15,0x586366);
 {const datar=(P,w,y=.006)=>B.poli(P.map(([x,z])=>[x,L0+y,z]),w,{k:'lantai'}),cz=1,TUA=0xb08a5c,TEAL=0x4f9a92,bin=(R,r,w,y)=>{for(let i=0;i<8;i++){const t=i*PI/4,f=(q,a)=>[Math.cos(a)*q,cz+Math.sin(a)*q];datar([f(0,0),f(r,t+PI/8),f(R,t),f(r,t-PI/8)],w,y)}},cincin=(R,l,w)=>{for(let i=0;i<32;i++){const a=i*PI/16,b=a+PI/16,f=(q,e)=>[Math.cos(e)*q,cz+Math.sin(e)*q];datar([f(R,b),f(R+l,b),f(R+l,a),f(R,a)],w)}};cincin(2.95,.12,TUA);cincin(2.5,.3,TEAL);bin(2.4,1.25,TUA,.006);bin(1.7,.9,0xf3e6cd,.009);bin(1.05,.55,TEAL,.012);
  for(const[a,b,d,e]of[[-15.2,15.2,-3.35,-3.2],[-15.2,-3.4,5.2,5.35]])datar([[a,e],[b,e],[b,d],[a,d]],TUA)}
 /* selubung: kaca barat dan selatan, dinding timur, langit-langit */
 B.poli([[X0-.05,c,zf],[X0-.05,c,Z1],[X0-.05,4.4,Z1],[X0-.05,4.4,zf]],0xbfe0dc,{k:'kaca',terang:.9});
 for(const[a,b]of[[X0,5.3],[10.7,X1]])B.poli([[a,c,Z1+.02],[b,c,Z1+.02],[b,4.4,Z1+.02],[a,4.4,Z1+.02]],0xbfe0dc,{k:'kaca',terang:.9});B.poli([[5.3,3.05,Z1+.02],[10.7,3.05,Z1+.02],[10.7,4.4,Z1+.02],[5.3,4.4,Z1+.02]],0xbfe0dc,{k:'kaca',terang:.9});
 for(let x=X0;x<=X1;x+=2.67)B.kotak(x-.07,x+.07,x>5.4&&x<10.6?3:0,4.5,Z1,Z1+.2,W.gelap);for(const x of[5.3,10.7])B.kotak(x-.07,x+.07,0,3.05,Z1,Z1+.2,W.gelap);for(let z=zf+1;z<27.7;z+=2.6)B.kotak(-5.8,-5.6,0,4.5,z-.07,z+.07,W.gelap);B.kotak(X0,15.6,2.95,3.05,Z1,Z1+.15,W.gelap);
 /* pintu geser terbuka */
 for(const[a,b]of[[3.9,5.25],[10.75,12.1]])B.kotak(a,b,.05,2.95,Z1+.24,Z1+.3,W.kacaT);papan(B,D2.lobi,'u',8,3.72,Z1+.26,4,.96);
 B.kotak(X1,16,c,4.4,zf,Z1,0xfff1dc,{gain:1.7});B.kotak(X1-.06,X1,c,1.1,zf,Z1,W.kayuM,{gain:1.2});
 B.kotak(X0,X1,4.25,4.4,zf,Z1,plaf,{terang:.92});
 /* plafon kayu di atas ruang tunggu, pita ornamen, dan taman tegak di kedua ujung dinding lift */
 B.poli([[-5.1,4.225,15],[2.6,4.225,15],[2.6,4.225,25.6],[-5.1,4.225,25.6]],W.kayuM,{gain:2.4});for(const[a,b,d,e]of[[-5.2,2.7,14.9,15],[-5.2,2.7,25.6,25.7],[-5.2,-5.1,15,25.6],[2.6,2.7,15,25.6]])B.kotak(a,b,4.12,4.25,d,e,W.kayu);
 const pita=(P,l,g)=>B.poli(P,0xffffff,{k:'pita',gain:g,uv:[[0,0],[l,0],[l,1],[0,1]]});pita([[X1-.03,3.8,zf+.2],[X1-.03,3.8,Z1-.1],[X1-.03,4.2,Z1-.1],[X1-.03,4.2,zf+.2]],Math.round((Z1-zf)/1.6),1.5);for(const s of[-1,1]){const a=Math.min(s*1.7,s*15.7),b=a+14,z=zi+.17;pita([[a,3.78,z],[b,3.78,z],[b,4.08,z],[a,4.08,z]],12,1.6)}
 for(const a of[-13.9,10.1])tamanTegak(B,a,zi+.12);B.kotak(-6.6,16,4.4,5.1,zf+.2,30.6,W.atap);B.kotak(-5.6,15,5.1,5.7,zf+1.5,26.5,W.hijau);
 for(let z=9;z<27;z+=3)for(const x of[-3.4,1.4,14])B.kotak(x-.9,x+.9,4.2,4.25,z-.14,z+.14,0xffffff,{terang:1.3});
 for(let x=4.2;x<12;x+=.5)B.kotak(x-.05,x+.05,4,4.24,12.8,20,W.kayu);
 /* dinding latar dan meja informasi */
 B.kotak(3.9,12.1,c,4.25,12.6,12.9,W.kayuM,{gain:1.5});for(let x=4.1;x<12;x+=.45)B.kotak(x-.06,x+.06,c,4.25,12.9,13,W.kayu);B.atlas('tanda',[[4.9,1.95,13.06],[11.1,1.95,13.06],[11.1,3.77,13.06],[4.9,3.77,13.06]],T.nama,{gain:1.7});B.halang(3.9,12.1,12.5,13.1);
 papan(B,D2.direktori,'s',8,2.05,12.57,2.4,3.2);
 B.kotak(5,11,c,1.1,16.2,17,0xf1ece0);B.kotak(4.9,11.1,1.1,1.16,16.1,17.1,W.teal);B.kotak(5.2,10.8,.35,.9,17,17.05,W.kayuM,{gain:1.3});B.kotak(4.9,5.6,c,1.1,14.4,16.2,0xf1ece0);B.kotak(4.8,5.7,1.1,1.16,14.4,16.2,W.teal);papan(B,D2.info,'u',8,.66,17.08,1.65,.4);
 for(const x of[6.6,9.4]){B.kotak(x-.28,x+.28,1.28,1.62,16.45,16.49,W.gelap);B.kotak(x-.04,x+.04,1.16,1.3,16.45,16.49,W.gelap);B.kotak(x-.27,x+.27,c+.42,c+.5,14.9,15.4,W.gelap);B.kotak(x-.25,x+.25,c+.55,c+1.05,14.86,14.92,W.teal);B.silinder(x,c,15.15,.04,.42,W.gelap,{seg:6})}B.halang(4.8,11.1,14.3,17.2);
 /* ruang tunggu di sisi barat */
 B.kotak(-4.9,2.4,L0,L0+.015,15.2,25.4,0x9dbfb6,{k:'lantai'});for(const[z,a]of[[17,1],[18.9,-1],[21.4,1],[23.3,-1]])for(const x of[-3,.5])bangku(B,x,z,5,a);papan(B,D2.tunggu,'u',-1.2,3.5,14.6,2.4,.58);papan(B,D2.tunggu,'s',-1.2,3.5,14.53,2.4,.58);B.kotak(-2.4,0,3.2,3.8,14.54,14.59,W.gelap);for(const x of[-2.2,-.2])B.kotak(x-.02,x+.02,3.8,4.25,14.55,14.58,W.gelap);
 B.kotak(-1.8,-.6,c+.36,c+.42,20.05,20.35,W.kayuM);B.kotak(-1.3,-1.1,c,c+.36,20.1,20.3,W.gelap);B.halang(-1.8,-.6,19.95,20.45);
 for(const[x,z]of[[-4.7,14.4],[-4.7,26.4],[3.2,26.3],[12.9,26.3],[15,26.3],[3,12.6],[13,12.6]])pot(B,x,z,1);
 /* kios pendaftaran di dinding timur */
 papan(B,D2.daftar,'t',X1-.03,3.35,20.6,3.3,.8);for(const z of[18.6,20.6,22.6]){B.kotak(15,15.5,c,c+.95,z-.25,z+.25,0xf1ece0);B.kotak(15.06,15.16,c+.95,c+1.72,z-.3,z+.3,W.gelap);papan(B,D2.kios,'t',15.05,c+1.34,z,.52,.68);B.halang(14.9,X1,z-.35,z+.35)}
 /* atrium: dinding samping, lift, taman dalam */
 for(const s of[-1,1]){const a=s<0?-16:15.8,h=s<0?-16.4:15.6;for(const[p,q]of[[zi,-.3],[2.3,zf]]){B.kotak(a,a+.2,c,4.1,p,q,0xfff1dc,{gain:1.9});B.halang(h,h+.8,p,q+(q>5?.3:0))}B.kotak(a,a+.2,2.9,4.1,-.3,2.3,0xfff1dc,{gain:1.9});papan(B,s<0?D2.igd:D2.poli,s<0?'b':'t',s*15.76,3.35,1,2.6,.63)}
 /* lift tengah bisa dimasuki (a03-lift.js), dua lainnya selalu tertutup */
 for(const s of[-1,1])B.kotak(Math.min(s*1,s*15.8),Math.max(s*1,s*15.8),c,4.1,zi,zi+.12,W.kayuM,{gain:1.5});B.kotak(-1,1,2.5,4.1,zi,zi+.12,W.kayuM,{gain:1.5});for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,zi+.1,zi+.18,W.gelap);B.kotak(-1.08,1.08,2.5,2.62,zi+.1,zi+.18,W.gelap);
 for(const x of[-3.4,0,3.4]){if(x)B.kotak(x-1.05,x+1.05,c,2.65,zi+.12,zi+.18,W.gelap);if(x)for(const q of[-.46,.46])B.kotak(x+q-.44,x+q+.44,c+.02,2.5,zi+.18,zi+.21,0xb9c0c2);B.kotak(x+1.2,x+1.34,1.1,1.4,zi+.12,zi+.16,0xdfe6e6);B.kotak(x-.3,x+.3,2.72,2.86,zi+.12,zi+.17,W.lime,{terang:1})}papan(B,D2.lift,'u',0,3.42,zi+.2,2.9,.7);
 for(const x of[-9,9]){B.kotak(x-2.2,x+2.2,c,c+.5,2.6,5.4,W.batu);B.kotak(x-2,x+2,c+.5,c+.56,2.8,5.2,W.hijau);for(const q of[-1.3,0,1.3])rumpun(B,x+q,c+.5,4,1.9,1.5,q?D.perdu:D.bunga,x+q);B.kotak(x-2.2,x+2.2,c+.5,c+.56,2.2,2.6,W.kayuM);B.kotak(x-2.1,x+2.1,c,c+.5,2.25,2.55,W.batuT);B.halang(x-2.3,x+2.3,2.1,5.5)}
 for(const x of[-14.6,-6.4,6.4,14.6])pot(B,x,-3,1);
 B.halang(-16.4,-5.4,zf-.3,zf+.3);B.halang(-6.3,-5.35,zf,28.1);B.halang(15.7,16.4,zf,28.1);B.halang(-6.3,5.35,27.4,28.1);B.halang(10.65,16.4,27.4,28.1)}

/* hub tengah: atrium kaca, lobi satu lantai, atap lebih tinggi */
function hub(){const B=new VH.Zona('hub',BAHAN),zb=-14,zf=6,zi=-4;
 /* inti gedung dengan lorong lift di tengah; bukaan pintu lift hanya di lantai yang sudah dibangun */
 B.kotak(-16,16,0,20.5,zb,-6.6,W.putih);for(const s of[-1,1])B.kotak(Math.min(s*1.25,s*16),Math.max(s*1.25,s*16),0,20.5,-6.6,zi,W.putih);
 for(let n=0;n<5;n++)B.kotak(-1.25,1.25,n*FH+(n<2?2.7:0),n<4?n*FH+FH:20.5,zi-.03,zi,W.putih);
 for(let n=0;n<4;n++){B.kotak(-14,14,n*FH+1,n*FH+3.7,zb-.12,zb+.1,W.kaca);if(n)for(const[a,b,e]of n===1?[[-15.4,-1.25,.9],[1.25,15.4,.9],[-1.25,1.25,2.7]]:[[-15.4,15.4,.9]])B.kotak(a,b,n*FH+e,n*FH+3.9,zi-.1,zi+.1,0xffe3b4,{k:'jendela',terang:1.35});for(const x of[-8,0,8])B.silinder(x,n*FH+4.02,zi+2.6,1.5,.06,0xfff0cc,{seg:16,terang:1.3})}
 B.kotak(-1.5,1.5,0,3,zb-.2,zb-.1,W.kacaT);
 for(let n=1;n<=4;n++){const y=n*FH,d=zi+(n%2?8:6);B.kotak(-16,16,y-.4,y,zi,d,0xfbefdc,{gain:2.5});B.kotak(-16,16,y,y+1,d-.08,d,W.kacaT,{k:'kaca'});for(let x=-13;x<=13;x+=6.5)if(n>1||x)rumpun(B,x,y+.1,d-1.1,3.4,2.1,x%13?D.perdu:D.tajuk,.4)}
  for(const x of[-9,9]){B.silinder(x,.1,4.6,.18,11,W.tanah,{seg:6});rumpun(B,x,8.4,4.3,5.4,5.6,D.tajuk,.5)}
 /* tirai kaca + rangka */
 const gl=0x9fd3d2;B.poli([[-16,4.5,zf],[16,4.5,zf],[16,20.5,zf],[-16,20.5,zf]],gl,{k:'kaca',terang:1});B.poli([[-16,0,zf],[-5.6,0,zf],[-5.6,4.5,zf],[-16,4.5,zf]],gl,{k:'kaca',terang:1});
 for(let x=-16;x<=16;x+=2.667)B.kotak(x-.08,x+.08,x>-5.7?4.4:0,20.5,zf-.1,zf+.15,W.gelap);for(const y of[4.5,9,13.5,18,20.4])B.kotak(-16,16,y-.1,y+.1,zf-.1,zf+.12,W.gelap);B.kotak(-16,-5.6,.1,.3,zf-.1,zf+.12,W.gelap);
 B.kotak(-16.5,16.5,20.5,21.1,zb-.5,zf+1,W.atap);
 /* teras atap di depan lobi lift rooftop: badan kayu, dek, pagar kaca, dan lobi berdinding kaca di bawah atap tertinggi */
 B.kotak(-17.2,17.2,21.1,YA-.08,-12,4,W.kayuM);B.poli([[-17.2,YA-.06,4],[17.2,YA-.06,4],[17.2,YA-.06,-12],[-17.2,YA-.06,-12]],W.pave,{gain:.72});
 {const g=0xa9d3d2,k=(...P)=>B.poli(P,g,{k:'kaca',terang:1}),h=YA+1.3,t=YA+4.1;k([-17.2,YA,4],[17.2,YA,4],[17.2,h,4],[-17.2,h,4]);B.kotak(-17.2,17.2,h,h+.06,3.96,4.04,W.gelap);for(let x=-17.2;x<17.3;x+=2.8667)B.kotak(x-.03,x+.03,YA-.06,h,3.97,4.03,W.gelap);
  for(const s of[-1,1]){const x=s*9;k([Math.min(x,s*1.5),YA,2],[Math.max(x,s*1.5),YA,2],[Math.max(x,s*1.5),t,2],[Math.min(x,s*1.5),t,2]);k([x,YA,-4],[x,YA,-1.6],[x,t,-1.6],[x,t,-4]);k([Math.min(s*9.1,s*17.2),YA,-12],[Math.max(s*9.1,s*17.2),YA,-12],[Math.max(s*9.1,s*17.2),h,-12],[Math.min(s*9.1,s*17.2),h,-12]);B.kotak(Math.min(s*9,s*17.2),Math.max(s*9,s*17.2),h,h+.06,-12.04,-11.96,W.gelap);for(const z of[-4,-1.6,2])B.kotak(x-.06,x+.06,YA-.06,t+(z>0?.5:0),z-.06,z+.06,W.gelap)}
  k([-1.5,YA+2.7,2],[1.5,YA+2.7,2],[1.5,t,2],[-1.5,t,2]);for(const x of[-6.5,-4,-1.5,1.5,4,6.5])B.kotak(x-.05,x+.05,YA-.06,t+.5,1.94,2.06,W.gelap);B.kotak(-9,9,YA+2.62,YA+2.74,1.93,2.07,W.gelap);B.kotak(-9,9,t-.08,t+.04,1.93,2.07,W.gelap);
  /* langit-langit lobi */B.poli([[-9,27.1,-4],[9,27.1,-4],[9,27.1,-1],[-9,27.1,-1]],W.kayuM,{gain:2})}
 B.kotak(-9,9,23.1,25.9,-12,-6.6,W.kayuM);for(const s of[-1,1])B.kotak(Math.min(s*1.25,s*9),Math.max(s*1.25,s*9),23.1,25.9,-6.6,-4,W.kayuM);B.kotak(-1.25,1.25,25.9,27,-6.6,-4,W.kayuM);B.kotak(-9,9,25.9,27.1,-12.05,-3.95,0xffffff,{k:'pita'});atap(B,-9,9,-12,-1,27.1,{ov:5.5,s:7.5});
 /* lobi depan: volume kaca satu lantai dengan taman atap, bisa dimasuki */
 lobi(B,zi,zf);
 B.atlas('tanda',[[1.9,3.15,zb-.25],[-1.9,3.15,zb-.25],[-1.9,4.14,zb-.25],[1.9,4.14,zb-.25]],T.courtyard);gantung(B,'x',-6.4,-.2,5.2,30.65,1.1);B.kotak(-6.6,16,4.4,5.1,zf+.2,30.6,W.atap);B.kotak(-5.6,15,5.1,5.7,zf+1.5,26.5,W.hijau);
 B.halang(-16.4,16.4,zb-.3,-6.35);for(const s of[-1,1])B.halang(Math.min(s,s*16.4),Math.max(s,s*16.4),-6.4,zi+.1);for(let i=0;i<14;i++)rumpun(B,-4+(i%7)*3,5.6,11+(i>6?10:0),2.8,1.7,D.perdu,i);
 /* kanopi drop-off: atap lebar rendah di atas pilar batu miring */
 const c=[0,29,30.4,46],y=5.5;B.poli([[c[0],y,c[2]],[c[1],y,c[2]],[c[1],y+.9,c[3]],[c[0],y+.9,c[3]]],W.kayuM,{gain:2.7});for(let x=3.5;x<28;x+=5.5)for(const z of[33.5,42.5]){const h=y+(z-30.4)/15.6*.9-.04;B.kotak(x-.25,x+.25,h-.03,h,z-.25,z+.25,0xfff4dd,{terang:1.25})}
 B.poli([[c[0],y+.9,c[3]],[c[1],y+.9,c[3]],[c[1],y+1.6,c[3]],[c[0],y+1.6,c[3]]],W.atap);B.poli([[c[0],y,c[2]],[c[0],y+.9,c[3]],[c[0],y+1.6,c[3]],[c[0],y+.7,c[2]]],W.atap);B.poli([[c[1],y+.9,c[3]],[c[1],y,c[2]],[c[1],y+.7,c[2]],[c[1],y+1.6,c[3]]],W.atap);B.poli([[c[0],y+1.6,c[3]],[c[1],y+1.6,c[3]],[c[1],y+.7,c[2]],[c[0],y+.7,c[2]]],W.atap,{gain:1.25});
 for(let i=0;i<7;i++){const x=5.5+i*3;B.balok(x,y+.33,38,.35,.22,11,W.kayu,{rx:-.0577})}
 for(const x of[3.2,25.8])for(const z of[32.6,44.2]){const t=x<5?1:-1,h=y+(z-30.4)/15.6*.9;B.poli([[x-1.1,0,z+.9],[x+1.1,0,z+.9],[x+1.1+t*.9,h,z+.9],[x-1.1+t*.9,h,z+.9]],W.batu);B.poli([[x+1.1,0,z-.9],[x-1.1,0,z-.9],[x-1.1+t*.9,h,z-.9],[x+1.1+t*.9,h,z-.9]],W.batu);B.poli([[x+1.1,0,z+.9],[x+1.1,0,z-.9],[x+1.1+t*.9,h,z-.9],[x+1.1+t*.9,h,z+.9]],W.batu);B.poli([[x-1.1,0,z-.9],[x-1.1,0,z+.9],[x-1.1+t*.9,h,z+.9],[x-1.1+t*.9,h,z-.9]],W.batu);B.halang(x-1.3,x+1.3,z-1.1,z+1.1)}
 return B}

/* kawasan 150 x 150 m */
function kawasan(){const B=new VH.Zona('kawasan',BAHAN);let sd=5;const r=()=>(sd=sd*16807%2147483647)/2147483647;
 const rata=(x0,x1,z0,z1,y,c,g=1)=>B.poli([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],c,{k:c===W.pave?'trotoar':'tanah',terang:g});
 rata(-420,420,-420,420,-.06,W.rumput);
 rata(-75,75,50,58,.0,W.aspal);rata(-58,58,-44,-37,.0,W.aspal);rata(-58,-51,-37,50,.0,W.aspal);rata(51,58,-37,50,.0,W.aspal);
 rata(-51,51,36.5,44,.0,W.aspal);rata(-51,-44,44,50,.0,W.aspal);rata(44,51,44,50,.0,W.aspal);rata(-2,20,44,50,.0,W.aspal);rata(-15.8,-6.6,6.5,36.5,.05,W.aspal,.9);
 rata(-44,44,28,36.5,.03,W.pave);rata(-36,-22,-37,-29,.03,W.aspal,.8);
 for(let x=-72;x<74;x+=6)rata(x,x+3,53.9,54.1,.03,W.putih);
 rata(-3,3,57.6,75,.03,W.pave);rata(-34,34,59.5,62.5,.04,W.pave);for(let i=0;i<6;i++)rata(-3+i,-2.5+i,50.4,57.6,.04,W.putih);
 /* pulau tanaman: tepi batu, tanah, perdu, dan bunga merah */
 const tanam=(x0,x1,z0,z1,y,n)=>{for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0),b=r()<.3,k=.8+r()*.5;const a=r()*3,j=b?5:Math.floor(r()*9);j<4?VH.ALAT.semak(B,x,y,z,2.3*k,(j===3?.85:1.35)*k,['keladi','pakis','puring','bunga'][j],a):rumpun(B,x,y,z,2.5*k,(b?1.7:1.35)*k,b?D.bunga:D.perdu,a)}};
 const bed=(x0,x1,z0,z1,n,h=.35)=>{B.kotak(x0,x1,-.05,h,z0,z1,W.pave);B.kotak(x0+.35,x1-.35,h,h+.08,z0+.35,z1-.35,W.hijau);B.halang(x0,x1,z0,z1);tanam(x0+1.2,x1-1.2,z0+1,z1-1,h,n)};
 bed(-41,-5,45,49,30);bed(23,41,45,49,13);
 for(const s of[-1,1]){bed(s<0?-34:5,s<0?-5:34,65,69.5,20);for(let i=0;i<3;i++)VH.ALAT.batuAlam(B,s*(9.5+i*9.2),.3,65.9,.62,{sy:.75})}
 for(const z of[-24,-12,0,12,22])for(const x of[-41.8,41.8])rumpun(B,x,0,z,3,1.5,D.perdu,1);
 /* prasasti nama */
 B.prisma(27,38,[[47.6,.3],[48.6,.3],[48.2,3.05],[47.8,3.05]],0x3c4143);B.atlas('tanda',[[27.3,.38,48.62],[37.7,.38,48.62],[37.7,2.97,48.25],[27.3,2.97,48.25]],T.prasasti);
 /* courtyard belakang */
 rata(-16,16,-37,-14,.03,W.pave);bed(-14.5,-4.5,-29,-17,12);bed(4.5,14.5,-29,-17,12);B.silinder(0,0,-23,2.6,.5,W.batu,{seg:20});B.silinder(0,.5,-23,2.3,.04,0x24504a,{seg:20,k:'air'});B.silinder(0,.5,-23,.22,.75,W.batu,{seg:12});B.silinder(0,1.2,-23,.35,.22,W.batu,{seg:18,r2:.95});B.silinder(0,1.4,-23,.86,.03,0x2f625c,{seg:18,k:'air'});for(let i=0;i<10;i++){const a=i*.628,c=Math.cos(a),q=Math.sin(a),n=[-q*.05,c*.05];B.poli([[c*1.14-n[0],.55,-23+q*1.14-n[1]],[c*1.14+n[0],.55,-23+q*1.14+n[1]],[c*.95+n[0],1.43,-23+q*.95+n[1]],[c*.95-n[0],1.43,-23+q*.95-n[1]]],0xe4f3f6,{k:'padat',terang:.95})}B.silinder(0,1.4,-23,.05,.45,0xe4f3f6,{seg:6,r2:.02,terang:1});B.halang(-2.7,2.7,-25.7,-20.3);
 const pohon=(x,z,s)=>{B.silinder(x,0,z,.2*s,3*s,W.tanah,{seg:6,r2:.13*s});const a=r()*6;B.silinder(x,2.6*s,z,.12*s,1.8*s,W.tanah,{seg:5});for(let i=0;i<6;i++){const t=a+i*1.047,o=i%2?.95:.55,cx=x+Math.cos(t)*o*s,cz=z+Math.sin(t)*o*s,y=(i%2?2.1:2.9)*s,w=1.75*s,h=3.3*s,c=-Math.sin(t+.5)*w,q=Math.cos(t+.5)*w,m=Math.cos(t)*.5*s,n=Math.sin(t)*.5*s;B.atlas('daun',[[cx-c+m,y,cz-q+n],[cx+c+m,y,cz+q+n],[cx+c-m,y+h,cz+q-n],[cx-c-m,y+h,cz-q-n]],D.tajuk,{g:[.72,.72,1.2,1.2]})}};
 /* palem: pelepah tiga ruas yang melengkung turun, tajuk dua lapis, dan gugus buah */
 const palem=(x,z,s)=>{const H=5.4*s,f=D.palem,m=1-128/1024;B.silinder(x,0,z,.3*s,.5*s,0x8c7b5f,{r2:.2*s,seg:8});B.silinder(x,.45*s,z,.19*s,H-.45*s,0x9a8867,{r2:.13*s,seg:8});B.silinder(x,H-.75*s,z,.15*s,.8*s,0x7f9a55,{r2:.09*s,seg:7});for(let i=0;i<3;i++)B.bola(x+Math.cos(i*2.1+x)*.24*s,H-.35*s,z+Math.sin(i*2.1+x)*.24*s,.13*s,0x8a7a34,{seg:6});
  for(let i=0;i<13;i++){const a=i*2.4+x,nk=[.95,.5,.12][i%3],c=Math.sin(a),q=Math.cos(a),w=.36*s,R=[0,.95*s,(1.95+.1*(1-nk))*s,2.75*s],Y=[H-.05,H+(.28+nk*.75)*s,H+(-.12+nk*1.0)*s,H+(-1.15+nk*.85)*s],p=(k,d)=>[x+c*R[k]+q*d,Y[k]-Math.abs(d)*.42,z+q*R[k]-c*d];
   for(let k=0;k<3;k++)for(const d of[-1,1]){const u0=(f[0]+f[2]*R[k]/R[3])/1024,u1=(f[0]+f[2]*R[k+1]/R[3])/1024,t=1-(d<0?4:252)/1024;B.poli([p(k,0),p(k+1,0),p(k+1,d*w*1.25),p(k,d*w*1.25)],0xffffff,{k:'daun',terang:(d<0?1.12:.92)*(.86+nk*.2),uv:[[u0,m],[u1,m],[u1,t],[u0,t]]})}}};
 for(const[x,z]of[[-11,-26],[-8,-20],[11,-26],[8,-20]])pohon(x,z,1.3);
 for(const x of[-38,-30,-22,-14,24.8,40])palem(x,47,1.2);for(const x of[-32,-20,-9])palem(x,67.5,1.1);for(const[x,z]of[[-43.5,22],[-43.5,8],[-43.5,-8],[-43.5,-22],[43.5,22],[43.5,8],[43.5,-8],[43.5,-22]]){palem(x,z,1.1);B.halang(x-.4,x+.4,z-.4,z+.4)}
 for(let i=0;i<64;i++){const t=i/64*4,k=t|0,u=(t-k)*142-71,d=66+r()*7;const[x,z]=k===0?[u,-d]:k===1?[d,u]:k===2?[-u,d]:[-d,-u];if(z>45)continue;pohon(x,z,1.3+r()*.8)}
 /* garis pepohonan di batas kawasan; sisi depan dibiarkan terbuka */
 {const n=29,R=[84,79];for(let i=0;i<n;i++){const P=[[-R[0],96],[-R[0],-R[1]],[R[0],-R[1]],[R[0],96]],L=[175,168,175],t=(i+.5)/n*518;let k=0,u=t;while(u>L[k])u-=L[k++];const a=P[k],b=P[k+1],e=9.4/L[k],q=u/L[k],A=q-e,Z=q+e,f=v=>[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v],[x0,z0]=f(A),[x1,z1]=f(Z),h=6.4+(i*7%5)*.7,w=(i%3-1)*1.4,g=.9+.2*r();const H=VH.TANAMAN.hutan;B.atlas('tanaman',[[x0+(k%2?0:w),-.1,z0+(k%2?w:0)],[x1+(k%2?0:w),-.1,z1+(k%2?w:0)],[x1+(k%2?0:w),h,z1+(k%2?w:0)],[x0+(k%2?0:w),h,z0+(k%2?w:0)]],i%2?[H[0]+H[2],H[1],-H[2],H[3]]:H,{gain:g})}}
 /* kendaraan parkir, diam */
 VH.ALAT.mobil(B,13,40,0);VH.ALAT.ambulans(B,-12.4,30,-Math.PI/2);
 return B}

/* alat bersama untuk ruang-ruang berikutnya (berkas a02-*.js) */
VH.ALAT={W,D,BAHAN,L0,papan,rumpun,pot,bangku};
VH.MODUL_ZONA={'sayap-barat':()=>sayap(-1),'sayap-timur':()=>sayap(1),hub,kawasan};
VH.HALANGAN={};
VH.bangun=S=>{VH.zona={};VH.halangan=[];for(const k in VH.MODUL_ZONA){const B=VH.MODUL_ZONA[k]();VH.halangan.push(...B.halangan);S.add(VH.zona[k]=B.bangun())}VH.HALANGAN[1]=VH.halangan};
})();
