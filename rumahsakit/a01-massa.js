/* AVATAR Virtual Hospital · A01.1 — blockout: massa, atap, kanopi, jalan, courtyard, dan akses.
   Mengikuti docs/hospital-handoff/references/01-approved-hero.png dan DESIGN_SPEC.md. Warna polos; tekstur, motif, dan vegetasi rinci menyusul di A01.2. */
(function(){
const VH=window.VH;
const U=VH.UKURAN={X:40,Z:30,SAYAP:24,FH:4.5,LANTAI:5,TINGGI:22.5,KAWASAN:75,BENTANG:6,MIRING:4};
const W={batu:0xdccdb3,batuT:0xc9b797,putih:0xf3efe4,kayu:0x9a5f33,kayuM:0xb67a45,kaca:0x2c4a50,kacaT:0x7fb6b5,atap:0x34393c,atapA:0x59626a,teal:0x006b68,tealM:0x1ca69c,lime:0xc6dc1d,merah:0x9e2a2b,hijau:0x4f7c42,hijauM:0x6b9a4e,tanah:0x6a5138,aspal:0x565b5e,pave:0xc9c1b1,rumput:0x86a862,gelap:0x23292b,hangat:0xffe2ae};
const FH=U.FH,Y5=18; /* L1–L4 menyatu di fasad, L5 mundur di bawah atap */
/* titik sambung untuk tahap berikutnya */
VH.ANCHOR={lobi:{p:[8,0,28.2],t:'Lobi utama'},igd:{p:[-17.2,0,21.5],t:'Instalasi Gawat Darurat'},servis:{p:[-28,0,-30.2],t:'Akses servis dan basement'},courtyard:{p:[0,0,-14.2],t:'Pintu courtyard'},hubLift:{p:[0,0,-6],t:'Hub lift (interior)'}};

/* atap lebar: sisi bawah kayu naik ke arah tepi, tepi charcoal, atas landai */
function atap(B,x0,x1,z0,z1,y,o={}){const ov=o.ov||6,ox0=x0-(o.w||ov),ox1=x1+(o.e||ov),oz0=z0-(o.n||ov),oz1=z1+(o.s||ov+1),up=o.naik||.9,f=o.depan||.9,t=.5;const hs=y+up+f,hn=y+up;
 const I=[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],O=[[ox0,hs,oz1],[ox1,hs,oz1],[ox1,hn,oz0],[ox0,hn,oz0]],T=O.map(p=>[p[0],p[1]+t,p[2]]);
 for(let i=0;i<4;i++){const j=(i+1)%4;B.poli([I[i],O[i],O[j],I[j]].reverse(),W.kayuM,{gain:i===0?1.25:1.12});B.poli([O[i],O[j],T[j],T[i]],W.atap)}
 const d=5,R=[[x0+d,y+up+1.9,z1-d],[x1-d,y+up+1.9,z1-d],[x1-d,y+up+1.9,z0+d],[x0+d,y+up+1.9,z0+d]];for(let i=0;i<4;i++){const j=(i+1)%4;B.poli([T[i],T[j],R[j],R[i]],W.atapA)}B.poli(R,W.atapA,{gain:1.12})}

/* panel kisi kayu: dinding kayu gelap tipis + bilah menonjol. arah: 'x' (menghadap ±z) atau 'z' (menghadap ±x) */
function kisi(B,ar,a0,a1,y0,y1,muka,s,o={}){const n=Math.max(3,Math.round((a1-a0)/(o.jarak||.55)));for(let i=0;i<n;i++){const a=a0+(i+.5)*(a1-a0)/n;ar==='x'?B.kotak(a-.1,a+.1,y0,y1,Math.min(muka,muka+s*.32),Math.max(muka,muka+s*.32),W.kayu):B.kotak(Math.min(muka,muka+s*.32),Math.max(muka,muka+s*.32),y0,y1,a-.1,a+.1,W.kayu)}}

/* satu sayap 24 x 60 m. s=-1 barat, 1 timur */
function sayap(s){const B=new VH.Zona(s<0?'sayap-barat':'sayap-timur');const x0=s<0?-40:16,x1=x0+24,zb=-30,zf=30-U.MIRING;
 const zi=y=>30-U.MIRING*(y-FH)/(Y5-FH); /* bidang muka miring, L2–L4 */
 /* L1: kaca mundur, kolom batu */
 B.kotak(x0+1.6,x1-1.6,0,FH,zb+1,28.4,W.kaca);B.kotak(x0+1.5,x1-1.5,0,.5,zb+.9,28.5,W.batuT);
 for(let z=zb+3;z<zf;z+=U.BENTANG)for(const x of[x0+.8,x1-.8])B.kotak(x-.45,x+.45,0,FH,z-.45,z+.45,W.batu);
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
 if(s<0){/* muka barat: jendela + kisi di kiri, panel teal diagonal, bidang batu di kanan */
  bid(-31,-16.9,-16.9,-24,FH+.7,Y5-.3,.16,W.batu);bid(-35.5,-31,-24,-28.5,FH+.7,Y5-.3,.2,W.teal);
  for(let n=1;n<4;n++){const y=n*FH+.8,h=FH-1.2,m=y+h/2,xr=-35.5+(m-FH)/(Y5-FH)*7;for(let x=-38.6;x<xr-.5;x+=.55)B.balok(x,m,zi(m)+.12,.2,h+.5,.3,W.kayu,{rx})}
 }else{/* muka timur: dinding kisi penuh untuk nama gedung, segitiga batu di kanan */
  for(let x=17.4;x<38.6;x+=.55){const y0=x>33?FH+.7+(x-33)*2:FH+.7,l=Y5-.4-y0;if(l<1)continue;const m=y0+l/2;B.balok(x,m,zi(m)+.18,.24,l/Math.cos(rx),.34,W.kayu,{rx})}
  bid(17.1,39,39,17.1,FH+.7,Y5-.3,.14,0x5c3a22);B.poli([P(32.4,FH+.7,.5),P(39,FH+.7,.5),P(39,Y5-.6,.5)],W.batuT)}
 /* tepi tanaman di atas L4 + L5 mundur dengan pita ornamen */
 for(const[a,b,c,d]of[[x0+.1,x0+1.5,zb+1,zf-5],[x1-1.5,x1-.1,zb+1,zf-5]]){B.kotak(a,b,Y5+.6,Y5+1.5,c,d,W.hijau);}
 B.kotak(x0+2.6,x1-2.6,Y5,U.TINGGI-1.6,zb+2.6,zf-2,W.kaca);B.kotak(x0+2.4,x1-2.4,U.TINGGI-1.7,U.TINGGI,zb+2.4,zf-1.8,W.kayuM);B.kotak(x0+2.4,x1-2.4,Y5+.6,Y5+1.1,zb+2.4,zf-1.8,W.batuT);
 for(let z=zb+3;z<zf-2;z+=U.BENTANG)for(const X of[x0+2.45,x1-2.45])B.kotak(X-.2,X+.2,Y5,U.TINGGI,z-.2,z+.2,W.gelap);
 /* muka utara */
 for(let n=1;n<4;n++)for(const x of[x0+1.5,x0+9.5,x0+17.5])kisi(B,'x',x,x+4,n*FH+.25,n*FH+3.85,zb+.12,-1);
 atap(B,x0+2.4,x1-2.4,zb+2.4,zf-1.8,U.TINGGI,s<0?{e:4.6}:{w:4.6});
 if(s<0){/* IGD: kanopi merah di sisi dalam sayap barat, menghadap halaman ambulans */
  B.kotak(-16.6,-8.6,3.6,5.6,13,36,W.merah);B.kotak(-16.4,-8.8,3.5,3.6,13.2,35.8,0xf6e6cf,{terang:.95});for(const z of[14,24.5,35]){B.kotak(-10.2,-9.2,0,3.5,z-.5,z+.5,W.batu);B.halang(-10.4,-9,z-.7,z+.7)}
  B.kotak(-17.7,-17.4,0,3.1,18,25,W.kacaT);B.kotak(-17.42,-17.36,0,3.1,21.44,21.56,W.gelap);
  /* dok servis dan landaian basement (reservasi) di belakang */
  B.kotak(-34,-22,0,3.8,-30.6,-28.9,W.gelap);for(const x of[-31,-25])B.kotak(x-2,x+2,0,3.4,-30.75,-30.6,0x9aa4a6);B.kotak(-36,-20,3.9,4.3,-35,-29.5,W.atap);
 }else{B.kotak(26,30,0,3,28.3,28.6,W.kacaT)}
 B.halang(x0-.4,x1+.4,zb-.9,29.7);return B}

/* hub tengah: atrium kaca, lobi satu lantai, atap lebih tinggi */
function hub(){const B=new VH.Zona('hub'),zb=-14,zf=6,zi=-4;
 B.kotak(-16,16,0,20.5,zb,zi,W.putih);for(let n=0;n<4;n++){B.kotak(-14,14,n*FH+1,n*FH+3.7,zb-.12,zb+.1,W.kaca);B.kotak(-15.4,15.4,n*FH+.9,n*FH+3.9,zi-.1,zi+.1,0xe9c98f,{terang:.95})}
 B.kotak(-1.5,1.5,0,3,zb-.2,zb-.1,W.kacaT);
 for(let n=1;n<=4;n++){const y=n*FH,d=zi+(n%2?8:6);B.kotak(-16,16,y-.4,y,zi,d,W.putih);B.kotak(-16,16,y,y+1,d-.08,d,W.kacaT,{k:'kaca'});for(let x=-13;x<=13;x+=6.5)B.bola(x,y+.7,d-1.2,1.1,W.hijauM,{sy:.8})}
 B.kotak(-16,16,0,.15,zi,zf,W.pave);
 for(const x of[-9,9]){B.silinder(x,.1,4.6,.18,11,W.tanah,{seg:6});for(let i=0;i<5;i++)B.bola(x+Math.cos(i*1.6),9.5+i*.9,4.2+Math.sin(i*1.6)*.6,1.45,[W.hijau,W.hijauM][i%2])}
 /* tirai kaca + rangka */
 B.poli([[-16,0,zf],[16,0,zf],[16,20.5,zf],[-16,20.5,zf]],0x9fd3d2,{k:'kaca',terang:1});for(let x=-16;x<=16;x+=2.667)B.kotak(x-.08,x+.08,0,20.5,zf-.1,zf+.15,W.gelap);for(const y of[.2,4.5,9,13.5,18,20.4])B.kotak(-16,16,y-.1,y+.1,zf-.1,zf+.12,W.gelap);
 B.kotak(-16.5,16.5,20.5,21.1,zb-.5,zf+1,W.atap);
 B.kotak(-9,9,21.1,25,-12,-1,W.kayuM);atap(B,-9,9,-12,-1,25,{ov:5.5,s:7.5});
 /* lobi depan: volume kaca satu lantai dengan taman atap */
 B.kotak(-6,16,0,.15,zf,28,W.pave);B.kotak(-5.6,15.8,.15,4.4,zf+.3,27.6,0xf0cf98,{terang:.8});for(let x=-5.6;x<=15.8;x+=2.67)B.kotak(x-.07,x+.07,0,4.5,27.6,27.8,W.gelap);for(let z=zf+1;z<27.7;z+=2.6)B.kotak(-5.8,-5.6,0,4.5,z-.07,z+.07,W.gelap);B.kotak(-5.6,15.6,2.95,3.05,27.6,27.75,W.gelap);
 B.kotak(5.4,10.6,0,3,27.75,27.95,W.kacaT);B.kotak(7.95,8.05,0,3,27.95,28.02,W.gelap);B.kotak(-6.6,16,4.4,5.1,zf+.2,30.6,W.atap);B.kotak(-5.6,15,5.1,5.7,zf+1.5,26.5,W.hijau);
 B.halang(-16.4,16.4,zb-.3,zf+.3);B.halang(-6.3,16.4,zf,28.1);
 /* kanopi drop-off: atap lebar rendah di atas pilar batu miring */
 const c=[0,29,30.4,46],y=5.5;B.poli([[c[0],y,c[2]],[c[1],y,c[2]],[c[1],y+.9,c[3]],[c[0],y+.9,c[3]]],W.kayuM,{gain:1.5});
 B.poli([[c[0],y+.9,c[3]],[c[1],y+.9,c[3]],[c[1],y+1.6,c[3]],[c[0],y+1.6,c[3]]],W.atap);B.poli([[c[0],y,c[2]],[c[0],y+.9,c[3]],[c[0],y+1.6,c[3]],[c[0],y+.7,c[2]]],W.atap);B.poli([[c[1],y+.9,c[3]],[c[1],y,c[2]],[c[1],y+.7,c[2]],[c[1],y+1.6,c[3]]],W.atap);B.poli([[c[0],y+1.6,c[3]],[c[1],y+1.6,c[3]],[c[1],y+.7,c[2]],[c[0],y+.7,c[2]]],W.atap,{gain:1.25});
 for(let i=0;i<7;i++){const x=5.5+i*3;B.balok(x,y+.33,38,.35,.22,11,W.kayu,{rx:-.0577})}
 for(const x of[3.2,25.8])for(const z of[32.6,44.2]){const t=x<5?1:-1,h=y+(z-30.4)/15.6*.9;B.poli([[x-1.1,0,z+.9],[x+1.1,0,z+.9],[x+1.1+t*.9,h,z+.9],[x-1.1+t*.9,h,z+.9]],W.batu);B.poli([[x+1.1,0,z-.9],[x-1.1,0,z-.9],[x-1.1+t*.9,h,z-.9],[x+1.1+t*.9,h,z-.9]],W.batu);B.poli([[x+1.1,0,z+.9],[x+1.1,0,z-.9],[x+1.1+t*.9,h,z-.9],[x+1.1+t*.9,h,z+.9]],W.batu);B.poli([[x-1.1,0,z-.9],[x-1.1,0,z+.9],[x-1.1+t*.9,h,z+.9],[x-1.1+t*.9,h,z-.9]],W.batu);B.halang(x-1.3,x+1.3,z-1.1,z+1.1)}
 return B}

/* kawasan 150 x 150 m */
function kawasan(){const B=new VH.Zona('kawasan');let sd=5;const r=()=>(sd=sd*16807%2147483647)/2147483647;
 const rata=(x0,x1,z0,z1,y,c,g=1)=>B.poli([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],c,{terang:.95*g});
 rata(-75,75,-75,75,-.06,W.rumput);
 rata(-75,75,50,58,.0,W.aspal);rata(-58,58,-44,-37,.0,W.aspal);rata(-58,-51,-37,50,.0,W.aspal);rata(51,58,-37,50,.0,W.aspal);
 rata(-51,51,36.5,44,.0,W.aspal);rata(-51,-44,44,50,.0,W.aspal);rata(44,51,44,50,.0,W.aspal);rata(-2,20,44,50,.0,W.aspal);rata(-15.8,-6.6,6.5,36.5,.05,W.aspal,.9);
 rata(-44,44,28,36.5,.03,W.pave);rata(-36,-22,-37,-29,.03,W.aspal,.8);
 for(let x=-72;x<74;x+=6)rata(x,x+3,53.9,54.1,.03,W.putih);
 rata(-3,3,60.5,75,.03,W.pave);rata(-34,34,59.5,62.5,.04,W.pave);for(let i=0;i<6;i++)rata(-3+i,-2.5+i,50.4,57.6,.04,W.putih);
 /* pulau tanaman */
 const bed=(x0,x1,z0,z1,h=.35)=>{B.kotak(x0,x1,-.05,h,z0,z1,W.pave);B.kotak(x0+.35,x1-.35,h,h+.08,z0+.35,z1-.35,W.hijauM);B.halang(x0,x1,z0,z1)};
 bed(-41,-5,45,49);bed(23,41,45,49);for(let i=0;i<22;i++){const x=i<15?-39.5+i*2.4:24.5+(i-15)*2.5;B.bola(x,.8,47+(i%3-1)*.8,1,[W.hijau,W.hijauM][i%2],{sy:.8})}
 /* prasasti nama */
 B.prisma(27,38,[[45.6,.3],[46.6,.3],[46.2,2.8],[45.8,2.8]],0x50565a);
 /* courtyard belakang */
 rata(-16,16,-37,-14,.03,W.pave);bed(-14.5,-4.5,-29,-17);bed(4.5,14.5,-29,-17);B.silinder(0,0,-23,2.6,.5,W.batu,{seg:20});B.silinder(0,.5,-23,2.3,.04,0x4fa3ad,{seg:20});B.halang(-2.7,2.7,-25.7,-20.3);
 const pohon=(x,z,s)=>{B.silinder(x,0,z,.18*s,2.6*s,W.tanah,{seg:5});B.bola(x,3.6*s,z,1.7*s,W.hijau,{sy:.85});B.bola(x+.8*s,4.4*s,z+.3*s,1.2*s,W.hijauM);B.bola(x-.7*s,4.2*s,z-.4*s,1.15*s,W.hijauM)};
 const palem=(x,z,s)=>{B.silinder(x,0,z,.2*s,5.2*s,0x8d7a5c,{r2:.12*s,seg:6});for(let i=0;i<7;i++){const a=i*.898;B.balok(x+Math.sin(a)*1.25*s,5.15*s,z+Math.cos(a)*1.25*s,.5*s,.05,2.6*s,i%2?W.hijau:W.hijauM,{ry:a,rx:.34})}};
 for(const[x,z]of[[-11,-26],[-8,-20],[11,-26],[8,-20]])pohon(x,z,1.3);
 for(const x of[-38,-30,-22,-14,26,39.5])palem(x,47,1.15);for(const[x,z]of[[-43.5,22],[-43.5,8],[-43.5,-8],[-43.5,-22],[43.5,22],[43.5,8],[43.5,-8],[43.5,-22]]){palem(x,z,1.1);B.halang(x-.4,x+.4,z-.4,z+.4)}
 for(let i=0;i<64;i++){const t=i/64*4,k=t|0,u=(t-k)*142-71,d=66+r()*7;const[x,z]=k===0?[u,-d]:k===1?[d,u]:k===2?[-u,d]:[-d,-u];if(z>45)continue;pohon(x,z,1.3+r()*.8)}
 /* bangku & lampu jalur pejalan kaki */
 for(const x of[-22,-12,12,22]){B.kotak(x-1.2,x+1.2,.42,.52,63,63.6,W.kayu);for(const q of[-.9,.9])B.kotak(x+q-.15,x+q+.15,0,.42,63.05,63.55,W.batuT);B.halang(x-1.2,x+1.2,63,63.6);B.kotak(x+3.9,x+4.1,0,1,63.2,63.4,W.gelap);B.kotak(x+3.88,x+4.12,.7,.9,63.18,63.42,W.hangat,{terang:1})}
 /* figur skala 1,7 m */
 for(const[x,z,c]of[[7,34,0xffffff],[8,34.4,W.tealM],[12,33,0xffffff],[-15,34,W.tealM],[-2.2,58.8,0xffffff],[-1.3,59,W.teal],[24,33,0x3f6fa0]]){B.silinder(x,0,z,.2,1.42,c,{r2:.15,seg:7});B.bola(x,1.56,z,.13,0xc99672)}
 /* mobil & ambulans sebagai pembanding ukuran, diam */
 const mobil=(x,z,w,h,l,c)=>{B.kotak(x-l/2,x+l/2,.35,h*.6,z-w/2,z+w/2,c);B.kotak(x-l*.3,x+l*.28,h*.6,h,z-w/2+.1,z+w/2-.1,W.kaca);B.halang(x-l/2,x+l/2,z-w/2,z+w/2)};mobil(13,40,1.8,1.5,4.5,0x3a3f42);B.kotak(-13.4,-11.3,.4,2.5,27,32.6,0xffffff);B.kotak(-13.42,-11.28,1.1,1.4,26.98,32.62,W.merah);B.halang(-13.4,-11.3,27,32.6);
 return B}

VH.MODUL_ZONA={'sayap-barat':()=>sayap(-1),'sayap-timur':()=>sayap(1),hub,kawasan};
VH.bangun=S=>{VH.zona={};VH.halangan=[];for(const k in VH.MODUL_ZONA){const B=VH.MODUL_ZONA[k]();VH.halangan.push(...B.halangan);S.add(VH.zona[k]=B.bangun())}};
})();
