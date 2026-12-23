/* AVATAR Virtual Hospital · A01 — penyusun geometri.
   Semua bentuk dikumpulkan ke satu buffer per material dan per zona, dengan cahaya yang dihitung sekali ke warna verteks.
   Satuan: 1 = 1 meter. Y ke atas, +Z ke arah pengunjung. */
(function(){
const VH=window.VH=window.VH||{};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cache={},lin=c=>cache[c]||(cache[c]=new THREE.Color(c).convertSRGBToLinear().toArray());
VH.lin=c=>new THREE.Color(c).convertSRGBToLinear();
const SUN=V(-.42,.74,.55).normalize();
const shade=n=>.5+.1*n.y+.52*Math.max(0,n.dot(SUN));
const BOX=new THREE.BoxGeometry(1,1,1),G={};
const geo=(k,f)=>G[k]||(G[k]=f());
VH.MAT={padat:new THREE.MeshBasicMaterial({vertexColors:true}),kaca:new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide})};
VH.Zona=class{
 constructor(nama){this.nama=nama;this.m={};this.halangan=[]}
 buf(k){return this.m[k]||(this.m[k]={p:[],c:[],i:[]})}
 /* segi banyak datar, titik berlawanan arah jarum jam dilihat dari luar */
 poli(P,col,o={}){const b=this.buf(o.k||'padat'),n0=b.p.length/3,c=lin(col),v=P.map(p=>V(...p));const n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize();const s=(o.terang||shade(n))*(o.gain||1);v.forEach(p=>{b.p.push(p.x,p.y,p.z);b.c.push(c[0]*s,c[1]*s,c[2]*s)});for(let i=1;i<P.length-1;i++)b.i.push(n0,n0+i,n0+i+1);return this}
 mesh(g,mx,col,o={}){const b=this.buf(o.k||'padat'),n0=b.p.length/3,p=g.attributes.position,q=g.attributes.normal,c=lin(col),v=V(),nm=new THREE.Matrix3().getNormalMatrix(mx);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mx);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();const s=(o.terang||shade(v))*(o.gain||1);b.c.push(c[0]*s,c[1]*s,c[2]*s)}for(let i=0;i<g.index.count;i++)b.i.push(n0+g.index.getX(i));return this}
 mx(x,y,z,a,b,c,o){return new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),V(a,b,c))}
 /* kotak menurut batas x0..x1, y0..y1, z0..z1 */
 kotak(x0,x1,y0,y1,z0,z1,col,o={}){return this.mesh(BOX,this.mx((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,o),col,o)}
 /* kotak menurut pusat, untuk bentuk miring */
 balok(x,y,z,w,h,d,col,o={}){return this.mesh(BOX,this.mx(x,y,z,w,h,d,o),col,o)}
 silinder(x,y0,z,r,h,col,o={}){const s=o.seg||10,r2=o.r2===undefined?r:o.r2;return this.mesh(geo('c'+s+(r2/r).toFixed(2),()=>new THREE.CylinderGeometry(r2/r,1,1,s)),this.mx(x,y0+h/2,z,r,h,r,o),col,o)}
 bola(x,y,z,r,col,o={}){return this.mesh(geo('s'+(o.seg||7),()=>new THREE.SphereGeometry(1,o.seg||7,5)),this.mx(x,y,z,r*(o.sx||1),r*(o.sy||1),r*(o.sz||1),o),col,o)}
 /* prisma: penampang [[z,y],...] diekstrusi dari x0 ke x1 */
 prisma(x0,x1,S,col,o={}){let a=0;S.forEach((p,i)=>{const q=S[(i+1)%S.length];a+=p[0]*q[1]-q[0]*p[1]});const T=a>0?S.slice().reverse():S;this.poli(T.map(p=>[x1,p[1],p[0]]),col,o);this.poli(T.slice().reverse().map(p=>[x0,p[1],p[0]]),col,o);T.forEach((p,i)=>{const q=T[(i+1)%T.length];this.poli([[x1,p[1],p[0]],[x0,p[1],p[0]],[x0,q[1],q[0]],[x1,q[1],q[0]]],col,o)});return this}
 halang(x0,x1,z0,z1){this.halangan.push([x0,x1,z0,z1]);return this}
 bangun(){const g=new THREE.Group();g.name=this.nama;for(const k in this.m){const b=this.m[k],q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));q.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));q.setIndex(b.i);const m=new THREE.Mesh(q,VH.MAT[k]);m.name=this.nama+'-'+k;m.matrixAutoUpdate=false;if(k==='kaca')m.renderOrder=5;g.add(m)}this.m={};return g}
};
})();
