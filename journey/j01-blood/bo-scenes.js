/* The Blood Odyssey — Scene 02 (miniaturisasi/vena kecil), 03 (jantung kanan), 04 (kapiler paru).
   Scene 05 (jantung kiri) memakai pabrik heartScene; scene 06–08 ada di bo-scenes2.js. */
(function(){
const {V,lin,rbcGeometry,rbcHalfGeometry,blobGeometry,merge,o2Geometry,co2Geometry,endotheliumTexture,tissueTexture,textPlane,glowTexture,rnd}=HJBio;
const INFO=()=>HJ.BO_INFO,TASKS=()=>HJ.BO_TASKS;
const D=new THREE.Object3D(),C=new THREE.Color();
const VEN=lin(0x4f0b12),ART=lin(0xc0141d),BLUE=lin(0x2b4fa8);
const bloodCol=(sat,out)=>{const k=Math.max(0,Math.min(1,(sat-.72)/.26));if(HJ.settings.bloodColor==='conv')return out.copy(BLUE).lerp(ART,k);return out.copy(VEN).lerp(ART,k)};

/* ---------- UI bersama tiap scene ---------- */
function sceneUI(ctx,o){if(!HJ.run)HJ.startRun('J01',HJ.settings.mode);
  const st={sel:null,done:!!HJ.run.done[o.id]};const K=HJ.K;
  const explore=()=>HJ.run.mode==='explore';
  const goNext=()=>HJ.go(o.next.id,{text:o.next.text});
  function info(k){const I=INFO()[k];if(!I)return null;return{tag:'Smart hotspot · '+o.title,title:I[0],body:[I[1],...(I[2]?['·'+I[2]]:[]),'·Sumber: '+I[3]],
    opts:[...(o.inspect&&o.inspect.can(k)?[o.inspect.row(k)]:[]),{t:'Tutup info',fn:()=>{st.sel=null;o.inspect&&o.inspect.close();K.clearSel();K.draw()}}]}}
  Object.entries(INFO()).forEach(([k,v])=>{if(!ctx.names[k])ctx.names[k]=v[0]});
  return{st,
    view(){if(st.sel){const v=info(st.sel);if(v)return v}
      const canNext=st.done||explore();
      return{tag:`Journey 01 · Scene ${o.n} · mode ${HJ.MODES[HJ.run.mode][0]}`,title:o.title,body:[...o.intro,...(canNext&&!explore()?['✓ Misi scene ini selesai.']:[])],
        opts:[...(!explore()&&!st.done?[{t:'▶ Mulai misi & knowledge checkpoint',fn:()=>HJ.startTasks(TASKS()[o.id].concat(HJ.pathoTasks?HJ.pathoTasks(o.id):[]),()=>{st.done=true;HJ.run.pdone[o.id+':'+HJ.patho]=true})}]:[]),
          ...(!explore()&&st.done&&HJ.patho&&HJ.pathoTasks(o.id).length&&!HJ.run.pdone[o.id+':'+HJ.patho]?[{t:'▶ Checkpoint patologi: '+HJ.pathoDef().short,fn:()=>HJ.startTasks(HJ.pathoTasks(o.id),()=>{HJ.run.pdone[o.id+':'+HJ.patho]=true})}]:[]),
          ...(o.extra?o.extra():[]),
          ...(ctx.viewpoints&&ctx.viewpoints.length>1?[K.row(...ctx.viewpoints.map((vp,i)=>({t:'⌖ '+vp.name,fn:()=>HJ.teleport(vp)})))]:[]),
          canNext?{t:o.next.label+' ›',fn:goNext}:K.row({t:'Selesaikan misi untuk melanjutkan'}),HJ.globalRow()]}},
    onPick(k,h){if(o.pick&&o.pick(k,h))return;if(INFO()[k]){st.sel=k;K.sel=k;o.inspect&&o.inspect.open&&o.inspect.open(k);K.draw()}}}}

/* ---------- penanda teleport ---------- */
function tpMarkers(ctx,vps,skip=0){vps.forEach((vp,i)=>{if(i===skip||vp.noMarker)return;const m=new THREE.Mesh(new THREE.RingGeometry(.16,.22,32),new THREE.MeshBasicMaterial({color:0x7ff6ea,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));
  const mp=vp.marker||V(vp.x,(vp.headY!==undefined?vp.headY-1.2:.02),vp.z);m.position.copy(mp);if(!vp.marker)m.rotation.x=-Math.PI/2;else m.lookAt(0,1.6,0);ctx.add(m);ctx.pick(m,'tp:'+i);
  const l=textPlane(['⌖ '+vp.name],{w:768,h:96,ww:.5,fs:38,pad:62});l.position.copy(mp).add(V(0,.3,0));l.lookAt(0,1.6,0);ctx.add(l)})}

/* ---------- panah arah (misi "tentukan arah") ---------- */
function arrow(color=0x46e6ff){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:lin(color),emissive:lin(color),emissiveIntensity:.5,roughness:.4});
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.55,12),m);sh.position.y=-.1;const hd=new THREE.Mesh(new THREE.ConeGeometry(.13,.28,16),m);hd.position.y=.3;g.add(sh,hd);g.userData.mat=m;return g}

/* ======================================================================
   SCENE 02 — MINIATURISASI: DI DALAM VENA KECIL
   ====================================================================== */
