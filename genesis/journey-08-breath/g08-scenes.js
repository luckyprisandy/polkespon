/* AVATAR GENESIS · G08 The First Breath — Scene 02 paru, 03 aliran paru & shunt, 04 termoregulasi, 05 sebelum vs sesudah, 06 checkpoint.
   Semua model prosedural & skematis. Batang grafik = arah perubahan, bukan nilai terukur. */
(function(){
const {V,lin,textPlane,glowTexture}=HJBio;const {sblob}=GNBio;
const M=HJ.gnMat;
const cl=x=>Math.max(0,Math.min(1,x));
const panel=(x,w,h)=>{x.fillStyle='rgba(10,14,20,.92)';x.fillRect(0,0,w,h)};

/* ---------- gugus alveoli (setengah belakang dibuka) ----------
   state s: {fluid 0..1, air 0..1, reab 0..1 (Na⁺/ENaC), intf 0..1 (cairan → interstisial/kapiler/limfe), surf 0..1, breath 0..1} */
function alveoli(A,pre,o={}){const root=new THREE.Group(),R=.14,P=[[-.29,.02,0],[0,-.06,.03],[.29,.02,0],[-.15,-.3,-.04],[.15,-.3,-.04],[0,.2,-.13]].map(p=>V(...p)),BR=V(0,.38,-.16);
  const wallM=new THREE.MeshStandardMaterial({color:lin(0xe8a0a6),roughness:.55,side:THREE.DoubleSide});
  const surfM=new THREE.MeshStandardMaterial({color:lin(0xf5df70),roughness:.4,side:THREE.DoubleSide,transparent:true,opacity:.0,depthWrite:false});
  const fluM=new THREE.MeshStandardMaterial({color:lin(0x7fc8f0),roughness:.2,transparent:true,opacity:.5,depthWrite:false});
  const cl0=new THREE.Group();root.add(cl0);const alv=[],flu=[],sur=[];
  /* dinding 6 alveolus digabung menjadi satu mesh (satu draw call) */
  {const w=new THREE.Mesh(HJ.gnMerge(P.map(p=>new THREE.SphereGeometry(R,20,14,Math.PI,Math.PI).translate(p.x,p.y,p.z))),wallM);cl0.add(w);alv.push(w);if(A)A.pk(w,pre+'alveolus',o.wallPrio??1)}
  P.forEach(p=>{
    const s=new THREE.Mesh(new THREE.SphereGeometry(R*.93,18,12,Math.PI,Math.PI),surfM);s.position.copy(p);cl0.add(s);sur.push(s);
    const f=new THREE.Mesh(new THREE.SphereGeometry(R*.9,16,12),fluM);f.position.copy(p);cl0.add(f);flu.push(f);
    if(A){A.pk(s,pre+'surfaktan',o.surfPrio??0);A.pk(f,pre+'cairan_paru',2)}});
  const brM=new THREE.MeshStandardMaterial({color:lin(0xd89a90),roughness:.5});
  /* bronkiolus + 6 duktus alveolaris digabung menjadi satu mesh (satu draw call) */
  const brG=[HJ.gnVessel([V(0,.85,-.16),V(0,.6,-.16),BR],.055,0,{mat:brM}).geometry];
  const ducts=P.map(p=>{const top=p.clone().add(BR.clone().sub(p).setLength(R*.8)).add(V(0,0,-R*.2));brG.push(HJ.gnVessel([BR,BR.clone().lerp(top,.5).add(V(0,.03,-.04)),top],.028,0,{mat:brM}).geometry);return new THREE.CatmullRomCurve3([V(0,.85,-.16),BR,top,p],false,'catmullrom',.3)});
  const br=new THREE.Mesh(HJ.gnMerge(brG),brM);cl0.add(br);if(A)A.pk(br,pre+'bronkiolus');
  /* kapiler (biru → merah) & limfe di belakang gugus */
  const capB=HJ.gnVessel([[-.62,.35,-.2],[-.35,.12,-.18],[-.12,-.1,-.2],[.05,-.38,-.19],[.1,-.55,-.2]],.022,0x4a6ad0,{});const capR=HJ.gnVessel([[.1,-.55,-.2],[.3,-.3,-.18],[.42,-.02,-.2],[.38,.25,-.19],[.6,.38,-.2]],.022,0xd04040,{});
  const capB2=HJ.gnVessel([[-.6,-.1,-.2],[-.3,-.42,-.19],[0,-.2,-.21],[.2,.12,-.2],[.05,.32,-.2]],.016,0x7050b0,{});
  const lym=HJ.gnVessel([[-.58,.5,-.08],[-.52,.1,-.1],[-.5,-.3,-.1],[-.42,-.62,-.08]],.024,0x7fc88a,{op:.8});[capB,capR,capB2,lym].forEach(m=>root.add(m));
  if(A){[capB,capR,capB2].forEach(m=>A.pk(m,pre+'kapiler_paru'));A.pk(lym,pre+'limfe_paru')}
  /* partikel: udara (putih) lewat saluran, Na⁺ (kuning), cairan ke interstisial (biru muda) */
  const ctxF={group:root};
  const airF=[ducts].map(cs=>{const f=HJ.gnFlowMulti(ctxF,cs,5,'#ffffff',.035,{parent:cl0,rate:.35});f.material.depthTest=false;f.renderOrder=3;return f});
  const naF=[P.map((p,i)=>new THREE.CatmullRomCurve3([p.clone(),p.clone().add(V(Math.cos(i*2.1)*R*.6,Math.sin(i*2.1)*R*.6,-R*.5)),p.clone().add(V(Math.cos(i*2.1)*R*1.1,Math.sin(i*2.1)*R*1.1,-R*.9))]))].map(cs=>{const f=HJ.gnFlowMulti(ctxF,cs,4,'#ffe060',.03,{parent:cl0,rate:.25});f.material.depthTest=false;f.renderOrder=3;return f});
  const toLym=[P.map((p,i)=>{const end=i%2?capB.userData.curve.getPointAt(.15+i*.12):lym.userData.curve.getPointAt(cl(.2+(p.y+.3)*.6));return new THREE.CatmullRomCurve3([p.clone().add(V(0,0,-.05)),p.clone().lerp(end,.5).add(V(0,0,-.06)),end])})].map(cs=>{const f=HJ.gnFlowMulti(ctxF,cs,5,'#9ad8ff',.035,{parent:root,rate:.2});f.material.depthTest=false;f.renderOrder=3;return f});
  const air=(()=>{const n=P.length*10,a=new Float32Array(n*3),base=[];for(let i=0;i<n;i++){const p=P[i%P.length],d=V(Math.random()-.5,Math.random()-.5,-Math.random()*.6).normalize().multiplyScalar(R*.65*Math.cbrt(Math.random()));base.push(p.clone().add(d))}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({size:.028,map:glowTexture('#ffffff'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.frustumCulled=false;cl0.add(m);
    m.userData.tick=t=>{for(let i=0;i<n;i++){a[i*3]=base[i].x+.012*Math.sin(t*2+i);a[i*3+1]=base[i].y+.012*Math.cos(t*1.7+i*1.3);a[i*3+2]=base[i].z}g.attributes.position.needsUpdate=true};return m})();
  let st={fluid:1,air:0,reab:0,intf:0,surf:0,breath:0};
  const api={root,P,R,alv,
    set(s){st=s;flu.forEach(f=>{const k=Math.cbrt(cl(s.fluid));f.scale.setScalar(Math.max(.01,k));f.visible=s.fluid>.04});surfM.opacity=.5*cl(s.surf);sur.forEach(m=>m.visible=s.surf>.05)},
    tick(sdt,t){const b=st.breath>.05?1+.06*st.breath*Math.sin(t*2.2):1;cl0.scale.setScalar(b);
      airF.forEach(f=>{f.visible=st.air>.3;if(f.visible)f.userData.tick(sdt*(st.breath>.05?1:0.3))});air.visible=st.air>.2;air.material.opacity=cl(st.air);if(air.visible)air.userData.tick(t);
      naF.forEach(f=>{f.visible=st.reab>.3;if(f.visible)f.userData.tick(sdt)});toLym.forEach(f=>{f.visible=st.intf>.2;f.material.opacity=.9*cl(st.intf);if(f.visible)f.userData.tick(sdt)})}};
  api.set(st);return api}
GNBio.alveoli=alveoli;

/* ======================= SCENE 02 — PARU: DARI CAIRAN KE UDARA ======================= */
HJ.gnScene({id:'g08-lung',journey:'G08',n:'02',title:'Paru: dari cairan ke udara',place:'G08 · Scene 02 · Alveoli (skema diperbesar ±400×)',ambient:'fluid',
  stage:{top:'#10202a',bot:'#04080a'},steps:'lung',
  intro:['Gugus alveoli diperbesar dan dibuka bagian depannya. Biru muda = cairan paru, titik putih = udara, titik kuning = Na⁺ yang diserap lewat ENaC.'],
  next:{id:'g08-pulm',label:'Scene 03 · Aliran paru & shunt',text:['Scene 03 · Aliran paru & penutupan shunt','PVR turun · foramen ovale · duktus arteriosus']},
  build(ctx,A){const C=V(-.3,1.4,-2.0),S=1.35;const a=alveoli(A,'l:');a.root.position.copy(C);a.root.scale.setScalar(S);A.add(a.root);
    const W=p=>C.clone().add(V(...p).multiplyScalar(S));
    A.L('Bronkiolus',W([.14,.78,0]),.045);A.L('Alveolus',W([.45,.12,.05]),.045);A.L('Kapiler paru',W([.55,.42,-.1]),.04);A.L('Limfe',W([-.66,.55,-.05]),.04);
    A.D('Cairan paru',W([-.3,.2,.12]),()=>st<=2,.045);A.D('Na⁺ diserap (ENaC)',W([.25,-.5,.1]),()=>st===1,.045);A.D('Udara',W([0,.5,.12]),()=>st>=2,.045);A.D('Cairan → interstisial → kapiler & limfe',W([-.15,-.62,.05]),()=>st===2||st===3,.04);A.D('Surfaktan',W([-.45,-.18,.1]),()=>st>=4,.045);
    /* perbandingan surfaktan (muncul di tahap 5) */
    const demo=new THREE.Group();demo.position.set(-1.25,.95,-1.7);A.add(demo);const dm=[];
    [[-.2,1],[.2,0]].forEach(([x,s])=>{const g=new THREE.Group();g.position.x=x;demo.add(g);const w=new THREE.Mesh(new THREE.SphereGeometry(.11,24,16,Math.PI,Math.PI),new THREE.MeshStandardMaterial({color:lin(0xe8a0a6),side:THREE.DoubleSide}));g.add(w);A.pk(w,'l:alveolus');
      if(s){const sm=new THREE.Mesh(new THREE.SphereGeometry(.1,24,16,Math.PI,Math.PI),new THREE.MeshStandardMaterial({color:lin(0xf2d24a),side:THREE.DoubleSide,transparent:true,opacity:.85}));g.add(sm);A.pk(sm,'l:surfaktan')}dm.push([g,s])});
    const t1=textPlane(['dengan','surfaktan'],{w:300,h:120,ww:.2,fs:30,pad:20});t1.position.set(-1.45,.72,-1.7);const t2=textPlane(['tanpa surfaktan','(kolaps saat ekspirasi)'],{w:380,h:120,ww:.26,fs:28,pad:20});t2.position.set(-1.02,.72,-1.7);[t1,t2].forEach(t=>{t.lookAt(0,1.6,0);A.add(t)});
    let st=0;
    return{targets:i=>[{fluid:1,air:0,reab:0,intf:0,surf:.15,breath:0},{fluid:.8,air:0,reab:1,intf:.3,surf:.3,breath:0},{fluid:.35,air:1,reab:.3,intf:1,surf:.5,breath:1},{fluid:.04,air:1,reab:0,intf:.6,surf:.6,breath:1},{fluid:0,air:1,reab:0,intf:0,surf:1,breath:1}][i],rate:.5,
      vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat alveoli',x:-.15,z:-.85,yaw:0}],missionStep:4,
      onStep:i=>{st=i},
      update(c,dt,sdt,t){a.set(c);a.tick(sdt,t);const vis=st>=4;demo.visible=t1.visible=t2.visible=vis;if(vis){const e=.5+.5*Math.sin(t*2.2);dm.forEach(([g,s])=>{g.scale.setScalar(s?1-.08*e:1-.62*e)})}}}}});

/* ======================= SCENE 03 — ALIRAN PARU & PENUTUPAN SHUNT ======================= */
HJ.gnScene({id:'g08-pulm',journey:'G08',n:'03',title:'Aliran paru & penutupan shunt',place:'G08 · Scene 03 · Sirkulasi transisi (skema)',ambient:'hub',
  stage:{top:'#141a28',bot:'#04060a'},steps:'pulm',
  intro:['Sirkuit skematis yang sama dengan G06, kini mengikuti perubahan setelah lahir. Grafik di kiri menunjukkan arah perubahan, bukan nilai terukur.'],
  next:{id:'g08-thermo',label:'Scene 04 · Termoregulasi',text:['Scene 04 · Termoregulasi bayi baru lahir','evaporasi · konduksi · konveksi · radiasi · lemak coklat']},
  build(ctx,A){const S=.85,C=V(-.08,1.05,-2.1);const c=GNBio.circuit(A,'p:');c.root.scale.setScalar(S);c.root.position.copy(C);A.add(c.root);
    const flap=new THREE.Mesh(new THREE.CircleGeometry(.04,20,0,Math.PI),M(0xf0d0e0,{side:THREE.DoubleSide,transparent:true,opacity:.9}));const hinge=new THREE.Group();hinge.position.set(.1,.49,.02);hinge.add(flap);c.root.add(hinge);A.pk(flap,'p:foramen_ovale8',3);
    const W=p=>c.root.localToWorld(V(...p));c.root.updateMatrixWorld(true);
    A.L('Paru',W([-.3,.75,-.1]),.04);A.L('Foramen ovale',W([.05,.58,.08]),.04);A.L('Duktus arteriosus',W([.36,.82,0]),.04);A.L('Aorta',W([.58,.3,0]),.04);A.L('Duktus venosus',W([-.22,.22,.05]),.04);
    A.D('Plasenta (masih terhubung)',W([-1.2,-.15,0]),()=>st<1,.04);A.D('Tali pusat dijepit',W([-.95,-.2,0]),()=>st>=1,.04);
    /* grafik arah perubahan */
    const ROWS=[['PVR (resistensi paru)','#6f8fff'],['SVR (resistensi sistemik)','#e0a060'],['Aliran darah paru','#ff6060'],['Tekanan atrium kiri','#e070c0'],['Tekanan atrium kanan','#a080e0']];
    const brd=HJ.gnBoard(ctx,560,330,.62,()=>{},V(-1.15,1.95,-1.55));let last='';
    const draw=v=>{const key=v.map(x=>x.toFixed(2)).join();if(key===last)return;last=key;brd.userData.redraw((x,w,h)=>{panel(x,w,h);HJ.gnFont(x,24,700);x.fillStyle='#fff';x.fillText('Arah perubahan (relatif)',16,34);
      ROWS.forEach(([t,col],i)=>{const y=62+i*50;HJ.gnFont(x,18,500);x.fillStyle='#ddd';x.fillText(t,16,y+4);x.fillStyle='#2a3440';x.fillRect(16,y+12,w-32,16);x.fillStyle=col;x.fillRect(16,y+12,(w-32)*v[i],16)});
      HJ.gnFont(x,14,500);x.fillStyle='#999';x.fillText('Hillman dkk. 2012 · bukan nilai terukur',16,h-10)})};
    const tl=HJ.gnBoard(ctx,640,250,.9,(x,w,h)=>{panel(x,w,h);HJ.gnFont(x,24,700);x.fillStyle='#fff';x.fillText('Fungsional vs anatomis',16,34);HJ.gnFont(x,17,500);
      [['Struktur','Fungsional','Anatomis → sisa'],['Foramen ovale','menit–jam','bulan → fossa ovalis'],['Duktus arteriosus','beberapa hari*','minggu → lig. arteriosum'],['Duktus venosus','beberapa hari','minggu–bulan → lig. venosum'],['Pembuluh umbilikalis','saat dijepit','→ lig. teres hepatis, lig. umb. mediale']].forEach((r,i)=>{x.fillStyle=i?'#eee':'#7fd6cf';r.forEach((t,j)=>x.fillText(t,16+[0,200,350][j],72+i*32))});
      HJ.gnFont(x,13,500);x.fillStyle='#aaa';x.fillText('* bayi cukup bulan; lebih sering tetap terbuka pada prematur · Moore ed.11; Hillman 2012',16,h-10)},V(-.3,2.3,-1.75));
    let st=0;
    return{targets:i=>({clamp:i>=1?1:0,breath:i>=2?1:0,fo:i>=3?1:0,ducts:i>=4?1:0}),rate:1.0,
      vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat jantung',x:.1,z:-.95,yaw:0}],missionStep:4,
      onStep:i=>{st=i;tl.visible=i>=5},
      update(cv,dt,sdt,t){c.set(cv);c.tick(sdt);hinge.rotation.y=cv.fo<.5?-.9-.15*Math.sin(t*2.5):-.05;
        draw([1-.8*cv.breath,.3+.55*cv.clamp,.12+.8*cv.breath,.3+.55*cv.breath,.65-.2*cv.clamp-.1*cv.breath])}}}});

/* ---------- bayi baru lahir telentang (skema, satuan meter, ±1,5× ukuran nyata) + lokasi lemak coklat ----------
   kepala ke −x, perut menghadap +y. */
function newborn(A,pre){const g=new THREE.Group(),f=new THREE.Group();f.rotation.z=Math.PI/2;f.scale.setScalar(.015);f.position.x=.03;g.add(f);
  /* satuan cm, kerangka seperti janin (bokong di 0, kepala ke +y, perut ke +x), lalu ditidurkan telentang */
  const crl=34,H=11.5,Lt=crl-H*.92,R=H/2,r=Lt*.075,A2=a=>a;const skin=GNSdf.skin(0xefbea4);const parts=[];
  const head=new THREE.Mesh(GNSdf.infantHead(R,{plump:1,detail:1,n:44}),skin);head.position.set(H*.02,crl-H/2+1,0);head.rotation.z=.15;f.add(head);parts.push(head);if(A)A.pk(head,pre+'kepala_bayi');
  const J={sh:[],el:[],hd:[],hip:[],kn:[],an:[],Lt,r,plump:1,trunkRot:0,neck:[[0,Lt*.92,0],[-.2*R+H*.02,crl-H/2+1-R*1.05,0]],umb:[[Lt*.18,Lt*.36,0],[Lt*.27,Lt*.36,0]]};
  for(const s of[-1,1]){J.sh.push([Lt*.0,Lt*.87,s*Lt*.19]);J.el.push([Lt*.06,Lt*.62,s*Lt*.42]);J.hd.push([Lt*.12,Lt*.92,s*Lt*.4]);
    J.hip.push([Lt*.0,Lt*.12,s*Lt*.15]);J.kn.push([Lt*.26,-Lt*.04,s*Lt*.36]);J.an.push([Lt*.14,-Lt*.34,s*Lt*.24])}
  const body=new THREE.Mesh(GNSdf.infantBody(J,{key:'nb',n:60}),skin);f.add(body);parts.push(body);if(A)A.pk(body,pre+'kulit_bayi');
  const bfM=new THREE.MeshStandardMaterial({color:lin(0xa0582a),emissive:lin(0x6a2a08),roughness:.5,transparent:true,opacity:.95});const bf=[];
  [[-Lt*.15,Lt*.8,0,1.4],[-Lt*.02,Lt*.98,Lt*.1,.7],[-Lt*.02,Lt*.98,-Lt*.1,.7],[0,Lt*.8,Lt*.17,.7],[0,Lt*.8,-Lt*.17,.7],[-Lt*.12,Lt*.45,Lt*.1,.75],[-Lt*.12,Lt*.45,-Lt*.1,.75],[0,Lt*.7,0,.8]].forEach(([x,y,z,s],i)=>{
    const m=new THREE.Mesh(sblob(Lt*.07*s,2,.15,3,1.3,.7,1,i+7),bfM);m.position.set(x,y,z);f.add(m);bf.push(m);if(A)A.pk(m,pre+'lemak_coklat',3)});
  g.userData={head,parts,bf,skin};return g}
/* ======================= SCENE 04 — TERMOREGULASI ======================= */
HJ.gnScene({id:'g08-thermo',journey:'G08',n:'04',title:'Termoregulasi bayi baru lahir',place:'G08 · Scene 04 · Kehilangan & pembentukan panas',ambient:'hub',
  stage:{top:'#1a1a22',bot:'#06060a'},steps:'thermo',
  intro:['Bayi baru lahir (skema, diperbesar ±2,5×) di ruang bersalin. Panah jingga = arah panas keluar; tebal panah = besar relatif.'],
  next:{id:'g08-cmp',label:'Scene 05 · Sebelum vs sesudah lahir',text:['Scene 05 · Sebelum vs sesudah lahir','ringkasan transisi']},
  build(ctx,A){const C=V(-.4,.95,-1.4),SB=1.8;
    const table=new THREE.Mesh(new THREE.BoxGeometry(1.25,.06,.6),new THREE.MeshStandardMaterial({color:lin(0x9aa8b8),metalness:.6,roughness:.3}));table.position.copy(C).add(V(0,-.03,0));A.add(table);A.pk(table,'t:konduksi');
    const legs=new THREE.Mesh(new THREE.BoxGeometry(1.1,.9,.5),new THREE.MeshStandardMaterial({color:lin(0x2a3038),roughness:.8}));legs.position.copy(C).add(V(0,-.5,0));A.add(legs);
    const nb=newborn(A,'t:');nb.scale.setScalar(SB);nb.position.copy(C).add(V(.02,.13,0));nb.rotation.y=-.25;A.add(nb);
    const skin=nb.userData.skin;skin.transparent=true;
    /* jendela dingin (radiasi), kipas/pintu (konveksi) */
    const win=new THREE.Mesh(new THREE.PlaneGeometry(.5,.62),new THREE.MeshStandardMaterial({color:lin(0x5a8ac8),emissive:lin(0x0a2a5a),roughness:.2,transparent:true,opacity:.85,side:THREE.DoubleSide}));win.position.set(-1.55,1.45,-1.85);win.lookAt(0,1.45,0);A.add(win);A.pk(win,'t:radiasi');
    const frame=new THREE.Mesh(new THREE.BoxGeometry(.55,.67,.02),new THREE.MeshStandardMaterial({color:lin(0x404a58)}));frame.position.copy(win.position).add(V(-.01,0,-.012));frame.lookAt(0,1.45,0);A.add(frame);
    const fan=new THREE.Group();fan.position.set(.15,1.6,-2.4);A.add(fan);const fanB=[];for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.04,.22,.01),new THREE.MeshStandardMaterial({color:lin(0xc8d0d8)}));b.position.y=.1;const h=new THREE.Group();h.rotation.z=i*2.09;h.add(b);fan.add(h);fanB.push(b);A.pk(b,'t:konveksi')}
    const fanR=new THREE.Mesh(new THREE.TorusGeometry(.24,.015,8,32),new THREE.MeshStandardMaterial({color:lin(0x88909a)}));fan.add(fanR);A.pk(fanR,'t:konveksi');
    /* intervensi rantai hangat */
    const towel=new THREE.Mesh(new THREE.BoxGeometry(.9,.012,.6),M(0xf4efe6));towel.position.copy(C).add(V(.1,.006,0));A.add(towel);
    const mother=new THREE.Mesh(sblob(1,3,.05,3,1.4,.55,.9,11),M(0xd9a582,{roughness:.6}));mother.scale.set(.62,.15,.45);mother.position.copy(C).add(V(0,.05,0));A.add(mother);A.pk(mother,'t:ibu_kk');
    const blanket=new THREE.Mesh(new THREE.SphereGeometry(1,28,16,0,Math.PI*2,0,Math.PI/2),M(0xe8c070,{transparent:true,opacity:.92,side:THREE.DoubleSide}));blanket.scale.set(.26*SB,.11*SB,.22*SB);blanket.rotation.y=-.25;A.add(blanket);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2),M(0xe07a8a));cap.scale.setScalar(.085*SB);A.add(cap);
    const iv={dry:0,skin:0,cover:0,room:0};
    /* panah kehilangan panas: [kunci, asal, arah] */
    const arrM=k=>new THREE.MeshStandardMaterial({color:lin(0xff8a2a),emissive:lin(0x8a3a00),transparent:true,opacity:.9});
    const arrow=(k,from,dir,len)=>{const g=new THREE.Group();const sh=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,len,10),arrM());sh.position.y=len/2;const hd=new THREE.Mesh(new THREE.ConeGeometry(.045,.1,12),arrM());hd.position.y=len+.05;g.add(sh,hd);
      g.position.copy(from);g.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());A.add(g);A.pk(sh,'t:'+k,1);A.pk(hd,'t:'+k,1);return g};
    const BC=C.clone().add(V(0,.25,0));
    const AR={evaporasi:arrow('evaporasi',BC.clone().add(V(0,.1,0)),V(0,1,0),.35),konduksi:arrow('konduksi',BC.clone().add(V(.25,-.14,.32)),V(0,-1,.2),.18),konveksi:arrow('konveksi',BC.clone().add(V(-.1,.05,.1)),V(-1,.2,.6),.3),radiasi:arrow('radiasi',BC.clone().add(V(-.35,.1,0)),V(-1,.35,.3),.42)};
    const vap=[];for(let i=0;i<5;i++){const x=-.2+i*.1;const c=new THREE.CatmullRomCurve3([BC.clone().add(V(x,0,0)),BC.clone().add(V(x+.05,.25,.02)),BC.clone().add(V(x-.03,.55,0))]);vap.push(HJ.gnFlow({group:ctx.group},c,4,'#cfe8ff',.04,{rate:.25}))}
    const wind=[];for(let i=0;i<4;i++){const y=.1+i*.07;const c=new THREE.CatmullRomCurve3([V(.15,1.55+i*.04,-2.35),BC.clone().add(V(.5,y,-.15)),BC.clone().add(V(-.1,y,.05)),BC.clone().add(V(-.7,y+.05,.25))]);wind.push(HJ.gnFlow({group:ctx.group},c,6,'#bfe0ff',.03,{rate:.3}))}
    const rad=[];for(let i=0;i<3;i++){const c=new THREE.CatmullRomCurve3([BC.clone().add(V(-.3,.08+i*.05,0)),BC.clone().add(V(-.7,.2+i*.05,.1)),win.position.clone().add(V(.05,-.15+i*.12,.05))]);rad.push(HJ.gnFlow({group:ctx.group},c,4,'#ffb070',.05,{rate:.2}))}
    const loss=()=>({evaporasi:st>=1?(iv.dry?.15:1):0,konduksi:st>=2?(iv.skin?0:iv.dry?.6:.7):0,konveksi:st>=3?(iv.room?.15:1)*(iv.cover?.4:1):0,radiasi:st>=4?(iv.room?.2:1)*(iv.cover?.6:1):0});
    const brd=HJ.gnBoard(ctx,520,300,.56,()=>{},V(-1.15,2.15,-1.55));let last='';
    const draw=()=>{const l=loss();const key=st+JSON.stringify(l)+JSON.stringify(iv);if(key===last)return;last=key;brd.userData.redraw((x,w,h)=>{panel(x,w,h);HJ.gnFont(x,23,700);x.fillStyle='#fff';x.fillText('Kehilangan panas (relatif)',16,32);
      let tot=0;['evaporasi','konduksi','konveksi','radiasi'].forEach((k,i)=>{const y=58+i*44,v=l[k];tot+=v;HJ.gnFont(x,18,500);x.fillStyle='#ddd';x.fillText(k[0].toUpperCase()+k.slice(1),16,y+4);x.fillStyle='#2a3440';x.fillRect(170,y-10,w-190,16);x.fillStyle='#ff8a2a';x.fillRect(170,y-10,(w-190)*v,16)});
      HJ.gnFont(x,18,700);x.fillStyle='#fff';x.fillText('Total',16,240);x.fillStyle='#2a3440';x.fillRect(170,226,w-190,18);x.fillStyle=tot>1.5?'#ff5a5a':tot>.6?'#ffb040':'#7fd6cf';x.fillRect(170,226,(w-190)*Math.min(1,tot/4),18);
      HJ.gnFont(x,14,500);x.fillStyle='#999';x.fillText('Skema konseptual · WHO 1997 Thermal protection of the newborn',16,h-12)})};
    const L=(t,p,c)=>A.D(t,p,c,.045);
    L('Evaporasi',BC.clone().add(V(.12,.5,0)),()=>st>=1);L('Konduksi',BC.clone().add(V(.45,-.2,.3)),()=>st>=2);L('Konveksi',V(.15,1.95,-2.4),()=>st>=3);L('Radiasi',win.position.clone().add(V(0,.45,0)),()=>st>=4);L('Lemak coklat',BC.clone().add(V(-.1,.32,.12)),()=>st>=5);
    let st=0;
    const setI=(k)=>{iv[k]=iv[k]?0:1;HJ.K.draw()};
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat bayi',x:-.15,z:-.7,yaw:0}],missionStep:6,
      onStep:i=>{st=i;if(i<6)Object.assign(iv,{dry:0,skin:0,cover:0,room:0})},
      extra:()=>st===6?[HJ.K.row({t:(iv.dry?'✓ ':'')+'Keringkan',fn:()=>setI('dry')},{t:(iv.skin?'✓ ':'')+'Kulit-ke-kulit',fn:()=>setI('skin')}),HJ.K.row({t:(iv.cover?'✓ ':'')+'Topi & selimut',fn:()=>setI('cover')},{t:(iv.room?'✓ ':'')+'Ruang hangat tanpa angin',fn:()=>setI('room')})]:[],
      update(c,dt,sdt,t){const l=loss();for(const k in AR){AR[k].visible=l[k]>.02;AR[k].scale.set(.4+.6*l[k],.4+.6*l[k],.4+.6*l[k])}
        vap.forEach(f=>{f.visible=l.evaporasi>.3;if(f.visible)f.userData.tick(sdt)});wind.forEach(f=>{f.visible=l.konveksi>.3;if(f.visible)f.userData.tick(sdt)});rad.forEach(f=>{f.visible=l.radiasi>.3;if(f.visible)f.userData.tick(sdt)});
        fan.visible=st>=3&&!iv.room;fan.rotation.z+=sdt*6;win.material.color.set(lin(iv.room?0xc8a070:0x5a8ac8));win.visible=frame.visible=st>=4;table.material.color.set(lin(st>=2&&!iv.skin?0x9ab8d8:0x9aa8b8));
        towel.visible=!!(st===6&&iv.dry&&!iv.skin);blanket.position.copy(nb.position).add(V(.12,.0,-.03));mother.visible=st===6&&!!iv.skin;blanket.visible=st===6&&!!iv.cover;cap.visible=st===6&&!!iv.cover;
        const head=nb.userData.head;if(cap.visible){head.updateMatrixWorld(true);cap.position.setFromMatrixPosition(head.matrixWorld).add(V(-.03,.01,0));cap.rotation.z=.9}
        nb.position.y=C.y+.13+(iv.skin&&st===6?.14:0);
        skin.opacity=st>=5&&!(st===6&&iv.cover)?.45:1;skin.depthWrite=skin.opacity>.9;nb.userData.bf.forEach(m=>{m.visible=st>=5;m.material.emissiveIntensity=.6+.4*Math.sin(t*3)});draw()}}}});

