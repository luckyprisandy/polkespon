/* AVATAR Human Journey — pustaka geometri & material biologis prosedural (three.js r128)
   Semua bentuk dibuat dari kode (tanpa aset eksternal) supaya ringan untuk Meta Quest 2.
   Rujukan bentuk eritrosit: Evans E, Fung YC. Improved measurements of the erythrocyte geometry.
   Microvasc Res. 1972;4(4):335-347 (persamaan profil bikonkaf). */
(function(){
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lin=c=>new THREE.Color(c).convertSRGBToLinear();

/* ---------- derau sederhana (value noise 3D, deterministik) ---------- */
function hash(x,y,z){let h=x*374761393+y*668265263+z*2147483647;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967295}
function vnoise(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi;
  const s=t=>t*t*(3-2*t),u=s(xf),v=s(yf),w=s(zf);let r=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)r+=hash(xi+i,yi+j,zi+k)*(i?u:1-u)*(j?v:1-v)*(k?w:1-w);return r}
function fbm(x,y,z,o=3){let a=0,f=1,s=.5;for(let i=0;i<o;i++){a+=vnoise(x*f,y*f,z*f)*s;f*=2.03;s*=.5}return a}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};

/* ---------- Eritrosit: profil bikonkaf Evans & Fung (1972) ----------
   z(r)=±0,5·√(1−(r/R)²)·(C0 + C2(r/R)² + C4(r/R)⁴), R=3,91 µm, C0=0,81, C2=7,83, C4=−4,39 µm.
   Hasil: diameter ≈7,8 µm, tebal tepi ≈2,5 µm, tebal tengah ≈0,8 µm. Satuan keluaran: diameter = 1. */
function rbcGeometry(seg=20,steps=14){
  const R=3.91,C0=.81,C2=7.83,C4=-4.39,pts=[];
  const zf=r=>{const q=r/R;return .5*Math.sqrt(Math.max(0,1-q*q))*(C0+C2*q*q+C4*q*q*q*q)};
  for(let i=0;i<=steps;i++){const r=R*Math.sin(i/steps*Math.PI/2);pts.push(new THREE.Vector2(r,zf(r)))}
  for(let i=steps-1;i>=0;i--){const r=R*Math.sin(i/steps*Math.PI/2);pts.push(new THREE.Vector2(r,-zf(r)))}
  pts.forEach(p=>p.multiplyScalar(1/(2*R)));
  const g=new THREE.LatheGeometry(pts,seg);g.computeVertexNormals();return g}
/* penampang (separuh) untuk mode "lihat potongan" */
function rbcHalfGeometry(seg=20,steps=14){
  const R=3.91,C0=.81,C2=7.83,C4=-4.39,pts=[];
  const zf=r=>{const q=r/R;return .5*Math.sqrt(Math.max(0,1-q*q))*(C0+C2*q*q+C4*q*q*q*q)};
  for(let i=0;i<=steps;i++){const r=R*Math.sin(i/steps*Math.PI/2);pts.push(new THREE.Vector2(r,zf(r)))}
  for(let i=steps-1;i>=0;i--){const r=R*Math.sin(i/steps*Math.PI/2);pts.push(new THREE.Vector2(r,-zf(r)))}
  pts.forEach(p=>p.multiplyScalar(1/(2*R)));
  const g=new THREE.LatheGeometry(pts,seg,0,Math.PI);g.computeVertexNormals();
  /* tutup bidang potong */
  const shape=new THREE.Shape();shape.moveTo(pts[0].x,pts[0].y);pts.forEach(p=>shape.lineTo(p.x,p.y));
  const s1=new THREE.ShapeGeometry(shape);const s2=s1.clone();s2.scale(-1,1,1);
  return {shell:g,caps:[s1,s2]}}

