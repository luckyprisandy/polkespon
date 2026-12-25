/* AVATAR · Kampus B — tanah, jalan keliling, parkir, halaman tengah, taman, gerbang, dan lingkungan sekitar.
   Letak menurut denah lantai 1 (hal. 33) dan perspektif (hal. 13-27). Mobil, motor, dan pohon hanya contoh pengisi. */
(function(){
const{X,Z,kotak,poli,tabung,cincin,batang,tulis,acak,M}=KB;
KB.pohonDi=[];KB.jendelaRumah=0;
const GARIS=0xf4f4ee,lantai=(P,y,k,c)=>poli(P,k,c),RUMPUT=0xa0b483;
const lin=(x0,z0,x1,z1,w,y,c=GARIS)=>{const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,a=-dz/l*w/2,b=dx/l*w/2;const P=[[x0-a,y,z0-b],[x0+a,y,z0+b],[x1+a,y,z1+b],[x1-a,y,z1-b]];poli(P,'padat',c)};
const bidang=(a,b,c,d,y,k,col)=>poli([[X(a),y,Z(d)],[X(b),y,Z(d)],[X(b),y,Z(c)],[X(a),y,Z(c)]],k,col);
const halang=(a,b,c,d,h=1)=>KB.tembok(X(a),X(b),Z(c),Z(d),0,h);
/* titik sudut membulat dari poligon piksel [x, z, jari-jari], searah jarum jam pada denah */
function bulat(P,n=6){const o=[];P.forEach((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],r=p[2]||0;if(!r){o.push([X(p[0]),Z(p[1])]);return}const u=q=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),t=Math.min(r,l*.48);return[p[0]+dx/l*t,p[1]+dz/l*t]},s=u(a),e=u(b);for(let k=0;k<=n;k++){const t=k/n,w=1-t;o.push([X(w*w*s[0]+2*w*t*p[0]+t*t*e[0]),Z(w*w*s[1]+2*w*t*p[1]+t*t*e[1])])}});/* selalu berurutan agar mukanya menghadap ke atas */let A=0;o.forEach((p,i)=>{const q=o[(i+1)%o.length];A+=p[0]*q[1]-q[0]*p[1]});return A>0?o.reverse():o}
const datar=(P,y,k,c)=>poli(P.map(p=>[p[0],y,p[1]]),k,c);
/* pulau rumput berkanstin. Tinggi kanstin 12 cm, isi rata dengan kanstin */
function pulau(P,k='rumput',c=RUMPUT,t=.12){const o=bulat(P),n=o.length;o.forEach((p,i)=>{const q=o[(i+1)%n];poli([[p[0],0,p[1]],[q[0],0,q[1]],[q[0],t,q[1]],[p[0],t,p[1]]],'padat',0xc9c5bc);const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L>.05){const a=(q[1]-p[1])/L*.09,b=-(q[0]-p[0])/L*.09;batang([p[0]-a,t-.02,p[1]-b],[q[0]-a,t-.02,q[1]-b],.18,'padat',0xd9d6ce)}});datar(o,t,k,c)}

const CAT=[0xe9e9e6,0x2d3135,0x8d9296,0x7d1f1f,0x27435f,0xd8d2c4];
KB.mobil=(x,z,arah,y=.03)=>{const c=CAT[acak()*6|0],k=(u0,u1,y0,y1,w,m,col)=>arah?kotak(x+u0,x+u1,y+y0,y+y1,z-w,z+w,m,col,'b'):kotak(x-w,x+w,y+y0,y+y1,z+u0,z+u1,m,col,'b');k(-2.05,2.05,.3,.84,.86,'padat',c);
 const P=(u,w,h)=>arah?[x+u,y+h,z-w]:[x+w,y+h,z+u],Q=(a,q)=>poli(a,'padat',q),g=0x232b30;
 for(const s of[1,-1]){const a=[P(-1.75,-s*.8,.84),P(1.05,-s*.8,.84),P(.35,-s*.62,1.45),P(-1.3,-s*.62,1.45)];Q(s>0?a:a.reverse(),g)}
 Q([P(1.05,-.8,.84),P(1.05,.8,.84),P(.35,.62,1.45),P(.35,-.62,1.45)].reverse(),g);Q([P(-1.75,-.8,.84),P(-1.75,.8,.84),P(-1.3,.62,1.45),P(-1.3,-.62,1.45)],g);Q([P(-1.3,-.62,1.45),P(-1.3,.62,1.45),P(.35,.62,1.45),P(.35,-.62,1.45)],c);
 for(const u of[-1.3,1.3])for(const s of[1,-1]){const a=[...Array(8).keys()].map(i=>P(u+Math.cos(i*.785)*.33,-s*.88,.33+Math.sin(i*.785)*.33));Q(s>0?a:a.reverse(),0x17181a)}KB.tembok(x-(arah?2:.9),x+(arah?2:.9),z-(arah?.9:2),z+(arah?.9:2),0,1.4)};
