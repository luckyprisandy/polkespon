/* AVATAR GENESIS · G02 The Implantation — Scene 02 pembelahan, 03 blastokista, 04 implantasi, 05 checkpoint.
   Satuan model: 1 = 1 µm, lalu diskalakan ke dunia. Semua model prosedural & skematis. */
(function(){
const {V,lin,canvasTex,textPlane,glowTexture}=HJBio;const {sblob,earlyStage}=GNBio;
const E=HJ.gnEase,cl=(x)=>Math.max(0,Math.min(1,x));
const cellTex=(base,line)=>canvasTex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle=line;x.lineWidth=2;
  for(let i=0;i<60;i++){const cx=Math.random()*w,cy=Math.random()*h,r=10+Math.random()*12;x.beginPath();for(let k=0;k<6;k++){const a=k/6*Math.PI*2+Math.random()*.3;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath();x.stroke();x.fillStyle='rgba(120,70,60,.35)';x.beginPath();x.arc(cx,cy,3,0,7);x.fill()}});
/* zona pellucida penampang (z ≤ 0), celah opsional di sisi +x */
function zonaCut(Ri,Ro,gap){const g=new THREE.Group(),m=HJ.gnGlass(0xdde9f2,.32),ts=gap||0;
  const mk=r=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,36,22,Math.PI,Math.PI,ts,Math.PI-ts),m);s.rotation.z=-Math.PI/2;return s};
  const cap=new THREE.Mesh(new THREE.RingGeometry(Ri,Ro,64,1,ts,Math.PI*2-2*ts),new THREE.MeshStandardMaterial({color:lin(0xe6eef6),transparent:true,opacity:.55,roughness:.4,side:THREE.DoubleSide}));
  g.add(mk(Ro),mk(Ri),cap);g.userData={mat:m,cap};return g}
/* blastokista penampang: trofoblas (dinding), inner cell mass, blastokel; kutub embrionik di +y */
function blastocyst(R=80,o={}){const g=new THREE.Group(),T=R-7;
  const tt=cellTex('#e8c3a4','rgba(150,90,70,.7)');
  const troM=new THREE.MeshStandardMaterial({map:tt,roughness:.8,side:THREE.DoubleSide,transparent:true,opacity:1});
  const half=(r,mat)=>new THREE.Mesh(new THREE.SphereGeometry(r,40,24,Math.PI,Math.PI),mat);
  const tro=half(R,troM),troIn=half(T,troM);const cap=new THREE.Mesh(new THREE.RingGeometry(T,R,64),new THREE.MeshStandardMaterial({color:lin(0xd8a585),roughness:.8,side:THREE.DoubleSide}));
  g.add(tro,troIn,cap);
  const cav=half(T-1,new THREE.MeshStandardMaterial({color:lin(0xbfd7e6),transparent:true,opacity:.14,depthWrite:false,side:THREE.BackSide}));g.add(cav);
  const icmM=new THREE.MeshStandardMaterial({color:lin(0xb7774a),roughness:.75});const icm=new THREE.Group();
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr=i<8?20:9,m=new THREE.Mesh(sblob(9,1,.12,3,1,1,1,i+2),icmM);m.position.set(Math.cos(a)*rr,T-12-(i<8?Math.abs(Math.sin(a))*4:14),Math.sin(a)*rr*.5-6);icm.add(m)}
  const icmP=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}));icmP.scale.set(30,20,18);icmP.position.set(0,T-20,0);icm.add(icmP);g.add(icm);
  g.userData={tro:[tro,troIn,cap],troM,cav,icm,icmP,icmM,R,T};return g}
