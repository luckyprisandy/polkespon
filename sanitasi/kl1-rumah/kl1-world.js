/* AVATAR Sanitation Explorer — KL1: dunia 3D rumah sederhana permukiman Indonesia (halaman + dapur)
   Arsitektur dibangun prosedural (dinding, atap genteng, jendela) dengan tekstur foto Poly Haven (CC0);
   perabot & benda memakai model Poly Haven (CC0) yang dioptimalkan (meshopt, tekstur ≤1024 px).
   Daftar aset & lisensi: sanitasi/docs/ASET-LISENSI.md */
(function(){
const BASE='sanitasi/aset/';
KL.registerWorld('kl1-rumah',function(ctx){
const {K,V,textPlane}=ctx,{S,R}=K;
const root=new THREE.Group();S.add(root);
const ANI=Math.min(8,K.ANI||4);
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const TL=new THREE.TextureLoader();
const texCache={};
function tex(name,rep,isNor){const k=name+(isNor?'_nor':'_diff')+rep.join('x');if(texCache[k])return texCache[k];
  const t=TL.load(BASE+'tekstur/'+name+(isNor?'_nor':'_diff')+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=ANI;if(!isNor)t.encoding=THREE.sRGBEncoding;texCache[k]=t;return t}
function pbr(name,rep,o={}){const {tint,ns,...rest}=o;const m=new THREE.MeshStandardMaterial(Object.assign({map:tex(name,rep),normalMap:tex(name,rep,true),roughness:.9,metalness:0},rest));m.normalScale.set(o.ns||.8,o.ns||.8);if(o.tint)m.color=lin(o.tint);return m}
const col=(c,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.75,metalness:0},o));m.color=lin(c);if(o.emissive!==undefined)m.emissive=lin(o.emissive);return m};
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;return t}

/* ---------- penggabung geometri statis (hemat draw call untuk Quest) ---------- */
const batches=new Map();
function sbox(w,h,d,mat,x,y,z,ry,uvScale){const g=new THREE.BoxGeometry(w,h,d);if(uvScale){const uv=g.attributes.uv;const n=g.attributes.normal;
    for(let i=0;i<uv.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i));const a=nx>.5?d:w,b=ny>.5?d:h;uv.setXY(i,uv.getX(i)*a*uvScale,uv.getY(i)*b*uvScale)}}
  const m=new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,y,z);g.applyMatrix4(m);(batches.get(mat)||batches.set(mat,[]).get(mat)).push(g.index?g.toNonIndexed():g)}
function sgeo(g,mat,matrix){if(matrix)g.applyMatrix4(matrix);(batches.get(mat)||batches.set(mat,[]).get(mat)).push(g.index?g.toNonIndexed():g)}
function flush(){for(const [mat,gs] of batches){let n=0;gs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;
  for(const g of gs){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose()}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();
  const mesh=new THREE.Mesh(G,mat);mesh.matrixAutoUpdate=false;root.add(mesh)}batches.clear()}
const add=(o,p)=>{(p||root).add(o);return o};
const mesh=(g,m,x,y,z,p)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return add(o,p)};

/* ---------- langit & cahaya ---------- */
S.background=lin(0xa9d3ea);S.fog=new THREE.Fog(lin(0xcfe5ef),22,60);
const lights=S.children.filter(o=>o.isLight);const [hemi,d1,d2]=lights;
if(hemi){hemi.color=lin(0xfff6e5);hemi.groundColor=lin(0x6b5440);hemi.intensity=.95}
if(d1){d1.color=lin(0xfff1d6);d1.intensity=1.0;d1.position.set(-3,6,5)}
if(d2){d2.intensity=.25}
const sky=new THREE.Mesh(new THREE.SphereGeometry(48,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:ctex(512,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5fa6d9');g.addColorStop(.45,'#a7d2ec');g.addColorStop(.52,'#dfeef2');g.addColorStop(1,'#cfd9c8');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){const x=Math.random()*w,y=60+Math.random()*170,r=18+Math.random()*40;const gg=c.createRadialGradient(x,y,0,x,y,r);gg.addColorStop(0,'rgba(255,255,255,.75)');gg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gg;c.beginPath();c.ellipse(x,y,r*1.8,r*.6,0,0,7);c.fill()}})}));add(sky);

/* ---------- material ---------- */
const M={
  soil:pbr('red_laterite_soil_stones',[7,6],{tint:0xd8b8a0}),
  grass:pbr('sparse_grass',[3,3]),
  mud:pbr('brown_mud_02',[2,2]),
  path:pbr('concrete_floor_worn_001',[1,3]),
  extWall:pbr('plastered_wall_04',[.4,.4],{tint:0xf6e7c4,ns:.6}),
  extBase:pbr('concrete_floor_worn_001',[.6,.6],{tint:0x9a958a}),
  intWall:pbr('plastered_wall_04',[.5,.5],{tint:0xe3f2e6,ns:.4}),
  tileWall:pbr('square_tiled_wall',[1,1],{roughness:.35,ns:.4}),
  floor:pbr('floor_tiles_06',[3,2],{roughness:.45,ns:.4}),
  roof:pbr('clay_roof_tiles_02',[6,3],{tint:0xe0a080}),
  fence:pbr('rough_plaster_brick',[.5,.5]),
  wood:pbr('wood_planks_dirt',[1,1],{tint:0x9a7656}),
  frame:col(0x6b4a2e,{roughness:.6}),glass:new THREE.MeshStandardMaterial({color:lin(0xcfe8f2),roughness:.05,metalness:.1,transparent:true,opacity:.28,depthWrite:false}),
  counterBody:col(0xe9e4d6,{roughness:.9}),ceiling:col(0xeee6d4,{roughness:1}),steel:col(0xb9c1c6,{roughness:.25,metalness:.8}),black:col(0x1d1f22,{roughness:.5}),
  white:col(0xf4f4f0,{roughness:.35}),neighborWall:pbr('plastered_wall_04',[.3,.3],{tint:0xd2e6cf}),neighborWall2:pbr('plastered_wall_04',[.3,.3],{tint:0xf2dcc0})
};
/* ---------- tanah, jalan, pagar ---------- */
const ground=mesh(new THREE.PlaneGeometry(16,11),M.soil,0,0,3.6);ground.rotation.x=-Math.PI/2;
for(const [x,z,w,d] of [[-5.6,8,2.4,1.6],[5.4,2.2,2.4,3],[-5.8,3,1.6,2.4],[3,8.3,3,1]]){const g=mesh(new THREE.PlaneGeometry(w,d),M.grass,x,.004,z);g.rotation.x=-Math.PI/2;g.material=M.grass}
sbox(1.1,.06,3.2,M.path,-.15,.03,1.75,0);
/* pagar bata setengah plester */
sbox(14.4,1.3,.18,M.fence,0,.65,9);sbox(.18,1.3,9.2,M.fence,-7.1,.65,4.4);sbox(.18,1.3,9.2,M.fence,7.1,.65,4.4);
for(const x of[-7.1,-3.5,0,3.5,7.1])sbox(.3,1.45,.3,M.extWall,x,.72,9);
/* tetangga & tiang listrik: kesan permukiman padat */
function neighbor(x,z,w,d,ry,wm){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,2.8,d),wm);m.position.y=1.4;g.add(m);
  const rg=new THREE.CylinderGeometry(.01,Math.hypot(w,d)*.62,1.5,4,1);const r=new THREE.Mesh(rg,M.roof);r.position.y=3.5;r.rotation.y=Math.PI/4;r.scale.set(w/Math.hypot(w,d)*1.5,1,d/Math.hypot(w,d)*1.5);g.add(r);root.add(g)}
neighbor(-11,4,6,7,0,M.neighborWall);neighbor(11,3,6,8,0,M.neighborWall2);neighbor(-4,14,7,6,0,M.neighborWall2);neighbor(5,14.5,8,6,0,M.neighborWall);neighbor(-12,-6,6,8,0,M.neighborWall2);neighbor(12,-7,6,8,0,M.neighborWall);
sbox(.22,7,.22,col(0x8f8f8a),6.4,3.5,10.2);sbox(1.6,.1,.1,col(0x8f8f8a),6.4,6.6,10.2);
{const cab=new THREE.LineBasicMaterial({color:0x222222});for(const dz of[-.6,.6]){const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(V(-14+t*20.4,6.6-Math.sin(t*Math.PI)*.6,10.2+dz*.1))}add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),cab))}}

