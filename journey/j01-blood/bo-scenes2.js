/* The Blood Odyssey — Scene 06 (sirkulasi sistemik), 07 (pertukaran di kapiler jaringan), 08 (kembali ke atrium kanan). */
(function(){
const {V,lin,merge,rbcGeometry,blobGeometry,o2Geometry,co2Geometry,endotheliumTexture,tissueTexture,textPlane,canvasTex,rnd}=HJBio;
const {sceneUI,tpMarkers,arrow,bloodCol,cycle}=HJ.BO_UI;
const INFO=()=>HJ.BO_INFO;const D=new THREE.Object3D(),C=new THREE.Color();
const F='Inter,system-ui,sans-serif';

/* ======================================================================
   SCENE 06 — SIRKULASI SISTEMIK: aorta → arteri → arteriol → kapiler → venula → vena
   ====================================================================== */
HJ.registerScene('bo-sys',{journey:'J01',title:'Sirkulasi sistemik',build(ctx){
  const g=ctx.group,K=HJ.K,q=HJ.q();
  HJ.setLights({sky:0xffe8e0,ground:0x2a0a0c,hemi:.85,key:0xffffff,dir:.9,dir2:.35,keyPos:[0,4,3],bg:0x0b0406,fog:[0x0b0406,.04]});
  const back=new THREE.Mesh(new THREE.SphereGeometry(11,32,16),new THREE.MeshBasicMaterial({map:tissueTexture('#24080b','#3a1016',256,256,.03),side:THREE.BackSide}));g.add(back);
  const pad=new THREE.Mesh(new THREE.RingGeometry(.35,.42,48),new THREE.MeshBasicMaterial({color:0x46e6ff,transparent:true,opacity:.5,side:THREE.DoubleSide}));pad.rotation.x=-Math.PI/2;pad.position.y=.01;g.add(pad);
  const Z=-3.4,P=(x,y,dz=0)=>V(x,y,Z+dz);
  /* semua tabung & cincin digabung per kunci (1 draw call per jenis pembuluh) */
  const bins={};const mat=(c,e)=>({c,e:e===undefined?0x1a0204:e});const bin=(key,geo,m,mx)=>{(bins[key]=bins[key]||{e:m.e,list:[]}).list.push({g:geo,color:m.c,m:mx})};
  const mA=mat(0xb3141c,0x2a0305),mC=mat(0x8a1a26),mV=mat(0x5e0f17),ringM=mat(0xc98a7a,0);
  const tube=(pts,r,m,key)=>{const cv=new THREE.CatmullRomCurve3(pts);bin(key,new THREE.TubeGeometry(cv,Math.max(20,pts.length*14),r,12,false),m);return cv};
  tube([P(-4.4,2.75,-.3),P(-3.5,2.3),P(-2.6,1.85)],.3,mA,'aorta_s');
  tube([P(-2.6,1.85),P(-1.95,1.7,.05),P(-1.3,1.6)],.14,mA,'arteri_s');
  const ys=[2.05,1.6,1.15],paths=[];
  ys.forEach((y,k)=>{const aP=[P(-1.3,1.6),P(-.95,(1.6+y)/2,.05),P(-.55,y)];const cv=tube(aP,.055,mA,'arteriol_s');
    for(let i=1;i<=6;i++){const p=cv.getPoint(i/7);D.position.copy(p);D.scale.setScalar(1);D.lookAt(cv.getPoint(Math.min(1,i/7+.02)));D.updateMatrix();bin('arteriol_s',new THREE.TorusGeometry(.062,.011,6,20),ringM,D.matrix.clone())}
    const cP=[P(-.55,y),P(-.3,y+.12,.12),P(-.05,y-.1,-.1),P(.2,y+.1,.1),P(.55,y)];tube(cP,.024,mC,'kapiler_s');
    tube([P(-.55,y),P(-.25,y-.14,-.12),P(.05,y+.12,.1),P(.3,y-.12,-.05),P(.55,y)],.022,mC,'kapiler_s');
    const vP=[P(.55,y),P(.95,(1.6+y)/2,-.05),P(1.3,1.6)];tube(vP,.07,mV,'venula_s');
    paths.push([P(-4.4,2.75,-.3),P(-3.5,2.3),P(-2.6,1.85),P(-1.95,1.7,.05),P(-1.3,1.6),...aP.slice(1),...cP.slice(1),...vP.slice(1),P(2.1,1.72),P(2.9,2.05),P(4.4,2.7,-.3)])});
  for(let i=0;i<10;i++){const y=1.1+rnd()*1.0,x=-.4+rnd()*.8;tube([P(x,y),P(x+.15,y+(rnd()-.5)*.4,(rnd()-.5)*.2),P(x+.3,y+(rnd()-.5)*.3)],.018,mC,'kapiler_s')}
  tube([P(1.3,1.6),P(2.1,1.72),P(2.9,2.05),P(4.4,2.7,-.3)],.22,mV,'vena_s');
  for(const [key,b] of Object.entries(bins)){const m=new THREE.Mesh(merge(b.list),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,emissive:lin(b.e)}));g.add(m);ctx.pick(m,key)}
  /* batas segmen pada tiap jalur (indeks titik) → kecepatan relatif (kualitatif): kapiler paling lambat */
  const curves=paths.map(p=>new THREE.CatmullRomCurve3(p));const lens=curves.map(c=>c.getLength());const nP=paths[0].length-1;
  const segAt=u=>{const i=u*nP;return i<2?'aorta':i<4?'arteri':i<6?'arteriol':i<10?'kapiler':i<12?'venula':'vena'};
  const SPEED={aorta:1.1,arteri:.95,arteriol:.55,kapiler:.12,venula:.3,vena:.5};
  const NF=Math.round(110*q.cells),fg=rbcGeometry(12,8);fg.scale(.07,.07,.07);const flow=new THREE.InstancedMesh(fg,new THREE.MeshStandardMaterial({roughness:.45,emissive:lin(0x220304)}),NF);flow.frustumCulled=false;g.add(flow);
  const pts=[];for(let i=0;i<NF;i++)pts.push({k:i%3,u:rnd(),ro:rnd()*6,j:V((rnd()-.5)*.05,(rnd()-.5)*.05,(rnd()-.5)*.05)});
  /* grafik tekanan (perkiraan, dewasa istirahat) */
  const chart=canvasTex(1024,420,(x,w,h)=>{x.fillStyle='rgba(4,20,24,.92)';x.fillRect(0,0,w,h);x.fillStyle='#bff1ec';x.font=`700 30px ${F}`;x.fillText('Tekanan darah sepanjang sirkulasi sistemik (mmHg, perkiraan)',24,40);
    const X0=70,X1=w-20,Y=v=>h-50-(v/130)*(h-110);x.strokeStyle='rgba(127,214,207,.25)';x.lineWidth=1;x.fillStyle='#7fd6cf';x.font=`500 18px ${F}`;for(const v of[0,40,80,120]){x.beginPath();x.moveTo(X0,Y(v));x.lineTo(X1,Y(v));x.stroke();x.fillText(v,24,Y(v)+6)}
    const segs=[['Aorta',0,.14],['Arteri',.14,.3],['Arteriol',.3,.46],['Kapiler',.46,.62],['Venula',.62,.74],['Vena',.74,.9],['V. kava',.9,1]];
    segs.forEach(([n,a,b],i)=>{x.fillStyle=i%2?'rgba(255,255,255,.03)':'rgba(255,255,255,.07)';x.fillRect(X0+a*(X1-X0),Y(130),(b-a)*(X1-X0),Y(0)-Y(130));x.fillStyle='#cfe9e6';x.font=`600 19px ${F}`;x.fillText(n,X0+a*(X1-X0)+6,h-22)});
    const key=[[0,93],[.14,90],[.3,85],[.46,35],[.62,18],[.74,12],[.9,6],[1,3]],m=u=>{for(let i=1;i<key.length;i++)if(u<=key[i][0]){const [a,va]=key[i-1],[b,vb]=key[i];return va+(vb-va)*(u-a)/(b-a)}return 3};
    x.strokeStyle='#ff6b6b';x.lineWidth=3;x.beginPath();for(let u=0;u<=.42;u+=.002){const amp=u<.3?20*(1-u/.3*.35):13*(1-(u-.3)/.12);const v=m(u)+amp*Math.sin(u*120);x.lineTo(X0+u*(X1-X0),Y(v))}x.stroke();
    x.strokeStyle='#bcdc12';x.lineWidth=4;x.beginPath();for(let u=0;u<=1;u+=.005)x.lineTo(X0+u*(X1-X0),Y(m(u)));x.stroke();
    x.fillStyle='#bcdc12';x.font=`600 19px ${F}`;x.fillText('— tekanan rata-rata',w-330,70);x.fillStyle='#ff6b6b';x.fillText('— denyut (sistol/diastol)',w-330,94)});
  const cm=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.03),new THREE.MeshBasicMaterial({map:chart,transparent:true}));cm.position.set(-.2,2.95,-3.9);cm.lookAt(0,1.6,0);g.add(cm);ctx.pick(cm,'hemodinamika');
  /* penampang pembuluh (skematis) */
  const xs=new THREE.Group();xs.position.set(-1.7,.95,-2.1);xs.lookAt(0,1.4,0);g.add(xs);
  const disc=(x,key,rings,sy,name)=>{const d=new THREE.Group();d.position.x=x;d.scale.y=sy||1;xs.add(d);rings.forEach(([a,b,c],i)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,40),new THREE.MeshStandardMaterial({color:lin(c),roughness:.7,side:THREE.DoubleSide}));m.position.z=i*.001;d.add(m);ctx.pick(m,key)});
    const t=textPlane([name],{w:384,h:80,ww:.22,fs:34,pad:54});t.position.set(x,-.19,0);xs.add(t);ctx.pick(t,key)};
  disc(-.39,'x_arteri',[[.11,.125,0xd9c3a5],[.065,.11,0xb9564f],[.055,.065,0xf0c0c0]],1,'Arteri');
  disc(-.13,'x_arteriol',[[.06,.068,0xd9c3a5],[.045,.06,0xb9564f],[.038,.045,0xf0c0c0]],1,'Arteriol');
  disc(.1,'x_kapiler',[[.026,.034,0xf0c0c0]],1,'Kapiler');
  disc(.36,'x_vena',[[.1,.125,0xd9c3a5],[.09,.1,0xb9564f],[.083,.09,0xf0c0c0]],.62,'Vena');
  const xt=textPlane(['Penampang pembuluh (skematis, tidak berskala)'],{w:768,h:80,ww:.62,fs:30,pad:52});xt.position.set(0,.2,0);xs.add(xt);
  const L=(t,p)=>ctx.label(t,p,g,.06);L('Aorta',P(-3.4,2.75));L('Arteri',P(-1.95,2.0));L('Arteriol',P(-.95,2.35));L('Jaring kapiler',P(0,2.45));L('Venula',P(.95,2.3));L('Vena',P(2.8,2.45));
  const vps=[{name:'Depan pohon pembuluh',x:0,z:0,yaw:0},{name:'Dekat kapiler',x:-.1,z:-2.2,yaw:0}];ctx.viewpoints=vps;tpMarkers(ctx,vps,0);
  const ui=sceneUI(ctx,{id:'bo-sys',n:'06',title:'Sirkulasi sistemik',
    intro:['Darah kaya O₂ keluar dari ventrikel kiri ke aorta, lalu bercabang ke arteri, arteriol, dan jaring kapiler jaringan, sebelum kembali lewat venula dan vena. Pohon pembuluh ini skematis (tidak berskala).',
      '• Perhatikan: titik darah cepat dan berdenyut di aorta-arteri, denyut teredam di arteriol, paling lambat di kapiler.','• Grafik di atas: tekanan turun paling tajam di arteriol. Ketuk grafik untuk penjelasan tekanan dan aliran.',
      '·Kecepatan dan nilai tekanan bersifat perkiraan untuk pembelajaran, bukan pengukuran klinis.'],
    next:{id:'bo-cell',label:'Lanjut: ke kapiler jaringan',text:['Masuk ke jaring kapiler…','skala diperkecil lagi: 1 m ≈ 10 µm']},
    extra:()=>[K.row({t:'Label: '+(HJ.settings.labels?'tampil':'sembunyi'),fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}},{t:'Tekanan & aliran',fn:()=>{ui.onPick('hemodinamika')}})]});
  let phi=0,hl=null;const arts=[];g.traverse(o=>{if(o.isMesh&&o.userData.key==='arteriol_s'&&o.material.emissive)arts.push(o)});
  return{ambient:'heart',spawn:vps[0],place:'Sirkulasi sistemik · skematis',view:ui.view,onPick:ui.onPick,highlight:k=>{hl=Array.isArray(k)?k[0]:k},
    status:()=>`Aliran: aorta → arteri → arteriol → kapiler → venula → vena · HR ${HJ.phys.hr}`,
    update(dt,sdt,t){const T=60/HJ.phys.hr;phi=(phi+sdt/T)%1;const ph=cycle(phi,T);const surge=ph.sl?1.6:.55;
      const s=(HJ.settings.reduceMotion?.5:1)*sdt;
      for(let i=0;i<NF;i++){const p=pts[i],sg=segAt(p.u);let v=SPEED[sg];if(sg==='aorta'||sg==='arteri')v*=surge;else if(sg==='arteriol')v*=.85+.15*surge;
        p.u+=s*v/lens[p.k]*3.2;if(p.u>=1){p.u=0;p.k=(p.k+1)%3}const pos=curves[p.k].getPoint(p.u);
        const SA=HJ.phys.sao2,SV=HJ.phys.svo2,sat=p.u<10/nP*.6?SA:p.u<10/nP?(SA-(SA-SV)*((p.u*nP-6)/4)):SV;flow.setColorAt(i,bloodCol(sat,C));
        p.ro+=sdt*2;D.position.copy(pos).add(p.j);D.rotation.set(p.ro,p.ro*.6,0);D.scale.setScalar(1);D.updateMatrix();flow.setMatrixAt(i,D.matrix)}
      flow.instanceMatrix.needsUpdate=true;flow.instanceColor.needsUpdate=true;
      const pl=.5+.5*Math.sin(t*5);arts.forEach(o=>{o.material.emissive.setRGB(hl==='arteriol_s'?.4*pl:.1,hl==='arteriol_s'?.3*pl:.01,.01)})}}}});

