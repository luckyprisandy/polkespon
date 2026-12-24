/* AVATAR Virtual Hospital · A11.2 — rooftop sayap timur: kebun gizi dan tanaman obat, taman terapi, dek pandang Pontianak, serta pemandangan kota.
   Kota dan sungai adalah gambaran umum, bukan peta Pontianak yang tepat. */
(function(){
const VH=window.VH;VH.mulaiLantai(6);
const {W,D,BAHAN,L0:c,rumpun,N,Alat,semak}=VH.ALAT,{kursiRoda}=VH.ALAT3,{ABU,GELAP,HITAM,KROM}=VH.ALAT2,{BATU,pelat,petak,dekKayu,bak,tegak,muka,pagar}=VH.ALAT11,PI=Math.PI;
const PIPA=N.logam;

/* ---- kebun gizi dan tanaman obat: 12 bak tanam ---- */
/* nama, kartu daun, tinggi, buah atau bunga [warna, jumlah, tinggi, jari-jari], keterangan */
const TANAM=[['Kelor','keladi',1.05,null,'Kelor: daunnya mengandung protein, vitamin A, kalsium, dan zat besi.'],['Bayam','puring',.45,null,'Bayam: sumber folat dan zat besi. Zat besinya lebih mudah diserap bila dimakan bersama sumber vitamin C.'],['Kunyit','keladi',.75,[0xe0962a,5,.06,.05],'Kunyit: rimpangnya mengandung kurkumin dan dipakai secara tradisional untuk keluhan pencernaan.'],['Jahe','rumput',.8,[0xcfae7a,5,.06,.05],'Jahe: rimpangnya dipakai untuk membantu meredakan mual.'],
 ['Tomat','pakis',.75,[0xd0392b,16,.38,.05],'Tomat: sumber vitamin C dan likopen. Likopen lebih mudah diserap setelah tomat dimasak.'],['Cabai','pakis',.6,[0xd8302a,18,.32,.025],'Cabai: sumber vitamin C. Rasa pedasnya berasal dari kapsaisin.'],['Lidah buaya','rumput',.55,null,'Lidah buaya: gelnya dipakai pada kulit untuk membantu menjaga kelembapan.'],['Sirih','keladi',.6,null,'Sirih: daunnya dipakai secara tradisional untuk kebersihan mulut.'],
 ['Pegagan','puring',.35,null,'Pegagan: dipakai secara tradisional untuk membantu perawatan kulit.'],['Serai','rumput',1.0,null,'Serai: bumbu beraroma segar yang membantu mengurangi pemakaian garam pada masakan.'],['Terung','keladi',.7,[0x5a3478,9,.28,.065],'Terung: sumber serat dan rendah kalori.'],['Temulawak','keladi',.85,[0xe6b450,5,.06,.05],'Temulawak: rimpangnya dipakai secara tradisional untuk membantu menambah nafsu makan.']];
const BAK=i=>[20.6+(i%4)*5.0,-26.2+Math.floor(i/4)*4.5];
const DAUN_BAK={Bayam:['tajuk',.9],Pegagan:['tajuk',.8],Tomat:['perdu',1],Cabai:['perdu',.95],Sirih:['tajuk',.85]};
function kebun(B){let s=21;const r=()=>(s=s*16807%2147483647)/2147483647;TANAM.forEach(([,j,t,buah],i)=>{const[x,z]=BAK(i);B.kotak(x-1.75,x+1.75,c,c+.7,z-.72,z+.72,W.kayuM,{gain:1.05});for(const e of[-1.75,1.75])for(const f of[-.72,.72])B.kotak(x+e-.05,x+e+.05,c,c+.74,z+f-.05,z+f+.05,W.kayu,{gain:1.1});B.kotak(x-1.66,x+1.66,c+.7,c+.715,z-.63,z+.63,0x4a3826);
  const q=DAUN_BAK[TANAM[i][0]];for(let k=0;k<10;k++){const a=x-1.4+(k%5)*.7,b=z+(k>4?.32:-.32),h=t*(.85+r()*.3);q?rumpun(B,a,c+.66,b,q[1],h,D[q[0]],r()*3):semak(B,a,c+.66,b,j==='rumput'?.95:.85,h,j,r()*3)}
  if(buah)for(let k=0;k<buah[1];k++)B.bola(x-1.5+r()*3,c+.7+buah[2]*(.6+r()*.7),z-.58+r()*1.16,buah[3],buah[0],{seg:6,sy:TANAM[i][0]==='Cabai'?2.4:TANAM[i][0]==='Terung'?1.7:1});
  const A=new Alat(B,x,z+.72);A.k(0,.42,.025,1.16,.42,.03,W.kayu);muka(A,[i%6*170,360+Math.floor(i/6)*60,169,59],0,.42,.045,1.06,.37);B.halang(x-1.75,x+1.75,z-.72,z+.72)});
 /* keran, selang, dan gerobak dorong */{const A=new Alat(B,38.1,-14.2,-PI/2);A.b(0,.55,0,.16,1.1,.16,0x8b857b,{r:.02});A.p([[0,.95,.08],[0,.95,.18],[0,.88,.2]],.018,PIPA,Object.assign({n:5},KROM));for(let i=0;i<4;i++)A.m(new THREE.TorusGeometry(.2-i*.012,.018,5,18),.0,.55,.11+i*.03,1,1,1,0x3f8f4a);B.halang(37.9,38.4,-14.5,-13.9)}
 {const A=new Alat(B,36.6,-14.6,.5);A.b(0,.46,0,.62,.3,.85,0x3f7f58,{r:.05});A.b(0,.6,0,.52,.06,.74,0x4a3826,{r:.02});A.s(0,.18,.55,.18,.07,HITAM,{rz:PI/2,seg:14});for(const s of[-1,1]){A.p([[s*.08,.2,.55],[s*.24,.34,.1],[s*.3,.55,-.6],[s*.3,.62,-.95]],.018,W.kayu,{n:8});A.k(s*.24,.17,-.25,.04,.32,.04,GELAP)}B.halang(36,37.2,-15.4,-13.9)}
 tegak(B,pelat(5),20.6,-12.6,2.5,.875,-.35)}

/* ---- taman terapi: jalur lingkar dengan enam permukaan, tangga latihan, dan bak tanaman ---- */
const TX=[20,36.4],TZ=[-8.8,8.4],LJ=1.9;
function terapi(B){const[a,b]=TX,[d,e]=TZ,m=28.2,J=(x0,x1,z0,z1,w,g)=>petak(B,x0,x1,z0,z1,w,.014,g);
 /* depan: kayu lalu paving; kanan dan kiri: karet; belakang: kerikil lalu rumput */
 dekKayu(B,a,m,e-LJ,e,.02,1);J(m,b,e-LJ,e,0xd8ccb4);J(b-LJ,b,d+LJ,e-LJ,0xa9553c);J(a,a+LJ,d+LJ,e-LJ,0xa9553c);J(a,m,d,d+LJ,0x97907f);J(m,b,d,d+LJ,0x6f9450);
 {let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<150;i++)B.bola(a+.1+r()*(m-a-.2),c+.015,d+.1+r()*(LJ-.2),.035+r()*.03,[0x8b8578,0xa8a192,0x746e63][i%3],{seg:5,sy:.6});for(let i=0;i<14;i++)semak(B,m+.4+i*.56,c-.03,i%2?d+.06:d+LJ-.06,.7,.22,'rumput',i)}
 for(const x of[a,b-LJ])for(let z=d+LJ+1.6;z<e-LJ-.8;z+=2.2)petak(B,x+.12,x+LJ-.12,z,z+.12,0xf0ece0,.018);
 const reling=(x0,x1,z)=>{for(const y of[.62,.9])B.kotak(x0,x1,c+y-.018,c+y+.018,z-.018,z+.018,0xdfe4e5);const n=Math.round((x1-x0)/2);for(let i=0;i<=n;i++)B.silinder(x0+(x1-x0)*i/n,c,z,.022,.9,PIPA,{seg:7});B.halang(x0,x1,z-.03,z+.03)};
 reling(22.4,34.0,e+.12);reling(22.6,33.8,e-LJ-.12);reling(22.4,34,d-.12);
 /* tangga latihan dua arah dengan pegangan */const S=0xd4cab4;for(let i=0;i<3;i++)B.kotak(TG[0]+i*.4,TG[1]-i*.4,c+i*.15,c+(i+1)*.15,TG[2],TG[3],S,{gain:.95});for(const z of[TG[2]-.05,TG[3]+.05]){const A=new Alat(B,0,z);A.p([[TG[0]-.1,.02,0],[TG[0]-.1,.9,0],[TG[0]+.9,1.32,0],[TG[1]-.9,1.32,0],[TG[1]+.1,.9,0],[TG[1]+.1,.02,0]],.022,PIPA,Object.assign({t:.02,n:26,seg:6},KROM));B.halang(TG[0]-.1,TG[1]+.1,z-.04,z+.04)}
 for(const[z0,z1]of[[3.0,5.4],[-5.9,-3.5]]){B.kotak(23.2,33.2,c,c+.48,z0,z1,W.batuT,{gain:.82});B.kotak(23.32,33.08,c+.48,c+.5,z0+.12,z1-.12,0x4a3826);const j=['bunga','puring','pakis','keladi','rumput'];for(let i=0;i<18;i++)semak(B,23.8+i*.53,c+.42,z0+.5+(i%3)*.68,1.4,1.0*(.85+.3*(i%4)/3),j[(i*2)%5],i);for(const x of[25.4,31])pohon(B,x,(z0+z1)/2);B.halang(23.2,33.2,z0,z1)}
 for(const x of[23.1,33.4])bangkuKayu(B,x,-.6,PI/2);kursiRoda(B,33.6,1.9,-PI/2);tegak(B,pelat(4),18.6,-3.4,2.4,.84,-PI/2)}
const TG=[25.6,30.8,-1.3,.5];
function pohon(B,x,z){B.silinder(x,c+.4,z,.11,1.7,0x7a6650,{seg:8,r2:.07});const y=c+1.75;for(const[a,b,h,w]of[[0,0,0,3.0],[.55,.3,.35,2.2],[-.5,-.25,.3,2.2]])rumpun(B,x+a,y+h-.2,z+b,w,w*.78,D.tajuk,a*3+x);const u=1.2;B.atlas('daun',[[x-u,y+.55,z+u],[x+u,y+.55,z+u],[x+u,y+.7,z-u],[x-u,y+.7,z-u]],D.tajuk,{g:[.8,.8,.95,.95]})}
function bangkuKayu(B,x,z,ry=0,y=c){const A=new Alat(B,x,z,ry,y);for(const s of[-1,1])A.b(s*.72,.21,0,.28,.42,.46,0xb4aea2,{r:.025});for(let i=0;i<4;i++)A.b(0,.45,-.2+i*.133,2.0,.045,.1,W.kayuM,{r:.012});const c1=Math.abs(Math.cos(ry))>.5;B.halang(x-(c1?1:.26),x+(c1?1:.26),z-(c1?.26:1),z+(c1?.26:1))}

/* ---- dek pandang: dek kayu setinggi 0,9 m dengan tangga, ramp, teropong, dan replika Tugu Khatulistiwa ---- */
const PX=[20,38.4],PZ=[14.8,25.1],PH=.9,RAMP=[26.4,37.6],UNDAK=[20.6,24.0],LR=1.6;
function pandang(B){dekKayu(B,PX[0],PX[1],PZ[0],PZ[1],PH);const z0=PZ[0],y=c+PH;
 for(let i=0;i<5;i++)B.kotak(UNDAK[0],UNDAK[1],c,c+.15*(i+1),z0-1.5+i*.3,z0-1.2+i*.3+.02,W.kayuM,{gain:.95});
 {const[a,b]=RAMP,n=9,X=i=>a+(b-a)*i/n,H=x=>c+PH*(x-a)/(b-a);for(let i=0;i<n;i++)B.poli([[X(i),H(X(i)),z0],[X(i+1),H(X(i+1)),z0],[X(i+1),H(X(i+1)),z0-LR],[X(i),H(X(i)),z0-LR]],0xb3a893,{gain:1});B.poli([[a,c,z0-LR],[b,c+PH,z0-LR],[b,c,z0-LR]],0xb3ab9c);B.poli([[b,c,z0-LR],[b,c+PH,z0-LR],[b,c+PH,z0],[b,c,z0]],0xb3ab9c)
  /* bordes di ujung ramp menyambung ke dek */}
 dekKayu(B,RAMP[1],PX[1],z0-LR,z0,PH);
 const rel=(P,o={})=>{const A=new Alat(B,0,0);for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1];for(const[h,r]of[[.9,.022],[.5,.014]])A.p([[p[0],p[1]+h,p[2]],[q[0],q[1]+h,q[2]]],r,PIPA,Object.assign({n:1,seg:6},KROM));const L=Math.hypot(q[0]-p[0],q[2]-p[2]),n=Math.max(1,Math.round(L/1.9));for(let k=0;k<n+(i===P.length-2);k++){const u=k/n;A.s(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u+.45,p[2]+(q[2]-p[2])*u,.02,.9,PIPA,Object.assign({seg:6},KROM))}B.halang(Math.min(p[0],q[0])-.02,Math.max(p[0],q[0])+.02,Math.min(p[2],q[2])-.02,Math.max(p[2],q[2])+.02)}};
 const[a,b]=RAMP,l=z0-LR;rel([[a,0,l+.05],[b,PH,l+.05],[PX[1]-.05,PH,l+.05],[PX[1]-.05,PH,z0]]);rel([[a,0,z0-.05],[b,PH,z0-.05]]);rel([[UNDAK[1],PH,z0+.05],[RAMP[1],PH,z0+.05]]);rel([[UNDAK[0],0,z0-1.5],[UNDAK[0],PH,z0+.05],[PX[0]+.05,PH,z0+.05],[PX[0]+.05,PH,PZ[1]-.05]]);rel([[UNDAK[1],0,z0-1.5],[UNDAK[1],PH,z0+.05]]);rel([[PX[1]-.05,PH,z0],[PX[1]-.05,PH,PZ[1]-.05],[PX[0]+.05,PH,PZ[1]-.05]]);
 for(const x of TEROPONG)teropong(B,x,24.2,y);tugu(B,TK[0],TK[1],y);for(const x of[23.2,35.0])bangkuKayu(B,x,21.4,0,y);
 for(const[x,z]of[[18.5,16],[18.5,20],[18.5,24]])bak(B,x-.55,x+.55,z-.9,z+.9,{jarak:.8,jenis:['keladi','puring','pakis']});tegak(B,pelat(6),18.9,12.6,2.4,.84,-PI*.72)}
