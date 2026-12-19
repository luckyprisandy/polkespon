/* AVATAR GENESIS · G07 The Birth Journey — Scene 02 panggul, 03 terminologi, 04 gerakan kardinal, 05 serviks & stasion, 06 checkpoint.
   Satuan model: 1 = 1 cm. Sumbu: +y kranial, +z anterior (simfisis), +x kiri ibu. Model prosedural skematis. */
(function(){
const {V,lin,textPlane}=HJBio;const {sblob}=GNBio;
const E=HJ.gnEase,cl=x=>Math.max(0,Math.min(1,x)),M=HJ.gnMat,S=.04;
const boneM=o=>new THREE.MeshStandardMaterial(Object.assign({color:lin(0xe9dcc2),roughness:.7},o||{}));
const tube=(pts,r,mat,closed)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V(...p):p),!!closed);return new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(24,pts.length*12),r,10,!!closed),mat)};
/* sumbu jalan lahir (kurva Carus) */
const CARUS=new THREE.CatmullRomCurve3([V(0,9,-1),V(0,0,-.5),V(0,-5,-1),V(0,-9,1.2),V(0,-11.5,5.5),V(0,-12,11),V(0,-11,17)]);
function pelvis(A,pre,o={}){const g=new THREE.Group(),bm=boneM(o.op?{transparent:true,opacity:o.op,depthWrite:false}:{});const parts={};
  const add=(m,k,prio)=>{g.add(m);(parts[k]=parts[k]||[]).push(m);if(A)A.pk(m,pre+k,prio);return m};
  /* sakrum & koksigis (segmen-segmen) */
  const sc=new THREE.CatmullRomCurve3([V(0,.5,-5.6),V(0,-3.5,-7.8),V(0,-7.5,-7.4),V(0,-10.5,-4.6)]);for(let i=0;i<8;i++){const u=i/8,u2=(i+1)/8,a=sc.getPointAt(u),b=sc.getPointAt(u2);const w=11*(1-u*.82),m=new THREE.Mesh(new THREE.BoxGeometry(w,a.distanceTo(b)*1.02,2.6-u*1.2),bm);m.position.copy(a).add(b).multiplyScalar(.5);m.position.z-=1.2;m.quaternion.setFromUnitVectors(V(0,1,0),a.clone().sub(b).normalize());add(m,'sakrum')}
  for(const s of[-1,1]){
    /* sayap ilium: permukaan lengkung dari tepi pintu atas ke krista */
    const nu=10,nv=6,pos=[],idx=[];for(let i=0;i<=nu;i++){const a=-Math.PI*.95+i/nu*Math.PI*.6;for(let j=0;j<=nv;j++){const v=j/nv;const rx=6.6+v*6.5,rz=5.5+v*1.5;pos.push(s*Math.abs(Math.cos(a))*rx,v*9.5-v*v*1.5,Math.sin(a)*rz*.9-1+v*1.5)}}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(a,b,a+1,b,b+1,a+1)}const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gm.setIndex(idx);gm.computeVertexNormals();
    add(new THREE.Mesh(gm,new THREE.MeshStandardMaterial({color:lin(0xe9dcc2),roughness:.7,side:THREE.DoubleSide,transparent:!!o.op,opacity:o.op||1,depthWrite:!o.op})),'panggul');
    const ac=V(s*8.6,-3,1.6);
    add(tube([[s*1.2,-.4,5.6],[s*4,-.8,4.8],[s*7,-2,2.6],ac],.9,bm),'panggul');/* ramus superior pubis */
    add(tube([[s*1.2,-4.2,5.2],[s*3.5,-6.8,3.6],[s*5.6,-9.2,.6]],.8,bm),'panggul');/* ramus inferior */
    add(tube([ac,[s*7.6,-5.5,0],[s*6.2,-8.5,-.4]],1.3,bm),'panggul');/* korpus iskium */
    const tb=new THREE.Mesh(sblob(1.6,2,.1,3,1,1.3,1,s+4),bm);tb.position.set(s*5.8,-9.4,-.3);add(tb,'pbp',1);
    const sp=new THREE.Mesh(new THREE.ConeGeometry(.6,2.2,10),bm);sp.position.set(s*5.0,-5.6,-2.6);sp.rotation.z=s*Math.PI/2;add(sp,'spina',2);
    const acm=new THREE.Mesh(new THREE.SphereGeometry(2.2,16,10,0,Math.PI*2,0,Math.PI/2),bm);acm.position.copy(ac).add(V(s*.6,0,0));acm.rotation.z=-s*Math.PI/2;add(acm,'panggul')}
  const sym=new THREE.Mesh(new THREE.BoxGeometry(2.2,4.4,1.6),boneM({color:lin(0xd8e4ee)}));sym.position.set(0,-2.3,5.6);add(sym,'simfisis',2);
  /* cincin bidang panggul */
  const ring=(pts,c,k)=>{const m=tube(pts,.28,new THREE.MeshStandardMaterial({color:lin(c),emissive:lin(c),emissiveIntensity:.3,transparent:true,opacity:.9}),true);add(m,k,1);return m};
  const inlet=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;inlet.push(V(Math.sin(a)*6.5,-.2,Math.cos(a)*5.5+(Math.cos(a)<0?.3:0)))}parts.ringIn=ring(inlet,0x7fd6cf,'pap');
  const mid=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;mid.push(V(Math.sin(a)*5,-5.6+Math.cos(a)*-.2,Math.cos(a)*5.8-.6))}parts.ringMid=ring(mid,0xf0c96a,'spina');
  const out=[V(0,-4.6,5.4),V(3.5,-7.2,3.2),V(5.8,-9.4,.2),V(3,-10.2,-2.5),V(0,-10.6,-4.4),V(-3,-10.2,-2.5),V(-5.8,-9.4,.2),V(-3.5,-7.2,3.2)];parts.ringOut=ring(out,0xe3a98c,'pbp');
  const carus=tube(CARUS.getPoints(40),.22,new THREE.MeshBasicMaterial({color:0xc9a8ff,transparent:true,opacity:.75}));g.add(carus);parts.carus=carus;
  const dia=(a,b,c)=>{const m=tube([a,b],.12,new THREE.MeshBasicMaterial({color:c}));g.add(m);return m};
  parts.d={cj:dia(V(0,.4,-5.4),V(0,-1.4,4.8),0xff8a8a),tr:dia(V(-6.4,-.2,-.6),V(6.4,-.2,-.6),0x8aff9a),is:dia(V(-4.2,-5.6,-2.6),V(4.2,-5.6,-2.6),0xffd27a),it:dia(V(-5.2,-9.4,-.3),V(5.2,-9.4,-.3),0x9ad0ff)};
  g.userData={parts};return g}