/* ======================= SCENE 05 — SEBELUM VS SESUDAH LAHIR ======================= */
HJ.gnScene({id:'g08-cmp',journey:'G08',n:'05',title:'Sebelum vs sesudah lahir',place:'G08 · Scene 05 · Kiri: sebelum lahir · kanan: sesudah lahir',ambient:'hub',
  stage:{top:'#121c22',bot:'#04070a'},steps:'cmp',
  intro:['Dua sisi berdampingan. Setiap tahap menyorot satu aspek transisi pada tabel di atas.'],
  next:{id:'g08-check',label:'Scene 06 · Knowledge checkpoint',text:['Scene 06 · Knowledge checkpoint','G08 The First Breath']},
  build(ctx,A){const aL=alveoli(A,'c:'),aR=alveoli(A,'c:');aL.root.scale.setScalar(.6);aR.root.scale.setScalar(.6);aL.root.position.set(-1.0,1.72,-1.95);aR.root.position.set(-.1,1.72,-1.95);A.add(aL.root);A.add(aR.root);
    aL.set({fluid:1,air:0,reab:0,intf:0,surf:.1,breath:0});aR.set({fluid:0,air:1,reab:0,intf:0,surf:1,breath:1});
    const cL=GNBio.circuit(A,'c:'),cR=GNBio.circuit(A,'c:');[cL,cR].forEach((c,i)=>{c.root.scale.setScalar(.42);c.root.position.set(i?.05:-.85,.95,-1.95);A.add(c.root)});cR.set({clamp:1,breath:1,fo:1,ducts:1});
    [[-1.0,'Sebelum lahir'],[-.1,'Sesudah lahir']].forEach(([x,t])=>{const p=textPlane([t],{w:420,h:80,ww:.32,fs:36,pad:30});p.position.set(x,2.15,-1.95);A.add(p)});
    const ROWS=[['Pertukaran gas','plasenta','paru'],['Isi paru','cairan paru','udara (FRC terbentuk)'],['PVR / SVR · aliran paru','tinggi / rendah · kecil','rendah / tinggi · besar'],['Shunt (DV, FO, DA)','terbuka','menutup fungsional → anatomis'],['Suhu','dijaga tubuh ibu','dijaga bayi + rantai hangat']];
    const tb=HJ.gnBoard(ctx,720,330,1.0,()=>{},V(-.55,2.55,-1.9));
    let st=0;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:-.4,z:-.8,yaw:0}],
      onStep:i=>{st=i;tb.userData.redraw((x,w,h)=>{panel(x,w,h);HJ.gnFont(x,26,700);x.fillStyle='#fff';x.fillText('Sebelum → sesudah lahir',16,32);
        ROWS.forEach((r,j)=>{const y=72+j*50;if(j===i){x.fillStyle='rgba(127,214,207,.18)';x.fillRect(8,y-24,w-16,48)}HJ.gnFont(x,19,j===i?700:500);x.fillStyle=j<=i?'#7fd6cf':'#556';x.fillText(r[0],16,y-4);
          if(j<=i){HJ.gnFont(x,18,500);x.fillStyle='#ddd';x.fillText(r[1]+'  →  '+r[2],16,y+18)}});HJ.gnFont(x,13,500);x.fillStyle='#999';x.fillText('Hillman 2012; Hooper 2016; Moore ed.11; WHO 1997',16,h-8)})},
      update(c,dt,sdt,t){aL.tick(sdt,t);aR.tick(sdt,t);cL.tick(sdt);cR.tick(sdt);const p=1+.06*Math.sin(t*3);aL.root.scale.setScalar(.6*(st===1?p:1));aR.root.scale.setScalar(.6*(st===1?p:1));cL.root.scale.setScalar(.42*(st===2||st===3?p:1));cR.root.scale.setScalar(.42*(st===2||st===3?p:1))}}}});