HJ.registerScene('bo-mini',{journey:'J01',title:'Di dalam vena kecil',build(ctx){
  const q=HJ.q(),g=ctx.group,K=HJ.K,vis=HJ.vis;const R=4,L=60,AX=1.6;  // 1 m ≈ 10 µm → lumen ±80 µm (venula besar/vena kecil)
  HJ.setLights({sky:0xffd6cc,ground:0x3a0708,hemi:.75,key:0xffe8e0,dir:.55,dir2:.2,bg:0x1d0405,fog:[0x1d0405,.075]});
  const head=new THREE.PointLight(0xffe2d6,.7,14,1.6);head.position.set(0,2,.5);g.add(head);
  /* dinding: endotel memanjang searah aliran + undulasi organik */
  const tex=endotheliumTexture('#a8463f','#5e1b1d','#6e2433');tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.center.set(.5,.5);tex.rotation=Math.PI/2;tex.repeat.set(9,3);
  const wg=new THREE.CylinderGeometry(R,R,L,56,40,true);{const p=wg.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=Math.atan2(v.z,v.x),d=1+.06*(HJBio.fbm(Math.cos(a)*2+5,v.y*.25,Math.sin(a)*2)-.5)*2;p.setXYZ(i,v.x*d,v.y,v.z*d)}wg.computeVertexNormals()}
  const wall=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.08,roughness:.55,metalness:0,side:THREE.BackSide,emissive:lin(0x2a0606)}));
  wall.rotation.z=Math.PI/2;wall.position.y=AX;g.add(wall);ctx.pick(wall,'wall');
  /* eritrosit (instancing + pooling: sel yang keluar ujung didaur ulang ke awal) */
  const PV=HJ.pathoVis?HJ.pathoVis():{count:1,scale:1,pale:0,sickle:0};const NR=Math.round(240*q.cells*PV.count),rg=rbcGeometry(16,10);rg.scale(.78*PV.scale,.78*PV.scale,.78*PV.scale);
  const PALE=lin(0xe7a3a0),NS=Math.round(NR*PV.sickle);let sk=null;
  const rm=new THREE.MeshStandardMaterial({roughness:.42,metalness:0,emissive:lin(0x1a0204)});
  const rbc=new THREE.InstancedMesh(rg,rm,NR);rbc.frustumCulled=false;g.add(rbc);ctx.pick(rbc,'rbc');
  if(NS){const sg=HJ.sickleGeometry();sg.scale(.78,.78,.78);sk=new THREE.InstancedMesh(sg,rm,NS);sk.frustumCulled=false;g.add(sk);ctx.pick(sk,'rbc_sabit')}
  const cells=[];for(let i=0;i<NR;i++){const r=Math.sqrt(rnd())*(R-.9),a=rnd()*Math.PI*2;cells.push({x:(rnd()-.5)*L*.5,r,a,rx:rnd()*6,ry:rnd()*6,sx:(rnd()-.5)*.8,sy:(rnd()-.5)*.8,c:.85+rnd()*.25});
    rbc.setColorAt(i,bloodCol(HJ.phys.svo2,C).multiplyScalar(cells[i].c))}
  /* trombosit: cenderung di tepi (marginasi) */
  const NP=Math.round(45*q.cells),pg=blobGeometry(.13,1,.18,4,1,.35,1,3),pmat=new THREE.MeshStandardMaterial({color:lin(0xd8c39a),roughness:.6});
  const plt=new THREE.InstancedMesh(pg,pmat,NP);plt.frustumCulled=false;g.add(plt);ctx.pick(plt,'plt');
  const pls=[];for(let i=0;i<NP;i++)pls.push({x:(rnd()-.5)*L*.5,r:R-.6-rnd()*1.2,a:rnd()*Math.PI*2,rx:rnd()*6,s:.8+rnd()*.5});
  /* leukosit (neutrofil) menggelinding di endotel */
  const wbcs=[];const wgm=blobGeometry(.62,3,.12,5,1,1,1,11),wmat=new THREE.MeshStandardMaterial({color:lin(0xe9e4ee),roughness:.85,transparent:true,opacity:.82,depthWrite:false});
  const nucG=merge([0,1,2].map(i=>({g:blobGeometry(.2,2,.15,3,1,.8,1,i),color:0x6a4a9c,m:new THREE.Matrix4().makeTranslation(Math.cos(i*2.1)*.17,Math.sin(i*2.1)*.12,(i-1)*.08)})));
  const nucM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
  for(const [ang,x0] of[[-62,-3],[-120,6],[-95,-12]]){const w=new THREE.Group(),b=new THREE.Mesh(wgm,wmat),n=new THREE.Mesh(nucG,nucM);w.add(n,b);g.add(w);ctx.pick(b,'wbc');ctx.pick(n,'wbc');
    const a=ang*Math.PI/180;wbcs.push({w,a,x:x0})}
  /* plasma: titik protein, bergerak bersama aliran */
  const NPL=Math.round(700*q.cells),pp=new Float32Array(NPL*3);for(let i=0;i<NPL;i++){const r=Math.sqrt(rnd())*(R-.3),a=rnd()*7;pp[i*3]=(rnd()-.5)*L*.9;pp[i*3+1]=AX+Math.sin(a)*r;pp[i*3+2]=Math.cos(a)*r}
  const plg=new THREE.BufferGeometry();plg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const plasma=new THREE.Points(plg,new THREE.PointsMaterial({size:.06,map:glowTexture('#f2df9a'),transparent:true,depthWrite:false,opacity:.6,color:0xf2df9a}));plasma.frustumCulled=false;g.add(plasma);
  const pmk=textPlane(['ⓘ Plasma darah','cairan kuning jerami'],{w:512,h:150,ww:.42});pmk.position.set(-1.25,2.35,-2.1);pmk.lookAt(0,1.6,0);g.add(pmk);ctx.pick(pmk,'plasma');
  const wmk=textPlane(['ⓘ Dinding (endotel)'],{w:512,h:96,ww:.42,fs:34,pad:60});wmk.position.set(1.6,.55,-2.3);wmk.lookAt(0,1.6,0);g.add(wmk);ctx.pick(wmk,'wall');
  /* panah misi arah aliran */
  const arP=arrow(),arM=arrow();arP.rotation.z=-Math.PI/2;arP.position.set(.75,.95,-2);arM.rotation.z=Math.PI/2;arM.position.set(-.75,.95,-2);g.add(arP,arM);
  [arP,arM].forEach((a,i)=>a.children.forEach(m=>ctx.pick(m,i?'dir:-':'dir:+')));
  const aL1=textPlane(['Panah A'],{w:256,h:80,ww:.22,fs:34,pad:52}),aL2=textPlane(['Panah B'],{w:256,h:80,ww:.22,fs:34,pad:52});aL1.position.set(.75,1.25,-2);aL2.position.set(-.75,1.25,-2);g.add(aL1,aL2);
  ctx.names['dir:+']='Panah A';ctx.names['dir:-']='Panah B';
  /* spesimen inspeksi (perbesar, putar, penampang) */
  const spec=new THREE.Group();spec.position.set(-.42,1.42,-.85);spec.visible=false;g.add(spec);let specKind=null,cut=false;
  const specLight=new THREE.PointLight(0xffffff,.6,2);specLight.position.set(-.2,1.8,-.4);g.add(specLight);
  function buildSpec(k){spec.clear();specKind=k;if(k==='rbc'){if(cut){const h=rbcHalfGeometry(32,18);const m=new THREE.MeshStandardMaterial({color:lin(0x8a1820),roughness:.45,side:THREE.DoubleSide});
        const s=new THREE.Mesh(h.shell,m);s.scale.setScalar(.34);spec.add(s);h.caps.forEach(cg=>{const c=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:lin(0xb0303a),side:THREE.DoubleSide}));c.scale.setScalar(.34);c.rotation.y=-Math.PI/2;spec.add(c)})}
      else{const s=new THREE.Mesh(rbcGeometry(40,24),new THREE.MeshStandardMaterial({color:lin(0x8a1820),roughness:.42}));s.scale.setScalar(.34);spec.add(s)}}
    if(k==='wbc'){const b=new THREE.Mesh(wgm,wmat.clone());b.material.opacity=cut?.35:.82;b.scale.setScalar(.3);const n=new THREE.Mesh(nucG,nucM);n.scale.setScalar(.3);spec.add(n,b)}
    if(k==='plt'){const b=new THREE.Mesh(pg,pmat);b.scale.setScalar(1.3);spec.add(b)}
    spec.visible=true;if(!ctx._specL){ctx._specL=ctx.label('Spesimen diperbesar',V(-.42,1.72,-.85),g,.03)}ctx._specL.visible=HJ.settings.labels}
  const inspect={can:k=>['rbc','wbc','plt'].includes(k),open:k=>buildSpec(k),close:()=>{spec.visible=false;specKind=null;if(ctx._specL)ctx._specL.visible=false},
    row:k=>K.row({t:'Putar ↻',fn:()=>{spec.rotation.y+=Math.PI/4}},{t:'Miring',fn:()=>{spec.rotation.x+=Math.PI/6}},{t:cut?'Utuh':(k==='rbc'?'Penampang':'Lihat inti'),fn:()=>{cut=!cut;buildSpec(k);K.draw()}})};
  ctx.label('Dinding vena kecil (endotel)',V(2.4,-.2,-2.2),g);
  const vps=[{name:'Tengah lumen',x:0,z:0,yaw:0},{name:'Dekat dinding',x:-.4,z:-1.2,headY:-.55,yaw:.35}];ctx.viewpoints=vps;tpMarkers(ctx,vps.map((v,i)=>i===1?Object.assign({},v,{marker:V(-.9,-.6,-2.4)}):v),0);
  let hl=null;
  const ui=sceneUI(ctx,{id:'bo-mini',n:'02',title:'Miniaturisasi · di dalam vena kecil',
    intro:['Skala: 1 m di sini ≈ 10 µm (diperbesar ±100.000×). Anda berada di lumen vena kecil berdiameter ±80 µm yang mengalirkan darah miskin O₂ menuju jantung.',
      '• Eritrosit: cakram merah gelap · Leukosit: sel putih dengan inti ungu (konvensi pewarnaan) · Trombosit: keping kecil pucat · Plasma: cairan dengan titik protein',
      '·Aliran diperlambat dan kepadatan sel dikurangi agar mudah diamati. Profil kecepatan: tercepat di tengah, lambat di tepi (aliran laminar).'],
    next:{id:'bo-rheart',label:'Lanjut: menuju jantung kanan',text:['Mengikuti aliran vena…','vena kecil → vena besar → vena kava → atrium kanan']},inspect,
    extra:()=>[K.row({t:'Label: '+(HJ.settings.labels?'tampil':'sembunyi'),fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}},{t:'Warna: '+(HJ.settings.bloodColor==='conv'?'konvensi biru':'realistis'),fn:()=>{HJ.settings.bloodColor=HJ.settings.bloodColor==='conv'?'real':'conv';HJ.saveSettings();recolor();K.draw()}})]});
  function recolor(){for(let i=0;i<NR;i++){bloodCol(HJ.phys.svo2,C).multiplyScalar(cells[i].c).lerp(PALE,PV.pale);rbc.setColorAt(i,C);if(sk&&i<NS)sk.setColorAt(i,C)}rbc.instanceColor.needsUpdate=true;if(sk)sk.instanceColor.needsUpdate=true}
  recolor();
  const headP=V();
  return{ambient:'vessel',spawn:vps[0],place:'Vena kecil (venula) · skala ×100.000',view:ui.view,onPick:ui.onPick,
    status:()=>`Arah aliran → menuju jantung · eritrosit ${vis.rbc?NR:0} · trombosit ${vis.plt?NP:0} · leukosit ${vis.wbc?3:0} (jumlah dikurangi)`,
    highlight:k=>{hl=k},onVis:()=>{},
    update(dt,sdt,t){const v=HJ.vis;rbc.visible=v.rbc;plt.visible=v.plt;wbcs.forEach(w=>w.w.visible=v.wbc);
      const task=HJ.T&&HJ.T.active?HJ.T.list[HJ.T.i]:null;const showDir=!!(task&&task.type==='dir');arP.visible=arM.visible=aL1.visible=aL2.visible=showDir;
      const flow=(HJ.settings.reduceMotion?.25:1)*2.2*sdt;HJ.K.cam.getWorldPosition(headP);
      for(let i=0;i<NR;i++){const c=cells[i],vel=1-(c.r/R)**2;c.x+=flow*vel;if(c.x>L*.25)c.x-=L*.5;c.rx+=c.sx*sdt;c.ry+=c.sy*sdt;
        let y=AX+Math.sin(c.a)*c.r,z=Math.cos(c.a)*c.r;const dx=c.x-headP.x,dy=y-headP.y,dz=z-headP.z,d=Math.hypot(dx,dy,dz);let px=c.x;
        if(d<1.6&&d>1e-3){const k=(1.6-d)/d;px+=dx*k;y+=dy*k;z+=dz*k}
        D.position.set(px,y,z);D.rotation.set(c.rx,c.ry,0);D.scale.setScalar(1);D.updateMatrix();if(i<NS){sk.setMatrixAt(i,D.matrix);D.scale.setScalar(0);D.updateMatrix()}rbc.setMatrixAt(i,D.matrix)}rbc.instanceMatrix.needsUpdate=true;if(sk){sk.instanceMatrix.needsUpdate=true;sk.visible=v.rbc}
      for(let i=0;i<NP;i++){const c=pls[i],vel=1-(c.r/R)**2;c.x+=flow*vel*1.4+flow*.05;if(c.x>L*.25)c.x-=L*.5;c.rx+=sdt*.7;D.position.set(c.x,AX+Math.sin(c.a)*c.r,Math.cos(c.a)*c.r);D.rotation.set(c.rx,c.a,0);D.scale.setScalar(c.s);D.updateMatrix();plt.setMatrixAt(i,D.matrix)}plt.instanceMatrix.needsUpdate=true;
      for(const w of wbcs){w.x+=flow*.12;if(w.x>L*.45)w.x-=L*.9;const rr=R-.66;w.w.position.set(w.x,AX+Math.sin(w.a)*rr,-Math.cos(w.a)*rr);w.w.rotation.z-=flow*.12/.62}
      const pa=plg.attributes.position;for(let i=0;i<NPL;i++){let x=pa.array[i*3]+flow*.8;if(x>L*.45)x-=L*.9;pa.array[i*3]=x}pa.needsUpdate=true;
      if(spec.visible)spec.rotation.y+=dt*.35;
      const pulse=.5+.5*Math.sin(t*5);rm.emissive.setRGB(hl==='rbc'?.25*pulse:.1,hl==='rbc'?.05*pulse:.01,.015);pmat.emissive.setRGB(hl==='plt'?.4*pulse:0,hl==='plt'?.35*pulse:0,0);
      arP.userData.mat.emissiveIntensity=hl==='dir:+'?.4+.6*pulse:.5}}}});