GNBio.blastocyst=blastocyst;GNBio.zonaCut=zonaCut;
/* posisi blastomer bertingkat 1→2→4→8→16 (anak berasal dari induk, volume total tetap) */
function cleavageStates(Rin=58){const S=[[{p:V(),r:Rin*.97}]];
  for(let s=1;s<=4;s++){const n=2**s,r=Rin*.97*Math.pow(1/n,1/3)*1.06,prev=S[s-1],cur=[];
    prev.forEach((c,i)=>{const ax=s===1?V(1,0,0):s===2?V(0,1,0):V(Math.sin(i*2.4+s),Math.cos(i*1.7),Math.sin(i*3.1+1)).normalize();cur.push({p:c.p.clone().addScaledVector(ax,r*.9),r},{p:c.p.clone().addScaledVector(ax,-r*.9),r})});
    for(let it=0;it<80;it++){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const d=cur[b].p.clone().sub(cur[a].p),l=d.length()||1e-3,m=2*r*.96;if(l<m){d.multiplyScalar((m-l)/l*.5);cur[a].p.sub(d);cur[b].p.add(d)}}
      cur.forEach(c=>{const l=c.p.length(),mx=Rin-r;if(l>mx)c.p.multiplyScalar(mx/l)})}
    S.push(cur)}return S}

/* ======================= SCENE 02 — PEMBELAHAN & KOMPAKSI (1 m ≈ 200 µm) ======================= */
HJ.gnScene({id:'g02-cleave',journey:'G02',n:'02',title:'Pembelahan & kompaksi',place:'G02 · Scene 02 · Konseptus di tuba uterina (1 m ≈ 200 µm)',
  stage:{top:'#3a1420',bot:'#0c0408',lights:{sky:0xffe8e0,ground:0x2a0e14,hemi:.85,dir:.8}},
  intro:['Spesimen konseptus diperbesar (1 m ≈ 200 µm). Zona pellucida ditampilkan sebagai penampang agar blastomer terlihat.'],steps:'cleave',
  next:{id:'g02-blast',label:'Scene 03 · Blastokista',text:['Scene 03 · Blastokista & hatching','±hari 4–6 setelah fertilisasi']},
  build(ctx,A){const U=.005,C=V(0,1.45,-1.45),root=new THREE.Group();root.position.copy(C);root.scale.setScalar(U);A.add(root);
    const z=zonaCut(62,76);root.add(z);z.children.forEach(m=>A.pk(m,'c:zona'));
    const pbM=HJ.gnMat(0xe8cdb0,{roughness:.7});const pbs=[V(30,58,-6),V(-22,61,-4)].map((p,i)=>{const m=new THREE.Mesh(sblob(6,2,.08,3,1,1,1,i+3),pbM);m.position.copy(p);root.add(m);A.pk(m,'c:pb1',1);return m});
    const S=cleavageStates(),bm=new THREE.MeshStandardMaterial({color:lin(0xe8cfb2),roughness:.7,transparent:true,opacity:.96});const cells=[];
    for(let i=0;i<16;i++){const m=new THREE.Mesh(sblob(1,3,.05,3,1,1,1,i*3+1),bm);root.add(m);A.pk(m,'c:blastomer');cells.push(m)}
    const pnM=new THREE.MeshStandardMaterial({color:lin(0xb9a0d8),transparent:true,opacity:.85});const pns=[-12,12].map(x=>{const p=new THREE.Mesh(new THREE.SphereGeometry(9,16,12),pnM);p.position.set(x,0,40);root.add(p);A.pk(p,'c:pn_f',1);return p});
    /* papan lokasi & waktu */
    const DAY=['Hari ±1 · ampula','Hari ±1–2 · ampula → isthmus','Hari ±2 · isthmus','Hari ±3 · isthmus','Hari ±3–4 · menjelang uterus','Hari ±3–4 · rongga uterus'],POS=[.12,.3,.45,.6,.8,.95];
    const draw=(i)=>(x,w,h)=>{x.fillStyle='rgba(16,8,20,.88)';x.fillRect(0,0,w,h);x.strokeStyle='#e3a37a';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4);
      HJ.gnFont(x,30,700);x.fillStyle='#ffe9da';x.fillText('Perjalanan konseptus (skematis)',24,44);
      x.strokeStyle='#d98c96';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(60,150);x.bezierCurveTo(200,90,360,180,520,140);x.stroke();x.lineWidth=60;x.beginPath();x.moveTo(560,140);x.lineTo(600,140);x.stroke();
      HJ.gnFont(x,20,500);x.fillStyle='#f4d6cf';x.fillText('ampula',70,200);x.fillText('isthmus',330,200);x.fillText('uterus',540,200);
      const t=POS[i],px=60+t*530,py=150-Math.sin(t*Math.PI)*30;x.fillStyle='#fff2b0';x.beginPath();x.arc(px,py,12,0,7);x.fill();
      HJ.gnFont(x,26,700);x.fillStyle='#ffe9da';x.fillText(DAY[i],24,260);HJ.gnFont(x,18,500);x.fillStyle='#c9bfe0';x.fillText('Waktu = perkiraan hari setelah fertilisasi; bervariasi.',24,295)};
    const bd=HJ.gnBoard(ctx,640,320,.8,draw(0),V(-1.3,1.8,-1.2));
    A.L('Zona pellucida',C.clone().add(V(-.3,.33,.05)),.045);A.L('Badan polar',C.clone().add(V(.17,.4,.05)),.04);A.D('Pronukleus',C.clone().add(V(0,.1,.25)),()=>T.k<.4,.04);A.D('Blastomer',C.clone().add(V(.18,-.12,.25)),()=>T.k>.6,.045);
    const T={k:0};
    return{targets:i=>({k:i}),rate:.5,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.2,z:-.7,yaw:HJ.gnYaw(.2,-.7,C.x,C.z)}],scale:[[root,U]],op:[z.userData.mat],
      onStep:(i)=>bd.userData.redraw(draw(i)),
      update(c){T.k=c.k;const k=c.k,s=Math.min(3,Math.floor(k)),e=E(cl(k-s));const cf=E(cl(k-4)),mo=E(cl(k-5));
        for(let i=0;i<16;i++){const m=cells[i];let p,r;
          if(k>=4){const c4=S[4][i];p=c4.p.clone().multiplyScalar(1-.07*cf-.04*mo);r=c4.r*(1+.13*cf+.05*mo)}
          else{const n1=2**(s+1);if(i>=n1){m.visible=false;continue}const ch=S[s+1][i],pa=S[s][i>>1];p=pa.p.clone().lerp(ch.p,e);r=pa.r+(ch.r-pa.r)*e}
          m.visible=true;m.position.copy(p);m.scale.set(r*(1+.0*cf),r,r)}
        pns.forEach(p=>{const sc=Math.max(.001,1-k*2.5);p.scale.setScalar(sc);p.visible=sc>.02});root.rotation.y=Math.sin(k*.6)*.25}}}});