const TEROPONG=[23.4,29.2,35.0],TK=[29.2,19.2];
function teropong(B,x,z,y){const A=new Alat(B,x,z,0,y);A.l(0,0,0,[[0,0],[.2,0],[.2,.03],[.07,.06],[.05,1.02],[.09,1.06],[0,1.06]],GELAP,{seg:14});A.b(0,1.2,0,.32,.2,.36,W.teal,{r:.05,rx:.06});for(const s of[-1,1]){A.s(s*.085,1.2,.25,.062,.2,HITAM,{rx:PI/2+.06,seg:12});A.s(s*.075,1.21,-.2,.034,.08,HITAM,{rx:PI/2,seg:10});A.s(s*.2,1.12,-.02,.012,.16,PIPA,{rz:PI/2,seg:6})}B.halang(x-.22,x+.22,z-.25,z+.25)}
/* replika kecil Tugu Khatulistiwa: empat tonggak kayu, lingkaran, dan anak panah */
function tugu(B,x,z,y){const A=new Alat(B,x,z,0,y),w=0x4a3a30,K={k:'kayu',gain:1.15};A.l(0,0,0,[[0,0],[1.35,0],[1.35,.14],[1.2,.16],[1.2,.3],[0,.3]],0xded7c6,{seg:32});for(const s of[-1,1]){A.s(s*.36,1.45,.3,.085,2.3,w,Object.assign({seg:12},K));A.s(s*.36,1.8,-.3,.085,3.0,w,Object.assign({seg:12},K))}for(const[h,q]of[[2.35,.3],[2.6,-.3]])A.k(0,h,q,.8,.1,.1,w,K);
 const t=VH.geo('cincin-tugu',()=>new THREE.TorusGeometry(.62,.045,8,36));A.m(t,0,2.95,-.02,1,1,1,w);A.m(t,0,2.95,-.02,1,1,1,w,{ry:PI/2});A.m(t,0,2.95,-.02,1,1,1,w,{rx:PI/2});A.k(-.05,2.95,-.02,2.1,.08,.08,w,K);A.m(VH.geo('panah-tugu',()=>new THREE.ConeGeometry(.15,.38,12)),1.15,2.95,-.02,1,1,1,w,{rz:-PI/2});for(const s of[-1,1])A.k(-1.0,2.95+s*.09,-.02,.3,.03,.05,w,{rz:s*-.5});A.k(0,.45,.62,.9,.26,.04,0xb98a3a,{rx:-.3});B.halang(x-1.35,x+1.35,z-1.35,z+1.35)}