GNBio.pelvis=pelvis;
/* kepala janin aterm (cm): +z oksiput, +y verteks, wajah ke −z/−y */
function fetalHead(A,pre){const g=new THREE.Group(),skin=new THREE.MeshStandardMaterial({color:lin(0xf0c2aa),roughness:.55});
  const sk=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),skin);sk.scale.set(4.75,4.6,5.75);g.add(sk);
  const face=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),skin);face.scale.set(3.4,3.2,3);face.position.set(0,-2.6,-3.4);g.add(face);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),skin);nose.position.set(0,-2.2,-6.2);g.add(nose);
  const lm=new THREE.MeshBasicMaterial({color:0x6a4a5a});const onSkull=(x,z)=>{const n=1-(x/4.75)**2-(z/5.75)**2;return V(x,4.6*Math.sqrt(Math.max(0,n))+.05,z)};
  const line=(pts)=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),30,.12,5),lm);g.add(m);return m};
  const sag=line([...Array(9)].map((_,i)=>onSkull(0,-1.6+i*.42)));const cor=line([...Array(9)].map((_,i)=>onSkull(-4+i,-2.6)));const lam=line([-3.6,-2,-1,0].map(x=>onSkull(x,2.2-Math.abs(x)*.55)).concat([1,2,3.6].map(x=>onSkull(x,2.2-Math.abs(x)*.55))));
  const ab=new THREE.Shape();ab.moveTo(0,1.4);ab.lineTo(.9,0);ab.lineTo(0,-1.2);ab.lineTo(-.9,0);ab.closePath();const af=new THREE.Mesh(new THREE.ShapeGeometry(ab),new THREE.MeshStandardMaterial({color:lin(0xd08aa0),side:THREE.DoubleSide}));
  const ap=onSkull(0,-2.4);af.position.copy(ap).add(V(0,.08,0));af.rotation.x=-Math.PI/2+.45;g.add(af);
  const tb=new THREE.Shape();tb.moveTo(0,-.6);tb.lineTo(.7,.6);tb.lineTo(-.7,.6);tb.closePath();const pf=new THREE.Mesh(new THREE.ShapeGeometry(tb),new THREE.MeshStandardMaterial({color:lin(0x9a6ad0),side:THREE.DoubleSide}));
  const pp=onSkull(0,2.4);pf.position.copy(pp).add(V(0,.1,0));pf.rotation.x=-Math.PI/2-.45;g.add(pf);
  if(A){A.pk(sk,pre+'kepala_j7');A.pk(face,pre+'kepala_j7');A.pk(af,pre+'ubun_besar',2);A.pk(pf,pre+'ubun_kecil',2);[sag,cor,lam].forEach(m=>A.pk(m,pre+'sutura'))}
  g.userData={skin};return g}
