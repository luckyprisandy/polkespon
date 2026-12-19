/* AVATAR GENESIS · G04 The Growing Life — Scene 02 Pregnancy Time Machine, 03 lapisan anatomi, 04 mode perbandingan, 05 checkpoint.
   Janin = figur prosedural skematis per usia (proporsi diatur per usia, bukan satu model yang diperbesar). Satuan model: 1 = 1 cm. */
(function(){
const {V,lin,canvasTex,textPlane}=HJBio;const {sblob}=GNBio;
const E=HJ.gnEase,cl=x=>Math.max(0,Math.min(1,x)),M=HJ.gnMat,GA=()=>HJ.G04_GA,CM=1/30;
const mid=a=>a?(a[0]+a[1])/2:null;
/* segmen anggota gerak antara dua titik */
function seg(g,a,b,r,mat){const d=b.clone().sub(a),L=d.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r,L,10),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());g.add(m);
  const j=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),mat);j.position.copy(b);g.add(j);return [m,j]}
/* janin skematis; rump di (0,0,0), kepala ke +y, ventral ke +x. Mengembalikan group (cm) dengan userData.parts */
function fetus(w,o={}){const d=GA().find(x=>x.w===w)||GA()[GA().length-1];const crl=mid(d.crl),g=new THREE.Group();
  const skin=new THREE.MeshStandardMaterial({color:lin(w<20?0xe7a090:w<28?0xebae9c:0xf0c2aa),roughness:.55});
  const parts={kepala:[],janin:[]};
  if(w<10){const e=GNBio.embryo(17,null,''),es=GNSdf.skin(0xe39a8a,{glow:0x4a1408});e.scale.setScalar(crl*1.1);e.position.y=crl/2;e.rotation.y=Math.PI/2;e.traverse(m=>{if(m.isMesh&&!m.userData.ghost&&m.geometry.attributes.color){m.material=es;parts.janin.push(m)}});g.add(e);skin.dispose();g.userData={parts,crl,umb:V(crl*.25,crl*.45,0),skin:es};return g}
  const plump=cl((w-22)/18),H=d.hd*crl,Lt=crl-H*.92;const A2=a=>[a.x,a.y,a.z];
  /* kulit menyatu dari SDF (bukan tabung & bola terpisah) */
  skin.dispose();const sk=GNSdf.skin(w<20?0xe39a8a:w<28?0xe8a894:0xefbea4,{glow:w<24?0x4a1408:0x2a0c06});
  const R=H/2,head=new THREE.Mesh(GNSdf.infantHead(R,{plump,detail:cl((w-10)/14),n:w>=20?44:36}),sk);head.position.set(H*.12,crl-H/2,0);head.rotation.z=-.35;g.add(head);parts.kepala.push(head);
  const r=Lt*.065*(1+.45*plump),ua=Lt*.36,th=Lt*(.42+.08*cl((w-12)/20));const J={sh:[],el:[],hd:[],hip:[],kn:[],an:[],Lt,r,plump,trunkRot:.18};
  for(const s of[-1,1]){const sh=V(Lt*.04,Lt*.87,s*Lt*.19),el=sh.clone().add(V(Lt*.22,-ua*.8,s*Lt*.05)),hd=el.clone().add(V(ua*.22,ua*.62,-s*Lt*.15));
    const hip=V(Lt*.02,Lt*.12,s*Lt*.17),kn=hip.clone().add(V(th*.72,th*.62,s*Lt*.06)),an=kn.clone().add(V(-th*.42,-th*.74,0));
    J.sh.push(A2(sh));J.el.push(A2(el));J.hd.push(A2(hd));J.hip.push(A2(hip));J.kn.push(A2(kn));J.an.push(A2(an))}
  const hb=V(-.25*R,-1.1*R,0).applyAxisAngle(V(0,0,1),-.35).add(head.position);J.neck=[[Lt*.02,Lt*.92,0],A2(hb)];
  const um=V(Lt*.3*(1+.28*plump),Lt*.35,0);J.umb=[[Lt*.2,Lt*.35,0],A2(um)];
  const body=new THREE.Mesh(GNSdf.infantBody(J,{key:'f'+w,fingers:false,n:w>=20?60:48}),sk);g.add(body);parts.janin.push(body);
  g.userData={parts,crl,umb:um,skin:sk,neck:J.neck[0]};return g}
