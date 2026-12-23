/* AVATAR GENESIS · G05 The Lifeline — Scene 02 plasenta, 03 vili & ruang intervili, 04 simulator pertukaran, 05 penampang tali pusat, 06 checkpoint.
   Merah/biru = konvensi kadar oksigen. Model prosedural skematis. */
(function(){
const {V,lin,canvasTex,textPlane,glowTexture}=HJBio;const {sblob}=GNBio;
const E=HJ.gnEase,cl=x=>Math.max(0,Math.min(1,x)),M=HJ.gnMat,CM=1/30,RED=0xc0303a,BLUE=0x3f5fb8;
/* plasenta aterm (cm): permukaan fetal di +y */
/* tabung meruncing (r0 -> r1) */
function taperTube(pts,r0,r1,rad){const c=new THREE.CatmullRomCurve3(pts,false,'catmullrom',.4),n=Math.max(12,pts.length*5),g=new THREE.TubeGeometry(c,n,1,rad||7,false),P=g.attributes.position;
  for(let i=0;i<=n;i++){const ce=c.getPointAt(i/n),r=r0+(r1-r0)*Math.pow(i/n,.8);for(let j=0;j<=(rad||7);j++){const k=i*((rad||7)+1)+j;P.setXYZ(k,ce.x+(P.getX(k)-ce.x)*r,ce.y+(P.getY(k)-ce.y)*r,ce.z+(P.getZ(k)-ce.z)*r)}}g.computeVertexNormals();return g}
function mergeGeo(list){const pos=[],nrm=[],idx=[];let o=0;for(const g of list){const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i++){pos.push(P.getX(i),P.getY(i),P.getZ(i));nrm.push(N.getX(i),N.getY(i),N.getZ(i))}const I=g.index.array;for(let i=0;i<I.length;i++)idx.push(I[i]+o);o+=P.count;g.dispose()}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));m.setIndex(idx);m.computeBoundingSphere();return m}
/* plasenta aterm (cm): permukaan fetal di +y. Cakram lonjong tak beraturan; sisi maternal dibagi alur menjadi kotiledon (pola Voronoi). */
function placenta(A,pre,o={}){const g=new THREE.Group(),R=11;
  let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const seeds=[[0,0]];for(let i=0;i<6;i++){const a=i/6*6.28+rnd()*.5;seeds.push([Math.cos(a)*(4+rnd()*1.2),Math.sin(a)*(4+rnd()*1.2)])}for(let i=0;i<11;i++){const a=i/11*6.28+.3+rnd()*.3;seeds.push([Math.cos(a)*(7.6+rnd()*1.3),Math.sin(a)*(7.6+rnd()*1.3)*.93])}
  const rimR=a=>R*(1+.06*Math.sin(2*a+.4)+.035*Math.sin(3*a+1.3)+.02*Math.sin(5*a+2));
  const vor=(x,z)=>{let d1=1e9,d2=1e9,id=0;seeds.forEach(([sx,sz],i)=>{const d=Math.hypot(x-sx,z-sz);if(d<d1){d2=d1;d1=d;id=i}else if(d<d2)d2=d});return[d1,d2-d1,id]};
  const NR=30,NA=120;
  const surf=(top)=>{const pos=[],col=[],idx=[];pos.push(0,top?1.35:-1.45,0);col.push(...(top?[.72,.76,.86]:[.42,.09,.13]));
    for(let i=1;i<=NR;i++){const t=i/NR;for(let j=0;j<NA;j++){const a=j/NA*Math.PI*2,rr=rimR(a)*t,x=Math.cos(a)*rr,z=Math.sin(a)*rr*.92;const prof=Math.sqrt(Math.max(0,1-t*t));let y,c;
      if(top){y=1.35*Math.pow(prof,.8)+.04*Math.sin(x*1.3)*Math.sin(z*1.1)*prof;const v=.04*Math.sin(x*2.3+z*1.7);c=[.64+v,.68+v,.80+v]}
      else{const [d1,e,id]=vor(x,z);const gr=Math.exp(-e*e/.22)*prof;const bul=.22*Math.max(0,1-d1/4.2)*prof;y=-(1.45*Math.pow(prof,.7)+bul-.55*gr);const m=.06*Math.sin(x*3.1+id)*Math.sin(z*2.7-id);c=[.50+m-.2*gr,.12+m*.5-.04*gr,.17+m*.4+.03*gr]}
      pos.push(x,y,z);col.push(...c)}}
    for(let j=0;j<NA;j++){const a=1+j,b=1+(j+1)%NA;top?idx.push(0,b,a):idx.push(0,a,b)}
    for(let i=1;i<NR;i++)for(let j=0;j<NA;j++){const a=1+(i-1)*NA+j,b=1+(i-1)*NA+(j+1)%NA,c=a+NA,d=b+NA;top?idx.push(a,b,d,a,d,c):idx.push(a,d,b,a,c,d)}
    const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gm.setAttribute('color',new THREE.Float32BufferAttribute(col.map(v=>Math.pow(Math.max(0,v),2.2)),3));gm.setIndex(idx);gm.computeVertexNormals();return gm};
  const topY=(x,z)=>{const a=Math.atan2(z/.92,x),t=Math.min(1,Math.hypot(x,z/.92)/rimR(a));const prof=Math.sqrt(Math.max(0,1-t*t));return 1.35*Math.pow(prof,.8)+.04*Math.sin(x*1.3)*Math.sin(z*1.1)*prof};
  const fM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.22,metalness:.05});const top=new THREE.Mesh(surf(true),fM);g.add(top);
  const mM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.8});const bot=new THREE.Mesh(surf(false),mM);g.add(bot);
  /* proksi pick kotiledon (tak terlihat) di tiap sel Voronoi */
  const ghost=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});const cots=seeds.map(([x,z])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,6),ghost);m.scale.set(2,.7,2);m.position.set(x,-1.1,z);g.add(m);return m});
  /* pembuluh korion bercabang & meruncing; arteri menyilang di atas vena */
  const ins=V(2.2,topY(2.2,1.4),1.4);const geo={a:[],v:[]};
  const branch=(p0,ang,L,r,art,depth)=>{const pts=[p0.clone()];let x=p0.x,z=p0.z,aa=ang;const n=5;for(let k=1;k<=n;k++){aa+=(rnd()-.5)*.35;x+=Math.cos(aa)*L/n;z+=Math.sin(aa)*L/n;const h=topY(x,z);if(h<.15)break;pts.push(V(x,h+(art?.16:.1),z))}
    if(pts.length<3)return;geo[art?"a":"v"].push(taperTube(pts,r,r*.45,5));
    if(depth<2)for(let b=0;b<2;b++){const q=pts[Math.min(pts.length-1,2+b)];branch(q,aa+(b?.6:-.6)+(rnd()-.5)*.3,L*.55,r*.55,art,depth+1)}};
  for(let i=0;i<8;i++){const a=i/8*6.28+.2;branch(ins,a,7+rnd()*2.5,i%2===0?.26:.32,i%2===0,0)}
  const vA=new THREE.Mesh(mergeGeo(geo.a),M(BLUE,{roughness:.3})),vV=new THREE.Mesh(mergeGeo(geo.v),M(RED,{roughness:.3}));g.add(vA,vV);const vs=[vA,vV];
  /* tali pusat: tiga pembuluh berpilin dalam selubung */
  const cord=new THREE.Group();g.add(cord);const H=o.cordLen||14;const sh=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,H,20,1,true),new THREE.MeshStandardMaterial({color:lin(0xdde6f0),transparent:true,opacity:.45,roughness:.3,depthWrite:false,side:THREE.DoubleSide}));sh.position.set(ins.x,ins.y+H/2,ins.z);cord.add(sh);
  const cv=[];[[BLUE,.3,0],[BLUE,.3,2.1],[RED,.42,4.2]].forEach(([c,r,ph])=>{const p=[];for(let k=0;k<=40;k++){const y=k/40*H,a=ph+k/40*H*.7;p.push(V(ins.x+Math.cos(a)*.45,ins.y+y,ins.z+Math.sin(a)*.45))}const m=HJ.gnVessel(p,r,0,{mat:M(c,{roughness:.35}),seg:120,rad:8});cord.add(m);cv.push(m)});
  /* bila GLB plasenta HRA (CC BY 4.0) termuat: permukaan & pembuluh korion diganti model rekonstruksi; tali pusat skematis dipindah ke titik insersinya */
  if(window.GNAssets){let done=false;const parts=[top,bot,vA,vV];setTimeout(()=>{if(!done)parts.forEach(m=>m.visible=false)},0);const fb=setTimeout(()=>{if(!done)parts.forEach(m=>m.visible=true)},4000);
    GNAssets.placenta().then(G=>{done=true;clearTimeout(fb);top.geometry=G.top;bot.geometry=G.bot;vA.geometry=G.ves;vA.material=M(0x6a2a4a,{roughness:.3});vV.visible=false;[top,bot,vA].forEach(m=>m.visible=true);
      cots.forEach(m=>m.position.y=-1.4);if(G.ins)cord.position.set(G.ins.x-ins.x,G.ins.y-ins.y,G.ins.z-ins.z);g.userData.real=true})
    .catch(e=>{done=true;parts.forEach(m=>m.visible=true);console.warn('plasenta GLB tidak termuat',e)})}
  if(A){A.pk(top,pre+'permukaan_fetal');A.pk(bot,pre+'permukaan_maternal');cots.forEach(m=>A.pk(m,pre+'kotiledon',1));vs.forEach(m=>A.pk(m,pre+'pembuluh_korion',2));[sh,...cv].forEach(m=>A.pk(m,pre+'tali_pusat',2))}
  g.userData={cord,ins};return g}