GNBio.fetalHead=fetalHead;

/* ======================= SCENE 02 — PANGGUL WANITA ======================= */
HJ.gnScene({id:'g07-pelvis',journey:'G07',n:'02',title:'Panggul wanita',place:'G07 · Scene 02 · Panggul ginekoid (1 m ≈ 25 cm; skematis)',ambient:'hub',
  stage:{top:'#1a1626',bot:'#06050a'},steps:'pelvis',
  intro:['Panggul tampak depan-atas. Simfisis menghadap Anda; sakrum di belakang. Kiri ibu tampak di kanan Anda.'],
  next:{id:'g07-terms',label:'Scene 03 · Letak & presentasi',text:['Scene 03 · Letak, presentasi, sikap, posisi','terminologi obstetri']},
  build(ctx,A){const C=V(0,1.45,-1.55),p=pelvis(A,'p:');const root=new THREE.Group();root.position.copy(C);root.scale.setScalar(S);root.rotation.x=.45;root.add(p);A.add(root);const P=p.userData.parts;
    const W=v=>{root.updateMatrixWorld(true);return root.localToWorld(v.clone())};
    A.L('Sakrum',W(V(0,-2,-9.5)),.04);A.L('Simfisis pubis',W(V(0,-5,8)),.04);A.D('Pintu atas panggul',W(V(-8,1.5,3)),()=>st===1,.042);A.D('Konjugata obstetrik ≥10 cm',W(V(1.5,1.2,0)),()=>st===1,.038);A.D('Transversa ±13 cm',W(V(7.5,.8,-1)),()=>st===1,.038);
    A.D('Spina iskiadika',W(V(-7.5,-5.6,-2.6)),()=>st===2,.042);A.D('Interspinosum ±10 cm',W(V(0,-4.6,-2.6)),()=>st===2,.038);A.D('Pintu bawah panggul',W(V(-8,-10,1)),()=>st===3,.042);A.D('Intertuberosum ±10–11 cm',W(V(0,-8.4,-.3)),()=>st===3,.038);A.D('Sumbu panggul (kurva Carus)',W(V(2,-12,12)),()=>st===4,.042);
    let st=0;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Samping',x:1.15,z:-1.2,yaw:HJ.gnYaw(1.15,-1.2,0,-1.55)}],onStep:i=>{st=i},missionStep:2,
      extra:()=>[HJ.K.row({t:'Tampak depan',fn:()=>{root.rotation.set(.45,0,0)}},{t:'Tampak atas',fn:()=>{root.rotation.set(1.25,0,0)}},{t:'Tampak bawah',fn:()=>{root.rotation.set(-1.0,0,0)}})],
      update(c,dt,sdt,t){P.ringIn.visible=st===1||st===0;P.ringMid.visible=st===2;P.ringOut.visible=st===3;P.carus.visible=st===4;P.d.cj.visible=P.d.tr.visible=st===1;P.d.is.visible=st===2;P.d.it.visible=st===3;
        [P.ringIn,P.ringMid,P.ringOut].forEach(r=>r.material.emissiveIntensity=.3+.25*Math.sin(t*3))}}}});