/* motor; arah 1 = memanjang ke arah x */
const motor=(x,z,arah)=>{const c=[0xb02a2a,0x26292c,0x2c5a8c,0xe2e2de,0x3d6b46][acak()*5|0],k=(u0,u1,y0,y1,w,col)=>arah?kotak(x+u0,x+u1,y0,y1,z-w,z+w,'padat',col,'b'):kotak(x-w,x+w,y0,y1,z+u0,z+u1,'padat',col,'b');k(-.62,.02,.5,.74,.1,c);k(-.12,.38,.3,.44,.12,c);k(.3,.44,.36,.92,.09,c);k(-.66,.06,.74,.82,.12,0x1b1b1b);k(.36,.42,.92,1.04,.3,0x222222);k(.42,.5,.8,.94,.08,0xf4f0d8);for(const d of[-.6,.62])for(const s of[1,-1]){const P=[...Array(8).keys()].map(i=>{const a=i*.785,u=d+Math.cos(a)*.28,y=.31+Math.sin(a)*.28;return arah?[x+u,y,z+s*.05]:[x+s*.05,y,z-u*s*s]});const q=arah?s>0:s<0;poli(q?P:P.reverse(),'padat',0x1b1b1b)}};
/* tanaman hias berdaun lembaran bersilang. jenis 0 pakis, 1 lidah mertua, 2 pisang hias, 3 semak berbunga */
KB.tanamanHias=(x,z,y,jenis,s,p)=>{const u=jenis/4,h=[.95,1.05,1.5,.85][jenis]*s,w=[.75,.5,.75,.62][jenis]*s;for(let i=0;i<3;i++){const a=p+i*1.047,c=Math.cos(a)*w,d=Math.sin(a)*w;poli([[x-c,y,z-d],[x+c,y,z+d],[x+c,y+h,z+d],[x-c,y+h,z-d]],'hias',0xf2f4e6,[[u+.004,.01],[u+.246,.01],[u+.246,1],[u+.004,1]])}};
/* bedeng: tanaman sepanjang garis piksel */
const bedeng=(a,b,c,d,n,J,s=1,y=.12)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;KB.tanamanHias(X(a+(b-a)*t)+(acak()-.5)*.5,Z(c+(d-c)*t)+(acak()-.5)*.5,y,J[i%J.length],s*(.85+acak()*.35),acak()*3)}};
/* pagar tanaman rendah yang dipangkas rapi, sepanjang garis piksel */
const hijau=(a,b,c,d,w=.9,h=.5,y=.12)=>{const A=[X(a),Z(c)],B=[X(b),Z(d)],l=Math.hypot(B[0]-A[0],B[1]-A[1]),p=(B[1]-A[1])/l*w/2,q=-(B[0]-A[0])/l*w/2,e=.86,f=(P,s,t)=>[P[0]+p*s,t,P[1]+q*s],k='pagar',c0=0xf4f6d8,uv=(u,v)=>[[0,0],[u,0],[u,v],[0,v]],n=l/1.6;poli([f(B,-1,y),f(A,-1,y),f(A,-e,y+h),f(B,-e,y+h)],k,c0,uv(n,.35));poli([f(A,1,y),f(B,1,y),f(B,e,y+h),f(A,e,y+h)],k,c0,uv(n,.35));poli([f(A,e,y+h),f(B,e,y+h),f(B,-e,y+h),f(A,-e,y+h)],k,0xffffff,uv(n,w/1.6));poli([f(A,-1,y),f(A,1,y),f(A,e,y+h),f(A,-e,y+h)],k,c0,uv(w/1.6,.35));poli([f(B,1,y),f(B,-1,y),f(B,-e,y+h),f(B,e,y+h)],k,c0,uv(w/1.6,.35))};
/* petak motor: baris selebar 2 m, garis tiap 0,75 m, terisi sebagian */
function parkirMotor(a,b,c,d,arah,isi){const x0=X(a),x1=X(b),z0=Z(c),z1=Z(d),L=arah?z1-z0:x1-x0,W=arah?x1-x0:z1-z0,n=Math.floor(L/.78),m=Math.max(1,Math.round(W/2.3)),y=.028;for(let j=0;j<=m;j++){const t=W*j/m;arah?lin(x0+t,z0,x0+t,z1,.06,y):lin(x0,z0+t,x1,z0+t,.06,y)}
 for(let i=0;i<=n;i+=4){const t=i*.78;arah?lin(x0,z0+t,x1,z0+t,.05,y):lin(x0+t,z0,x0+t,z1,.05,y)}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++)if(Math.sin(i*.7+j*2.1+a)>.1&&acak()<isi){const u=(i+.5)*.78,v=W*(j+.5)/m;arah?motor(x0+v,z0+u,1):motor(x0+u,z0+v,0)}if(isi){const e=.3;KB.tembok(x0+e,x1-e,z0+e,z1-e,0,.9)}}