/* ======================= SCENE 03 — BLASTOKISTA & HATCHING (1 m ≈ 220 µm) ======================= */
HJ.gnScene({id:'g02-blast',journey:'G02',n:'03',title:'Blastokista & hatching',place:'G02 · Scene 03 · Rongga uterus (1 m ≈ 220 µm)',
  stage:{top:'#3c1626',bot:'#0c0408',lights:{sky:0xffe8e0,ground:0x2a0e14,hemi:.85,dir:.8}},
  intro:['Penampang blastokista. Kutub embrionik (inner cell mass) di atas.'],steps:'blast',
  next:{id:'g02-implant',label:'Scene 04 · Implantasi',text:['Scene 04 · Implantasi','±hari 6–12 setelah fertilisasi']},
  build(ctx,A){const U=.0045,C=V(-.2,1.45,-1.5),root=new THREE.Group();root.position.copy(C);root.scale.setScalar(U);A.add(root);
    const zI=zonaCut(70,82),zO=zonaCut(70,82,.42);zO.visible=false;root.add(zI,zO);[...zI.children,...zO.children].forEach(m=>A.pk(m,'b:zona'));
    const b=blastocyst(68);root.add(b);const P=b.userData;P.tro.forEach(m=>A.pk(m,'b:trofoblas'));A.pk(P.cav,'b:blastokel');A.pk(P.icmP,'b:icm',1);P.icm.children.forEach(m=>{if(m!==P.icmP)A.pk(m,'b:icm',1)});
    /* sel dalam pra-kavitasi */
    const inner=new THREE.Group();const iM=HJ.gnMat(0xd9a880,{roughness:.75,transparent:true});for(let i=0;i<10;i++){const m=new THREE.Mesh(sblob(14,1,.1,3,1,1,1,i+9),iM);m.position.set((Math.random()-.5)*60,(Math.random()-.5)*50-5,-10-Math.random()*20);inner.add(m)}b.add(inner);
    const drops=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:120},()=>[(Math.random()-.5)*90,(Math.random()-.5)*90,-Math.random()*45]).flat(),3)),new THREE.PointsMaterial({size:.012,map:glowTexture('#cfe8ff'),transparent:true,depthWrite:false,opacity:.0}));b.add(drops);
    A.L('Trofoblas',C.clone().add(V(-.36,-.16,.05)),.045);A.L('Inner cell mass',C.clone().add(V(0,.4,.08)),.045);A.L('Blastokel',C.clone().add(V(0,-.05,.04)),.045);A.D('Zona pellucida',C.clone().add(V(.32,.3,.03)),()=>T.f<.5,.045);A.D('Celah zona (hatching)',C.clone().add(V(.5,.05,.05)),()=>T.h>.3&&T.f<.5,.04);
    const T={h:0,f:0};
    return{targets:i=>({cav:i>=1?1:i===0?.35:0,exp:i>=2?1:0,h:i>=3?1:0,f:i>=4?1:0}),rate:.45,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.75,yaw:HJ.gnYaw(0,-.75,C.x,C.z)}],scale:[[root,U]],op:[zI.userData.mat,zO.userData.mat],
      update(c,dt,sdt,t){T.h=c.h;T.f=c.f;const cav=E(c.cav);inner.children.forEach(m=>m.scale.setScalar(Math.max(.001,1-cav)));inner.visible=cav<.98;
        P.cav.material.opacity=.05+.12*cav;P.icm.scale.setScalar(.6+.4*cav);drops.material.opacity=c.cav>0&&c.cav<1?.8:0;
        const ex=E(c.exp),h=E(c.h),f=E(c.f);const s=1+.14*ex;b.scale.set(s*(1-.12*Math.sin(Math.PI*h)),s*(1+.06*Math.sin(Math.PI*h)),s);
        b.position.x=h*90+f*40;zI.visible=c.h<.05;zO.visible=!zI.visible;[zI,zO].forEach(z=>{z.scale.setScalar(1+.05*ex);z.userData.mat.opacity=(.32-.12*ex)*(1-.7*f)});
        zO.position.x=-f*30}}}});