/* ======================================================================
   SCENE 07 — PERTUKARAN DI KAPILER JARINGAN (sel & mitokondria)
   ====================================================================== */
function cellGroup(r,withDetail){const c=new THREE.Group();
  const mem=new THREE.Mesh(blobGeometry(r,3,.1,2.5,1,.85,1,r*9),new THREE.MeshStandardMaterial({color:lin(0xe8a890),roughness:.6,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}));mem.renderOrder=2;c.add(mem);
  const nuc=new THREE.Mesh(blobGeometry(r*.32,2,.1,3,1,1,1,r),new THREE.MeshStandardMaterial({color:lin(0x6a4a9c),roughness:.5}));nuc.position.set(r*.15,r*.05,0);c.add(nuc);
  const mitos=[];const mg=blobGeometry(r*.17,2,.08,3,1,.42,.42,1);
  for(let i=0;i<(withDetail?6:5);i++){const a=i/5*Math.PI*2+.4,m=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({color:lin(0xd2763e),roughness:.45,emissive:lin(0x2a0c00)}));m.position.set(Math.cos(a)*r*.55,(rnd()-.5)*r*.4,Math.sin(a)*r*.5);m.rotation.set(rnd()*3,rnd()*3,rnd()*3);c.add(m);mitos.push(m)}
  return{c,mem,nuc,mitos}}