/* ======================================================================
   SCENE 03 — JANTUNG KANAN (model BodyParts3D, siklus jantung, katup, bunyi)
   ====================================================================== */
const RIGHT=['atrium_kanan','ventrikel_kanan','vena_kava_superior','trunkus_pulmonalis'],VALV=['katup_trikuspid','katup_pulmonal'],
  LEFT=['atrium_kiri','ventrikel_kiri','aorta','vena_pulmonalis','katup_mitral','katup_aorta'],COR=['koroner_kiri','koroner_kanan','vena_jantung'];
/* fase siklus jantung (mulai sistol atrium). Durasi sistolik diskalakan √(T/0,8): penyederhanaan. Rujukan OpenStax A&P 2e Bab 19.3 */
function cycle(phi,T){const k=Math.sqrt(T/.8),Ta=.1*k,Tic=.05*k,Tej=.22*k,Tir=.06*k,tt=phi*T;
  if(tt<Ta)return{n:'Sistol atrium (akhir diastol ventrikel)',av:1,sl:0,ven:.85+.15*tt/Ta,atr:Math.sin(tt/Ta*Math.PI)};
  if(tt<Ta+Tic)return{n:'Kontraksi isovolumetrik',av:0,sl:0,ven:1,atr:0};
  if(tt<Ta+Tic+Tej){const u=(tt-Ta-Tic)/Tej;return{n:'Ejeksi ventrikel (sistol)',av:0,sl:1,ven:1-(1-Math.cos(u*Math.PI))/2,atr:0}}
  if(tt<Ta+Tic+Tej+Tir)return{n:'Relaksasi isovolumetrik',av:0,sl:0,ven:0,atr:0};
  const u=(tt-Ta-Tic-Tej-Tir)/(T-Ta-Tic-Tej-Tir);return{n:'Pengisian ventrikel (diastol)',av:1,sl:0,ven:.85*Math.sin(Math.min(1,u*1.4)*Math.PI/2),atr:0}}
HJ.cardiacCycle=cycle;