/* ---------- Bola bergelombang (leukosit, sel, organel) ---------- */
function blobGeometry(r=1,detail=3,amp=.08,freq=3,sx=1,sy=1,sz=1,salt=0){
  const g=new THREE.IcosahedronGeometry(r,detail),p=g.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();
    const d=1+amp*(fbm(n.x*freq+salt,n.y*freq,n.z*freq)-.5)*2;v.copy(n).multiplyScalar(r*d);p.setXYZ(i,v.x*sx,v.y*sy,v.z*sz)}
  g.computeVertexNormals();return g}

/* ---------- gabung beberapa geometri (non-indexed) + warna verteks ---------- */
function merge(list){ // list: [{g,color,m(Matrix4)}]
  let n=0;const parts=list.map(o=>{let g=o.g.index?o.g.toNonIndexed():o.g.clone();if(o.m)g.applyMatrix4(o.m);n+=g.attributes.position.count;return{g,c:lin(o.color||0xffffff)}});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let k=0;
  for(const {g,c} of parts){const p=g.attributes.position,nn=g.attributes.normal;for(let i=0;i<p.count;i++,k++){P[k*3]=p.getX(i);P[k*3+1]=p.getY(i);P[k*3+2]=p.getZ(i);
    N[k*3]=nn.getX(i);N[k*3+1]=nn.getY(i);N[k*3+2]=nn.getZ(i);C[k*3]=c.r;C[k*3+1]=c.g;C[k*3+2]=c.b}g.dispose()}
  const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(P,3));out.setAttribute('normal',new THREE.BufferAttribute(N,3));out.setAttribute('color',new THREE.BufferAttribute(C,3));return out}

/* ---------- Molekul: model bola (warna CPK: O merah, C abu-abu) ---------- */
function o2Geometry(r=.05){const s=new THREE.SphereGeometry(r,10,8),m1=new THREE.Matrix4().makeTranslation(-r*.62,0,0),m2=new THREE.Matrix4().makeTranslation(r*.62,0,0);
  return merge([{g:s,color:0xe8483f,m:m1},{g:s,color:0xe8483f,m:m2}])}
function co2Geometry(r=.05){const s=new THREE.SphereGeometry(r,10,8),c=new THREE.SphereGeometry(r*.92,10,8);
  return merge([{g:c,color:0x4a4f55},{g:s,color:0xe8483f,m:new THREE.Matrix4().makeTranslation(-r*1.25,0,0)},{g:s,color:0xe8483f,m:new THREE.Matrix4().makeTranslation(r*1.25,0,0)}])}

/* ---------- Tekstur kanvas ---------- */
function canvasTex(w,h,fn,repeat){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat[0],repeat[1])}return t}
/* endotel: sel pipih memanjang searah aliran (pola Voronoi), inti lonjong */
function endotheliumTexture(base='#a2423f',line='#6d2326',nuc='#7c2a3a',W=512,H=256,cells=46){
  return canvasTex(W,H,(x,w,h)=>{
    const sx=[],sy=[];for(let i=0;i<cells;i++){sx.push(rnd()*w);sy.push(rnd()*h)}
    const img=x.createImageData(w,h),d=img.data,b=new THREE.Color(base),l=new THREE.Color(line);
    for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let m1=1e9,m2=1e9;
      for(let i=0;i<cells;i++){let dx=Math.abs(xx-sx[i]);dx=Math.min(dx,w-dx);let dy=Math.abs(y-sy[i]);dy=Math.min(dy,h-dy);const dd=dx*dx*.18+dy*dy;if(dd<m1){m2=m1;m1=dd}else if(dd<m2)m2=dd}
      const e=Math.sqrt(m2)-Math.sqrt(m1),k=Math.min(1,e/3.5),nz=.85+.3*fbm(xx*.05,y*.05,1);
      const o=(y*w+xx)*4;d[o]=255*(l.r+(b.r-l.r)*k)*nz;d[o+1]=255*(l.g+(b.g-l.g)*k)*nz;d[o+2]=255*(l.b+(b.b-l.b)*k)*nz;d[o+3]=255}
    x.putImageData(img,0,0);x.fillStyle=nuc;x.globalAlpha=.55;
    for(let i=0;i<cells;i++){for(const ox of[0,w,-w]){x.beginPath();x.ellipse(sx[i]+ox,sy[i],14,5,0,0,7);x.fill()}}x.globalAlpha=1},[1,1])}
