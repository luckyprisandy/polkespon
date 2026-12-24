/* AVATAR Virtual Hospital · A11.1 — rooftop: lobi lift atap, latihan kebakaran, helipad medis, pos komando bencana, dan sudut relaksasi.
   Rooftop adalah ruang terbuka: cahayanya matahari dan langit yang dihitung di muka, lantainya memakai peta cahaya sendiri (cahaya-lantai-l6.jpg).
   Dek, tepi atap, dan pagar teras tengah ikut bentuk gedung di a01-massa.js. Sayap timur dan pemandangan kota ada di a11-rooftop-timur.js. */
(function(){
const VH=window.VH;VH.mulaiLantai(6);
const {W,D,BAHAN,L0:c,papan,rumpun,pot,bangku,N,Alat,ranjang,kursiKerja,semak}=VH.ALAT,{PUTIH,ABU,HITAM,GELAP,KRIM,KROM}=VH.ALAT2,PI=Math.PI,KILAU={k:'kilau'};
const BATU=0xb3ad9e,MERAH=0xc3282d,KUNING=0xe0b93a,HIJAU=0x3f8f4a;
const pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119];

/* ---- alat bantu rooftop ---- */
/* bidang lantai yang menerima peta cahaya: jalur, cat, dan garis pemandu. Yang dicat (y > 0,01) dibuat polos tanpa pola batu. y dihitung dari permukaan dek */
const alas=(B,P,w,y=0,g=1,u=y>.01?90:4)=>B.poli(P.map(([x,z])=>[x,c+y,z]),w,{k:'lantai',gain:g*1.12,uv:P.map(([x,z])=>[x/u,z/u])});
const petak=(B,x0,x1,z0,z1,w,y,g)=>alas(B,[[x0,z1],[x1,z1],[x1,z0],[x0,z0]],w,y,g);
const cincin=(B,x,z,r0,r1,w,y,n=56)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,q=(r,t)=>[x+Math.sin(t)*r,z+Math.cos(t)*r];alas(B,r0?[q(r0,a),q(r1,a),q(r1,b),q(r0,b)]:[[x,z],q(r1,a),q(r1,b)],w,y)}};
/* dek kayu: ubin kecil supaya bayangan pada kayu terlihat rapi */
const dekKayu=(B,x0,x1,z0,z1,h,u=1.1)=>{const n=Math.ceil((x1-x0)/u),m=Math.ceil((z1-z0)/u),X=i=>x0+(x1-x0)*i/n,Z=j=>z0+(z1-z0)*j/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)B.poli([[X(i),c+h,Z(j+1)],[X(i+1),c+h,Z(j+1)],[X(i+1),c+h,Z(j)],[X(i),c+h,Z(j)]],W.kayuM,{gain:.92});
 const s=(a,b,d,e)=>B.poli([[a,c,d],[b,c,e],[b,c+h,e],[a,c+h,d]],W.kayu,{gain:1.1});s(x0,x1,z1,z1);s(x1,x0,z0,z0);s(x1,x1,z1,z0);s(x0,x0,z0,z1)};
/* bak tanaman batu berisi tanaman berlapis */
const bak=(B,x0,x1,z0,z1,o={})=>{const h=o.h||.5,w=x1-x0>z1-z0,L=w?x1-x0:z1-z0,n=Math.max(1,Math.round(L/(o.jarak||.95))),j=o.jenis||['puring','pakis','bunga','keladi','rumput'];B.kotak(x0,x1,c,c+h,z0,z1,W.batuT,{gain:.82});B.kotak(x0+.1,x1-.1,c+h,c+h+.02,z0+.1,z1-.1,0x4a3826);
 for(let i=0;i<n;i++){const t=(i+.5)/n;semak(B,w?x0+t*L:(x0+x1)/2,c+h-.05,w?(z0+z1)/2:z0+t*L,o.w||1.45,(o.t||1.1)*(.85+.3*((i*7+3)%5)/4),j[i%j.length],i*1.3)}B.halang(x0,x1,z0,z1)};