/* ======================= SCENE 03 — LETAK, PRESENTASI, SIKAP, POSISI ======================= */
HJ.gnScene({id:'g07-terms',journey:'G07',n:'03',title:'Letak, presentasi, sikap, posisi',place:'G07 · Scene 03 · Terminologi (janin aterm skematis)',ambient:'hub',
  stage:{top:'#221424',bot:'#070409'},steps:'terms',
  intro:['Uterus ditampilkan sebagai garis bening. Garis putus-putus: sumbu ibu; garis ungu: sumbu janin.'],
  next:{id:'g07-mech',label:'Scene 04 · Gerakan kardinal',text:['Scene 04 · Gerakan kardinal','penurunan melalui panggul']},
  build(ctx,A){const C=V(-.15,1.35,-1.9),CMs=1/32;const ut=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),new THREE.MeshStandardMaterial({color:lin(0xe3a0a8),transparent:true,opacity:.14,depthWrite:false}));ut.scale.set(.55,.72,.45);ut.position.copy(C);A.add(ut);
    const axM=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,1.7,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));axM.position.copy(C);A.add(axM);
    const fg=new THREE.Group();fg.position.copy(C);A.add(fg);const f=GNBio.fetus(40);f.scale.setScalar(CMs);fg.add(f);const crl=f.userData.crl;f.position.y=-crl*CMs/2;
    const fax=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1.2,6),new THREE.MeshBasicMaterial({color:0xc9a8ff}));fg.add(fax);
    const head=f.userData.parts.kepala[0],h0=head.rotation.z;f.userData.parts.janin.forEach(m=>A.pk(m,'t:badan_j7'));A.pk(head,'t:kepala_j7');
    /* tampilan posisi: kepala dari bawah di dalam cincin pintu atas panggul */
    const pg=new THREE.Group();pg.position.set(-.1,1.3,-1.5);pg.scale.setScalar(.03);A.add(pg);const ring=new THREE.Mesh(new THREE.TorusGeometry(7,.25,8,48),M(0x7fd6cf,{emissive:lin(0x0a3a34)}));ring.rotation.x=Math.PI/2;ring.scale.set(1,13/11*.85,1);pg.add(ring);
    const hd=fetalHead(A,'t:');pg.add(hd);const POS=[['LOA',Math.PI/4],['ROA',-Math.PI/4],['LOT',Math.PI/2],['ROT',-Math.PI/2],['OA',0],['OP',Math.PI]];let pi=0;
    const lbl=(t,v)=>{const l=textPlane([t],{w:300,h:80,ww:.16,fs:36,pad:30});l.position.copy(pg.position).add(v);pg.parent.add(l);return l};
    const labs=[lbl('depan (simfisis)',V(0,-.22,.2)),lbl('kiri ibu',V(.33,0,0)),lbl('kanan ibu',V(-.33,0,0))];labs.forEach(l=>l.visible=false);const pl=textPlane(['Posisi: LOA'],{w:420,h:90,ww:.3,fs:40,pad:40});pl.position.copy(pg.position).add(V(0,.32,0));A.add(pl);
    pg.rotation.x=1.2;pg.visible=false;pl.visible=false;
    const ST=[{rz:Math.PI,hx:0},{rz:Math.PI/2,hx:0},{rz:0,hx:0},{rz:Math.PI,hx:0},{rz:Math.PI,hx:1}];let st=0,cur={rz:Math.PI,hx:0};
    const setPos=i=>{pi=(i+POS.length)%POS.length;hd.rotation.set(0,0,0);hd.rotateY(POS[pi][1]);pl.userData.redraw([`Posisi: ${POS[pi][0]}`])};setPos(0);
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.2,z:-.8,yaw:0}],onStep:i=>{st=i;pg.visible=pl.visible=i===5;ut.visible=axM.visible=i<5;labs.forEach(l=>l.visible=i===5&&HJ.settings.labels)},missionStep:5,
      extra:()=>st===5?[HJ.K.row({t:'‹ Posisi',fn:()=>{setPos(pi-1);HJ.K.draw()}},{t:POS[pi][0]},{t:'Posisi ›',fn:()=>{setPos(pi+1);HJ.K.draw()}})]:[],
      update(c,dt,sdt){const tg=ST[Math.min(st,4)];cur.rz+=(tg.rz-cur.rz)*Math.min(1,dt*2.5);cur.hx+=(tg.hx-cur.hx)*Math.min(1,dt*2.5);fg.rotation.z=cur.rz;head.rotation.z=h0+cur.hx*1.1;fg.visible=st<5}}}});

