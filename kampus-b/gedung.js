/* AVATAR · Kampus B — bagian luar semua gedung menurut masterplan 27.10.2026 (perspektif hal. 13-28, denah hal. 33-37).
   Muka gedung hanya digambar dari sisi luar. Dari dalam, muka itu tidak tampak, sehingga jendela interior memperlihatkan pemandangan. */
(function(){
const{X,Z,kotak,poli,sisi,batang,tulis,H,ATAP,HA,M}=KB,PI=Math.PI;
const C=KB.WARNA={atap:0x948c83,bawahAtap:0x6d625a,hitam:0x2f2c2a,kayu:0x94714f,kayuTua:0x7d6a5c,coklat:0x9b8a7f,putih:0xf6f5f3,krem:0xe6dccd,abu:0xc2c0be,abuTua:0x99938e,mauve:0xeae0dc,tan:0xc79a63,dak:0xd6c5b2,beton:0xd0ccc7,kolom:0xa29386,seng:0xb6b6b8,panel:0xcfcdcb,selubung:0xb3aea7,lantai:0xd4d0c8};

/* dinding datar menghadap arah S, U, T, atau B dari a sampai b, berlubang di tempat pintu.
   n = jumlah bentang tekstur; bolong = lubang tambahan [u0,u1,y0,y1] */
KB.dinding=(arah,garis,a,b,y0,y1,k,c,o={})=>{KB.lingkar(arah==='S'||arah==='U'?[[a,y0,garis],[b,y0,garis],[b,y1,garis],[a,y1,garis]]:[[garis,y0,a],[garis,y0,b],[garis,y1,b],[garis,y1,a]]);const sb=arah==='S'||arah==='U'?'x':'z',L=(o.bolong||[]).slice();
 if(o.pintu!==false)for(const d of KB.lubangPada(sb,garis,a,b,y0,y1))L.push([d.u-d.w/2,d.u+d.w/2,d.y,d.y+d.h]);
 const balik=arah==='U'||arah==='T',P=(u,y)=>sb==='x'?[u,y,garis]:[garis,y,u],uv=o.n?(u,y)=>[(balik?b-u:u-a)/(b-a)*o.n,(y-y0)/(y1-y0)]:null;
 const isi=(u0,u1,v0,v1)=>{const q=balik?[[u1,v0],[u0,v0],[u0,v1],[u1,v1]]:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];poli(q.map(p=>P(...p)),k,c,uv&&q.map(p=>uv(...p)))};
 if(!L.length)return isi(a,b,y0,y1);
 const urut=S=>[...new Set(S.map(v=>+v.toFixed(3)))].sort((p,q)=>p-q),us=urut([a,b,...L.flatMap(l=>[l[0],l[1]]).filter(u=>u>a&&u<b)]),vs=urut([y0,y1,...L.flatMap(l=>[l[2],l[3]]).filter(v=>v>y0&&v<y1)]);
 for(let j=0;j<vs.length-1;j++){let m=null;for(let i=0;i<us.length-1;i++){const u=(us[i]+us[i+1])/2,v=(vs[j]+vs[j+1])/2,kosong=L.some(l=>u>l[0]&&u<l[1]&&v>l[2]&&v<l[3]);if(kosong){if(m!==null)isi(m,us[i],vs[j],vs[j+1]);m=null}else if(m===null)m=us[i]}if(m!==null)isi(m,us[us.length-1],vs[j],vs[j+1])}};
const D=KB.dinding;
/* bidang datar berlubang di tempat ruang tangga. atas = menghadap ke atas */
KB.berlubang=(x0,x1,z0,z1,y,k,c,atas=true)=>{const L=KB.TANGGA.filter(t=>t.ys[0]-.5<y&&y<t.ys[t.ys.length-1]+3&&t.r[0]<x1-.05&&t.r[1]>x0+.05&&t.r[2]<z1-.05&&t.r[3]>z0+.05).map(t=>t.r),P=(a,b,e,f)=>{const q=[[a,y,f],[b,y,f],[b,y,e],[a,y,e]];poli(atas?q:q.reverse(),k,c)};if(!L.length)return P(x0,x1,z0,z1);
 const zs=[...new Set([z0,z1,...L.flatMap(r=>[r[2],r[3]]).filter(v=>v>z0&&v<z1)])].sort((a,b)=>a-b);for(let i=0;i<zs.length-1;i++){const m=(zs[i]+zs[i+1])/2;let u=x0;for(const r of L.filter(r=>r[2]<m&&r[3]>m).sort((a,b)=>a[0]-b[0])){if(r[0]-u>.03)P(u,r[0],zs[i],zs[i+1]);u=Math.max(u,r[1])}if(x1-u>.03)P(u,x1,zs[i],zs[i+1])}};
const plat=(a,b,c,d,y,t,col,ca)=>{kotak(X(a),X(b),y-t,y,Z(c),Z(d),'padat',col,'ab');KB.berlubang(X(a),X(b),Z(c),Z(d),y-t,'padat',col===C.coklat?0xcfc3ba:col,false);KB.berlubang(X(a),X(b),Z(c),Z(d),y,'ubin',ca===undefined?C.lantai:ca)};
const kolom=(x,z,y0,y1,w=.35,c=C.kolom)=>{kotak(x-w,x+w,y0,y1,z-w,z+w,w>.3?'susur':'padat',c===C.kolom&&w>.3?0xbcaa9b:c,'ab');KB.tembok(x-w,x+w,z-w,z+w,y0,y1)};
/* pagar: sumbu mengikuti sisi panjang */
const pagar=(x0,x1,z0,z1,y,k='padat',c=C.putih,t=1.05)=>kotak(x0,x1,y,y+t,z0,z1,k,c,'b');
const jeruji=(x0,x1,z0,z1,y)=>{const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),n=Math.round(L/.5),s=Math.abs(dx)>Math.abs(dz);kotak(x0-(s?0:.04),x1+(s?0:.04),y+.98,y+1.05,z0-(s?.04:0),z1+(s?.04:0),'padat',C.hitam);for(let i=0;i<=n;i++){const x=x0+dx*i/n,z=z0+dz*i/n;poli(s?[[x-.03,y,z],[x+.03,y,z],[x+.03,y+1,z],[x-.03,y+1,z]]:[[x,y,z-.03],[x,y,z+.03],[x,y+1,z+.03],[x,y+1,z-.03]],'padat',C.hitam,0,1)}};
const tanam=(x0,x1,z0,z1,y)=>{kotak(x0,x1,y,y+.45,z0,z1,'padat',C.abu,'b');kotak(x0+.05,x1-.05,y+.45,y+1.05,z0+.05,z1-.05,'pagar',0xffffff,'b')};
function dak(a,b,c,d,y,col=C.dak,t=.35){const x0=X(a),x1=X(b),z0=Z(c),z1=Z(d);poli([[x0,y+.02,z1],[x1,y+.02,z1],[x1,y+.02,z0],[x0,y+.02,z0]],'dek',col);for(const q of[[x0,x1,z1-.2,z1],[x0,x1,z0,z0+.2],[x0,x0+.2,z0,z1],[x1-.2,x1,z0,z1]]){kotak(q[0],q[1],y-.3,y+t,q[2],q[3],'padat',C.putih,'b');kotak(q[0],q[1],y+t,y+1.1,q[2],q[3],'bening',0x8f9294,'ab')}}
/* inti tangga dan lift: empat muka berpanel, pintu berlubang */
function inti(a,b,c,d,y1,k,col,o={}){const x0=X(a),x1=X(b),z0=Z(c),z1=Z(d),y0=o.y0||0;for(const[s,g,p,q]of[['S',z1,x0,x1],['U',z0,x0,x1],['T',x1,z0,z1],['B',x0,z0,z1]])if(!(o.lewat||'').includes(s))D(s,g,p,q,y0,y1,k,col);if(o.tutup!==false)poli([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],'padat',C.beton);
 if(o.anyam){const[s,u,w]=o.anyam,F=s==='T'?sisi('T',x1,z1):s==='B'?sisi('B',x0,z0):s==='U'?sisi('U',z0,x1):sisi('S',z1,x0);F.k(u,u+w,1.2,y1-.2,0,.22,'cevron',0xffffff);for(const v of[u-.24,u+w])F.k(v,v+.24,.6,y1+.35,0,.6,'padat',C.kolom)}}