/* papan nama bertiang, menghadap ry */
function tegak(B,r,x,z,w,h,ry=0,y=1.75){const A=new Alat(B,x,z,ry);for(const s of[-1,1])A.k(s*w*.42,(y+h/2)/2,-.05,.07,y+h/2,.06,GELAP);A.k(0,y,-.012,w+.08,h+.08,.05,W.kayuM);muka(A,r,0,y,.02,w,h);const e=w*.45,C=Math.abs(Math.cos(ry))*e,S=Math.abs(Math.sin(ry))*e;B.halang(x-C-.05,x+C+.05,z-S-.05,z+S+.05)}
/* gambar atlas tegak lurus z lokal */
function muka(A,r,x,y,z,w,h){const P=[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]].map(p=>new THREE.Vector3(...p).applyMatrix4(A.M).toArray());A.B.atlas('tanda16',P,r)}
/* pagar kaca di atas parapet dek; ar 'x' atau 'z' */
function pagar(B,ar,a,b,m){const y0=c+1.1,y1=c+1.42,n=Math.round((b-a)/3),K=(p,q,y,u,t,w,o)=>ar==='x'?B.kotak(p,q,y,u,m-t,m+t,w,o):B.kotak(m-t,m+t,y,u,p,q,w,o);const P=[[a,y0],[b,y0],[b,y1],[a,y1]].map(([p,y])=>ar==='x'?[p,y,m]:[m,y,p]);B.poli(P,0xa9d3d2,{k:'kaca',terang:1});K(a,b,y1,y1+.05,.035,0xb9c0c2);for(let i=0;i<=n;i++){const p=a+(b-a)*i/n;K(p-.025,p+.025,y0,y1,.025,N.logam)}}
VH.ALAT11={BATU,pelat,alas,petak,cincin,dekKayu,bak,tegak,muka,pagar};

/* ---- bagian tengah: lobi lift dan latihan kebakaran ---- */
function pusat(){const B=new VH.Zona('l6pusat',BAHAN);petak(B,-17.2,17.2,-12,4,BATU);
 /* dinding lift: kayu, bingkai pintu, papan, dan direktori */
 for(const s of[-1,1])B.kotak(Math.min(s,s*9),Math.max(s,s*9),c,3.85,-4,-3.88,W.kayuM,{gain:1.35});B.kotak(-1,1,2.5,3.85,-4,-3.88,W.kayuM,{gain:1.35});for(const s of[-1,1])B.kotak(s*1.02-.06,s*1.02+.06,c,2.62,-3.9,-3.82,W.gelap);B.kotak(-1.08,1.08,2.5,2.62,-3.9,-3.82,W.gelap);
 for(const[a,b]of[[-9,-.95],[.95,9]])B.poli([[a,3.5,-3.87],[b,3.5,-3.87],[b,3.84,-3.87],[a,3.84,-3.87]],0xffffff,{k:'pita',gain:1.5,uv:[[0,0],[(b-a)/1.36,0],[(b-a)/1.36,1],[0,1]]});papan(B,VH.PAPAN_LIFT.pelat(5),'u',0,3.22,-3.81,1.55,.54,'tanda7');B.kotak(1.33,1.47,1.1,1.4,-3.88,-3.84,0xdfe6e6);
 B.kotak(3.0,4.8,.82,3.32,-3.88,-3.84,W.kayu);papan(B,[512,544,320,479],'u',3.9,2.07,-3.83,1.6,2.395,'tanda16');papan(B,pelat(7),'u',-3.9,2.5,-3.84,2.9,1.015,'tanda16');
 for(const x of[-6,0,6])for(const z of[-3,-1.5])B.kotak(x-.5,x+.5,3.8,3.85,z-.13,z+.13,0xffffff,{terang:1.25});for(const x of[-5.6,5.6])bangku(B,x,-3.1,4,1);for(const x of[-8.4,8.4])pot(B,x,-3.3,1);
 /* garis pemandu dari pintu lobi ke tiap bagian */
 {const g=(a,b,d,e,w)=>petak(B,a,b,d,e,w,.012);g(-17.2,-1.0,2.5,2.72,MERAH);g(-17.2,-1.0,2.86,3.08,0x2f8f7f);g(1.0,17.2,2.5,2.72,HIJAU);g(1.0,17.2,2.86,3.08,0x2f62a8)}
 for(const[a,b]of[[-9,-1.5],[1.5,9]])B.halang(a,b,1.9,2.1);for(const s of[-1,1])B.halang(Math.min(s*8.95,s*9.05),Math.max(s*8.95,s*9.05),-4,-1.6);
 /* sudut duduk di sisi timur */bak(B,10.2,16.8,-11.7,-10.7);bak(B,16.2,17,-10.4,-6);for(const x of[11.6,14.2])bangku(B,x,-9.6,3,1);
 /* latihan kebakaran di sisi barat: rak APAR, bak api latihan, poster, dan pintu tangga darurat */
 petak(B,-16.9,-9.3,-11.7,-4.6,0xa9584a,.006,.9);{const A=new Alat(B,-13.1,-11.45);A.b(0,1.35,0,5.4,2.5,.08,KRIM,{r:.02});for(const s of[-1,1])A.k(s*2.55,1.3,-.06,.09,2.6,.09,GELAP);muka(A,pelat(2),-1.35,2.05,.05,2.3,.805);muka(A,[0,802,510,221],-1.35,1.13,.05,2.3,.997);muka(A,[256,544,255,255],1.25,1.68,.05,1.7,1.7);muka(A,pelat(8),1.25,.6,.05,1.25,.4375);B.halang(-15.9,-10.3,-11.6,-11.3)}
 for(let i=0;i<4;i++)apar(B,-15.3+i*.8,-10.6);
 {const x=-13.2,z=-6.4,A=new Alat(B,x,z);A.l(0,0,0,[[0,0],[.78,0],[.8,.03],[.8,.3],[.74,.32],[.72,.14],[0,.14]],0x7a8488,{seg:24});for(let i=0;i<4;i++)A.s(Math.cos(i*1.6)*.35,.19,Math.sin(i*1.6)*.35,.05,.7,0x4a3424,{rx:PI/2,ry:i*.9,seg:7});
  /* lidah api: kerucut melengkung berlapis dari jingga ke kuning */for(const[a,d,h,r,w]of[[0,-.05,1.0,.3,0xe85f24],[.27,.08,.62,.2,0xf07a26],[-.27,.05,.7,.2,0xf07a26],[.08,-.3,.66,.2,0xe85f24],[.02,.2,.62,.19,0xf9b233],[.26,.24,.36,.11,0xffd75e],[-.2,.24,.4,.12,0xffd75e],[.03,.36,.34,.1,0xffe79a]])A.l(a,.16,d,[[r*.6,0],[r*.94,h*.1],[r,h*.22],[r*.86,h*.4],[r*.54,h*.62],[r*.24,h*.82],[r*.07,h*.95],[0,h]],w,{terang:1.1,k:'padat',seg:12});B.halang(x-.85,x+.85,z-.85,z+.85)}
 {/* pintu tangga darurat di dinding barat inti gedung */const A=new Alat(B,-9.02,-9,-PI/2);A.k(0,1.12,.02,1.24,2.24,.05,GELAP);A.k(0,1.08,.05,1.08,2.12,.05,0xa8322f);A.k(0,1.02,.09,.8,.07,.05,N.logam,KROM);A.k(.2,1.6,.08,.2,.5,.012,0x9fb7bd);muka(A,pelat(8),0,2.6,.06,1.5,.525);A.k(0,2.6,.03,1.58,.6,.05,GELAP)}
 for(const s of[-1,1])pagarTeras(B,s);return B}