GNBio.placenta=placenta;

/* ======================= SCENE 02 — PLASENTA ======================= */
HJ.gnScene({id:'g05-placenta',journey:'G05',n:'02',title:'Plasenta',place:'G05 · Scene 02 · Plasenta aterm (1 m ≈ 30 cm)',ambient:'hub',
  stage:{top:'#2a1220',bot:'#080306'},steps:'pl',
  intro:['Spesimen plasenta aterm yang telah lahir, diperbesar ±3,3×.','Model 3D plasenta: Human Reference Atlas (HuBMAP), CC BY 4.0, disederhanakan.'],
  next:{id:'g05-villi',label:'Scene 03 · Vili & ruang intervili',text:['Scene 03 · Vili & ruang intervili','memperbesar satu kotiledon']},
  build(ctx,A){const C=V(0,1.2,-1.55);const p=placenta(A,'p:');const root=new THREE.Group();root.position.copy(C);root.scale.setScalar(CM*1.15);root.add(p);A.add(root);
    A.D('Permukaan fetal (amnion)',C.clone().add(V(-.5,.2,.1)),()=>T.f<.5,.045);A.D('Pembuluh korion',C.clone().add(V(.45,.25,.1)),()=>T.f<.5,.045);A.D('Tali pusat',C.clone().add(V(.25,.45,0)),()=>T.f<.5,.045);
    A.D('Permukaan maternal',C.clone().add(V(-.5,.18,.1)),()=>T.f>.5,.045);A.D('Kotiledon',C.clone().add(V(.42,.2,.12)),()=>T.f>.5,.045);
    const brd=HJ.gnBoard(ctx,560,240,.64,(x,w,h)=>{x.fillStyle='rgba(12,8,20,.9)';x.fillRect(0,0,w,h);HJ.gnFont(x,28,700);x.fillStyle='#fff';x.fillText('Plasenta aterm (perkiraan)',18,40);HJ.gnFont(x,21,500);x.fillStyle='#eee';
      ['Diameter ±15–25 cm','Tebal ±2–3 cm','Berat ±500 g (±⅙ berat bayi)','±15–20 kotiledon','Tali pusat ±50–60 cm'].forEach((t,i)=>x.fillText('• '+t,18,82+i*30));HJ.gnFont(x,15,500);x.fillStyle='#aaa';x.fillText('Bervariasi antarindividu · Moore ed.11; Williams ed.26',18,h-12)},V(-1.3,1.85,-1.2));
    const T={f:0};let ov=null;
    return{targets:i=>({f:i>=2?1:0}),rate:.5,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.75,yaw:0}],
      onStep:()=>{ov=null},extra:()=>[{t:'⟲ Balik plasenta (fetal ↔ maternal)',fn:()=>{ov=T.f>.5?0:1}}],
      update(c,dt,sdt,t){const tg=ov!==null?ov:c.f;T.f+=Math.sign(tg-T.f)*Math.min(Math.abs(tg-T.f),dt*.8);root.rotation.x=.85-Math.PI*E(T.f);root.rotation.y=HJ.settings.reduceMotion?0:Math.sin(t*.2)*.25;p.userData.cord.visible=T.f<.5}}}});