/* jaringan umum (alveolus, sel jaringan) */
function tissueTexture(base,spot,W=512,H=512,sc=.02){return canvasTex(W,H,(x,w,h)=>{const img=x.createImageData(w,h),d=img.data,b=new THREE.Color(base),s=new THREE.Color(spot);
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const n=fbm(xx*sc,y*sc,3,4),k=Math.max(0,Math.min(1,(n-.35)*2.2)),o=(y*w+xx)*4;
    d[o]=255*(b.r+(s.r-b.r)*k);d[o+1]=255*(b.g+(s.g-b.g)*k);d[o+2]=255*(b.b+(s.b-b.b)*k);d[o+3]=255}x.putImageData(img,0,0)},[1,1])}
function glowTexture(color='#7ff6ea'){return canvasTex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,color);g.addColorStop(.35,color+'88');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,w,h)})}

/* ---------- Material hologram (fresnel + garis pindai), aditif ---------- */
function holoMaterial(color=0x46e6ff,strength=1){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{uC:{value:new THREE.Color(color)},uT:{value:0},uS:{value:strength}},
    vertexShader:`varying vec3 vN;varying vec3 vV;varying float vY;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vY=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform vec3 uC;uniform float uT;uniform float uS;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=1.-abs(dot(normalize(vN),vV));f=pow(f,1.6);float sc=.75+.25*sin(vY*90.-uT*3.);float a=(.03+.75*f)*sc*uS;gl_FragColor=vec4(uC*a,a);}`})}

/* ---------- Portal (cakram berpusar) ---------- */
function portalMaterial(){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uT:{value:0},uOn:{value:.3}},
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uT;uniform float uOn;varying vec2 vU;void main(){vec2 p=vU-.5;float r=length(p)*2.;if(r>1.)discard;float a=atan(p.y,p.x);
  float s=.5+.5*sin(a*5.+r*10.-uT*2.2);vec3 c=mix(vec3(.02,.35,.38),vec3(.55,.06,.08),s*r);c+=vec3(.25,.9,.85)*pow(1.-r,3.)*.6;float al=(1.-pow(r,6.))*(.35+.65*uOn);gl_FragColor=vec4(c*(.4+.8*uOn),al);}`})}

/* ---------- Teks pada kanvas -> bidang (Mesh, bisa di-raycast) ---------- */
function textPlane(lines,o={}){const W=o.w||512,H=o.h||128,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const draw=(ls,opt={})=>{const oo=Object.assign({},o,opt);x.clearRect(0,0,W,H);x.fillStyle=oo.bg||'rgba(6,30,36,.86)';x.beginPath();if(x.roundRect)x.roundRect(2,2,W-4,H-4,oo.r||28);else x.rect(2,2,W-4,H-4);x.fill();
    if(oo.border){x.lineWidth=4;x.strokeStyle=oo.border;x.stroke()}
    let y=oo.pad||46;(Array.isArray(ls)?ls:[ls]).forEach((l,i)=>{const big=i===0;x.fillStyle=big?(oo.color||'#e9fffb'):(oo.sub||'#9fd8d1');x.font=`${big?700:500} ${big?(oo.fs||40):(oo.fs2||28)}px Inter,system-ui,sans-serif`;
      x.textAlign=oo.align||'center';x.fillText(l,oo.align==='left'?30:W/2,y);y+=big?(oo.lh||46):(oo.lh2||34)});t.needsUpdate=true};
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;draw(lines);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(o.ww||.4,(o.ww||.4)*H/W),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.userData.redraw=draw;m.renderOrder=o.ro||5;return m}

window.HJBio={V,lin,fbm,vnoise,rnd,rbcGeometry,rbcHalfGeometry,blobGeometry,merge,o2Geometry,co2Geometry,canvasTex,endotheliumTexture,tissueTexture,glowTexture,holoMaterial,portalMaterial,textPlane};
})();