GNBio.fetus=fetus;
/* uterus hamil penampang (setengah depan dibuka) + cairan + plasenta + janin + tali pusat; satuan cm, dasar serviks di (0,0,0) */
function pregnancy(w,A,pre){const d=GA().find(x=>x.w===w),uh=d.uh,a=uh*.55+1,bx=uh*.45,bz=uh*.42,t=Math.max(.8,uh*.04),g=new THREE.Group();
  const half=(sx,sy,sz,mat)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,40,24,Math.PI,Math.PI),mat);m.scale.set(sx,sy,sz);m.position.y=a+2;return m};
  const myoM=new THREE.MeshStandardMaterial({color:lin(0xc45a64),roughness:.6,side:THREE.DoubleSide});const ut=half(bx,a,bz,myoM),uti=half(bx-t,a-t,bz-t,myoM);g.add(ut,uti);
  const cap=new THREE.Mesh(new THREE.RingGeometry(1-t/bx,1,64),M(0xa8434e,{side:THREE.DoubleSide}));cap.scale.set(bx,a,1);cap.position.y=a+2;g.add(cap);
  const cx=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.4,3.2,20,1,false,Math.PI/2,Math.PI),M(0xc76a72,{side:THREE.DoubleSide}));cx.position.y=1.2;g.add(cx);
  const flM=new THREE.MeshStandardMaterial({color:lin(0x9fd0ec),transparent:true,opacity:.18,depthWrite:false,side:THREE.BackSide});const fl=half(bx-t-.3,a-t-.3,bz-t-.3,flM);g.add(fl);
  const pr=w<12?uh*.25:Math.min(11,uh*.3);const pl=new THREE.Mesh(sblob(1,3,.06,4,1,1,.28,w+3),new THREE.MeshStandardMaterial({color:lin(0x8e2f4a),roughness:.55}));pl.scale.setScalar(pr);pl.position.set(-bx*.15,a+2+a*.45,-bz*.78);pl.rotation.x=-.25;g.add(pl);
  const f=fetus(w);const ang={8:0,12:.4,16:.9,20:1.6,24:2.3,28:2.7,32:3.05,36:3.14,40:3.14}[w];f.rotation.z=ang;const hc=f.userData.crl/2;f.position.set(Math.sin(ang)*hc,a+2-Math.cos(ang)*hc-(w>=36?a*.06:0),-bz*.32);g.add(f);f.updateMatrixWorld(true);g.updateMatrixWorld(true);
  const um=f.localToWorld(f.userData.umb.clone()),pc=pl.position.clone().add(V(0,0,pr*.3));const pts=[];for(let i=0;i<=10;i++){const p=pc.clone().lerp(um,i/10);p.x+=Math.sin(i*1.4)*uh*.06;p.z+=Math.cos(i*1.7)*uh*.04+uh*.05*Math.sin(i/10*Math.PI);pts.push(p)}
  const cord=HJ.gnVessel(pts,Math.max(.25,uh*.022),0,{mat:new THREE.MeshStandardMaterial({color:lin(0xd9dbe8),roughness:.4})});g.add(cord);
  if(A){[ut,uti,cap].forEach(m=>A.pk(m,pre+'uterus_hamil'));A.pk(fl,pre+'cairan_amnion');A.pk(pl,pre+'plasenta',1);A.pk(cord,pre+'tali_pusat',2);
    f.userData.parts.janin.forEach(m=>A.pk(m,pre+'janin'));f.userData.parts.kepala.forEach(m=>A.pk(m,pre+'kepala_janin'))}
  g.userData={uh,a,fl:flM,fet:f,below:2*a+2-uh};return g}
GNBio.pregnancy=pregnancy;