/* ======================= SCENE 03 — VILI & RUANG INTERVILI ======================= */
HJ.gnScene({id:'g05-villi',journey:'G05',n:'03',title:'Vili & ruang intervili',place:'G05 · Scene 03 · Potongan satu kotiledon (skematis, diperbesar)',
  stage:{top:'#2a0e18',bot:'#080306'},steps:'villi',
  intro:['Potongan skematis satu kotiledon: lempeng korion (sisi janin) di atas, lempeng basal (sisi ibu) di bawah.'],
  next:{id:'g05-exchange',label:'Scene 04 · Simulator pertukaran',text:['Scene 04 · Simulator pertukaran','membran plasenta diperbesar']},
  build(ctx,A){const g=A.g,X0=0,Z=-2.0,YT=1.95,YB=.72,W=2.4,D=.7;
    const cp=new THREE.Mesh(new THREE.BoxGeometry(W,.1,D),M(0xb7bfd8,{roughness:.35}));cp.position.set(0,YT+.05,Z);A.add(cp);A.pk(cp,'v:permukaan_fetal');
    const bp=new THREE.Mesh(new THREE.BoxGeometry(W,.1,D),M(0xa04050,{roughness:.8}));bp.position.set(0,YB-.05,Z);A.add(bp);A.pk(bp,'v:permukaan_maternal');
    const ivM=new THREE.MeshStandardMaterial({color:lin(0xd04050),transparent:true,opacity:.1,depthWrite:false});const iv=new THREE.Mesh(new THREE.BoxGeometry(W,YT-YB,D),ivM);iv.position.set(0,(YT+YB)/2,Z);A.add(iv);A.pk(iv,'v:intervili');
    const vM=M(0xe8b4aa,{roughness:.6});const vill=[];const fetal=[];
    function branch(p,dir,len,r,depth){const e=p.clone().addScaledVector(dir,len);if(e.y<YB+.02)e.y=YB+.02;const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,p.distanceTo(e),8),vM);m.position.copy(p).add(e).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(0,1,0),e.clone().sub(p).normalize());A.add(m);vill.push(m);
      if(depth>=3){const k=new THREE.Mesh(new THREE.SphereGeometry(r*1.5,8,6),vM);k.position.copy(e);A.add(k);vill.push(k);return}
      fetal.push([p.clone(),e.clone()]);for(const s of[-1,1]){const nd=dir.clone().applyAxisAngle(V(0,0,1),s*(.45+Math.random()*.25)).applyAxisAngle(V(0,1,0),(Math.random()-.5)*1.2).normalize();branch(e,nd,len*.72,r*.68,depth+1)}}
    [-.75,0,.75].forEach((x,i)=>branch(V(x,YT,Z),V(0,-1,0),.38,.05,0));
    const anchor=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,YT-YB,8),vM);anchor.position.set(.38,(YT+YB)/2,Z-.15);A.add(anchor);vill.push(anchor);vill.forEach(m=>A.pk(m,'v:vili',1));
    const sa=[-.4,.4,1.05].map(x=>{const pts=[];for(let k=0;k<=24;k++){const a=k*.8;pts.push(V(x+Math.cos(a)*.04,YB-.45+k*.019,Z+.1+Math.sin(a)*.04))}const m=HJ.gnVessel(pts,.025,0,{mat:M(RED),seg:80,rad:6});A.add(m);A.pk(m,'v:arteri_spiral_p',1);return x});
    /* aliran darah ibu (semburan → menyebar → kembali ke vena di lempeng basal) & darah janin (di dalam vili) */
    const mat=[];sa.forEach((x,i)=>{for(let k=0;k<3;k++){const sd=k-1;const cv=new THREE.CatmullRomCurve3([V(x,YB-.05,Z+.1),V(x,YB+.5,Z+.1),V(x+sd*.35,YT-.15,Z+.1+(k-1)*.08),V(x+sd*.6,YB+.25,Z+.15),V(x+sd*.55,YB-.05,Z+.15)]);mat.push(HJ.gnFlow(ctx,cv,10,'#ff6b6b',.05,{rate:.08}))}});
    const fet=[];fetal.slice(0,12).forEach(([a,b],i)=>{const off=V(0,0,.07);fet.push(HJ.gnFlow(ctx,new THREE.LineCurve3(a.clone().add(off),b.clone().add(off)),4,'#7f9cff',.035,{rate:.25}));fet.push(HJ.gnFlow(ctx,new THREE.LineCurve3(b.clone().add(off).add(V(.02,0,0)),a.clone().add(off).add(V(.02,0,0))),4,'#ff8a8a',.035,{rate:.25}))});
    const ins=HJ.gnBoard(ctx,620,330,.75,(x,w,h)=>{x.fillStyle='rgba(12,8,20,.94)';x.fillRect(0,0,w,h);HJ.gnFont(x,26,700);x.fillStyle='#fff';x.fillText('Membran plasenta (diperbesar, skematis)',16,36);
      const L=[['Darah ibu (ruang intervili)','#c0303a',70],['Sinsitiotrofoblas','#8e4f86',40],['Sitotrofoblas (menipis >20 mg)','#b58fc8',22],['Jaringan ikat vili','#e8c8b8',30],['Endotel kapiler janin','#d8a0a0',18],['Darah janin (kapiler)','#3f5fb8',60]];
      let X=16;L.forEach(([n,c,wd])=>{x.fillStyle=c;x.fillRect(X,60,wd*2.2,150);X+=wd*2.2});HJ.gnFont(x,16,500);x.fillStyle='#eee';L.forEach(([n],i)=>x.fillText('• '+n,16+(i%2)*300,240+Math.floor(i/2)*26));
      HJ.gnFont(x,14,500);x.fillStyle='#aaa';x.fillText('Ketebalan lapisan tidak berskala · Moore ed.11; Burton & Fowden 2015',16,h-10)},V(-1.35,1.95,-1.3));
    A.L('Lempeng korion (sisi janin)',V(-.9,YT+.2,Z+.4),.045);A.L('Lempeng basal (sisi ibu)',V(-.9,YB-.2,Z+.4),.045);A.L('Vili korionik',V(-.55,1.5,Z+.4),.045);A.D('Arteri spiralis',V(.4,YB-.3,Z+.4),()=>T.m>.5,.045);A.D('Ruang intervili',V(.95,1.35,Z+.4),()=>T.m>.5,.045);
    const T={};
    return{targets:i=>({m:i>=1?1:0,ret:i>=2?1:0,fe:i>=3?1:0,bar:i>=4?1:0}),vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.95,yaw:0}],op:[ivM],
      update(c,dt,sdt){T.m=c.m;mat.forEach(f=>{f.visible=c.m>.5;if(f.visible)f.userData.tick(sdt,c.ret>.5?1:.6)});fet.forEach(f=>{f.visible=c.fe>.5;if(f.visible)f.userData.tick(sdt)});ins.visible=c.bar>.5;ivM.opacity=.06+.1*c.m}}}});

