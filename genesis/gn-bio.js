/* AVATAR GENESIS — pustaka geometri & material biologi reproduksi (prosedural, three.js r128).
   Dibangun di atas HJBio (journey/hj-bio.js). Semua model di sini PROSEDURAL dan SKEMATIS:
   ukuran mengikuti nilai rujukan (lihat genesis/docs/AKADEMIK.md), bentuk disederhanakan.
   Bank Data Model 3D AVATAR (BodyParts3D) tidak memuat organ reproduksi wanita, sehingga belum ada model hasil pemindaian. */
(function(){
const {V,lin,fbm,blobGeometry,canvasTex,glowTexture}=HJBio;
const CM=.01; // 1 cm dalam meter
/* blob dengan normal halus (blobGeometry HJBio menghasilkan normal datar karena tidak berindeks) */
function sblob(...a){const g=blobGeometry(...a),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();n.setXYZ(i,v.x,v.y,v.z)}n.needsUpdate=true;return g}

/* ---------- tabung berjari-jari variabel sepanjang kurva ---------- */
function varTube(curve,rFn,seg=48,rad=14,sz=1){
  const frames=curve.computeFrenetFrames(seg,false),pos=[],nor=[],uv=[],idx=[];
  for(let i=0;i<=seg;i++){const u=i/seg,P=curve.getPointAt(u),N=frames.normals[i],B=frames.binormals[i],r=rFn(u);
    for(let j=0;j<=rad;j++){const a=j/rad*Math.PI*2,cx=Math.cos(a),sy=Math.sin(a);
      const n=V(N.x*cx+B.x*sy,N.y*cx+B.y*sy,(N.z*cx+B.z*sy));const p=P.clone().add(n.clone().multiplyScalar(r));p.z=P.z+(p.z-P.z)*sz;
      pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);uv.push(u,j/rad)}}
  for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}

/* ---------- lathe dari profil [r,y] (cm) dengan pipih antero-posterior ---------- */
function lathe(prof,zs=1,seg=40,phiStart=0,phiLen=Math.PI*2){const pts=prof.map(([r,y])=>new THREE.Vector2(r*CM,y*CM));
  const g=new THREE.LatheGeometry(pts,seg,phiStart,phiLen);g.scale(1,1,zs);g.computeVertexNormals();return g}
/* siluet bidang frontal (z=0) dari profil, untuk tutup penampang */
function silhouette(prof){const s=new THREE.Shape();prof.forEach(([r,y],i)=>{i?s.lineTo(r*CM,y*CM):s.moveTo(r*CM,y*CM)});[...prof].reverse().forEach(([r,y])=>s.lineTo(-r*CM,y*CM));return s}
function silPath(prof){const p=new THREE.Path();prof.forEach(([r,y],i)=>{i?p.lineTo(r*CM,y*CM):p.moveTo(r*CM,y*CM)});[...prof].reverse().forEach(([r,y])=>p.lineTo(-r*CM,y*CM));return p}

/* =====================================================================
   SISTEM REPRODUKSI WANITA (skematis, tampak frontal/koronal), skala asli (meter).
   Ukuran rujukan (wanita dewasa, nulipara): uterus ±7,5 × 5 × 2,5 cm; serviks ±2,5–3 cm;
   tuba uterina ±10–12 cm (intramural ±1, isthmus ±2–3, ampula ±5–8, infundibulum ±1 cm);
   ovarium ±3 × 1,5 × 1 cm; vagina ±7–9 cm. Sumber: OpenStax A&P 2e Bab 27.2; Moore ed. 11 Bab 2.
   Posisi tuba & ovarium digambar dalam susunan diagram frontal buku ajar (aslinya ovarium di fossa ovarika
   dinding lateral panggul dan tuba melengkung ke posterolateral). Ligamentum latum tidak digambar.
   ===================================================================== */