/* sudut dek teras tidak bisa dilewati */
const pagarTeras=(B,s)=>B.halang(Math.min(s*9,s*17.3),Math.max(s*9,s*17.3),-12.2,-11.8);
function apar(B,x,z){const A=new Alat(B,x,z);A.b(0,.035,0,.36,.07,.32,GELAP,{r:.02});A.l(0,.07,0,[[.09,0],[.1,.02],[.1,.44],[.075,.52],[.035,.555],[.035,.6],[0,.6]],MERAH,{seg:14,k:'kilau'});A.e(0,.7,.03,.045,.03,.17,HITAM,{r:.01});A.e(0,.74,.05,.04,.02,.2,0x2b3133,{r:.008,rx:-.15});A.s(.05,.68,0,.022,.02,0xf4f4ef,{rz:PI/2,seg:8});A.p([[0,.68,-.02],[.11,.66,.02],[.135,.45,.05],[.13,.24,.06]],.012,HITAM,{n:9});A.s(.13,.2,.06,.02,.1,HITAM,{seg:8});A.e(0,.36,.098,.12,.2,.008,0xf4f4ef,{r:.003});A.e(0,.42,.103,.12,.04,.004,MERAH,{r:.001});B.halang(x-.2,x+.2,z-.2,z+.2)}