/* ---------- rumah: dinding luar ---------- */
const H=2.9;
function wallX(z,x0,x1,mat,holes,t=.2){ /* dinding sejajar sumbu X, holes=[[xa,xb,ya,yb]] */
  const segs=[[x0,x1]];holes=(holes||[]).slice().sort((a,b)=>a[0]-b[0]);let cur=x0;
  for(const h of holes){if(h[0]>cur)sbox(h[0]-cur,H,t,mat,(cur+h[0])/2,H/2,z,0,1);if(h[2]>0)sbox(h[1]-h[0],h[2],t,mat,(h[0]+h[1])/2,h[2]/2,z,0,1);sbox(h[1]-h[0],H-h[3],t,mat,(h[0]+h[1])/2,(H+h[3])/2,z,0,1);cur=h[1]}
  if(x1>cur)sbox(x1-cur,H,t,mat,(cur+x1)/2,H/2,z,0,1)}
function wallZ(x,z0,z1,mat,holes,t=.2){let cur=z0;holes=(holes||[]).slice().sort((a,b)=>a[0]-b[0]);
  for(const h of holes){if(h[0]>cur)sbox(t,H,h[0]-cur,mat,x,H/2,(cur+h[0])/2,0,1);if(h[2]>0)sbox(t,h[2],h[1]-h[0],mat,x,h[2]/2,(h[0]+h[1])/2,0,1);sbox(t,H-h[3],h[1]-h[0],mat,x,(H+h[3])/2,(h[0]+h[1])/2,0,1);cur=h[1]}
  if(z1>cur)sbox(t,H,z1-cur,mat,x,H/2,(cur+z1)/2,0,1)}
const DOOR=[-.6,.3,0,2.1],WINA=[1.3,2.5,1.05,2.05],WINB=[-2.4,-1.2,1.15,2.05];
/* dinding belakang rumah (menghadap halaman): luar plester krem, dalam plester hijau muda */
wallX(.1,-5.2,4.9,M.extWall,[DOOR,WINA,[-4.2,-3.2,1.05,2.05]],.1);wallX(-.02,-1.45,4.55,M.intWall,[DOOR,WINA],.1);
sbox(10.1,.45,.04,M.extBase,-.15,.225,.17);
wallZ(4.85,-7.6,.15,M.extWall,[WINB],.1);wallZ(4.55,-3.55,-.07,M.intWall,[WINB],.1);
wallZ(-5.15,-7.6,.15,M.extWall,[],.1);wallX(-7.6,-5.2,4.9,M.extWall,[],.1);
/* dinding dalam dapur */
wallZ(-1.5,-3.6,-.07,M.intWall,[[-2.7,-1.8,0,2.05]],.1);wallX(-3.6,-1.5,4.55,M.intWall,[],.1);
/* lantai & plafon dapur */
{const f=mesh(new THREE.PlaneGeometry(6.1,3.6),M.floor,1.53,.005,-1.8);f.rotation.x=-Math.PI/2;
 const c=mesh(new THREE.PlaneGeometry(6.1,3.6),M.ceiling,1.53,2.78,-1.8);c.rotation.x=Math.PI/2}
sbox(.95,.08,.35,M.path,-.15,.04,.28);/* ambang pintu */
/* atap pelana genteng + lisplang */
{const ov=.7,ridgeY=4.35,eaveY=2.75,zF=.15+ov,zB=-7.6-ov,zm=(zF+zB)/2,half=(zF-zB)/2,len=Math.hypot(half,ridgeY-eaveY),ang=Math.atan2(ridgeY-eaveY,half);
 for(const s of[1,-1]){const g=new THREE.BoxGeometry(10.1+1.2,.06,len);const r=new THREE.Mesh(g,M.roof);r.position.set(-.15,(ridgeY+eaveY)/2,zm+s*half/2);r.rotation.x=s*ang;root.add(r);
   const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*5.5,uv.getY(i)*2.2)}
 sbox(11.3,.18,.04,M.frame,-.15,eaveY-.06,zF);sbox(11.3,.18,.04,M.frame,-.15,eaveY-.06,zB);
 for(const x of[-5.15,4.85]){const sh=new THREE.Shape();sh.moveTo(-7.6,H);sh.lineTo(.15,H);sh.lineTo(-3.72,ridgeY-.05);sh.lineTo(-7.6,H);const g=new THREE.ShapeGeometry(sh);
   const pos=g.attributes.position;for(let i=0;i<pos.count;i++){const zz=pos.getX(i),yy=pos.getY(i);pos.setXYZ(i,0,yy,zz)}g.computeVertexNormals();const m=new THREE.Mesh(g,M.extWall);m.position.x=x;m.material.side=THREE.DoubleSide;root.add(m)}}