function timur(){const B=new VH.Zona('l6timur',BAHAN);petak(B,17.2,38.8,-28.8,25.4,BATU);kebun(B);terapi(B);pandang(B);bak(B,24.4,37.5,-11.6,-10.7);bak(B,37.7,38.5,-9.8,9.6);bak(B,20.4,33,10.4,11.3);
 const g=(a,b,d,e,w)=>petak(B,a,b,d,e,w,.012);g(17.2,19.3,2.5,2.72,0x3f8f4a);g(19.08,19.3,-11.6,2.5,0x3f8f4a);g(17.2,19.3,2.86,3.08,0x2f62a8);g(19.08,19.3,3.08,11.8,0x2f62a8);
 pagar(B,'z',-28.8,25.4,38.85);pagar(B,'x',17.2,38.8,-28.85);pagar(B,'x',17.2,38.8,25.45);pagar(B,'z',-28.8,-12,17.15);pagar(B,'z',4,25.4,17.15);return B}

/* ---- pemandangan kota di selatan: sungai lebar, rumah tepian, pepohonan, dan kapal ---- */
function kota(){const B=new VH.Zona('l6kota',BAHAN);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647,g=-VH.LANTAI_GEDUNG[6].alas,tepi=z=>x=>z+9*Math.sin(x/70)+4*Math.sin(x/27+1),a=tepi(196),b=tepi(275);
 {const P=[],n=[],I=[],R=5;let k=0;for(let x=-440;x<=440;x+=11){for(let j=0;j<=R;j++){const z=a(x)+(b(x)-a(x))*j/R,v=new THREE.Vector3(.05*Math.sin(x*.31+j),1,.07*Math.cos(j*2.1+x*.17)).normalize();P.push(x,g+.1,z);n.push(v.x,v.y,v.z);if(k&&j<R){const e=k*(R+1)+j,f=e-R-1;I.push(f,f+1,e,e,f+1,e+1)}}k++}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));o.setIndex(I);B.mesh(o,new THREE.Matrix4(),0x7f8f80,{k:'air'})}
 const atap=VH.geo('atap-limas',()=>new THREE.CylinderGeometry(.0001,.7071,1,4,1).rotateY(PI/4)),C=[0xb3a58f,0x97a4a2,0xbfb196,0xa39888,0xc3bcae,0x988b7a],A=[0x7a5244,0x626a70,0x55626a,0x86604f];
 const rumah=(x,z,w,d,h,i)=>{B.balok(x,g+h/2,z,w,h,d,C[i%6],{k:'padat'});B.mesh(atap,B.mx(x,g+h+d*.18,z,w+1.4,d*.36,d+1.4,{}),A[i%4],{k:'padat'})};
 for(let i=0;i<60;i++){const x=-330+i*11.2+r()*3;if(i%3===0)rumah(x,a(x)-6-r()*2,6+r()*2,6,2.6+r(),i);rumah(x+4,b(x)+7+r()*5,8+r()*4,8,3.5+r()*4,i+3)}for(let i=0;i<70;i++)rumah(-330+r()*660,300+r()*70,9+r()*7,10,4+r()*8,i);for(let i=0;i<44;i++)rumah(-290+i*13.6+r()*5,122+r()*38,8+r()*4,8,3.4+r()*3,i+1);
 for(let i=0;i<190;i++)rumpun(B,-330+r()*660,g,[118,132,146,160,290,310,340][i%7]+r()*14,8+r()*6,6+r()*4,D.tajuk,i);
 for(const[x,z,l]of[[-40,232,13],[24,224,16],[84,244,11]]){B.empuk(x,g+.9,z,l,1.7,3.4,0x7a583c,{r:.6,k:'padat'});B.balok(x,g+2.5,z,l*.5,1.7,2.4,0xe4e0d2,{k:'padat'});B.balok(x,g+3.45,z,l*.58,.2,2.9,0x3f6f78,{k:'padat'})}return B}