/* ======================= SCENE 04 — GERAKAN KARDINAL ======================= */
HJ.gnScene({id:'g07-mech',journey:'G07',n:'04',title:'Gerakan kardinal',place:'G07 · Scene 04 · Mekanisme persalinan presentasi belakang kepala (skematis)',ambient:'hub',
  stage:{top:'#1c1426',bot:'#06040a'},steps:'mech',
  intro:['Panggul dibuat tembus pandang. Gunakan tombol tampak depan/samping/bawah: model yang diputar, Anda tetap diam.'],
  next:{id:'g07-cervix',label:'Scene 05 · Serviks & stasion',text:['Scene 05 · Serviks & stasion','edukatif, tanpa prediksi waktu']},
  build(ctx,A){const C=V(0,1.6,-1.6),root=new THREE.Group();root.position.copy(C);root.scale.setScalar(S*.85);A.add(root);
    const p=pelvis(A,'m:',{op:.35});root.add(p);const P=p.userData.parts;P.ringIn.visible=P.ringMid.visible=P.ringOut.visible=false;Object.values(P.d).forEach(m=>m.visible=false);
    const head=fetalHead(A,'m:');root.add(head);const body=new THREE.Group();root.add(body);const skin=head.userData.skin;
    const tr=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),skin);tr.scale.set(5.6,9.5,4.4);tr.position.y=-9.5;body.add(tr);A.pk(tr,'m:badan_j7');
    for(const s of[-1,1]){const sh=new THREE.Mesh(new THREE.SphereGeometry(2,12,10),skin);sh.position.set(s*5.2,-3.2,0);body.add(sh);A.pk(sh,'m:badan_j7')}
    /* parameter tahap (tumpang tindih): s = posisi pada kurva, rot = arah oksiput, fx = fleksi/ekstensi */
    const KEY=[{s:.08,rot:0,fx:.15,bs:-.25},{s:.3,rot:0,fx:.3,bs:-.05},{s:.42,rot:.1,fx:.6,bs:.08},{s:.55,rot:Math.PI/2,fx:.6,bs:.2},{s:.74,rot:Math.PI/2,fx:-1.5,bs:.36},{s:.78,rot:Math.PI/4*.2,fx:-1.5,bs:.5},{s:.84,rot:0,fx:-1.4,bs:.95}];
    const Q=new THREE.Quaternion(),M4=new THREE.Matrix4(),tmp=V();
    const frame=(s,rot,obj,fx,lead)=>{const u=cl(s),pt=CARUS.getPointAt(Math.min(.999,Math.max(0,u))),T=CARUS.getTangentAt(Math.min(.999,Math.max(.001,u))).normalize();
      const Y=T.clone(),Zr=V(1,0,0).sub(Y.clone().multiplyScalar(Y.x)).normalize(),Zc=Y.clone().cross(Zr);const Z=Zr.clone().multiplyScalar(Math.cos(rot)).add(Zc.multiplyScalar(Math.sin(rot))).normalize();const X=Y.clone().cross(Z);
      M4.makeBasis(X,Y,Z);obj.quaternion.setFromRotationMatrix(M4);if(fx)obj.rotateX(-fx);obj.position.copy(pt);if(lead)obj.position.addScaledVector(Y,-lead)};
    let st=0,k=0;const vw={t:0,c:0};
    return{targets:i=>({k:i}),rate:.35,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Samping',x:1.2,z:-1.3,yaw:HJ.gnYaw(1.2,-1.3,0,-1.6)}],missionStep:6,
      extra:()=>[HJ.K.row({t:'Tampak depan',fn:()=>{vw.t=0}},{t:'Tampak samping',fn:()=>{vw.t=Math.PI/2}},{t:'Tampak bawah',fn:()=>{vw.t=-1}})],
      update(c,dt,sdt){k=c.k;const i=Math.min(5,Math.floor(k)),e=E(cl(k-i)),a=KEY[i],b=KEY[i+1]||KEY[i];const L=(x,y)=>x+(y-x)*e;
        const s=L(a.s,b.s),rot=L(a.rot,b.rot),fx=L(a.fx,b.fx),bs=L(a.bs,b.bs);frame(s,rot,head,fx,0);frame(Math.min(s-.02,bs+.0)-.0,0,body,0,7*(1-cl((bs-.5)/.45)));
        if(vw.t===-1){root.rotation.x+=(-1.2-root.rotation.x)*Math.min(1,dt*2);root.rotation.y+=(0-root.rotation.y)*Math.min(1,dt*2)}else{root.rotation.x+=(0-root.rotation.x)*Math.min(1,dt*2);root.rotation.y+=(vw.t-root.rotation.y)*Math.min(1,dt*2)}}}}});