/* ======================= SCENE 06 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g08-check',journey:'G08',n:'06',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G08 · Scene 06 · Knowledge checkpoint',
  intro:['Misi akhir G08: urutan transisi, lemak coklat, surfaktan, rantai hangat, dan suhu normal.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g08-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G08 The First Breath']},
  build(ctx,A){const a=alveoli(A,'k:',{wallPrio:0,surfPrio:2});a.root.scale.setScalar(.9);a.root.position.set(-.8,1.6,-1.9);A.add(a.root);a.set({fluid:0,air:1,reab:0,intf:0,surf:1,breath:0});
    const nb=newborn(A,'k:');nb.scale.setScalar(1.5);nb.position.set(.05,1.45,-1.55);nb.rotation.set(.7,-.3,0);A.add(nb);nb.userData.skin.transparent=true;nb.userData.skin.opacity=.45;nb.userData.skin.depthWrite=false;
    [[V(-.8,2.4,-1.9),'Alveoli (setelah lahir)'],[V(.05,1.85,-1.55),'Bayi baru lahir (kulit tembus pandang)']].forEach(([p,t])=>{const l=textPlane([t],{w:560,h:80,ww:.42,fs:30,pad:30});l.position.copy(p);l.lookAt(0,1.6,0);A.add(l)});
    return{update(c,dt,sdt,t){a.tick(sdt,t)}}}});
})();