/* talang (seng) di tepi atap belakang */
sbox(11.3,.1,.12,M.steel,-.15,2.66,.86);sbox(.08,2.6,.08,M.steel,-2.6,1.33,.82);

/* ---------- pintu & jendela ---------- */
function frameRect(x0,x1,y0,y1,z,ax){const t=.06,d=.14;const fx=(a,b,c,w,h,dd)=>ax==='x'?sbox(w,h,dd,M.frame,a,b,c):sbox(dd,h,w,M.frame,c,b,a);
  fx(x0-t/2,(y0+y1)/2,z,t,y1-y0+t,d);fx(x1+t/2,(y0+y1)/2,z,t,y1-y0+t,d);fx((x0+x1)/2,y1+t/2,z,x1-x0+t*2,t,d);if(y0>.01)fx((x0+x1)/2,y0-t/2,z,x1-x0+t*2,t,d)}
frameRect(DOOR[0],DOOR[1],0,DOOR[3],.05,'x');frameRect(WINA[0],WINA[1],WINA[2],WINA[3],.05,'x');frameRect(-4.2,-3.2,1.05,2.05,.12,'x');
frameRect(WINB[0],WINB[1],WINB[2],WINB[3],4.75,'z');
/* daun pintu kayu terbuka ke dalam */
{const g=new THREE.Group();g.position.set(DOOR[0],0,-.02);g.rotation.y=-1.35;const leaf=new THREE.Mesh(new THREE.BoxGeometry(.88,2.06,.04),pbr('wood_planks_dirt',[1,2],{tint:0x8d6a48}));leaf.position.set(.45,1.03,0);g.add(leaf);root.add(g)}
/* pintu tertutup ke ruang dalam (zona 3–6 belum dibuka) */
{const leaf=mesh(new THREE.BoxGeometry(.04,2.03,.88),pbr('wood_planks_dirt',[1,2],{tint:0x7a5a3d}),-1.47,1.02,-2.25);sbox(.06,.06,.12,M.steel,-1.43,1.0,-1.95)}
/* jendela kaca nako/casement */
function leafPane(w,h){const g=new THREE.Group();const fr=.045;const mk=(a,b,c,x,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),M.frame);m.position.set(x,y,0);g.add(m)};
  mk(w,fr,.04,w/2,fr/2);mk(w,fr,.04,w/2,h-fr/2);mk(fr,h,.04,fr/2,h/2);mk(fr,h,.04,w-fr/2,h/2);const gl=new THREE.Mesh(new THREE.PlaneGeometry(w-fr*2,h-fr*2),M.glass);gl.position.set(w/2,h/2,0);g.add(gl);return g}
/* jendela A (belakang, di atas bak cuci): terbuka ke luar */
for(const s of[0,1]){const w=(WINA[1]-WINA[0])/2,h=WINA[3]-WINA[2];const g=new THREE.Group();g.position.set(s?WINA[1]:WINA[0],WINA[2],.12);const p=leafPane(w,h);if(s){p.position.x=-w}g.add(p);g.rotation.y=s?-1.2:1.2;root.add(g)}
/* jendela samping kamar lain (tertutup, dekor) */
{const p=leafPane(1,1);p.position.set(-4.2,1.05,.14);root.add(p)}
/* jendela B (samping dekat kompor): dua daun, bisa dibuka saat intervensi */
const winB=[];for(const s of[0,1]){const w=(WINB[1]-WINB[0])/2,h=WINB[3]-WINB[2];const g=new THREE.Group();g.position.set(4.8,WINB[2],s?WINB[1]:WINB[0]);g.rotation.y=-Math.PI/2;const p=leafPane(w,h);if(s)p.position.x=-w;g.add(p);root.add(g);winB.push({g,s})}
/* teralis sederhana */
for(let i=1;i<4;i++){sbox(.02,1.0,.02,M.black,4.83,1.6,WINB[0]+i*.3)}

/* ---------- dapur: meja beton keramik (L) ---------- */
const CT=.86;
sbox(3.9,CT-.06,.6,M.counterBody,2.55,(CT-.06)/2,-.37,0,1);sbox(3.96,.06,.64,M.tileWall,2.55,CT-.03,-.37,0,2);
sbox(.6,CT-.06,2.6,M.counterBody,4.22,(CT-.06)/2,-1.97,0,1);sbox(.64,.06,2.64,M.tileWall,4.22,CT-.03,-1.97,0,2);
/* keramik dinding di atas meja */
sbox(3.9,.6,.02,M.tileWall,2.55,CT+.3,-.08,0,2.5);sbox(.02,.6,2.6,M.tileWall,4.53,CT+.3,-1.97,0,2.5);
/* bak cuci + kran (objek normal) */
sbox(.62,.04,.44,M.steel,1.9,CT+.005,-.36);sbox(.5,.18,.36,col(0x8d969b,{roughness:.3,metalness:.7}),1.9,CT-.08,-.36);
sbox(.04,.28,.04,M.steel,1.9,CT+.14,-.12);sbox(.04,.04,.2,M.steel,1.9,CT+.27,-.21);
sbox(.07,.16,.07,col(0x2f9f62,{roughness:.3}),2.3,CT+.08,-.18);/* sabun */
/* rak piring */
sbox(.46,.03,.28,M.steel,1.25,CT+.02,-.36);for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.012,20),M.white);p.rotation.x=Math.PI/2;p.rotation.z=.15;p.position.set(1.08+i*.08,CT+.13,-.36);root.add(p)}
/* kompor gas 2 tungku */
sbox(.42,.1,.68,M.black,4.22,CT+.05,-1.75);for(const dz of[-.17,.17]){const b=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,6,16),M.steel);b.rotation.x=Math.PI/2;b.position.set(4.22,CT+.11,-1.75+dz);root.add(b)}
/* jelaga di dinding atas kompor (kondisi tetap) */
{const t=ctex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h*.85,10,w/2,h*.8,w*.55);g.addColorStop(0,'rgba(20,16,12,.65)');g.addColorStop(1,'rgba(20,16,12,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const s=mesh(new THREE.PlaneGeometry(1.1,1.2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),4.5,CT+.85,-1.75);s.rotation.y=-Math.PI/2}
/* bayangan gelap area kompor (hilang setelah jendela dibuka) */
const dim=new THREE.Group();root.add(dim);
{const t=ctex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const dm=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});
 const a=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.8),dm);a.rotation.y=-Math.PI/2;a.position.set(4.49,1.4,-1.9);dim.add(a);
 const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),dm);b.rotation.x=-Math.PI/2;b.position.set(3.6,.012,-1.9);dim.add(b);
 const c2=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),dm);c2.rotation.x=-Math.PI/2;c2.position.set(4.22,CT+.003,-2.1);dim.add(c2)}