HJ.registerScene('bo-cell',{journey:'J01',title:'Kapiler jaringan',build(ctx){
  const g=ctx.group,K=HJ.K,q=HJ.q();
  HJ.setLights({sky:0xfff0e0,ground:0x3a2010,hemi:.85,key:0xffffff,dir:.65,dir2:.3,keyPos:[1,4,2],bg:0x1c0f0a,fog:[0x1c0f0a,.07]});
  const mT=tissueTexture('#7a4a32','#a06a48',512,512,.02);mT.wrapS=mT.wrapT=THREE.RepeatWrapping;mT.repeat.set(4,4);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(8,48),new THREE.MeshStandardMaterial({map:mT,bumpMap:mT,bumpScale:.05,roughness:.8}));floor.rotation.x=-Math.PI/2;floor.position.z=-1;g.add(floor);
  const colM=new THREE.MeshStandardMaterial({color:lin(0xe8d8b8),roughness:.7});
  for(let i=0;i<14;i++){const a=rnd()*6.28,ps=[];for(let k=0;k<4;k++)ps.push(V(Math.cos(a)*(1.5+k*1.2)+(rnd()-.5),.2+rnd()*2.6,-1.5+Math.sin(a)*(1.5+k*1.2)*.6-1));g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps),30,.025,6,false),colM))}
  const CY=.55,CZ=-1.15,LEN=9,r0=.42;const cap=new THREE.Group();cap.position.set(0,CY,CZ);g.add(cap);
  const half=(r,m)=>{const me=new THREE.Mesh(new THREE.CylinderGeometry(r,r,LEN,40,1,true,Math.PI/2,Math.PI),m);me.rotation.z=Math.PI/2;cap.add(me);return me};
  const eT=endotheliumTexture('#c9777a','#8c3d44','#7a3448',512,256,40);eT.wrapS=eT.wrapT=THREE.RepeatWrapping;eT.center.set(.5,.5);eT.rotation=Math.PI/2;eT.repeat.set(6,1);
  ctx.pick(half(r0,new THREE.MeshStandardMaterial({map:eT,roughness:.6,side:THREE.BackSide})),'kapiler_j');ctx.pick(half(.45,new THREE.MeshStandardMaterial({color:lin(0xe6c987),roughness:.7})),'kapiler_j');
  const col=new THREE.Mesh(new THREE.BoxGeometry(LEN,CY,.9),new THREE.MeshStandardMaterial({map:mT,roughness:.8}));col.position.set(0,CY/2,CZ-.95);g.add(col);
  ctx.label('Kapiler jaringan (dinding satu lapis endotel)',V(2.2,CY+.6,CZ+.1),g,.04);
  /* sel jaringan */
  const cells=[];for(const [x,y,z,r] of[[-2.4,1.05,-2.7,.75],[-.6,1.25,-3.1,.8],[1.2,1.1,-2.8,.75],[2.8,1.0,-2.2,.7],[-3.0,.9,-1.1,.6]]){const cg=cellGroup(r,false);cg.c.position.set(x,y,z);g.add(cg.c);ctx.pick(cg.nuc,'inti');cg.mitos.forEach(m=>ctx.pick(m,'mito'));cells.push(cg)}
  const st=textPlane(['ⓘ Sel jaringan'],{w:384,h:80,ww:.3,fs:34,pad:54});st.position.set(-.6,2.25,-3.0);st.lookAt(0,1.6,0);g.add(st);ctx.pick(st,'sel');
  ctx.label('Mitokondria (oranye) · inti (ungu)',V(1.2,2.0,-2.8),g,.045);
  /* sel diperbesar */
  const big=cellGroup(.34,true);big.c.position.set(-.55,1.45,-.85);big.c.visible=false;g.add(big.c);ctx.pick(big.nuc,'inti');big.mitos.forEach(m=>{m.scale.setScalar(1.3);ctx.pick(m,'mito')});
  big.mitos.forEach(m=>{for(let k=-2;k<=2;k++){const cr=new THREE.Mesh(new THREE.BoxGeometry(.006,.03,.03),new THREE.MeshStandardMaterial({color:lin(0xffd2a8)}));cr.position.set(k*.016,0,0);m.add(cr)}});
  const bigL=textPlane(['Sel diperbesar (skematis)','mitokondria dengan krista'],{w:512,h:150,ww:.36});bigL.position.set(0,.45,0);big.c.add(bigL);
  /* eritrosit: saturasi turun sepanjang kapiler */
  if(HJ.pathoVis&&HJ.pathoVis().sickle){const sg=HJ.sickleGeometry();const sm=new THREE.MeshStandardMaterial({color:lin(0x5a0f16),roughness:.45});[[-.45,.24,-.12,.3],[-.2,.22,-.2,-.4],[-.7,.2,-.22,1.1]].forEach(([x,y,z,r])=>{const m=new THREE.Mesh(sg,sm);m.position.set(x,y,z);m.rotation.set(r,r*.7,Math.PI/2);m.scale.set(.75,1.1,.75);cap.add(m);ctx.pick(m,'rbc_sabit')});
    ctx.label('Sel sabit tersangkut di dinding (vaso-oklusi parsial, skematis)',V(-.45,CY+.7,CZ+.1),g,.045)}
  const NR=9,rbc=new THREE.InstancedMesh(rbcGeometry(24,14),new THREE.MeshStandardMaterial({roughness:.42,emissive:lin(0x140203)}),NR);rbc.frustumCulled=false;cap.add(rbc);ctx.pick(rbc,'eritrosit_j');
  const rx=[];for(let i=0;i<NR;i++)rx.push(-LEN/2+i*LEN/NR);const SA=()=>HJ.phys.sao2,SV=()=>HJ.phys.svo2;const satAt=x=>SA()-(SA()-SV())*((x+LEN/2)/LEN);
  /* O2 keluar ke mitokondria; CO2 dari mitokondria ke darah */
  const NO=Math.round(40*q.mol),NC=Math.round(30*q.mol);
  const o2=new THREE.InstancedMesh(o2Geometry(.035),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,emissive:lin(0x220000)}),NO);o2.frustumCulled=false;g.add(o2);ctx.pick(o2,'o2j');
  const co2=new THREE.InstancedMesh(co2Geometry(.033),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35}),NC);co2.frustumCulled=false;g.add(co2);ctx.pick(co2,'co2j');
  const allM=cells.flatMap(c=>c.mitos);const wp=V();
  const mk=()=>({p:V(0,-5,0),s:0,tg:null,mi:0,ro:rnd()*6,w:rnd()*4});const om=[...Array(NO)].map(mk),cm=[...Array(NC)].map(mk);
  const aOut=arrow(0x46e6ff),aIn=arrow(0x46e6ff);aIn.rotation.z=Math.PI;aOut.position.set(-1.15,1.5,CZ-.1);aIn.position.set(1.15,1.5,CZ-.1);g.add(aOut,aIn);
  aOut.children.forEach(m=>ctx.pick(m,'dir:o2out'));aIn.children.forEach(m=>ctx.pick(m,'dir:o2in'));
  const tA=textPlane(['Panah A ↑'],{w:256,h:80,ww:.24,fs:32,pad:52}),tB=textPlane(['Panah B ↓'],{w:256,h:80,ww:.24,fs:32,pad:52});tA.position.set(-1.15,2.0,CZ-.1);tB.position.set(1.15,2.0,CZ-.1);g.add(tA,tB);
  ctx.names['dir:o2out']='Panah A (darah → sel)';ctx.names['dir:o2in']='Panah B (sel → darah)';
  const vps=[{name:'Tepi kapiler',x:0,z:0,yaw:0,pitch:-.35},{name:'Dekat sel',x:-.6,z:-1.9,yaw:0}];ctx.viewpoints=vps;tpMarkers(ctx,vps,0);
  let rbcSel=null,hl=null;
  const ui=sceneUI(ctx,{id:'bo-cell',n:'07',title:'Pertukaran di kapiler jaringan',
    intro:['Anda berada di ruang interstisial jaringan (diperbesar ±100.000×; sel jaringan diperkecil agar muat). Darah kaya O₂ mengalir di kapiler dari kiri ke kanan.',
      `• PO₂ darah arteri ±${HJ.phys.pao2||95} mmHg → cairan interstisial ±40 → dalam sel ±23 mmHg: O₂ keluar ke sel. CO₂ (±46 mmHg di sel) masuk ke darah (±40 mmHg).`,
      `• Saturasi Hb turun dari ±${Math.round(HJ.phys.sao2*100)}% ke ±${Math.round(HJ.phys.svo2*100)}% (saat istirahat). Ketuk eritrosit untuk melihat kandungan O₂-nya.`,
      '·Ukuran molekul diperbesar; jumlah molekul simbolik. Mitokondria menggunakan O₂ dan menghasilkan CO₂.'],
    next:{id:'bo-return',label:'Lanjut: kembali ke jantung',text:['Darah miskin O₂ meninggalkan jaringan…','kapiler → venula → vena']},
    extra:()=>[K.row({t:big.c.visible?'Tutup sel diperbesar':'🔍 Perbesar sel',fn:()=>{big.c.visible=!big.c.visible;K.draw()}},{t:'Label',fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}})],
    pick:(k,h)=>{if(k==='eritrosit_j'&&h&&h.instanceId!==undefined){rbcSel=h.instanceId;ui.st.sel='rbcx';K.draw();return true}return false}});
  const bv=ui.view;ui.view=()=>{if(ui.st.sel==='rbcx'){const x=rx[rbcSel],s=satAt(x),pos=Math.round((x+LEN/2)/LEN*100);return{tag:'Smart hotspot · eritrosit terpilih',title:`Saturasi Hb ±${Math.round(s*100)}%`,
      body:[`Posisi: ${pos}% panjang kapiler. Saturasi turun saat O₂ dilepas ke jaringan.`,`CaO₂-bound = 1,34 × Hb ${HJ.phys.hb} g/dL × ${HJ.num(s,2)} = ${HJ.num(HJ.cao2Bound(HJ.phys.hb,s))} mL O₂/dL darah.`,'·Penurunan saturasi digambarkan linier sepanjang kapiler (penyederhanaan). O₂ terlarut tidak dihitung.','·Sumber: '+HJ.REFS.R5],
      opts:[{t:'Tutup',fn:()=>{ui.st.sel=null;K.draw()}}]}}return bv()};
  return{ambient:'lung',spawn:vps[0],place:'Kapiler jaringan & sel · skala ×100.000',view:()=>ui.view(),onPick:ui.onPick,highlight:k=>{hl=Array.isArray(k)?k[0]:k},
    status:()=>`PO₂ darah ${HJ.phys.pao2||95} → interstisial 40 → sel 23 mmHg | SaO₂ ${Math.round(SA()*100)}% → SvO₂ ${Math.round(SV()*100)}%`,
    update(dt,sdt,t){const task=HJ.T&&HJ.T.active?HJ.T.list[HJ.T.i]:null;const sd=!!(task&&task.type==='dir');aOut.visible=aIn.visible=tA.visible=tB.visible=sd;
      if(task&&task.id==='ce-mito'&&HJ.run.mode==='guided')big.c.visible=true;
      const pl=.5+.5*Math.sin(t*5);aOut.userData.mat.emissiveIntensity=hl==='dir:o2out'?.4+.6*pl:.5;
      for(const m of allM.concat(big.mitos))m.material.emissive.setRGB(hl==='mito'?.5*pl:.16,hl==='mito'?.25*pl:.05,0);
      const v=(HJ.settings.reduceMotion?.4:1)*(HJ.patho==='sabit'?.5:.9)*sdt;rbc.visible=HJ.vis.rbc;
      for(let i=0;i<NR;i++){rx[i]+=v;if(rx[i]>LEN/2)rx[i]-=LEN;D.position.set(rx[i],0,0);D.rotation.set(0,0,Math.PI/2);D.scale.set(.6,1.25,.6);D.updateMatrix();rbc.setMatrixAt(i,D.matrix);rbc.setColorAt(i,bloodCol(satAt(rx[i]),C))}
      rbc.instanceMatrix.needsUpdate=true;rbc.instanceColor.needsUpdate=true;
      om.forEach((o,oi)=>{o.w-=sdt;if(o.s===0){if(o.w<=0){const k=Math.floor(rnd()*NR);o.p.set(rx[k],CY,CZ);o.s=1;o.tg=V(rx[k],CY+.47,CZ-.15);o.mi=Math.floor(rnd()*allM.length)}else o.p.set(0,-5,0)}
        else if(o.s===1){const d=o.tg.clone().sub(o.p);if(d.length()<.03)o.s=2;else o.p.addScaledVector(d.normalize(),Math.min(d.length(),sdt*.5))}
        else{allM[o.mi].getWorldPosition(wp);const d=wp.clone().sub(o.p);if(d.length()<.06){o.s=0;o.w=rnd()*3}else o.p.addScaledVector(d.normalize(),Math.min(d.length(),sdt*.7))}
        o.ro+=sdt;D.position.copy(o.p);D.rotation.set(o.ro,o.ro*.6,0);D.scale.setScalar(1);D.updateMatrix();o2.setMatrixAt(oi,D.matrix)});o2.instanceMatrix.needsUpdate=true;
      for(let i=0;i<NC;i++){const c=cm[i];c.w-=sdt;if(c.s===0){if(c.w<=0){c.mi=Math.floor(rnd()*allM.length);allM[c.mi].getWorldPosition(c.p);c.s=1;c.tg=V((rnd()-.5)*(LEN-2),CY+.47,CZ-.15)}else c.p.set(0,-5,0)}
        else if(c.s===1){const d=c.tg.clone().sub(c.p);if(d.length()<.03){c.s=2;c.tg=V(c.tg.x,CY,CZ)}else c.p.addScaledVector(d.normalize(),Math.min(d.length(),sdt*.6))}
        else{const d=c.tg.clone().sub(c.p);if(d.length()<.05){c.s=0;c.w=rnd()*3}else c.p.addScaledVector(d.normalize(),Math.min(d.length(),sdt*.4))}
        c.ro+=sdt;D.position.copy(c.p);D.rotation.set(c.ro,c.ro*.4,0);D.scale.setScalar(1);D.updateMatrix();co2.setMatrixAt(i,D.matrix)}co2.instanceMatrix.needsUpdate=true;
      if(big.c.visible)big.c.rotation.y+=dt*.3}}}});