/* petak mobil berjajar sejajar jalur */
function parkirMobil(a,b,c,d,isi){const x=(X(a)+X(b))/2,z0=Z(c),z1=Z(d),n=Math.floor((z1-z0)/5.2);for(let i=0;i<=n;i++)lin(X(a),z0+i*5.2,X(b),z0+i*5.2,.08,.03);lin(X(a),z0,X(a),z1,.08,.03);lin(X(b),z0,X(b),z1,.08,.03);const w=(X(b)-X(a))/2;for(let i=0;i<n;i++)for(const s of[-1,1])if(acak()<isi)KB.mobil(x+s*w/2,z0+(i+.5)*5.2,0);lin(x,z0,x,z1,.08,.03)}

/* pohon: jenis 0 = ketapang kencana berlapis, 1 = tajuk rimbun. [x, z, jenis, skala, putar, tinggi tanah] */
KB.pohon=(x,z,jenis,s,p,y0=0)=>{const co=Math.cos(p),si=Math.sin(p),R=(u,v)=>[x+u*co-v*si,z+u*si+v*co],uvD=jenis?[[.5,0],[1,0],[1,1],[.5,1]]:[[0,0],[.5,0],[.5,1],[0,1]],h=jenis?6.6*s:9*s,r=.17*s,c=jenis?0xdde0cc:0xeef0dc;
 tabung(x,z,r,r,y0,y0+h*(jenis?.34:.93),'padat',0x6d5a47,{seg:5,atas:false});
 if(jenis){/* tajuk rindang: tiga bidang tegak bergambar batang dan daun, dua lapis datar supaya tetap teduh dari atas */const a=4.1*s;for(const[y,q,t]of[[h*.8,a*.8,0],[h*1.02,a*.55,.6]]){const F=(u,v)=>{const g=R(u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t));return[g[0],y0+y,g[1]]};poli([F(-q,q),F(q,q),F(q,-q),F(-q,-q)],'daun',c,uvD)}
  for(let i=0;i<3;i++){const t=i*Math.PI/3+.3,A=R(Math.cos(t)*a,Math.sin(t)*a),B=R(-Math.cos(t)*a,-Math.sin(t)*a);poli([[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y0+h*1.3,B[1]],[A[0],y0+h*1.3,A[1]]],'rimbun',0xffffff,[[0,0],[1,0],[1,1],[0,1]])}}
 else{for(let i=0;i<3;i++){const t=i*Math.PI/3,a=3.8*s,A=R(Math.cos(t)*a,Math.sin(t)*a),B=R(-Math.cos(t)*a,-Math.sin(t)*a);poli([[A[0],y0+h*.3,A[1]],[B[0],y0+h*.3,B[1]],[B[0],y0+h*1.06,B[1]],[A[0],y0+h*1.06,A[1]]],'pohon',0xffffff,[[0,0],[1,0],[1,1],[0,1]])}
 for(let i=0;i<2;i++){const y=y0+h*(.46+i*.2),a=(2.9-i*.7)*s,t=i*.7,m=.3*s,F=(u,v)=>{const g=R(u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t));return[g[0],y+m,g[1]]},O=[x,y-m*.4,z],S=[F(-a,a),F(a,a),F(a,-a),F(-a,-a)];for(let j=0;j<4;j++)poli([O,S[j],S[(j+1)%4]],'daun',c,[[.25,.5],uvD[j],uvD[(j+1)%4]])}}};
const semak=(a,b,c,d,h=.6)=>{kotak(X(a),X(b),.1,.1+h,Z(c),Z(d),'pagar',0xffffff,'b');halang(a,b,c,d,h+.3)};

