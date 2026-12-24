/* AVATAR GENESIS · G06 The Fetal Circulation — Scene 02 peta & pilih jalur, 03 jantung janin, 04 janin vs setelah lahir, 05 checkpoint.
   Skema sirkuit prosedural (bukan anatomi hasil pemindaian). Warna = kadar O₂ relatif; jumlah partikel = perbandingan kualitatif. */
(function(){
const {V,lin,textPlane,glowTexture}=HJBio;const {sblob}=GNBio;
const E=HJ.gnEase,M=HJ.gnMat;const RED=0xd23a3a,MAG=0xb0408a,PUR=0x7a4aa8,BLU=0x3b5fc0,GRY=0x8a8a96;
const CH={red:'#ff6060',mag:'#e070c0',pur:'#a080e0',blu:'#6f8fff'};
/* segmen: key, titik, jari-jari, warna janin, flow janin [n,warna,tag], flow pascalahir [n,warna] (null = tidak ada), menjadi ligamen setelah lahir? */
const SEG=[
 ['vena_umb',[[-1.15,-.35,0],[-.8,-.32,0],[-.55,-.25,0],[-.45,-.12,0],[-.38,-.04,.04]],.03,RED,[14,'red','uv'],null,1],
 ['dv',[[-.38,-.04,.04],[-.2,.04,.06],[-.04,.12,.04],[.02,.16,0]],.022,RED,[8,'red','dv'],null,1],
 ['hati',[[-.3,-.02,-.02],[-.15,.04,-.03],[.0,.1,-.02]],.012,MAG,[4,'pur','hep'],[3,'blu'],0],
 ['vci',[[.32,-.5,0],[.1,-.52,0],[.02,-.4,0],[.02,-.1,0],[.02,.16,0],[.01,.38,0]],.035,PUR,[10,'mag','ivc'],[8,'blu'],0],
 ['vcs',[[.1,.98,0],[-.02,.85,0],[-.02,.6,0],[.0,.47,0]],.032,BLU,[8,'blu','svc'],[8,'blu'],0],
 ['ra_rv',[[.0,.4,.03],[.03,.33,.06],[.05,.28,.06]],.025,BLU,[8,'blu','svc'],[12,'blu'],0],
 ['trunkus',[[.05,.28,.06],[.08,.45,.08],[.14,.6,.06],[.22,.66,.02]],.03,BLU,[10,'blu','pt'],[14,'blu'],0],
 ['da',[[.22,.66,.02],[.32,.71,0],[.43,.7,0]],.024,BLU,[9,'blu','pt'],null,1],
 ['pa_kanan',[[.14,.6,.06],[0,.6,-.1],[-.2,.55,-.18]],.016,BLU,[2,'blu','pul'],[12,'blu'],0],
 ['pa_kiri',[[.22,.66,.02],[.4,.6,-.1],[.6,.52,-.18]],.016,BLU,[2,'blu','pul'],[12,'blu'],0],
 ['vp',[[-.2,.48,-.18],[0,.5,-.1],[.2,.5,-.04]],.016,RED,[2,'red','pul'],[12,'red'],0],
 ['vp2',[[.6,.45,-.18],[.4,.48,-.1],[.22,.5,-.04]],.016,RED,[2,'red','pul'],[12,'red'],0],
 ['fo',[[.02,.43,0],[.1,.47,-.01],[.19,.5,-.03]],.018,MAG,[10,'mag','fo'],null,2],
 ['la_lv',[[.2,.5,-.03],[.21,.4,0],[.2,.3,.02]],.025,MAG,[10,'mag','fo'],[12,'red'],0],
 ['aorta',[[.2,.3,.02],[.24,.55,.02],[.27,.75,.01],[.36,.81,0],[.45,.74,0],[.46,.5,0],[.46,.1,0],[.44,-.32,0],[.36,-.48,0]],.035,MAG,[12,'mag','lv'],[12,'red'],0],
 ['ao_kepala',[[.29,.77,.01],[.26,.88,0],[.2,.98,0]],.022,MAG,[8,'mag','lv'],[8,'red'],0],
 ['arteri_umb',[[.42,-.36,.02],[.3,-.62,.02],[-.1,-.62,.02],[-.45,-.42,.02],[-.8,-.38,.02],[-1.1,-.38,.02]],.022,BLU,[12,'blu','ua'],null,1],
 ['arteri_umb',[[.42,-.36,-.02],[.3,-.6,-.03],[-.1,-.6,-.03],[-.45,-.4,-.03],[-.8,-.36,-.03],[-1.1,-.33,-.03]],.022,BLU,[0,'blu','ua'],null,1]];
function circuit(A,pre){const root=new THREE.Group(),segs=[],flows=[],ch={};
  const ball=(k,p,r,c,op=.55)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshStandardMaterial({color:lin(c),transparent:true,opacity:op,roughness:.4,depthWrite:false}));m.position.set(...p);root.add(m);if(A)A.pk(m,pre+k);return m};
  ch.ra=ball('atrium_kanan',[.0,.42,0],.07,0x9a6ab8);ch.la=ball('atrium_kiri',[.2,.5,-.03],.065,0xc06a9a);ch.rv=ball('ventrikel_kanan',[.05,.28,.05],.085,0x6a7ac8);ch.lv=ball('ventrikel_kiri',[.2,.3,0],.085,0xc85a7a);
  /* ruang jantung dari model HRA (CC BY 4.0) bila termuat; bola skematis sebagai cadangan */
  if(window.GNAssets){const balls=[ch.ra,ch.la,ch.rv,ch.lv];let done=false;setTimeout(()=>{if(!done)balls.forEach(m=>m.visible=false)},0);const fb=setTimeout(()=>{if(!done)balls.forEach(m=>m.visible=true)},4000);
    GNAssets.heart({ra:[0,.42,0],la:[.2,.5,-.03],rv:[.05,.28,.05],lv:[.2,.3,0]}).then(H=>{done=true;clearTimeout(fb);
      for(const k of['ra','la','rv','lv']){const m=ch[k];m.geometry=H[k].clone().translate(-m.position.x,-m.position.y,-m.position.z);m.material.opacity=.42;m.material.side=THREE.DoubleSide;m.visible=true}
      const xm=new THREE.MeshStandardMaterial({color:lin(0xd8b0b8),transparent:true,opacity:.35,roughness:.5,depthWrite:false,side:THREE.DoubleSide});root.add(new THREE.Mesh(H.sep,xm),new THREE.Mesh(H.valves,xm));root.userData.real=true})
    .catch(e=>{done=true;balls.forEach(m=>m.visible=true);console.warn('jantung GLB tidak termuat',e)})}
  const lung=(x)=>{const m=new THREE.Mesh(sblob(.15,2,.1,3,.8,1.2,.7,x*10+3),new THREE.MeshStandardMaterial({color:lin(0xc89aa0),transparent:true,opacity:.5,roughness:.7,depthWrite:false}));m.position.set(x,.52,-.2);root.add(m);if(A)A.pk(m,pre+'paru_janin');return m};
  ch.lungs=[lung(-.24),lung(.64)];
  const head=ball('otak_janin',[.15,1.12,-.02],.15,0xe8c4b0,.35);const low=ball('tubuh_bawah',[.36,-.52,-.02],.12,0xe8c4b0,.35);
  const liv=new THREE.Mesh(sblob(.2,2,.08,3,1.2,.7,.7,5),new THREE.MeshStandardMaterial({color:lin(0x8a3a32),transparent:true,opacity:.45,roughness:.6,depthWrite:false}));liv.position.set(-.18,.04,-.02);root.add(liv);if(A)A.pk(liv,pre+'hati');ch.liv=liv;
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(.18,.2,.06,28),new THREE.MeshStandardMaterial({color:lin(0x8e2f4a),roughness:.6,transparent:true,opacity:1}));pl.rotation.z=Math.PI/2;pl.position.set(-1.2,-.35,0);root.add(pl);if(A)A.pk(pl,pre+'plasenta');ch.pl=pl;
  /* semua partikel aliran satu sirkuit digambar dalam SATU objek Points (sebelumnya satu per segmen): draw call jauh lebih sedikit untuk Quest 2 */
  const FL=[];let FN=0;const FAR=1e4;
  const mkFlow=(curve,n,css,)=>{const ph=[];for(let i=0;i<n;i++)ph.push(Math.random());const f={off:FN,n,curve,ph,col:new THREE.Color(css),_v:true,userData:{}};FN+=n;
    Object.defineProperty(f,'visible',{get(){return f._v},set(v){if(v===f._v)return;f._v=v;if(!v&&f.P){for(let i=0;i<n;i++){f.P[(f.off+i)*3+1]=FAR}f.G.attributes.position.needsUpdate=true}}});
    const tmp=V();f.userData.tick=sdt=>{const P=f.P;for(let i=0;i<n;i++){ph[i]=(ph[i]+sdt*.22)%1;curve.getPointAt(ph[i],tmp);P[(f.off+i)*3]=tmp.x;P[(f.off+i)*3+1]=tmp.y;P[(f.off+i)*3+2]=tmp.z}f.G.attributes.position.needsUpdate=true};FL.push(f);return f};
  const buildFlows=()=>{const P=new Float32Array(FN*3).fill(0),C=new Float32Array(FN*3);for(let i=0;i<FN;i++)P[i*3+1]=FAR;const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));
    FL.forEach(f=>{f.P=P;f.G=G;for(let i=0;i<f.n;i++){C[(f.off+i)*3]=f.col.r;C[(f.off+i)*3+1]=f.col.g;C[(f.off+i)*3+2]=f.col.b}});G.setAttribute('color',new THREE.BufferAttribute(C,3));
    const pts=new THREE.Points(G,new THREE.PointsMaterial({size:.05,map:glowTexture('#ffffff'),vertexColors:true,transparent:true,depthWrite:false,depthTest:false,opacity:.9,blending:THREE.AdditiveBlending}));pts.frustumCulled=false;pts.renderOrder=3;root.add(pts)};
  SEG.forEach(([k,pts,r,c,ff,fp,lig])=>{const m=HJ.gnVessel(pts.map(p=>V(...p)),r,c,{});root.add(m);if(A&&k!=='ra_rv'&&k!=='la_lv'&&k!=='vp2'&&k!=='pa_kiri')A.pk(m,pre+(k==='pa_kanan'?'trunkus':k==='vp'?'paru_janin':k==='fo'?'foramen_ovale':k),k==='fo'||k==='dv'||k==='da'?2:0);
    const s={k,m,r,c,lig,col0:new THREE.Color(lin(c)),fl:null,fp:null};const cv=m.userData.curve;
    if(ff&&ff[0]){s.fl=mkFlow(cv,ff[0],CH[ff[1]]);s.fl.userData.tag=ff[2]}
    if(fp){s.fp=mkFlow(cv,fp[0],CH[fp[1]]);s.fp.visible=false}segs.push(s)});
  buildFlows();
  const foDisc=new THREE.Mesh(new THREE.CircleGeometry(.028,20),M(GRY,{side:THREE.DoubleSide}));foDisc.position.set(.1,.47,-.01);foDisc.lookAt(V(.2,.5,-.03).add(root.position));foDisc.visible=false;root.add(foDisc);
  const api={root,segs,ch,foDisc,
    /* s: {clamp,breath,fo,ducts} 0..1 */
    set(s){segs.forEach(g=>{const dead=(g.lig===1&&(g.k==='vena_umb'||g.k==='arteri_umb')&&s.clamp>.5)||(g.lig===1&&(g.k==='dv'||g.k==='da')&&s.ducts>.5)||(g.lig===2&&s.fo>.5);
        g.m.material.color.copy(dead?new THREE.Color(lin(GRY)):s.breath>.5&&(g.k==='aorta'||g.k==='ao_kepala'||g.k==='la_lv')?new THREE.Color(lin(RED)):s.breath>.5&&(g.k==='vci'||g.k==='hati')?new THREE.Color(lin(BLU)):g.col0);
        g.m.scale.setScalar(1);g.dead=dead;const post=s.breath>.5;if(g.fl)g.fl.userData.on=!dead&&!(post&&g.fp);if(g.fp)g.fp.userData.on=post&&!dead});
      ch.pl.visible=s.clamp<.5;ch.lungs.forEach(l=>{l.scale.setScalar(1+.35*s.breath);l.material.color.set(lin(s.breath>.5?0xf0a0a8:0xc89aa0))});foDisc.visible=s.fo>.5},
    tick(sdt,tags){segs.forEach(g=>{[g.fl,g.fp].forEach(f=>{if(!f)return;const on=f.userData.on!==false&&(!tags||f===g.fp||tags.includes(f.userData.tag));f.visible=on;if(on)f.userData.tick(sdt)})})}};
  api.set({clamp:0,breath:0,fo:0,ducts:0});return api}