/* Satu pabrik untuk Scene 03 (jantung kanan) dan Scene 05 (jantung kiri). */
const SIDES={
 right:{id:'bo-rheart',n:'03',title:'Jantung kanan',main:['atrium_kanan','ventrikel_kanan','vena_kava_superior','trunkus_pulmonalis'],faded:LEFT,fadedKey:'sisi_kiri',
  atr:'atrium_kanan',ven:'ventrikel_kanan',av:'katup_trikuspid',sl:'katup_pulmonal',avN:'Katup trikuspid',slN:'Katup pulmonal',sat:.74,col:0x761520,emis:0x1c0306,
  path:'vena kava → atrium kanan → katup trikuspid → ventrikel kanan → katup pulmonal → arteri pulmonalis',
  next:{id:'bo-lung',label:'Lanjut: ke kapiler paru',text:['Keluar melalui arteri pulmonalis…','trunkus pulmonalis → arteri pulmonalis → arteriol → kapiler alveolus']},
  vpN:['Dalam atrium kanan','Dalam ventrikel kanan'],tagOff:[V(-.15,-.32,.45),V(.35,.18,.45)]},
 left:{id:'bo-lheart',n:'05',title:'Jantung kiri',main:['atrium_kiri','ventrikel_kiri','vena_pulmonalis','aorta'],faded:['atrium_kanan','ventrikel_kanan','vena_kava_superior','trunkus_pulmonalis','katup_trikuspid','katup_pulmonal'],fadedKey:'sisi_kanan',
  atr:'atrium_kiri',ven:'ventrikel_kiri',av:'katup_mitral',sl:'katup_aorta',avN:'Katup mitral',slN:'Katup aorta',sat:.98,col:0xa3121c,emis:0x2a0305,
  path:'vena pulmonalis → atrium kiri → katup mitral → ventrikel kiri → katup aorta → aorta',
  next:{id:'bo-sys',label:'Lanjut: ke sirkulasi sistemik',text:['Keluar melalui aorta…','aorta → arteri → arteriol → kapiler jaringan']},
  vpN:['Dalam atrium kiri','Dalam ventrikel kiri'],tagOff:[V(.25,-.3,.45),V(-.05,.3,.45)]}};