const PROF={
 out:[[0,0],[1.05,0],[1.3,.4],[1.35,1.4],[1.3,2.5],[1.45,3.0],[1.9,3.8],[2.35,4.8],[2.5,5.8],[2.42,6.6],[2.05,7.2],[1.3,7.62],[0,7.78]],
 endo:[[0,3.0],[.55,3.1],[.95,4.0],[1.4,5.2],[1.7,6.3],[1.6,6.9],[.95,7.15],[0,7.22]],
 cav:[[0,3.2],[.22,3.25],[.58,4.1],[1.02,5.3],[1.32,6.35],[1.18,6.78],[.6,6.95],[0,7.0]],
 canal:[[0,-.05],[.28,-.05],[.3,1.5],[.32,3.1],[0,3.15]]};
const ZS={out:.6,endo:.36,cav:.14};
function reproTract(o={}){
  const g=new THREE.Group(),parts={},mats={},cut=!!o.cut;
  const M=(k,c,extra={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.62,metalness:0,side:THREE.DoubleSide},extra));mats[k]=m;return m};
  const add=(k,mesh)=>{(parts[k]=parts[k]||[]).push(mesh);mesh.userData.rk=k;g.add(mesh);return mesh};
  const ph0=cut?Math.PI/2:0,phL=cut?Math.PI:Math.PI*2;
  /* uterus: perimetrium+miometrium (dinding luar) */
  const mUt=M('uterus',0xc77a76),mEn=M('endometrium',0xa23a4c),mCx=M('serviks',0xd59a92),mVg=M('vagina',0xc9828a),mTb=M('tuba',0xd98f86),mOv=M('ovarium',0xe6cdbd),mFi=M('fimbria',0xe0938a),mLg=M('lig',0xd8c2b0);
  add('uterus',new THREE.Mesh(lathe(PROF.out.slice(4),ZS.out,40,ph0,phL),mUt));
  add('serviks',new THREE.Mesh(lathe(PROF.out.slice(0,5),ZS.out,40,ph0,phL),mCx));
  add('endometrium',new THREE.Mesh(lathe(PROF.endo,ZS.endo,36,ph0,phL),mEn));
  if(cut){/* tutup penampang (bidang frontal z=0): miometrium, endometrium, kanal serviks */
    const so=silhouette(PROF.out.slice(4)),hole=silPath(PROF.endo);so.holes.push(hole);
    const cap1=new THREE.Mesh(new THREE.ShapeGeometry(so,4),M('myoCap',0xb86663));add('uterus',cap1);
    const se=silhouette(PROF.endo);se.holes.push(silPath(PROF.cav));add('endometrium',new THREE.Mesh(new THREE.ShapeGeometry(se,4),M('endoCap',0x9b2f45)));
    add('serviks',new THREE.Mesh(new THREE.ShapeGeometry(silhouette(PROF.out.slice(0,5)),4),M('cxCap',0xcf8f88)));
    const can=new THREE.Mesh(new THREE.ShapeGeometry(silhouette([[.26,.0],[.3,1.5],[.32,3.3]]),2),new THREE.MeshBasicMaterial({color:0x2a0a10,side:THREE.DoubleSide}));can.position.z=.0004;g.add(can);mats.canal=can.material;
    const cav=new THREE.Mesh(new THREE.ShapeGeometry(silhouette(PROF.cav),4),new THREE.MeshBasicMaterial({color:0x2a0a10,side:THREE.DoubleSide}));cav.position.z=-.0005;g.add(cav);mats.cav=cav.material}
  /* vagina: tabung pipih, puncak (forniks) mengelilingi porsio serviks */
  const vc=new THREE.CatmullRomCurve3([V(0,1.4*CM,0),V(0,-1.5*CM,-.1*CM),V(0,-4.5*CM,.3*CM),V(0,-7.6*CM,.9*CM)]);
  add('vagina',new THREE.Mesh(varTube(vc,u=>(1.75-u*.45)*CM,24,22,.45),mVg));
  if(cut){mVg.transparent=true;mVg.opacity=.3;mVg.depthWrite=false}
  /* tuba uterina kiri & kanan */
  for(const sx of[-1,1]){
    const pts=[[2.1,6.95],[2.9,7.05],[4.0,7.15],[5.0,7.3],[6.4,7.65],[8.0,7.7],[9.5,7.1],[10.6,6.0],[11.0,4.9]];
    const cv=new THREE.CatmullRomCurve3(pts.map(([x,y],i)=>V(sx*x*CM,y*CM,(i>5?-.4:0)*CM)));
    /* jari-jari luar: isthmus ±0,2 cm → ampula ±0,4 cm → infundibulum melebar ±0,75 cm */
    const rf=u=>u<.3?.2:u<.42?.2+(u-.3)/.12*.15:u<.86?.35+(u-.42)*.12:.4+Math.pow((u-.86)/.14,2)*.42;
    const seg=[['tuba_isthmus',0,.36],['tuba_ampulla',.36,.87],['tuba_infundibulum',.87,1]];
    for(const [k,a,b] of seg){const sub=new THREE.CatmullRomCurve3(Array.from({length:12},(_,i)=>cv.getPointAt(a+(b-a)*i/11)));
      add(k,new THREE.Mesh(varTube(sub,u=>rf(a+(b-a)*u)*CM,k==='tuba_ampulla'?30:14,12),mTb))}
    /* fimbriae: tonjolan seperti jari di tepi infundibulum; satu fimbria ovarika lebih panjang menuju ovarium */
    const end=cv.getPointAt(1),tan=cv.getTangentAt(1);const piv=new THREE.Group();piv.position.copy(end);g.add(piv);(g.userData.piv=g.userData.piv||{})[sx]=piv;const nA=V(0,0,1).cross(tan).normalize(),nB=tan.clone().cross(nA).normalize();
    for(let i=0;i<13;i++){const a=i/13*Math.PI*2,base=end.clone().add(nA.clone().multiplyScalar(Math.cos(a)*.72*CM)).add(nB.clone().multiplyScalar(Math.sin(a)*.72*CM));
      const ov=i===4,len=(ov?2.0:.75+.35*((i*7)%5)/5)*CM;const dir=tan.clone().multiplyScalar(.8).add(nA.clone().multiplyScalar(Math.cos(a)*.5)).add(nB.clone().multiplyScalar(Math.sin(a)*.5)).normalize();
      if(ov)dir.set(-sx*.55,-.8,.1).normalize();
      const c=new THREE.CatmullRomCurve3([base,base.clone().add(dir.clone().multiplyScalar(len*.5)).add(V(0,-.15*CM,.1*CM)),base.clone().add(dir.clone().multiplyScalar(len))]);
      const fg=varTube(c,u=>(.14*(1-u*.6))*CM,6,6);fg.translate(-end.x,-end.y,-end.z);const fm=add('fimbria',new THREE.Mesh(fg,mFi));g.remove(fm);piv.add(fm)}
    /* ovarium: elips 3 × 1,5 × 1 cm dengan permukaan sedikit bergelombang (folikel di korteks) */
    const og=sblob(1,3,.06,6,1.5*CM,.75*CM,.5*CM,sx>0?3:9);const ov=new THREE.Mesh(og,mOv);ov.position.set(sx*7.6*CM,4.6*CM,-.2*CM);ov.rotation.z=sx*.55;add('ovarium',ov);(g.userData.ov=g.userData.ov||{})[sx]=ov;
    /* ligamentum ovarii proprium: ovarium (kutub uterus) → kornu uterus di bawah muara tuba */
    const lc=new THREE.CatmullRomCurve3([V(sx*6.4*CM,5.3*CM,-.2*CM),V(sx*4.2*CM,5.9*CM,-.25*CM),V(sx*2.25*CM,6.3*CM,-.2*CM)]);add('lig_ovarii',new THREE.Mesh(varTube(lc,()=>.12*CM,12,6),mLg))}
  Object.assign(g.userData,{parts,mats});return g}
