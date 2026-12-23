/* AVATAR GENESIS — aset 3D eksternal berlisensi terbuka (lihat genesis/docs/ASSET-LICENSES.md).
   Dimuat asinkron; model prosedural tetap tampil sebagai cadangan sampai (atau bila) GLB gagal dimuat. */
(function(){
const A=window.GNAssets={},cache={};
A.load=url=>cache[url]||(cache[url]=new Promise((ok,no)=>{if(!THREE.GLTFLoader)return no('GLTFLoader tidak ada');new THREE.GLTFLoader().load(url,ok,undefined,no)}));
/* gabungkan beberapa mesh (indexed) menjadi satu geometri, menerapkan matriks m */
function merge(meshes,m,colFn){const pos=[],nrm=[],idx=[];let o=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m);
  for(const me of meshes){const g=me.geometry,P=g.attributes.position,N=g.attributes.normal;me.updateMatrixWorld(true);const W=m.clone().multiply(me.matrixWorld),NW=new THREE.Matrix3().getNormalMatrix(W);
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(W);pos.push(v.x,v.y,v.z);if(N){v.fromBufferAttribute(N,i).applyMatrix3(NW).normalize();nrm.push(v.x,v.y,v.z)}}
    if(g.index)for(let i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+o);else for(let i=0;i<P.count;i++)idx.push(i+o);o+=P.count}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(nrm.length)r.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));else r.computeVertexNormals();r.setIndex(idx);
  /* warna tulang bervariasi halus (atribut warna dipakai material verteks) */
  const col=new Float32Array(pos.length);for(let i=0;i<pos.length;i+=3){if(colFn){const c=colFn(pos[i],pos[i+1],pos[i+2]);col[i]=c[0];col[i+1]=c[1];col[i+2]=c[2];continue}const t=.05*Math.sin(pos[i]*1.7+pos[i+1]*1.3)*Math.sin(pos[i+2]*1.9-pos[i+1]*.7);col[i]=1-t;col[i+1]=1-t*1.1;col[i+2]=1-t*1.3}
  r.setAttribute('color',new THREE.BufferAttribute(col,3));r.computeBoundingSphere();return r}
/* Panggul wanita: HRA / HuBMAP CCF 3D Reference Object Library, VH_F_Pelvis v1.2 (Visible Human Female), CC BY 4.0.
   Disederhanakan (hanya tulang kompakta, ±20 rb segitiga). Ditransformasikan ke kerangka GENESIS G07 (cm, pintu atas panggul hampir datar):
   promontorium (P) dan tepi atas simfisis (S) diukur pada GLB, lalu diputar & digeser ke posisi skema. Ukuran asli tidak diubah. */
let pel=null;
A.pelvis=()=>pel||(pel=A.load('hra-panggul-wanita.glb').then(gl=>{const by={};gl.scene.traverse(m=>{if(m.isMesh)by[m.name||m.parent.name]=m});
  const P=new THREE.Vector3(-.4,11.0,-8.2),S=new THREE.Vector3(-.6,.4,-3.6),dst=new THREE.Vector3(0,-1.8,10.2).normalize();
  const q=new THREE.Quaternion().setFromUnitVectors(S.clone().sub(P).normalize(),dst);
  const M=new THREE.Matrix4().makeTranslation(.4,.4,-5.4).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeTranslation(-P.x,-P.y,-P.z)).multiply(new THREE.Matrix4().makeScale(100,100,100));
  const pick=re=>Object.keys(by).filter(k=>re.test(k)).map(k=>by[k]);
  return{sac:merge(pick(/sacrum|coccyx/),M),L:merge(pick(/_L$/),M),R:merge(pick(/_R$/),M),M}}));
/* Plasenta aterm: HRA / HuBMAP CCF 3D Reference Object Library, VH_F_Placenta v1.2, CC BY 4.0. Disederhanakan (±26 rb segitiga, amnion dibuang).
   Bidang cakram dicari dengan PCA permukaan basal; permukaan fetal (korion) diarahkan ke +y, pusat cakram ke (0,0,0). Ukuran asli (cm). */