/* ======================================================================
   SCENE 08 — KEMBALI KE ATRIUM KANAN: vena tungkai, katup vena, pompa otot betis
   ====================================================================== */
HJ.registerScene('bo-return',{journey:'J01',title:'Kembali ke jantung',build(ctx){
  const g=ctx.group,K=HJ.K,q=HJ.q();
  HJ.setLights({sky:0xffe4dc,ground:0x2a0808,hemi:.85,key:0xffffff,dir:.9,dir2:.4,keyPos:[1,4,3],bg:0x0d0405,fog:[0x0d0405,.05]});
  const back=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.MeshBasicMaterial({map:tissueTexture('#2a0709','#47101a',256,256,.03),side:THREE.BackSide}));g.add(back);
  const pad=new THREE.Mesh(new THREE.RingGeometry(.35,.42,48),new THREE.MeshBasicMaterial({color:0x46e6ff,transparent:true,opacity:.5,side:THREE.DoubleSide}));pad.rotation.x=-Math.PI/2;pad.position.y=.01;g.add(pad);
  const VX=0,VZ=-2.5,R=.42,H=3.4;const vein=new THREE.Group();vein.position.set(VX,0,VZ);g.add(vein);
  const eT=endotheliumTexture('#8a2a30','#5a161c','#5e1a2a',512,256,40);eT.wrapS=eT.wrapT=THREE.RepeatWrapping;eT.repeat.set(1,4);
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,40,1,true,Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({map:eT,roughness:.55,side:THREE.DoubleSide}));wall.position.y=H/2;vein.add(wall);ctx.pick(wall,'vena_tungkai');
  for(const s of[1,-1]){const e=new THREE.Mesh(new THREE.PlaneGeometry(.05,H),new THREE.MeshStandardMaterial({color:lin(0xd9c3a5)}));e.position.set(s*(R+.02),H/2,0);vein.add(e)}
  /* katup vena: dua daun berbentuk kantong, membuka ke atas */
  const valves=[];const lm=new THREE.MeshStandardMaterial({color:lin(0xe7c9b8),roughness:.6,side:THREE.DoubleSide,transparent:true,opacity:.92});
  const LL=Math.hypot(R,.32),aClosed=Math.atan2(R,.32),aOpen=.1;
  const lg=new THREE.PlaneGeometry(R*.95,LL,6,4);lg.translate(0,LL/2,0);{const p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.08*(1-(2*x/(R*.95))**2)*Math.sin(Math.PI*y/LL))}lg.computeVertexNormals()}
  for(const y of[1.0,2.35]){const vg=new THREE.Group();vg.position.y=y;vein.add(vg);const leaves=[];
    for(const s of[-1,1]){const pv=new THREE.Group();pv.position.set(s*R*.97,0,-R*.45);const m=new THREE.Mesh(lg,lm);m.rotation.y=Math.PI/2;pv.add(m);vg.add(pv);ctx.pick(m,'katup_vena');pv.userData.s=s;leaves.push(pv)}
    const v={y,leaves,o:0};valves.push(v);const t=textPlane([y<2?'Katup bawah':'Katup atas',''],{w:384,h:120,ww:.3,fs:34,fs2:28});t.position.set(-.5,.22,.45);vg.add(t);v.tag=t;ctx.pick(t,'katup_vena')}
  /* otot betis kiri-kanan */
  const sT=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#a33a3a';x.fillRect(0,0,w,h);for(let i=0;i<h;i+=6){x.fillStyle=i%12?'rgba(255,200,200,.12)':'rgba(60,0,0,.18)';x.fillRect(0,i,w,3)}});
  const muscles=[];for(const s of[-1,1]){const m=new THREE.Mesh(blobGeometry(.5,3,.12,2,1,2.6,.75,s+3),new THREE.MeshStandardMaterial({map:sT,roughness:.6}));m.position.set(VX+s*1.02,1.65,VZ-.05);g.add(m);ctx.pick(m,'otot_betis');muscles.push(m)}
  ctx.label('Otot betis (otot rangka)',V(-1.05,3.15,VZ),g,.05);ctx.label('Vena dalam tungkai',V(.75,3.25,VZ),g,.05);ctx.label('↑ ke jantung',V(0,3.6,VZ),g,.06);
  /* papan rute kembali */
  const steps=['Kapiler','Venula','Vena','Vena kava','Atrium kanan'];
  const board=textPlane(['Jalur kembali',steps.join('  →  ')],{w:1024,h:150,ww:1.1,fs:38,fs2:30});board.position.set(2.0,2.2,-1.9);board.lookAt(0,1.6,0);g.add(board);ctx.pick(board,'rute_kembali');
  /* penanda darah di vena */
  const NF=Math.round(46*q.cells),fg=rbcGeometry(12,8);fg.scale(.1,.1,.1);const flow=new THREE.InstancedMesh(fg,new THREE.MeshStandardMaterial({roughness:.45,emissive:lin(0x1a0204)}),NF);flow.frustumCulled=false;g.add(flow);
  const pts=[];for(let i=0;i<NF;i++){const a=rnd()*Math.PI,r=rnd()*R*.7;pts.push({y:rnd()*H,x:Math.cos(a)*r,z:-Math.sin(a)*r*.8,ro:rnd()*6});flow.setColorAt(i,bloodCol(HJ.phys.svo2,C))}
  let pump=0,auto=true,since=0,hl=null;
  const vps=[{name:'Depan vena',x:0,z:0,yaw:0},{name:'Dekat katup',x:0,z:-1.4,yaw:0}];ctx.viewpoints=vps;tpMarkers(ctx,vps,0);
  const ui=sceneUI(ctx,{id:'bo-return',n:'08',title:'Kembali ke atrium kanan',
    intro:['Darah miskin O₂ dari kapiler masuk ke venula, vena, lalu vena kava menuju atrium kanan. Di sini Anda melihat vena dalam tungkai (dipotong memanjang; skematis) di antara otot betis.',
      '• Saat otot betis berkontraksi, vena tertekan: katup atas membuka, katup bawah menutup. Saat relaksasi: katup atas menutup, katup bawah membuka dan vena terisi dari bawah.',
      '·Selain pompa otot, aliran balik vena dibantu pompa pernapasan dan tekanan sisa dari kapiler.'],
    next:{id:'bo-report',label:'Masuk atrium kanan & lihat laporan',text:['Kembali ke atrium kanan','vena kava → atrium kanan · perjalanan selesai']},
    extra:()=>[K.row({t:'🦶 Langkah (kontraksi)',fn:()=>{pump=1e-3}},{t:'Jalan otomatis: '+(auto?'ya':'tidak'),fn:()=>{auto=!auto;K.draw()}},{t:'Label',fn:()=>{HJ.labelsVisible(!HJ.settings.labels);K.draw()}})]});
  return{ambient:'vessel',spawn:vps[0],place:'Vena dalam tungkai · menuju vena kava & atrium kanan',view:ui.view,onPick:ui.onPick,highlight:k=>{hl=Array.isArray(k)?k[0]:k},
    status:()=>pump>0&&pump<.6?'Otot betis BERKONTRAKSI · katup atas terbuka, katup bawah tertutup':'Otot RELAKSASI · katup atas tertutup, katup bawah terbuka (vena terisi dari bawah)',
    update(dt,sdt,t){since+=sdt;if(auto&&since>2.4&&pump===0){pump=1e-3;since=0}
      let squeeze=0;if(pump>0){pump+=sdt;squeeze=pump<.6?Math.sin(pump/.6*Math.PI/2):Math.max(0,1-(pump-.6)/.5);if(pump>1.1)pump=0}
      const contr=pump>0&&pump<.6;
      muscles.forEach((m,i)=>{m.scale.set(1+.18*squeeze,1-.05*squeeze,1+.1*squeeze);m.position.x=VX+(i?1:-1)*(1.02-.12*squeeze)});wall.scale.x=1-.22*squeeze;
      const want=[contr?0:1,contr?1:0];valves.forEach((v,i)=>{v.o+=(want[i]-v.o)*Math.min(1,dt*10);v.leaves.forEach(l=>{l.rotation.z=l.userData.s*(aClosed+(aOpen-aClosed)*v.o)});const open=v.o>.5;if(v.tag.userData.o!==open){v.tag.userData.o=open;v.tag.userData.redraw([i?'Katup atas':'Katup bawah',open?'TERBUKA':'TERTUTUP'],{border:open?'#4fd18b':'#ff8a73',sub:open?'#8fe3b9':'#ffab97'})}});
      lm.emissive.setRGB(hl==='katup_vena'?.35*(.5+.5*Math.sin(t*6)):0,hl==='katup_vena'?.3*(.5+.5*Math.sin(t*6)):0,0);
      const s=(HJ.settings.reduceMotion?.5:1);const yl=valves[0].y,yu=valves[1].y;
      for(let i=0;i<NF;i++){const p=pts[i];let v;
        if(p.y<yl)v=valves[0].o>.5?.35:.02;else if(p.y<yu)v=contr?1.3*squeeze+.05:(valves[0].o>.5?.06:.0);else v=.25+.4*squeeze;
        let ny=p.y+v*sdt*s;if(p.y<yl&&ny>=yl&&valves[0].o<=.5)ny=yl-.02;if(p.y<yu&&ny>=yu&&valves[1].o<=.5)ny=yu-.02-rnd()*.05;p.y=ny;if(p.y>H){p.y=0}
        p.ro+=sdt;D.position.set(VX+p.x*(1-.22*squeeze),p.y,VZ+p.z);D.rotation.set(p.ro,p.ro*.5,0);D.scale.setScalar(1);D.updateMatrix();flow.setMatrixAt(i,D.matrix)}flow.instanceMatrix.needsUpdate=true}}}});
})();