GNBio.circuit=circuit;
const legend=(ctx,pos)=>HJ.gnBoard(ctx,520,200,.55,(x,w,h)=>{x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);HJ.gnFont(x,24,700);x.fillStyle='#fff';x.fillText('Konvensi warna (relatif)',16,34);HJ.gnFont(x,19,500);
  [['#ff6060','paling kaya O₂'],['#e070c0','campuran, relatif kaya O₂'],['#a080e0','campuran'],['#6f8fff','rendah O₂'],['#8a8a96','tidak dialiri / menjadi ligamen']].forEach(([c,t],i)=>{x.fillStyle=c;x.fillRect(16,52+i*28,26,16);x.fillStyle='#eee';x.fillText(t,52,67+i*28)})},pos);

/* ======================= SCENE 02 — PETA SIRKULASI & PILIH JALUR ======================= */
HJ.gnScene({id:'g06-map',journey:'G06',n:'02',title:'Peta sirkulasi janin',place:'G06 · Scene 02 · Peta sirkulasi janin (skema)',ambient:'hub',
  stage:{top:'#1a1024',bot:'#06040a'},steps:'map',
  intro:['Skema sirkuit tiga dimensi: plasenta di kiri, kepala di atas, tubuh bawah di bawah. Sisi kanan janin tampak di kiri Anda (tampak depan anatomis).'],
  next:{id:'g06-heart',label:'Scene 03 · Jantung janin',text:['Scene 03 · Jantung janin','foramen ovale & duktus arteriosus']},
  build(ctx,A){const C=V(.1,1.15,-2.1);const c=circuit(A,'f6:');c.root.position.copy(C);c.root.scale.setScalar(1.05);A.add(c.root);legend(ctx,V(-1.35,2.0,-1.3));
    const L=(t,p)=>A.L(t,C.clone().add(V(...p).multiplyScalar(1.05)).add(V(0,0,.08)),.04);
    L('Plasenta',[-1.2,-.18,0]);L('Vena umbilikalis',[-.8,-.22,0]);L('Duktus venosus',[-.22,.2,.05]);L('Hati',[-.3,-.16,0]);L('VCI',[.08,-.2,0]);L('VCS',[-.12,.8,0]);L('Foramen ovale',[.08,.55,0]);
    L('Duktus arteriosus',[.34,.62,0]);L('Aorta',[.56,.3,0]);L('Kepala',[.15,1.32,0]);L('Paru',[-.28,.72,-.1]);L('Arteri umbilikalis',[-.2,-.7,0]);L('Tubuh bawah',[.36,-.7,0]);
    /* paket darah untuk misi "pilih jalur" (posisi = percabangan yang ditanyakan, tanpa menyorot jawaban) */
    const pk=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture('#fff2a0'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pk.scale.set(.16,.16,1);A.add(pk);
    const POS={m0:[-1.1,-.35,.05],m1:[-.38,-.04,.08],m2:[.0,.42,.08],m3:[.2,.3,.1],m4:[.08,.45,.12],m5:[.42,-.36,.08]};
    const TAGS=[['uv'],['uv','dv','hep','ivc'],['ivc','fo'],['fo','lv'],['svc','pt','pul'],['lv','pt','ua','ivc']];let st=0;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat jantung',x:.3,z:-1.05,yaw:0}],onStep:i=>{st=i},missionStep:5,
      update(cur,dt,sdt,t){c.tick(sdt,HJ.T&&HJ.T.active?null:TAGS.slice(0,st+1).flat());const T=HJ.T;const id=T&&T.active&&T.list[T.i]?T.list[T.i].id:null;pk.visible=!!(id&&POS[id]);
        if(pk.visible){pk.position.copy(C).add(V(...POS[id]).multiplyScalar(1.05));pk.scale.setScalar(.14+.03*Math.sin(t*4))}}}}});