/* (sinar jendela dihapus: terlihat janggal di headset) */
if(0){const t=ctex(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,244,214,.35)');g.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const sh=mesh(new THREE.PlaneGeometry(1.2,2.2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),1.9,1.25,-.9);sh.rotation.x=-.75}
const shaftB=mesh(new THREE.PlaneGeometry(1.2,2.2),new THREE.MeshBasicMaterial({map:ctex(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,244,214,.35)');g.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),3.8,1.3,-1.8);shaftB.rotation.set(0,-Math.PI/2,0);shaftB.rotation.order='YXZ';shaftB.rotation.x=-.7;shaftB.visible=false;
/* lampu plafon */
sbox(.12,.05,.12,M.white,1.5,2.75,-1.8);{const b=mesh(new THREE.SphereGeometry(.055,12,8),col(0xffffff,{emissive:0x666655}),1.5,2.66,-1.8)}
/* kulkas (normal) */
sbox(.66,1.55,.64,M.white,-1.05,.78,-3.18);sbox(.03,.32,.04,M.steel,-.71,1.15,-2.95);sbox(.02,.012,.6,col(0xcfcfcf),-.72,1.12,-3.18);
/* label pintu tertutup */
{const sg=textPlane(['Ruang tengah','Zona 3–6: tahap pengembangan berikutnya'],{w:640,h:150,ww:.62,fs:34,fs2:24,pad:56});sg.position.set(-1.43,2.25,-2.25);sg.rotation.y=Math.PI/2;root.add(sg)}
/* papan zona */
{const z1=textPlane(['Zona 1 · Halaman','Pengendalian vektor'],{w:640,h:150,ww:.75,fs:40,fs2:28,pad:58,border:'#bcdc12'});z1.position.set(1.0,2.35,.2);root.add(z1);
 const z2=textPlane(['Zona 2 · Dapur','Higiene sanitasi pangan'],{w:640,h:150,ww:.62,fs:40,fs2:28,pad:58,border:'#bcdc12'});z2.position.set(.6,2.35,-3.5);root.add(z2)}

/* ---------- jemuran, pohon pisang, tanaman ---------- */
sbox(.05,1.9,.05,M.steel,-4.8,.95,6.2);sbox(.05,1.9,.05,M.steel,-1.4,.95,6.2);
{const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(V(-4.8+t*3.4,1.86-Math.sin(t*Math.PI)*.08,6.2))}add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x333333})));
 const cl=[0x2f6fb3,0xe7c44a,0xd85b5b,0xf2f2f2,0x58a65c];cl.forEach((c,i)=>{const m=mesh(new THREE.PlaneGeometry(.45,.6),col(c,{side:THREE.DoubleSide,roughness:1}),-4.4+i*.65,1.52,6.2);m.rotation.y=.05*(i%2?1:-1)})}
const bananaLeaf=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:.8,alphaTest:.5,map:ctex(128,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#4f8a2e';c.beginPath();c.moveTo(w/2,0);c.quadraticCurveTo(w,h*.35,w*.55,h);c.lineTo(w*.45,h);c.quadraticCurveTo(0,h*.35,w/2,0);c.fill();c.strokeStyle='#8db85a';c.lineWidth=5;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.strokeStyle='rgba(30,60,20,.5)';c.lineWidth=2;for(let y=20;y<h;y+=16){c.beginPath();c.moveTo(w/2,y);c.lineTo(w*.08,y+30);c.moveTo(w/2,y);c.lineTo(w*.92,y+30);c.stroke()}})});
function banana(x,z,s){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,2.2,10),col(0x7d8a4a,{roughness:.9}));tr.position.y=1.1;g.add(tr);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const l=new THREE.Mesh(new THREE.PlaneGeometry(.55,1.9),bananaLeaf);l.position.set(Math.sin(a)*.55,2.25,Math.cos(a)*.55);l.rotation.set(0,a,0);l.rotateX(1.05+Math.random()*.3);g.add(l)}root.add(g)}
banana(5.1,7.1,1.1);banana(6.2,5.4,.9);banana(-6.1,8.1,1);
function bush(x,z,s){const m=col(0x3f7a35,{roughness:.9});for(let i=0;i<4;i++){const b=mesh(new THREE.IcosahedronGeometry(.32*s,0),m,x+(Math.random()-.5)*.5*s,.25*s+Math.random()*.15,z+(Math.random()-.5)*.4*s);b.rotation.y=Math.random()*3}}
bush(-6.4,4,1.2);bush(6.4,1.2,1.1);bush(-6.4,1.2,1);

/* ---------- loader model Poly Haven ---------- */
const GL=new THREE.GLTFLoader();if(window.MeshoptDecoder)GL.setMeshoptDecoder(MeshoptDecoder);
const glbCache={};
function model(name,o,cb){const go=src=>{const m=src.clone(true);m.position.set(o.x||0,o.y||0,o.z||0);m.rotation.set(0,o.ry||0,0);if(o.s)typeof o.s==='number'?m.scale.setScalar(o.s):m.scale.set(...o.s);
    if(o.tint)m.traverse(n=>{if(n.isMesh){n.material=n.material.clone();n.material.color.multiply(lin(o.tint))}});(o.parent||root).add(m);cb&&cb(m)};
  if(glbCache[name]){if(glbCache[name].scene)go(glbCache[name].scene);else glbCache[name].q.push(go);return}
  glbCache[name]={q:[go]};GL.load(BASE+'model/'+name+'.glb',g=>{g.scene.traverse(n=>{if(n.isMesh&&n.material.map)n.material.map.anisotropy=ANI});glbCache[name].scene=g.scene;glbCache[name].q.forEach(f=>f(g.scene));glbCache[name].q=[]},undefined,e=>console.warn('model gagal',name,e))}

