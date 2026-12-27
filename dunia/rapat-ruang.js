/* AVATAR · Dunia bersama — Lantai 6 Rumah Sakit AVATAR (nomor 7), di bawah Rooftop, lewat window.__A01.
   Lobi lift berdinding kaca di tengah; sayap timur: ruang tunggu dan ruang rapat 24 kursi; sayap barat: ruang kerja bersama serta ruang rapat
   16 dan 8 kursi. Ruang-ruang rapat menghadap atrium dan sayap seberang. Isi layarnya diatur rapat.js, batas ruangnya ada di saring.js. */
(function(){
const A=window.__A01;if(!A||!window.DuniaGedung)return;
const{VH,K}=A,{Alat,N}=VH.ALAT,{rig,cam,S}=K,PI=Math.PI,NO=DuniaGedung.NO,c=.15,H=4.2,X0=18.4,X1=37.4,ZS=24.1,KAYU=0xb67a45,TUA=0x9a5f33,GELAP=0x23292b,TEAL=0x006b68,PUTIH=0xf3efe4,kayu={k:'kayu',gain:1.25},putih={gain:1.5};
/* L = layar: pusat, arah hadap, ukuran. meja = [x0,x1,z0,z1]. masuk = titik berdiri sesudah pintu. Urutannya sama dengan RAPAT di saring.js */
const RUANG=[
 {n:'Ruang Rapat 1',k:24,L:{x:27,y:2.68,z:9.24,ry:0,w:5,h:2.8125},meja:[25.9,28.1,12.6,22.3],masuk:[34.5,10.3],B:[X0,X1,9.06,ZS]},
 {n:'Ruang Rapat 2',k:16,L:{x:-23.2,y:2.68,z:9.84,ry:0,w:4.8,h:2.7},meja:[-24.2,-22.2,13,20.4],masuk:[-27.1,22.3],B:[-28,-X0,9.66,ZS]},
 {n:'Ruang Rapat 3',k:8,L:{x:-27.82,y:2.35,z:6.9,ry:PI/2,w:4,h:2.25},meja:[-25.4,-20.9,6.25,7.55],masuk:[-27.1,3.7],B:[-28,-X0,2.42,9.54]}];
const arahKe=(x,z,a0,L)=>{const d=Math.atan2(L.x-x,L.z-z)-a0,e=Math.atan2(Math.sin(d),Math.cos(d));return a0+Math.max(-.8,Math.min(.8,e))};
/* KURSI[ruang] = [x, z, arah]; arah 0 berarti menghadap +z */
const KURSI=RUANG.map(({k,L,meja:[a,b,d,e]})=>{const Q=[];if(k===8){for(let i=0;i<4;i++)for(const s of[-1,1]){const x=a+.6+i*1.1,z=(d+e)/2+s*1.1;Q.push([x,z,arahKe(x,z,s>0?PI:0,L)])}return Q}
 const n=(k-2)/2;for(let i=0;i<n;i++)for(const s of[-1,1]){const x=(a+b)/2+s*((b-a)/2+.5),z=d+.5+i*(e-d-1)/(n-1);Q.push([x,z,arahKe(x,z,-s*PI/2,L)])}for(const s of[-.5,.5])Q.push([(a+b)/2+s,e+.55,PI]);return Q});
/* tempat duduk di luar ruang rapat: [x, z, arah, tinggi] */const SANTAI=[];
const CARPET=()=>{const k=document.createElement('canvas');k.width=k.height=256;const g=k.getContext('2d');for(let i=0;i<4;i++){const x=i%2*128,y=(i>>1)*128;g.fillStyle=(i===1||i===2)?'#4d6668':'#526c6e';g.fillRect(x,y,128,128);for(let j=0;j<900;j++){g.fillStyle=`rgba(${j%2?'255,255,255':'0,0,0'},${.03+Math.random()*.05})`;(i===1||i===2)?g.fillRect(x+Math.random()*126,y+Math.random()*112,1.5,16):g.fillRect(x+Math.random()*112,y+Math.random()*126,16,1.5)}}const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t};
function kursi(B,x,z,a){const q=new Alat(B,x,z,a),w=TEAL;q.bintang(0,0,.29);q.s(0,.25,0,.026,.32,N.logam,{seg:8});q.b(0,.465,0,.52,.1,.5,w,{r:.045});q.b(0,.86,-.26,.48,.62,.08,w,{r:.038,rx:-.1});for(const s of[-1,1]){q.k(s*.29,.56,0,.03,.2,.04,GELAP);q.b(s*.29,.67,0,.06,.03,.28,GELAP,{r:.014})}}
/* ---------- bangunan ---------- */
const TANDA=[];/* [judul, keterangan, x, y, z, arah, lebar] */
const BAY=[];/* bayangan lembut di lantai */
const bay=(x0,x1,z0,z1)=>BAY.push([x0,x1,z0,z1]);
const KACA=[];/* [x0, z0, x1, z1, y0, y1] */
function alat(B){const lampu=(x,z,p)=>B.kotak(x-(p?1.3:.12),x+(p?1.3:.12),H-.05,H-.01,z-(p?.12:1.3),z+(p?.12:1.3),0xffffff,{terang:1.3}),plafon=(x0,x1,z0,z1,h=H)=>B.poli([[x0,h,z0],[x1,h,z0],[x1,h,z1],[x0,h,z1]],0xffffff,{k:'plafon',gain:1.35});
 /* dinding dengan halangannya */const dinding=(x0,x1,z0,z1,w=PUTIH,o=putih,y0=c,y1=H)=>{B.kotak(x0,x1,y0,y1,z0,z1,w,o);if(y0<2)B.halang(x0,x1,z0,z1)};
 /* dinding kaca setinggi ruangan dari (x0,z0) ke (x1,z1) */const kaca=(x0,z0,x1,z1)=>{KACA.push([x0,z0,x1,z1,c+.12,H-.22]);const x=x0===x1,p=Math.abs(x?z1-z0:x1-x0),n=Math.max(1,Math.round(p/3)),m=Math.min(x?z0:x0,x?z1:x1),q=(a,b,y0,y1,t,w,o)=>x?B.kotak(x0-t,x0+t,y0,y1,a,b,w,o):B.kotak(a,b,y0,y1,z0-t,z0+t,w,o);q(m,m+p,c,c+.12,.07,GELAP);q(m,m+p,H-.22,H,.1,TUA,kayu);for(let i=0;i<=n;i++)q(m+p*i/n-.05,m+p*i/n+.05,c,H,.06,GELAP);B.halang(...(x?[x0-.15,x0+.15,m,m+p]:[m,m+p,z0-.15,z0+.15]))};
 return{lampu,plafon,dinding,kaca}}
/* tempat duduk rendah bersandaran */
function sofa(B,x,z,a,w=TEAL){const q=new Alat(B,x,z,a);q.b(0,.24,0,.78,.3,.74,w,{r:.07});q.b(0,.6,-.31,.78,.52,.17,w,{r:.07});for(const s of[-1,1])q.b(s*.41,.42,0,.12,.36,.74,w,{r:.05});B.halang(x-.3,x+.3,z-.3,z+.3);bay(x-.42,x+.42,z-.4,z+.4);SANTAI.push([x,z,a,.42])}
function mejaBundar(B,x,z,r=.45,h=.45){B.silinder(x,c+h-.04,z,r,.04,TUA,{k:'kayu',gain:1.5,seg:20});B.silinder(x,c,z,.04,h-.04,GELAP,{seg:8});B.silinder(x,c,z,r*.55,.025,GELAP,{seg:16});B.halang(x-r*.7,x+r*.7,z-r*.7,z+r*.7);bay(x-r,x+r,z-r,z+r)}
/* meja rapat, kursi, buku catatan, mikrofon, dan layarnya */
function rapat(B,i){const r=RUANG[i],{L,k}=r,[a,b,d,e]=r.meja,x8=k===8;B.kotak(a,b,c+.71,c+.76,d,e,TUA,{k:'kayu',gain:1.5});B.kotak(a+.03,b-.03,c+.68,c+.71,d+.03,e-.03,GELAP);B.kotak(a+(x8?.6:.7),b-(x8?.6:.7),c,c+.68,d+(x8?.42:.7),e-(x8?.42:.7),PUTIH,{gain:1.3});B.halang(a+.12,b-.12,d+.12,e-.12);bay(a,b,d,e);
 for(const[x,z,h]of KURSI[i]){kursi(B,x,z,h);B.halang(x-.12,x+.12,z-.12,z+.12);bay(x-.27,x+.27,z-.27,z+.27);
  const ujung=!x8&&z>e,q=new Alat(B,ujung||x8?x:(x<(a+b)/2?a+.32:b-.32),ujung?e-.32:x8?(z<(d+e)/2?d+.3:e-.3):z,ujung?PI:x8?(z<(d+e)/2?0:PI):(x<(a+b)/2?PI/2:-PI/2));q.e(-.12,.768,0,.2,.012,.28,0xffffff,{r:.003});q.l(.2,.76,.08,[[0,0],[.045,0],[.045,.015],[0,.02]],GELAP,{seg:12});q.s(.2,.86,.08,.006,.18,GELAP,{seg:6});q.s(.2,.965,.08,.013,.05,GELAP,{seg:8})}
 const w=L.w/2+.09,h=L.h/2+.09;if(L.ry)B.kotak(L.x-.14,L.x-.01,L.y-h,L.y+h,L.z-w,L.z+w,0x111517);else B.kotak(L.x-w,L.x+w,L.y-h,L.y+h,L.z-.14,L.z-.01,0x111517)}
function lobi(){const B=new VH.Zona('l7lobi',VH.ALAT.BAHAN);B.dalam=true;const{lampu,plafon,dinding,kaca}=alat(B),pot=VH.ALAT.pot;plafon(-16.1,16.1,-4,4);
 dinding(-16,-1,-4.12,-4,KAYU,kayu);dinding(1,16,-4.12,-4,KAYU,kayu);dinding(-1,1,-4.12,-4,KAYU,kayu,2.5);for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,-4,-3.92,GELAP);B.kotak(-1.08,1.08,2.5,2.62,-4,-3.92,GELAP);for(let x=-15.4;x<15.6;x+=.55)if(Math.abs(x)>6.2)B.kotak(x-.05,x+.05,c,H,-4,-3.95,TUA,kayu);
 kaca(-16,3.95,16,3.95);for(const s of[-1,1]){const a=s<0?-16.12:16;dinding(a,a+.12,-4,-.3);dinding(a,a+.12,2.3,4);dinding(a,a+.12,-.3,2.3,PUTIH,putih,2.8);
  /* lorong ke sayap */const u=Math.min(s*16,s*X0),v=Math.max(s*16,s*X0);plafon(u,v,-.4,2.4,2.8);dinding(u,v,-.42,-.3);dinding(u,v,2.3,2.42)}
 B.kotak(-16.2,16.2,H+.02,H+.3,-4,4.1,TUA,kayu);
 for(const x of[-12,-7,-2.3,2.3,7,12]){lampu(x,-1.8);lampu(x,1.6)}
 /* tempat duduk menghadap halaman depan */for(const m of[-10.6,-5.2,5.2,10.6]){mejaBundar(B,m,2.75);for(const s of[-1,1])sofa(B,m+s*1.15,2.45,s*-.35);sofa(B,m,1.55,0,0x8a5a3a)}for(const[x,z]of[[-15.2,-3.3],[15.2,-3.3],[-14.6,3.1],[14.6,3.1],[-7.9,3.2],[7.9,3.2]])pot(B,x,z,1);
 TANDA.push(['Lantai 6','Ruang rapat dan pertemuan',-4.1,2.05,-3.86,0,2.6],['Ruang Rapat 1','24 kursi, ke kanan',4.3,2.4,-3.86,0,2.6],['Ruang Rapat 2 dan 3','16 dan 8 kursi, ke kiri',4.3,1.55,-3.86,0,2.6]);return B}
function timur(){const B=new VH.Zona('l7timur',VH.ALAT.BAHAN);B.dalam=true;const{lampu,plafon,dinding,kaca}=alat(B),pot=VH.ALAT.pot;plafon(X0,X1,-.4,ZS);
 dinding(X0,X1,-.42,-.3,KAYU,kayu);dinding(X0,24.4,8.94,9.1,KAYU,kayu);dinding(24.4,33.6,8.94,9.1,0x3b4b4e,{gain:1.1});dinding(35.4,X1,8.94,9.1,KAYU,kayu);dinding(33.6,35.4,8.94,9.1,KAYU,kayu,2.6);for(let i=0;i<9;i++)for(const x of[18.9+i*.55,30.7+i*.32])if(x<24.3||x>30.6&&x<33.5)B.kotak(x-.06,x+.06,c,H,9.1,9.15,TUA,kayu);
 kaca(X0,2.42,X0,ZS);kaca(X0,ZS,X1,ZS);kaca(X1,2.42,X1,ZS);dinding(X1-.05,X1+.1,-.42,2.42);for(const z of[2.42,9.02])dinding(X0-.1,X0+.12,z-.12,z+.12);
 for(const z of[1,5.6])for(const x of[21.5,26,30.5,35])lampu(x,z,1);for(const x of[21,25,29,33,36])for(const z of[12.2,16.6,21])lampu(x,z);
 rapat(B,0);for(const[x,z]of[[36.6,23.3],[19.3,23.2],[36.6,9.9]])pot(B,x,z,1.1);{const q=new Alat(B,31.6,11.2,.5);q.b(0,.55,0,.6,1.08,.45,TUA,{r:.03});q.e(0,1.12,.02,.72,.04,.55,PUTIH,{r:.01,rx:.12});B.halang(31.3,31.9,10.9,11.5);bay(31.3,31.9,10.9,11.5)}
 /* ruang tunggu dan kopi: sofa menghadap atrium, meja kopi di dinding ruang rapat */for(const z of[4.3,6.9]){mejaBundar(B,20.3,z);for(const s of[-1,1])sofa(B,20.9,z+s*1.0,-PI/2+s*.3)}for(const x of[26,30.4]){mejaBundar(B,x,5.4,.55,.74);for(const[a,b]of[[-.95,0],[.95,0],[0,.95],[0,-.95]]){const h=Math.atan2(-a,-b);kursi(B,x+a,5.4+b,h);B.halang(x+a-.12,x+a+.12,5.4+b-.12,5.4+b+.12);bay(x+a-.27,x+a+.27,5.13+b,5.67+b);SANTAI.push([x+a,5.4+b,h,.52])}}
 B.kotak(24.6,29.4,c,c+.9,8.3,8.92,TUA,kayu);B.kotak(24.55,29.45,c+.9,c+.95,8.25,8.94,PUTIH,{gain:1.4});B.halang(24.5,29.5,8.2,8.95);bay(24.5,29.5,8.1,8.94);
 for(const x of[25.2,25.9]){B.kotak(x-.25,x+.25,c+.95,c+1.4,8.45,8.85,GELAP);B.kotak(x-.2,x+.2,c+1.12,c+1.3,8.42,8.45,0x9aa6a8)}for(let i=0;i<8;i++)B.silinder(26.8+i*.22,c+.95,8.6+(i%2)*.14,.045,.1,0xffffff,{seg:10,gain:1.2});for(const[x,z]of[[36.6,3.2],[36.6,8.2],[19.1,8.2],[23,8.4]])pot(B,x,z,1);
 TANDA.push(['Ruang Rapat 1','24 kursi',32.4,1.75,8.9,PI,1.7],['Ruang Teater','Segera dibuka',27.9,1.9,-.26,0,2.4]);pintuTutup(B,25.4);return B}
/* pintu ganda yang belum dibuka, di dinding utara koridor */
function pintuTutup(B,x){B.kotak(x-1.05,x+1.05,c,2.55,-.3,-.25,GELAP);for(const s of[-1,1]){B.kotak(x+s*.5-.47,x+s*.5+.47,c+.02,2.48,-.25,-.21,0x7a4a28,kayu);B.kotak(x+s*.1-.02,x+s*.1+.02,1,1.4,-.21,-.17,0xb9c0c2)}}
function barat(){const B=new VH.Zona('l7barat',VH.ALAT.BAHAN);B.dalam=true;const{lampu,plafon,dinding,kaca}=alat(B),pot=VH.ALAT.pot;plafon(-X1,-X0,-.4,ZS);
 dinding(-X1,-X0,-.42,-.3,KAYU,kayu);/* ruang 8 kursi */dinding(-28.12,-X0,2.3,2.42,KAYU,kayu);dinding(-28.12,-28,2.3,2.9);dinding(-28.12,-28,4.5,9.6,0x3b4b4e,{gain:1.1});dinding(-28.12,-28,2.9,4.5,PUTIH,putih,2.6);
 /* ruang 16 kursi */dinding(-28,-X0,9.54,9.7,0x3b4b4e,{gain:1.1});dinding(-28.12,-28,9.6,21.5,KAYU,kayu);dinding(-28.12,-28,23.1,ZS);dinding(-28.12,-28,21.5,23.1,PUTIH,putih,2.6);for(let i=0;i<4;i++)for(const s of[-1,1]){const x=-23.2+s*(3.25+i*.42);B.kotak(x-.08,x+.08,c,H,9.7,9.75,TUA,kayu)}for(let z=10.2;z<21.4;z+=.6)B.kotak(-28,-27.95,c,H,z-.06,z+.06,TUA,kayu);
 kaca(-X0,2.42,-X0,ZS);kaca(-X1,ZS,-X0,ZS);kaca(-X1,2.42,-X1,ZS);dinding(-X1-.1,-X1+.05,-.42,2.42);for(const z of[2.42,9.62])dinding(-X0-.12,-X0+.1,z-.12,z+.12);dinding(-28.18,-27.94,ZS-.12,ZS+.12);
 for(const x of[-21.5,-26,-30.5,-35])lampu(x,1,1);for(const x of[-25.2,-21.2]){lampu(x,5.9);for(const z of[12.4,16.6,20.8])lampu(x,z)}for(const x of[-31,-35])for(const z of[5.6,10.6,15.6,20.6])lampu(x,z);
 rapat(B,1);rapat(B,2);for(const[x,z]of[[-19.3,23.2],[-27.2,10.6],[-19.2,3.3],[-19.2,8.8]])pot(B,x,z,1);
 /* ruang kerja bersama: tiga meja panjang dan sudut sofa menghadap halaman */for(const z of[6,10.6,15.2]){const[a,b,d,e]=[-35.8,-32.2,z-.65,z+.65];B.kotak(a,b,c+.71,c+.76,d,e,TUA,{k:'kayu',gain:1.5});for(const x of[a+.3,b-.3])B.kotak(x-.04,x+.04,c,c+.71,d+.15,e-.15,GELAP);B.halang(a+.1,b-.1,d+.1,e-.1);bay(a,b,d,e);for(const x of[-35,-34,-33])for(const s of[-1,1]){const u=z+s*1.05,h=s>0?PI:0;kursi(B,x,u,h);B.halang(x-.12,x+.12,u-.12,u+.12);bay(x-.27,x+.27,u-.27,u+.27);SANTAI.push([x,u,h,.52])}
  for(const x of[-34.5,-33.4]){B.kotak(x-.01-.16,x+.15,c+.765,c+.775,z-.42,z-.2,0x9aa6a8);const q=new Alat(B,x,z-.2,0);q.e(0,.87,.0,.31,.2,.012,GELAP,{r:.005,rx:.2})}}
 mejaBundar(B,-33.4,21.6);for(const[x,z,a]of[[-34.7,21.4,.35],[-32.1,21.4,-.35],[-33.4,20.3,0]])sofa(B,x,z,a);for(const[x,z]of[[-36.6,3.3],[-36.6,23.3],[-29,23.4],[-29,18]])pot(B,x,z,1);
 TANDA.push(['Ruang Rapat 3','8 kursi',-28.2,1.75,5.5,-PI/2,1.7],['Ruang Rapat 2','16 kursi',-28.2,1.75,20.4,-PI/2,1.7],['Ruang Rapat 2 dan 3','16 dan 8 kursi, belok kiri',-24.5,1.9,2.26,PI,2.6],['Ruang Serbaguna','Segera dibuka',-25.1,1.9,-.26,0,2.4]);pintuTutup(B,-27.9);return B}
/* papan nama teal; semuanya di satu gambar supaya ringan */
function papan(g){const w=640,h=190,n=TANDA.length,k=document.createElement('canvas');k.width=w*2;k.height=h*Math.ceil(n/2);const x=k.getContext('2d'),t=new THREE.CanvasTexture(k),m=new THREE.MeshBasicMaterial({map:t});t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
 TANDA.forEach(([a,b,px,py,pz,ry,l],i)=>{const u=i%2*w,v=(i>>1)*h;x.fillStyle='#006b68';x.fillRect(u,v,w,h);x.fillStyle='#c6dc1d';x.fillRect(u+24,v+34,12,h-68);x.fillStyle='#fff';x.font='700 58px Inter,system-ui,sans-serif';x.fillText(a,u+62,v+88,w-80);x.font='500 40px Inter,system-ui,sans-serif';x.fillText(b,u+62,v+146,w-80);
  const q=new THREE.PlaneGeometry(l,l*h/w),U=q.attributes.uv;for(let j=0;j<4;j++)U.setXY(j,(u+U.getX(j)*w)/k.width,1-(v+(1-U.getY(j))*h)/k.height);const e=new THREE.Mesh(q,m);e.position.set(px,py,pz);e.rotation.y=ry;g.add(e)})}
/* bayangan lembut seluruh lantai dalam satu gambar */
function bayangan(){const u=22,W=X1*2,D=ZS+4,k=document.createElement('canvas');k.width=W*u;k.height=D*u;const g=k.getContext('2d');g.filter='blur(6px)';g.fillStyle='rgba(0,0,0,.42)';for(const[a,b,d,e]of BAY)g.fillRect((a+X1)*u,(d+4)*u,(b-a)*u,(e-d)*u);
 const t=new THREE.CanvasTexture(k),m=new THREE.Mesh(new THREE.PlaneGeometry(W,D),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(0,c+.006,ZS/2-2);m.renderOrder=1;return m}
function ubin(){const k=document.createElement('canvas');k.width=k.height=256;const g=k.getContext('2d');g.fillStyle='#d9cfbb';g.fillRect(0,0,256,256);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${i%2?'255,250,240':'120,100,70'},${Math.random()*.09})`;g.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*5,1.5)}g.strokeStyle='rgba(110,95,70,.4)';g.lineWidth=2;g.strokeRect(0,0,256,256);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const datar=(t,x0,x1,z0,z1,s,y=0)=>{const q=new THREE.PlaneGeometry(x1-x0,z1-z0),U=q.attributes.uv;for(let i=0;i<4;i++)U.setXY(i,(i%2?x1:x0)/s,-(i<2?z0:z1)/s);const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({map:t}));m.rotation.x=-PI/2;m.position.set((x0+x1)/2,c+y,(z0+z1)/2);return m};
const kain=document.createElement('canvas'),HP=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<700;kain.width=HP?1280:1920;kain.height=HP?720:1080;
function kosong(k=kain){const g=k.getContext('2d'),w=k.width,h=k.height,u=h/1080,G=g.createLinearGradient(0,0,w,h);G.addColorStop(0,'#00514f');G.addColorStop(1,'#0a7f78');g.fillStyle=G;g.fillRect(0,0,w,h);g.fillStyle='#c6dc1d';g.fillRect(140*u,360*u,120*u,12*u);g.fillStyle='#fff';g.font=`700 ${128*u}px Inter,system-ui,sans-serif`;g.fillText('Ruang Rapat',136*u,520*u);g.font=`500 ${52*u}px Inter,system-ui,sans-serif`;g.fillText('Lantai 6 · Rumah Sakit AVATAR',140*u,610*u);g.fillStyle='#d5efec';g.font=`500 ${42*u}px Inter,system-ui,sans-serif`;g.fillText('Pilih Bagikan layar atau Buka berkas untuk mulai presentasi.',140*u,760*u)}
kosong();
/* tulisan kecil: pakai tingkat gambar yang lebih rinci daripada pilihan bawaan, supaya tidak buram */
const tajam=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',THREE.ShaderChunk.map_fragment.replace('texture2D( map, vUv )','texture2D( map, vUv, -.8 )'))};return m};
/* selama duduk menonton presentasi, pandangan mendekat sampai layarnya hampir memenuhi tampilan. Menoleh dari layar mengembalikannya */
let fokus=false,dekat=0;const sudut=new THREE.Vector3(),UJUNG=[[-1,-1],[1,-1],[1,1],[-1,1]];
function mendekat(dt){let mau=0,tg=0;const r=fokus&&!K.R.xr.isPresenting&&RUANG[di()-1];if(r){const L=r.L,cx=Math.cos(L.ry)*L.w/2,cz=-Math.sin(L.ry)*L.w/2;cam.updateMatrixWorld();const h=K.R.domElement.clientHeight||600,kv=Math.max(.7,1-130/h);sudut.set(L.x,L.y,L.z).applyMatrix4(cam.matrixWorldInverse);const s=Math.atan2(Math.hypot(sudut.x,sudut.y),-sudut.z);mau=1-THREE.MathUtils.smoothstep(s,.2,.55);
  for(const[a,b]of UJUNG){sudut.set(L.x+a*cx,L.y+b*L.h/2,L.z+a*cz).applyMatrix4(cam.matrixWorldInverse);const d=Math.max(.1,-sudut.z);tg=Math.max(tg,Math.abs(sudut.y)/d/kv,Math.abs(sudut.x)/d/.96/cam.aspect)}}
 dekat+=(mau-dekat)*(1-Math.exp(-dt*4));if(dekat<.01&&!mau){dekat=0;return}if(tg)mendekat.tg=tg;const asal=Math.tan(cam.fov*PI/360),t=Math.min(asal,mendekat.tg||asal);cam.fov=Math.atan(asal+(t-asal)*dekat)*360/PI;cam.updateProjectionMatrix()}
/* rumah sakit menurunkan ketajaman saat perangkat berat; selama membaca layar rapat ketajamannya ditahan penuh */
const PENUH=Math.min(devicePixelRatio||1,1.5),aturPR=K.R.setPixelRatio.bind(K.R);K.R.setPixelRatio=v=>{mau0=v;const w=tahan?Math.max(v,PENUH):v;if(w!==K.R.getPixelRatio())aturPR(w)};let mau0=K.R.getPixelRatio(),tahan=false;
function tahanTajam(v){if(v===tahan)return;tahan=v;/* tombol pindah lantai dan stik disembunyikan supaya tidak menutupi slide */document.documentElement.classList.toggle('du-fokus',v);K.R.setPixelRatio(mau0)}
/* layar tiap ruang memakai gambar diam yang sama; hanya ruang yang sedang dimasuki yang menampilkan layar rapat */
let gambar=null,diamT=null;const layar=[];
function teks(k){const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
function siapkan(L){if(L.grup)return;const g=new THREE.Group();VH.ltBangun=1;SANTAI.length=TANDA.length=BAY.length=KACA.length=0;const H7=[];for(const[k,f]of[['l7lobi',lobi],['l7timur',timur],['l7barat',barat]]){const B=f();H7.push(...B.halangan);g.add(L.zona[k]=B.bangun())}
 const lain=L.zona.l7lantai=new THREE.Group(),u=ubin(),kp=CARPET();for(const[a,b,d,e]of[[-16,16,-4,3.95],[-X0,-16,-.4,2.4],[16,X0,-.4,2.4],[X0,X1,-.4,9.02],[-X1,-X0,-.4,2.36],[-X1,-28.06,2.36,ZS]])lain.add(datar(u,a,b,d,e,1.2));for(const r of RUANG)lain.add(datar(kp,...r.B,2));lain.add(bayangan());papan(lain);
 const mk=new THREE.MeshBasicMaterial({color:0xcfe9e8,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false});for(const[x0,z0,x1,z1,y0,y1]of KACA){const m=new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(x1-x0,z1-z0),y1-y0),mk);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.rotation.y=x0===x1?PI/2:0;m.renderOrder=6;lain.add(m)}
 gambar=teks(kain);const d=document.createElement('canvas');d.width=960;d.height=540;kosong(d);diamT=teks(d);RUANG.forEach((r,i)=>{const q=r.L,m=new THREE.Mesh(new THREE.PlaneGeometry(q.w,q.h),tajam(new THREE.MeshBasicMaterial({map:diamT,fog:false})));m.rotation.y=q.ry;m.position.set(q.x,q.y,q.z);lain.add(layar[i]=m)});g.add(lain);aktifkan(di());
 VH.HALANGAN[NO]=[...H7,[-1.6,-1,-6.8,-3.9],[1,1.6,-6.8,-3.9],[-1.6,1.6,-7,-6.35]];S.add(L.grup=g);g.visible=false}
function aktifkan(r){layar.forEach((m,i)=>{m.material.map=i===r-1?gambar:diamT})}
const L=VH.LANTAI_GEDUNG[NO]={no:NO,nama:'Lantai 6',alas:DuniaGedung.ALAS,papan:[],ket:[],pintu:{},bagian:{},zona:{},grup:null};
VH.TINGGI[NO]=(x,z)=>{const a=Math.abs(x);return a<16.05&&z>-4.2&&z<3.9||a>=16&&a<=X0+.1&&z>-.35&&z<2.35||a>X0&&a<X1&&z>-.35&&z<ZS?c:0};
const mata=new THREE.Vector3(),di=()=>{if(VH.lantaiKini!==NO)return 0;cam.getWorldPosition(mata);return AVATARSaring.ruangRapat([mata.x,0,mata.z,0,0,NO])};
/* lantai lain dilepas dari memori saat berpindah; Lantai 6 tidak ikut dilepas karena ringan dan caranya dibangun berbeda */
const muat=VH.muatLantai;VH.muatLantai=async(n,s)=>{if(n===NO){siapkan(L);return L}const g=L.grup;L.grup=null;try{return await muat(n,s)}finally{L.grup=g;if(g)g.visible=false}};
const pilih=document.querySelector('#a01-ruang'),NAMA={lobi6:'Lobi Lantai 6'};RUANG.forEach((r,i)=>{NAMA['rapat'+(i+1)]=`${r.n}, ${r.k} kursi`});{const g=document.createElement('optgroup');g.label='Lantai 6';g.innerHTML=Object.keys(NAMA).map(k=>`<option value="${k}">${NAMA[k]}</option>`).join('');pilih.insertBefore(g,pilih.children[1])}
/* keterangan di kepala halaman */
{const p=document.querySelector('.vk-h p'),w=p&&document.createTreeWalker(p,4);for(let n;w&&(n=w.nextNode());)n.data=n.data.replace('lantai 1 sampai 5, dan rooftop','lantai 1 sampai 6, dan rooftop')}
/* tombol di samping tombol lift lantai lain */
{const t=document.createElement('button');t.type='button';t.textContent='Lantai 6, ruang rapat';t.onclick=()=>masuk();t.id='a01-rapat';const w=document.getElementById('a01-tampak');w.insertBefore(t,pilih)}
/* papan di samping pintu lift tiap lantai */
const PAPAN=(()=>{const k=document.createElement('canvas');k.width=512;k.height=256;const g=k.getContext('2d');g.fillStyle='#006b68';g.fillRect(0,0,512,256);g.fillStyle='#c6dc1d';g.fillRect(36,40,14,176);g.fillStyle='#fff';g.font='700 66px Inter,system-ui,sans-serif';g.fillText('Ruang Rapat',76,112);g.font='500 46px Inter,system-ui,sans-serif';g.fillText('Lantai 6, lewat lift',76,186);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(1,.5),new THREE.MeshBasicMaterial({map:t}));m.position.set(-1.85,1.72,-3.78);S.add(m);return m})();
/* r = 1 sampai 3: langsung ke dalam ruang rapat itu; kosong: ke lobi Lantai 6 */
async function masuk(r){const s=A.status();if(s.sibuk)return false;const q=RUANG[r-1],taruh=()=>{A.tempatkan('lobi');if(q){DuniaTempat.pindahkan(...q.masuk);DuniaTempat.hadap(Math.atan2(q.masuk[0]-(q.meja[0]+q.meja[1])/2,q.masuk[1]-(q.meja[2]+q.meja[3])/2))}};if(s.lt!==NO)await A.pindah(NO,taruh);else taruh();return VH.lantaiKini===NO}
document.getElementById('a01-ui').addEventListener('change',e=>{if(!NAMA[e.target.value])return;e.stopImmediatePropagation();masuk(+e.target.value.slice(5)||0);e.target.blur()},true);
/* rumah sakit tidak mengenal titik bernama 'lt7': sesudah naik lift, namanya disamakan dengan lobi supaya pengunjung bisa berjalan */
const asli=K.cfg.update,p=new THREE.Vector3(),r=new THREE.Euler(),q=new THREE.Euler();K.cfg.update=(dt,t)=>{asli(dt,t);mendekat(dt);tahanTajam(dekat>.5);const n=VH.lantaiKini;cam.getWorldPosition(p);PAPAN.visible=n!==NO&&Math.abs(p.x)<17&&p.z>-4&&(n!==1||VH.tinggi(p.x,p.z)>0);const w=document.getElementById('a01-rapat');if(n!==NO){if(w.getAttribute('aria-pressed')!=='false')w.setAttribute('aria-pressed',false);return}
 /* yang tidak mungkin terlihat tidak digambar */const lihat=!VH.diLift(p.x,p.z)||A.status().liftBuka>0;for(const k in L.zona)L.zona[k].visible=lihat;
 const s=A.status();if(s.kini==='lt'+NO&&!s.sibuk){p.copy(rig.position);r.copy(rig.rotation);q.copy(cam.rotation);A.tempatkan('lobi');rig.position.copy(p);rig.rotation.copy(r);if(!K.R.xr.isPresenting)cam.rotation.copy(q)}
 if(w.getAttribute('aria-pressed')!=='true'){w.setAttribute('aria-pressed',true);for(const t of document.querySelectorAll('#a01-tampak button[data-k]'))t.setAttribute('aria-pressed',false)}
 const v=di()?'rapat'+di():'lobi6';if(pilih.value!==v&&document.activeElement!==pilih){pilih.value=v;pilih.classList.add('aktif')}};
/* tempat duduk Lantai 6 untuk DuniaTempat: [lantai, jenis, x, z, arah, tinggi, tegak] */
const balik=a=>Math.atan2(Math.sin(a+PI),Math.cos(a+PI));function tempat(){if(!SANTAI.length){const g=[lobi,timur,barat].map(f=>f());g.length=0}return[...KURSI.flat().map(([x,z,a])=>[NO,0,x,z,balik(a),.52,.1]),...SANTAI.map(([x,z,a,h])=>[NO,0,x,z,balik(a),h])]}
window.DuniaRapat={NO,RUANG,KURSI,masuk,kain,kosong,tempat,di,aktifkan,set fokus(v){fokus=v},get dekat(){return dekat},segar(){if(gambar)gambar.needsUpdate=true},
 /* arah pandang dan tengadah dari (x, y, z) ke tengah layar ruang yang sedang dimasuki */
 pandang(x,y,z){const{L}=RUANG[di()-1];return[Math.atan2(x-L.x,z-L.z),Math.atan2(L.y-y,Math.hypot(x-L.x,z-L.z))]}};
})();