/* ---- sayap barat: helipad, pos komando bencana, sudut relaksasi ---- */
const HX=-28,HZ=-17.2;
function helipad(B){
 /* permukaan, tepi putih, lingkar pendaratan kuning, dan palang putih dengan huruf H merah */
 cincin(B,HX,HZ,0,8.95,0x5b6467,.02);cincin(B,HX,HZ,8.95,9.4,0xf2f4ef,.021);cincin(B,HX,HZ,9.4,9.6,0x5b6467,.02);cincin(B,HX,HZ,6.5,7.05,0xe2b62a,.026);
 const g=(a,b,d,e,w,y)=>petak(B,HX+a,HX+b,HZ+d,HZ+e,w,y);for(const[a,b,d,e]of[[-1.75,1.75,-5.2,5.2],[-5.2,-1.75,-1.75,1.75],[1.75,5.2,-1.75,1.75]])g(a,b,d,e,0xf2f4ef,.026);for(const s of[-1,1])g(s*.95-.28,s*.95+.28,-1.5,1.5,MERAH,.034);g(-.67,.67,-.28,.28,MERAH,.034);
 for(let i=0;i<20;i++){const a=(i+.5)/20*2*PI,x=HX+Math.cos(a)*9.95,z=HZ+Math.sin(a)*9.95;B.silinder(x,c,z,.13,.05,GELAP,{seg:8});B.silinder(x,c+.05,z,.085,.07,0x46e082,{terang:1.1,seg:8,r2:.06})}
 heli(B,HX,HZ,-2.2);
 /* kantong angin */B.silinder(-37.9,c,-27.8,.05,4.4,0xe8ebea,{seg:8});for(let i=0;i<5;i++)B.silinder(-37.45+i*.4,c+3.95-i*.05,-27.8,.27-i*.03,.41,i%2?0xf4f4ef:0xe0633a,{rz:-PI/2-.12,r2:.24-i*.03,seg:12});B.halang(-38.1,-37.7,-28,-27.6);
 ranjang(B,-19.2,-20.6,'z',MERAH);{/* troli serah terima: monitor, oksigen, dan tas darurat */const A=new Alat(B,-18.4,-15.6,-PI/2);A.b(0,.82,0,.95,.05,.5,ABU,{r:.02});A.b(0,.3,0,.95,.04,.5,ABU,{r:.02});for(const a of[-.44,.44])for(const s of[-.21,.21]){A.s(a,.46,s,.014,.76,N.logam,Object.assign({seg:6},KROM));A.roda(a,s,.05)}A.b(-.2,.98,0,.34,.27,.2,0xdfe5e5,{r:.03});A.e(-.2,.99,.102,.27,.18,.008,0x16352f,{r:.002});for(let i=0;i<3;i++)A.k(-.22,.94+i*.05,.108,.2,.008,.003,[0x6fe08a,0x5fc8e8,0xf0d25a][i],{terang:1.1});A.b(.24,.94,0,.36,.2,.3,0xe0633a,{r:.05});A.s(-.05,.42,0,.075,.6,0xf0f2ee,{rz:PI/2,seg:12});B.halang(-18.7,-18.1,-16.15,-15.05)}
 tegak(B,pelat(0),-19.2,-10.6,2.5,.875,-.35)}
/* helikopter medis ringan, hidung ke +x lokal. Palangnya putih di atas merah, bukan lambang palang merah */
function heli(B,x,z,ry){const H=new Alat(B,x,z,ry,c+.03),G=0x18262c,R=MERAH;
 const kulit=(S,col,p=.8)=>{const g=new THREE.BufferGeometry(),n=18,P=[],I=[],q=e=>Math.sign(e)*Math.pow(Math.abs(e),p);S.forEach(([x,y,a,b])=>{for(let j=0;j<=n;j++){const t=j/n*2*PI;P.push(x,y+q(Math.sin(t))*a,q(Math.cos(t))*b)}});for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;I.push(a,a+1,b,b,a+1,b+1)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return H.m(g,0,0,0,1,1,1,col,KILAU)};
 kulit([[2.76,1.12,.02,.02],[2.66,1.12,.3,.34],[2.3,1.18,.56,.6],[1.7,1.3,.8,.8],[.9,1.42,.94,.88],[-.6,1.42,.96,.88],[-1.5,1.5,.82,.76],[-2.2,1.68,.52,.42],[-3.0,1.82,.3,.22],[-5.4,2.0,.19,.13],[-5.6,2.0,.02,.02]],0xf4f5f2);
 kulit([[2.63,1.34,.02,.02],[2.45,1.4,.22,.44],[1.9,1.61,.42,.74],[1.35,1.77,.51,.82],[1.0,1.84,.5,.84],[.97,1.84,.02,.02]],G);kulit([[1.0,2.36,.02,.02],[.75,2.4,.2,.42],[-.3,2.46,.32,.52],[-1.5,2.33,.26,.4],[-2.1,2.12,.02,.02]],R);
 H.e(1.75,1.72,0,1.5,.05,.05,0xf4f5f2,{rz:-.5,r:.01,k:'kilau'});for(const s of[-1,1]){H.e(.35,1.72,s*.885,.95,.55,.03,G,{k:'kilau',r:.012});H.e(-.72,1.72,s*.872,.7,.5,.04,G,{k:'kilau',r:.012});H.k(-.2,1.1,s*.89,2.7,.24,.03,R,KILAU);H.k(-.2,.93,s*.875,2.7,.05,.03,0x006b68,KILAU);H.k(-1.42,1.55,s*.8,.34,.34,.02,R);H.k(-1.42,1.55,s*.812,.24,.08,.02,PUTIH);H.k(-1.42,1.55,s*.812,.08,.24,.021,PUTIH);H.k(-.17,1.42,s*.89,.012,.95,.012,0x8b9599);H.k(-.3,1.3,s*.905,.16,.03,.02,GELAP);
  H.p([[1.95,.24,s*1.02],[1.7,.06,s*1.02],[-1.5,.05,s*1.02],[-1.6,.05,s*1.02]],.05,GELAP,{seg:8,n:8});for(const a of[.95,-1])H.p([[a,.72,s*.5],[a,.42,s*.95],[a,.06,s*1.02]],.04,GELAP,{n:6});H.k(-4.9,2.0,s*.55,.5,.05,1.0,0xf4f5f2,KILAU);H.k(-4.9,2.0,s*1.06,.62,.34,.03,R,KILAU)}
 H.l(2.55,.86,0,[[0,-.1],[.09,-.05],[.09,.05],[0,.05]],0xe8f1f4,{seg:10});H.s(-.1,2.9,0,.085,.44,GELAP);H.l(-.1,3.08,0,[[0,-.06],[.28,-.04],[.3,.04],[.12,.1],[0,.1]],GELAP);
 for(let i=0;i<4;i++){const a=i*PI/2+.5,C=Math.cos(a),S=Math.sin(a);H.e(-.1+C*.5,3.12,-S*.5,.7,.06,.14,GELAP,{ry:a,r:.02});H.e(-.1+C*2.75,3.12,-S*2.75,4,.03,.3,0x2b3133,{ry:a,r:.01});H.e(-.1+C*4.86,3.12,-S*4.86,.3,.032,.302,0xe8b923,{ry:a,r:.01})}
 H.e(-5.5,2.62,0,.7,1.45,.1,R,{rz:.35,r:.04,k:'kilau'});H.l(-5.75,2.75,.09,[[0,0],[.05,0],[.05,.05],[0,.06]],GELAP,{rx:PI/2,seg:8});for(let i=0;i<3;i++)H.k(-5.75+Math.cos(i*2.094+.4)*.26,2.75+Math.sin(i*2.094+.4)*.26,.13,.5,.09,.015,0x2b3133,{rz:i*2.094+.4});
 const a=2.6;B.halang(x-a*.95,x+a*.95,z-a*1.05,z+a*1.05);/* ekor menjulur ke barat laut */for(const t of[3.0,3.8,4.6,5.4]){const p=new THREE.Vector3(-t,0,0).applyMatrix4(H.M);B.halang(p.x-.5,p.x+.5,p.z-.5,p.z+.5)}}