/* ======================= SCENE 03 — JANTUNG JANIN ======================= */
HJ.gnScene({id:'g06-heart',journey:'G06',n:'03',title:'Jantung janin',place:'G06 · Scene 03 · Jantung janin (skema diperbesar)',ambient:'hub',
  stage:{top:'#200c18',bot:'#060306'},steps:'heart',
  intro:['Skema jantung janin diperbesar. Ruang jantung dibuat tembus pandang agar aliran terlihat.','Model 3D ruang jantung (bentuk dewasa): Human Reference Atlas (HuBMAP), CC BY 4.0, disederhanakan.'],
  next:{id:'g06-compare',label:'Scene 04 · Janin vs setelah lahir',text:['Scene 04 · Janin vs setelah lahir','transisi sirkulasi']},
  build(ctx,A){const S=1.6,C=V(-.3,1.4,-1.85);const c=circuit(A,'h:');c.root.scale.setScalar(S);c.root.position.copy(C).sub(V(.15,.48,0).multiplyScalar(S));A.add(c.root);
    const flap=new THREE.Mesh(new THREE.CircleGeometry(.03,20,0,Math.PI),M(0xf0d0e0,{side:THREE.DoubleSide,transparent:true,opacity:.85}));const hinge=new THREE.Group();hinge.position.set(.12,.475,-.02);hinge.add(flap);flap.position.set(0,-.0,0);c.root.add(hinge);A.pk(flap,'h:foramen_ovale',2);
    const W=p=>c.root.localToWorld(V(...p));c.root.updateMatrixWorld(true);
    A.L('Atrium kanan',W([-.08,.48,.08]),.045);A.L('Atrium kiri',W([.3,.58,.06]),.045);A.L('Ventrikel kanan',W([-.04,.2,.1]),.045);A.L('Ventrikel kiri',W([.32,.22,.08]),.045);
    A.D('Foramen ovale',W([.1,.53,.1]),()=>st>=1,.045);A.D('Duktus arteriosus',W([.33,.76,.06]),()=>st>=4,.045);A.L('VCI',W([.07,.2,0]),.04);A.L('VCS',W([-.06,.7,0]),.04);A.L('Trunkus pulmonalis',W([.0,.62,.1]),.04);A.L('Aorta',W([.4,.84,0]),.04);
    const TAGS=[[],['ivc','dv'],['ivc','fo','lv'],['svc','pt'],['svc','pt','pul','fo','lv','ivc']];let st=0;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.7,yaw:0}],onStep:i=>{st=i},missionStep:4,
      update(cur,dt,sdt,t){c.tick(sdt,TAGS[st]);hinge.rotation.y=st>=2?-.9-.15*Math.sin(t*2.5):0}}}});