/* titik penting (meter, koordinat lokal reproTract) */
const REPRO_PTS={ampulla:[7.5,7.75,0],fundus:[0,7.9,0],ovarium:[7.6,4.6,0],infundibulum:[11,5.1,0],isthmus:[3.6,7.25,0],serviks:[0,1.3,0],vagina:[0,-4,0],endometrium:[0,5.6,0],uterus:[2.4,5.6,0],fimbria:[11.3,4.0,0],lig_ovarii:[4.4,5.9,0]};

/* =====================================================================
   SPERMATOZOA (manusia). Ukuran rujukan (WHO 2021; Moore Bab 2):
   kepala oval ±4–5 × ±3 µm, akrosom menutupi ±40–70% kepala bagian depan,
   bagian tengah (midpiece, berisi mitokondria) ramping <1 µm, panjang kira-kira sama dengan kepala,
   bagian utama (principal piece) ±45 µm; panjang total ±55–60 µm.
   Satuan geometri: 1 = 1 µm; sumbu +X = arah depan (kepala). Ekor ke arah −X.
   ===================================================================== */
function spermParts(lo){
  const head=new THREE.SphereGeometry(1,lo?10:18,lo?8:12);head.scale(2.3,1.5,.62);head.translate(2.3,0,0);
  const acro=new THREE.SphereGeometry(1.04,lo?10:18,lo?5:12,0,Math.PI*2,0,Math.PI*.38);acro.rotateZ(-Math.PI/2);acro.scale(2.42,1.56,.68);acro.translate(2.45,0,0);
  const mid=new THREE.CylinderGeometry(.5,.55,4.6,10,4);mid.rotateZ(Math.PI/2);mid.translate(-2.3,0,0);
  const tail=new THREE.CylinderGeometry(.42,.08,45,lo?4:6,lo?28:60);tail.rotateZ(Math.PI/2);tail.translate(-4.6-22.5,0,0);
  return{head,acro,mid,tail}}