/* tenda triase: warna kategori di pelisir atap dan lantai */
const TENDA=[[-35.2,MERAH,0],[-30.2,KUNING,1],[-25.2,HIJAU,2]],TZ=6.6;
function bencana(B){for(const[x,w,i]of TENDA){const a=2.05,z=TZ,h=c+2.35,p=c+3.4,K=0xf3f2ec;petak(B,x-2.05,x+2.05,z-2.05,z+2.05,w,.012,.95);for(const s of[-1,1])for(const q of[-1,1]){B.silinder(x+s*a,c,z+q*a,.04,2.35,0xdfe3e2,{seg:8});B.silinder(x+s*a,c,z+q*a,.12,.03,GELAP,{seg:8});B.halang(x+s*a-.05,x+s*a+.05,z+q*a-.05,z+q*a+.05)}
  const e=2.2,Q=[[x-e,z+e],[x+e,z+e],[x+e,z-e],[x-e,z-e]],m=(P,o)=>{B.poli(P,K,o);B.poli(P.slice().reverse(),0xd9d8d0,o)};/* atap kain sedikit melandai di tengah */Q.forEach((q,j)=>{const r=Q[(j+1)%4],t=(u,k)=>[u[0]+(x-u[0])*k,h+(p-h)*(k<1?k*.78:1),u[1]+(z-u[1])*k];m([t(q,0),t(r,0),t(r,.5),t(q,.5)]);m([t(q,.5),t(r,.5),[x,p,z]]);const v=[[q[0],h-.3,q[1]],[r[0],h-.3,r[1]],[r[0],h,r[1]],[q[0],h,q[1]]];B.poli(v,w);B.poli(v.slice().reverse(),w)});
  papan(B,[i*256,480,255,59],'s',x,h-.15,z-e-.012,1.25,.289,'tanda16');/* dinding belakang */B.poli([[x-a,c+.02,z+a],[x+a,c+.02,z+a],[x+a,h-.3,z+a],[x-a,h-.3,z+a]],K);B.poli([[x+a,c+.02,z+a],[x-a,c+.02,z+a],[x-a,h-.3,z+a],[x+a,h-.3,z+a]],0xe4e3da);B.halang(x-a,x+a,z+a-.05,z+a+.05);
  for(const s of[-1,1])if(i<2)velbed(B,x+s*1.0,z+.75,s);if(i===2){for(const s of[-1,0,1])kursiLipat(B,x+s*1.1,z+1.2);kotakP3K(B,x-1.2,z-.2)}else kotakP3K(B,x,z+1.5)}
 /* meja komando: peta, radio, laptop */const x=-20.6,z=8.6,A=new Alat(B,x,z,PI);A.b(0,.74,0,2.6,.05,.9,W.kayuM,{r:.015});for(const s of[-1.15,1.15])for(const q of[-.36,.36])A.s(s,.36,q,.022,.72,N.logam,Object.assign({seg:6},KROM));A.e(-.35,.77,.05,1.1,.006,.7,0xf0ead8,{r:.002});[[-.6,.1,MERAH],[-.35,-.1,KUNING],[-.1,.15,HIJAU]].forEach(([a,b,w])=>A.e(a,.776,b,.2,.006,.15,w,{r:.002}));A.p([[-.8,.777,-.2],[-.5,.777,.02],[-.2,.777,-.05],[.12,.777,.25]],.008,0x3f7fc0,{n:8});
 A.b(.62,.78,.05,.36,.02,.26,GELAP,{r:.008});A.b(.62,.9,-.09,.36,.24,.015,GELAP,{r:.006,rx:-.2});A.e(.62,.9,-.08,.32,.2,.006,0x9fd6e0,{rx:-.2,terang:.8,k:'padat',r:.002});A.b(1.05,.83,.1,.08,.14,.05,HITAM,{r:.012});A.s(1.075,.96,.1,.006,.16,HITAM,{seg:5});A.b(-1.05,.82,-.1,.24,.12,.2,0xe0633a,{r:.03});B.halang(x-1.35,x+1.35,z-.5,z+.5);kursiKerja(B,x+.5,z+1.1,'s');kursiKerja(B,x-.6,z+1.1,'s');
 tegak(B,pelat(1),-20.2,5.0,2.5,.875,PI*.86);
 modulTriase(B)}