function heartScene(side){const S=SIDES[side];return{journey:'J01',title:S.title,build(ctx){
  const g=ctx.group,K=HJ.K,q=HJ.q();
  HJ.setLights({sky:0xffe4dc,ground:0x3a0a0a,hemi:.9,key:0xfff0e8,dir:1.0,dir2:.45,keyPos:[1,3,3],bg:0x0d0304,fog:[0x0d0304,.035]});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.MeshBasicMaterial({map:tissueTexture('#2a0709','#47101a',256,256,.03),side:THREE.BackSide}));g.add(dome);
  const pad=new THREE.Mesh(new THREE.RingGeometry(.35,.42,48),new THREE.MeshBasicMaterial({color:0x46e6ff,transparent:true,opacity:.5,side:THREE.DoubleSide}));pad.rotation.x=-Math.PI/2;pad.position.y=.01;g.add(pad);
  const fill=new THREE.PointLight(0xffd8cc,1.2,10);fill.position.set(-1.2,2.4,-.6);g.add(fill);
  const hg=new THREE.Group();hg.position.set(0,1.5,-3.1);g.add(hg);
  const st={loaded:false,msg:'Memuat model jantung (BodyParts3D)…',phi:0,ph:null,tri:1,pul:0,parts:null,c:{}};
  const mats={};
  const mk=(k,col,op,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:lin(col),roughness:.5,metalness:0,transparent:op<1,opacity:op,depthWrite:op>=.99,side:THREE.DoubleSide},o));mats[k]=m;return m};
  const NF=Math.round(70*q.cells),fg=rbcGeometry(14,8);fg.scale(.06,.06,.06);const fm=new THREE.MeshStandardMaterial({roughness:.45,emissive:lin(0x220304)});
  const flow=new THREE.InstancedMesh(fg,fm,NF);flow.frustumCulled=false;flow.visible=false;g.add(flow);
  const pts=[];for(let i=0;i<NF;i++)pts.push({b:i%3===0?1:0,u:rnd(),seg:rnd()<.5?0:1,ro:rnd()*6,j:V((rnd()-.5)*.12,(rnd()-.5)*.12,(rnd()-.5)*.12)});
  let curA,curB,curC,LA,LB,LC;const valveTag={};
  const vps=[{name:'Depan jantung',x:0,z:0,yaw:0},{name:S.vpN[0],x:0,z:-2,yaw:0,noMarker:true},{name:S.vpN[1],x:0,z:-2,yaw:0,noMarker:true}];ctx.viewpoints=vps;
  K.loadModel('bp3d-jantung.glb',{parent:hg,size:2.7,pick:false,explode:false,onProgress:f=>{st.msg='Memuat model jantung… '+Math.round(f*100)+'%';K.draw()},onError:()=>{st.msg='Model gagal dimuat. Buka lewat situs online atau server lokal.';K.draw()},
    onLoad:(wrap,parts)=>{if(!g.parent)return;st.parts=parts;wrap.traverse(o=>{if(o.isMesh&&!o.geometry.attributes.normal)o.geometry.computeVertexNormals()});wrap.updateMatrixWorld(true);
      for(const [k,arr] of Object.entries(parts)){
        const main=S.main.includes(k),valve=k===S.av||k===S.sl,faded=S.faded.includes(k),cor=COR.includes(k),pap=k==='otot_papilaris';
        const m=valve?mk(k,0xe9dcae,1,{roughness:.6,emissive:lin(0x000000)}):pap?mk(k,0xb85a50,1):main?mk(k,S.col,.92,{emissive:lin(S.emis),roughness:.38}):faded?mk(k,side==='left'?0x5a1620:0xa8262c,.12):cor?mk(k,0x8a2a25,.22):mk(k,0x7a2a25,.3);
        arr.forEach(me=>{me.material.dispose();me.material=m;me.userData.p0=me.position.clone();me.userData.s0=me.scale.clone();me.geometry.computeBoundingBox();
          const c=me.geometry.boundingBox.getCenter(V());me.updateMatrix();c.applyMatrix4(me.matrix);me.userData.c=c;
          if(main||valve||pap)ctx.pick(me,k);else if(faded)ctx.pick(me,S.fadedKey)});
        const bb=new THREE.Box3();arr.forEach(me=>bb.expandByObject(me));st.c[k]={c:bb.getCenter(V()),b:bb}}
      recolor();
      const c=st.c,at=c[S.atr].c,ve=c[S.ven].c,av=c[S.av].c,sl=c[S.sl].c;const L=(t,p)=>ctx.label(t,p.clone().add(V(0,0,.35)),g,.075);
      if(side==='right'){const pt=c.trunkus_pulmonalis.c,svc=c.vena_kava_superior;
        const svcTop=V(svc.c.x,svc.b.max.y-.05,svc.c.z),ptTop=V(pt.x+(pt.x-sl.x)*.6,c.trunkus_pulmonalis.b.max.y-.05,pt.z+(pt.z-sl.z)*.3),ivcS=V(at.x+.05,at.y-1.25,at.z-.15);
        curA=new THREE.CatmullRomCurve3([svcTop,svc.c,at]);curB=new THREE.CatmullRomCurve3([ivcS,V(at.x+.03,at.y-.6,at.z-.08),at]);curC=new THREE.CatmullRomCurve3([at,av,ve,sl,pt,ptTop]);
        const ivc=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([ivcS.clone().add(V(0,-.3,0)),ivcS,V(at.x+.03,at.y-.6,at.z-.08),at]),24,.17,14,false),mk('vci',S.col,.55,{emissive:lin(S.emis)}));g.add(ivc);ctx.pick(ivc,'vci');
        L('Atrium kanan',at.clone().add(V(-.55,.1,0)));L('Ventrikel kanan',ve.clone().add(V(0,-.35,.2)));L('Vena kava superior',svcTop.clone().add(V(-.3,.1,0)));L('Vena kava inferior (skematis)',ivcS.clone().add(V(-.5,-.1,0)));L('Trunkus pulmonalis',ptTop.clone().add(V(.35,0,0)))}
      else{const vp=c.vena_pulmonalis,ao=c.aorta;const inL=V(vp.b.min.x+.05,vp.c.y,vp.c.z),inR=V(vp.b.max.x-.05,vp.c.y,vp.c.z);
        const aoUp=sl.clone().add(V(0,.35,.05)),aoTop=V(ao.c.x,ao.b.max.y-.08,ao.c.z),aoEnd=V(ao.b.max.x-.1,ao.b.max.y-.35,ao.c.z-.1);
        curA=new THREE.CatmullRomCurve3([inL,at]);curB=new THREE.CatmullRomCurve3([inR,at]);curC=new THREE.CatmullRomCurve3([at,av,ve,sl,aoUp,aoTop,aoEnd]);
        L('Atrium kiri',at.clone().add(V(.5,.15,0)));L('Ventrikel kiri',ve.clone().add(V(.15,-.4,.2)));L('Vena pulmonalis',inR.clone().add(V(.35,.1,0)));L('Aorta',aoTop.clone().add(V(0,.15,0)));
        /* penampang melintang skematis: dinding ventrikel kiri vs kanan */
        const sec=new THREE.Group();sec.position.set(1.45,.95,-2.2);sec.lookAt(0,1.4,0);g.add(sec);
        const lvS=new THREE.Shape();lvS.absarc(0,0,.27,0,Math.PI*2,false);const h=new THREE.Path();h.absarc(0,0,.15,0,Math.PI*2,true);lvS.holes.push(h);
        const rvS=new THREE.Shape();rvS.absarc(-.2,.0,.36,Math.PI*.42,Math.PI*1.58,false);rvS.absarc(-.2,.0,.31,Math.PI*1.58,Math.PI*.42,true);
        const ex={depth:.06,bevelEnabled:false,curveSegments:32};const mus=new THREE.MeshStandardMaterial({color:lin(0x9c3a3a),roughness:.6});
        const lv=new THREE.Mesh(new THREE.ExtrudeGeometry(lvS,ex),mus);sec.add(lv);ctx.pick(lv,'dinding_vki');const rv=new THREE.Mesh(new THREE.ExtrudeGeometry(rvS,ex),mus);rv.position.x=-.12;sec.add(rv);ctx.pick(rv,'dinding_vki');
        const t=textPlane(['Penampang melintang (skematis)','kiri: VKa tipis · kanan: VKi tebal'],{w:768,h:150,ww:.6,fs:34,fs2:26});t.position.set(-.1,.42,0);sec.add(t);ctx.pick(t,'dinding_vki')}
      LA=curA.getLength();LB=curB.getLength();LC=curC.getLength();
      for(const [k,nm,off] of[[S.av,S.avN,S.tagOff[0]],[S.sl,S.slN,S.tagOff[1]]]){const tp=textPlane([nm,''],{w:512,h:140,ww:.4,fs:38,fs2:30});tp.position.copy(c[k].c).add(off);tp.lookAt(0,1.6,0);g.add(tp);valveTag[k]=tp;ctx.pick(tp,k)}
      Object.assign(vps[1],{x:at.x-.05,z:at.z+.05,headY:at.y,yaw:Math.atan2(-(av.x-at.x),-(av.z-at.z))});Object.assign(vps[2],{x:ve.x,z:ve.z+.05,headY:ve.y,yaw:Math.atan2(-(sl.x-ve.x),-(sl.z-ve.z))});
      flow.visible=true;st.loaded=true;st.msg='';K.draw()}});
  function recolor(){const conv=HJ.settings.bloodColor==='conv'&&side==='right',col=conv?0x2b4fa8:S.col;for(const k of S.main)if(mats[k])mats[k].color.copy(lin(col));if(mats.vci)mats.vci.color.copy(lin(col));
    for(let i=0;i<NF;i++)flow.setColorAt(i,bloodCol(S.sat>.9?HJ.phys.sao2:HJ.phys.svo2,C));flow.instanceColor.needsUpdate=true}
  for(let i=0;i<NF;i++)flow.setColorAt(i,bloodCol(S.sat>.9?HJ.phys.sao2:HJ.phys.svo2,C));
  let hl=null;
  const ui=sceneUI(ctx,{id:S.id,n:S.n,title:S.title,intro:[],next:S.next,
    extra:()=>[K.row({t:'Lambat 0,25×',fn:()=>{HJ.vis.speed=.25;K.draw()}},{t:'0,5×',fn:()=>{HJ.vis.speed=.5;K.draw()}},{t:'Normal 1×',fn:()=>{HJ.vis.speed=1;K.draw()}},{t:HJ.paused?'Lanjut':'Jeda',fn:()=>{HJ.paused=!HJ.paused;K.draw()}}),
      K.row({t:'Label: '+(HJ.settings.labels?'tampil':'sembunyi'),fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}},...(side==='right'?[{t:'Warna: '+(HJ.settings.bloodColor==='conv'?'konvensi biru':'realistis'),fn:()=>{HJ.settings.bloodColor=HJ.settings.bloodColor==='conv'?'real':'conv';HJ.saveSettings();recolor();K.draw()}}]:[]))]});
  const baseView=ui.view;
  ui.view=()=>{const v=baseView();if(!ui.st.sel){v.body=[st.loaded?`Model BodyParts3D (cetakan rongga = volume darah) diperbesar ±19×. ${S.title} ditonjolkan; sisi lain dipudarkan.`:st.msg,
      `Jalur: ${S.path}. Titik merah = penanda aliran darah (tidak sesuai skala).`,
      ...(side==='left'?['Darah di sisi kiri kaya O₂ (merah terang). Ventrikel kiri memompa ke seluruh tubuh dengan tekanan jauh lebih tinggi daripada ventrikel kanan, sehingga dindingnya jauh lebih tebal (lihat penampang di kanan).']:[]),
      `·Denyut ${HJ.phys.hr} kali/menit; animasi ${String(HJ.vis.speed).replace('.',',')}× (tampilan, bukan aliran klinis). S1 saat katup AV menutup, S2 saat katup semilunar menutup.`,...v.body.filter(b=>b[0]==='✓')]}return v};
  const tmp=V();let lastAV=1,lastSL=0;
  function applyScale(k,s){const arr=st.parts&&st.parts[k];if(!arr)return;for(const me of arr){const c=me.userData.c,p0=me.userData.p0;me.scale.copy(me.userData.s0).multiplyScalar(s);me.position.copy(c).add(tmp.copy(p0).sub(c).multiplyScalar(s))}}
  return{ambient:'heart',spawn:vps[0],place:S.title+' · model diperbesar ±19×',view:()=>ui.view(),onPick:ui.onPick,highlight:k=>{hl=k},
    status:()=>st.ph?`${st.ph.n} · ${S.avN.replace('Katup ','')} ${st.ph.av?'TERBUKA':'TERTUTUP'} · ${S.slN.replace('Katup ','')} ${st.ph.sl?'TERBUKA':'TERTUTUP'} · HR ${HJ.phys.hr}`:st.msg,
    onVis:()=>{for(const k of S.main)if(mats[k]){const o=Math.min(.92,HJ.vis.opacity);mats[k].opacity=o;mats[k].transparent=o<1;mats[k].depthWrite=o>.9}},
    update(dt,sdt,t){if(!st.loaded)return;const T=60/HJ.phys.hr;st.phi=(st.phi+sdt/T)%1;const ph=cycle(st.phi,T);st.ph=ph;
      const insideNow=HJ.spawnNow&&HJ.spawnNow!==vps[0];const amp=(insideNow||HJ.settings.reduceMotion)?.3:1;
      for(const k of['ventrikel_kanan','ventrikel_kiri'])applyScale(k,1-.1*amp*(1-ph.ven));for(const k of['atrium_kanan','atrium_kiri'])applyScale(k,1-.07*amp*ph.atr);applyScale('otot_papilaris',1-.08*amp*(1-ph.ven));
      const sp=Math.min(1,dt*14*Math.max(.25,HJ.vis.speed));st.tri+=((ph.av?.45:1)-st.tri)*sp;st.pul+=((ph.sl?.45:1)-st.pul)*sp;
      applyScale(S.av,st.tri);applyScale(S.sl,st.pul);
      if(lastAV&&!ph.av){HJ.audio.heart('S1',st.c[S.av].c.clone().applyMatrix4(hg.matrixWorld));HJ.audio.pulse()}
      if(lastSL&&!ph.sl)HJ.audio.heart('S2',st.c[S.sl].c.clone().applyMatrix4(hg.matrixWorld));lastAV=ph.av;lastSL=ph.sl;
      for(const [k,open] of[[S.av,ph.av],[S.sl,ph.sl]]){const tg=valveTag[k];if(tg&&tg.userData.o!==open){tg.userData.o=open;tg.userData.redraw([k===S.av?S.avN:S.slN,open?'TERBUKA':'TERTUTUP'],{border:open?'#4fd18b':'#ff8a73',sub:open?'#8fe3b9':'#ffab97'})}
        const m=mats[k];if(m){const p=hl===k?.5+.5*Math.sin(t*6):0;m.emissive.setRGB(.35*p,.3*p,0)}}
      hg.updateMatrixWorld();const mw=hg.matrixWorld,spd=(HJ.settings.reduceMotion?.5:1)*sdt;
      for(let i=0;i<NF;i++){const p=pts[i];let pos;
        if(p.seg===0){p.u+=spd*.35/(p.b?LB:LA);if(p.u>=1){p.seg=1;p.u=0}pos=(p.b?curB:curA).getPoint(Math.min(1,p.u))}
        else{const nC=curC.points.length-1,gA=1/nC,gS=3/nC;let v=.25;if(p.u<gA)v=ph.av?.7:.12;else if(p.u<gS)v=ph.sl?1.6:(ph.av?.3:.05);else v=.9;
          let nu=p.u+spd*v/LC;if(p.u<gA&&nu>=gA&&!ph.av)nu=gA-.004-rnd()*.01;if(p.u<gS&&nu>=gS&&!ph.sl)nu=gS-.004-rnd()*.02;p.u=nu;
          if(p.u>=1){p.seg=0;p.u=0;p.b=rnd()<.4?1:0}pos=curC.getPoint(Math.min(1,p.u))}
        tmp.copy(pos).add(p.j).applyMatrix4(mw);p.ro+=sdt*2;D.position.copy(tmp);D.rotation.set(p.ro,p.ro*.7,0);D.scale.setScalar(1);D.updateMatrix();flow.setMatrixAt(i,D.matrix)}
      flow.instanceMatrix.needsUpdate=true}}}}}
