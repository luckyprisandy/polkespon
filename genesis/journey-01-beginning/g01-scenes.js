/* AVATAR GENESIS · G01 The Beginning — Scene 02 (ovulasi), 03 (ampula mikroskopis), 04 (interaksi spermatozoa–oosit),
   05 (pembentukan zigot), 06 (knowledge checkpoint). Scene 01 & laporan ada di genesis/gn-center.js.
   Pengguna selalu stasioner: semua gerak terjadi pada objek; pindah titik pandang hanya lewat teleport + fade. */
(function(){
const {V,lin,canvasTex,textPlane,glowTexture,tissueTexture,endotheliumTexture,blobGeometry,fbm}=HJBio;
const {CM,sblob,reproTract,REPRO_PTS,spermParts,spermGeometry,flagellumMaterial,oocyte,grainTex,zonaTex}=GNBio;
const STEPS=()=>HJ.G01_STEPS,TASKS=()=>HJ.G01_TASKS;
const yawTo=(x,z,tx,tz)=>Math.atan2(-(tx-x),-(tz-z));
const pk=(ctx,m,k)=>{ctx.pick(m,k);m.userData.glow=true;return m};
const D=new THREE.Object3D(),Q=new THREE.Quaternion(),X1=V(1,0,0);
/* tween bertahap: nilai bergerak menuju target tiap tahap (waktu simulasi; ikut Jeda & kecepatan animasi) */
function stepper(targetsFor,rate=.45){const cur=Object.assign({},targetsFor(0));let tgt=Object.assign({},cur);
  return{cur,set(i,instant){tgt=targetsFor(i);if(instant)Object.assign(cur,tgt);else Object.assign(cur,targetsFor(Math.max(0,i-1)),i===0?tgt:{})},
    tick(sdt){for(const k in tgt){const d=tgt[k]-cur[k];const s=sdt*rate*(k==='p'?1.6:1);cur[k]=Math.abs(d)<=s?tgt[k]:cur[k]+Math.sign(d)*s}}}}
/* satu spermatozoa dari bagian terpisah (bisa dipilih per bagian); satuan 1 = 1 µm */
function spermModel(ctx,prefix,o={}){const p=spermParts(),grp=new THREE.Group(),u={uT:{value:0},uHyper:{value:o.hyper||0},uAmp:{value:1}};
  const mk=(c,ex={})=>{const m=flagellumMaterial(Object.assign({vertexColors:false,color:lin(c)},ex));m.userData.u=u;return m};
  const parts={sp_head:new THREE.Mesh(p.head,mk(0xe9e2d6)),acro:new THREE.Mesh(p.acro,mk(0x8fc6e6,{transparent:true})),mid:new THREE.Mesh(p.mid,mk(0xd6ac7e)),tail:new THREE.Mesh(p.tail,mk(0xe6dfd2))};
  for(const [k,m] of Object.entries(parts)){grp.add(m);if(prefix)pk(ctx,m,prefix+k)}
  grp.userData={parts,u};return grp}
const setDir=(obj,dir)=>{obj.quaternion.setFromUnitVectors(X1,dir.clone().normalize())};

/* ======================================================================
   SCENE 02 — OVULASI (skala ±30×: 1 m ≈ 3,3 cm)
   ====================================================================== */
HJ.registerScene('g01-ovul',{journey:'G01',title:'Ovulasi',build(ctx){
  const K=HJ.K,g=ctx.group,S=30,OV=V(0,1.35,-1.75);
  HJ.setLights({sky:0xffe6e0,ground:0x2a0e14,hemi:.75,key:0xfff0e8,dir:.85,dir2:.3,bg:0x12060a,fog:[0x12060a,.05]});
  const bgM=new THREE.MeshBasicMaterial({map:tissueTexture('#2a0c12','#4a1a22',512,256,.03),side:THREE.BackSide});const bg=new THREE.Mesh(new THREE.SphereGeometry(16,32,16),bgM);g.add(bg);
  /* saluran reproduksi (konteks), ovarium kanan diganti ovarium rinci */
  const tr=reproTract({});tr.scale.setScalar(S);tr.position.set(OV.x-7.6*CM*S,OV.y-4.6*CM*S,OV.z+.2*CM*S);g.add(tr);tr.userData.ov[1].visible=false;
  for(const [k,arr] of Object.entries(tr.userData.parts))arr.forEach(m=>pk(ctx,m,'r:'+k));
  tr.updateMatrixWorld(true);const W=(p)=>tr.localToWorld(V(p[0]*CM,p[1]*CM,(p[2]||0)*CM));
  /* ovarium rinci: tunika albuginea pucat, folikel antral, folikel matang */
  const ovG=new THREE.Group();ovG.position.copy(OV);ovG.rotation.z=.55;g.add(ovG);
  const ovT=tissueTexture('#e9d6c8','#cdb2a2',512,256,.05);
  const ovM=new THREE.Mesh(sblob(1,4,.05,5,.45,.225,.15,3),new THREE.MeshStandardMaterial({map:ovT,bumpMap:ovT,bumpScale:.01,roughness:.75}));ovG.add(ovM);pk(ctx,ovM,'o:ovarium');
  const smallF=[];[[-.25,.05,.12,.06],[.22,-.08,.11,.05],[-.05,-.15,.06,.08],[.3,.1,.06,.045],[-.32,-.06,.07,.05]].forEach(([x,y,z,r])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,10),new THREE.MeshStandardMaterial({color:lin(0xf0dccb),transparent:true,opacity:.85,roughness:.5}));m.position.set(x,y,z);ovG.add(m);pk(ctx,m,'o:folikel');smallF.push(m)});
  const vesT=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#f3cbbd';x.fillRect(0,0,w,h);x.strokeStyle='rgba(170,40,50,.55)';for(let i=0;i<40;i++){x.lineWidth=1+Math.random()*2.5;x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(Math.random()-.5)*60;py+=(Math.random()-.5)*40;x.lineTo(px,py)}x.stroke()}});
  const FC=V(.04,.06,.16),fol=new THREE.Group();fol.position.copy(FC);ovG.add(fol);
  const folM=new THREE.MeshStandardMaterial({map:vesT,transparent:true,opacity:.62,roughness:.35,depthWrite:false});const folMesh=new THREE.Mesh(new THREE.SphereGeometry(.28,32,20),folM);fol.add(folMesh);pk(ctx,folMesh,'o:folikel_matang');
  const antrum=new THREE.Mesh(new THREE.SphereGeometry(.25,24,16),new THREE.MeshStandardMaterial({color:lin(0xf6e6a8),transparent:true,opacity:.28,depthWrite:false}));fol.add(antrum);
  const hill=new THREE.Mesh(sblob(.06,2,.2,4,1,1,1,2),new THREE.MeshStandardMaterial({color:lin(0xf4ead8),roughness:.8}));hill.position.set(-.13,-.14,.0);fol.add(hill);
  const stigma=new THREE.Mesh(new THREE.CircleGeometry(.055,24),new THREE.MeshStandardMaterial({color:lin(0xfff2e6),transparent:true,opacity:0,roughness:.4}));const SN=V(.25,.45,.86).normalize();stigma.position.copy(SN).multiplyScalar(.282);stigma.lookAt(SN.clone().multiplyScalar(2));fol.add(stigma);pk(ctx,stigma,'o:stigma');
  const cl=new THREE.Mesh(sblob(.2,3,.18,4,1,.85,.8,6),new THREE.MeshStandardMaterial({color:lin(0xe0a84a),roughness:.7}));cl.position.copy(FC);cl.scale.setScalar(.001);ovG.add(cl);pk(ctx,cl,'o:korpus_luteum');
  /* kompleks oosit–kumulus (massa kumulus beberapa mm; oosit ±0,12 mm tidak terlihat pada skala ini) */
  const coc=new THREE.Group();const cocM=new THREE.Mesh(sblob(.05,2,.25,3,1,1,1,8),new THREE.MeshStandardMaterial({color:lin(0xf6efe2),transparent:true,opacity:.8,roughness:.9}));coc.add(cocM);pk(ctx,cocM,'o:kumulus');
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture('#fff6d8'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));glow.scale.set(.16,.16,1);coc.add(glow);g.add(coc);
  ovG.updateMatrixWorld(true);const hillW=hill.getWorldPosition(V()),stW=stigma.getWorldPosition(V()),outW=stW.clone().add(SN.clone().applyQuaternion(ovG.quaternion).multiplyScalar(.18));
  const piv=tr.userData.piv[1],pivW=piv.getWorldPosition(V());const ampW=W(REPRO_PTS.ampulla),infW=W([10.8,5.6,0]);
  const path=new THREE.CatmullRomCurve3([hillW,stW,outW,outW.clone().lerp(pivW,.55).add(V(0,-.05,.15)),pivW.clone().add(V(-.04,-.12,.08)),infW,ampW]);
  /* cairan folikel saat ruptur */
  const NF=90,fp=new Float32Array(NF*3),fv=[];for(let i=0;i<NF;i++){fv.push(V((Math.random()-.5)*.3,(Math.random()-.5)*.3,Math.random()*.3).add(SN.clone().applyQuaternion(ovG.quaternion).multiplyScalar(.25)))}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));const fluid=new THREE.Points(fg,new THREE.PointsMaterial({size:.025,map:glowTexture('#f8e9b0'),transparent:true,depthWrite:false,opacity:0}));fluid.frustumCulled=false;g.add(fluid);
  /* panel lensa (×100) & grafik LH skematis */
  const lens=canvasTex(512,512,(x,w,h)=>{x.fillStyle='#120a14';x.fillRect(0,0,w,h);x.fillStyle='rgba(243,231,208,.25)';x.beginPath();x.arc(256,270,210,0,7);x.fill();
    for(let i=0;i<120;i++){const a=Math.random()*7,r=120+Math.random()*90;x.fillStyle='#e8b9a5';x.beginPath();x.ellipse(256+Math.cos(a)*r,270+Math.sin(a)*r,10,7,a,0,7);x.fill()}
    x.fillStyle='rgba(220,233,242,.75)';x.beginPath();x.arc(256,270,112,0,7);x.fill();x.fillStyle='#e9d3b8';x.beginPath();x.arc(256,270,88,0,7);x.fill();x.fillStyle='#e3c9ad';x.beginPath();x.arc(285,172,13,0,7);x.fill();
    x.fillStyle='#e8f4ff';x.font='700 30px Inter,sans-serif';x.fillText('Lensa ×100: kompleks oosit–kumulus',20,40);x.font='500 22px Inter,sans-serif';x.fillStyle='#c9bfe0';x.fillText('oosit ±120 µm · zona pellucida · korona radiata',20,500)});
  const lensP=new THREE.Mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshBasicMaterial({map:lens}));lensP.position.set(1.45,2.05,-1.55);lensP.lookAt(0,1.6,0);g.add(lensP);pk(ctx,lensP,'o:kumulus');
  const lhT=canvasTex(640,360,(x,w,h)=>{x.fillStyle='#0d0a16';x.fillRect(0,0,w,h);x.strokeStyle='rgba(200,180,240,.4)';x.strokeRect(40,40,w-70,h-100);
    x.lineWidth=4;x.strokeStyle='#e3a98c';x.beginPath();for(let d=0;d<=28;d++){const X=40+d/28*(w-70),y=d<12?.15:d<14?.15+(d-12)/2*.75:d<16?.9-(d-14)/2*.75:.15;x.lineTo(X,h-60-y*(h-110))}x.stroke();
    x.strokeStyle='#7fd6cf';x.beginPath();for(let d=0;d<=28;d++){const X=40+d/28*(w-70),y=d<13?.1+d/13*.5:d<16?.6-(d-13)/3*.3:.3+.15*Math.sin((d-16)/12*Math.PI);x.lineTo(X,h-60-y*(h-110))}x.stroke();
    x.fillStyle='#e8f4ff';x.font='700 26px Inter,sans-serif';x.fillText('Lonjakan LH (skematis, bukan data)',40,30);x.font='500 20px Inter,sans-serif';x.fillStyle='#e3a98c';x.fillText('LH',w-90,90);x.fillStyle='#7fd6cf';x.fillText('Estradiol',w-150,130);x.fillStyle='#c9bfe0';x.fillText('hari siklus (contoh siklus 28 hari)',40,h-20)});
  const lh=new THREE.Mesh(new THREE.PlaneGeometry(.7,.39),new THREE.MeshBasicMaterial({map:lhT,transparent:true,opacity:0}));lh.position.set(-1.45,2.1,-1.5);lh.lookAt(0,1.6,0);g.add(lh);
  /* label */
  const L=(t,p)=>ctx.label(t,p,g,.05);
  L('Ovarium',OV.clone().add(V(-.45,-.35,.2)));L('Folikel matang',fol.getWorldPosition(V()).add(V(.1,.36,.1)));L('Fimbria',pivW.clone().add(V(.15,-.15,.2)));L('Infundibulum',infW.clone().add(V(.15,.2,.1)));L('Ampula tuba',ampW.clone().add(V(0,.2,.1)));
  L('Uterus',W([2.4,5.6,0]).add(V(0,0,.2)));L('Ligamentum ovarii',W([4.4,5.7,0]).add(V(0,-.12,.1)));
  /* titik pandang */
  const vps=[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat ovarium',x:.35,z:-.75,yaw:yawTo(.35,-.75,0,-1.75)},{name:'Dekat fimbria',x:1.4,z:-.7,yaw:yawTo(1.4,-.7,pivW.x,pivW.z)}];ctx.viewpoints=vps;HJ.gnMarkers(ctx,vps);
  /* tahapan */
  const T=stepper(i=>({lh:i>=1?1:0,stig:i>=2?1:0,rup:i>=3?1:0,u:i<3?0:i===3?.36:1,sweep:i>=3?1:.25,cl:i>=5?1:0}),.4);
  const ui=HJ.gnSceneUI(ctx,{id:'g01-ovul',n:'02',title:'Ovulasi',steps:STEPS().ovul,tasks:TASKS()['g01-ovul'],
    intro:['Skala diperbesar ±30× (1 m di sini ≈ 3,3 cm). Ovarium kanan dan tuba ditampilkan bersama uterus sebagai konteks.'],
    onStep:(i,inst)=>{T.set(i,inst);if(i===3&&!inst)fv.forEach(v=>v.t=0)},onMission:()=>{ui.goStep(0,true)},
    next:{id:'g01-micro',label:'Scene 03 · Masuk ke ampula',text:['Scene 03 · Dunia mikroskopis','Skala diperkecil hingga sel: 1 m di sini ≈ 100 µm']}});
  ctx.highlight=HJ.gnHighlighter(ctx);
  let fT=0;
  return{ambient:'fluid',spawn:vps[0],place:'G01 · Scene 02 · Ovarium & tuba uterina (skala ±30×)',status:()=>`Tahap ${ui.st.step+1}/6 · ${STEPS().ovul[ui.st.step].t}`,view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){T.tick(sdt);const c=T.cur,rm=HJ.settings.reduceMotion;
      lh.material.opacity=c.lh;stigma.material.opacity=c.stig;
      const bul=1+.04*c.stig*(1-c.rup);fol.scale.setScalar(Math.max(.001,(1-c.cl)*bul));fol.visible=c.cl<.99;cl.scale.setScalar(Math.max(.001,c.cl));
      folM.opacity=.62*(1-c.rup*.35);antrum.material.opacity=.28*(1-c.rup*.8);
      /* kompleks oosit–kumulus menyusuri jalur */
      const u=Math.min(.999,c.u);coc.position.copy(path.getPointAt(u));coc.visible=u<.97;hill.visible=c.u<.02;
      /* cairan folikel merembes */
      if(c.rup>0&&c.rup<1)fT=0;fT+=sdt;const a=c.rup>0?Math.max(0,1-fT*.12):0;fluid.material.opacity=a*.8;
      for(let i=0;i<NF;i++){const v=fv[i];const k=Math.min(1,(c.rup)*(.4+i%7/10));fp[i*3]=stW.x+v.x*k*1.2;fp[i*3+1]=stW.y+v.y*k*1.2-.1*k*k;fp[i*3+2]=stW.z+v.z*k*1.2}fg.attributes.position.needsUpdate=true;
      /* fimbria menyapu permukaan ovarium (kurang gerak: dimatikan) */
      piv.rotation.z=rm?0:Math.sin(t*1.1)*.12*c.sweep;piv.rotation.x=rm?0:Math.sin(t*.8)*.06*c.sweep;glow.material.opacity=.6+.3*Math.sin(t*3)}}}});