VH.MODUL_ZONA.l6timur=timur;VH.MODUL_ZONA.l6kota=kota;

const Q={kebun:[17,39,-29,-9.8],terapi:[17,39,-11.6,11.6],pandang:[17,39,10.5,26]},ket=(t,p,u,q)=>({t,p,u,q}),[a,b]=RAMP,z0=PZ[0];
VH.selesaiLantai(6,{
 tinggi:(x,z)=>{if(!(x>17.55&&x<38.45&&z>-28.4&&z<25))return 0;
  if(x>PX[0]&&x<PX[1]&&z>z0&&z<PZ[1])return c+PH;if(x>=b&&x<PX[1]&&z>z0-LR&&z<=z0)return c+PH;if(x>a&&x<b&&z>z0-LR&&z<=z0)return c+PH*(x-a)/(b-a);
  if(x>UNDAK[0]&&x<UNDAK[1]&&z>z0-1.5&&z<=z0)return c+.15*Math.min(5,1+Math.floor((z-z0+1.5)/.3));
  if(z>TG[2]&&z<TG[3]&&x>TG[0]&&x<TG[1])return c+.15*Math.min(3,1+Math.floor(Math.min(x-TG[0],TG[1]-x)/.4));return c},
 papan:[],
 ket:[...TANAM.map((o,i)=>{const[x,z]=BAK(i);return ket(o[4],[x,.8,z],[3.5,1.5,1.5],Q.kebun)}),ket('Tanaman obat melengkapi pengobatan, bukan menggantikannya. Tanyakan dulu kepada tenaga kesehatan bila pasien sedang minum obat, hamil, atau menyusui.',[20.6,1.9,-12.6],[2.4,.95,1],Q.kebun),
  ket('Tangga latihan: naik dimulai dengan kaki yang lebih kuat, turun dimulai dengan kaki yang lebih lemah. Tangan tetap pada pegangan.',[28.2,.5,-.4],[5.4,.9,1.9],Q.terapi),
  ket('Jalur kayu dan paving: permukaan rata untuk mulai berlatih berjalan dengan pegangan di kedua sisi.',[28.2,.2,7.45],[16,.12,1.8],Q.terapi),ket('Jalur kerikil dan rumput: permukaan tidak rata melatih keseimbangan. Pasien harus didampingi.',[28.2,.2,-7.85],[16,.12,1.8],Q.terapi),ket('Jalur karet: permukaan empuk mengurangi benturan. Garis putihnya membantu mengatur panjang langkah.',[21,.2,-.2],[1.8,.12,13],Q.terapi),
  ket('Kursi roda: kunci kedua rodanya sebelum pasien duduk atau berdiri.',[33.6,.6,1.9],[.9,1,.9],Q.terapi),
  ket('Replika Tugu Khatulistiwa. Tugu aslinya berada di Pontianak Utara. Sekitar 21 Maret dan 23 September, matahari tepat di atas khatulistiwa dan bayangan benda tegak hampir hilang di tengah hari.',[TK[0],2.7,TK[1]],[2.4,3.6,2.4],Q.pandang),
  ...TEROPONG.map(x=>ket('Teropong menghadap sungai. Sungai Kapuas adalah sungai terpanjang di Indonesia. Pemandangan ini gambaran umum, bukan peta kota yang tepat.',[x,2.2,24.2],[.6,.7,.7],Q.pandang))]});
})();