/* ======================= SCENE 04 — IMPLANTASI (1 m ≈ 250 µm) ======================= */
HJ.gnScene({id:'g02-implant',journey:'G02',n:'04',title:'Implantasi',place:'G02 · Scene 04 · Endometrium fase sekresi, penampang (1 m ≈ 250 µm)',
  stage:{top:'#3a1222',bot:'#0a0306',lights:{sky:0xffe4dc,ground:0x2a0e14,hemi:.9,dir:.8},floor:false},
  intro:['Penampang endometrium. Ketebalan endometrium sebenarnya beberapa milimeter; hanya bagian permukaan yang ditampilkan.'],steps:'implant',
  next:{id:'g02-check',label:'Scene 05 · Knowledge checkpoint',text:['Scene 05 · Knowledge checkpoint','G02 The Implantation']},
  build(ctx,A){const U=.004,Z=-2.0,SY=1.4;const g=A.g;
    /* stroma (desidua) & epitel; muka depan = bidang potong */
    const stT=HJBio.tissueTexture('#d98f8c','#b86c72',512,256,.04);const stM=new THREE.MeshStandardMaterial({map:stT,roughness:.85,transparent:true,opacity:.72,depthWrite:false});
    const slab=new THREE.Mesh(new THREE.BoxGeometry(3.4,1.05,1.4),stM);slab.position.set(0,SY-.525,Z-.7);g.add(slab);A.pk(slab,'i:desidua');
    const ep=new THREE.Mesh(new THREE.BoxGeometry(3.4,.05,1.4),new THREE.MeshStandardMaterial({map:cellTex('#f0b4ac','rgba(140,60,60,.6)'),roughness:.7}));ep.position.set(0,SY+.025,Z-.7);g.add(ep);A.pk(ep,'i:epitel_endo');
    /* kelenjar berkelok & arteri spiralis (menempel bidang potong) */
    const glM=HJ.gnMat(0xf3d2b8,{roughness:.6});[-1.35,-.75,.75,1.3].forEach((x,i)=>{const pts=[];for(let k=0;k<=12;k++){const y=SY+.03-k*.08;pts.push(V(x+Math.sin(k*1.3+i)*.09,y,Z-.03))}const m=HJ.gnVessel(pts,.035,0,{mat:glM});g.add(m);A.pk(m,'i:kelenjar')});
    const arM=HJ.gnMat(0xb3262e,{roughness:.4});[-1.05,1.0,-.3].forEach((x,i)=>{const pts=[];for(let k=0;k<=40;k++){const y=SY-1.0+k*.022,a=k*.7;pts.push(V(x+Math.cos(a)*.07,y,Z-.08+Math.sin(a)*.05))}const m=HJ.gnVessel(pts,.018,0,{mat:arM,seg:160,rad:6});g.add(m);A.pk(m,'i:arteri_spiral',2)});
    /* sel desidua (muncul saat reaksi desidua) */
    const dN=140,dM=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.028,0),HJ.gnMat(0xf2c7a8,{roughness:.8}),dN);const dP=[];for(let i=0;i<dN;i++){const a=Math.random()*Math.PI,r=.3+Math.random()*.55;dP.push(V(Math.cos(a)*r*1.1,SY-.05-Math.sin(a)*r*.75,Z-.05-Math.random()*.35))}g.add(dM);
    /* blastokista: kutub embrionik menghadap endometrium */
    const bl=new THREE.Group();g.add(bl);const b=blastocyst(80);b.rotation.z=Math.PI;b.scale.setScalar(U);bl.add(b);const P=b.userData;P.tro.forEach(m=>A.pk(m,'i:sitotrofo'));P.icm.children.forEach(m=>A.pk(m,'i:icm',1));P.cav.visible=true;
    const syM=new THREE.MeshStandardMaterial({color:lin(0x8e4f86),roughness:.6});const sy=new THREE.Mesh(sblob(1,3,.28,4,1.6,.8,.4,13),syM);g.add(sy);A.pk(sy,'i:sinsitio',2);
    const lk=new THREE.Group();g.add(lk);const lkM=HJ.gnMat(0x6a0e18,{roughness:.3});for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.014+Math.random()*.012,10,8),lkM);m.userData.p=V((i/8-.5)*2.2,-.1-Math.random()*.5,.02);lk.add(m);A.pk(m,'i:lakuna',3)}
    const plug=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,.05,32,1,false,Math.PI/2,Math.PI),HJ.gnMat(0xe6d6a8,{roughness:.9}));plug.position.set(0,SY+.04,Z);g.add(plug);A.pk(plug,'i:sumbat',2);
    const RW=80*U;
    A.L('Epitel endometrium',V(-1.25,SY+.14,Z+.05),.045);A.L('Kelenjar endometrium',V(-.75,SY-.5,Z+.06),.045);A.L('Arteri spiralis',V(1.0,SY-.75,Z+.06),.045);A.L('Stroma / desidua',V(1.4,SY-.25,Z+.05),.045);
    const lSy=A.D('Sinsitiotrofoblas',V(.5,SY-.3,Z+.12),()=>T.inv>.4,.045),lCy=A.D('Sitotrofoblas',V(-.5,SY+.25,Z+.1),()=>T.inv>.4,.045),lIc=A.D('Inner cell mass',V(0,SY+.5,Z+.1),()=>true,.045);
    const day=HJ.gnBoard(ctx,512,140,.6,()=>{},V(-1.35,2.3,-1.3));const DAYS=['Fase sekresi · ±hari 20–24 siklus','±hari 6 setelah fertilisasi','±hari 6–7','±hari 7–8','±hari 9–12','±akhir minggu ke-2'];
    const dd=i=>(x,w,h)=>{x.fillStyle='rgba(16,8,20,.88)';x.fillRect(0,0,w,h);x.strokeStyle='#e3a37a';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4);HJ.gnFont(x,30,700);x.fillStyle='#ffe9da';x.fillText(DAYS[i],22,60);HJ.gnFont(x,20,500);x.fillStyle='#c9bfe0';x.fillText('perkiraan; bervariasi antarindividu',22,104)};
    const T={inv:0},D4=new THREE.Object3D();
    return{targets:i=>({ap:i>=1?1:0,ad:i>=2?1:0,inv:i>=3?1:0,emb:i>=4?1:0,hcg:i>=5?1:0}),rate:.4,
      vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.1,z:-1.0,yaw:HJ.gnYaw(.1,-1.0,0,Z)}],scale:[],op:[stM],
      onStep:i=>day.userData.redraw(dd(i)),
      update(c,dt,sdt,t){T.inv=c.inv;const ap=E(c.ap),ad=E(c.ad),inv=E(c.inv),emb=E(c.emb);
        const y=SY+RW+.5*(1-ap)+.02-.04*ad-RW*.9*inv-RW*1.25*emb;bl.position.set(0,y,Z);b.scale.set(U*(1+.05*ad),U*(1-.06*ad),U);
        const sc=.04+inv*.17+emb*.1;sy.scale.set(sc*1.35,sc*.8,sc*.3);sy.position.set(0,y-RW*.8,Z-.02);sy.visible=inv>.02;
        lk.children.forEach((m,i)=>{m.position.copy(sy.position).add(V(m.userData.p.x*sc*1.2,m.userData.p.y*sc*.9,.02));const s=Math.max(.001,emb);m.scale.setScalar(s);m.visible=emb>.05});
        plug.scale.setScalar(Math.max(.001,emb));plug.visible=emb>.3;
        for(let i=0;i<dN;i++){D4.position.copy(dP[i]);D4.scale.setScalar(Math.max(.001,inv*(.8+(i%5)*.1)));D4.updateMatrix();dM.setMatrixAt(i,D4.matrix)}dM.instanceMatrix.needsUpdate=true;
        syM.emissive.setHex(c.hcg>0?0x2a0a30:0);syM.emissiveIntensity=.6+.4*Math.sin(t*3)*c.hcg;
        lIc.position.set(.32,y-RW*.35,Z+.1);lSy.position.copy(sy.position).add(V(.55,-.05,.12));lCy.position.set(-.45,y+.05,Z+.1)}}}});