/* ======================================================================
   SCENE 03 — DUNIA MIKROSKOPIS: AMPULA TUBA UTERINA (1 m ≈ 100 µm)
   ====================================================================== */
HJ.registerScene('g01-micro',{journey:'G01',title:'Dunia mikroskopis: ampula tuba',build(ctx){
  const K=HJ.K,g=ctx.group,q=HJ.q(),U=.01;
  HJ.setLights({sky:0xffe4ea,ground:0x3a1420,hemi:.8,key:0xfff4f0,dir:.6,dir2:.25,bg:0x2a0c14,fog:[0x2a0c14,.065]});
  const head=new THREE.PointLight(0xfff0f0,.5,12,1.6);head.position.set(0,2.2,.4);g.add(head);
  /* lumen ampula: lipatan mukosa (plika) memanjang; sumbu tuba = sumbu X (uterus ke arah −X) */
  const R=4.2,AX=3.4,L=36,NX=60,NT=72;
  const disp=(th,x)=>1-.2*Math.pow(Math.max(0,Math.sin(th*6+.6*Math.sin(x*.3))),3)-.06*fbm(Math.cos(th)*2+3,x*.2,Math.sin(th)*2);
  const surf=(x,th)=>{const r=R*disp(th,x);return V(x,AX+r*Math.sin(th),r*Math.cos(th))};
  const pos=[],uv=[],idx=[];for(let i=0;i<=NX;i++)for(let j=0;j<=NT;j++){const x=-L/2+i/NX*L,th=j/NT*Math.PI*2,p=surf(x,th);pos.push(p.x,p.y,p.z);uv.push(i/NX*30,j/NT*10)}
  for(let i=0;i<NX;i++)for(let j=0;j<NT;j++){const a=i*(NT+1)+j,b=a+NT+1;idx.push(a,a+1,b,b,a+1,b+1)}
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));wg.setIndex(idx);wg.computeVertexNormals();
  const tex=endotheliumTexture('#e3b3b6','#9b5c68','#a86a80',512,256,60);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  const wall=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.04,roughness:.6,side:THREE.DoubleSide}));g.add(wall);pk(ctx,wall,'m:sel_sekretori');
  /* silia: berkas pada sel bersilia di lantai dekat pengguna; gelombang metakronal, ayunan efektif ke arah uterus (−X) */
  const nrm=(x,th)=>{const e=.01,p=surf(x,th),a=surf(x+e,th).sub(p),b=surf(x,th+e).sub(p),n=a.cross(b).normalize();const toAx=V(0,AX,0).sub(V(0,p.y,p.z));if(n.dot(toAx)<0)n.negate();return{p,n}};
  const tufts=[];for(let i=0;i<Math.round(320*q.cells);i++){const x=(Math.random()-.5)*7,th=-Math.PI/2+(Math.random()-.5)*1.9;if(Math.random()<.4)continue;tufts.push(nrm(x,th))}
  const per=10,NCil=tufts.length*per;const cg=new THREE.CylinderGeometry(.004,.007,.09,3,2,true);cg.translate(0,.045,0);
  const ciM=new THREE.MeshStandardMaterial({color:lin(0xf6e8ee),roughness:.5});ciM.userData.u={uT:{value:0}};
  ciM.onBeforeCompile=s=>{s.uniforms.uT=ciM.userData.u.uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;attribute float aPh;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nfloat k=pow(max(0.,position.y)/.09,2.);float w=sin(uT*9.+aPh);transformed.x+=k*.04*(w>0.?w:w*.45)-k*.012;')};ciM.customProgramCacheKey=()=>'gn-cilia';
  const cil=new THREE.InstancedMesh(cg,ciM,NCil);const aPh=new Float32Array(NCil);const up=V(0,1,0);let ci=0;
  for(const T of tufts){const q1=new THREE.Quaternion().setFromUnitVectors(up,T.n);const lx=X1.clone().applyQuaternion(q1),want=V(-1,0,0).sub(T.n.clone().multiplyScalar(-T.n.x)).normalize();
    const ang=Math.atan2(lx.clone().cross(want).dot(T.n),lx.dot(want));const qt=new THREE.Quaternion().setFromAxisAngle(T.n,ang).multiply(q1);
    for(let k=0;k<per;k++){const off=V((Math.random()-.5)*.08,0,(Math.random()-.5)*.08).applyQuaternion(qt);D.position.copy(T.p).add(off);D.quaternion.copy(qt);D.scale.setScalar(.85+Math.random()*.3);D.updateMatrix();cil.setMatrixAt(ci,D.matrix);aPh[ci]=T.p.x*2.4;ci++}}
  cg.setAttribute('aPh',new THREE.InstancedBufferAttribute(aPh,1));cil.frustumCulled=false;g.add(cil);
  /* proksi pilih silia (tak terlihat) */
  const prox=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.07,0),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}),tufts.length);
  tufts.forEach((T,i)=>{D.position.copy(T.p).add(T.n.clone().multiplyScalar(.05));D.quaternion.identity();D.scale.setScalar(1);D.updateMatrix();prox.setMatrixAt(i,D.matrix)});g.add(prox);pk(ctx,prox,'m:silia');
  /* oosit + korona + matriks kumulus (penuh & penampang) */
  const OC=V(.4,1.5,-2.7);const full=oocyte({cgSize:.014,coronaDetail:0}),cut=oocyte({cut:true,cgSize:.014,coronaDetail:0});/* sel korona 20 segitiga: ringan untuk Quest 2 */[full,cut].forEach(o=>{o.scale.setScalar(U);o.position.copy(OC);g.add(o);const P=o.userData.P;
    P.zona.forEach(m=>pk(ctx,m,'m:zona'));pk(ctx,P.ooplasma,'m:ooplasma');pk(ctx,P.pb1,'m:pb1').userData.prio=1;pk(ctx,P.spindleMesh,'m:spindle');if(P.corona)pk(ctx,P.corona,'m:corona');if(P.capZ)pk(ctx,P.capZ,'m:zona');if(P.capOp)pk(ctx,P.capOp,'m:ooplasma')});
  cut.visible=false;let isCut=false;const setCut=v=>{isCut=v;cut.visible=v;full.visible=!v;K.draw()};
  const mat=new THREE.Mesh(new THREE.SphereGeometry(1.45,32,20),new THREE.MeshStandardMaterial({color:lin(0xf3e7d0),transparent:true,opacity:.1,depthWrite:false,roughness:1}));mat.position.copy(OC);g.add(mat);
  const cuG=sblob(5,1,.25,3,1,1,1,12);const cu=new THREE.InstancedMesh(cuG,new THREE.MeshStandardMaterial({color:lin(0xe8c3ae),roughness:.85}),Math.round(45*q.cells));
  for(let i=0;i<cu.count;i++){const v=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(118+Math.random()*30);D.position.copy(v).multiplyScalar(U).add(OC);D.quaternion.identity();D.scale.setScalar(U);D.updateMatrix();cu.setMatrixAt(i,D.matrix)}g.add(cu);
  /* kawanan spermatozoa (instanced); gerak tidak seragam, sebagian hiperaktif; menghindari kepala pengguna */
  const NS=Math.round(34*q.cells),sg=spermGeometry();const sm=flagellumMaterial();const sw=new THREE.InstancedMesh(sg,sm,NS);sw.frustumCulled=false;
  const ph=new Float32Array(NS),hy=new Float32Array(NS),sp=[];
  for(let i=0;i<NS;i++){ph[i]=Math.random()*6.28;hy[i]=Math.random()<.35?.7:0;const p=V((Math.random()-.5)*8,.4+Math.random()*2.8,-1-Math.random()*5);sp.push({p,d:V(Math.random()-.5,(Math.random()-.5)*.3,Math.random()-.5).normalize(),v:.18+Math.random()*.12,turn:(Math.random()-.5)*.6})}
  sg.setAttribute('aPh',new THREE.InstancedBufferAttribute(ph,1));sg.setAttribute('aHy',new THREE.InstancedBufferAttribute(hy,1));g.add(sw);pk(ctx,sw,'m:sperma');
  /* spesimen spermatozoa diperbesar (3× skala scene), bagian dapat dipilih */
  const spec=spermModel(ctx,'m:');spec.scale.setScalar(.03);spec.position.set(-1.15,1.2,-1.25);spec.rotation.y=-Math.PI/2-.35;g.add(spec);
  const slide=new THREE.Mesh(new THREE.BoxGeometry(.5,.012,1.9),new THREE.MeshStandardMaterial({color:lin(0xcfe6ee),transparent:true,opacity:.25,roughness:.1,depthWrite:false}));slide.position.set(-1.15,1.13,-1.95);slide.rotation.y=-.35;g.add(slide);
  const sl=textPlane(['Spesimen spermatozoa','diperbesar 3× dari skala scene'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});sl.position.set(-1.3,1.62,-1.5);sl.lookAt(0,1.6,0);g.add(sl);
  /* label & tanda arah */
  const Lb=(t,p,s=.045)=>ctx.label(t,p,g,s);
  Lb('Oosit sekunder',OC.clone().add(V(0,1.0,.4)));Lb('Korona radiata',OC.clone().add(V(-.95,.3,.5)));Lb('Zona pellucida',OC.clone().add(V(.62,-.45,.6)));
  Lb('Silia',V(.3,.35,-.9),.04);Lb('Sel sekretori',V(-.6,.25,-1.2),.04);Lb('Kepala & akrosom',V(-1.05,1.3,-1.15),.032);Lb('Bagian tengah',V(-1.05,1.3,-1.42),.032);Lb('Flagelum',V(-.85,1.3,-2.0),.032);
  const arr=textPlane(['← arah ke uterus','ayunan silia efektif'],{w:512,h:120,ww:.42,fs:32,fs2:22,lh:36,pad:44});arr.position.set(.9,.75,-1.0);arr.lookAt(0,1.6,0);g.add(arr);
  const vps=[{name:'Di lumen',x:0,z:0,yaw:0},{name:'Dekat oosit',x:.5,z:-1.05,yaw:yawTo(.5,-1.05,OC.x,OC.z)},{name:'Dekat epitel',x:-1.6,z:-.4,yaw:yawTo(-1.6,-.4,-1.2,-1.6)}];ctx.viewpoints=vps;HJ.gnMarkers(ctx,vps);
  const ui=HJ.gnSceneUI(ctx,{id:'g01-micro',n:'03',title:'Dunia mikroskopis: ampula tuba',tasks:TASKS()['g01-micro'],
    intro:['Anda berada di lumen ampula tuba uterina; 1 m di sini ≈ 100 µm. Lipatan mukosa dilapisi sel bersilia dan sel sekretori.','Oosit sekunder (±120 µm) masih dikelilingi korona radiata dan matriks kumulus. Spermatozoa (±55–60 µm) bergerak dengan pola berbeda-beda; sebagian hiperaktif setelah kapasitasi.','·Jumlah spermatozoa dan sel kumulus dikurangi agar mudah diamati dan ringan untuk Quest 2.'],
    onMission:()=>setCut(true),extra:()=>[K.row({t:'Penampang oosit: '+(isCut?'ya':'tidak'),fn:()=>setCut(!isCut)})],
    next:{id:'g01-meet',label:'Scene 04 · Interaksi spermatozoa–oosit',text:['Scene 04 · Interaksi spermatozoa–oosit','Diorama penampang: 1 m di sini ≈ 10 µm']}});
  ctx.scaleTargets=[[full,U],[cut,U],[spec,.03]];ctx.opMats=[full.userData.P.zonaMat,cut.userData.P.zonaMat,mat.material];
  ctx.highlight=HJ.gnHighlighter(ctx);
  const headP=V(0,1.6,0),tmp=V();
  return{ambient:'fluid',spawn:vps[0],place:'G01 · Scene 03 · Lumen ampula tuba (1 m ≈ 100 µm)',status:()=>'Ketuk struktur untuk info · spermatozoa tidak berlomba lurus',view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){const rm=HJ.settings.reduceMotion;ciM.userData.u.uT.value+=sdt*(rm?.3:1);sm.userData.u.uT.value+=sdt;spec.userData.u.uT.value+=sdt;
      const hc=HJ.K.cam.getWorldPosition(tmp).clone();
      for(let i=0;i<NS;i++){const s=sp[i];s.d.applyAxisAngle(V(0,1,0),s.turn*sdt*(hy[i]?2.5:1));const toO=OC.clone().sub(s.p),dO=toO.length();
        if(dO<1.7)s.d.add(toO.cross(V(0,1,0)).normalize().multiplyScalar(.04)).normalize();else if(dO>4)s.d.lerp(toO.normalize(),.01).normalize();
        const toH=s.p.clone().sub(hc);if(toH.length()<.9)s.d.lerp(toH.normalize(),.08).normalize();
        if(s.p.y<.3||s.p.y>3.4)s.d.y*=-1;s.p.addScaledVector(s.d,s.v*sdt*(rm?.35:1));if(Math.abs(s.p.x)>6||s.p.z>1.5||s.p.z<-7){s.p.set((Math.random()-.5)*6,.5+Math.random()*2.5,-5);s.d.set(Math.random()-.5,0,.6).normalize()}
        D.position.copy(s.p);D.quaternion.setFromUnitVectors(X1,s.d);D.scale.setScalar(U);D.updateMatrix();sw.setMatrixAt(i,D.matrix)}sw.instanceMatrix.needsUpdate=true}}}});