/* ---------- atap bangsal: tritisan lebar landai, lalu pelana tinggi dengan ujung berkisi ----------
   o = tepi luar [x0,x1,z0,z1], i = pangkal pelana, bubungan memanjang ke arah z */
function atapMelayu(o,i,y0,y1,yr){const q=(...p)=>{poli(p,'atap',C.atap);KB.lingkar(p)},xm=(i[0]+i[1])/2,zu=i[2]-.9,zs=i[3]+.9,t=.22;
 q([o[0],y0,o[3]],[o[1],y0,o[3]],[i[1],y1,i[3]],[i[0],y1,i[3]]);q([o[1],y0,o[2]],[o[0],y0,o[2]],[i[0],y1,i[2]],[i[1],y1,i[2]]);q([o[1],y0,o[3]],[o[1],y0,o[2]],[i[1],y1,i[2]],[i[1],y1,i[3]]);q([o[0],y0,o[2]],[o[0],y0,o[3]],[i[0],y1,i[3]],[i[0],y1,i[2]]);
 kotak(o[0],o[1],y0-t,y0,o[2],o[3],'padat',C.bawahAtap,'ab');poli([[o[0],y0-t,o[2]],[o[1],y0-t,o[2]],[o[1],y0-t,o[3]],[o[0],y0-t,o[3]]],'susur',0xf7ece0);
 q([i[1]+.2,y1-.1,zs],[i[1]+.2,y1-.1,zu],[xm,yr,zu],[xm,yr,zs]);q([i[0]-.2,y1-.1,zu],[i[0]-.2,y1-.1,zs],[xm,yr,zs],[xm,yr,zu]);
 q([i[1]+.2,y1-.25,zu],[i[1]+.2,y1-.25,zs],[xm,yr-.18,zs],[xm,yr-.18,zu]);q([i[0]-.2,y1-.25,zs],[i[0]-.2,y1-.25,zu],[xm,yr-.18,zu],[xm,yr-.18,zs]);
 for(const[z,s]of[[i[3],1],[i[2],-1]]){const P=[[i[0]+.1,y1-.1,z],[i[1]-.1,y1-.1,z],[xm,yr-.25,z]];poli(s>0?P:P.reverse(),'kisi',0xffffff);const zz=s>0?zs:zu;for(const x of[i[0]-.2,i[1]+.2])batang([x,y1-.12,zz],[xm,yr-.02,zz],.26,'padat',C.bawahAtap)}}
/* badan tiga lantai: dasar kaca mundur, lantai 2 bersirip, lantai 3 kaca di antara kolom putih */
function badan(b2,sisiL1,sisiL3,o={}){const[a,b,c,d]=b2,x0=X(a),x1=X(b),z0=Z(c),z1=Z(d);
 for(const y of[5,9]){plat(a,b,c,d,y,.5,C.putih)}
 for(const s of'STUB'){if((o.lewat||'').includes(s))continue;const g=s==='S'?z1:s==='U'?z0:s==='T'?x1:x0,p=s==='S'||s==='U'?[x0,x1]:[z0,z1],n=Math.max(1,Math.round((p[1]-p[0])/4));
  const L0=p[1]-p[0],dp=s==='S';D(s,g,p[0],p[1],5,8.5,dp?'anyamS':'sirip',0xffffff,{n:dp?Math.round(L0/2.8):n,bolong:s==='U'&&o.jembatan?[[...o.jembatan,5,8.3]]:[]});const F=sisi(s,g,s==='U'?x1:s==='T'?z1:p[0]),L=p[1]-p[0];F.k(0,L,8.3,9.05,0,.18,'padat',C.putih);F.k(0,L,4.45,5.12,0,.3,'padat',C.putih);for(const u of[0,L-.55])F.k(u,u+.55,5,8.5,0,.3,'padat',C.putih,'ab');if(!dp)for(let i=1;i<n;i++)if(!(s==='U'&&o.jembatan&&x1-i*L/n>o.jembatan[0]&&x1-i*L/n<o.jembatan[1]))F.k(i*L/n-.06,i*L/n+.06,5,8.5,0,.24,'padat',C.abuTua,'ab')}}

/* ---------- 2. Rektorat ---------- */
function rektorat(){const L1=[X(1084),X(1174),Z(1228),Z(1364)],L3=[X(1084),X(1174),Z(1222),Z(1372)];badan([1077,1179,1216,1377],0,0,{jembatan:[X(1107),X(1132)]});
 for(const[s,g,p,q]of[['S',L1[3],L1[0],L1[1]],['T',L1[1],L1[2],L1[3]],['U',L1[2],L1[0],L1[1]]])D(s,g,p,q,0,4.5,'kaca',0xf4ebdf,{n:Math.round((q-p)/4)});for(const[p,q,k]of[[1228,1252,0],[1252,1322,1],[1322,1364,0]])D('B',L1[0],Z(p),Z(q),0,4.5,k?'batu':'kaca',k?0xd6cec6:0xf4ebdf,k?{}:{n:q-p>30?2:1});kotak(L1[1]-.02,L1[1]+.14,0,4.5,Z(1231),Z(1278),'batu',0xe0d8d0,'bl');
 for(const z of[1228,1274,1323,1374])for(const x of[1084,1131,1174])if(!(x===1084&&z>1228&&z<1330)&&!(x===1131&&z<1330))kolom(X(x),Z(z),0,4.5,.42,0x9a8674);
 lantai3(L3,'STUB');atapMelayu([X(1066),X(1191),Z(1212),Z(1390)],[X(1100),X(1158),Z(1246),Z(1357)],13,14.4,20.2);
 inti(1082,1121,1273,1322,13,'padat',C.krem,{tutup:false});
 {const F=sisi('B',X(1077),Z(1272));F.k(0,4.2,.6,12.8,0,.35,'cevron',0xffffff);for(const v of[-.2,4.2])F.k(v,v+.2,.6,12.8,0,.6,'padat',C.kolom)}
 /* serambi masuk dan tulisan */
 const a=X(1176),b=X(1210),c=Z(1268),d=Z(1326);for(const q of[[a,b,c,c+.14],[a,b,d-.14,d],[b-.14,b,c,d],[a,a+.14,c,d]])kotak(q[0],q[1],3.72,3.96,q[2],q[3],'padat',C.hitam);poli([[a,3.93,d],[b,3.93,d],[b,3.93,c],[a,3.93,c]],'bening',0x4a4a4a);for(let i=0;i<4;i++){const z=c+(d-c)*(.08+i*.28);batang([b-.5,3.95,z],[X(1179)+.2,6.6,z],.05,'padat',C.hitam)}for(let i=1;i<18;i++)kotak(a,b,3.6,3.75,c+(d-c)*i/18-.04,c+(d-c)*i/18+.04,'padat',C.hitam,'a');for(const z of[1274,1320])kolom(X(1205),Z(z),0,3.75,.16,C.hitam);
 tulis([['REKTORAT','#e8e4dc',170,128]],X(1210)+.08,4.35,Z(1297),6.4,PI/2);logo(X(1122),6.9,Z(1377)+.34,8,0);
 /* kusen kayu pintu masuk */const K=sisi('T',X(1174),Z(1300));for(const u of[-1.6,1.3])K.k(u,u+.3,0,3.2,0,.3,'mebel',0xb8935f,'b');K.k(-1.6,1.6,2.9,3.2,0,.3,'mebel',0xb8935f)}
