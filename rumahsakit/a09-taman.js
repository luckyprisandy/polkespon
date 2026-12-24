/* AVATAR Virtual Hospital · A09 — taman depan dan kendaraan: kolam berair terjun, batu, pohon peneduh, lampu taman, bangku, tanaman berlapis, mobil, dan ambulans.
   Zona 'taman' hanya digambar saat pengunjung berada di luar gedung lantai 1, supaya ruang dalam tetap ringan. */
(function(){
const VH=window.VH,{W,D,BAHAN,rumpun}=VH.ALAT,PI=Math.PI;
/* potongan atlas tanaman.webp (piksel) */
const P=VH.TANAMAN={hutan:[0,8,1024,288],keladi:[2,426,440,222],pakis:[510,410,512,240],puring:[14,704,310,308],bunga:[334,806,348,214],rumput:[690,736,332,284]};
const acakDari=n=>()=>(n=n*16807%2147483647)/2147483647;
/* kartu tanaman bersilang dari atlas tanaman; n = jumlah kartu */
const semak=(B,x,y,z,w,h,j,a=0,n=2)=>{for(let i=0;i<n;i++){const t=a+i*PI/n,c=Math.cos(t)*w/2,s=Math.sin(t)*w/2;B.atlas('tanaman',[[x-c,y,z-s],[x+c,y,z+s],[x+c,y+h,z+s],[x-c,y+h,z-s]],P[j],{g:[.62,.62,1.12,1.12]})}};
/* bongkah batu alam: bola tak beraturan bermuka datar, bagian bawah lebih gelap */
function batu(B,x,y,z,r,o={}){const g=VH.geo('ikosa',()=>new THREE.IcosahedronGeometry(1,1)),p=g.attributes.position,k=o.benih||Math.round(x*13+z*7),w=o.warna||0x9d968a,t=o.putar||k,C=Math.cos(t),S=Math.sin(t),u=(a,b,c)=>1+.17*Math.sin(a*3.1+k)*Math.cos(c*2.7+k*1.7)+.12*Math.sin(b*4.3+k*.6+a*2);
 const T=i=>{const a=p.getX(i),b=p.getY(i),c=p.getZ(i),q=u(a,b,c)*r,X=a*q*(o.sx||1.25),Z=c*q*(o.sz||.95);return[x+X*C-Z*S,y+Math.max(-.12*r,b*q*(o.sy||.68)),z+X*S+Z*C]};
 for(let i=0;i<p.count;i+=3){const A=[T(i),T(i+1),T(i+2)];if(A.every(v=>v[1]<y-.1*r))continue;const G=A.map(v=>.74+.34*Math.min(1,(v[1]-y)/(r*.6)+.15));B.poli(A,w,{gain:.93+.16*((i*7+k)%5)/4,g:G,k:'padat'})}}

/* ---- kendaraan ---- */
/* kulit melintang: tiap potongan = titik-titik sebuah penampang; normalnya dihaluskan */
function kulit(S){const g=new THREE.BufferGeometry(),n=S[0].length,I=[];g.setAttribute('position',new THREE.Float32BufferAttribute(S.flat(2),3));for(let i=0;i<S.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;I.push(a,a+1,b,b,a+1,b+1)}g.setIndex(I);g.computeVertexNormals();return g}
/* penampang badan: lebar w, dasar b, bahu t; membulat di rusuk. urut dari kanan bawah lewat atas ke kiri bawah */
const badan=(x,w,b,t)=>[[-w*.9,b],[-w*.99,b+.1],[-w,(b+t)/2],[-w*.965,t-.1],[-w*.87,t-.015],[-w*.45,t+.02],[0,t+.03],[w*.45,t+.02],[w*.87,t-.015],[w*.965,t-.1],[w,(b+t)/2],[w*.99,b+.1],[w*.9,b]].map(([z,y])=>[x,y,z]);
function kendaraan(B,x,z,ry){const M=new THREE.Matrix4().makeRotationY(ry).setPosition(x,0,z),mx=(a,b,c,w,h,d,o={})=>M.clone().multiply(B.mx(a,b,c,w,h,d,o)),box=VH.geo('kubus',()=>new THREE.BoxGeometry(1,1,1));
 const A={kulit:(S,w,o)=>B.mesh(kulit(S),M,w,o),k:(a,b,c,w,h,d,col,o={})=>B.mesh(box,mx(a,b,c,w,h,d,o),col,o),e:(a,b,c,w,h,d,col,o={})=>B.mesh(B.geoEmpuk(w,h,d,o.r||.03),mx(a,b,c,1,1,1,o),col,o),
  s:(a,b,c,r,t,col,o={})=>{const n=o.seg||16;return B.mesh(VH.geo('c'+n+'1.00',()=>new THREE.CylinderGeometry(1,1,1,n)),mx(a,b,c,r,t,r,o),col,o)},
  bidang:(Q,col,o)=>B.poli(Q.map(q=>new THREE.Vector3(...q).applyMatrix4(M).toArray()),col,o),
  /* roda: lengkung spatbor gelap, ban, pelek berjari lima */
  roda:(a,s,r,w)=>{A.s(a,r+.02,s*(w-.012),r+.075,.03,0x121517,{rx:PI/2,seg:20,k:'padat'});A.s(a,r,s*(w-.07),r,.2,0x1d2022,{rx:PI/2,seg:20,k:'padat'});A.s(a,r,s*(w+.033),r*.66,.012,0x9aa2a6,{rx:PI/2,seg:16,k:'kilau'});for(let i=0;i<5;i++)A.k(a+Math.sin(i*PI*.4)*r*.34,r+Math.cos(i*PI*.4)*r*.34,s*(w+.043),.05,r*.6,.014,0xdfe4e6,{rz:-i*PI*.4,k:'kilau'});A.s(a,r,s*(w+.045),r*.16,.02,0x6c7478,{rx:PI/2,seg:8,k:'kilau'})}};return A}
/* mobil keluarga (SUV), hidung ke +x lokal */
function mobil(B,x,z,ry,cat=0x4a5054){const A=kendaraan(B,x,z,ry),C={k:'kilau'},H=.93,G=0x141a1d;
 A.kulit([[-2.3,.66,.46,.78],[-2.27,.8,.4,.9],[-2.1,.88,.36,.98],[-1.4,H,.33,1.0],[-.4,H,.33,.99],[.7,H,.33,.98],[1.15,.925,.33,.95],[1.75,.9,.35,.88],[2.12,.84,.38,.8],[2.27,.74,.42,.7],[2.31,.6,.46,.62]].map(q=>badan(...q)),cat,C);
 for(const[a,w,b,t]of[[-2.3,.66,.46,.78],[2.31,.6,.46,.62]]){const Q=badan(a,w,b,t);A.bidang(a>0?Q:Q.slice().reverse(),cat,C)}
 /* kaca dan atap */const K=(a,w,t,v)=>[[-w,.94],[-w*.985,1.1],[-v,t-.06],[-v*.9,t],[0,t+.02],[v*.9,t],[v,t-.06],[w*.985,1.1],[w,.94]].map(([c,y])=>[a,y,c]);
 A.kulit([K(-2.12,.76,1.0,.7),K(-1.85,.8,1.42,.68),K(-1.55,.82,1.585,.69),K(-.5,.83,1.645,.7),K(.15,.83,1.6,.69),K(.55,.81,1.42,.68),K(1.22,.78,.98,.7)],G,C);
 const L=(a,v,t)=>[[-v-.012,t-.075],[-v*.92,t+.012],[-v*.5,t+.03],[0,t+.036],[v*.5,t+.03],[v*.92,t+.012],[v+.012,t-.075]].map(([c,y])=>[a,y,c]);A.kulit([L(-1.92,.67,1.4),L(-1.55,.69,1.585),L(-1.0,.7,1.63),L(-.5,.7,1.645),L(.15,.69,1.6),L(.3,.685,1.54)],cat,C);
 for(const s of[-1,1]){for(const[a,b,r]of[[-.42,.07,.05],[-1.42,.1,-.18]])A.k(a,1.28,s*.775,b,.62,.02,cat,{rz:r,rx:s*-.2,k:'kilau'});A.k(-.4,.955,s*.905,2.9,.02,.02,0xb9c1c4,C);A.k(0,.4,s*.925,2.5,.12,.03,0x24292b);for(const a of[-.75,.35])A.k(a,.84,s*.945,.2,.028,.02,0xb9c1c4,C);for(const a of[-1.2,-.12,.85])A.k(a,.68,s*.931,.012,.5,.008,0x23282a);A.e(.98,1.06,s*1.0,.14,.12,.2,cat,{r:.04,k:'kilau'});for(const a of[-1.42,1.42])A.roda(a,s,.36,.9);
  A.e(2.13,.72,s*.62,.22,.085,.3,0xf4f8fa,{r:.03,k:'kilau',gain:1.3});A.e(-2.2,.84,s*.66,.18,.1,.28,0xb3242a,{r:.03,k:'kilau',gain:1.2})}
 A.k(2.3,.52,0,.04,.2,1.0,G);for(let i=0;i<3;i++)A.k(2.325,.46+i*.06,0,.01,.012,.96,0xb9c1c4,C);A.k(-2.31,.62,0,.02,.12,.42,0xf0f0ea);A.k(2.335,.4,0,.02,.11,.4,0x1a1d1f);A.k(-2.3,.42,0,.06,.12,1.2,0x24292b);A.e(-1.98,1.46,0,.22,.035,1.2,cat,{r:.015,k:'kilau'});for(const s of[-1,1])A.k(-.7,1.68,s*.56,1.7,.03,.035,0x9aa2a6,C);
 const c=Math.abs(Math.cos(ry))>.5;B.halang(x-(c?2.4:1.05),x+(c?2.4:1.05),z-(c?1.05:2.4),z+(c?1.05:2.4))}
/* ambulans van beratap tinggi, hidung ke +x lokal */
function ambulans(B,x,z,ry){const A=kendaraan(B,x,z,ry),C={k:'kilau'},PUTIH=0xf4f5f2,MERAH=0xc3282d,G=0x161d21;
 const V=(a,w,b,t,v=.94)=>[[-w*.94,b],[-w,b+.12],[-w,1.25],[-w*.985,Math.max(1.3,t-.45)],[-w*v,t-.12],[-w*(v-.1),t-.02],[0,t+.03],[w*(v-.1),t-.02],[w*v,t-.12],[w*.985,Math.max(1.3,t-.45)],[w,1.25],[w,b+.12],[w*.94,b]].map(([c,y])=>[a,y,c]);
 A.kulit([V(-2.8,.97,.42,2.36),V(-2.7,1.0,.38,2.5),V(-1.4,1.02,.36,2.56),V(.5,1.02,.36,2.54),V(1.0,1.02,.36,2.44),V(1.4,1.01,.36,2.16)],PUTIH,C);A.bidang(V(-2.8,.97,.42,2.36).slice().reverse(),PUTIH,C);
 /* kap dan bemper depan */A.kulit([[1.36,1.01,.36,1.3],[1.9,1.0,.36,1.24],[2.45,.96,.38,1.06],[2.72,.88,.4,.9],[2.8,.74,.46,.78]].map(q=>badan(...q)),PUTIH,C);A.bidang(badan(2.8,.74,.46,.78),PUTIH,C);
 /* kaca depan dan samping */A.bidang([[2.12,1.2,.86],[2.12,1.2,-.86],[1.38,2.14,-.8],[1.38,2.14,.8]],G,C);for(const s of[-1,1]){const q=[[1.36,1.28,s*1.0],[2.08,1.2,s*.93],[1.4,2.08,s*.86]];A.bidang(s>0?q:q.slice().reverse(),G,C);A.k(1.0,1.66,s*1.012,.72,.52,.02,G,C);A.k(-1.0,1.72,s*1.022,1.5,.44,.02,0x9fb7bd,C);A.k(-.68,1.08,s*1.028,4.1,.2,.012,MERAH,C);A.k(-.68,.93,s*1.028,4.1,.05,.012,0x1f6f8a,C);
  A.k(-2.15,1.62,s*1.024,.4,.13,.014,MERAH);A.k(-2.15,1.62,s*1.024,.13,.4,.0145,MERAH);for(const a of[-1.85,.12,.6,1.42])A.k(a,1.2,s*1.026,.012,1.5,.006,0x9aa2a6);A.k(.42,1.24,s*1.035,.2,.035,.02,0x6c7478);A.e(1.72,1.42,s*1.13,.12,.3,.2,G,{r:.04});A.e(2.62,.82,s*.72,.26,.17,.26,0xf4f8fa,{r:.05,k:'kilau',gain:1.3});for(const y of[.78,1.02])A.k(-2.815,y,s*.84,.03,.2,.14,y<1?0xd98a2b:0xb3242a,C);for(const a of[-1.72,1.95])A.roda(a,s,.36,1.0);A.k(.1,.4,s*1.02,2.5,.1,.03,0x24292b);A.k(-2.815,1.72,s*.46,.02,.56,.7,G,C)}
 A.k(2.8,.62,0,.03,.12,1.1,0x24292b);A.k(2.81,.86,0,.03,.12,.9,G);A.k(-2.82,1.1,0,.02,1.9,.014,0x7d888c);A.k(-2.85,.42,0,.16,.1,1.7,0x24292b);A.k(2.83,.44,0,.02,.11,.42,0xf0f0ea);
 /* lampu isyarat */A.k(1.1,2.5,0,.34,.05,1.5,0x24292b);for(const s of[-1,1])A.e(1.1,2.585,s*.42,.28,.13,.62,s>0?0xe03038:0x2f7fe0,{r:.04,terang:1.15});A.e(-2.55,2.6,0,.2,.1,.5,0xe03038,{r:.03,terang:1.15});
 const c=Math.abs(Math.cos(ry))>.5;B.halang(x-(c?2.95:1.15),x+(c?2.95:1.15),z-(c?1.15:2.95),z+(c?1.15:2.95))}

/* ---- perabot taman ---- */
/* bangku: kaki beton dan bilah kayu */
function bangkuTaman(B,x,z,L=2.6){for(const s of[-1,1])B.empuk(x+s*(L/2-.22),.22,z,.34,.46,.62,0xb4aea2,{r:.03,k:'padat'});for(let i=0;i<5;i++)B.balok(x,.48,z-.23+i*.115,L,.05,.085,W.kayuM,{gain:1.25});B.halang(x-L/2,x+L/2,z-.35,z+.35)}
/* tiang lampu rendah berkisi */
function lampuTaman(B,x,z){B.kotak(x-.14,x+.14,0,.78,z-.14,z+.14,W.gelap);B.kotak(x-.11,x+.11,.78,1.02,z-.11,z+.11,W.hangat,{terang:1.15});for(const a of[-.12,.12])for(const b of[-.12,.12])B.kotak(x+a-.02,x+a+.02,.78,1.02,z+b-.02,z+b+.02,W.gelap);B.kotak(x-.16,x+.16,1.02,1.08,z-.16,z+.16,W.gelap)}
/* pohon peneduh besar: batang bercabang dan tajuk berlapis */
function peneduh(B,x,z,s,r){const ujung=[];const ranting=(p,q,a,b)=>{const g=new THREE.CylinderGeometry(b,a,1,7),d=new THREE.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]),L=d.length();B.mesh(g,new THREE.Matrix4().compose(new THREE.Vector3((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,L,1)),0x7a6650,{k:'padat'})};
 const A=[x,0,z],T=[x+.25*s,2.5*s,z-.1*s];ranting([x,-.1,z],[x+.06*s,.5*s,z],.36*s,.25*s);ranting([x+.05*s,.45*s,z],T,.25*s,.19*s);for(let i=0;i<5;i++){const t=i*1.257+.4,q=[T[0]+Math.cos(t)*1.35*s,T[1]+(1.1+.35*(i%2))*s,T[2]+Math.sin(t)*1.35*s];ranting(T,q,.13*s,.07*s);ujung.push(q)}ujung.push([T[0],T[1]+1.9*s,T[2]]);
 ujung.forEach((q,i)=>{for(let j=0;j<4;j++){const t=j*PI/4+i,w=(1.55+r()*.35)*s,h=1.25*s,c=Math.cos(t)*w,n=Math.sin(t)*w,m=(r()-.5)*.9*s,y=q[1]-.45*s;B.atlas('daun',[[q[0]-c+m,y,q[2]-n],[q[0]+c+m,y,q[2]+n],[q[0]+c,y+h*2,q[2]+n+m],[q[0]-c,y+h*2,q[2]-n+m]],D.tajuk,{g:[.66,.66,1.18,1.18]})}/* selembar mendatar supaya tajuk tidak tembus bila dilihat dari bawah */const w=1.6*s,y=q[1]+.35*s;B.atlas('daun',[[q[0]-w,y,q[2]+w],[q[0]+w,y,q[2]+w],[q[0]+w,y+.2*s,q[2]-w],[q[0]-w,y+.2*s,q[2]-w]],D.tajuk,{g:[.8,.8,.95,.95]})});B.halang(x-.45*s,x+.45*s,z-.45*s,z+.45*s)}

/* ---- kolam ---- */
const KX=21,KZ=72.9;/* pusat kolam */const tepi=t=>{const q=1+.09*Math.sin(t*3+.6)+.06*Math.cos(t*5);return[KX+Math.cos(t)*8.2*q,KZ+Math.sin(t)*2.75*q]};
function kolam(B,r){const N=40,Y=.13;/* permukaan air beriak: normalnya dibuat bergelombang supaya pantulan langit tampak bergerak saat pengunjung bergeser */
 {const g=new THREE.BufferGeometry(),p=[],n=[],I=[],R=7;for(let j=0;j<=R;j++)for(let i=0;i<=N;i++){const[a,b]=tepi(i/N*2*PI),q=j/R,x=KX+(a-KX)*q,z=KZ+(b-KZ)*q;p.push(x,Y,z);const v=new THREE.Vector3(.1*Math.sin(x*2.6+z*1.4)+.05*Math.sin(x*5.7-z*3),1,.12*Math.cos(z*3.1+x*.9)).normalize();n.push(v.x,v.y,v.z);if(j<R&&i<N){const k=j*(N+1)+i,m=k+N+1;I.push(k,k+1,m,m,k+1,m+1)}}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setIndex(I);B.mesh(g,new THREE.Matrix4(),0x1f4640,{k:'air'})}
 /* tepi batu alam */for(let i=0;i<34;i++){const t=(i+r()*.5)/34*2*PI,[x,z]=tepi(t),s=.34+r()*.3;batu(B,x+Math.cos(t)*.2,0,z+Math.sin(t)*.2,s,{benih:i*3+1,putar:-t+PI/2,sy:.62,warna:[0x9d968a,0x8b857b,0xaaa294][i%3]})}
 /* air terjun bertingkat dari bak tanaman di belakang kolam */const ax=24.6,T=[[1.12,69.1,69.75,1.5],[.78,69.75,70.35,1.9],[.45,70.35,70.95,2.3]];
 for(const[y,a,b,w]of T){B.kotak(ax-w-.5,ax+w+.5,0,y-.03,a,b+.02,0x8b857b,{k:'padat'});B.poli([[ax-w,y,b+.03],[ax+w,y,b+.03],[ax+w,y,a],[ax-w,y,a]],0x2f625c,{k:'air'})}
 /* tirai air: helai sempit yang lebar, warna, dan panjangnya berbeda, lalu buih di kakinya dan batu di bibirnya */
 T.forEach(([y,,b,w],i)=>{const y1=i<2?T[i+1][0]:Y;let a=ax-w;while(a<ax+w-.03){const l=Math.min(.05+r()*.16,ax+w-a),t=.42+r()*.5,d=.04+r()*.1,tiris=r()<.16?.35:0;B.poli([[a,y1+tiris*(y-y1),b+.04+d],[a+l,y1+tiris*(y-y1),b+.04+d],[a+l,y+.008,b+.02],[a,y+.008,b+.02]],0xd3e8ec,{k:'padat',terang:t,g:[1.25,1.25,.8,.8]});a+=l}
  for(let j=0;j<8+i*3;j++)B.bola(ax-w+r()*2*w,y1+.005,b+.12+r()*.16,.06+.09*r(),0xe6f2f4,{terang:.8+.15*r(),sy:.25,k:'padat',seg:5});for(let j=0;j<3;j++){const x=ax-w*.8+(j+r()*.7)*w*.65;batu(B,x,y-.08,b-.02,.13+r()*.1,{sy:.8,warna:0x857e72})}});
 for(const[x,z,s]of[[ax-2.9,69.7,.85],[ax+3.0,69.8,.95],[ax-3.5,70.6,.6],[ax+3.6,70.8,.6],[ax-2.2,69.1,.6],[ax+2.1,69.0,.65],[13.2,71.0,.8],[29.4,73.6,.75],[15.4,75.4,.7]])batu(B,x,0,z,s,{sy:.85});
 /* teratai */for(const[x,z,s]of[[16.2,72.6,.3],[16.9,73.2,.36],[17.3,72.3,.25],[26.6,73.6,.34],[27.2,72.9,.26],[19.4,74.4,.3]]){const g=VH.geo('teratai',()=>new THREE.CircleGeometry(1,12,.25,5.8));B.mesh(g,B.mx(x,Y+.012,z,s,s,s,{rx:-PI/2,rz:x*3}),0x5f8f4a,{k:'padat'});if(s>.31)for(let j=0;j<6;j++)B.bola(x+Math.cos(j*1.05)*.06,Y+.07,z+Math.sin(j*1.05)*.06,.07,0xf0a9c4,{sx:.55,sy:1,sz:.55,seg:5,k:'padat'})}
 /* tanaman tepi air */for(let i=0;i<30;i++){const t=(i+.5)/30*2*PI+.1;if(Math.sin(t)<-.75&&Math.cos(t)>0)continue;const[x,z]=tepi(t),q=.75+r()*.55,j=['rumput','keladi','pakis','bunga','rumput','puring'][i%6];semak(B,x+Math.cos(t)*1.0,0,z+Math.sin(t)*.85,1.9*q,(j==='bunga'?.75:1.25)*q,j,r()*3)}
 B.halang(12,30.2,69.5,76.4)}

function taman(){const B=new VH.Zona('taman',BAHAN),r=acakDari(77);kolam(B,r);
 /* jalur masuk pejalan kaki: ubin pemandu kuning, tepi batu, dan tanaman rendah di kedua sisinya */
 const ubin=(x0,x1,z0,z1,arah)=>{B.poli([[x0,.055,z1],[x1,.055,z1],[x1,.055,z0],[x0,.055,z0]],0xcf9f3a,{k:'padat',gain:1.1});for(let i=0;i<3;i++){const q=.09+i*.15;B.poli(arah==='z'?[[x0+q,.062,z1],[x0+q+.05,.062,z1],[x0+q+.05,.062,z0],[x0+q,.062,z0]]:[[x0,.062,z0+q+.05],[x1,.062,z0+q+.05],[x1,.062,z0+q],[x0,.062,z0+q]],0xe6bb58,{k:'padat',gain:1.15})}};
 for(let z=62.6;z<75;z+=2.05)ubin(-.24,.24,z,z+2.05,'z');ubin(-.24,.24,57.9,60.3,'z');for(const s of[-1,1])for(let x=.6;x<33;x+=4)ubin(s>0?x:-x-4,s>0?x+4:-x,60.76,61.24,'x');B.poli([[-.6,.056,62.6],[.6,.056,62.6],[.6,.056,60.3],[-.6,.056,60.3]],0xcf9f3a,{k:'padat',gain:1.1});
 for(const s of[-1,1]){B.kotak(Math.min(s*3,s*3.18),Math.max(s*3,s*3.18),0,.14,62.5,75,0xb4aea2,{k:'padat'});for(let i=0;i<13;i++){const z=63.2+i*.95,j=['bunga','rumput','bunga','puring'][i%4];if(z>74.5)break;if(z>64.4&&z<70)continue;semak(B,s*(4.2+r()*.5),0,z,1.7,j==='bunga'?.72:1.05,j,r()*3)}}
 for(const s of[-1,1]){B.kotak(Math.min(s*5,s*34),Math.max(s*5,s*34),0,.12,62.5,62.66,0xb4aea2,{k:'padat'});for(const x of[7,17,27])lampuTaman(B,s*x,63.1);for(const x of[12,22])bangkuTaman(B,s*x,63.35)}
 /* gugus batu dan tanaman tropis di kiri depan */for(const[x,z,s]of[[-9,72.4,1.0],[-10.6,73.1,.65],[-22,72,1.15],[-23.8,72.9,.7],[-32,73,.9],[-6.4,71.2,.5]]){batu(B,x,0,z,s,{sy:.8});B.halang(x-s,x+s,z-s*.8,z+s*.8)}
 for(let i=0;i<54;i++){const x=-5.6-r()*29,z=70.6+r()*4.6,k=.8+r()*.7,j=['keladi','pakis','puring','bunga','rumput','keladi'][i%6];i%7===3?rumpun(B,x,0,z,2.3*k,1.55*k,D.bunga,r()*3):semak(B,x,0,z,2.1*k,(j==='bunga'?.8:1.4)*k,j,r()*3)}
 for(let i=0;i<16;i++){const x=5.4+r()*5,z=70.6+r()*4.4,k=.8+r()*.6,j=['keladi','pakis','rumput','bunga'][i%4];semak(B,x,0,z,2*k,(j==='bunga'?.75:1.3)*k,j,r()*3)}
 /* papan titik kumpul evakuasi, terbaca dari kedua sisi */{const x=-30.5,z=64.2;for(const s of[-1,1])B.kotak(x+s*.62-.04,x+s*.62+.04,0,2.5,z-.04,z+.04,W.gelap);B.kotak(x-.78,x+.78,1.02,2.58,z-.03,z+.03,W.gelap);for(const ar of['u','s'])VH.ALAT.papan(B,[256,544,255,255],ar,x,1.8,z+(ar==='u'?.035:-.035),1.48,1.48,'tanda16');B.halang(x-.8,x+.8,z-.1,z+.1)}
 peneduh(B,-16,71.6,1.9,r);peneduh(B,39.5,71.6,1.7,r);
 return B}
Object.assign(VH.ALAT,{semak,batuAlam:batu,mobil,ambulans,bangkuTaman,lampuTaman,peneduh});
VH.MODUL_ZONA.taman=taman;
VH.KET_LUAR=[{t:'Titik kumpul evakuasi: setelah keluar dari gedung, berkumpullah di sini dan tunggu sampai semua orang selesai didata. Jangan kembali masuk sebelum dinyatakan aman.',p:[-30.5,1.8,64.2],u:[1.7,1.7,.4],q:[-44,-16,50,74]}];
})();