/* ---------- objek inspeksi: proksi klik (tidak terlihat) + anchor ---------- */
const objects={};const proxyM=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false});
function inspect(id,x,y,z,w,h,d){const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),proxyM);p.position.set(x,y,z);root.add(p);ctx.pick(p,'o:'+id);objects[id]={proxy:p,anchor:V(x,y+h/2,z),state:{}};return objects[id]}

/* ===== ZONA 1: HALAMAN ===== */
/* tempayan terbuka (temuan) */
const tempayan=new THREE.Group();tempayan.position.set(-2.0,0,1.05);root.add(tempayan);
model('planter_pot_clay',{s:2.7,parent:tempayan});
const waterMat=new THREE.MeshStandardMaterial({color:lin(0x4f6a63),roughness:.08,metalness:.3,transparent:true,opacity:.92});
const tw=new THREE.Mesh(new THREE.CircleGeometry(.33,28),waterMat);tw.rotation.x=-Math.PI/2;tw.position.y=.5;tempayan.add(tw);
const lid=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.04,28),M.wood);lid.position.y=.6;lid.visible=false;tempayan.add(lid);
{const k=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.05,10),M.frame);k.position.y=.04;lid.add(k)}
inspect('tempayan',-2.0,.3,1.05,.8,.62,.8);
/* jentik: titik gelap kecil bergerak */
function larvae(parent,n,r,y){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),ph=[];for(let i=0;i<n;i++){const a=Math.random()*6.28,rr=Math.sqrt(Math.random())*r;pos.set([Math.cos(a)*rr,y,Math.sin(a)*rr],i*3);ph.push(Math.random()*6.28)}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:0x2a2a22,size:.014}));p.userData={ph,y,base:pos.slice()};parent.add(p);return p}
const L1=larvae(tempayan,22,.28,.505);
/* drum biru bertutup (normal) */
model('barrel_03',{x:-3.3,z:.95,s:.92});inspect('drum',-3.3,.43,.95,.62,.86,.62);
{const note=textPlane(['Kuras: tiap Minggu','terakhir 4 hari lalu'],{w:384,h:150,ww:.3,fs:30,fs2:24,pad:54,bg:'rgba(250,248,235,.95)',color:'#333',sub:'#555'});note.position.set(-3.3,1.25,.22);root.add(note)}
/* pot tanaman + tatakan kering (normal) */
model('potted_plant_04',{x:-.95,z:.48,s:2.2});{const t=mesh(new THREE.CylinderGeometry(.24,.22,.03,24),col(0xa65b3a,{roughness:.8}),-.95,.015,.48)}
inspect('pot',-.95,.3,.48,.5,.62,.5);
/* ban bekas berisi air (temuan) */
const ban=new THREE.Group();ban.position.set(4.25,0,6.0);root.add(ban);
model('old_tyre',{s:1,parent:ban,ry:0},m=>{m.rotation.x=-Math.PI/2;m.position.y=.08});model('old_tyre',{parent:ban},m=>{m.rotation.x=-Math.PI/2;m.rotation.z=.4;m.position.set(.05,.24,.02)});
{const w=new THREE.Mesh(new THREE.RingGeometry(.17,.27,24),new THREE.MeshStandardMaterial({color:lin(0x5a5440),roughness:.1,metalness:.2,transparent:true,opacity:.9}));w.rotation.x=-Math.PI/2;w.position.y=.27;ban.add(w)}
const L2=larvae(ban,10,.24,.275);inspect('ban',4.25,.2,6.0,.75,.42,.75);
/* genangan (temuan) */
const blob=(c,w,h,k)=>{c.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,r=w*.42*k*(1+.12*Math.sin(a*3)+.07*Math.cos(a*5));const x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r*.7;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()};
const puddleT=ctex(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(60,34,24,.55)';blob(c,w,h,1.08);c.fill();const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(95,110,112,.9)');g.addColorStop(.5,'rgba(62,58,46,.92)');g.addColorStop(1,'rgba(88,104,110,.9)');c.fillStyle=g;blob(c,w,h,.95);c.fill();
  c.strokeStyle='rgba(220,235,240,.35)';c.lineWidth=3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(w*.3+i*14,h*.35+i*6);c.lineTo(w*.45+i*14,h*.33+i*6);c.stroke()}});
const puddle=mesh(new THREE.PlaneGeometry(1.8,1.3),new THREE.MeshStandardMaterial({map:puddleT,transparent:true,roughness:.15,metalness:0,depthWrite:false}),1.6,.012,4.7);puddle.rotation.x=-Math.PI/2;
const patch=mesh(new THREE.PlaneGeometry(1.9,1.4),new THREE.MeshStandardMaterial({map:tex('brown_mud_02',[1,1]),transparent:true,alphaMap:puddleT,roughness:1}),1.6,.011,4.7);patch.rotation.x=-Math.PI/2;patch.visible=false;
const puddleL=new THREE.Group();puddleL.position.set(1.6,0,4.7);root.add(puddleL);const L3=larvae(puddleL,8,.4,.015);
inspect('genangan',1.6,.05,4.7,1.6,.12,1.1);
/* dekor halaman */
model('plastic_monobloc_chair_01',{x:2.7,z:.75,ry:Math.PI+.3});model('plastic_crate_02',{x:3.5,z:.5,ry:.2});model('watering_can_metal_01',{x:-2.9,z:.55,ry:1.2});

/* ===== ZONA 2: DAPUR ===== */
/* meja makan + lauk terbuka (temuan) */
model('painted_wooden_table',{x:1.25,z:-2.25,s:[.55,.8,.8],ry:0,tint:0xd8c8b0});
model('painted_wooden_chair_01',{x:.8,z:-1.6,ry:Math.PI});model('painted_wooden_chair_01',{x:1.7,z:-2.95,ry:0});
const TY=.77;
model('wicker_basket_02',{x:.85,y:TY,z:-2.3,s:.9});model('jug_01',{x:1.75,y:TY,z:-2.45,s:.9});
const plate=new THREE.Group();plate.position.set(1.3,TY,-2.15);root.add(plate);
{const p=new THREE.Mesh(new THREE.CylinderGeometry(.15,.11,.02,24),M.white);p.position.y=.01;plate.add(p);
 const fishM=col(0xb5782f,{roughness:.55});for(const [dx,dz,r] of[[-.04,.02,.4],[.05,-.03,-.3]]){const f=new THREE.Mesh(new THREE.SphereGeometry(.05,12,8),fishM);f.scale.set(1.8,.45,.8);f.position.set(dx,.035,dz);f.rotation.y=r;plate.add(f)}
 const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.09,.06,.06,20),M.white);bowl.position.set(.24,.03,.06);plate.add(bowl);const sayur=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.01,16),col(0x5c8a2e));sayur.position.set(.24,.055,.06);plate.add(sayur)}