/* satu geometri gabungan berwarna-verteks untuk instancing (+ atribut gelombang di shader) */
function spermGeometry(){const p=spermParts(true);
  const g=HJBio.merge([{g:p.head,color:0xe9e2d6},{g:p.acro,color:0x9fd0e8},{g:p.mid,color:0xd8b48a},{g:p.tail,color:0xe4ddd0}]);
  Object.values(p).forEach(x=>x.dispose());return g}
/* material dengan gerak flagel (gelombang berjalan dari pangkal ke ujung, amplitudo membesar ke distal).
   Hiperaktivasi (setelah kapasitasi): amplitudo lebih besar & asimetris. uHyper 0..1 */
function flagellumMaterial(base,o={}){const m=new THREE.MeshStandardMaterial(Object.assign({vertexColors:true,roughness:.55,metalness:0},base||{}));
  m.userData.u={uT:{value:0},uHyper:{value:o.hyper||0},uAmp:{value:o.amp||1}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;uniform float uHyper;uniform float uAmp;\n#ifdef USE_INSTANCING\nattribute float aPh;attribute float aHy;\n#else\nfloat aPh=0.;float aHy=0.;\n#endif')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        float sx=max(0.,-transformed.x-1.0);float env=min(1.,sx/14.)*(.35+.65*min(1.,sx/40.));
        float hy=max(uHyper,aHy);float A=uAmp*(2.2+3.0*hy)*env;float ph=sx*.16-uT*(14.-4.*hy)+aPh;
        transformed.y+=A*sin(ph)+hy*env*2.5;transformed.z+=A*.35*cos(ph*.5);
        if(transformed.x>-1.0){transformed.y+=sin(uT*14.+aPh)*.12;}`)};
  m.customProgramCacheKey=()=>'gn-flag';return m}

/* =====================================================================
   OOSIT SEKUNDER saat ovulasi (manusia): diameter oolema ±110–120 µm, zona pellucida ±15 µm tebal,
   ruang perivitelin, badan polar pertama, gelendong metafase II di korteks, granula korteks di bawah oolema,
   korona radiata (sel granulosa/kumulus ±10 µm) di luar zona. Satuan: 1 = 1 µm.
   ===================================================================== */
function grainTex(base,dot,n=900){return canvasTex(512,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){x.fillStyle=dot;x.globalAlpha=.15+Math.random()*.35;x.beginPath();x.arc(Math.random()*w,Math.random()*h,.6+Math.random()*2.2,0,7);x.fill()}x.globalAlpha=1})}
function zonaTex(){return canvasTex(512,256,(x,w,h)=>{x.fillStyle='#d9e6ef';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,150,175,.35)';x.lineWidth=1;
  for(let i=0;i<260;i++){x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(Math.random()-.5)*40;py+=(Math.random()-.5)*16;x.lineTo(px,py)}x.stroke()}})}
function oocyte(o={}){const g=new THREE.Group(),P={},mats=[],cut=!!o.cut;
  const M=(c,ex={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.7,metalness:0,side:cut?THREE.DoubleSide:THREE.FrontSide},ex));mats.push(m);return m};
  /* bola penuh, atau separuh belakang (z ≤ 0) bila dipotong: penampang menghadap +z (ke pengguna) */
  const sph=(r,w,h)=>cut?new THREE.SphereGeometry(r,w,h,Math.PI,Math.PI):new THREE.SphereGeometry(r,w,h);
  const R=o.r||55,ZI=R+4,ZO=R+19;
  const opT=grainTex('#dcbf9c','#9a7a5a');const op=new THREE.Mesh(sph(R,40,28),M(0xffffff,{map:opT,roughness:.85}));g.add(op);P.ooplasma=op;
  /* zona pellucida: dua kulit tembus pandang */
  const zm=M(0xdde9f2,{map:zonaTex(),transparent:true,opacity:o.zOpacity||.3,depthWrite:false,roughness:.3,side:THREE.DoubleSide});
  const zo=new THREE.Mesh(sph(ZO,40,28),zm),zi=new THREE.Mesh(sph(ZI,36,24),zm);zo.renderOrder=3;zi.renderOrder=3;g.add(zo,zi);P.zona=[zo,zi];P.zonaMat=zm;
  /* badan polar pertama di ruang perivitelin (dekat gelendong MII); pada penampang diletakkan dekat bidang potong */
  const pbDir=V(.3,.94,cut?0:.15).normalize();
  const pb1=new THREE.Mesh(sblob(7,2,.08,3,1,1,1,4),M(0xe3c9ad));pb1.position.copy(pbDir).multiplyScalar(R+3.2);g.add(pb1);P.pb1=pb1;
  /* gelendong metafase II + kromosom (diad) di korteks di bawah badan polar */
  const sp=new THREE.Group();const spM=M(0x7fd0c8,{transparent:true,opacity:.5,depthWrite:false});
  const spG=new THREE.SphereGeometry(1,14,10);spG.scale(4.5,7,4.5);const spMesh=new THREE.Mesh(spG,spM);sp.add(spMesh);
  const chM=M(0x5a3d8c);const chG=new THREE.CylinderGeometry(.5,.5,2.4,6);
  for(let i=0;i<12;i++){const c=new THREE.Mesh(chG,chM);const a=i*2.4,rr=.8+(i%4)*.7;c.position.set(Math.cos(a)*rr,0,Math.sin(a)*rr);c.rotation.z=Math.PI/2;sp.add(c)}
  sp.position.copy(pbDir).multiplyScalar(R-7);sp.quaternion.setFromUnitVectors(V(0,1,0),pbDir);g.add(sp);P.spindle=sp;P.spindleMesh=spMesh;P.chromM=chM;P.pbDir=pbDir;
  /* granula korteks: titik di bawah oolema */
  const n=o.cg||700,cp=[];for(let i=0;i<n;i++){const v=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(cut&&v.z>0)v.z=-v.z;v.multiplyScalar(R-1.2-Math.random()*1.8);cp.push(v.x,v.y,v.z)}
  const cgG=new THREE.BufferGeometry();cgG.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));
  const cg=new THREE.Points(cgG,new THREE.PointsMaterial({color:0xf3d36a,size:o.cgSize||1.6,map:glowTexture('#ffe28a'),transparent:true,depthWrite:false}));g.add(cg);P.cg=cg;mats.push(cg.material);
  /* korona radiata: sel granulosa (instanced), ±2 lapis di luar zona; tidak ada sel di separuh depan bila dipotong */
  if(o.corona!==false){const nc=Math.round((o.coronaN||360)*(cut?.5:1)),cgm=sblob(1,o.coronaDetail??1,.2,3,1,1,1,7);if(o.coronaDetail===0){const P=cgm.attributes.position,N=cgm.attributes.normal,v=new THREE.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).normalize();N.setXYZ(i,v.x,v.y,v.z)}N.needsUpdate=true}/* normal bulat: tampak halus walau 20 segitiga */cgm.scale(5,5,5);const cm=M(0xe8b9a5,{roughness:.8,side:THREE.FrontSide});
    const co=new THREE.InstancedMesh(cgm,cm,nc);const D=new THREE.Object3D();for(let i=0;i<nc;i++){const v=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(cut&&v.z>-.05)v.z=-Math.abs(v.z)-.05;v.normalize();const layer=i<nc*.6?0:1;
      D.position.copy(v.multiplyScalar(ZO+5+layer*9+Math.random()*3));D.lookAt(0,0,0);D.scale.set(1,1,1.35+Math.random()*.4);D.updateMatrix();co.setMatrixAt(i,D.matrix)}
    g.add(co);P.corona=co}
  /* tutup penampang (bidang z=0) */
  if(cut){const cap=(r0,r1,c,op)=>{const m=new THREE.Mesh(r0?new THREE.RingGeometry(r0,r1,64):new THREE.CircleGeometry(r1,64),new THREE.MeshStandardMaterial({color:lin(c),roughness:.8,transparent:!!op,opacity:op||1,side:THREE.DoubleSide,depthWrite:!op}));mats.push(m.material);g.add(m);return m};
    P.capOp=cap(0,R,0xffffff);P.capOp.material.map=grainTex('#d9bf9f','#9a7a5a',1600);P.capOp.material.needsUpdate=true;P.capZ=cap(ZI,ZO,0xc9dbe8,.7);P.capZ.renderOrder=4}
  g.userData={P,mats,R,ZI,ZO};return g}

/* =====================================================================
   SEL TAHAP AWAL (untuk rak perkembangan di Center): bola blastomer di dalam zona.
   ===================================================================== */
function earlyStage(kind){const g=new THREE.Group();const zm=new THREE.MeshStandardMaterial({color:lin(0xdde9f2),transparent:true,opacity:.35,depthWrite:false,roughness:.3});
  const bm=new THREE.MeshStandardMaterial({color:lin(0xe8d0b4),roughness:.8});g.add(new THREE.Mesh(new THREE.SphereGeometry(1,24,16),zm));
  const ball=(x,y,z,r)=>{const m=new THREE.Mesh(sblob(r,2,.04,3,1,1,1,x*7+y*3),bm);m.position.set(x,y,z);g.add(m);return m};
  if(kind==='oosit'){ball(0,0,0,.8)}
  else if(kind==='zigot'){ball(0,0,0,.8);const pm=new THREE.MeshStandardMaterial({color:lin(0xb9a0d8),transparent:true,opacity:.85});[[-.2,.05],[.22,-.02]].forEach(([x,y])=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.17,14,10),pm);p.position.set(x,y,.62);g.add(p)})}
  else if(kind==='2sel'){ball(-.36,0,0,.5);ball(.36,0,0,.47)}
  else if(kind==='4sel'){[[-.34,.3,0],[.34,.3,.1],[-.3,-.32,.1],[.32,-.3,-.05]].forEach(p=>ball(...p,.4))}
  else if(kind==='8sel'){for(let i=0;i<8;i++){const a=i/4*Math.PI,up=i<4?.28:-.28;ball(Math.cos(a+(i<4?0:.6))*.42,up,Math.sin(a+(i<4?0:.6))*.42,.33)}}
  else if(kind==='morula'){for(let i=0;i<20;i++){const v=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(.55);ball(v.x,v.y,v.z,.27)}ball(0,0,0,.35)}
  else if(kind==='blastokista'){g.children[0].material.opacity=.22;const tm=new THREE.MeshStandardMaterial({color:lin(0xe8c9aa),roughness:.8,side:THREE.DoubleSide});
    const sh=new THREE.Mesh(new THREE.SphereGeometry(.88,28,18,Math.PI/2,Math.PI*1.4),tm);g.add(sh);const icm=new THREE.Mesh(sblob(.36,2,.1,3,1,.7,1,5),new THREE.MeshStandardMaterial({color:lin(0xc9905f),roughness:.8}));icm.position.set(0,.5,0);g.add(icm)}
  return g}

window.GNBio={CM,sblob,varTube,lathe,reproTract,REPRO_PTS,spermParts,spermGeometry,flagellumMaterial,oocyte,earlyStage,grainTex,zonaTex};
})();