/* ======================================================================
   SCENE 04 — INTERAKSI SPERMATOZOA–OOSIT (diorama penampang, 1 m ≈ 10 µm)
   Sumbu X: luar (+X) → dalam (−X). Korona +0,9…+3,5 · zona −0,6…+0,9 (15 µm) · ruang perivitelin −1,0…−0,6 · oolema −1,0 · ooplasma < −1,0
   ====================================================================== */
HJ.registerScene('g01-meet',{journey:'G01',title:'Interaksi spermatozoa–oosit',build(ctx){
  const K=HJ.K,g=ctx.group,q=HJ.q(),U=.1,ZF=-2.0;
  HJ.setLights({sky:0xe8ecff,ground:0x1a1020,hemi:.85,key:0xfff6ee,dir:.7,dir2:.3,bg:0x0c0a16,fog:[0x0c0a16,.05]});
  const box=(x0,x1,c,ex={})=>{const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,5,3),new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.8},ex)));m.position.set((x0+x1)/2,1.5,ZF-1.5);g.add(m);return m};
  const opl=box(-5,-1.0,0xffffff,{map:grainTex('#e6cfb2','#a68868',1800)});pk(ctx,opl,'f:ooplasma');
  const pvs=box(-1.0,-.6,0xd8e6f0,{transparent:true,opacity:.06,depthWrite:false});pk(ctx,pvs,'f:pvs');
  const zT=zonaTex();zT.wrapS=zT.wrapT=THREE.RepeatWrapping;zT.repeat.set(2,3);const zM=new THREE.MeshStandardMaterial({color:lin(0xdde9f2),map:zT,transparent:true,opacity:.5,depthWrite:false,roughness:.3});
  const zona=new THREE.Mesh(new THREE.BoxGeometry(1.5,5,3),zM);zona.position.set(.15,1.5,ZF-1.5);zona.renderOrder=3;g.add(zona);pk(ctx,zona,'f:zona');
  const ole=new THREE.Mesh(new THREE.PlaneGeometry(3,5),new THREE.MeshStandardMaterial({color:lin(0xd99aa0),roughness:.6,side:THREE.DoubleSide}));ole.rotation.y=Math.PI/2;ole.position.set(-.995,1.5,ZF-1.5);g.add(ole);pk(ctx,ole,'f:oolema');
  /* mikrovili oolema */
  const mvG=new THREE.CylinderGeometry(.018,.022,.12,5);mvG.rotateZ(-Math.PI/2);mvG.translate(.06,0,0);const NMV=Math.round(380*q.cells);const mv=new THREE.InstancedMesh(mvG,new THREE.MeshStandardMaterial({color:lin(0xe2a6ac),roughness:.6}),NMV);
  for(let i=0;i<NMV;i++){D.position.set(-1.0,-.95+Math.random()*4.9,ZF-Math.random()*2.95);D.quaternion.identity();D.scale.setScalar(.8+Math.random()*.5);D.updateMatrix();mv.setMatrixAt(i,D.matrix)}g.add(mv);pk(ctx,mv,'f:oolema');
  /* granula korteks */
  const NCG=Math.round(260*q.cells),cgB=[];const cgm=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshStandardMaterial({color:lin(0xf2cf5a),emissive:lin(0x3a2a00),roughness:.4}),NCG);
  for(let i=0;i<NCG;i++)cgB.push(V(-1.1-Math.random()*.3,-.9+Math.random()*4.8,i%3?ZF+.01-Math.random()*.03:ZF-.05-Math.random()*.6));g.add(cgm);pk(ctx,cgm,'f:cg');
  /* korona radiata: sel granulosa ±10 µm (≈1 m), menyisakan celah tempat spermatozoa lewat */
  const coG=sblob(.5,2,.15,3,1,.85,.9,5),coM=new THREE.MeshStandardMaterial({color:lin(0xe8b9a5),roughness:.8});
  [[1.5,.4,-2.6],[1.55,2.75,-2.7],[2.55,.85,-3.1],[2.6,2.5,-2.5],[3.4,1.0,-2.6],[3.3,2.9,-3.4],[2.0,-.3,-3.6],[1.6,3.6,-3.9],[3.0,1.7,-4.0]].forEach(([x,y,z])=>{const m=new THREE.Mesh(coG,coM);m.position.set(x,y,z);m.rotation.set(Math.random(),Math.random(),0);g.add(m);pk(ctx,m,'f:corona')});
  const matx=new THREE.Mesh(new THREE.BoxGeometry(2.6,5,3),new THREE.MeshStandardMaterial({color:lin(0xf3e7d0),transparent:true,opacity:.06,depthWrite:false}));matx.position.set(2.2,1.5,ZF-1.5);g.add(matx);
  /* spermatozoa utama + 4 spermatozoa lain */
  const sp=spermModel(ctx,'f:',{hyper:1});sp.scale.setScalar(U);g.add(sp);const P=sp.userData.parts;
  const KF=[{p:V(5.6,1.65,-2.35),d:V(-1,0,0)},{p:V(1.05,1.6,-2.35),d:V(-1,0,0)},{p:V(.98,1.6,-2.35),d:V(-1,-.05,0)},{p:V(-.62,1.3,-2.35),d:V(-1,-.2,0)},{p:V(-.93,1.05,-2.35),d:V(0,-1,0)}];
  const NO=4,og=spermGeometry(),om=flagellumMaterial({},{hyper:.5}),oth=new THREE.InstancedMesh(og,om,NO);oth.frustumCulled=false;
  og.setAttribute('aPh',new THREE.InstancedBufferAttribute(new Float32Array([0,1.7,3.1,4.4]),1));og.setAttribute('aHy',new THREE.InstancedBufferAttribute(new Float32Array([.3,0,.6,.2]),1));g.add(oth);pk(ctx,oth,'f:sperma');
  const OP=[{p:V(1.0,2.55,-3.0),d:V(-1,.05,0)},{p:V(1.02,.35,-2.75),d:V(-1,-.1,0)},{p:V(2.1,3.3,-2.4),d:V(-1,.2,0)},{p:V(1.0,-.2,-3.4),d:V(-1,0,0)}];
  /* vesikel akrosom, jalur di zona, kilau fusi, isi granula korteks */
  const NV=60,vp=new Float32Array(NV*3),vo=[];for(let i=0;i<NV;i++)vo.push(V(Math.random()*.25,(Math.random()-.5)*.3,(Math.random()-.5)*.3));
  const vg=new THREE.BufferGeometry();vg.setAttribute('position',new THREE.BufferAttribute(vp,3));const ves=new THREE.Points(vg,new THREE.PointsMaterial({size:.04,color:0x9fd0e8,map:glowTexture('#bfe6ff'),transparent:true,depthWrite:false,opacity:0}));ves.frustumCulled=false;g.add(ves);
  const slit=new THREE.Mesh(new THREE.PlaneGeometry(1,.07),new THREE.MeshBasicMaterial({color:0x6a7f92,transparent:true,opacity:.7,depthWrite:false}));g.add(slit);
  const fus=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture('#ffe9a8'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));fus.scale.set(.7,.7,1);fus.position.set(-1.0,1.0,-2.3);g.add(fus);
  const NC=Math.round(380*q.cells),cp=new Float32Array(NC*3),cS=[];for(let i=0;i<NC;i++)cS.push(cgB[i%NCG].clone().add(V(0,(Math.random()-.5)*.1,(Math.random()-.5)*.1)));
  const cpg=new THREE.BufferGeometry();cpg.setAttribute('position',new THREE.BufferAttribute(cp,3));const cont=new THREE.Points(cpg,new THREE.PointsMaterial({size:.035,color:0xffd86a,map:glowTexture('#ffe08a'),transparent:true,depthWrite:false,opacity:0}));cont.frustumCulled=false;g.add(cont);
  const ZC0=lin(0xdde9f2),ZC1=lin(0xf2dfae);
  /* skala & label */
  const bar=new THREE.Mesh(new THREE.BoxGeometry(1,.03,.03),new THREE.MeshBasicMaterial({color:0xffffff}));bar.position.set(-3.2,-.3,ZF+.3);g.add(bar);const bl=textPlane(['10 µm'],{w:256,h:80,ww:.25,fs:36,pad:52});bl.position.set(-3.2,-.15,ZF+.3);g.add(bl);
  const Lb=(t,p)=>ctx.label(t,p,g,.07);
  Lb('Korona radiata',V(2.6,3.9,ZF+.2));Lb('Zona pellucida',V(.15,3.9,ZF+.2));Lb('Ruang perivitelin',V(-.8,-.75,ZF+.2));Lb('Oolema & mikrovili',V(-1.15,3.6,ZF+.2));Lb('Granula korteks',V(-1.6,2.9,ZF+.2));Lb('Ooplasma',V(-3,2.2,ZF+.2));
  const vps=[{name:'Depan diorama',x:.2,z:1.6,yaw:yawTo(.2,1.6,.3,-2.3)},{name:'Dekat zona',x:.4,z:-.85,yaw:yawTo(.4,-.85,0,-2.3)},{name:'Dekat oolema',x:-1.7,z:-.9,yaw:yawTo(-1.7,-.9,-1,-2.3)}];ctx.viewpoints=vps;HJ.gnMarkers(ctx,vps);
  const T=stepper(i=>({p:[0,1,2,3,4,4][i],ar:i>=2?1:0,fuse:i>=4?1:0,cr:i>=5?1:0,hyp:i<=1?1:.4}),.32);
  const ui=HJ.gnSceneUI(ctx,{id:'g01-meet',n:'04',title:'Interaksi spermatozoa–oosit',steps:STEPS().meet,tasks:TASKS()['g01-meet'],
    intro:['Diorama penampang permukaan oosit (1 m ≈ 10 µm): dari luar ke dalam korona radiata, zona pellucida, ruang perivitelin, oolema, ooplasma.'],
    onStep:(i,inst)=>T.set(i,inst),onMission:()=>ui.goStep(3,true),
    next:{id:'g01-zygote',label:'Scene 05 · Pembentukan zigot',text:['Scene 05 · Pembentukan zigot','Penampang seluruh oosit: 1 m di sini ≈ 50 µm']}});
  ctx.opMats=[zM,matx.material];
  ctx.highlight=HJ.gnHighlighter(ctx);
  const segPos=(p)=>{const i=Math.min(3,Math.floor(p)),f=p-i;const a=KF[i],b=KF[i+1];return{pos:a.p.clone().lerp(b.p,f),dir:a.d.clone().lerp(b.d,f).normalize(),seg:i,f}};
  return{ambient:'fluid',spawn:vps[0],place:'G01 · Scene 04 · Permukaan oosit (1 m ≈ 10 µm)',status:()=>`Tahap ${ui.st.step+1}/6 · ${STEPS().meet[ui.st.step].t}`,view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){T.tick(sdt);const c=T.cur,rm=HJ.settings.reduceMotion;
      sp.userData.u.uT.value+=sdt*(1-c.fuse*.9);sp.userData.u.uHyper.value=c.hyp;om.userData.u.uT.value+=sdt*(1-c.cr*.6);
      const S=segPos(c.p);let pos=S.pos;if(S.seg===0&&!rm)pos.y+=Math.sin(S.f*Math.PI*3)*.22*(1-S.f);
      /* fusi: kepala tenggelam ke ooplasma dan memudar */
      pos=pos.clone().add(V(-.35*c.fuse,0,0));sp.position.copy(pos);setDir(sp,S.dir);
      const fa=1-Math.max(0,(c.fuse-.5)*2);for(const m of Object.values(P)){m.material.transparent=fa<1;m.material.opacity=fa;m.material.depthWrite=fa>=1}
      P.acro.material.transparent=true;P.acro.material.opacity=Math.min(fa,1-c.ar*.85);
      /* vesikel akrosom di depan kepala */
      ves.material.opacity=c.ar>0?.9*(1-c.fuse):0;const hp=KF[1].p.clone().add(V(-.45,0,0));for(let i=0;i<NV;i++){const o=vo[i],k=.3+c.ar*.9;vp[i*3]=hp.x+o.x*k;vp[i*3+1]=hp.y+o.y*k;vp[i*3+2]=hp.z+o.z*k}vg.attributes.position.needsUpdate=true;
      /* jalur di zona */
      const sl=Math.max(0,Math.min(1,c.p-2));slit.visible=sl>0;if(sl>0){const a=KF[2].p,b=a.clone().lerp(KF[3].p,sl);slit.position.copy(a).lerp(b,.5).add(V(0,0,.02));slit.scale.set(a.distanceTo(b),1,1);slit.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)}
      fus.material.opacity=c.fuse>0&&c.fuse<1?Math.sin(c.fuse*Math.PI)*.9:0;
      /* reaksi korteks → reaksi zona */
      for(let i=0;i<NCG;i++){const b=cgB[i];D.position.copy(b).add(V(c.cr*.32,0,0));D.quaternion.identity();D.scale.setScalar(Math.max(.001,1-c.cr));D.updateMatrix();cgm.setMatrixAt(i,D.matrix)}cgm.instanceMatrix.needsUpdate=true;
      cont.material.opacity=c.cr>0?Math.sin(Math.min(1,c.cr)*Math.PI*.9)*.85+.1*c.cr:0;for(let i=0;i<NC;i++){const s=cS[i],k=c.cr*(.4+(i%9)/9*1.2);cp[i*3]=s.x+k;cp[i*3+1]=s.y+Math.sin(i)*.05*k;cp[i*3+2]=s.z}cpg.attributes.position.needsUpdate=true;
      zM.color.copy(ZC0).lerp(ZC1,c.cr);
      /* spermatozoa lain: terikat/menekan zona; setelah reaksi zona tidak dapat terikat dan menjauh */
      for(let i=0;i<NO;i++){const o=OP[i];D.position.copy(o.p).add(V(c.cr*(.6+i*.15)+(rm?0:Math.sin(t*2+i)*.02),0,0));D.quaternion.setFromUnitVectors(X1,o.d);D.scale.setScalar(U);D.updateMatrix();oth.setMatrixAt(i,D.matrix)}oth.instanceMatrix.needsUpdate=true}}}});