/* ======================= SCENE 04 — SIMULATOR PERTUKARAN ======================= */
HJ.gnScene({id:'g05-exchange',journey:'G05',n:'04',title:'Simulator pertukaran',place:'G05 · Scene 04 · Membran plasenta (skema mekanisme, tidak berskala)',
  stage:{top:'#1c1028',bot:'#06040a'},steps:'ex',
  intro:['Kiri: darah ibu di ruang intervili. Tengah: membran plasenta. Kanan: darah janin di kapiler vili. Laju gerak bukan laju sebenarnya.'],
  next:{id:'g05-cord',label:'Scene 05 · Penampang tali pusat',text:['Scene 05 · Penampang tali pusat','dua arteri, satu vena']},
  build(ctx,A){const Z=-1.9,Y=1.35,H=1.2;
    const wall=new THREE.Mesh(new THREE.BoxGeometry(.14,H,.8),M(0x8e4f86,{roughness:.6}));wall.position.set(0,Y,Z);A.add(wall);A.pk(wall,'e:sawar');
    const lM=new THREE.MeshStandardMaterial({color:lin(0xc0303a),transparent:true,opacity:.12,depthWrite:false}),rM=new THREE.MeshStandardMaterial({color:lin(0x3f5fb8),transparent:true,opacity:.12,depthWrite:false});
    const lb=new THREE.Mesh(new THREE.BoxGeometry(1.1,H,.8),lM);lb.position.set(-.62,Y,Z);A.add(lb);A.pk(lb,'e:intervili');const rb=new THREE.Mesh(new THREE.BoxGeometry(1.1,H,.8),rM);rb.position.set(.62,Y,Z);A.add(rb);A.pk(rb,'e:vili');
    const chY=[Y+.3,Y-.1],chs=chY.map(y=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.18,12),M(0xf1c232,{emissive:lin(0x302000)}));m.rotation.z=Math.PI/2;m.position.set(0,y,Z+.2);A.add(m);return m});
    const pump=new THREE.Mesh(new THREE.BoxGeometry(.18,.1,.1),M(0x5fbf6a,{emissive:lin(0x0a2a0a)}));pump.position.set(0,Y-.35,Z+.2);A.add(pump);
    const sp=(r,c)=>new THREE.Mesh(new THREE.SphereGeometry(r,10,8),M(c,{roughness:.4}));
    const mk=(type,n,make,ctrl,speed)=>{const arr=[];for(let i=0;i<n;i++){const m=make(i);A.add(m);const pts=ctrl(i);arr.push({m,cv:new THREE.CatmullRomCurve3(pts),t:i/n,type,speed})}return arr};
    const rnd=(a,b)=>a+Math.random()*(b-a);const P=(x,y)=>V(x,y,Z+.2+rnd(-.15,.15));
    const G={o2:mk('o2',10,()=>sp(.03,0xff5050),()=>{const y=Y+rnd(-.5,.5);return[P(-1.1,y),P(-.3,y+rnd(-.1,.1)),P(.3,y),P(1.1,y+rnd(-.1,.1))]},.25),
      co2:mk('co2',8,()=>sp(.035,0x9a9aa8),()=>{const y=Y+rnd(-.5,.5);return[P(1.1,y),P(.3,y),P(-.3,y),P(-1.1,y)]},.22),
      glu:mk('glu',8,()=>new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.02,6),M(0xf1c232)),i=>{const y=chY[i%2];return[P(-1.0,Y+rnd(-.5,.5)),V(-.25,y,Z+.2),V(-.08,y,Z+.2),V(.08,y,Z+.2),V(.25,y,Z+.2),P(1.0,Y+rnd(-.5,.5))]},.16),
      aa:mk('aa',8,()=>new THREE.Mesh(new THREE.TetrahedronGeometry(.04),M(0x5fbf6a)),()=>[P(-1.0,Y+rnd(-.5,.2)),V(-.2,Y-.35,Z+.2),V(-.09,Y-.35,Z+.2),V(.09,Y-.35,Z+.2),V(.3,Y-.35,Z+.2),P(1.0,Y+rnd(-.5,.2))],.14),
      igg:mk('igg',5,()=>{const g=new THREE.Group(),m=M(0xb48ce8);const c=(l,a)=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,l,5),m);k.rotation.z=a;k.position.y=a?.02:-.02;g.add(k)};c(.05,0);c(.05,.6);c(.05,-.6);
        const v=new THREE.Mesh(new THREE.SphereGeometry(.06,12,8),new THREE.MeshStandardMaterial({color:lin(0xdcc8ff),transparent:true,opacity:.35,depthWrite:false}));v.name='ves';g.add(v);return g},()=>{const y=Y+rnd(-.4,.4);return[P(-1.0,y),V(-.12,y,Z+.2),V(0,y+.05,Z+.2),V(.12,y,Z+.2),P(1.0,y+rnd(-.1,.1))]},.08),
      blk:mk('blk',5,()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.05,.03,8,16),M(0xb02030));return m},()=>{const y=Y+rnd(-.5,.5);return[P(-1.0,y),P(-.35,y),V(-.13,y,Z+.25),P(-.4,y+.1),P(-1.0,y+.15)]},.15),
      bad:mk('bad',8,i=>{if(i%2){const g=new THREE.Group();g.add(sp(.035,0xe08a2a));for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.ConeGeometry(.01,.03,4),M(0xe08a2a));const d=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();s.position.copy(d).multiplyScalar(.04);s.quaternion.setFromUnitVectors(V(0,1,0),d);g.add(s)}return g}return sp(.025,0xffa040)},()=>{const y=Y+rnd(-.5,.5);return[P(-1.1,y),P(-.2,y),P(.3,y),P(1.1,y)]},.18)};
    const order=[['o2','co2'],['glu'],['aa'],['igg'],['blk'],['bad']];
    const legend=HJ.gnBoard(ctx,560,300,.62,(x,w,h)=>{x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);HJ.gnFont(x,24,700);x.fillStyle='#fff';x.fillText('Legenda (skematis)',16,34);HJ.gnFont(x,18,500);
      [['#ff5050','O₂ (difusi, ke janin)'],['#9a9aa8','CO₂ (difusi, ke ibu)'],['#f1c232','Glukosa (GLUT1, terfasilitasi)'],['#5fbf6a','Asam amino (transpor aktif)'],['#b48ce8','IgG dalam vesikel (FcRn)'],['#b02030','Sel darah ibu (umumnya tertahan)'],['#ffa040','Alkohol/obat · mikroorganisme tertentu']].forEach(([c,t],i)=>{x.fillStyle=c;x.beginPath();x.arc(28,66+i*32,9,0,7);x.fill();x.fillStyle='#eee';x.fillText(t,46,72+i*32)})},V(-1.35,1.9,-1.3));
    A.L('Darah ibu',V(-.65,Y+.72,Z+.3),.05);A.L('Membran plasenta',V(0,Y+.72,Z+.3),.05);A.L('Darah janin',V(.65,Y+.72,Z+.3),.05);
    let st=0;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.85,yaw:0}],op:[lM,rM],onStep:i=>{st=i},missionStep:0,
      update(c,dt,sdt,t){const act=order[st]||[];pump.material.emissiveIntensity=act.includes('aa')?1+Math.sin(t*8):.2;chs.forEach(m=>m.material.emissiveIntensity=act.includes('glu')?1.5:.2);
        for(const [k,arr] of Object.entries(G)){const on=act.includes(k);arr.forEach(p=>{p.m.visible=on;if(!on)return;p.t=(p.t+sdt*p.speed)%1;p.cv.getPointAt(p.t,p.m.position);
          if(p.type==='igg'){const v=p.m.getObjectByName('ves');v.visible=p.t>.25&&p.t<.75}if(p.type==='blk')p.m.rotation.y+=sdt})}}}}});