const MODUL=[-19.0,-1.6];/* kartu modul triase di jalur masuk */
function modulTriase(B){const A=new Alat(B,...MODUL,PI/2);for(const s of[-.55,.55])A.k(s,1.05,-.05,.07,2.1,.06,GELAP);A.k(0,1.55,-.012,1.48,1.48,.05,W.kayuM);muka(A,[0,544,255,255],0,1.55,.02,1.4,1.4);B.halang(MODUL[0]-.1,MODUL[0]+.1,MODUL[1]-.75,MODUL[1]+.75)}
function velbed(B,x,z){const A=new Alat(B,x,z,0);for(const q of[-.7,0,.7])for(const s of[-1,1])A.p([[s*.3,.02,q],[-s*.28,.38,q]],.014,N.logam,Object.assign({n:3,seg:5},KROM));for(const s of[-1,1])A.s(s*.32,.4,0,.016,1.9,N.logam,Object.assign({rx:PI/2,seg:6},KROM));A.b(0,.41,0,.64,.03,1.86,0x52705a,{r:.012});A.b(0,.46,.72,.42,.08,.28,0xf4f4ef,{r:.035});A.b(0,.44,-.35,.6,.04,.9,0xc9b98a,{r:.018});B.halang(x-.35,x+.35,z-.95,z+.95)}
function kursiLipat(B,x,z){const A=new Alat(B,x,z,PI);for(const s of[-1,1])A.p([[s*.22,.02,.2],[s*.22,.44,-.12],[s*.22,.85,-.22]],.012,N.logam,Object.assign({n:6},KROM)),A.p([[s*.22,.02,-.2],[s*.22,.43,.16]],.012,N.logam,Object.assign({n:3},KROM));A.b(0,.45,0,.42,.03,.38,0x3f7f58,{r:.012});A.b(0,.74,-.2,.42,.2,.025,0x3f7f58,{r:.01,rx:-.2});B.halang(x-.25,x+.25,z-.25,z+.25)}
function kotakP3K(B,x,z){const A=new Alat(B,x,z);A.b(0,.22,0,.56,.4,.36,HIJAU,{r:.03});A.b(0,.44,0,.58,.05,.38,0x2f6f3a,{r:.02});A.k(0,.24,-.185,.18,.05,.01,PUTIH);A.k(0,.24,-.185,.05,.18,.011,PUTIH);B.halang(x-.3,x+.3,z-.2,z+.2)}