/* ======================================================================
   SCENE 05 — PEMBENTUKAN ZIGOT (penampang oosit, 1 m ≈ 50 µm)
   ====================================================================== */
HJ.registerScene('g01-zygote',{journey:'G01',title:'Pembentukan zigot',build(ctx){
  const K=HJ.K,g=ctx.group,U=.02,C=V(0,1.45,-2.9);
  HJ.setLights({sky:0xeef0ff,ground:0x1a1424,hemi:.85,key:0xfff6ee,dir:.75,dir2:.3,bg:0x0a0a14,fog:[0x0a0a14,.04]});
  const oc=oocyte({cut:true,corona:false,cg:450,cgSize:.026});oc.scale.setScalar(U);oc.position.copy(C);g.add(oc);const P=oc.userData.P,R=oc.userData.R;
  P.zona.forEach(m=>pk(ctx,m,'z:zona'));pk(ctx,P.capZ,'z:zona');pk(ctx,P.capOp,'z:ooplasma');pk(ctx,P.ooplasma,'z:ooplasma');pk(ctx,P.pb1,'z:pb1').userData.prio=1;pk(ctx,P.spindleMesh,'z:spindle');
  const loc=(x,y,z)=>V(x,y,z);
  /* badan polar kedua */
  const pb2=new THREE.Mesh(sblob(6,2,.08,3,1,1,1,9),new THREE.MeshStandardMaterial({color:lin(0xe8cdb0),roughness:.7}));const d2=V(.55,.83,0).normalize();pb2.position.copy(d2).multiplyScalar(R+3);oc.add(pb2);pk(ctx,pb2,'z:pb2').userData.prio=1;
  /* pronukleus (dengan badan prekursor nukleolus) */
  const pnM=(c)=>new THREE.MeshStandardMaterial({color:lin(c),transparent:true,opacity:.78,roughness:.4,depthWrite:false});
  const mkPN=(c,key)=>{const grp=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(11,24,16),pnM(c));grp.add(m);pk(ctx,m,key).userData.prio=1;
    const nm=new THREE.MeshStandardMaterial({color:lin(0x4a2f6a),roughness:.5});for(let i=0;i<5;i++){const n=new THREE.Mesh(new THREE.SphereGeometry(1.3,8,6),nm);n.position.set((Math.random()-.5)*10,(Math.random()-.5)*10,2+Math.random()*4);grp.add(n)}oc.add(grp);return grp};
  const pnF=mkPN(0xd9a6c8,'z:pn_f'),pnMl=mkPN(0xa6b8e0,'z:pn_m');
  /* kepala spermatozoa yang telah masuk + sisa ekor di ooplasma */
  const E=V(-.86,-.5,0).normalize().multiplyScalar(R-8);const spP=spermParts();const sh=new THREE.Mesh(spP.head,new THREE.MeshStandardMaterial({color:lin(0xe9e2d6),roughness:.5,transparent:true}));
  sh.position.copy(E);setDir(sh,E.clone().negate());oc.add(sh);pk(ctx,sh,'z:sp_head');
  const tc=new THREE.CatmullRomCurve3([E.clone().multiplyScalar(1.02),E.clone().multiplyScalar(1.12).add(V(0,-6,0)),E.clone().multiplyScalar(1.0).add(V(4,-16,0)),E.clone().multiplyScalar(.82).add(V(12,-18,0))]);
  const tail=new THREE.Mesh(new THREE.TubeGeometry(tc,30,.35,5),new THREE.MeshStandardMaterial({color:lin(0xd8cfc0),roughness:.6,transparent:true,opacity:.8}));oc.add(tail);pk(ctx,tail,'z:tail');
  spP.acro.dispose();spP.mid.dispose();spP.tail.dispose();
  /* aster spermatozoa: garis mikrotubulus */
  const NA=48,ap=new Float32Array(NA*6),adir=[];for(let i=0;i<NA;i++)adir.push(V(Math.random()-.5,Math.random()-.5,Math.random()*.3).normalize());
  const ag=new THREE.BufferGeometry();ag.setAttribute('position',new THREE.BufferAttribute(ap,3));const aster=new THREE.LineSegments(ag,new THREE.LineBasicMaterial({color:0x8fe6d8,transparent:true,opacity:0}));aster.frustumCulled=false;oc.add(aster);
  const astP=new THREE.Mesh(new THREE.SphereGeometry(4,10,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}));oc.add(astP);pk(ctx,astP,'z:aster');
  /* gelendong mitosis pertama (zigot): kromosom maternal & paternal (warna hanya penanda asal) */
  const sp1=new THREE.Group();oc.add(sp1);const sgm=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshStandardMaterial({color:lin(0x7fd0c8),transparent:true,opacity:.35,depthWrite:false}));sgm.scale.set(10,20,8);sp1.add(sgm);pk(ctx,sgm,'z:spindle1');
  const chG=new THREE.CylinderGeometry(.7,.7,4,6);const cM=new THREE.MeshStandardMaterial({color:lin(0xc77aa8)}),cP=new THREE.MeshStandardMaterial({color:lin(0x6f8fd0)});
  for(let i=0;i<24;i++){const c=new THREE.Mesh(chG,i%2?cP:cM);c.position.set(((i%6)-2.5)*2.6,0,(Math.floor(i/6)-1.5)*2.2+2);c.rotation.z=Math.PI/2+(Math.random()-.5)*.3;sp1.add(c)}
  for(const s of[-1,1]){const st=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture('#9ff0e6'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));st.scale.set(10,10,1);st.position.set(0,s*20,2);sp1.add(st)}
  const chromM=P.spindle.children.filter(c=>c!==P.spindleMesh);
  /* label */
  const Lb=(t,p)=>ctx.label(t,p,g,.055);const W=v=>v.clone().multiplyScalar(U).add(C);
  Lb('Zona pellucida',W(V(-55,58,4)));Lb('Ruang perivitelin',W(V(62,-30,4)));Lb('Badan polar I',W(P.pb1.position.clone().add(V(-14,10,6))));const lPB2=Lb('Badan polar II',W(pb2.position.clone().add(V(16,8,6))));
  const lF=Lb('Pronukleus maternal',W(V(0,0,0))),lM=Lb('Pronukleus paternal',W(V(0,0,0))),lS=Lb('Gelendong mitosis pertama',W(V(0,26,8)));
  const vps=[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.15,z:-1.25,yaw:yawTo(.15,-1.25,0,-2.9)}];ctx.viewpoints=vps;HJ.gnMarkers(ctx,vps);
  /* posisi */
  const FP0=P.pbDir.clone().multiplyScalar(R-16).setZ(2),MP0=E.clone().multiplyScalar(.85).setZ(2),FP1=V(-9,2,2),MP1=V(10,-2,2);
  const T=stepper(i=>({sep:i>=1?1:0,pb2:i>=1?1:0,mii:i>=2?0:1,pnF:i>=2?1:0,pnM:i>=3?1:0,sph:i>=3?0:1,ast:i>=3?1:0,mv:i>=4?1:0,fade:i>=5?1:0,s1:i>=5?1:0}),.4);
  const ui=HJ.gnSceneUI(ctx,{id:'g01-zygote',n:'05',title:'Pembentukan zigot',steps:STEPS().zyg,tasks:TASKS()['g01-zygote'],
    intro:['Penampang seluruh oosit setelah fusi (1 m ≈ 50 µm). Korona radiata tidak ditampilkan: sel-selnya berangsur lepas setelah fertilisasi.'],
    onStep:(i,inst)=>T.set(i,inst),onMission:()=>ui.goStep(4,true),
    next:{id:'g01-check',label:'Scene 06 · Knowledge checkpoint',text:['Scene 06 · Knowledge checkpoint','G01 The Beginning']}});
  ctx.scaleTargets=[[oc,U]];ctx.opMats=[P.zonaMat,P.capZ.material];
  ctx.highlight=HJ.gnHighlighter(ctx);
  return{ambient:'fluid',spawn:vps[0],place:'G01 · Scene 05 · Penampang oosit/zigot (1 m ≈ 50 µm)',status:()=>`Tahap ${ui.st.step+1}/6 · ${STEPS().zyg[ui.st.step].t}`,view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){T.tick(sdt);const c=T.cur;
      /* meiosis II: kromatid berpisah, separuh ke badan polar II */
      chromM.forEach((m,i)=>{m.visible=c.mii>.02;m.position.y=(i%2?1:-1)*c.sep*4;m.scale.setScalar(Math.max(.01,c.mii))});P.spindleMesh.visible=c.mii>.02;P.spindleMesh.scale.setScalar(Math.max(.01,c.mii));
      pb2.scale.setScalar(Math.max(.001,c.pb2));pb2.visible=c.pb2>.01;lPB2.visible=c.pb2>.5&&HJ.settings.labels&&!(HJ.T&&HJ.T.active&&HJ.T.mode!=='guided');
      const pf=FP0.clone().lerp(FP1,c.mv),pm=MP0.clone().lerp(MP1,c.mv);pnF.position.copy(pf);pnMl.position.copy(pm);
      const sf=Math.max(.001,c.pnF*(1-c.fade)),sm=Math.max(.001,c.pnM*(1-c.fade));pnF.scale.setScalar(sf);pnMl.scale.setScalar(sm);pnF.visible=sf>.02;pnMl.visible=sm>.02;
      const lblOn=HJ.settings.labels&&!(HJ.T&&HJ.T.active&&HJ.T.mode!=='guided');lF.position.copy(W(pf.clone().add(V(-6,16,8))));lM.position.copy(W(pm.clone().add(V(6,-16,8))));lF.visible=lblOn&&sf>.5;lM.visible=lblOn&&sm>.5;lS.visible=lblOn&&c.s1>.5;
      sh.scale.setScalar(Math.max(.001,c.sph));sh.visible=c.sph>.02;sh.material.opacity=c.sph;
      /* aster di dekat pronukleus paternal; mengecil saat gelendong pertama terbentuk */
      const ac=pm.clone().add(V(-6,8,0));astP.position.copy(ac);const al=c.ast*(1-c.s1)*30;aster.material.opacity=Math.min(.8,al/20);
      for(let i=0;i<NA;i++){const d=adir[i];ap[i*6]=ac.x;ap[i*6+1]=ac.y;ap[i*6+2]=ac.z;ap[i*6+3]=ac.x+d.x*al*(.6+(i%5)/10);ap[i*6+4]=ac.y+d.y*al*(.6+(i%5)/10);ap[i*6+5]=ac.z+d.z*al}ag.attributes.position.needsUpdate=true;
      sp1.scale.setScalar(Math.max(.001,c.s1));sp1.visible=c.s1>.01;sp1.rotation.z=.3}}}});