/* ======================= SCENE 02 — PREGNANCY TIME MACHINE ======================= */
HJ.gnScene({id:'g04-tm',journey:'G04',n:'02',title:'Pregnancy Time Machine',place:'G04 · Scene 02 · Pregnancy Time Machine (1 m ≈ 30 cm)',
  stage:{top:'#24142e',bot:'#07040c',title:['Pregnancy Time Machine','usia gestasional (HPHT) · usia perkembangan ±2 minggu lebih muda']},steps:'tm',ambient:'hub',
  intro:['Uterus ditampilkan dengan setengah depannya dibuka. Simfisis pubis, umbilikus, dan prosesus xifoideus ditandai pada mistar.'],
  next:{id:'g04-layers',label:'Scene 03 · Lapisan anatomi',text:['Scene 03 · Lapisan anatomi','dari kulit perut hingga janin']},
  build(ctx,A){const Y0=.85,Z0=-1.85,root=new THREE.Group();root.position.set(0,Y0,Z0);root.scale.setScalar(CM);A.add(root);
    const models=GA().map(d=>{const p=pregnancy(d.w,A,'t:');p.visible=false;p.position.y=-p.userData.below;root.add(p);return p});
    /* mistar landmark (cm dari simfisis) */
    const rx=.62;const rl=new THREE.Mesh(new THREE.BoxGeometry(.012,40*CM,.012),M(0xddd6ee));rl.position.set(rx,Y0+20*CM,Z0);A.add(rl);
    [[0,'Simfisis pubis'],[20,'Umbilikus (±20 cm, bervariasi)'],[36,'Prosesus xifoideus (±36 cm)']].forEach(([cm,t])=>{const tk=new THREE.Mesh(new THREE.BoxGeometry(.08,.01,.01),M(0xffd27a));tk.position.set(rx,Y0+cm*CM,Z0);A.add(tk);A.L(t,V(rx+.3,Y0+cm*CM,Z0+.05),.04)});
    for(let c=0;c<=40;c+=4){const tk=new THREE.Mesh(new THREE.BoxGeometry(.03,.004,.004),M(0xbbb4cc));tk.position.set(rx,Y0+c*CM,Z0);A.add(tk)}
    const fm=new THREE.Mesh(new THREE.ConeGeometry(.03,.06,12),M(0x7fe0c8));fm.rotation.z=Math.PI/2;A.add(fm);A.pk(fm,'t:fundus',3);const lF=A.D('TFU',V(),()=>true,.04);
    const brd=HJ.gnBoard(ctx,640,620,.82,()=>{},V(-1.2,1.55,-1.25));
    const draw=i=>(x,w,h)=>{const d=GA()[i];x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);x.strokeStyle='#f0c96a';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4);
      HJ.gnFont(x,40,800);x.fillStyle='#fff';x.fillText(`${d.w} minggu`,22,56);HJ.gnFont(x,22,600);x.fillStyle='#f0d9a0';x.fillText(`usia gestasional · trimester ${d.tri}`,210,52);
      HJ.gnFont(x,22,500);x.fillStyle='#ddd';x.fillText(`Usia perkembangan (sejak fertilisasi): ±${d.w-2} minggu`,22,96);
      const row=(k,v,y)=>{HJ.gnFont(x,20,700);x.fillStyle='#c9bfe0';x.fillText(k,22,y);HJ.gnFont(x,21,500);x.fillStyle='#fff';x.fillText(v,250,y)};
      const rr=(a,u,dp=0)=>a?`±${a[0].toLocaleString('id-ID')}–${a[1].toLocaleString('id-ID')} ${u}`:'—';
      row('Panjang kepala–bokong',rr(d.crl,'cm'),140);row('Panjang kepala–tumit',d.chl?rr(d.chl,'cm'):'—',172);row('Perkiraan berat',d.wt?rr(d.wt,'g'):'belum lazim diperkirakan',204);
      row('Tinggi fundus',' ',236);HJ.gnFont(x,19,500);x.fillStyle='#fff';x.fillText(d.fh,22,264);
      HJ.gnFont(x,22,700);x.fillStyle='#f0c96a';x.fillText('Tonggak',22,306);HJ.gnFont(x,19,500);x.fillStyle='#eee';let y=338;
      d.ms.forEach(t=>{const ws=t.split(' ');let ln='• ';ws.forEach(wd=>{if((ln+wd).length>52){x.fillText(ln,22,y);y+=26;ln='  '}ln+=wd+' '});x.fillText(ln,22,y);y+=32});
      HJ.gnFont(x,15,500);x.fillStyle='#aaa';x.fillText('Kisaran perkiraan (berat ≈ persentil 10–90 kurva WHO, Kiserud 2017).',22,h-40);x.fillText('Untuk keputusan klinis gunakan kurva/tabel standar asli. Posisi janin bervariasi.',22,h-16)};
    let cur=0,prevUh=GA()[0].uh,gr=1;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.1,z:-.85,yaw:0}],op:models.map(m=>m.userData.fl),missionStep:5,
      onStep:(i,inst)=>{models.forEach((m,k)=>m.visible=k===i);prevUh=GA()[cur].uh;cur=i;gr=inst?1:0;brd.userData.redraw(draw(i))},
      update(c,dt,sdt){gr=Math.min(1,gr+sdt*.9);const m=models[cur],uh=m.userData.uh,s=(prevUh+(uh-prevUh)*E(gr))/uh;m.scale.setScalar(s);m.position.y=-m.userData.below*s;m.userData.fet.scale.setScalar(.85+.15*E(gr));
        const top=Y0+uh*s*CM;fm.position.set(.5,top,Z0);lF.position.set(.36,top+.06,Z0+.05)}}}});