/* sudut relaksasi: dek kayu, pergola, kursi rebah, matras, kolam kecil, dan bola napas */
const RX=[-38.4,-22.2],RZ=[13.4,24.2],NAPAS=[-25.4,1.55,22.6];
function relaksasi(B){dekKayu(B,RX[0],RX[1],RZ[0],RZ[1],.12);const y=c+.12,P=[-37.6,-29.6,14.6,22.4];
 for(const x of[P[0],P[1]])for(const z of[P[2],18.5,P[3]]){B.kotak(x-.09,x+.09,y,y+2.75,z-.09,z+.09,W.kayu,{gain:1.2});B.halang(x-.1,x+.1,z-.1,z+.1)}for(const x of[P[0],P[1]])B.kotak(x-.07,x+.07,y+2.7,y+2.92,P[2]-.5,P[3]+.5,W.kayu,{gain:1.2});for(let z=P[2]-.3;z<P[3]+.4;z+=.56)B.kotak(P[0]-.5,P[1]+.5,y+2.92,y+3.06,z-.035,z+.035,W.kayuM,{gain:1.1});
 for(let i=0;i<4;i++){const x=P[i%2],z=[P[2],P[3]][i>>1];for(let j=0;j<3;j++)rumpun(B,x+(j-1)*.5,y+2.35,z+.1*j,1.4,.9,D.gantung,j)}
 for(const z of[15.6,17.4,19.4,21.2]){const A=new Alat(B,-33.0,z,PI,y),k=0xf0e9da;for(const s of[-.3,.3]){A.b(.35,.28,s,1.5,.05,.05,W.kayuM,{r:.012});for(const q of[-.3,.95])A.b(q,.14,s,.05,.28,.05,W.kayuM,{r:.012});A.b(-.66,.52,s,.78,.045,.045,W.kayuM,{r:.012,rz:-.7})}A.b(.35,.35,0,1.45,.1,.6,k,{r:.04});A.b(-.65,.58,0,.8,.1,.6,k,{r:.04,rz:-.7});A.b(-.76,.75,0,.28,.09,.42,W.tealM,{r:.04,rz:-.7});B.halang(-34.2,-32.0,z-.36,z+.36)}
 [[-26.9,15.6,0x7d9ab8],[-24.6,15.6,0x8f78b0],[-26.9,18.2,0x5fa08c],[-24.6,18.2,0xcf8f70]].forEach(([x,z,w])=>{const A=new Alat(B,x,z,0,y);A.b(0,.012,0,.66,.024,1.8,w,{r:.01});A.l(0,.02,.5,[[0,0],[.19,.01],[.24,.07],[.19,.14],[0,.16]],0xf0e9da,{seg:16})});
 {const A=new Alat(B,-30.4,23.2,0,y);A.l(0,0,0,[[0,0],[.46,0],[.7,.26],[.9,.5],[.84,.5],[.68,.38],[0,.38]],0x958d81,{seg:28});A.l(0,.45,0,[[.86,0],[.4,.004],[0,0]],0x2f7f82,{seg:28,k:'air'});B.halang(-31.3,-29.5,22.3,24.1)}
 {/* alas bola napas dan poster panduannya */const A=new Alat(B,NAPAS[0],NAPAS[2],0,y);A.l(0,0,0,[[0,0],[.42,0],[.42,.08],[.12,.14],[.07,.3],[.07,.62],[.16,.7],[0,.7]],0x7a5a42,{seg:18});B.halang(NAPAS[0]-.45,NAPAS[0]+.45,NAPAS[2]-.45,NAPAS[2]+.45);const Q=new Alat(B,-23.4,23.0,PI*.9,y);for(const s of[-.3,.3])Q.k(s,1,-.05,.05,2,.05,GELAP);Q.k(0,1.25,-.012,.66,1.78,.04,W.kayuM);muka(Q,[834,480,190,543],0,1.25,.015,.6,1.715);B.halang(-23.8,-23.0,22.9,23.1)}
 bak(B,-38.6,-22.2,24.35,25.2,{h:.45});bak(B,-22.1,-21.3,14.6,24.2,{h:.45,jenis:['rumput','bunga','pakis']});tegak(B,pelat(3),-20.0,12.2,2.4,.84,PI*.8)}

function barat(){const B=new VH.Zona('l6barat',BAHAN);petak(B,-38.8,-17.2,-28.8,25.4,BATU);helipad(B);bencana(B);relaksasi(B);
 bak(B,-38.4,-31,-4.4,-3.5);bak(B,-29.2,-22.4,-4.4,-3.5);bak(B,-38.5,-37.7,-3.3,11);bak(B,-37.6,-22.4,11.2,12.1);
 petak(B,-19.4,-17.2,2.5,2.72,MERAH,.012);petak(B,-19.4,-19.18,-8.4,2.5,MERAH,.012);petak(B,-19.4,-17.2,2.86,3.08,0x2f8f7f,.012);petak(B,-19.4,-19.18,3.08,12.6,0x2f8f7f,.012);
 pagar(B,'z',-28.8,25.4,-38.85);pagar(B,'x',-38.8,-17.2,-28.85);pagar(B,'x',-38.8,-17.2,25.45);pagar(B,'z',-28.8,-12,-17.15);pagar(B,'z',4,25.4,-17.15);return B}
VH.MODUL_ZONA.l6pusat=pusat;VH.MODUL_ZONA.l6barat=barat;

/* bola napas: mengembang 4 detik, diam 2 detik, mengempis 6 detik. Hanya digerakkan di dekat sudut relaksasi */
let bola=null,t=0;
function gerak(dt,L){if(!bola||bola.parent!==L.grup){bola=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:VH.lin(0x8fd3da),transparent:true,opacity:.88}));bola.position.set(...NAPAS);L.grup.add(bola)}t=(t+dt)%12;const u=t<4?t/4:t<6?1:1-(t-6)/6,e=u*u*(3-2*u);bola.scale.setScalar(.17+.2*e)}