/* ======================= SCENE 04 — JANIN VS SETELAH LAHIR ======================= */
HJ.gnScene({id:'g06-compare',journey:'G06',n:'04',title:'Janin vs setelah lahir',place:'G06 · Scene 04 · Kiri: janin · kanan: transisi setelah lahir',ambient:'hub',
  stage:{top:'#141a28',bot:'#04060a'},steps:'cmp',
  intro:['Kiri: sirkulasi janin sebagai pembanding. Kanan: sirkulasi yang berubah tahap demi tahap setelah lahir.'],
  next:{id:'g06-check',label:'Scene 05 · Knowledge checkpoint',text:['Scene 05 · Knowledge checkpoint','G06 The Fetal Circulation']},
  build(ctx,A){const a=circuit(null,''),b=circuit(A,'x:');a.root.scale.setScalar(.62);b.root.scale.setScalar(.62);a.root.position.set(-.95,1.2,-2.0);b.root.position.set(.1,1.2,-2.0);A.add(a.root);A.add(b.root);
    const t1=textPlane(['Janin'],{w:400,h:80,ww:.3,fs:36,pad:40});t1.position.set(-1.05,2.05,-2.0);A.add(t1);const t2=textPlane(['Setelah lahir (transisi)'],{w:560,h:80,ww:.42,fs:34,pad:40});t2.position.set(.05,2.05,-2.0);A.add(t2);
    const rem=HJ.gnBoard(ctx,560,260,.6,(x,w,h)=>{x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);HJ.gnFont(x,24,700);x.fillStyle='#fff';x.fillText('Sisa struktur setelah lahir',16,34);HJ.gnFont(x,18,500);x.fillStyle='#eee';
      ['Vena umbilikalis → lig. teres hepatis','Duktus venosus → lig. venosum','Foramen ovale → fossa ovalis','Duktus arteriosus → lig. arteriosum','Arteri umbilikalis (distal) → lig. umbilikale mediale'].forEach((t,i)=>x.fillText('• '+t,16,72+i*34));HJ.gnFont(x,14,500);x.fillStyle='#aaa';x.fillText('Moore ed.11; Hillman et al. 2012',16,h-10)},V(-.45,2.45,-2.0));
    const brd=HJ.gnBoard(ctx,520,150,.55,()=>{},V(-1.4,2.05,-1.3));const TXT=['Janin: plasenta, 3 shunt terbuka','Tali pusat dijepit','Napas pertama: resistensi paru turun','FO menutup (fungsional: menit–jam)','DA & DV menutup (fungsional: hari)','Sisa struktur (anatomis: minggu–bulan)'];
    legend(ctx,V(-1.4,1.45,-1.3));let st=0;
    return{targets:i=>({clamp:i>=1?1:0,breath:i>=2?1:0,fo:i>=3?1:0,ducts:i>=4?1:0}),rate:1.2,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.2,z:-.9,yaw:0}],
      onStep:i=>{st=i;rem.visible=i>=5;brd.userData.redraw((x,w,h)=>{x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);HJ.gnFont(x,26,700);x.fillStyle='#7fd6cf';x.fillText(`Tahap ${i+1}/6`,16,40);HJ.gnFont(x,22,600);x.fillStyle='#fff';x.fillText(TXT[i],16,86)})},
      update(c,dt,sdt){b.set(c);a.tick(sdt);b.tick(sdt)}}}});

/* ======================= SCENE 05 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g06-check',journey:'G06',n:'05',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G06 · Scene 05 · Knowledge checkpoint',
  intro:['Misi akhir G06: jalur darah kaya oksigen, duktus venosus, sirkulasi paru janin, dan konvensi warna.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g06-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G06 The Fetal Circulation']},
  build(ctx,A){const c=circuit(A,'k:');c.root.scale.setScalar(.85);c.root.position.set(.2,1.0,-2.05);A.add(c.root);
    return{update(cur,dt,sdt){c.tick(sdt)}}}});
})();