let pla=null;
A.placenta=()=>pla||(pla=A.load('hra-plasenta.glb').then(gl=>{const by={};gl.scene.traverse(m=>{if(m.isMesh)by[m.name||m.parent.name]=m});gl.scene.updateMatrixWorld(true);
  const V=THREE.Vector3,bp=by.VH_F_basal_plate,P=bp.geometry.attributes.position,c=new V(),v=new V();const W=bp.matrixWorld;
  for(let i=0;i<P.count;i++)c.add(v.fromBufferAttribute(P,i).applyMatrix4(W));c.divideScalar(P.count);
  const C=[0,0,0,0,0,0,0,0,0];for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(W).sub(c);const a=[v.x,v.y,v.z];for(let r=0;r<3;r++)for(let q=0;q<3;q++)C[r*3+q]+=a[r]*a[q]}
  /* sumbu varians terkecil = normal cakram: iterasi daya pada (tr·I − C) */
  const tr=C[0]+C[4]+C[8];let n=new V(.3,.5,.8);for(let k=0;k<60;k++){const x=tr*n.x-(C[0]*n.x+C[1]*n.y+C[2]*n.z),y=tr*n.y-(C[3]*n.x+C[4]*n.y+C[5]*n.z),z=tr*n.z-(C[6]*n.x+C[7]*n.y+C[8]*n.z);n.set(x,y,z).normalize()}
  const cc=new V();const CP=by.VH_F_chorionic_plate.geometry.attributes.position;for(let i=0;i<CP.count;i++)cc.add(v.fromBufferAttribute(CP,i).applyMatrix4(by.VH_F_chorionic_plate.matrixWorld));cc.divideScalar(CP.count);
  if(cc.clone().sub(c).dot(n)<0)n.negate();
  const q=new THREE.Quaternion().setFromUnitVectors(n,new V(0,1,0));
  const M=new THREE.Matrix4().makeRotationFromQuaternion(q).multiply(new THREE.Matrix4().makeScale(100,100,100)).multiply(new THREE.Matrix4().makeTranslation(-c.x,-c.y,-c.z));
  /* titik insersi tali pusat: titik tali pusat terdekat ke permukaan korion */
  const cord=by.VH_F_umbilical_cord,UP=cord.geometry.attributes.position;let ins=null,best=1e9;for(let i=0;i<UP.count;i+=3){v.fromBufferAttribute(UP,i).applyMatrix4(cord.matrixWorld).applyMatrix4(M);if(Math.hypot(v.x,v.z)<9&&v.y<best){best=v.y;ins=v.clone()}}
  const mot=(x,y,z,b,k)=>{const t=.06*Math.sin(x*1.9+z*.7)*Math.sin(z*2.3-x*.9);return[b[0]+t,b[1]+t*k,b[2]+t*k]};
  const L=b=>b.map(x=>Math.pow(x,2.2));
  return{top:merge([by.VH_F_chorionic_plate],M,(x,y,z)=>L(mot(x,y,z,[.66,.70,.82],1))),bot:merge([by.VH_F_basal_plate],M,(x,y,z)=>L(mot(x,y,z,[.48,.11,.16],.4))),
    ves:merge([by.VH_F_placenta_vessels],M,()=>[1,1,1]),ins}}));
/* Jantung: HRA / HuBMAP CCF 3D Reference Object Library, VH_F_Heart v1.2 (dewasa, Visible Human Female), CC BY 4.0. Disederhanakan ±19 rb segitiga.
   Dipakai sebagai ruang jantung pada skema sirkulasi janin: pusat 4 ruang dicocokkan ke titik skema (metode Horn: rotasi + skala seragam + geser).
   Catatan: bentuk jantung dewasa; foramen ovale & duktus arteriosus tetap digambar skematis. */
const heartCache={};
A.heart=(T)=>{const key=JSON.stringify(T);return heartCache[key]||(heartCache[key]=A.load('hra-jantung.glb').then(gl=>{const by={};gl.scene.traverse(m=>{if(m.isMesh)by[m.name||m.parent.name]=m});gl.scene.updateMatrixWorld(true);
  const V=THREE.Vector3,cen=m=>{const P=m.geometry.attributes.position,c=new V(),v=new V();for(let i=0;i<P.count;i++)c.add(v.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld));return c.divideScalar(P.count)};
  const K={ra:'VH_F_right_cardiac_atrium',la:'VH_F_left_cardiac_atrium',rv:'VH_F_right_ventricle',lv:'VH_F_left_ventricle'};const ks=Object.keys(K);
  const a=ks.map(k=>cen(by[K[k]])),b=ks.map(k=>new V(...T[k]));const ab=a.reduce((s,v)=>s.add(v),new V()).divideScalar(4),bb=b.reduce((s,v)=>s.add(v),new V()).divideScalar(4);
  const S=[0,0,0,0,0,0,0,0,0];let sa=0,sb=0;for(let i=0;i<4;i++){const p=a[i].clone().sub(ab),q=b[i].clone().sub(bb);sa+=p.lengthSq();sb+=q.lengthSq();const P=[p.x,p.y,p.z],Q=[q.x,q.y,q.z];for(let r=0;r<3;r++)for(let c=0;c<3;c++)S[r*3+c]+=P[r]*Q[c]}
  const [xx,xy,xz,yx,yy,yz,zx,zy,zz]=S;const N=[[xx+yy+zz,yz-zy,zx-xz,xy-yx],[yz-zy,xx-yy-zz,xy+yx,zx+xz],[zx-xz,xy+yx,-xx+yy-zz,yz+zy],[xy-yx,zx+xz,yz+zy,-xx-yy+zz]];
  const sh=N.flat().reduce((s,v)=>s+Math.abs(v),0);let e=[1,.1,.1,.1];for(let it=0;it<200;it++){const n=N.map((r,i)=>r.reduce((s,v,j)=>s+v*e[j],0)+sh*e[i]);const L=Math.hypot(...n);e=n.map(v=>v/L)}
  const q=new THREE.Quaternion(e[1],e[2],e[3],e[0]).normalize(),sc=Math.sqrt(sb/sa);
  const M=new THREE.Matrix4().makeTranslation(bb.x,bb.y,bb.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeScale(sc,sc,sc)).multiply(new THREE.Matrix4().makeTranslation(-ab.x,-ab.y,-ab.z));
  const W=()=>[1,1,1],out={};ks.forEach(k=>out[k]=merge([by[K[k]]],M,W));out.sep=merge([by.VH_F_interventricular_septum],M,W);out.valves=merge(Object.keys(by).filter(n=>/valve/.test(n)).map(n=>by[n]),M,W);return out}))};
})();