const Q={heli:[-39,-17,-29,-2.5],pos:[-39,-17,-5,11.8],santai:[-39,-17,10.5,26],api:[-17.6,-8.8,-12,4],tengah:[-17.6,17.6,-12,4.2]},ket=(t,p,u,q)=>({t,p,u,q});
VH.selesaiLantai(6,{
 tinggi:(x,z)=>{const T=Math.abs(x)<9.35;if(Math.abs(x)<=17.7&&z>-11.7&&z<3.65&&!(T&&z<-3.9))return c;if(!(x<-17.55&&x>-38.45&&z>-28.4&&z<25))return 0;return x>RX[0]&&x<RX[1]&&z>RZ[0]&&z<RZ[1]?c+.12:c},
 papan:[{f:'triase.html',t:'Triase START kecelakaan beruntun',p:[MODUL[0]+.02,1.7,MODUL[1]],u:[.3,1.5,1.5]}],
 ket:[ket('Helikopter: dekati hanya setelah awak memberi tanda, dari arah depan atau samping yang terlihat pilot. Jangan pernah lewat belakang karena ada baling-baling ekor.',[HX,1.6,HZ],[4.6,2.6,4.6],Q.heli),
  ket('Brankar: pasien dipindahkan ke sini, lalu dibawa dengan lift ke IGD atau kamar operasi.',[-19.2,.8,-19.5],[1,1,2.2],Q.heli),ket('Serah terima pasien: sampaikan situasi, latar belakang, hasil penilaian, dan rekomendasi secara singkat dan berurutan.',[-18.4,.9,-15.6],[.7,1,1.1],Q.heli),
  ket('Kantong angin: menunjukkan arah angin dan perkiraan kecepatannya kepada pilot.',[-37,4,-27.8],[2.6,.8,.8],Q.heli),ket('Huruf H merah di atas palang putih adalah tanda helipad rumah sakit.',[HX,.2,HZ+4.2],[3.4,.2,1.8],Q.heli),
  ket('Merah: prioritas pertama. Pada START, korban masuk merah bila napasnya lebih dari 30 kali per menit, pengisian kapiler lebih dari 2 detik, atau tidak bisa mengikuti perintah sederhana.',[TENDA[0][0],1.2,TZ],[4,2.2,4],Q.pos),
  ket('Kuning: tidak bisa berjalan, tetapi napas, sirkulasi, dan kesadarannya masih memenuhi batas START. Penanganannya bisa ditunda sebentar dan harus dinilai ulang.',[TENDA[1][0],1.2,TZ],[4,2.2,4],Q.pos),
  ket('Hijau: korban yang masih bisa berjalan. Kumpulkan di satu tempat dan nilai ulang secara berkala. Korban berlabel hitam ditempatkan di area terpisah.',[TENDA[2][0],1.2,TZ],[4,2.2,4],Q.pos),
  ket('Meja komando: satu orang memimpin, mencatat jumlah korban tiap kategori, dan mengatur rujukan lewat radio.',[-20.6,.9,8.6],[2.7,.7,1],Q.pos),
  ...[0,1,2,3].map(i=>ket('APAR: tarik pin, arahkan nozel ke pangkal api, tekan tuas, lalu sapukan dari sisi ke sisi. Berdirilah membelakangi jalan keluar.',[-15.3+i*.8,.5,-10.6],[.5,.9,.5],Q.api)),
  ket('Api latihan: padamkan hanya api kecil. Bila api membesar atau asap menebal, tinggalkan ruangan dan tutup pintunya.',[-13.2,.8,-6.4],[1.6,1.6,1.6],Q.api),ket('Tangga darurat: saat kebakaran, turunlah lewat tangga dan jangan memakai lift.',[-9.1,1.3,-9],[.4,2.6,1.3],Q.api),
  ket('Titik kumpul ada di halaman depan, bukan di atap. Setelah turun, tetaplah di sana sampai semua orang selesai didata.',[-11.85,1.8,-11.4],[1.7,1.7,.3],Q.api),
  ket('Bola napas: tarik napas saat bola membesar, tahan saat bola diam, dan embuskan perlahan saat bola mengecil. Berhentilah bila terasa pusing.',NAPAS,[.9,.9,.9],Q.santai),
  ket('Kursi rebah: jeda singkat membantu tenaga kesehatan memulihkan diri setelah tugas yang berat.',[-33.1,.7,18.4],[2.2,.8,6.2],Q.santai),ket('Matras: duduklah dengan punggung tegak dan bahu rileks, lalu perhatikan napas tanpa mengubahnya selama satu menit.',[-25.75,.4,16.9],[3,.4,4.4],Q.santai)]});
VH.LANTAI_GEDUNG[6].gerak=gerak;
})();