/* ======================= SCENE 03 — LAPISAN ANATOMI ======================= */
HJ.gnScene({id:'g04-layers',journey:'G04',n:'03',title:'Lapisan anatomi',place:'G04 · Scene 03 · Lapisan dari dinding abdomen ke janin (ketebalan tidak berskala)',
  stage:{top:'#2a1018',bot:'#080306'},steps:'layers',
  intro:['Potongan lengkung dinding abdomen dan uterus pada ±28–32 minggu, dipisahkan (exploded view). Ketebalan lapisan tidak berskala.'],
  next:{id:'g04-compare',label:'Scene 04 · Mode perbandingan',text:['Scene 04 · Mode perbandingan','dua usia berdampingan']},
  build(ctx,A){const C=V(0,.05,-1.95);const L=[
    ['kulit_abd','Kulit & lemak subkutan',0xf0c4a8,.07,0],['rektus','Fasia & otot rektus',0xb8434c,.06,0],['peritoneum','Peritoneum parietal',0xf4ece0,.02,1],
    ['miometrium','Miometrium',0xc45a64,.1,2],['desidua','Desidua',0xe8a8a0,.03,3],['korion','Korion',0xd8b8c8,.025,3],['amnion','Amnion',0xbfe0f0,.015,4]];
    let r=1.55;const slabs=[],a0=Math.PI/2-.5,a1=Math.PI/2+.5;
    L.forEach(([k,n,c,th,grp],i)=>{const sh=new THREE.Shape();sh.absarc(0,0,r,a0,a1,false);sh.absarc(0,0,r-th,a1,a0,true);const gm=new THREE.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false,curveSegments:40});gm.translate(0,0,-.35);
      const mt=M(c,{roughness:.6});const m=new THREE.Mesh(gm,mt);m.position.copy(C);A.add(m);A.pk(m,'l:'+k);m.userData.r=r;m.userData.grp=grp;slabs.push(m);
      const lb=A.L(n,V(),.042);m.userData.lbl=lb;r-=th+.045});
    const fs=new THREE.Shape();fs.moveTo(0,0);fs.absarc(0,0,r,a0,a1,false);fs.lineTo(0,0);const flM=new THREE.MeshStandardMaterial({color:lin(0x9fd0ec),transparent:true,opacity:.25,depthWrite:false});
    const fg=new THREE.ExtrudeGeometry(fs,{depth:.3,bevelEnabled:false,curveSegments:40});fg.translate(0,0,-.32);const flu=new THREE.Mesh(fg,flM);flu.position.copy(C);A.add(flu);A.pk(flu,'l:cairan_amnion');
    const f=fetus(28);f.scale.setScalar(CM*.75);f.position.copy(C).add(V(.06,r*.6,-.12));f.rotation.set(0,-Math.PI/2,2.9);A.add(f);f.userData.parts.janin.forEach(m=>A.pk(m,'l:janin',1));f.userData.parts.kepala.forEach(m=>A.pk(m,'l:kepala_janin',1));
    A.L('Cairan amnion',C.clone().add(V(-.3,r*.5,.05)),.04);
    return{targets:i=>({ex:1,g:i}),rate:.6,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.9,yaw:0}],
      update(c,dt,sdt,t){const g=Math.round(c.g);slabs.forEach((m,i)=>{const ex=E(c.ex)*(slabs.length-i)*.05;m.position.y=C.y+ex;const on=m.userData.grp===g;
          m.material.emissive.setHex(on?0x3a2a08:0);m.material.emissiveIntensity=on?.7+.3*Math.sin(t*3):0;
          const rr=m.userData.r,an=a0+.02;m.userData.lbl.position.set(C.x+Math.cos(an)*rr+.18,C.y+ex+Math.sin(an)*rr-.02,C.z+.06)});
        flM.emissive.setHex(g>=4?0x10283a:0);f.userData.skin.emissive.setHex(g===5?0x3a2010:0)}}}});