/* ======================================================================
   SCENE 06 — KNOWLEDGE CHECKPOINT (laboratorium GENESIS: hologram, spesimen oosit, spesimen spermatozoa)
   ====================================================================== */
HJ.registerScene('g01-check',{journey:'G01',title:'Knowledge checkpoint',build(ctx){
  const K=HJ.K,g=ctx.group;HJ.gnLab(ctx);
  const rp=HJ._rp=HJ.gnRepro(ctx,V(0,1.15,-2.5),{scale:4.6,auto:false,labelSize:.045});
  /* spesimen oosit (penampang) */
  const oc=oocyte({cut:true,coronaN:300,cgSize:.008});oc.scale.setScalar(.0058);oc.position.set(-1.35,1.45,-1.85);oc.lookAt(0,1.45,0);g.add(oc);const P=oc.userData.P;
  P.zona.forEach(m=>pk(ctx,m,'c:zona'));pk(ctx,P.capZ,'c:zona');pk(ctx,P.capOp,'c:ooplasma');pk(ctx,P.ooplasma,'c:ooplasma');pk(ctx,P.pb1,'c:pb1').userData.prio=1;pk(ctx,P.corona,'c:corona');pk(ctx,P.spindleMesh,'c:spindle');
  const ol=textPlane(['Spesimen oosit sekunder','penampang · ±120 µm'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});ol.position.set(-1.35,2.08,-1.85);ol.lookAt(0,1.6,0);g.add(ol);
  /* spesimen spermatozoa */
  const sp=spermModel(ctx,'c:');sp.scale.setScalar(.024);sp.position.set(1.0,1.35,-1.7);sp.rotation.y=Math.PI-.55;g.add(sp);
  const sl=textPlane(['Spesimen spermatozoa','±55–60 µm'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});sl.position.set(1.45,1.85,-1.8);sl.lookAt(0,1.6,0);g.add(sl);
  const Lb=(t,p)=>ctx.label(t,p,g,.04);const Wo=v=>oc.localToWorld(v.clone());oc.updateMatrixWorld(true);
  Lb('Zona pellucida',Wo(V(-60,50,10)));Lb('Korona radiata',Wo(V(70,60,10)));Lb('Badan polar I',Wo(P.pb1.position.clone().add(V(0,14,8))));
  sp.updateMatrixWorld(true);Lb('Akrosom',sp.localToWorld(V(3.8,3,0)));Lb('Bagian tengah',sp.localToWorld(V(-2.3,-3,0)));Lb('Flagelum',sp.localToWorld(V(-25,3,0)));
  const ui=HJ.gnSceneUI(ctx,{id:'g01-check',n:'06',title:'Knowledge checkpoint',tasks:TASKS()['g01-check'],
    intro:['Misi akhir G01: identifikasi lokasi fertilisasi, struktur oosit, struktur spermatozoa, fungsi zona pellucida, urutan fertilisasi, dan pencegahan polispermia.','·Di mode Practice dan Assessment, label disembunyikan selama misi identifikasi. Assessment tidak memberi umpan balik sampai laporan.'],
    extra:()=>[{t:'Kendali hologram',fn:()=>{HJ.open({kind:'info',tag:'Interactive Reproductive System',title:'Kendali hologram',body:['Putar, perbesar, penampang, transparansi, dan label.'],opts:rp.rows()})}}],
    next:{id:'g01-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G01 The Beginning']}});
  ctx.scaleTargets=[[oc,.0058],[sp,.024]];ctx.opMats=[P.zonaMat];
  ctx.highlight=HJ.gnHighlighter(ctx);
  return{ambient:'hub',spawn:{x:0,z:0,yaw:0},place:'G01 · Scene 06 · Knowledge checkpoint',status:()=>ui.st.done?'✓ Checkpoint selesai · lihat laporan':'Selesaikan misi akhir',view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){rp.tick(dt);sp.userData.u.uT.value+=sdt}}}});
})();