/* ======================= SCENE 05 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g02-check',journey:'G02',n:'05',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G02 · Scene 05 · Knowledge checkpoint',
  intro:['Misi akhir G02: urutan perkembangan minggu pertama, struktur blastokista, tahap perkembangan, kehamilan ektopik, dan desidua.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g02-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G02 The Implantation']},
  build(ctx,A){const g=A.g;const rp=HJ._rp=HJ.gnRepro(ctx,V(0,1.15,-2.5),{scale:4.6,auto:false,labelSize:.045});
    /* rak tahap (zigot, 2 sel, 8 sel, morula) */
    const ks=[['zigot','Zigot'],['2sel','2 sel'],['8sel','8 sel'],['morula','Morula']];ks.forEach(([k,n],i)=>{const e=earlyStage(k);e.scale.setScalar(.06);e.position.set(-1.6+i*.19,1.25,-1.5+i*.09);g.add(e);
      e.traverse(m=>{if(m.isMesh)A.pk(m,'k:'+(k==='morula'?'morula':k==='zigot'?'zigot':'blastomer'))});A.L(n,V(-1.6+i*.19,1.37,-1.5+i*.09),.032)});
    const bl=blastocyst(70);bl.scale.setScalar(.0029);bl.position.set(1.4,1.35,-1.75);bl.rotation.y=-.5;g.add(bl);const P=bl.userData;P.tro.forEach(m=>A.pk(m,'k:trofoblas'));A.pk(P.cav,'k:blastokel');P.icm.children.forEach(m=>A.pk(m,'k:icm',1));
    const sl=textPlane(['Spesimen blastokista','penampang · ±0,15–0,2 mm'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});sl.position.set(1.4,1.72,-1.8);sl.lookAt(0,1.6,0);g.add(sl);
    const sk=textPlane(['Tahap awal','tidak berskala satu sama lain'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});sk.position.set(-1.35,1.7,-1.45);sk.lookAt(0,1.6,0);g.add(sk);
    return{scale:[[bl,.0029]],extra:()=>[{t:'Kendali hologram',fn:()=>HJ.open({kind:'info',tag:'Interactive Reproductive System',title:'Kendali hologram',body:['Putar, perbesar, penampang, transparansi, dan label.'],opts:rp.rows()})}],
      update(c,dt){rp.tick(dt)}}}});
})();