/* ======================= SCENE 05 — PENAMPANG TALI PUSAT ======================= */
HJ.gnScene({id:'g05-cord',journey:'G05',n:'05',title:'Penampang tali pusat',place:'G05 · Scene 05 · Penampang tali pusat (diameter asli ±1–2 cm; diperbesar ±60×)',
  stage:{top:'#141c2c',bot:'#04060a'},steps:'cord',
  intro:['Penampang melintang tali pusat. Bidang depan adalah bidang potong; tali pusat memanjang menjauhi Anda.'],
  next:{id:'g05-check',label:'Scene 06 · Knowledge checkpoint',text:['Scene 06 · Knowledge checkpoint','G05 The Lifeline']},
  build(ctx,A){const C=V(0,1.45,-1.7),L=1.6;const root=new THREE.Group();root.position.copy(C);A.add(root);
    const jM=new THREE.MeshStandardMaterial({color:lin(0xe6eef2),transparent:true,opacity:.35,roughness:.3,depthWrite:false,side:THREE.DoubleSide});
    const jel=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,L,40,1,true),jM);jel.rotation.x=Math.PI/2;jel.position.z=-L/2;root.add(jel);
    const face=new THREE.Mesh(new THREE.CircleGeometry(.5,48),new THREE.MeshStandardMaterial({color:lin(0xdfe8ee),transparent:true,opacity:.55,roughness:.4,depthWrite:false}));root.add(face);A.pk(face,'c:wharton');
    const am=new THREE.Mesh(new THREE.RingGeometry(.5,.52,64),M(0xbfe0f0,{side:THREE.DoubleSide}));am.position.z=.002;root.add(am);A.pk(am,'c:amnion_tp',1);
    const vessel=(x,y,ro,ri,c,key)=>{const g=new THREE.Group();g.position.set(x,y,0);root.add(g);const w=new THREE.Mesh(new THREE.CylinderGeometry(ro,ro,L,24,1,true),M(c,{side:THREE.DoubleSide,roughness:.5}));w.rotation.x=Math.PI/2;w.position.z=-L/2;g.add(w);
      const rg=new THREE.Mesh(new THREE.RingGeometry(ri,ro,40),M(c,{side:THREE.DoubleSide}));rg.position.z=.004;g.add(rg);const lu=new THREE.Mesh(new THREE.CircleGeometry(ri,32),M(c===RED?0x5a0a12:0x101a40));lu.position.z=.003;g.add(lu);
      [w,rg,lu].forEach(m=>A.pk(m,key,2));return g};
    const a1=vessel(-.2,-.16,.1,.045,BLUE,'c:arteri_umb'),a2=vessel(.2,-.16,.1,.045,BLUE,'c:arteri_umb'),vn=vessel(0,.2,.16,.12,RED,'c:vena_umb');
    const fa=[a1,a2].map(a=>HJ.gnFlow(ctx,new THREE.LineCurve3(a.position.clone().add(V(0,0,.02)),a.position.clone().add(V(0,0,-L))),10,'#7f9cff',.04,{parent:root,rate:.25}));
    const fv=HJ.gnFlow(ctx,new THREE.LineCurve3(vn.position.clone().add(V(0,0,-L)),vn.position.clone().add(V(0,0,.02))),14,'#ff7070',.05,{parent:root,rate:.25});
    A.D('Arteri umbilikalis ×2',C.clone().add(V(-.5,-.32,.1)),()=>T.a>.5,.045);A.D('Vena umbilikalis',C.clone().add(V(.35,.35,.1)),()=>T.v>.5,.045);A.D('Jeli Wharton',C.clone().add(V(.5,-.05,.1)),()=>T.w>.5,.045);A.L('Amnion',C.clone().add(V(-.5,.42,.1)),.04);
    A.D('→ ke plasenta (menjauh)',C.clone().add(V(-.3,-.52,.1)),()=>T.a>.5,.038);A.D('→ ke janin (mendekat)',C.clone().add(V(.25,.52,.1)),()=>T.v>.5,.038);
    const T={};
    return{targets:i=>({a:i>=1?1:0,v:i>=2?1:0,w:i>=3?1:0}),vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.85,yaw:0}],op:[jM],
      update(c,dt,sdt,t){Object.assign(T,c);fa.forEach(f=>{f.visible=c.a>.5;if(f.visible)f.userData.tick(sdt)});fv.visible=c.v>.5;if(fv.visible)fv.userData.tick(sdt);
        jM.opacity=.2+.25*c.w;root.rotation.z=HJ.settings.reduceMotion?0:Math.sin(t*.3)*.1}}}});

/* ======================= SCENE 06 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g05-check',journey:'G05',n:'06',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G05 · Scene 06 · Knowledge checkpoint',
  intro:['Misi akhir G05: jalur oksigen, pembuluh tali pusat, permukaan plasenta, dan fungsi endokrin plasenta.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g05-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G05 The Lifeline']},
  build(ctx,A){const mk=(x,flip,pre)=>{const p=placenta(A,pre,{cordLen:8});const r=new THREE.Group();r.add(p);r.scale.setScalar(CM*.9);r.position.set(x,1.2,-1.9);r.rotation.x=flip?.85-Math.PI:.85;A.add(r);if(flip)p.userData.cord.visible=false;return r};
    mk(-.55,false,'k:');mk(.55,true,'k:');
    [[V(-.55,1.65,-1.9),'Spesimen A'],[V(.55,1.65,-1.9),'Spesimen B']].forEach(([p,t])=>{const l=textPlane([t],{w:400,h:80,ww:.3,fs:32,pad:40});l.position.copy(p);l.lookAt(0,1.6,0);A.add(l)});
    return{}}});
})();