/* ======================= SCENE 05 — SERVIKS & STASION ======================= */
HJ.gnScene({id:'g07-cervix',journey:'G07',n:'05',title:'Serviks & stasion',place:'G07 · Scene 05 · Serviks penampang (edukatif; tanpa prediksi waktu)',ambient:'hub',
  stage:{top:'#22101c',bot:'#070307'},steps:'cervix',
  intro:['Penampang sagital segmen bawah rahim dan serviks. Stasion kepala ditampilkan sebagai contoh ilustratif; penurunan tidak selalu sejalan dengan pembukaan.'],
  next:{id:'g07-check',label:'Scene 06 · Knowledge checkpoint',text:['Scene 06 · Knowledge checkpoint','G07 The Birth Journey']},
  build(ctx,A){const C=V(-.25,1.05,-1.7),SC=.05;const root=new THREE.Group();root.position.copy(C);root.scale.setScalar(SC);A.add(root);
    const wM=new THREE.MeshStandardMaterial({color:lin(0xc45a64),roughness:.6,side:THREE.DoubleSide});let cx=null;
    const build=(eff,dil)=>{if(cx){root.remove(cx);cx.geometry.dispose()}const ri=Math.max(.25,dil/2),th=1.6*(1-eff)+.45,L=3*(1-eff)+.35;
      const pr=[[ri,0],[ri+th,0],[ri+th+.6,L*.6],[ri+th+1.2+eff*1.5,L],[6+dil*.15,L+3],[7.5,L+8],[7.5,L+14],[6.7,L+14],[6.7,L+8.2],[5.2+dil*.15,L+3.2],[ri+.1+eff*1.2,L+.2],[ri,L*.4]].map(([r,y])=>new THREE.Vector2(r,y));
      cx=new THREE.Mesh(new THREE.LatheGeometry(pr,48,Math.PI/2,Math.PI),wM);root.add(cx);A.pk(cx,'s:serviks_p');return L};
    const head=fetalHead(A,'s:');head.rotation.x=Math.PI;root.add(head);
    const sp=new THREE.Mesh(new THREE.BoxGeometry(18,.08,.08),new THREE.MeshBasicMaterial({color:0xf0c96a}));root.add(sp);A.pk(sp,'s:spina');
    const vag=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3,7,32,1,true,Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({color:lin(0xd88a90),side:THREE.DoubleSide,transparent:true,opacity:.6}));vag.position.y=-3.8;root.add(vag);
    const os=HJ.gnBoard(ctx,512,512,.55,()=>{},V(.85,1.55,-1.45));
    const drawOs=(d,e,st)=>(x,w,h)=>{x.fillStyle='rgba(12,8,20,.94)';x.fillRect(0,0,w,h);HJ.gnFont(x,28,700);x.fillStyle='#fff';x.fillText('Ostium dari bawah (skala 1:1 di papan)',16,38);
      const cmpx=34;x.strokeStyle='rgba(255,255,255,.25)';for(let c=1;c<=10;c++){x.beginPath();x.arc(256,270,c*cmpx/2,0,7);x.stroke()}x.fillStyle='rgba(180,60,80,.5)';x.beginPath();x.arc(256,270,Math.max(3,d*cmpx/2),0,7);x.fill();
      HJ.gnFont(x,24,700);x.fillStyle='#ffd27a';x.fillText(`Pembukaan ±${d} cm · penipisan ±${Math.round(e*100)}%`,16,470);HJ.gnFont(x,20,500);x.fillStyle='#eee';x.fillText(`Contoh stasion: ${st>0?'+':''}${st}`,16,500)};
    const ST=[[0,0,-3],[2,.4,-2],[4,.7,-1],[6,.9,0],[8,1,1],[10,1,2]];let L=build(0,0);let cur={d:0,e:0,s:-3},tgt={d:0,e:0,s:-3},last='';
    A.D('Ostium internum',C.clone().add(V(.55,.35,.05)),()=>cur.e<.5,.04);A.L('Spina iskiadika (stasion 0)',C.clone().add(V(-.75,.42,.05)),.04);A.L('Segmen bawah rahim',C.clone().add(V(.6,.85,.05)),.04);A.L('Vagina',C.clone().add(V(.35,-.2,.05)),.04);A.D('Serviks',C.clone().add(V(-.55,.1,.05)),()=>true,.042);
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.8,yaw:0}],onStep:(i,inst)=>{const [d,e,s]=ST[i];tgt={d,e,s};if(inst)cur=Object.assign({},tgt);os.userData.redraw(drawOs(d,e,s))},missionStep:3,
      update(c,dt,sdt){for(const k in tgt)cur[k]+=(tgt[k]-cur[k])*Math.min(1,sdt*1.2);const key=cur.d.toFixed(2)+cur.e.toFixed(2);if(key!==last){last=key;L=build(cur.e,cur.d)}
        const ys=L+3.5;sp.position.set(0,ys,-2.5);head.position.set(0,ys+4.6-cur.s*1.0,-.5)}}}});

/* ======================= SCENE 06 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g07-check',journey:'G07',n:'06',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G07 · Scene 06 · Knowledge checkpoint',
  intro:['Misi akhir G07: fontanela, pintu atas panggul, posisi, dan diameter kepala.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g07-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G07 The Birth Journey']},
  build(ctx,A){const p=pelvis(A,'k:');const r=new THREE.Group();r.add(p);r.scale.setScalar(S*.8);r.position.set(-.75,1.35,-1.9);r.rotation.x=.9;A.add(r);Object.values(p.userData.parts.d).forEach(m=>m.visible=false);p.userData.parts.carus.visible=false;p.userData.parts.ringMid.visible=p.userData.parts.ringOut.visible=false;
    const h=fetalHead(A,'k:');h.scale.setScalar(.035);h.position.set(.3,1.35,-1.7);h.rotation.set(-.9,.5,0);A.add(h);
    [[V(-.75,1.9,-1.9),'Panggul (atas-depan)'],[V(.3,1.75,-1.7),'Kepala janin aterm']].forEach(([p,t])=>{const l=textPlane([t],{w:520,h:80,ww:.38,fs:32,pad:40});l.position.copy(p);l.lookAt(0,1.6,0);A.add(l)});
    return{}}});
})();
