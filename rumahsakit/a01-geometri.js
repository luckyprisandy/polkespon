/* AVATAR Virtual Hospital · A01 — penyusun geometri.
   Semua bentuk dikumpulkan ke satu buffer per material dan per zona, dengan cahaya yang dihitung di muka (rumahsakit/alat/cahaya.js)
   lalu disimpan sebagai warna verteks dan satu peta cahaya tanah. Tidak ada lampu atau bayangan yang dihitung saat berjalan.
   Satuan: 1 = 1 meter. Y ke atas, +Z ke arah pengunjung. */
(function(){
const VH=window.VH=window.VH||{};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cache={},lin=c=>cache[c]||(cache[c]=new THREE.Color(c).convertSRGBToLinear().toArray());
VH.lin=c=>new THREE.Color(c).convertSRGBToLinear();
const SUN=V(-.42,.74,.55).normalize();
VH.SUN=SUN;
/* cahaya langit dan matahari (linear); dipakai juga oleh alat/cahaya.js */
VH.CAHAYA={langit:[1.02,1.14,1.3],lampu:[1.56,1.54,1.47],matahari:[.98,.87,.7],skala:1.4,luas:80};
/* permukaan yang memancarkan cahaya sendiri tidak diberi bayangan */
const pancar=(k,o)=>o.terang&&(k==='padat'||k==='jendela'||k==='kaca'||k==='tanda2'||k==='tanda3'||k==='tanda4'||k==='tanda5'||k==='tanda6'||k==='tanda7'||k==='tanda8'||k==='tanda9'||k==='tanda10'||k==='tanda11'||k==='tanda12'||k==='tanda13'||k==='tanda14'||k==='tanda15'||k==='tanda16');
/* peta cahaya lantai dalam: x -40..40, z -30..30 */
VH.LANTAI={x0:-40,x1:40,z0:-30,z1:30,plafon:3.6};
const cahaya=(k,n)=>k==='daun'||k==='tanaman'?[.6,.42]:[.5+.1*n.y,Math.max(0,n.dot(SUN))];
const BOX=new THREE.BoxGeometry(1,1,1),G={};
const geo=VH.geo=(k,f)=>G[k]||(G[k]=f());
/* tekstur: abu-abu terang yang dikalikan warna verteks, kecuali jendela, pita, tanda, daun, dan langit yang berwarna sendiri */
const TL=new THREE.TextureLoader(),tx=(f,ulang)=>{const t=TL.load('rumahsakit/tekstur/'+f);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(ulang)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const bahan=(f,o)=>new THREE.MeshBasicMaterial(Object.assign({map:tx(f,!(o&&o.alphaTest)),vertexColors:true},o));
/* ukuran satu ulangan tekstur dalam meter [lebar, tinggi] */
const UKUR={batu:[4,4],trotoar:[4,4],kayu:[2.6,5],jendela:[6,4.5],tanah:[9,9],lantai:[1.2,1.2],plafon:[1.2,1.2],pita:[4.8,1.2]};
/* pengali kecerahan, karena tekstur menggelapkan warna dasar */
const TERANG={batu:1.5,trotoar:1.5,kayu:1.4,tanah:1.4,lantai:1.22,plafon:1.25,jendela:1.6};
VH.LANGIT=tx('langit.jpg',true);
const petaCahaya=tx('cahaya-tanah.jpg'),tanahOpt={lightMap:petaCahaya,lightMapIntensity:VH.CAHAYA.skala};
/* pantulan langit pada kaca */
const pantul=tx('langit.jpg',true);pantul.mapping=THREE.EquirectangularReflectionMapping;
/* lantai mengilap: pantulan plafon dan lampunya dihitung tepat di bidang plafon, cukup satu pembacaan tekstur per piksel */
const kilap=(m,pantulan,L=VH.LANTAI)=>{m.userData.pantulan=pantulan;m.customProgramCacheKey=()=>'kilap'+[L.x0,L.x1,L.z0,L.z1];m.onBeforeCompile=s=>{const f=v=>`(${v.toFixed(3)})`;s.uniforms.pantulan={value:pantulan};
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vArah;varying vec3 vTitik;').replace('#include <project_vertex>','#include <project_vertex>\nvTitik=(modelMatrix*vec4(transformed,1.)).xyz;vec3 gs=viewMatrix[3].xyz;vArah=vTitik+vec3(dot(viewMatrix[0].xyz,gs),dot(viewMatrix[1].xyz,gs),dot(viewMatrix[2].xyz,gs));');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vArah;varying vec3 vTitik;uniform sampler2D pantulan;').replace('#include <envmap_fragment>',`{vec3 a=normalize(vArah);float c=clamp(-a.y,.02,1.);vec2 g=a.xz*(${f(L.plafon-.15)}/c),t=vTitik.xz+g;float jauh=smoothstep(5.,13.,length(g));
 vec3 p=mix(texture2D(pantulan,vec2((t.x-${f(L.x0)})/${f(L.x1-L.x0)},(${f(L.z1)}-t.y)/${f(L.z1-L.z0)})).rgb,vec3(.62,.58,.5),jauh);p*=p*1.75;outgoingLight=mix(outgoingLight,p,.07+.55*pow(1.-c,3.));}`)};return m};
/* logam mengilap: pantulan ruangan berlampu, gambar kecil yang sama untuk semua ruang */
const ruang=tx('pantul-ruang.jpg',true);ruang.mapping=THREE.EquirectangularReflectionMapping;
/* peta cahaya dan pantulan lantai, satu pasang untuk tiap lantai gedung; luas petanya bisa berbeda, misalnya basement lebih panjang */
VH.luasLantai=n=>VH.LANTAI_GEDUNG&&VH.LANTAI_GEDUNG[n]&&VH.LANTAI_GEDUNG[n].luas||VH.LANTAI;
/* lantai luar (rooftop) memakai batu dan peta cahaya matahari, tanpa pantulan plafon */
VH.bahanLantai=(a,luas)=>luas&&luas.luar?bahan('batu.jpg',{lightMap:tx(`cahaya-lantai${a}.jpg`),lightMapIntensity:VH.CAHAYA.skala}):kilap(bahan('lantai.jpg',{lightMap:tx(`cahaya-lantai${a}.jpg`),lightMapIntensity:1.12}),tx(`pantul-lantai${a}.jpg`),luas);
VH.MAT={lantai:VH.bahanLantai(''),plafon:bahan('plafon.jpg'),logam:new THREE.MeshBasicMaterial({vertexColors:true,envMap:ruang,combine:THREE.MixOperation,reflectivity:.55}),batu:bahan('batu.jpg'),kayu:bahan('kayu.jpg'),jendela:bahan('jendela.jpg',{envMap:pantul,combine:THREE.MixOperation,reflectivity:.13}),tanah:bahan('tanah.jpg',tanahOpt),trotoar:bahan('batu.jpg',tanahOpt),pita:bahan('pita.jpg'),
tanda16:bahan('tanda-rooftop.webp'),tanda15:bahan('tanda-dukungan.webp'),tanda14:bahan('tanda-dewasa.webp'),tanda13:bahan('tanda-ibuanak.webp'),tanda12:bahan('tanda-kelas.webp'),tanda11:bahan('tanda-akademik.webp'),tanda10:bahan('tanda-basement.webp'),tanda9:bahan('tanda-bedah.webp'),tanda8:bahan('tanda-kritis.webp'),tanda7:bahan('tanda-lift.webp'),tanda6:bahan('tanda-farmasi.webp'),tanda5:bahan('tanda-lab.webp'),tanda4:bahan('tanda-poli.webp'),tanda3:bahan('tanda-igd.webp'),tanda2:bahan('tanda-dalam.webp'),tanda:bahan('tanda.webp',{alphaTest:.5}),daun:bahan('daun.webp',{alphaTest:.42,side:THREE.DoubleSide}),tanaman:bahan('tanaman.webp',{alphaTest:.42,side:THREE.DoubleSide}),
 /* cat mobil, kaca mobil, dan air: memantulkan langit */kilau:new THREE.MeshBasicMaterial({vertexColors:true,envMap:pantul,combine:THREE.MixOperation,reflectivity:.12}),air:new THREE.MeshBasicMaterial({vertexColors:true,envMap:pantul,combine:THREE.MixOperation,reflectivity:.36}),
 padat:new THREE.MeshBasicMaterial({vertexColors:true}),kaca:new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide})};
/* bidang yang paling banyak menutupi digambar dulu supaya piksel di belakangnya tidak dihitung dua kali */
const URUT={tanda:1,tanda2:1,tanda3:1,tanda4:1,tanda5:1,tanda6:1,tanda7:1,tanda8:1,tanda9:1,tanda10:1,tanda11:1,tanda12:1,tanda13:1,tanda14:1,tanda15:1,tanda16:1,trotoar:2,tanah:3,daun:4,tanaman:4,kaca:5};
VH.Zona=class{
 constructor(nama,bahan){this.nama=nama;this.lt=VH.ltBangun===undefined?1:VH.ltBangun;this.bahan=bahan||{};this.m={};this.halangan=[]}
 buf(k){return this.m[k]||(this.m[k]={p:[],c:[],i:[],t:[],n:[],l:[]})}
 /* bahan dipilih dari warna, kecuali ditentukan lewat o.k */
 pilih(col,o){return o.k||this.bahan[col]||'padat'}
 /* koordinat tekstur dari posisi dunia, menurut arah muka */
 uv(k,n,x,y,z){const u=UKUR[k];if(!u)return[0,0];const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);return ay>.75?[x/u[0],z/u[1]]:ax>az?[z/u[0],y/u[1]]:[x/u[0],y/u[1]]}
 /* segi banyak datar, titik berlawanan arah jarum jam dilihat dari luar */
 poli(P,col,o={}){const k=this.pilih(col,o),b=this.buf(k),c=lin(k==='jendela'&&!o.k?0xffe6c8:col),v=P.map(p=>V(...p));
  const n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize(),s=(o.gain||1)*(TERANG[k]||1)*(pancar(k,o)||k==='tanah'||k==='trotoar'||k==='lantai'?o.terang||1:1),l=pancar(k,o)?[1,-1]:cahaya(k,n);
  const titik=(p,g,t)=>{b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.l.push(l[0],l[1]);b.c.push(c[0]*s*g,c[1]*s*g,c[2]*s*g);b.t.push(...(t||this.uv(k,n,p.x,p.y,p.z)))};
  const n0=b.p.length/3,g=o.g||[1,1,1,1];
  /* bidang besar dibagi supaya gradasi bayangan terlihat halus */
  if(P.length===4&&!/tanah|trotoar|daun|tanaman|kaca|lantai/.test(k)&&!pancar(k,o)){const d=(a,b)=>v[a].distanceTo(v[b]),U=Math.max(d(0,1),d(2,3)),W=Math.max(d(1,2),d(3,0)),rapat=this.dalam&&k==='padat',m=rapat?1.7:4.6,e=rapat?1.15:2.4,nu=U>m?Math.ceil(U/e):1,nw=W>m?Math.ceil(W/e):1;
   if(nu*nw>1){for(let j=0;j<=nw;j++)for(let i=0;i<=nu;i++){const a=i/nu,e=j/nw,w=[(1-a)*(1-e),a*(1-e),a*e,(1-a)*e],p=V(0,0,0);let q=0;const t=o.uv&&[0,0];for(let m=0;m<4;m++){p.addScaledVector(v[m],w[m]);q+=g[m]*w[m];if(t){t[0]+=o.uv[m][0]*w[m];t[1]+=o.uv[m][1]*w[m]}}titik(p,q,t)}
    for(let j=0;j<nw;j++)for(let i=0;i<nu;i++){const a=n0+j*(nu+1)+i,e=a+nu+1;b.i.push(a,a+1,e+1,a,e+1,e)}return this}}
  v.forEach((p,i)=>titik(p,g[i]===undefined?1:g[i],o.uv&&o.uv[i]));for(let i=1;i<P.length-1;i++)b.i.push(n0,n0+i,n0+i+1);return this}
 mesh(g,mx,col,o={}){const k=this.pilih(col,o),b=this.buf(k),n0=b.p.length/3,p=g.attributes.position,q=g.attributes.normal,c=lin(k==='jendela'&&!o.k?0xffe6c8:col),v=V(),nm=new THREE.Matrix3().getNormalMatrix(mx),s=(o.gain||1)*(TERANG[k]||1)*(pancar(k,o)?o.terang:1);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mx);const X=v.x,Y=v.y,Z=v.z;b.p.push(X,Y,Z);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();b.n.push(v.x,v.y,v.z);b.t.push(...this.uv(k,v,X,Y,Z));b.l.push(...(pancar(k,o)?[1,-1]:cahaya(k,v)));b.c.push(c[0]*s,c[1]*s,c[2]*s)}for(let i=0;i<g.index.count;i++)b.i.push(n0+g.index.getX(i));return this}
 mx(x,y,z,a,b,c,o){return new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),V(a,b,c))}
 /* kotak menurut batas x0..x1, y0..y1, z0..z1 */
 kotak(x0,x1,y0,y1,z0,z1,col,o={}){const D=[x1-x0,y1-y0,z1-z0].sort((a,b)=>b-a);
  if((D[0]>4.6&&D[1]>.9||this.dalam&&D[0]>1.7&&D[1]>1.1)&&!o.rx&&!o.ry&&!o.rz){const q=(...P)=>this.poli(P,col,o);q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);return this}
  return this.mesh(BOX,this.mx((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,o),col,o)}
 /* kotak bersudut tumpul untuk jok, bantal, dan kasur; r = jari-jari sudut */
 geoEmpuk(w,h,d,r0){const r=Math.min(r0||.035,w/2.1,h/2.1,d/2.1);return geo('e'+[w,h,d,r].map(v=>v.toFixed(3)),()=>{const q=new THREE.BufferGeometry(),P=[],M=[],I=[],s=[-1,1],H=[w/2,h/2,d/2],id=(i,a)=>i*3+a;for(let i=0;i<8;i++){const t=[s[i&1],s[i>>1&1],s[i>>2&1]];for(let a=0;a<3;a++){for(let b=0;b<3;b++)P.push(t[b]*(H[b]-(b===a?0:r)));const n=V(...t.map((v,b)=>v*(b===a?1:.28))).normalize();M.push(n.x,n.y,n.z)}}
   const tri=(a,b,c)=>{const A=V(...P.slice(a*3,a*3+3)),B=V(...P.slice(b*3,b*3+3)),C=V(...P.slice(c*3,c*3+3));B.clone().sub(A).cross(C.clone().sub(A)).dot(A.clone().add(B).add(C))>0?I.push(a,b,c):I.push(a,c,b)},quad=(a,b,c,e)=>{tri(a,b,c);tri(a,c,e)};
   for(let a=0;a<3;a++){const b=(a+1)%3,c=(a+2)%3;for(const u of[0,1]){const f=(i,j)=>id(u<<a|i<<b|j<<c,a);quad(f(0,0),f(1,0),f(1,1),f(0,1));for(const v of[0,1]){const e=i=>u<<b|v<<c|i<<a;quad(id(e(0),b),id(e(1),b),id(e(1),c),id(e(0),c))}}}for(let i=0;i<8;i++)tri(id(i,0),id(i,1),id(i,2));
   q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(M,3));q.setIndex(I);return q})}
 empuk(x,y,z,w,h,d,col,o={}){return this.mesh(this.geoEmpuk(w,h,d,o.r),this.mx(x,y,z,1,1,1,o),col,o)}
 /* kotak menurut pusat, untuk bentuk miring */
 balok(x,y,z,w,h,d,col,o={}){return this.mesh(BOX,this.mx(x,y,z,w,h,d,o),col,o)}
 silinder(x,y0,z,r,h,col,o={}){const s=o.seg||10,r2=o.r2===undefined?r:o.r2;return this.mesh(geo('c'+s+(r2/r).toFixed(2),()=>new THREE.CylinderGeometry(r2/r,1,1,s)),this.mx(x,y0+h/2,z,r,h,r,o),col,o)}
 bola(x,y,z,r,col,o={}){return this.mesh(geo('s'+(o.seg||7),()=>new THREE.SphereGeometry(1,o.seg||7,5)),this.mx(x,y,z,r*(o.sx||1),r*(o.sy||1),r*(o.sz||1),o),col,o)}
 /* bidang beralpha dari atlas 1024 px. r=[x,y,lebar,tinggi] piksel; P = kiri bawah, kanan bawah, kanan atas, kiri atas */
 atlas(k,P,r,o={}){const u0=r[0]/1024,u1=(r[0]+r[2])/1024,a=1-(r[1]+r[3])/1024,b=1-r[1]/1024;return this.poli(P,o.warna||0xffffff,{k,terang:o.terang||1,gain:o.gain,g:o.g,uv:[[u0,a],[u1,a],[u1,b],[u0,b]]})}
 /* prisma: penampang [[z,y],...] diekstrusi dari x0 ke x1 */
 prisma(x0,x1,S,col,o={}){let a=0;S.forEach((p,i)=>{const q=S[(i+1)%S.length];a+=p[0]*q[1]-q[0]*p[1]});const T=a>0?S.slice().reverse():S;this.poli(T.map(p=>[x1,p[1],p[0]]),col,o);this.poli(T.slice().reverse().map(p=>[x0,p[1],p[0]]),col,o);T.forEach((p,i)=>{const q=T[(i+1)%T.length];this.poli([[x1,p[1],p[0]],[x0,p[1],p[0]],[x0,q[1],q[0]],[x1,q[1],q[0]]],col,o)});return this}
 /* prisma sepanjang z: penampang [[x,y],...] */
 prismaZ(z0,z1,S,col,o={}){let a=0;S.forEach((p,i)=>{const q=S[(i+1)%S.length];a+=p[0]*q[1]-q[0]*p[1]});const T=a>0?S:S.slice().reverse();this.poli(T.map(p=>[p[0],p[1],z1]),col,o);this.poli(T.slice().reverse().map(p=>[p[0],p[1],z0]),col,o);T.forEach((p,i)=>{const q=T[(i+1)%T.length];this.poli([[p[0],p[1],z1],[p[0],p[1],z0],[q[0],q[1],z0],[q[0],q[1],z1]],col,o)});return this}
 halang(x0,x1,z0,z1){this.halangan.push([x0,x1,z0,z1]);return this}
 bangun(){const g=new THREE.Group();g.name=this.nama;for(const k in this.m){const bhn=VH.MAT[k==='lantai'&&this.lt!==1?'lantai-'+this.lt:k],b=this.m[k],q=new THREE.BufferGeometry(),n=b.p.length/3;
  q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(b.t,2));
  if(k==='jendela'||k==='logam'||k==='kilau'||k==='air')q.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));
  if(bhn.lightMap){const L=VH.CAHAYA.luas,u=[],P=k==='lantai'?VH.luasLantai(this.lt):{x0:-L,x1:L,z0:-L,z1:L};for(let i=0;i<n;i++)u.push((b.p[i*3]-P.x0)/(P.x1-P.x0),(P.z1-b.p[i*3+2])/(P.z1-P.z0));q.setAttribute('uv2',new THREE.Float32BufferAttribute(u,2))}
  q.setAttribute('color',new THREE.Float32BufferAttribute(n*3,3));q.setIndex(b.i);
  const m=new THREE.Mesh(q,bhn);m.name=this.nama+'-'+k;m.matrixAutoUpdate=false;m.userData.dasar={c:b.c,l:b.l,dalam:this.dalam};if(VH.SIMPAN)m.userData.dasar.n=b.n;warnai(m,null,0);m.renderOrder=URUT[k]||0;g.add(m)}this.m={};return g}
};
/* warna akhir = warna dasar x (langit x keterbukaan + matahari x bayangan). Tanpa data, dipakai cahaya merata. */
function warnai(m,data,o){const{c,l}=m.userData.dasar,a=m.geometry.attributes.color.array,H=VH.CAHAYA,L=m.userData.dasar.dalam?H.lampu:H.langit,datar=!!m.material.lightMap;
 for(let i=0;i<l.length/2;i++){const am=l[i*2],nd=l[i*2+1];for(let j=0;j<3;j++)a[i*3+j]=c[i*3+j]*(datar||nd<0?1:data?L[j]*am*data[o+i*2+1]/255+H.matahari[j]*nd*data[o+i*2]/255:am+.52*nd)}m.geometry.attributes.color.needsUpdate=true}
/* segitiga yang seluruhnya terkubur di dalam benda lain tidak pernah terlihat, jadi dibuang. Satu bit per segitiga, 1 = terlihat. */
function pangkas(m,bit,t){const a=m.geometry.index.array,b=[];for(let i=0;i<a.length;i+=3,t++)if(bit[t>>3]>>(t&7)&1)b.push(a[i],a[i+1],a[i+2]);if(b.length<a.length)m.geometry.setIndex(b);return t}
/* data cahaya: dua byte per verteks (matahari, keterbukaan), berurutan menurut zona dan bahan, lalu bit segitiga terlihat */
VH.semuaMesh=(zona=VH.zona)=>Object.values(zona).flatMap(g=>g.children);
/* segitiga di bawah tinggi y ditaruh di depan, supaya bagian atas gedung bisa dilewati lewat drawRange tanpa menambah draw call */
VH.urutTinggi=(grup,y)=>{for(const m of grup.children){const g=m.geometry,a=g.index.array,p=g.attributes.position,r=[],t=[];for(let i=0;i<a.length;i+=3)(Math.min(p.getY(a[i]),p.getY(a[i+1]),p.getY(a[i+2]))<y?r:t).push(a[i],a[i+1],a[i+2]);m.userData.rendah=r.length;g.setIndex(r.concat(t))}};
VH.batasTinggi=(grup,rendah)=>{for(const m of grup.children)if(m.userData.rendah!==undefined)m.geometry.setDrawRange(0,rendah?m.userData.rendah:Infinity)};
VH.pasangCahaya=async(berkas='cahaya.bin',zona=VH.zona)=>{try{const r=await fetch('rumahsakit/'+berkas);if(!r.ok)throw r.status;const d=new Uint8Array(await r.arrayBuffer()),M=VH.semuaMesh(zona),n=M.reduce((s,m)=>s+m.userData.dasar.l.length,0);const nt=M.reduce((s,m)=>s+m.geometry.index.count/3,0);if(d.length!==n+Math.ceil(nt/8))throw 'jumlah verteks berbeda, jalankan alat/cahaya.js';const bit=d.subarray(n);let o=0,t=0;for(const m of M){warnai(m,d,o);t=pangkas(m,bit,t);o+=m.userData.dasar.l.length}VH.cahayaSiap=true}catch(e){console.warn('Cahaya A01 tidak terpasang:',e)}for(const m of VH.semuaMesh(zona))delete m.userData.dasar};
})();