const tudung=new THREE.Mesh(new THREE.SphereGeometry(.3,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({roughness:.9,side:THREE.DoubleSide,map:ctex(256,256,(c,w,h)=>{c.fillStyle='#c9a66b';c.fillRect(0,0,w,h);c.strokeStyle='#8f6e3c';c.lineWidth=3;for(let i=0;i<w;i+=10){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}})}));
tudung.scale.y=.6;tudung.position.set(1.38,TY,-2.12);tudung.visible=false;root.add(tudung);
/* lalat */
const flies=new THREE.Group();flies.position.set(1.3,TY+.05,-2.15);root.add(flies);
const flyM=new THREE.MeshBasicMaterial({color:0x111111});const flyList=[];for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.009,6,4),flyM);f.scale.set(1.4,.8,1);flies.add(f);flyList.push({f,ph:Math.random()*6.28,r:.05+Math.random()*.12,sp:2+Math.random()*3})}
inspect('lauk',1.35,TY+.08,-2.15,.62,.2,.42);
/* talenan: ayam mentah + lalapan di talenan yang sama (temuan) */
const board=new THREE.Group();board.position.set(3.35,CT,-.4);root.add(board);
model('wooden_cutting_board',{parent:board,s:1});model('fish_knife',{parent:board},m=>{m.rotation.set(-Math.PI/2,0,1.3);m.position.set(.05,.03,.09)});
const chicken=new THREE.Group();board.add(chicken);{const cm=col(0xe9b8a4,{roughness:.45});for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),cm);c.scale.set(1.4,.55,1);c.position.set(-.12+i*.05,.035,-.03+((i%2)*.04));chicken.add(c)}}
const cucumber=new THREE.Group();board.add(cucumber);{const um=col(0x9cc46a,{roughness:.6});for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.008,14),um);c.position.set(.1+(i%3)*.04,.03,.04-(i>2?.045:0));cucumber.add(c)}}
const board2=new THREE.Group();board2.position.set(2.75,CT,-.42);board2.visible=false;root.add(board2);model('wooden_cutting_board',{parent:board2,s:.85,tint:0xb7d3a8});
const cucBowl=new THREE.Mesh(new THREE.CylinderGeometry(.08,.055,.05,18),M.white);cucBowl.position.set(2.75,CT+.03,-.42);cucBowl.visible=false;root.add(cucBowl);
inspect('talenan',3.35,CT+.06,-.4,.5,.14,.32);
/* kulkas (normal) */
inspect('kulkas',-1.05,.78,-3.18,.7,1.58,.68);
/* jendela B + kardus (temuan) */
const boxes=new THREE.Group();root.add(boxes);
{sbox(.45,.04,1.3,M.wood,4.25,CT+.42,-1.8);for(const z of[-2.25,-1.35])sbox(.45,.42,.04,M.wood,4.25,CT+.21,z+.0);
 const bp=[[4.25,CT,-2.05,0],[4.25,CT,-1.5,.1],[4.25,CT+.44,-2.05,-.1],[4.25,CT+.44,-1.55,0],[4.22,CT+.78,-1.8,.2]];
 bp.forEach(([x,y,z,r])=>model('cardboard_box_01',{x,y,z,ry:Math.PI/2+r,s:.95,parent:boxes}))}
const boxesAfter=new THREE.Group();boxesAfter.visible=false;root.add(boxesAfter);
[[3.1,0,-3.2,0],[3.55,0,-3.2,.1],[3.3,.33,-3.2,-.1]].forEach(([x,y,z,r])=>model('cardboard_box_01',{x,y,z,ry:r,s:.95,parent:boxesAfter}));
inspect('jendela',4.72,1.6,-1.8,.25,1.1,1.3);
/* titik ukur pencahayaan (dua: bermasalah & normal) */
function tape(x,z,ry){const g=new THREE.Group();const m=col(0xf2cc2a,{roughness:.6});for(const r of[0,Math.PI/2]){const s=new THREE.Mesh(new THREE.BoxGeometry(.16,.003,.03),m);s.rotation.y=r;g.add(s)}g.position.set(x,CT+.003,z);g.rotation.y=ry||0;root.add(g)}
tape(4.15,-1.05);inspect('luxkompor',4.15,CT+.05,-1.05,.3,.1,.3);
tape(2.6,-.42);inspect('luxmeja',2.6,CT+.05,-.42,.3,.1,.3);
/* lemari + kotoran tikus + karung beras (temuan) */
model('painted_wooden_cabinet',{x:-1.13,z:-1.05,ry:Math.PI/2,s:.85});
const dropM=col(0x2a2018,{roughness:.8});const drops=new THREE.Group();root.add(drops);const dropG=new THREE.SphereGeometry(.006,6,4);
for(let i=0;i<26;i++){const d=new THREE.Mesh(dropG,dropM);d.position.set(-.72+Math.random()*.22,.006,-.5-Math.random()*.35);d.rotation.set(Math.PI/2,0,Math.random()*3);d.scale.set(1,2.2,1);drops.add(d)}
const sack=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.5,12,1),new THREE.MeshStandardMaterial({color:lin(0xe8e2cf),roughness:.95,map:ctex(64,64,(c,w,h)=>{c.fillStyle='#e8e2cf';c.fillRect(0,0,w,h);c.strokeStyle='#cfc6ad';for(let i=0;i<w;i+=4){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}})}));sack.position.set(-.95,.25,-.25);root.add(sack);
{const rice=mesh(new THREE.CylinderGeometry(.08,.11,.02,10),col(0xf3efe2),-.74,.01,-.18)}
const bin=new THREE.Group();bin.visible=false;bin.position.set(-.95,0,-.25);root.add(bin);{const b=new THREE.Mesh(new THREE.BoxGeometry(.4,.45,.35),col(0x3f7fb0,{roughness:.4}));b.position.y=.225;bin.add(b);const l=new THREE.Mesh(new THREE.BoxGeometry(.43,.05,.38),col(0x2e6690,{roughness:.4}));l.position.y=.47;bin.add(l)}
inspect('lemari',-.95,.22,-.7,.6,.44,1.1);
/* bak cuci (normal) */
inspect('wastafel',1.9,CT+.08,-.36,.7,.2,.5);
/* dekor dapur */
model('small_lpg_tank',{x:3.7,z:-3.05,s:.8});model('pot_enamel_01',{x:4.22,y:CT+.11,z:-1.92,s:1.05});model('ceramic_pot',{x:3.0,y:CT,z:-.38,s:.42});model('wooden_stool_01',{x:2.3,z:-1.2,s:.9});