HJ.registerScene('bo-rheart',heartScene('right'));
HJ.registerScene('bo-lheart',heartScene('left'));

/* ======================================================================
   SCENE 04 — OKSIGENASI DI KAPILER PARU (di dalam alveolus)
   ====================================================================== */
HJ.registerScene('bo-lung',{journey:'J01',title:'Kapiler paru',build(ctx){
  const g=ctx.group,K=HJ.K,q=HJ.q();
  HJ.setLights({sky:0xfff0f0,ground:0x5a2a30,hemi:.85,key:0xffffff,dir:.6,dir2:.3,keyPos:[1,4,2],bg:0x2a1217,fog:[0x2a1217,.06]});
  const tT=tissueTexture('#e8b9bb','#c98d93',512,512,.018);tT.wrapS=tT.wrapT=THREE.RepeatWrapping;tT.repeat.set(4,4);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(7,48,24,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({map:tT,bumpMap:tT,bumpScale:.05,roughness:.75,side:THREE.BackSide}));dome.position.set(0,0,-1);g.add(dome);ctx.pick(dome,'alveolus');
  const floorT=tT.clone();floorT.needsUpdate=true;floorT.repeat.set(3,3);ctx.own(floorT);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(7,48),new THREE.MeshStandardMaterial({map:floorT,bumpMap:floorT,bumpScale:.05,roughness:.75}));floor.rotation.x=-Math.PI/2;floor.position.z=-1;g.add(floor);ctx.pick(floor,'alveolus');
  /* jaringan kapiler di dinding alveolus (punggung-punggung) */
  const capM=new THREE.MeshStandardMaterial({color:lin(0xb5434c),roughness:.6});
  for(let i=0;i<10;i++){const a0=rnd()*Math.PI*2,e0=.15+rnd()*.9,ps=[];for(let k=0;k<6;k++){const a=a0+k*.22+(rnd()-.5)*.1,e=Math.min(1.45,e0+(rnd()-.5)*.3);ps.push(V(Math.cos(a)*Math.cos(e)*6.9,Math.sin(e)*6.9,-1+Math.sin(a)*Math.cos(e)*6.9))}
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps),40,.14,8,false),capM))}
  for(let i=0;i<7;i++){const a=(i/7)*Math.PI*2+.3,ps=[];for(let k=0;k<5;k++){const r=2.2+k*1.1;ps.push(V(Math.cos(a+k*.15)*r,.02,-1+Math.sin(a+k*.15)*r))}g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps),30,.13,8,false),capM))}
  /* kapiler utama terpotong (belahan belakang) + lapisan membran respirasi */
  const CY=.5,CZ=-1.15,LEN=9,r0=.42;const cap=new THREE.Group();cap.position.set(0,CY,CZ);g.add(cap);
  const half=(r,mat)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,LEN,40,1,true,Math.PI/2,Math.PI),mat);m.rotation.z=Math.PI/2;cap.add(m);return m};
  const endoT=endotheliumTexture('#c9777a','#8c3d44','#7a3448',512,256,40);endoT.wrapS=endoT.wrapT=THREE.RepeatWrapping;endoT.center.set(.5,.5);endoT.rotation=Math.PI/2;endoT.repeat.set(6,1);
  const lumen=half(r0,new THREE.MeshStandardMaterial({map:endoT,roughness:.6,side:THREE.BackSide}));ctx.pick(lumen,'kapiler');
  const layers=[[.45,0xc9777a,'Endotel kapiler'],[.47,0xe6c987,'Membran basal (menyatu)'],[.50,0xf2cccc,'Epitel alveolus (sel tipe I)']];
  layers.forEach(([r,c],i)=>{const m=half(r,new THREE.MeshStandardMaterial({color:lin(c),roughness:.7,side:i===2?THREE.FrontSide:THREE.DoubleSide}));ctx.pick(m,'membran')});
  /* tepi potongan: pita berlapis (penampang membran), atas & bawah */
  let rr=r0;layers.forEach(([r,c])=>{for(const s of[1,-1]){const b=new THREE.Mesh(new THREE.PlaneGeometry(LEN,r-rr),new THREE.MeshStandardMaterial({color:lin(c),roughness:.7,side:THREE.DoubleSide,emissive:lin(c),emissiveIntensity:.25}));b.position.set(0,s*(rr+r)/2,0);cap.add(b);ctx.pick(b,'membran')}rr=r});
  const memTag=textPlane(['ⓘ Membran respirasi ±0,5 µm','endotel · membran basal · epitel tipe I'],{w:768,h:150,ww:.62,fs:36,fs2:26});memTag.position.set(-1.6,CY+.82,CZ+.05);memTag.lookAt(0,1.6,0);g.add(memTag);ctx.pick(memTag,'membran');
  ctx.label('Ruang udara alveolus',V(1.8,2.4,-2.6),g,.05);ctx.label('Lumen kapiler paru',V(2.3,CY-.05,CZ+.1),g,.04);ctx.label('Membran respirasi',V(-.2,CY+.62,CZ+.05),g,.035);
  /* eritrosit di kapiler: berubah bentuk, saturasi naik sepanjang kapiler */
  const NR=9,rg=rbcGeometry(24,14);const rm=new THREE.MeshStandardMaterial({roughness:.42,emissive:lin(0x140203)});const rbc=new THREE.InstancedMesh(rg,rm,NR);rbc.frustumCulled=false;cap.add(rbc);ctx.pick(rbc,'eritrosit_paru');
  const rx=[];for(let i=0;i<NR;i++)rx.push(-LEN/2+i*LEN/NR+rnd()*.2);
  const SV=()=>HJ.phys.svo2,SA=()=>HJ.phys.sao2;const satAt=x=>SV()+(SA()-SV())*(1-Math.exp(-(x+LEN/2)/(LEN/9)));
  /* molekul O2 dan CO2 (instancing) */
  const NO=Math.round(48*q.mol),NC=Math.round(24*q.mol);
  const o2=new THREE.InstancedMesh(o2Geometry(.035),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,emissive:lin(0x220000)}),NO);o2.frustumCulled=false;g.add(o2);ctx.pick(o2,'o2');
  const co2=new THREE.InstancedMesh(co2Geometry(.033),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35}),NC);co2.frustumCulled=false;g.add(co2);ctx.pick(co2,'co2');
  const air=()=>V((rnd()-.5)*8,1.1+rnd()*2.3,-4.2+rnd()*3.2);
  const om=[];for(let i=0;i<NO;i++)om.push({p:air(),v:V(),s:0,tg:null,ri:0,ro:rnd()*6});
  const cm=[];for(let i=0;i<NC;i++)cm.push({p:air(),s:0,ro:rnd()*6,life:rnd()*6});
  let breath=0;
  /* panah misi arah difusi */
  const aIn=arrow(0x46e6ff),aOut=arrow(0x46e6ff);aIn.rotation.z=Math.PI;aIn.position.set(-1.15,1.45,CZ+.25);aOut.position.set(1.15,1.45,CZ+.25);g.add(aIn,aOut);
  aIn.children.forEach(m=>ctx.pick(m,'dir:o2in'));aOut.children.forEach(m=>ctx.pick(m,'dir:o2out'));
  const tA=textPlane(['Panah A ↓'],{w:256,h:80,ww:.24,fs:32,pad:52}),tB=textPlane(['Panah B ↑'],{w:256,h:80,ww:.24,fs:32,pad:52});tA.position.set(-1.15,1.95,CZ+.25);tB.position.set(1.15,1.95,CZ+.25);g.add(tA,tB);
  ctx.names['dir:o2in']='Panah A (alveolus → darah)';ctx.names['dir:o2out']='Panah B (darah → alveolus)';
  /* inspeksi hemoglobin: 2α + 2β, 4 heme, pengikatan kooperatif */
  const hb=new THREE.Group();hb.position.set(-.5,1.4,-.75);hb.visible=false;g.add(hb);let hbN=0,hbT=0;const hbO=[];
  {const cols=[0xd46a7a,0xd46a7a,0x9a6ad4,0x9a6ad4],pos=[V(-.07,.06,.05),V(.07,-.06,.05),V(.07,.06,-.05),V(-.07,-.06,-.05)];
    pos.forEach((p,i)=>{const s=new THREE.Mesh(blobGeometry(.085,2,.25,4,1,1,1,i*3),new THREE.MeshStandardMaterial({color:lin(cols[i]),roughness:.6,transparent:true,opacity:.88}));s.position.copy(p);hb.add(s);ctx.pick(s,'hb');
      const h=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.008,16),new THREE.MeshStandardMaterial({color:lin(0x5a1010),emissive:lin(0x300000)}));h.position.copy(p).multiplyScalar(1.6);h.lookAt(0,0,0);h.rotateX(Math.PI/2);hb.add(h);
      const o=new THREE.Mesh(o2Geometry(.018),new THREE.MeshStandardMaterial({vertexColors:true}));o.position.copy(p).multiplyScalar(2.05);o.visible=false;hb.add(o);hbO.push(o)});
    ctx.label('Hemoglobin (skematis): α = merah muda, β = ungu',V(-.5,1.63,-.75),g,.025)}
  const hbView=()=>({tag:'Smart hotspot · Hemoglobin',title:`Hemoglobin · O₂ terikat ${hbN}/4`,body:[INFO().hb[1],'·'+INFO().hb[2],'·Sumber: '+INFO().hb[3]],
    opts:[K.row({t:'Ikat O₂ (kooperatif)',fn:()=>{hbT=1;K.draw()}},{t:'Lepas semua',fn:()=>{hbN=0;hbT=0;hbO.forEach(o=>o.visible=false);K.draw()}}),{t:'Tutup',fn:()=>{hb.visible=false;ui.st.sel=null;K.draw()}}]});
  let rbcSel=null;
  const vps=[{name:'Tepi kapiler',x:0,z:0,yaw:0,pitch:-.42},{name:'Dekat membran',x:-.55,z:-.55,yaw:0},{name:'Tengah alveolus',x:.3,z:1.6,yaw:0}];ctx.viewpoints=vps;tpMarkers(ctx,vps,0);
  let hl=null;
  const ui=sceneUI(ctx,{id:'bo-lung',n:'04',title:'Oksigenasi di kapiler paru',
    intro:['Anda berdiri di dalam alveolus (diperbesar ±100.000×). Dinding di depan dipotong untuk memperlihatkan kapiler paru dan membran respirasi.',
      `• PO₂ alveolus ±104 mmHg; darah datang PO₂ ±40 mmHg, PCO₂ ±45 mmHg; PCO₂ alveolus ±40 mmHg. O₂ masuk ke darah, CO₂ keluar ke alveolus.`,
      `• Saturasi Hb naik dari ±${Math.round(HJ.phys.svo2*100)}% ke ±${Math.round(HJ.phys.sao2*100)}% (warna merah gelap → merah terang). Ketuk eritrosit untuk melihat kandungan O₂-nya.`,
      '·Molekul diperbesar jutaan kali; jumlah molekul simbolik. Pewarnaan molekul mengikuti konvensi kimia (O merah, C abu-abu).'],
    next:{id:'bo-lheart',label:'Lanjut: kembali ke jantung kiri',text:['Darah kaya O₂ kembali ke jantung…','kapiler paru → venula → vena pulmonalis → atrium kiri']},
    extra:()=>[K.row({t:'🌬 Tarik napas',fn:()=>{breath=1;K.draw()}},{t:'Lihat hemoglobin',fn:()=>{hb.visible=true;ui.st.sel='hb';K.draw()}},{t:'Label',fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}})],
    pick:(k,h)=>{if(k==='eritrosit_paru'&&h&&h.instanceId!==undefined){rbcSel=h.instanceId;ui.st.sel='rbcx';K.draw();return true}if(k==='hb'){hb.visible=true;ui.st.sel='hb';K.draw();return true}return false}});
  const baseView=ui.view;ui.view=()=>{if(ui.st.sel==='hb')return hbView();
    if(ui.st.sel==='rbcx'){const x=rx[rbcSel],s=satAt(x),pos=Math.round((x+LEN/2)/LEN*100);const cao=HJ.cao2Bound(HJ.phys.hb,s);
      return{tag:'Smart hotspot · eritrosit terpilih',title:`Saturasi Hb ±${Math.round(s*100)}%`,body:[`Posisi: ${pos}% panjang kapiler (aliran dari kiri ke kanan). Saturasi meningkat cepat di awal kapiler lalu mendatar mendekati ${Math.round(SA()*100)}%.`,
        `CaO₂-bound = 1,34 × Hb ${HJ.phys.hb} g/dL × ${HJ.num(s,2)} = ${HJ.num(cao)} mL O₂/dL darah.`,'·Satuan: mL O₂ per dL darah. O₂ terlarut di plasma tidak dihitung. Ubah Hb/SaO₂ di Pusat Kendali Fisiologi (tombol Jeda/Kendali).','·Sumber: '+HJ.REFS.R5+'; '+HJ.REFS.R6],
        opts:[{t:'Tutup',fn:()=>{ui.st.sel=null;K.draw()}}]}}
    return baseView()};
  const head=V(),tmp=V(),rwp=V();
  return{ambient:'lung',spawn:vps[0],place:'Alveolus & kapiler paru · skala ×100.000',view:()=>ui.view(),onPick:ui.onPick,highlight:k=>{hl=k},
    status:()=>`${HJ.patho==='hipoks'?'Sebagian alveolus berisi cairan · PaO₂ keluar ±55 mmHg':'PO₂ alveolus 104 · darah masuk 40 mmHg'} | SaO₂ ${Math.round(SV()*100)}% → ${Math.round(SA()*100)}% · CaO₂-bound keluar ${HJ.num(HJ.cao2Bound())} mL/dL`,
    update(dt,sdt,t){const task=HJ.T&&HJ.T.active?HJ.T.list[HJ.T.i]:null;const sd=!!(task&&task.type==='dir');aIn.visible=aOut.visible=tA.visible=tB.visible=sd;
      const pulse=.5+.5*Math.sin(t*5);aIn.userData.mat.emissiveIntensity=hl==='dir:o2in'?.4+.6*pulse:.5;
      const v=(HJ.settings.reduceMotion?.4:1)*.9*sdt;rbc.visible=HJ.vis.rbc;
      for(let i=0;i<NR;i++){rx[i]+=v;if(rx[i]>LEN/2)rx[i]-=LEN;D.position.set(rx[i],0,0);D.rotation.set(0,0,Math.PI/2);D.scale.set(.6,1.25,.6);D.updateMatrix();rbc.setMatrixAt(i,D.matrix);rbc.setColorAt(i,bloodCol(satAt(rx[i]),C))}
      rbc.instanceMatrix.needsUpdate=true;rbc.instanceColor.needsUpdate=true;
      const lumenEmis=hl==='membran'?.3*pulse:0;layers.forEach(()=>{});cap.children.forEach(m=>{if(m.material&&m.material.emissive&&m!==lumen&&m!==rbc)m.material.emissiveIntensity=.25+lumenEmis*2});
      K.cam.getWorldPosition(head);breath=Math.max(0,breath-dt*.5);
      /* O2: melayang → turun ke membran → masuk ke eritrosit terdekat → muncul lagi di udara */
      for(let i=0;i<NO;i++){const o=om[i];
        if(o.s===0){o.v.x+=(rnd()-.5)*.6*sdt;o.v.y+=(rnd()-.5)*.6*sdt;o.v.z+=(rnd()-.5)*.6*sdt;o.v.multiplyScalar(.98);o.p.addScaledVector(o.v,sdt*2);if(breath>0)o.p.z+=sdt*.6*breath;
          if(o.p.y<1.1)o.v.y+=.05;if(o.p.y>3.4)o.v.y-=.05;if(Math.abs(o.p.x)>4.2)o.v.x*=-1;if(o.p.z<-4.4||o.p.z>-.6)o.v.z*=-1;
          if(rnd()<sdt*.12){o.s=1;o.tg=V((rnd()-.5)*(LEN-1),CY+.5,CZ-.12+(rnd()-.5)*.15)}}
        else if(o.s===1){tmp.copy(o.tg).sub(o.p);const d=tmp.length();o.p.addScaledVector(tmp.normalize(),Math.min(d,sdt*.9));if(d<.03){o.s=2;let best=0,bd=1e9;for(let k=0;k<NR;k++){const dd=Math.abs(rx[k]-o.p.x);if(dd<bd&&rx[k]<o.p.x+1.5){bd=dd;best=k}}o.ri=best}}
        else{rwp.set(rx[o.ri],CY,CZ);tmp.copy(rwp).sub(o.p);const d=tmp.length();o.p.addScaledVector(tmp.normalize(),Math.min(d,sdt*.8));if(d<.12){o.p.copy(air());o.p.y=3.2;o.s=0;o.v.set(0,0,0)}}
        if(o.p.distanceTo(head)<.35)o.p.y+=.4;o.ro+=sdt;D.position.copy(o.p);D.rotation.set(o.ro,o.ro*.6,0);D.scale.setScalar(1);D.updateMatrix();o2.setMatrixAt(i,D.matrix)}
      o2.instanceMatrix.needsUpdate=true;
      /* CO2: keluar dari eritrosit di awal kapiler → menembus membran → ke udara → dihembuskan */
      for(let i=0;i<NC;i++){const c=cm[i];c.life+=sdt;
        if(c.s===0){if(c.life>6||breath>.6&&rnd()<.3){c.s=1;const k=Math.floor(rnd()*NR);c.p.set(Math.min(rx[k],-1),CY,CZ);c.life=0}}
        else if(c.s===1){c.p.y+=sdt*.35;c.p.z+=sdt*.05;if(c.p.y>CY+.55){c.s=2;c.life=0}}
        else{c.p.x+=(rnd()-.5)*sdt*.8;c.p.y+=sdt*(.25+breath*.6);c.p.z+=sdt*(.1+breath*.8);if(c.p.y>3.4||c.life>8){c.s=0;c.life=0;c.p.set(0,-5,0)}}
        c.ro+=sdt;D.position.copy(c.s===0?V(0,-5,0):c.p);D.rotation.set(c.ro,c.ro*.4,0);D.scale.setScalar(1);D.updateMatrix();co2.setMatrixAt(i,D.matrix)}
      co2.instanceMatrix.needsUpdate=true;
      if(hb.visible){hb.rotation.y+=dt*.4;if(hbT>0&&hbN<4){hbT+=dt;const need=[1.6,.9,.5,.3][hbN];if(hbT>need){hbO[hbN].visible=true;hbN++;hbT=1e-3;K.draw();if(hbN>=4)hbT=0}}}}}}});
HJ.BO_UI={sceneUI,tpMarkers,arrow,bloodCol,cycle};
})();