/* tepi utara Jl. Dr. Soedarso: sejajar batas lahan di depan kampus, lalu membelok menurut peta */
const TJ=p=>p<858?1582+.24*(858-p):p<1519?1582-.1604*(p-858):1476-.24*(p-1519),TITIK=[-800,-100,400,858,1519,2000,2600,3300];
const jalur=(d0,d1,y,k,c)=>{for(let i=1;i<TITIK.length;i++){const p=TITIK[i-1],q=TITIK[i];poli([[X(p),y,Z(TJ(p)+d1)],[X(q),y,Z(TJ(q)+d1)],[X(q),y,Z(TJ(q)+d0)],[X(p),y,Z(TJ(p)+d0)]],k,c)}};
KB.tepiJalan=TJ;
/* gerbang: pergola kecil beratap kisi dengan pos di sampingnya */
function gerbang(px,pz,sisi){const x=X(px),z=Z(pz),c=0x34302e,w=3.55,W=w+1.5,D=2.6,y=4.3;KB.tepi=true;
 /* tiap sisi: dua tiang baja tipis dengan panel kayu di bagian atas */
 for(const s of[-1,1]){const u=x+s*w;for(const t of[-.95,.95]){kotak(u-.09,u+.09,0,y,z+t-.09,z+t+.09,'padat',c,'ab');kotak(u-.16,u+.16,0,2.2,z+t-.14,z+t+.14,'padat',0x57504b,'b')}kotak(u-.05,u+.05,2.3,y-.15,z-.86,z+.86,'kisi',0xe2c9b2,'ab');KB.tembok(u-.25,u+.25,z-1.1,z+1.1,0,4)}
 /* atap tipis gelap yang melipat landai ke tepi */const T=[[x-W,y,z+D],[x+W,y,z+D],[x+W,y,z-D],[x-W,y,z-D]],A=[x-W*.35,y+.6,z],B=[x+W*.35,y+.6,z];for(const P of[[T[0],T[1],B,A],[T[2],T[3],A,B],[T[1],T[2],B],[T[3],T[0],A]]){poli(P,'atap',0x77706a);KB.lingkar(P)}kotak(x-W,x+W,y-.12,y,z-D,z+D,'padat',c,'ab');poli([[x-W,y-.12,z-D],[x+W,y-.12,z-D],[x+W,y-.12,z+D],[x-W,y-.12,z+D]],'susur',0xb9aca0);for(let i=0;i<=10;i++){const u=x-W+.2+(2*W-.4)*i/10;kotak(u-.04,u+.04,y-.22,y-.12,z-D+.1,z+D-.1,'padat',c,'a')}
 /* pos jaga berlapis kayu terang dengan jendela sudut */const q=x+sisi*(w+1.7);kotak(q-1.2,q+1.2,.05,2.75,z-1.1,z+1.1,'susur',0xd2bfae,'b');kotak(q-1.3,q+1.3,2.75,2.9,z-1.2,z+1.2,'padat',0x6f6761);for(const s of[1,-1]){kotak(q-1,q+1,.95,2.35,z+s*1.1-.03,z+s*1.1+.03,'padat',c);for(const e of[-.5,.5])kotak(q+e-.44,q+e+.44,1.02,2.28,z+s*1.1-.045,z+s*1.1+.045,'kaca',0xbfc4c4)}kotak(q-sisi*1.2-.03,q-sisi*1.2+.03,.95,2.35,z-.9,z+.9,'padat',c);kotak(q-sisi*1.2-.045,q-sisi*1.2+.045,1.02,2.28,z-.82,z+.82,'kaca',0xbfc4c4);KB.tembok(q-1.2,q+1.2,z-1.1,z+1.1,0,3);KB.tepi=false}