/* logo resmi Poltekkes Kemenkes Pontianak: berkas gambar dipakai apa adanya, bagian kosong di tepinya tidak ikut ditampilkan. Dua lapis gelap di belakangnya memberi kesan huruf timbul */
let gambarLogo=null;
const logo=(x,y,z,l,r)=>{if(!gambarLogo){gambarLogo=new THREE.TextureLoader().load('kampus-b/logo-poltekkes.png');gambarLogo.encoding=THREE.sRGBEncoding;gambarLogo.anisotropy=8;gambarLogo.repeat.set(511/650,117/150);gambarLogo.offset.set(39/650,1-133/150)}
 const L=l*1.24,H=L*117/511;for(const[d,c]of[[0,0x2b4a48],[.05,0x2b4a48],[.1,0xffffff]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(L,H),new THREE.MeshBasicMaterial({map:gambarLogo,color:c,transparent:true,alphaTest:.25,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x+Math.sin(r)*d+(c===0xffffff?0:.035),y-(c===0xffffff?0:.035),z+Math.cos(r)*d);m.rotation.y=r;m.renderOrder=5;KB.tulisan.push(m)}};KB.logo=logo;
/* lantai 3: kaca mundur di antara kolom */
function lantai3(R,S){for(const s of S){const g=s==='S'?R[3]:s==='U'?R[2]:s==='T'?R[1]:R[0],p=s==='S'||s==='U'?[R[0],R[1]]:[R[2],R[3]],n=Math.max(1,Math.round((p[1]-p[0])/4));D(s,g,p[0],p[1],9,12.8,'klere',0xffffff,{n});const F=sisi(s,g,s==='U'?R[1]:s==='T'?R[3]:p[0]),L=p[1]-p[0];for(let i=0;i<=n;i++)F.k(i*L/n-.22,i*L/n+.22,9,12.8,.1,.5,'padat',C.putih,'ab')}}

/* ---------- 2 dan 3. Administrasi kiri dan kanan ---------- */
function administrasi(q){const m=(a,b)=>q?[M(b),M(a)]:[a,b],p=x=>q?M(x):x,o=q?'T':'B',i=q?'B':'T',[a,b]=m(1077,1151);
 badan([a,b,900,1172],0,0,{lewat:i+'U'});
 /* sisi yang menghadap auditorium dan teras utara: dinding polos */
 for(const y of[5,9])for(const r of KB.RUANG)if(r.zona===(q?'adt-':'adb-')+(y===5?2:3)){const g=q?r.x0:r.x1;D(i,g,r.z0,r.z1,y,y+(y===5?3.5:3.8),'padat',C.krem);D('U',r.z0,r.x0,r.x1,y,y+(y===5?3.5:3.8),'padat',C.krem);if(y===9){const lr=q?r.x1:r.x0;D(o,lr,r.z0,r.z1,9,12.8,'klere',0xffffff,{n:Math.max(1,Math.round((r.z1-r.z0)/4))})}if(r.z1<Z(1160)&&r.nama!=='Toilet')D('S',r.z1,r.x0,r.x1,y,y+3.5,'padat',C.krem);if(y===9&&r.z1>Z(1160))D('S',r.z1,r.x0,r.x1,9,12.8,'klere',0xffffff,{n:3})}
 {const F=sisi(o,X(p(o==='B'?1083:1083)),q?Z(1172):Z(900)),L=Z(1172)-Z(900);for(let k=0;k<=11;k++)F.k(k*L/11-.22,k*L/11+.22,9,12.8,.1,.5,'padat',C.putih,'ab')}
 atapMelayu([X(m(1062,1151)[0]),X(m(1062,1151)[1]),Z(901),Z(1190)],[X(m(1092,1121)[0]),X(m(1092,1121)[1]),Z(931),Z(1158)],13,14.3,18);
 /* lantai dasar: dinding ruang */
 for(const r of KB.RUANG)if(r.zona===(q?'adt-1':'adb-1')&&r.lt===1){const kc=r.kaca;for(const[s,g,u,v]of[['S',r.z1,r.x0,r.x1],['U',r.z0,r.x0,r.x1],['T',r.x1,r.z0,r.z1],['B',r.x0,r.z0,r.z1]])D(s,g,u,v,0,4.5,kc.includes(s)?'kaca':r.jendela.includes(s)?'jendela':'batu',kc.includes(s)?0xe3d3b5:r.jendela.includes(s)?0xe9ddd0:0xddd3ca,{n:kc.includes(s)||r.jendela.includes(s)?Math.max(1,Math.round((v-u)/4)):0})}
 for(let k=0;k<7;k++){const z=Z(871+k*49.1);if(q&&k>2&&k<6)continue;kolom(X(p(1084)),z,0,4.5,.4)}
 /* kisi roster di teras utara */for(const y of[5,9]){const g=X(p(1077));if(q)D('T',g+.02,Z(900),Z(925),y,y+3.3,'roster',0xffffff);else D('B',g-.02,Z(900),Z(925),y,y+3.3,'roster',0xffffff)}
 if(q){inti(1424,1469,1023,1067,13,'padat',C.krem,{tutup:false,lewat:'B'});D('B',X(1424),Z(1023),Z(1046),0,13,'padat',C.krem);D('B',X(1424),Z(1046),Z(1067),4.5,13,'padat',C.krem);KB.tembok(X(1469),X(1474.5),Z(1040),Z(1067),0,13);{const F=sisi('T',X(1474),Z(1066));F.k(0,4.2,.6,12.8,0,.35,'cevron',0xffffff);for(const v of[-.2,4.2])F.k(v,v+.2,.6,12.8,0,.6,'padat',C.kolom)}}
 else{/* jembatan ke rektorat */for(const y of[5,9]){plat(1106,1133,1171,1217,y,.45,C.coklat);for(const x of[1106.5,1132.5])tanam(X(x)-.3,X(x)+.3,Z(1172),Z(1216),y)}kotak(X(1104),X(1135),12.6,12.8,Z(1172),Z(1216),'padat',C.kolom)}
 /* selasar dari gedung akademik */const[wa,wb]=m(1133,1150);for(const y of[5,9]){plat(wa,wb,875,q?1069:949,y,.45,C.coklat);tanam(X(p(1132))-.3,X(p(1132))+.3,Z(876),Z(899),y);if(q)jeruji(X(1401),X(1401),Z(876),Z(1068),y);else jeruji(X(1150.5),X(1150.5),Z(876),Z(948),y)}}

/* ---------- 1. Auditorium ---------- */
function auditorium(){const xa=X(1151),xb=X(1400),xc=X(1200),xd=X(1351),zu=Z(825),zk=Z(874),zl=Z(1139),zs=Z(1176),T1=13.6,T2=14.8,w='panel',c=C.panel;
 /* dinding badan lebar, dinding menara utara dan selatan */
 for(const[s,g,p,q,y0]of[['B',xa,zk,Z(1172),4.5],['T',xb,zk,Z(1172),4.5],['U',zk,xa,xc,4.5],['U',zk,xd,xb,4.5],['B',xc,zu,zk,0],['T',xd,zu,zk,0]])D(s,g,p,q,y0,T1,w,c);
 D('U',zu,xc,xd,0,T2,w,c);{const a=X(1212),b=X(1339);D('U',zu-.12,a,b,0,12.6,'panjat',0xffffff,{n:1,pintu:false});for(const x of[a-.3,b+.05])kotak(x,x+.25,0,13.4,zu-.35,zu,'padat',C.abuTua);kotak(a-.3,b+.3,13.2,13.45,zu-1.1,zu,'padat',C.abuTua);for(let i=0;i<=6;i++){const x=a+(b-a)*i/6;kotak(x-.06,x+.06,13.05,13.2,zu-1.05,zu,'padat',C.abuTua)}}
 for(const s of[0,1]){const m=(a,b)=>s?[M(b),M(a)]:[a,b];const[a,b]=m(1151,1201);D('S',Z(1172),X(a),X(b),4.5,T1-1,w,c);
  /* atap samping dan lantai bawah tribun */poli([[X(a),T1-1,Z(1172)],[X(b),T1-1,Z(1172)],[X(b),T1-1,zl],[X(a),T1-1,zl]],'padat',C.seng);KB.berlubang(X(a),X(b),zk,Z(1172),4.45,'padat',C.beton,false);D('S',zl,X(a),X(b),T1-1,T1,w,c)}
 /* atap pelana landai dengan bibir */const xm=(xa+xb)/2,ym=T2+.5,q=(...p)=>poli(p,'padat',C.seng);
 for(const[a,b,e,f]of[[xa,xm,zk,zl],[xm,xb,zk,zl]]){const l=a===xa,ya=l?T1+.1:ym,yb=l?ym:T1+.1;q([a,ya,f],[b,yb,f],[b,yb,e],[a,ya,e])}
 for(const[e,f]of[[zu,zk],[zl,zs+.6]]){const y=T1+.1+(ym-T1-.1)*(xc-xa)/(xm-xa);q([xc,y,f],[xm,ym,f],[xm,ym,e],[xc,y,e]);q([xm,ym,f],[xd,y,f],[xd,y,e],[xm,ym,e]);poli([[xd,T1,e],[xc,T1,e],[xc,y,e],[xm,ym,e],[xd,y,e]],'padat',c)}
 for(const[a,b,e,f]of[[xa,xc,zk,zk+.35],[xd,xb,zk,zk+.35],[xa,xc,zl-.35,zl],[xd,xb,zl-.35,zl],[xa,xa+.35,zk,zl],[xb-.35,xb,zk,zl],[xc,xc+.35,zu,zk],[xd-.35,xd,zu,zk]])kotak(a,b,T1,T1+.75,e,f,'padat',C.beton,'b');
 /* muka depan: tujuh pilah kayu yang melebar ke atas dan maju, dengan pita tulisan */
 const x0=xc-.8,LB=xd-xc+1.6,uj=1,W=(LB-2*uj)/6,prof=[[4.9,.2],[6.2,2],[7.6,3.1],[8.6,3.45],[15.6,4.3]];D('S',zs,xc,xd,4.5,T2,'padat',C.coklat,{pintu:false});
 for(let k=0;k<4;k++){const[ya,da]=prof[k],[yb0,db]=prof[k+1],yb=k===3?15.1:yb0;poli([[x0+.3,ya,zs+da-.28],[x0+LB-.3,ya,zs+da-.28],[x0+LB-.3,yb,zs+db-.28],[x0+.3,yb,zs+db-.28]],'padat',0xe9e6e1)}
 for(let i=0;i<8;i++){const a=(i?x0+uj+(i-1)*W:x0)+.16,b=x0+(i===7?LB:uj+i*W)-.16,top=15.4+Math.abs(i-3.5)*.17,wu=(b-a)/4;for(let k=0;k<4;k++){const[ya,da]=prof[k],[yb0,db]=prof[k+1],yb=k===3?top:yb0;for(const x of[a,b])KB.lingkar([[x,ya,zs+da],[x,yb,zs+db]]);if(k===3)KB.lingkar([[a,top,zs+db],[b,top,zs+db]]);poli([[a,ya,zs+da],[b,ya,zs+da],[b,yb,zs+db],[a,yb,zs+db]],'bilah',0xf3e9dd,[[0,ya/4],[wu,ya/4],[wu,yb/4],[0,yb/4]]);
   for(const[x,s]of[[a,-1],[b,1]]){const P=[[x,ya,zs+da-.5],[x,ya,zs+da],[x,yb,zs+db],[x,yb,zs+db-.5]];poli(s<0?P:P.reverse(),'padat',0xb39b84)}}poli([[a,top,zs+4.3],[b,top,zs+4.3],[b,top,zs+3.7],[a,top,zs+3.7]],'padat',0xb39b84);poli([[b,8,zs+3],[a,8,zs+3],[a,top,zs+3.7],[b,top,zs+3.7]],'padat',C.coklat)}
 for(const[x,s]of[[x0+.2,-1],[x0+LB-.2,1]]){const P=[[x,4.9,zs],[x,4.9,zs+.2],[x,6.2,zs+2],[x,7.6,zs+3.1],[x,8.6,zs+3.45],[x,15.3,zs+4],[x,15.3,zs]];poli(s<0?P:P.reverse(),'bilah',0xdfd3c5)}
 poli([[x0,14.6,zs+3.8],[x0+LB,14.6,zs+3.8],[x0+LB,14.6,zs],[x0,14.6,zs]],'padat',C.seng);
 kotak(X(1229),X(1322),8.75,9.95,zs+3.2,zs+3.85,'padat',0xb3aca6);tulis([['AUDITORIUM','#ffffff',170,128]],X(1275.5),9.35,zs+3.9,8.5,0);
 /* lantai dasar: kaca lobi, dinding batu, kisi */
 D('S',Z(1152),xc,xd,0,4.5,'kaca',0xe3d3b5,{n:6});for(const[a,b]of[[1201,1240],[1311,1350]]){kotak(X(a),X(b),.1,3.6,Z(1152)+.25,Z(1152)+.33,'padat',C.kolom,'b');sisi('S',Z(1152)+.35,X(a)).q(0,X(b)-X(a),.1,3.6,0,'terali',0xffffff,2);KB.tembok(X(a),X(b),Z(1152)+.2,Z(1152)+.35,0,3.6)}
 for(const[a,b]of[[1181,1200.5],[1350.5,1370]]){inti(a,b,1117,1168,7.2,'batu',0xe0d8d0,{tutup:false,lewat:''})}
 for(const r of KB.RUANG)if(r.zona==='aud-1'&&/Koridor|Toilet|Gudang|EO|VIP/.test(r.nama))for(const[s,g,u,v]of[['S',r.z1,r.x0,r.x1],['U',r.z0,r.x0,r.x1],['T',r.x1,r.z0,r.z1],['B',r.x0,r.z0,r.z1]])if(s==='U'&&r.z0<Z(975)||r.x0<X(1134)&&s==='B'||r.x1>X(1417)&&s==='T'||s==='S'&&/Gudang/.test(r.nama))D(s,g,u,v,0,4.5,'padat',C.krem);
 for(const x of[1201,1250,1301,1350])kolom(X(x),Z(1166),0,4.6,.45,0xc3b09d);
 /* kusen kayu pintu masuk */{const K=sisi('S',Z(1152),X(1275.5));for(const u of[-4.7,4.4])K.k(u,u+.3,0,3.25,0,.35,'mebel',0xb8935f,'b');K.k(-4.7,4.7,2.95,3.25,0,.35,'mebel',0xb8935f)}
 /* sayap depan: pilar kayu dan roster di sebelah gedung administrasi */for(const s of[0,1]){const F=sisi('S',Z(1172),X(s?1350:1151)),L=X(1201)-X(1151),v=(a,b)=>s?[L-b,L-a]:[a,b];F.k(...v(.6,3.4),4.6,T1-1.2,0,.1,'roster',0xffffff);for(const q of[[.1,.6],[3.4,3.9]])F.k(...v(...q),0,T1-1,0,.4,'padat',0xc3b09d,'b');F.k(...v(0,L),T1-1.1,T1-.85,0,.5,'padat',C.abu)}
 /* kanopi masuk */const a=X(1190),b=X(1361),e=Z(1172),f=Z(1238);kotak(a,b,4.35,4.6,f-1.4,f,'padat',C.hitam);kotak(a,a+1.4,4.35,4.6,e,f,'padat',C.hitam);kotak(b-1.4,b,4.35,4.6,e,f,'padat',C.hitam);for(let i=0;i<=22;i++){const x=a+1.4+(b-a-2.8)*i/22;kotak(x-.06,x+.06,4.2,4.5,e,f-1.4,'padat',C.kolom,'us')}for(const z of[1189,1206])kotak(a+1.4,b-1.4,4.32,4.5,Z(z)-.08,Z(z)+.08,'padat',C.kolom,'lt');
 poli([[a+1.4,4.56,f-1.4],[b-1.4,4.56,f-1.4],[b-1.4,4.56,e],[a+1.4,4.56,e]],'bening',0xdfe6e6);for(const x of[1203,1250,1301,1348]){kolom(X(x),Z(1227),0,4.35,.26,0xc3b09d);kotak(X(x)-.42,X(x)+.42,0,3.2,Z(1227)-.42,Z(1227)+.42,'kayu',0xe0cfbd,'b')}}

/* ---------- 4 dan 5. Akademik dan Fasilitas Penunjang ---------- */
/* muka luar: jendela menerus, bibir putih, pagar tipis */
function mukaLuar(s,g,p,q,y,n){const e=s==='U'?.84:0;D(s,g,p,q,y,y+4,'jendela',0xffffff,{n});const F=sisi(s,g,s==='U'?q:s==='T'?q:p),L=q-p,m=Math.max(1,Math.round(L/6)),bibir=v=>{F.k(-e,L+e,v-.36,v+.04,0,1,'padat',C.putih);F.k(-e,L+e,v-.62,v-.42,0,.8,'padat',C.abu,'a')},jala=(v,t)=>{F.p([[-e,v,.95],[L+e,v,.95],[L+e,v+t,.95],[-e,v+t,.95]],'jala',0xffffff);F.k(-e,L+e,v+t,v+t+.06,.91,.99,'padat',C.abuTua,'b')};bibir(y);jala(y,1);
 for(let i=0;i<=m;i++){const u=Math.min(L-.2,Math.max(.02,i*L/m-.09));F.k(u,u+.18,y,y+3.4,.7,.88,'padat',C.putih,'ab')}
 /* unit luar pendingin udara di balik pagar jala */for(let i=0;i<n;i++)for(const e of[.28,.66]){const u=(i+e)*L/n;F.k(u,u+.8,y+.08,y+.68,.3,.62,'padat',0xdadada,'b')}
 if(y===17){bibir(ATAP);jala(ATAP,1)}}
/* pita kisi di tritisan: petak-petak terang di sepanjang tepi rendah atap */
function tritisan(P){const L=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),l=Math.hypot(P[1][0]-P[0][0],P[1][2]-P[0][2]),t=1.9/Math.hypot(...P[3].map((v,i)=>v-P[0][i]).slice(0,2),P[3][2]-P[0][2]),n=Math.max(1,Math.round(l/4)),T=(u,v,h)=>{const p=L(L(P[0],P[1],u),L(P[3],P[2],u),v);return[p[0],p[1]+h,p[2]]},Q=(a,b,c,d,h,k,w)=>poli([T(a,c,h),T(b,c,h),T(b,d,h),T(a,d,h)],k,w);Q(0,1,t*.12,t,.04,'padat',0x5a504a);for(let i=0;i<n;i++)Q((i+.03)/n,(i+.97)/n,t*.18,t*.94,.08,'atap',0xc9bdb1)}
function akademik(){
 for(const y of[...H.slice(1),ATAP]){const at=y===ATAP;for(const[a,b,c,d]of[[1081,1470,433,530],[1081,1177,530,875],[1374,1470,530,875]])at?kotak(X(a),X(b),y-.4,y,Z(c),Z(d),'padat',C.coklat):plat(a,b,c,d,y,.45,C.coklat)}
 for(const q of[0,1]){const m=(a,b)=>q?[M(b),M(a)]:[a,b],p=x=>q?M(x):x,o=q?'T':'B',i=q?'B':'T';
  for(const y of H.slice(1)){const at=y===17;mukaLuar(o,X(p(1082)),Z(533),Z(779),y,10);
   D(i,X(p(1159)),Z(533),Z(779),y,y+3.6,'jendela',at?0xb09684:0xe3d0c1,{n:10});D('S',Z(779),...m(1082,1159).map(X),y,y+3.6,'kayu',0xd8c8b8);
   if(q)for(const s of'SUB'){const r=[X(1415),X(1469),Z(849),Z(874)];D(s,s==='S'?r[3]:s==='U'?r[2]:s==='T'?r[1]:r[0],...(s==='S'||s==='U'?[r[0],r[1]]:[r[2],r[3]]),y,y+3.6,s==='T'?'jendela':'padat',C.krem,{n:s==='T'?1:0})}
   /* pagar selasar */const x=X(p(1177)),t=q?.18:-.18;if(at)jeruji(x,x,Z(530),Z(875),y);else pagar(Math.min(x,x+t),Math.max(x,x+t),Z(530),Z(875),y,'padat',0xdcdcdb);
   {const[a,b]=m(1081.5,1085);tanam(X(a),X(b),Z(780),Z(822),y)}if(y>9){const[a,b]=m(1121,1177);tanam(X(a),X(b),Z(871),Z(875),y)}else for(const[a,b]of[m(1121,1133),m(1150,1177)])tanam(X(a),X(b),Z(871),Z(875),y);
   for(let k=0;k<8;k++){const z=Z(533+k*49),x=X(p(1174));kotak(x-.3,x+.3,y,y+3.6,z-.4,z+.4,'padat',at?C.kayuTua:C.abuTua,'ab');KB.tembok(x-.3,x+.3,z-.4,z+.4,y,y+3.6)}
   /* sayap belakang: dinding ke arah inti tangga dan toilet */
   D('S',Z(484),...m(1121,1152).map(X),y,y+3.6,'padat',C.krem);D(o,X(p(1152)),Z(484),Z(511),y,y+3.6,'padat',C.krem);D('S',Z(511),...m(1152,1176).map(X),y,y+3.6,'padat',C.krem);
   D(o,X(p(1082)),Z(433),Z(484),y,y+4,'jendela',0xe9ddd0,{n:2});{const F=sisi(o,X(p(1082)),q?Z(484):Z(433)),L=Z(484)-Z(433);F.k(0,L,y-.36,y+.04,0,1,'padat',C.putih);const a=q?0:-.95,b=q?L+.95:L;F.p([[a,y,.95],[b,y,.95],[b,y+1,.95],[a,y+1,.95]],'jala',0xffffff);F.k(a,b,y+1,y+1.06,.91,.99,'padat',C.abuTua,'b');F.k(0,.18,y,y+3.4,.7,.88,'padat',C.putih,'ab');F.k(L-.2,L-.02,y,y+3.4,.7,.88,'padat',C.putih,'ab');if(at){F.k(0,L,ATAP-.36,ATAP+.04,0,1,'padat',C.putih);F.k(a,b,ATAP+1,ATAP+1.06,.91,.99,'padat',C.abuTua,'b');F.k(a,b,ATAP+.04,ATAP+1,.92,.98,'jala',0xffffff,'ab')}}}
  for(const z of[436,484,533,583,632,681,730,779,822,871])for(const x of[1084,1131,1174])if(!(x<1132&&(z===484||z===822||z===871||z===533))&&!(x===1174&&(z===484)))kolom(X(p(x)),Z(z),0,4.55,.42);
  /* inti tangga dan lift; selubungnya sedikit lebih tebal daripada ruang tangga */{const[u,v]=m(1076,1082).map(X);KB.tembok(u,v,Z(484.6),Z(532),0,23);KB.tembok(u,v,Z(823),Z(876),0,23);if(q)KB.tembok(X(1415),X(1469),Z(849),Z(876),0,4.55)}const[a,b]=m(1076,1121),k='menara',lb=X(1121)-X(1076),a0=X(M(1121));inti(a,b,484.6,532,23.4,k,C.mauve,{anyam:[o,q?3.9:.5,3.3]});inti(a,b,823,876,23.4,k,C.mauve,{anyam:['S',q?lb-4.8:.6,4.2],lewat:q?'B':''});if(q){/* sisi dalam menara: gudang alat berada di belakangnya */D('B',a0,Z(823),Z(848),0,23.4,k,C.mauve);D('B',a0,Z(848),Z(876),ATAP,23.4,k,C.mauve)}if(q)inti(1415,1469,849,874.6,4.55,k,C.mauve,{tutup:false})
  
  /* tangga lantai dasar akademik: toilet kantin */for(const s of['B','T','S','U']){const r=m(1152,1176).map(X);D(s,s==='B'?r[0]:s==='T'?r[1]:s==='S'?Z(511):Z(484),...(s==='S'||s==='U'?r:[Z(484),Z(511)]),0,4.55,'padat',C.krem)}}
 for(const y of H.slice(1)){const at=y===17;mukaLuar('U',Z(433),X(1081),X(1470),y,16);D('S',Z(511),X(1176),X(1375),y,y+3.6,'jendela',at?0xb09684:0xe3d0c1,{n:8});
  if(at)jeruji(X(1177),X(1374),Z(530),Z(530),y);else if(y>5)pagar(X(1177),X(1374),Z(530)-.18,Z(530),y,'padat',0xdcdcdb);else for(const[a,b]of[[1177,1201],[1350,1374]])pagar(X(a),X(b),Z(530)-.18,Z(530),y);
  for(const x of[1201.5,1250.5,1299.5,1348.5]){kotak(X(x)-.4,X(x)+.4,y,y+3.6,Z(527)-.3,Z(527)+.3,'padat',at?C.kayuTua:C.abuTua,'ab');KB.tembok(X(x)-.4,X(x)+.4,Z(527)-.3,Z(527)+.3,y,y+3.6)}}
 for(const x of[1176,1201.5,1250.5,1299.5,1348.5,1375])kolom(X(x),Z(436),0,4.55,.42);
 /* kantin */D('U',Z(484),X(1176),X(1375),0,4.55,'batu',0xddd3ca);D('B',X(1176),Z(511),Z(528),0,4.55,'kaca',0xe3d3b5,{n:1});D('T',X(1375),Z(511),Z(528),0,4.55,'kaca',0xe3d3b5,{n:1});for(const[a,b]of[[1176,1206],[1345,1375]])D('S',Z(528),X(a),X(b),0,4.55,'kaca',0xe3d3b5,{n:1});
 /* atap datar luar dan atap miring mengelilingi halaman */
 dak(1081,1470,433,470,ATAP);dak(1081,1126,470,875,ATAP);dak(1425,1470,470,875,ATAP);
 const xl=X(1126),xr=X(1425),zr=Z(472),el=X(1186),er=X(1365),ez=Z(541),zs=Z(884),yE=ATAP-.35,yR=ATAP+5.2,t=.3;
 const A=[xl,yR,zr],B=[xr,yR,zr],E=[el,yE,ez],F=[er,yE,ez],As=[xl,yR,zs],Bs=[xr,yR,zs],Es=[el,yE,zs],Fs=[er,yE,zs],tr=p=>[p[0],p[1]-t,p[2]];
 for(const P of[[Es,E,A,As],[E,F,B,A],[F,Fs,Bs,B]]){KB.lingkar(P);KB.lingkar(P.map(tr));poli(P,'atap',C.atap);poli(P.map(tr).reverse(),'kayu',0xd9bfa6);tritisan(P)}
 for(const[p,q]of[[Es,E],[E,F],[F,Fs],[As,A],[A,B],[B,Bs],[As,Es],[Bs,Fs]])poli([tr(p),tr(q),q,p],'padat',C.kolom,0,1);
 const g=.35;D('B',xl+g,zr+g,zs-1.2,ATAP,yR-.45,'panel',C.krem);D('T',xr-g,zr+g,zs-1.2,ATAP,yR-.45,'panel',C.krem);D('U',zr+g,xl+g,xr-g,ATAP,yR-.45,'panel',C.krem);
 for(const q of[0,1]){const s=x=>q?M(x):x,P=[[X(s(1126)),ATAP,zs-1.2],[X(s(1178)),ATAP,zs-1.2],[X(s(1178)),yE+.5,zs-1.2],[X(s(1126)),yR-.5,zs-1.2]];poli(P,'kayu',C.kayu,0,1)}
 /* dek dan tempat duduk bertangga */
 const AM=KB.AMFI,az=Z(AM.z0),L=(Z(AM.z1)-az)/AM.n;plat(1201,1350,530,AM.z0,5,.4,C.coklat,0xd2b795);let r=5;const acak=KB.acak;
 for(let i=0;i<AM.n;i++){const y=5-(i+1)*.47;for(const[a,b]of[[AM.x0,AM.ta],[AM.tb,AM.x1]]){const x0=X(a),x1=X(b),za=az+i*L,zb=za+L;poli([[x0,y,za],[x1,y,za],[x1,y+.47,za],[x0,y+.47,za]],'dek',0xb99a78);poli([[x0,y,zb],[x1,y,zb],[x1,y,za],[x0,y,za]],'dek',0xdcc4a6);
   /* kotak tanaman dan bangku kayu berselang-seling */
   const u=x0+((i*3+(a>1270?2:0))%5)/5*(x1-x0-3),kk=i%2;kotak(u,u+2.8,y,y+.42,za+.05,za+.6,kk?'pagar':'dek',kk?0xffffff:0xd9c3a8,'b');if(i%3===1){/* bak kayu berisi pohon dan tanaman rendah */const p=u+4.2>x1?u-1.3:u+4.2,w=1.15,zb1=za+L-.08,zc=(za+zb1)/2;for(const q of[[p-w,p+w,za+.06,za+.16],[p-w,p+w,zb1-.1,zb1],[p-w,p-w+.1,za+.16,zb1-.1],[p+w-.1,p+w,za+.16,zb1-.1]])kotak(q[0],q[1],y,y+.8,q[2],q[3],'kayu',0xe6d6c4,'b');poli([[p-w,y+.68,zb1],[p+w,y+.68,zb1],[p+w,y+.68,za+.06],[p-w,y+.68,za+.06]],'pagar',0xe0e4c0);KB.tembok(p-w,p+w,za+.06,zb1,y,y+.9);for(let j=0;j<4;j++)KB.tanamanHias(p-w+.3+j*.56,zb1-.35,y+.66,j%2?1:0,.5,j*1.3);KB.pohonDi.push([p,zc,0,.72,i,y+.6])}
   /* rumpun berbunga di depan pagar rendah */if(kk)for(let j=0;j<5;j++)KB.tanamanHias(u+.3+j*.55,za+.75,y,3,.45,j)}}
 for(const x of[AM.x0,AM.x1]){poli([[X(x),0,Z(AM.z1)],[X(x),0,az],[X(x),4.9,az],[X(x),.3,Z(AM.z1)]],'dek',0xb39878,0,1);rel(X(x),az,Z(AM.z1),5,.3)}
 poli([[X(AM.x0),0,Z(AM.z1)],[X(AM.ta),0,Z(AM.z1)],[X(AM.ta),.3,Z(AM.z1)],[X(AM.x0),.3,Z(AM.z1)]],'padat',C.abu);poli([[X(AM.tb),0,Z(AM.z1)],[X(AM.x1),0,Z(AM.z1)],[X(AM.x1),.3,Z(AM.z1)],[X(AM.tb),.3,Z(AM.z1)]],'padat',C.abu);
 {const a=X(AM.ta),b=X(AM.tb),e=Z(AM.z2),n=30;for(let i=0;i<n;i++){const za=az+(e-az)*i/n,zb=az+(e-az)*(i+1)/n,y=5*(1-(i+1)/n);poli([[a,y,za],[b,y,za],[b,y+5/n,za],[a,y+5/n,za]],'padat',C.abuTua);poli([[a,y,zb],[b,y,zb],[b,y,za],[a,y,za]],'padat',C.beton)}for(const x of[a,b]){rel(x,az,e,5,0);poli([[x,4.95,az],[x,-.05,e],[x,-.35,e],[x,4.5,az]],'padat',C.abuTua,0,1)}}
 /* meja makan di teras tepi kolam */for(const px of[1218,1236,1254,1297,1315,1333])for(const pz of[538,553,568]){const x=X(px),z=Z(pz);kotak(x-.6,x+.6,.72,.77,z-.4,z+.4,'kayu',0xb98a5a);kotak(x-.05,x+.05,.03,.72,z-.05,z+.05,'padat',C.hitam,'ab');for(const[a,b]of[[-.35,.68],[.35,.68],[-.35,-.68],[.35,-.68]]){kotak(x+a-.2,x+a+.2,.43,.48,z+b-.19,z+b+.19,'padat',0xc6dc1d);kotak(x+a-.2,x+a+.2,.48,.86,z+b*1.3-.02,z+b*1.3+.02,'padat',0xc6dc1d,'b');kotak(x+a-.15,x+a+.15,.03,.43,z+b-.02,z+b+.02,'padat',C.hitam,'ab')}KB.tembok(x-.6,x+.6,z-.8,z+.8,0,.9)}}
/* pagar miring hitam mengikuti tangga */
function rel(x,za,zb,ya,yb){batang([x,ya+1,za],[x,yb+1,zb],.07,'padat',C.hitam);const n=Math.round((zb-za)/.9);for(let i=0;i<=n;i++){const z=za+(zb-za)*i/n,y=ya+(yb-ya)*i/n;poli([[x,y,z-.025],[x,y,z+.025],[x,y+1,z+.025],[x,y+1,z-.025]],'padat',C.hitam,0,1)}}

/* ---------- 6. Asrama ---------- */
/* balkon: bibir putih, pagar, sekat antarkamar */
function balkon(s,g,U,y,t,o={}){const p=U[0],q=U[U.length-1],F=sisi(s,g,s==='U'||s==='T'?q:p),u=v=>s==='U'||s==='T'?q-v:v-p,d=1.7;F.k(0,q-p,y-.32,y,0,d,'padat',C.putih);if(o.rel){const a=F.f(0,d-.06),b=F.f(q-p,d-.06);jeruji(a[0],b[0],a[1],b[1],y)}else if(o.krem){F.k(0,q-p,y+.06,y+1.02,d-.07,d,'padat',0xe6d3b8,'b');const n=Math.round((q-p)/1.35);for(let i=0;i<=n;i++){const v=(q-p)*i/n;F.k(Math.max(0,v-.025),Math.min(q-p,v+.025),y+.02,y+1.03,d,d+.03,'padat',0x6e6258,'b')}}else F.p([[0,y,d-.03],[q-p,y,d-.03],[q-p,y+1.02,d-.03],[0,y+1.02,d-.03]],'bening',0x9a9c9d);F.k(0,q-p,y+1.02,y+1.08,d-.08,d,'padat',C.abuTua,'b');
 /* sekat: kolom putih rangkap berselang dengan sekat kelabu */U.forEach((v,j)=>{const i=o.krem?0:j,w=o.krem?.12:i%2?.06:.24,a=Math.max(0,u(v)-w),b=Math.min(q-p,u(v)+w);F.k(a,b,y,y+t-.32,i%2||o.krem?0:d-.5,d-(i%2?.12:.05),'padat',i%2?0xa9a7a5:C.putih,'ab')});if(!o.krem)for(const a of[.1,q-p-1.2])F.k(a,a+1.1,y+.4,y+1.3,.7,d-.1,'pagar',0xffffff,'b')}
function miring(P,yE,yR,s){KB.lingkar(P.map((p,i)=>[p[0],i<2?yE:yR,p[1]]));/* P: [tepi rendah a, tepi rendah b, bubungan b, bubungan a] sebagai [x,z] */const y=[yE,yE,yR,yR],Q=P.map((p,i)=>[p[0],y[i],p[1]]),t=.32,R=Q.map(p=>[p[0],p[1]-t,p[2]]);poli(Q,'atap',C.atap);poli(R.slice().reverse(),'kayu',0xb89c82);tritisan(Q);for(let i=0;i<4;i++){const j=(i+1)%4;poli([R[i],R[j],Q[j],Q[i]],'padat',C.kolom,0,1)}}
function asramaPutra(){const x0=X(1066),x1=X(1268),z0=Z(160),z1=Z(277),top=15,S=KB.PUTRA.S.map(X),N=KB.PUTRA.N.map(X);
 D('S',z1,x0,x1,0,3.9,'kaca',0xc3c1c2,{n:8});D('U',z0,x0,x1,0,3.9,'roster',0xffffff);D('B',x0,z0,z1,0,3.9,'batu',0xd6cec6);D('T',x1,z0,z1,0,3.9,'kaca',0xc3c1c2,{n:4});kotak(X(1094),X(1200),.1,2.2,z1+.6,z1+.7,'roster',0xffffff,'b');KB.tembok(X(1094),X(1200),z1+.55,z1+.75,0,2.2);
 for(let l=2;l<=4;l++){const y=HA(l),at=l===4;plat(1066,1268,160,277,y,.35,C.putih);D('S',z1,X(1094),X(1216),y,y+3.6,'pintu',at?0xb8967a:0xffffff,{n:5});D('S',z1,X(1216),x1,y,y+3.6,at?'kayu':'jendela',at?0xb58a63:0xe9ddd0,{n:at?0:2});D('S',z1,x0,X(1094),y,y+3.6,at?'roster':'padat',at?0xffffff:C.beton);
  D('U',z0,x0,X(1216),y,y+3.6,'pintu',0xded8d0,{n:6});D('B',x0-.06,z0,z1,y,y+3.6,'panel',C.selubung);D('T',x1,Z(183),z1,y,y+3.6,'jendela',0xe9ddd0,{n:4});
  balkon('S',z1,S,y,3.6,{krem:1,rel:at});balkon('U',z0,N,y,3.6)}
 D('B',X(1066)-.1,Z(225),z1,0,top+1.8,'panel',C.selubung,{pintu:false});inti(1069,1093.5,225,277,top,'padat',C.krem,{lewat:'BS',tutup:false});inti(1240,1262,160,183,top+1.8,'panel',C.selubung,{lewat:'B'});D('B',X(1217),Z(160),Z(183),0,top+1.8,'panel',C.selubung);D('S',Z(183),X(1217),X(1240),top,top+1.8,'panel',C.selubung);poli([[X(1217),top+1.8,Z(183)],[X(1240),top+1.8,Z(183)],[X(1240),top+1.8,Z(160)],[X(1217),top+1.8,Z(160)]],'padat',C.beton);inti(1217,1240,160,200,top,'padat',C.krem,{lewat:'UB',tutup:false});D('U',z0-.12,X(1216),x1,0,top+1.8,'panel',C.selubung,{pintu:false});D('T',x1+.12,z0,Z(186),0,top+1.8,'panel',C.selubung,{pintu:false});
 kotak(x0,x1,top-.3,top,z0,z1,'padat',C.beton,'b');dak(1066,1268,160,216,top);miring([[X(1058),Z(291)],[X(1276),Z(291)],[X(1276),Z(213)],[X(1058),Z(213)]],top-.2,top+4.6);
 D('U',Z(215),X(1062),X(1272),top,top+4.2,'panel',C.krem);for(const x of[1066,1268]){const P=[[X(x),top,Z(277)],[X(x),top,Z(215)],[X(x),top+4.1,Z(215)],[X(x),top+.4,Z(277)]];poli(P,'kayu',C.kayu,0,1)}
 tulis([['ASRAMA 2','#ffffff',190,128]],x1+.2,top-.6,Z(173),3.6,PI/2)}
function asramaPutri(){const x0=X(1350),x1=X(1468),z0=Z(100),z1=Z(349),top=HA(8),W=KB.PUTRI.B.map(Z),E=KB.PUTRI.T.map(Z);
 D('B',x0,z0,z1,0,3.9,'kaca',0xc3c1c2,{n:10});D('T',x1,z0,z1,0,3.9,'roster',0xffffff);D('U',z0,x0,x1,0,3.9,'batu',0xd6cec6);D('S',z1,x0,x1,0,3.9,'kaca',0xc3c1c2,{n:5});
 for(let l=2;l<=7;l++){const y=HA(l),at=l===7;plat(1350,1468,100,349,y,.35,C.putih);D('B',x0,W[0],W[7],y,y+3.6,'pintu',at?0xb8967a:0xffffff,{n:7});D('B',x0,z0,W[0],y,y+3.6,'jendela',0xe9ddd0,{n:2});D('B',x0,W[7],z1,y,y+3.6,'jendela',0xe9ddd0,{n:1});
  D('T',x1,E[0],E[7],y,y+3.6,'pintu',0xded8d0,{n:7});D('S',z1,x0,X(1446),y,y+3.6,'klere',0xe6dcd4,{n:4});D('U',z0,x0,X(1414),y,y+3.6,'jendela',0xe9ddd0,{n:3});
  balkon('B',x0,W,y,3.6,{krem:1,rel:at});balkon('T',x1,E,y,3.6);
  /* balkon ujung selatan */{const F=sisi('S',z1,x0);F.k(-1.7,X(1440)-x0,y-.32,y,0,1.5,'padat',C.putih);const u=X(1440)-x0;if(at)F.k(-1.7,u,y+.06,y+1.02,1.42,1.5,'padat',0x6d625a,'b');else{F.k(-1.7,2.6,y+.06,y+1.02,1.43,1.5,'padat',0xe3d2ba,'b');F.k(2.6,u,y-.1,y+1.05,1.36,1.52,'padat',C.putih,'b')}}}
 inti(1414,1468,100.5,124,top,'padat',C.krem,{lewat:'UT',tutup:false});inti(1414,1468,300.5,324,top,'padat',C.krem,{lewat:'T',tutup:false});inti(1446,1468,324,349,top,'padat',C.krem,{lewat:'ST',tutup:false});
 /* selubung panel di kedua ujung */for(const[a,b,c,d]of[[1416,1471,97,100],[1468,1471,97,124.5],[1468,1471,300,352],[1443,1471,349,352]])KB.tembok(X(a),X(b),Z(c),Z(d),0,top);for(const[a,b,c,d]of[[1416,1471,97,124.5],[1443,1471,324,352]])inti(a,b,c,d,top+2,'panel',C.selubung,{lewat:d>300?'B':''});D('T',X(1471),Z(300),Z(325),0,top+2,'panel',C.selubung);
 kotak(x0,x1,top-.3,top,z0,z1,'padat',C.beton,'b');dak(1405,1468,100,349,top);for(let i=0;i<6;i++){const z=Z(130+i*37);kotak(X(1412),x1,top+2.5,top+2.75,z-.12,z+.12,'padat',C.kolom);kotak(x1-.3,x1,top+.9,top+2.5,z-.15,z+.15,'padat',C.kolom,'ab')}
 miring([[X(1336),Z(92)],[X(1336),Z(357)],[X(1408),Z(357)],[X(1408),Z(92)]],top-.4,top+5.6);D('T',X(1406),Z(96),Z(353),top,top+5.1,'panel',C.krem);for(const z of[104,345]){const P=[[X(1350),top,Z(z)],[X(1406),top,Z(z)],[X(1406),top+5.1,Z(z)],[X(1350),top+.5,Z(z)]];poli(P,'kayu',C.kayu,0,1)}
 tulis([['ASRAMA 1','#ffffff',190,128]],X(1457),top-1.2,Z(352)+.1,4.3,0);
 kotak(X(1366),X(1406),3.3,3.5,z1,Z(366),'padat',C.hitam)}

/* pergola penghubung kedua asrama, di atas taman kebugaran */
function pergola(){const a=X(1218),b=X(1349),c=Z(282),d=Z(301),y=3.35;for(const z of[c,d])kotak(a,b,y,y+.2,z-.08,z+.08,'padat',C.hitam);for(const x of[a,b])kotak(x-.08,x+.08,y,y+.2,c,d,'padat',C.hitam);const n=44;for(let i=1;i<n;i++){const x=a+(b-a)*i/n;kotak(x-.05,x+.05,y+.04,y+.16,c,d,'padat',C.kolom,'us')}for(const p of[1222,1262,1303,1345])for(const z of[c+.1,d-.1])kolom(X(p),z,0,y,.09,C.hitam)}

/* ---------- 7. PLN dan MEP ---------- */
function mep(){const a=X(1077),b=X(1205),c=Z(333),d=Z(364);for(const[s,g,p,q]of[['S',d,a,b],['U',c,a,b],['T',b,c,d],['B',a,c,d]])D(s,g,p,q,0,4,'beton',0xb0a59b);kotak(a-.4,b+.4,4,4.25,c-.4,d+.4,'padat',C.kolom);KB.tembok(a,b,c,d,0,4);const F=sisi('S',d,a);for(const u of[1.5,5.5,9.5,13,16.5])F.k(u,u+2.2,0,2.6,0,.07,'roster',0xffffff,'b');tulis([['PLN · MEP','#ffffff',150,128]],X(1175),3.3,d+.08,4,0)}
/* sirip dan kolom hias yang menonjol dari dinding ikut menahan langkah */
const tonjolan=()=>{for(const[a,b,c,d]of[[1072,1077,1271,1300],[1072,1077,486,510],[1474,1479,486,510],[1474,1479,1038,1067],[1078,1107,876,880.5],[1442,1471,876,880.5],[1151.5,1155.5,1171.5,1174.5],[1395.5,1399.5,1171.5,1174.5],[1171.5,1175.5,1171.5,1174.5],[1375.5,1379.5,1171.5,1174.5],[1199.5,1200.5,825,895],[1350.5,1351.5,825,895]])KB.tembok(X(a),X(b),Z(c),Z(d),0,13)};
KB.gedung=()=>{tonjolan();KB.tepi=true;rektorat();administrasi(0);administrasi(1);auditorium();akademik();asramaPutra();asramaPutri();KB.tepi=false;pergola();mep()};
})();