flush();

/* ---------- titik teleport ---------- */
const spots=[
  {name:'Halaman: tengah',zone:'halaman',x:.2,z:6.6,yaw:0},
  {name:'Halaman: tempayan, drum & pot',zone:'halaman',x:-2.2,z:2.6,yaw:0},
  {name:'Halaman: genangan & ban bekas',zone:'halaman',x:2.6,z:3.4,yaw:-2.35},
  {name:'Dapur: pintu & meja makan',zone:'dapur',x:-.1,z:-.85,yaw:-.85},
  {name:'Dapur: meja kerja & kompor',zone:'dapur',x:2.9,z:-1.55,yaw:-1.05},
  {name:'Dapur: lemari & kulkas',zone:'dapur',x:.6,z:-2.0,yaw:1.75}];
const VIEW={tempayan:1,drum:1,pot:1,ban:2,genangan:2,lauk:3,talenan:4,jendela:4,luxkompor:4,luxmeja:4,lemari:5,kulkas:5,wastafel:4};
function walkable(x,z){if(x>-6.7&&x<6.7&&z>.45&&z<8.6)return true;if(x>-1.15&&x<3.75&&z>-3.25&&z<-.5)return true;if(x>-.55&&x<.25&&z>-.7&&z<.7)return true;return false}

/* ---------- Invisible Hazard: lapisan ilustratif ---------- */
const hazards={};const hzGroup=id=>{const g=new THREE.Group();g.visible=false;root.add(g);hazards[id]=g;return g};
const glowT=ctex(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
const halo=(color,s)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.7}));sp.scale.set(s,s,1);return sp};
const hzItems=[];
function vectorSite(id,pos,r,mosq,color=0xff8a1f){const g=new THREE.Group();g.position.copy(pos);hazards.vektor.add(g);const ring=new THREE.Mesh(new THREE.RingGeometry(r*.9,r,40),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;g.add(ring);
  const h=halo(color,r*2.4);h.position.y=.2;g.add(h);let pts=null;
  if(mosq){const n=mosq,geo=new THREE.BufferGeometry(),p=new Float32Array(n*3);geo.setAttribute('position',new THREE.BufferAttribute(p,3));pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x222222,size:.03}));g.add(pts)}
  hzItems.push({kind:'vec',id,g,ring,pts,h,r});return g}
hzGroup('vektor');hzGroup('mikro');hzGroup('udara');hzGroup('air');hzGroup('silang');
vectorSite('tempayan',V(-2.0,.62,1.05),.45,16);vectorSite('ban',V(4.25,.3,6.0),.5,12);vectorSite('genangan',V(1.6,.03,4.7),.85,14);vectorSite('lemari',V(-.72,.02,-.65),.35,0,0xb5651d);
function specks(id,pos,sx,sz,n,y){const geo=new THREE.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([(Math.random()-.5)*sx,Math.random()*y,(Math.random()-.5)*sz],i*3);geo.setAttribute('position',new THREE.BufferAttribute(p,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x52ff7a,size:.018,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));pts.position.copy(pos);hazards.mikro.add(pts);hzItems.push({kind:'mik',id,g:pts});return pts}
specks('lauk',V(1.32,TY+.02,-2.15),.5,.32,140,.12);specks('talenan',V(3.35,CT+.02,-.4),.45,.28,120,.06);specks('lemari',V(-.72,.01,-.65),.35,.45,50,.05);
/* garis aliran beranimasi (kerucut kecil bergerak sepanjang kurva) */
function flow(group,id,pts,color,n,size,speed){const curve=new THREE.CatmullRomCurve3(pts);const geo=new THREE.ConeGeometry(size*.5,size*1.6,6);geo.rotateX(Math.PI/2);
  const im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.85,depthWrite:false}),n);group.add(im);const it={kind:'flow',id,im,curve,n,speed,off:Math.random()};hzItems.push(it);return it}
const tmpM=new THREE.Matrix4(),tmpQ=new THREE.Quaternion(),tmpP=V(),tmpT=V(),zAx=V(0,0,1),one=V(1,1,1);
/* udara */
const airA=flow(hazards.udara,'airA',[V(1.9,1.6,.6),V(1.9,1.5,-.6),V(1.2,1.4,-1.6),V(.4,1.3,-1.4),V(-.15,1.3,-.5),V(-.15,1.3,.6)],0x8fd4ff,22,.035,.12);
const swirl=flow(hazards.udara,'swirl',(()=>{const a=[];for(let i=0;i<=16;i++){const t=i/16*Math.PI*2;a.push(V(3.9+Math.cos(t)*.35,1.6+Math.sin(t*2)*.08,-1.8+Math.sin(t)*.45))}return a})(),0xffb36b,12,.035,.05);
const airB=flow(hazards.udara,'airB',[V(5.4,1.6,-1.8),V(4.4,1.6,-1.8),V(3.2,1.5,-1.6),V(1.5,1.4,-1.1),V(.2,1.3,-.6),V(-.15,1.3,.6)],0x8fd4ff,22,.035,.12);airB.im.visible=false;
/* air: limpasan talang/atap & halaman ke tempayan terbuka */
const w1=flow(hazards.air,'tempayan',[V(-2.6,2.6,.85),V(-2.6,.4,.85),V(-2.3,.15,1.1),V(-2.0,.55,1.05)],0x3aa0ff,14,.06,.18);
const w2=flow(hazards.air,'genangan',[V(1.6,.05,4.7),V(.4,.05,3.6),V(-1.2,.05,2.2),V(-2.0,.5,1.25)],0x3aa0ff,18,.06,.12);
/* kontaminasi silang */
const cs=flow(hazards.silang,'talenan',[V(3.2,CT+.06,-.43),V(3.32,CT+.12,-.35),V(3.42,CT+.07,-.4),V(3.47,CT+.06,-.37)],0xff4545,8,.035,.25);
{const lbl=textPlane(['mentah → talenan/pisau → lalapan'],{w:640,h:80,ww:.42,fs:30,pad:52,bg:'rgba(80,10,10,.85)'});lbl.position.set(3.35,CT+.32,-.4);hazards.silang.add(lbl);hzItems.push({kind:'lbl',id:'talenan',g:lbl})}