/* ======================= SCENE 04 — MODE PERBANDINGAN ======================= */
HJ.gnScene({id:'g04-compare',journey:'G04',n:'04',title:'Mode perbandingan',place:'G04 · Scene 04 · Dua usia berdampingan (skala sama: 1 m ≈ 30 cm)',
  stage:{top:'#1e1830',bot:'#06040c',title:['Mode perbandingan','skala sama · grid 10 cm']},ambient:'hub',
  intro:['Pilih usia A dan B. Kedua janin ditampilkan dengan skala yang sama (1 m ≈ 30 cm) di atas grid 10 cm. Proporsi tiap usia diatur terpisah.'],
  next:{id:'g04-check',label:'Scene 05 · Knowledge checkpoint',text:['Scene 05 · Knowledge checkpoint','G04 The Growing Life']},
  build(ctx,A){const K=HJ.K,W=GA().map(d=>d.w),st={a:1,b:8};const slot=[V(-1.0,.95,-2.3),V(-.15,.95,-2.3)];const ms={};
    const grid=new THREE.GridHelper(40*CM*1.5,6,0x8a7aa8,0x3a3050);grid.rotation.x=Math.PI/2;grid.position.set(-.55,.95+20*CM*1.5-10*CM,-2.6);A.add(grid);
    const lb=[0,1].map(k=>A.L('',slot[k].clone().add(V(0,-.12,.1)),.045));
    const brd=HJ.gnBoard(ctx,640,260,.8,()=>{},V(-.5,2.3,-2.2));
    const draw=()=>(x,w,h)=>{x.fillStyle='rgba(12,8,20,.92)';x.fillRect(0,0,w,h);const rr=a=>a?`±${a[0].toLocaleString('id-ID')}–${a[1].toLocaleString('id-ID')}`:'—';
      [[st.a,20],[st.b,330]].forEach(([i,X],k)=>{const d=GA()[i];HJ.gnFont(x,30,800);x.fillStyle=k?'#7fd6cf':'#f0c96a';x.fillText(`${k?'B':'A'} · ${d.w} minggu`,X,46);HJ.gnFont(x,19,500);x.fillStyle='#eee';
        x.fillText(`Kepala–bokong ${rr(d.crl)} cm`,X,88);x.fillText(`Kepala–tumit ${d.chl?rr(d.chl)+' cm':'—'}`,X,118);x.fillText(`Berat ${d.wt?rr(d.wt)+' g':'—'}`,X,148);x.fillText(`Kepala ≈ ${Math.round(d.hd*100)}% panjang k–b`,X,178)});
      HJ.gnFont(x,15,500);x.fillStyle='#aaa';x.fillText('Kisaran perkiraan; posisi/ukuran figur skematis.',20,h-16)};
    const show=()=>{[['a',0],['b',1]].forEach(([k,s])=>{if(ms[k])ms[k].visible=false;const w=W[st[k]],key=k+w;if(!ms[key]){const f=fetus(w);f.scale.setScalar(CM);f.position.copy(slot[s]);f.rotation.y=-.35;A.add(f);
        f.userData.parts.janin.forEach(m=>A.pk(m,'p:janin',1));f.userData.parts.kepala.forEach(m=>A.pk(m,'p:kepala_janin',1));ms[key]=f}ms[k]=ms[key];ms[k].visible=true;
        lb[s].userData.redraw?0:0;});
      brd.userData.redraw(draw());K.draw()};
    const pick=(k,d)=>({t:`${k.toUpperCase()} ${d<0?'‹':'›'}`,fn:()=>{st[k]=Math.max(0,Math.min(W.length-1,st[k]+d));show()}});
    setTimeout(show,0);
    return{extra:()=>[K.row(pick('a',-1),{t:`A: ${W[st.a]} mg`},pick('a',1)),K.row(pick('b',-1),{t:`B: ${W[st.b]} mg`},pick('b',1))],vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.8,yaw:0}],
      update(){}}}});

/* ======================= SCENE 05 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g04-check',journey:'G04',n:'05',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G04 · Scene 05 · Knowledge checkpoint',
  intro:['Misi akhir G04: tonggak kehamilan, struktur kehamilan, trimester, dan tinggi fundus.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g04-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G04 The Growing Life']},
  build(ctx,A){const p=pregnancy(32,A,'k:');p.scale.setScalar(CM*1.2);p.position.set(-.3,.78,-2.2);p.rotation.y=.4;A.add(p);
    const l=textPlane(['Model 32 minggu','penampang skematis · 1 m ≈ 25 cm'],{w:640,h:130,ww:.5,fs:34,fs2:24,lh:40,pad:46});l.position.set(.9,1.9,-2.0);l.lookAt(0,1.6,0);A.add(l);
    return{op:[p.userData.fl]}}});
})();