KB.kawasan=()=>{
 const B=[[1044,135],[1503,49],[1512,1408],[1044,1484]];KB.BATAS=B.map(([a,b])=>[X(a),Z(b)]);
 poli([[-900,-.14,900],[900,-.14,900],[900,-.14,-900],[-900,-.14,-900]],'rumput',0x9db27f);
 poli([[X(1044),-.03,Z(TJ(1044))],[X(1512),-.03,Z(TJ(1512))],[X(1503),-.03,Z(49)],[X(1044),-.03,Z(135)]],'rumput',RUMPUT);
 /* Jl. Dr. Soedarso, saluran, dan Jl. Sungai Raya Dalam */
 jalur(-4,0,.004,'padat',0xc9c5bc);jalur(0,44,-.02,'aspal',0x6c6d70);jalur(44,56,-.01,'rumput',0x9db27f);jalur(56,136,-.09,'air',0x3f6a66);jalur(136,171,-.02,'aspal',0x77787a);
 for(const d of[56,134])jalur(d,d+3,.12,'padat',0xb9b5ac);for(let p=-700;p<3200;p+=44)lin(X(p),Z(TJ(p)+22),X(p+20),Z(TJ(p+20)+22),.14,0);
 /* Gg. Balai POM di timur */poli([[X(1516),-.015,Z(TJ(1530))],[X(1545),-.015,Z(TJ(1530))],[X(1537),-.015,Z(-20)],[X(1507),-.015,Z(-20)]],'aspal',0x85868a);
 /* jalan keliling, tapak gedung, dan jalan keluar masuk */
 const asp=0x8a8b8d,J=P=>datar(bulat(P),0,'aspal',asp);J([[1050,364,60],[1505,364,60],[1508,1262],[1050,1262]]);
 datar(bulat([[1050,1255],[1238,1255],[1238,1424],[1050,1424,60]]),.001,'aspal',asp);bidang(1201,1238,1400,TJ(1220)+4,.002,'aspal',asp);bidang(1474,1511,1255,TJ(1492)+4,.002,'aspal',asp);bidang(1221,1350,338,372,.001,'aspal',asp);
 bidang(1240,1332,362,398,.012,'paving',0x9c6f62);bidang(1474,1509,1180,1272,.012,'paving',0x9c6f62);
 /* sudut jalan: aspal mengisi sampai kanstin yang membulat; pelataran PLN menyambung ke jalan */
 bidang(1238,1292,1262,1310,.001,'aspal',asp);bidang(1424,1474,1262,1312,.001,'aspal',asp);bidang(1174,1201,1420,1452,.001,'aspal',asp);bidang(1238,1243,1310,1552-32,.001,'aspal',asp);bidang(1469,1474,1312,1480-32,.001,'aspal',asp);bidang(1197,1201,1452,1500,.001,'aspal',asp);bidang(1071,1177,331,376,.001,'aspal',asp);
 for(const[a,b]of[[1176,1201],[1238,1264],[1444,1474]])poli([[X(a),.001,Z(TJ(a)-3)],[X(b),.001,Z(TJ(b)-3)],[X(b),.001,Z(TJ(b)-32)],[X(a),.001,Z(TJ(a)-32)]],'aspal',asp);
 /* lantai parkir di bawah gedung akademik; sudut utaranya pulau rumput membulat dengan dua mulut jalan */const lt=0xcfcbc4;bidang(1076,1475,421,532,.014,'padat',lt);bidang(1124,1427,400,421,.014,'padat',lt);
 pulau([[1076,421],[1112,421,6],[1112,399,8],[1076,399,34]]);pulau([[1439,421,6],[1475,421],[1475,399,34],[1439,399,8]]);pulau([[1124,407,3],[1427,407,3],[1427,399,3],[1124,399,3]]);bidang(1076,1178,532,832,.014,'padat',lt);bidang(1373,1475,532,832,.014,'padat',lt);bidang(1076,1475,832,1176,.014,'paving',0xd9d4c9);
 for(const[a,b]of[[1079,1475]]){bidang(a,b,425,437,.02,'aspal',0x9a9b9d);bidang(a,b,458,468,.02,'aspal',0x9a9b9d)}
 for(const q of[0,1]){const m=(a,b)=>q?[M(b),M(a)]:[a,b],p=x=>q?M(x):x;bidang(...m(1119,1131),425,810,.02,'aspal',0x9a9b9d);bidang(...m(1164,1176),425,810,.02,'aspal',0x9a9b9d);
  parkirMotor(...m(1086,1116),540,800,1,.42);parkirMotor(...m(1086,1116),q?880:882,q?1018:1165,1,.35);parkirMobil(...m(1132,1163),542,794,.5);
  parkirMotor(...m(1086,1118),439,456,0,.3)}
 parkirMotor(1136,1415,409,424,0,.5);parkirMotor(1136,1415,439,456,0,.45);parkirMotor(1140,1411,470,482,0,0);
 /* halaman tengah: kolam, teras makan, dan rumput */
 for(const[a,b,c,d]of[[1180,1206,532,674],[1345,1371,532,674],[1206,1262,644,674],[1289,1345,644,674]]){bidang(a,b,c,d,.03,'air',0x2c5356);halang(a,b,c,d,.6)}
 for(const[a,b,c,d]of[[1178,1181,530,676],[1370,1373,530,676],[1205,1207,530,645],[1344,1346,530,645],[1178,1263,673,676],[1288,1373,673,676],[1206,1263,643,645],[1288,1345,643,645]])kotak(X(a),X(b),0,.28,Z(c),Z(d),'batu',0xe9e4dc,'b');
 bidang(1206,1345,528,645,.03,'dek',0xd2b795);bidang(1261,1290,640,680,.02,'paving',0xe6e2d6);
 /* pohon di pulau bundar dalam kolam */for(const[px,pz]of[[1232,659],[1319,659]]){const x=X(px),z=Z(pz);tabung(x,z,1.05,1.05,0,.34,'batu',0xe6e0d8,{seg:18,ka:'pagar',ca:0xe6ecc8});for(let i=0;i<7;i++)KB.tanamanHias(x+Math.sin(i*.9)*.72,z+Math.cos(i*.9)*.72,.33,i%2*3,.45,i);KB.pohonDi.push([x,z,0,.6,1,.3])}
 for(const[x,z]of[[1192,560],[1194,625],[1358,580],[1360,650]]){cincin(X(x),Z(z),0,.55,.05,'padat',0x5c8a45,9);cincin(X(x)+.9,Z(z)+.6,0,.38,.05,'padat',0x74a054,8);tabung(X(x)+.3,Z(z)+.2,.02,.16,.05,.3,'padat',0xe9a7bd,{seg:6})}
 bidang(1179,1372,677,822,.02,'rumput',0xa9bd8a);for(const[a,b]of[[1179,1186],[1365,1372]])semak(a,b,700,800,.5);bidang(1213,1338,812,824,.028,'karpet',0x4a5a66);
 /* asrama: pelataran, taman kebugaran, dan MEP */
 bidang(1060,1272,153,288,.014,'paving',0xd9d4c9);bidang(1338,1480,94,358,.014,'paving',0xd9d4c9);bidang(1221,1350,288,302,.014,'paving',0xd9d4c9);bidang(1218,1240,286,372,.016,'paving',0xd9d4c9);bidang(1332,1352,300,372,.016,'paving',0xd9d4c9);
 pulau([[1237,302,6],[1331,302,6],[1331,350,6],[1237,350,6]]);bidang(1246,1322,310,342,.135,'karpet',0x8a5a48);
 {const c=0x2f7a78,k=0xc6dc1d,f=(px,pz,g)=>{const x=X(px),z=Z(pz);g(x,z);KB.tembok(x-.7,x+.7,z-.5,z+.5,0,1.6)};
  f(1256,318,(x,z)=>{for(const s of[-1,1])kotak(x+s-.05,x+s+.05,.13,2.4,z-.05,z+.05,'padat',c,'b');kotak(x-1,x+1,2.32,2.4,z-.04,z+.04,'padat',k)});f(1284,318,(x,z)=>{for(const s of[-.6,.6])for(const t of[-.3,.3])kotak(x+s-.04,x+s+.04,.13,1.2,z+t-.04,z+t+.04,'padat',c,'b');for(const t of[-.3,.3])kotak(x-.7,x+.7,1.15,1.22,z+t-.04,z+t+.04,'padat',k)});
  f(1312,318,(x,z)=>{kotak(x-.06,x+.06,.13,1.5,z-.06,z+.06,'padat',c,'b');kotak(x-.5,x+.5,1.4,1.48,z-.04,z+.04,'padat',k);for(const s of[-.3,.3])kotak(x+s-.12,x+s+.12,.3,.36,z-.3,z+.3,'padat',0x333333)});f(1270,336,(x,z)=>kotak(x-.8,x+.8,.45,.55,z-.2,z+.2,'dek',0xc78f5a));f(1300,336,(x,z)=>kotak(x-.8,x+.8,.45,.55,z-.2,z+.2,'dek',0xc78f5a))}
 /* depan: pulau rektorat, pulau kanopi, halaman upacara */
 pulau([[1080,1392,22],[1196,1392,22],[1196,1336,10],[1080,1380,4]]);bidang(1080,1176,1214,1380,.014,'paving',0xd9d4c9);bidang(1176,1212,1264,1330,.014,'paving',0xd9d4c9);pulau([[1178,1262,4],[1200,1262,4],[1200,1222,8],[1178,1222,4]]);
 bidang(1180,1371,1150,1178,.018,'ubin',0xd9d4c9);pulau([[1240,1234,5],[1430,1234,5],[1430,1222,5],[1240,1222,5]]);
 pulau([[1242,1446,14],[1470,1409,14],[1470,1262,40],[1258,1262,40],[1242,1290,20]]);
 poli([[X(1262),.135,Z(1408)],[X(1450),.135,Z(1378)],[X(1450),.135,Z(1284)],[X(1262),.135,Z(1284)]],'rumput',0xb2c494);
 {const a=[[1262,1408],[1450,1378],[1450,1284],[1262,1284]];a.forEach((p,i)=>{const q=a[(i+1)%4];lin(X(p[0]),Z(p[1]),X(q[0]),Z(q[1]),1.1,.142,0xd2cec4)})}
 {const x=X(1356),z=Z(1276);tabung(x,z,1,1,.12,.45,'padat',0xd9d6ce,{seg:16});tabung(x,z,.07,.07,.45,10.5,'padat',0xe8e8e8,{seg:8});poli([[x+.07,9.3,z],[x+2.3,9.3,z],[x+2.3,10,z],[x+.07,10,z]],'padat',0xc8102e,0,1);poli([[x+.07,8.6,z],[x+2.3,8.6,z],[x+2.3,9.3,z],[x+.07,9.3,z]],'padat',0xffffff,0,1);KB.tembok(x-1,x+1,z-1,z+1,0,2)}
 /* papan nama di tepi halaman depan */{const x=X(1296),z=Z(1428),r=.16;kotak(x-6,x+6,.1,.5,z-.35,z+.35,'padat',0xb7b4ae,'b');KB.logo(x+.4,1.7,z+.1,9.5,0);KB.tembok(x-6,x+6,z-.4,z+.4,0,1.5)}
 /* rumput di luar batas lahan sampai tepi jalan, dengan trotoar */pulau([[1242,1452,10],[1470,1415,10],[1470,TJ(1470)-10,16],[1242,TJ(1242)-10,16]]);pulau([[1050,1430,30],[1198,1430,20],[1198,TJ(1198)-10,16],[1050,TJ(1050)-10,10]]);
 gerbang(1219,1448,-1);gerbang(1492,1420,-1);
 /* tembok keliling barat, utara, timur */const w=(a,b)=>{const p=[X(a[0]),Z(a[1])],q=[X(b[0]),Z(b[1])];poli([[p[0],-.1,p[1]],[q[0],-.1,q[1]],[q[0],2.1,q[1]],[p[0],2.1,p[1]]],'padat',0xd2cec6,0,1);batang([p[0],2.1,p[1]],[q[0],2.1,q[1]],.24,'padat',0x6b625a)};w([1044,1484],[1044,135]);w([1044,135],[1503,49]);w([1503,49],[1512,1408]);
 /* taman: bedeng tanaman hias di pulau, tepi halaman, tepi kolam, dan kaki gedung */
 hijau(1243,1427,1228,1228,1.4);hijau(1262,1452,1412.5,1382.5,1.3);hijau(1453.5,1453.5,1376,1296);hijau(1259,1259,1404,1294);hijau(1088,1190,1386,1386,1.3);hijau(1191,1191,1340,1380);hijau(1180.5,1180.5,1226,1258,.6);hijau(1197.5,1197.5,1226,1258,.6);
 hijau(1246,1466,1461,1424,1.6);hijau(1056,1194,1437,1437,1.4);hijau(1240,1328,305,305);hijau(1240,1328,347,347);hijau(1047.2,1047.2,1376,300,.7);hijau(1508.6,1504.6,1250,380,.7);
 bedeng(1056,1056,150,280,18,[0,2,3],.9,0);bedeng(1280,1330,110,110,9,[2,0],.9,0);bedeng(1484,1484,110,340,26,[0,3,2],.85,0);bedeng(1200,1236,818,818,6,[2,0],.8,.02);bedeng(1316,1350,818,818,6,[2,0],.8,.02);
 /* pohon */const P=KB.pohonDi,j=(px,pz,t,s)=>P.push([X(px),Z(pz),t,s*(.88+acak()*.24),acak()*6,0]);
 for(let z=430;z<1400;z+=62){j(1047.5,z,1,.78);j(1507,z+20,1,.78)}for(let x=1064;x<1500;x+=44)if(Math.abs(x-1409)>75)j(x,153-(x-1044)*.174,1,.75);for(const[a,b]of[[1300,120],[1310,170],[1296,215],[1312,255],[1052,190],[1054,260],[1050,320],[1494,130],[1494,200],[1494,270],[1494,330],[1060,372],[1488,372]])j(a,b,1,.72);
 for(const[a,b]of[[1188,712],[1189,752],[1188,792],[1363,712],[1362,752],[1363,792]])j(a,b,0,.62);for(const[a,b]of[[1250,1228],[1300,1228],[1350,1228],[1395,1228],[1422,1228],[1190,1232],[1190,1254],[1190,1350],[1186,1382],[1140,1387],[1095,1387]])j(a,b,0,.55);
 for(const[a,b]of[[1256,1425],[1300,1420],[1400,1402],[1458,1392],[1458,1300],[1254,1300],[1262,1275],[1070,1450],[1105,1470],[1150,1455],[1180,1475],[1075,1500],[1130,1500],[1252,1482],[1352,1466],[1400,1460],[1440,1440]])j(a,b,0,.7);
 /* rumah dan jalan sekitar menurut OpenStreetMap; tinggi dan warna atap perkiraan */
 const at=[0xa5583f,0x8f4a38,0xb56a4c,0x7c7f86,0x9c9186,0x6f86a8],D=window.KB_SEKITAR||{rumah:[],jalan:[]};
 D.jalan.forEach(([w,q],n)=>{for(let i=1;i<q.length;i++)lin(q[i-1][0],q[i-1][1],q[i][0],q[i][1],w,-.055+n*.0003,0x85868a)});
 for(const[x,z,w,d,a]of D.rumah){const co=Math.cos(a),si=Math.sin(a),panjang=w>=d,l=(panjang?w:d)/2,m=(panjang?d:w)/2,R=(u,y,v)=>{const p=panjang?u:v,q=panjang?v:u;return[x+p*co-q*si,y,z+p*si+q*co]},besar=w*d>260,h=besar?7:3+acak()*.6,y=h+Math.min(3,m*.55),c=at[acak()*6|0],t=[0xd9d3c8,0xcfd6cf,0xe0d3b8,0xc9ccd2][acak()*4|0],e=.4;
  const sisi=P=>poli(panjang?P:P.slice().reverse(),'padat',t),atap=P=>poli(panjang?P:P.slice().reverse(),'atap',c);
  sisi([R(-l,-.1,m),R(l,-.1,m),R(l,h,m),R(-l,h,m)]);sisi([R(l,-.1,-m),R(-l,-.1,-m),R(-l,h,-m),R(l,h,-m)]);
  sisi([R(l,-.1,m),R(l,-.1,-m),R(l,h,-m),R(l,y-.05,0),R(l,h,m)]);sisi([R(-l,-.1,-m),R(-l,-.1,m),R(-l,h,m),R(-l,y-.05,0),R(-l,h,-m)]);
  atap([R(-l-e,h-.15,m+e),R(l+e,h-.15,m+e),R(l+e,y,0),R(-l-e,y,0)]);atap([R(l+e,h-.15,-m-e),R(-l-e,h-.15,-m-e),R(-l-e,y,0),R(l+e,y,0)])}
 const kosong=(x,z)=>!D.rumah.some(r=>Math.hypot(x-r[0],z-r[1])<Math.max(r[2],r[3])/2+3)&&!D.jalan.some(([,q])=>q.some((p,i)=>{if(!i)return false;const o=q[i-1],dx=p[0]-o[0],dz=p[1]-o[1],t=Math.max(0,Math.min(1,((x-o[0])*dx+(z-o[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-o[0]-dx*t,z-o[1]-dz*t)<4.5}));
 /* barat padang rumput dengan sedikit pohon, timur permukiman rimbun, tepi saluran berpohon (menurut citra satelit) */
 for(const[a,b,c,d,n]of[[-130,-46,-140,95,9],[50,170,-190,70,46],[-60,60,-230,-135,20],[-100,-70,-60,-30,6]])for(let i=0;i<n;i++){const x=a+acak()*(b-a),z=c+acak()*(d-c);if(kosong(x,z)&&z<Z(TJ(x/.163+1275))-6)P.push([x,z,1,.7+acak()*.6,acak()*6,0])}
 for(let p=300;p<2300;p+=58)if(acak()<.75&&(p<1000||p>1560))P.push([X(p),Z(TJ(p)+50),1,.55+acak()*.25,acak()*6,0])};
KB.tanam=()=>{for(const p of KB.pohonDi){KB.pohon(...p);const y=p[5]||0;if(Math.abs(p[0])<45)KB.tembok(p[0]-.18,p[0]+.18,p[1]-.18,p[1]+.18,y,y+3)}};
})();