/* ---------- instrumen virtual ---------- */
const tools={};
{ /* Lux meter: badan + layar (angka simulasi) + sensor */
  const g=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.07,.13,.024),col(0x2b2f33,{roughness:.5}));g.add(body);
  const band=new THREE.Mesh(new THREE.BoxGeometry(.072,.03,.026),col(0xf2b705,{roughness:.5}));band.position.y=-.05;g.add(band);
  const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const draw=v=>{x.fillStyle='#b9cdb0';x.fillRect(0,0,256,160);x.fillStyle='#16221a';x.font='700 76px monospace';x.textAlign='right';x.fillText(v,236,98);x.font='600 26px Inter,sans-serif';x.textAlign='left';x.fillText('LUX · SIMULASI',16,140);t.needsUpdate=true};draw('---');
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.056,.035),new THREE.MeshBasicMaterial({map:t}));scr.position.set(0,.025,.0125);g.add(scr);
  const sensor=new THREE.Mesh(new THREE.SphereGeometry(.018,16,8,0,Math.PI*2,0,Math.PI/2),col(0xf7f7f7,{roughness:.2}));sensor.position.set(0,.065,0);g.add(sensor);
  g.userData.draw=draw;tools.lux=g}
{ const g=new THREE.Group();model('magnifying_glass_01',{parent:g,s:.75},m=>{m.position.y=-.06});const torch=new THREE.Mesh(new THREE.CylinderGeometry(.012,.014,.1,10),col(0x333333));torch.rotation.z=Math.PI/2;torch.position.set(-.06,-.05,0);g.add(torch);tools.kaca=g}
function toolDisplay(tool,val){if(tool==='lux')tools.lux.userData.draw(val)}

/* ---------- intervensi: terapkan perubahan sebelum–sesudah ---------- */
const fixed={};
function applyFix(id,on){fixed[id]=on;
  if(id==='tempayan'){lid.visible=on;L1.visible=!on;waterMat.color=lin(on?0x5f8d86:0x4f6a63)}
  if(id==='ban'){ban.visible=!on;objects.ban.proxy.scale.setScalar(on?.6:1)}
  if(id==='genangan'){puddle.visible=!on;patch.visible=on;puddleL.visible=!on}
  if(id==='lauk'){tudung.visible=on;flies.visible=!on}
  if(id==='talenan'){board2.visible=on;cucumber.visible=!on;cucBowl.visible=on}
  if(id==='jendela'){boxes.visible=!on;boxesAfter.visible=on;dim.visible=!on;shaftB.visible=on;winB.forEach(w=>w.g.rotation.y=on?(w.s?-Math.PI/2-1.1:-Math.PI/2+1.1):-Math.PI/2);airA.im.visible=true;swirl.im.visible=!on;airB.im.visible=on}
  if(id==='lemari'){drops.visible=!on;sack.visible=!on;bin.visible=on}
  for(const it of hzItems)if(it.id===id&&it.kind!=='flow')it.g.visible=!on;
  if(id==='tempayan'){w1.im.visible=!on;w2.im.visible=!on&&!fixed.genangan}
  if(id==='genangan')w2.im.visible=!on&&!fixed.tempayan;
  if(id==='talenan')cs.im.visible=!on}
function reset(){for(const id of['tempayan','ban','genangan','lauk','talenan','jendela','lemari'])applyFix(id,false);airA.im.visible=true;toolDisplay('lux','---')}

/* ---------- suara umpan balik ---------- */
let AC=null;const unlock=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}};window.addEventListener('pointerdown',unlock);K.ctrls.forEach(c=>c.addEventListener('select',unlock));
function blip(ok){if(!AC||!KL.settings.sound)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(ok?660:220,t);if(ok)o.frequency.setValueAtTime(880,t+.08);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.3)}

/* ---------- animasi ---------- */
function update(dt,t){
  for(const L of [L1,L2,L3]){if(!L.visible||!L.parent.visible)continue;const a=L.geometry.attributes.position,b=L.userData.base,ph=L.userData.ph;for(let i=0;i<ph.length;i++){a.setY(i,b[i*3+1]-.012*(.5+.5*Math.sin(t*2.2+ph[i])));a.setX(i,b[i*3]+.006*Math.sin(t*5+ph[i]))}a.needsUpdate=true}
  if(flies.visible)for(const f of flyList){const a=t*f.sp+f.ph;f.f.position.set(Math.cos(a)*f.r,.05+.04*Math.sin(a*1.7),Math.sin(a*1.3)*f.r*.7)}
  if(hazards.vektor.visible||hazards.mikro.visible||hazards.udara.visible||hazards.air.visible||hazards.silang.visible)
  for(const it of hzItems){
    if(it.kind==='vec'&&it.g.visible&&hazards.vektor.visible){const s=1+.12*Math.sin(t*3);it.ring.scale.set(s,s,s);it.h.material.opacity=.45+.25*Math.sin(t*3);
      if(it.pts){const a=it.pts.geometry.attributes.position;for(let i=0;i<a.count;i++){const ang=t*(1+i%3*.4)+i;a.setXYZ(i,Math.cos(ang)*it.r*.8*(.5+(i%4)*.15),.25+.25*Math.sin(t*2+i),Math.sin(ang*1.3)*it.r*.8*(.5+(i%4)*.15))}a.needsUpdate=true}}
    if(it.kind==='mik'&&it.g.visible)it.g.material.opacity=.6+.3*Math.sin(t*2);
    if(it.kind==='flow'&&it.im.visible&&it.im.parent.visible){for(let i=0;i<it.n;i++){const u=((i/it.n)+t*it.speed+it.off)%1;it.curve.getPointAt(u,tmpP);it.curve.getTangentAt(u,tmpT);tmpQ.setFromUnitVectors(zAx,tmpT.normalize());tmpM.compose(tmpP,tmpQ,one);it.im.setMatrixAt(i,tmpM)}it.im.instanceMatrix.needsUpdate=true}}}

return{spots,objects,walkable,hazards,tools,toolDisplay,applyFix,reset,update,blip,viewOf:id=>spots[VIEW[id]],root};
});
})();
