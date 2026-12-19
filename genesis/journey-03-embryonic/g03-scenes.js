/* AVATAR GENESIS · G03 The Embryonic World — Scene 02 diskus bilaminar, 03 gastrulasi, 04 neurulasi, 05 Carnegie stages, 06 checkpoint.
   Semua model prosedural & sangat skematis. Warna lapisan germinal = konvensi ilustrasi. */
(function(){
const {V,lin,canvasTex,textPlane,glowTexture}=HJBio;const {sblob,varTube}=GNBio;
const E=HJ.gnEase,cl=x=>Math.max(0,Math.min(1,x)),M=HJ.gnMat;
const COL={ekto:0x6fa8dc,meso:0xd9534f,endo:0xf1c232,hipo:0xf5e3a0,epi:0x7fb2e5,amn:0xbfe0f0,yolk:0xf3d77a,kor:0xe6b8a8,exm:0xe9c6c0};
const halfS=(r,mat,wS=40,hS=24)=>new THREE.Mesh(new THREE.SphereGeometry(r,wS,hS,Math.PI,Math.PI),mat);
const dome=(r,mat,up)=>new THREE.Mesh(new THREE.SphereGeometry(r,32,16,Math.PI,Math.PI,up?0:Math.PI/2,Math.PI/2),mat);

/* ======================= SCENE 02 — DISKUS BILAMINAR (minggu ke-2) ======================= */
HJ.gnScene({id:'g03-disc',journey:'G03',n:'02',title:'Diskus bilaminar',place:'G03 · Scene 02 · Konseptus minggu ke-2, penampang (skematis, ±0,1–0,2 mm)',
  stage:{top:'#2a1430',bot:'#08040c'},steps:'disc',
  intro:['Penampang konseptus akhir minggu ke-2. Ukuran sebenarnya ±1 mm (rongga korion); diperbesar ±2000×.'],
  next:{id:'g03-gastr',label:'Scene 03 · Gastrulasi',text:['Scene 03 · Gastrulasi','Awal minggu ke-3']},
  build(ctx,A){const C=V(0,1.45,-1.9),root=new THREE.Group();root.position.copy(C);A.add(root);
    const korM=new THREE.MeshStandardMaterial({color:lin(COL.kor),roughness:.8,side:THREE.DoubleSide});const kor=halfS(1.0,korM);root.add(kor);A.pk(kor,'d:korion');
    const kcap=new THREE.Mesh(new THREE.RingGeometry(.9,1.0,64),M(0xd49a8a,{side:THREE.DoubleSide}));root.add(kcap);A.pk(kcap,'d:korion');
    /* vili korion pendek */
    const vg=new THREE.ConeGeometry(.035,.12,6);for(let i=0;i<60;i++){const th=Math.random()*Math.PI,ph=Math.PI+Math.random()*Math.PI;const d=V(-Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th));if(d.z>-.05)continue;const m=new THREE.Mesh(vg,korM);m.position.copy(d).multiplyScalar(1.04);m.quaternion.setFromUnitVectors(V(0,1,0),d);root.add(m)}
    const cav=halfS(.9,new THREE.MeshStandardMaterial({color:lin(COL.exm),transparent:true,opacity:.16,depthWrite:false,side:THREE.BackSide}));root.add(cav);A.pk(cav,'d:rongga_korion');
    const emb=new THREE.Group();emb.position.set(0,-.05,0);root.add(emb);
    const disc=(r,h,c,y,k)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,48,1,false,Math.PI/2,Math.PI),M(c,{side:THREE.DoubleSide}));m.position.y=y;emb.add(m);A.pk(m,k,1);return m};
    const epi=disc(.34,.06,COL.epi,.03,'d:epiblas'),hip=disc(.34,.035,COL.hipo,-.018,'d:hipoblas');
    const amnM=new THREE.MeshStandardMaterial({color:lin(COL.amn),transparent:true,opacity:.45,depthWrite:false,side:THREE.DoubleSide});const amn=dome(.34,amnM,true);amn.position.y=.06;emb.add(amn);A.pk(amn,'d:amnion');
    const yM=new THREE.MeshStandardMaterial({color:lin(COL.yolk),transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide});const yolk=new THREE.Mesh(new THREE.SphereGeometry(.34,32,20,Math.PI,Math.PI,Math.PI/2,Math.PI/2),yM);yolk.position.y=-.035;emb.add(yolk);A.pk(yolk,'d:yolk');
    const ext=halfS(.42,new THREE.MeshStandardMaterial({color:lin(COL.exm),transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));emb.add(ext);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.08,.11,.55,16,1,false,Math.PI/2,Math.PI),M(0xe0a99c,{side:THREE.DoubleSide}));st.position.set(0,.62,0);root.add(st);A.pk(st,'d:tangkai',1);
    A.L('Korion',C.clone().add(V(-.85,.62,.05)),.045);A.L('Rongga korion',C.clone().add(V(.55,-.55,.05)),.045);A.L('Epiblas',C.clone().add(V(-.5,0,.06)),.045);A.L('Hipoblas',C.clone().add(V(-.5,-.09,.06)),.045);
    A.D('Rongga amnion',C.clone().add(V(0,.25,.05)),()=>T.am>.5,.045);A.D('Kantung kuning telur',C.clone().add(V(0,-.3,.05)),()=>T.y>.5,.045);A.D('Tangkai penghubung',C.clone().add(V(.3,.68,.05)),()=>T.s>.5,.045);
    const T={};
    return{targets:i=>({am:i>=1?1:0,y:i>=2?1:0,ex:i>=3?1:0,s:i>=4?1:0}),vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.9,yaw:0}],op:[amnM,yM],
      update(c){Object.assign(T,c);const s=(m,v)=>{m.scale.setScalar(Math.max(.001,v));m.visible=v>.01};
        s(amn,E(c.am));yolk.scale.set(1,Math.max(.001,.25+1.1*E(c.y)-.35*E(c.ex)),1);yolk.visible=c.y>.01;
        ext.scale.setScalar(1+1.0*(1-E(c.ex)));ext.material.opacity=.22*(1-E(c.ex));cav.material.opacity=.05+.14*E(c.ex);
        st.scale.set(1,Math.max(.001,E(c.s)),1);st.visible=c.s>.01;st.position.y=.62-.0*(1-c.s);emb.position.y=-.05+.12*E(c.s)}}}});

/* ======================= SCENE 03 — GASTRULASI ======================= */
HJ.gnScene({id:'g03-gastr',journey:'G03',n:'03',title:'Gastrulasi',place:'G03 · Scene 03 · Diskus embrionik minggu ke-3, tampak dorsal (skematis)',
  stage:{top:'#1c1430',bot:'#06040c'},steps:'gastr',
  intro:['Diskus embrionik (±1–2 mm) dilihat dari atas, ujung kranial menjauh dari Anda. Tepi depan adalah bidang potong melintang.'],
  next:{id:'g03-neur',label:'Scene 04 · Neurulasi',text:['Scene 04 · Neurulasi','Minggu ke-3–4']},
  build(ctx,A){const g=A.g,C=V(0,1.2,-1.85);const root=new THREE.Group();root.position.copy(C);root.rotation.x=.75;root.scale.setScalar(.8);A.add(root);
    const sh=new THREE.Shape();sh.absellipse(0,0,.55,.8,0,Math.PI*2);const lay=(c,y,h,k,sx=1)=>{const gm=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:48});gm.rotateX(-Math.PI/2);const m=new THREE.Mesh(gm,M(c));m.position.y=y;m.scale.x=sx;root.add(m);A.pk(m,k);return m};
    const ek=lay(COL.epi,0,.045,'g:ektoderm'),me=lay(COL.meso,-.05,.04,'g:mesoderm',.001),en=lay(COL.hipo,-.1,.035,'g:endoderm');
    me.visible=false;
    const ps=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.5),M(0x2f5f9a));ps.position.set(0,.05,.24);root.add(ps);A.pk(ps,'g:garis_primitif',2);ps.position.y+=.004;
    const nd=new THREE.Mesh(new THREE.SphereGeometry(.05,20,12),M(0x3d78b8));nd.scale.y=.45;nd.position.set(0,.05,-.02);root.add(nd);A.pk(nd,'g:nodus',2);
    const nc=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,12),M(0x9a6fd0));nc.rotation.x=Math.PI/2;root.add(nc);A.pk(nc,'g:notokorda',1);
    const mem=(z,c)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.06,24),M(c,{side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(0,.048,z);root.add(m);return m};const oro=mem(-.66,0xf6d8e8),clo=mem(.66,0xf6d8e8);
    /* lintasan sel: dari permukaan epiblas → garis primitif → ke dalam → menyebar lateral */
    const flows=[];for(let i=0;i<14;i++){const sd=i%2?1:-1,zz=-.05+Math.random()*.5,x0=sd*(.2+Math.random()*.25),deep=i<5?-.085:-.03;
      const cv=new THREE.CatmullRomCurve3([V(x0,.05,zz),V(sd*.05,.05,zz),V(0,.0,zz),V(sd*.08,deep,zz),V(sd*(.3+Math.random()*.15),deep,zz+(Math.random()-.5)*.2)]);
      const f=HJ.gnFlow(ctx,cv,6,i<5?'#ffe48a':'#ff8f86',.03,{parent:root,rate:.18});f.userData.endo=i<5;flows.push(f)}
    const sec=HJ.gnBoard(ctx,640,360,.75,()=>{},V(1.3,1.75,-1.35));
    const drawSec=(c)=>(x,w,h)=>{x.fillStyle='rgba(10,8,20,.9)';x.fillRect(0,0,w,h);HJ.gnFont(x,28,700);x.fillStyle='#fff';x.fillText('Turunan lapisan germinal (ringkas)',20,40);
      const col=[['Ektoderm','#6fa8dc',['Epidermis, rambut, kuku','Otak & medula spinalis','Krista neuralis','Lensa mata, enamel gigi']],['Mesoderm','#e06666',['Otot, tulang, dermis','Jantung, pembuluh, darah','Ginjal & gonad','Limpa']],['Endoderm','#f1c232',['Epitel saluran cerna','Epitel saluran napas','Hati & pankreas','Tiroid, kandung kemih (sebagian)']]];
      col.forEach(([n,cc,it],i)=>{const X=20+i*207;x.globalAlpha=c>.5||i===0?1:.3;x.fillStyle=cc;x.fillRect(X,62,195,40);HJ.gnFont(x,24,700);x.fillStyle='#111';x.fillText(n,X+10,90);HJ.gnFont(x,17,500);x.fillStyle='#eee';it.forEach((t,k)=>x.fillText('• '+t,X+4,130+k*30))});x.globalAlpha=1;
      HJ.gnFont(x,16,500);x.fillStyle='#bbb';x.fillText('Warna = konvensi ilustrasi. Sumber: Moore ed.11; Langman ed.15',20,h-16)};
    sec.userData.redraw(drawSec(0));
    A.L('Ujung kranial',C.clone().add(V(0,.55,-.55)),.045);A.L('Ujung kaudal',C.clone().add(V(0,.12,.75)),.045);
    A.D('Garis primitif',C.clone().add(V(.25,.25,.25)),()=>T.ps>.5,.045);A.D('Nodus primitif',C.clone().add(V(-.28,.3,-.02)),()=>T.ps>.5,.04);A.D('Notokorda',C.clone().add(V(-.25,.42,-.35)),()=>T.nc>.5,.04);
    A.L('Ektoderm / epiblas',C.clone().add(V(-.75,.02,.55)),.04);A.D('Mesoderm',C.clone().add(V(.72,-.04,.55)),()=>T.me>.5,.04);A.D('Endoderm',C.clone().add(V(-.7,-.1,.55)),()=>T.en>.5,.04);
    const T={};const hc=new THREE.Color(lin(COL.hipo)),ec=new THREE.Color(lin(COL.endo));
    return{targets:i=>({ps:i>=1?1:0,en:i>=2?1:0,me:i>=3?1:0,nc:i>=4?1:0,all:i>=5?1:0}),rate:.4,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.1,z:-.8,yaw:0}],
      onStep:i=>sec.userData.redraw(drawSec(i>=5?1:0)),
      update(c,dt,sdt){Object.assign(T,c);ps.scale.set(1,1,Math.max(.001,E(c.ps)));ps.position.z=.49-.25*E(c.ps);ps.visible=c.ps>.01;nd.visible=c.ps>.6;
        en.material.color.copy(hc).lerp(ec,E(c.en));me.visible=c.me>.01;me.scale.x=Math.max(.001,E(c.me));
        nc.scale.set(1,Math.max(.001,.45*E(c.nc)),1);nc.position.set(0,-.05,-.02-.225*E(c.nc));nc.visible=c.nc>.01;
        oro.visible=clo.visible=c.all>.5;
        flows.forEach(f=>{const on=f.userData.endo?c.en>0&&c.all<.5:c.me>0&&c.all<.5;f.visible=on;if(on)f.userData.tick(sdt)})}}}});

/* ======================= SCENE 04 — NEURULASI (penampang melintang) ======================= */
HJ.gnScene({id:'g03-neur',journey:'G03',n:'04',title:'Neurulasi & mesoderm',place:'G03 · Scene 04 · Penampang melintang embrio minggu ke-3–4 (skematis)',
  stage:{top:'#141a30',bot:'#04060c'},steps:'neur',
  intro:['Penampang melintang batang tubuh embrio. Bidang depan adalah bidang potong; sumbu tubuh menjauh dari Anda.'],
  next:{id:'g03-organ',label:'Scene 05 · Carnegie stages',text:['Scene 05 · Organogenesis','Carnegie stages 10–23']},
  build(ctx,A){const C=V(0,1.25,-1.6),root=new THREE.Group();root.position.copy(C);A.add(root);const D=.9,NX=40,NZ=6,PL=.75;
    const sheet=(nx,c,k)=>{const gm=new THREE.PlaneGeometry(1,1,nx,NZ);const m=new THREE.Mesh(gm,M(c,{side:THREE.DoubleSide}));root.add(m);A.pk(m,k);return m};
    const plate=sheet(NX,0x4f86c6,'n:lempeng_saraf'),sL=sheet(20,COL.ekto,'n:ektoderm'),sR=sheet(20,COL.ekto,'n:ektoderm');
    const setSheet=(m,fn)=>{const p=m.geometry.attributes.position,nx=m.geometry.parameters.widthSegments;for(let j=0;j<=NZ;j++)for(let i=0;i<=nx;i++){const q=fn(i/nx);p.setXYZ(j*(nx+1)+i,q.x,q.y,-j/NZ*D)}p.needsUpdate=true;m.geometry.computeVertexNormals()};
    const nc=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,D,16),M(0x9a6fd0));nc.rotation.x=Math.PI/2;nc.position.set(0,-.12,-D/2);root.add(nc);A.pk(nc,'n:notokorda',1);
    const somM=M(0xd96b6b);const soms=[];for(const sd of[-1,1])for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(.24,.2,.24),somM);b.position.set(sd*.33,-.16,-.15-k*.3);root.add(b);A.pk(b,'n:somit',1);soms.push(b)}
    const imM=M(0xe08a7a);const ims=[-1,1].map(sd=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,D,10),imM);b.rotation.x=Math.PI/2;b.position.set(sd*.55,-.2,-D/2);root.add(b);A.pk(b,'n:meso_lateral');return b});
    const lpM=M(0xe7a39a,{side:THREE.DoubleSide});const lps=[];for(const sd of[-1,1])for(const lv of[0,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.04,D),lpM);b.position.set(sd*.92,-.2,-D/2);root.add(b);A.pk(b,'n:meso_lateral');lps.push({b,sd,lv})}
    const en=new THREE.Mesh(new THREE.BoxGeometry(2.4,.04,D),M(COL.endo));en.position.set(0,-.36,-D/2);root.add(en);A.pk(en,'n:endoderm');
    const crM=M(0x9fd6a0);const crest=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),crM);m.userData.k=i;root.add(m);A.pk(m,'n:krista',2);crest.push(m)}
    const brd=HJ.gnBoard(ctx,560,300,.62,(x,w,h)=>{x.fillStyle='rgba(10,8,20,.9)';x.fillRect(0,0,w,h);HJ.gnFont(x,26,700);x.fillStyle='#fff';x.fillText('Penutupan tabung saraf (dorsal)',18,38);
      x.strokeStyle='#4f86c6';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(60,150);x.lineTo(500,150);x.stroke();x.fillStyle='#ffd27a';x.beginPath();x.arc(60,150,16,0,7);x.arc(500,150,16,0,7);x.fill();
      HJ.gnFont(x,18,500);x.fillStyle='#ddd';x.fillText('neuroporus kranial ±hari 25',20,200);x.fillText('neuroporus kaudal ±hari 28',300,200);x.fillText('mulai menutup di leher ±hari 22',150,110);
      HJ.gnFont(x,16,500);x.fillStyle='#bbb';x.fillText('Perkiraan; Moore ed.11, Langman ed.15',18,h-16)},V(1.35,1.85,-1.3));
    A.L('Notokorda',C.clone().add(V(-.05,-.2,.08)),.04);A.L('Endoderm',C.clone().add(V(-1.0,-.42,.06)),.04);A.L('Ektoderm permukaan',C.clone().add(V(-1.0,.1,.06)),.04);
    A.D('Lempeng / tabung saraf',C.clone().add(V(.0,.45,.1)),()=>true,.045);A.D('Somit',C.clone().add(V(.36,-.02,.08)),()=>T.som>.5,.04);A.D('Krista neuralis',C.clone().add(V(-.42,.5,.08)),()=>T.cr>.5,.04);
    A.D('Lempeng lateral',C.clone().add(V(1.0,-.1,.06)),()=>T.lp>.5,.04);A.D('Mesoderm intermediat',C.clone().add(V(.62,-.3,.08)),()=>T.lp>.5,.035);
    const T={};let lastF=-1;
    return{targets:i=>({f:[0,.45,1,1,1,1][i],som:i>=1?1:0,cr:i>=3?1:0,lp:i>=4?1:0}),rate:.35,vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:0,z:-.75,yaw:0}],
      update(c,dt,sdt){Object.assign(T,c);const f=E(c.f);
        if(Math.abs(f-lastF)>1e-4){lastF=f;const Th=Math.max(1e-3,2*Math.PI*.97*f),rho=PL/Th,lift=.04;
          const P=s=>{const a=s*Th/2;return V(rho*Math.sin(a),lift+rho*(1-Math.cos(a)),0)};
          setSheet(plate,u=>{const v=P(u*2-1);return v});
          const tipL=P(-1),tipR=P(1),top=V(0,lift+2*rho+.07,0),k=cl((f-.8)/.2);
          [[sL,-1,tipL],[sR,1,tipR]].forEach(([m,sd,tip])=>{const inn=tip.clone().lerp(top,k);setSheet(m,u=>{const o=V(sd*1.2,0,0);const mid=V(sd*(.55+.1*k),Math.max(inn.y*.5,.02),0);const a=inn.clone().lerp(mid,u),b=mid.clone().lerp(o,u);return a.lerp(b,u)})});
          crest.forEach((m,i)=>{const sd=i%2?1:-1,tp=(sd<0?tipL:tipR).clone().lerp(top,k);m.userData.base=tp})}
        const cr=E(c.cr);crest.forEach((m,i)=>{const sd=i%2?1:-1;const b=m.userData.base||V();m.position.set(b.x+sd*cr*(.15+(i>>1)*.05),b.y-cr*(.05+(i>>1)*.04),-.1-(i>>1)*.16);m.visible=f>.7});
        soms.forEach(b=>{b.scale.setScalar(Math.max(.001,E(c.som)));b.visible=c.som>.01});
        const lp=E(c.lp);lps.forEach(({b,lv})=>{b.position.y=-.2+(lv?-.06:.06)*lp;b.visible=lv===0||lp>.02});ims.forEach(b=>{b.visible=lp>.05;b.scale.setScalar(Math.max(.001,lp))})}}}});

/* ======================= Embrio skematis per Carnegie stage ======================= */
const STG={10:{arc:.55,R:1.1,rad:.15,head:.17,ar:0,ul:0,ll:0,eye:0,som:8,heart:.1,tail:.3,open:1},
 12:{arc:1.45,R:.5,rad:.17,head:.26,ar:3,ul:1,ll:0,eye:0,som:26,heart:.17,tail:.9},
 14:{arc:1.5,R:.5,rad:.19,head:.34,ar:4,ul:1.5,ll:1,eye:.04,som:32,heart:.2,tail:.8},
 17:{arc:1.25,R:.56,rad:.22,head:.44,ar:4,ul:2.5,ll:2,eye:.06,som:0,heart:.22,tail:.5},
 20:{arc:1.0,R:.66,rad:.25,head:.5,ar:0,ul:3.5,ll:3,eye:.07,som:0,heart:.2,tail:.25},
 23:{arc:.7,R:.9,rad:.28,head:.56,ar:0,ul:4,ll:4,eye:.08,som:0,heart:.12,tail:0}};
function embryo(cs,A,pre){const S=STG[cs],g=new THREE.Group();let skin=new THREE.MeshStandardMaterial({color:lin(cs<17?0xf1cfc0:0xeebcac),roughness:.55,transparent:true,opacity:1});
  const th=u=>Math.PI+(.5-u)*S.arc*Math.PI,P=u=>V(S.R*Math.cos(th(u)),S.R*Math.sin(th(u)),0),Tg=u=>P(Math.min(1,u+.01)).sub(P(Math.max(0,u-.01))).normalize();
  const u0=.12*(1-S.tail),cen=V();const rf=u=>{const t=(u-u0)/(1-u0);return S.rad*(.25+.75*Math.min(1,t/.35))*(1+.15*Math.sin(t*Math.PI))};
  const cv=new THREE.CatmullRomCurve3(Array.from({length:24},(_,i)=>P(u0+(1-u0)*i/23*.92)));const body=new THREE.Mesh(varTube(cv,u=>rf(u0+(1-u0)*u*.92),64,16),skin);g.add(body);
  const hp=P(.95).add(Tg(.95).multiplyScalar(S.head*.35)).addScaledVector(cen.clone().sub(P(.95)).normalize(),S.head*.35);const head=new THREE.Mesh(sblob(S.head,3,.04,3,1.05,1,.9,cs),skin);head.position.copy(hp);g.add(head);
  const parts={body:[body,head]};const inward=u=>cen.clone().sub(P(u)).normalize();
  /* tonjolan jantung (ventral di bawah kepala) */
  const hu=.78,ht=new THREE.Mesh(sblob(S.heart,2,.05,3,1,1,1,cs+5),new THREE.MeshStandardMaterial({color:lin(0xe58f8f),roughness:.5}));ht.position.copy(P(hu)).addScaledVector(inward(hu),rf(hu)*.9);g.add(ht);parts.jantung=[ht];
  /* arkus faring */
  parts.arkus=[];for(let i=0;i<S.ar;i++){const u=.86+i*.025,m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),skin);m.scale.set(.05,.018,.04);m.position.copy(P(u)).addScaledVector(inward(u),rf(u)*.5).add(V(0,0,rf(u)*.85));m.lookAt(m.position.clone().add(Tg(u)));g.add(m);parts.arkus.push(m)}
  /* somit */
  parts.somit=[];if(S.som){const n=Math.min(S.som,30);const sg=new THREE.SphereGeometry(.028,8,6);for(let i=0;i<n;i++){const u=.2+i/n*.6;const m=new THREE.Mesh(sg,skin);m.position.copy(P(u)).addScaledVector(inward(u),-rf(u)*.6).add(V(0,0,rf(u)*.55));g.add(m);parts.somit.push(m)}}
  /* mata */
  parts.mata=[];if(S.eye){const m=new THREE.Mesh(new THREE.CircleGeometry(S.eye,20),new THREE.MeshStandardMaterial({color:lin(cs>=17?0x2a1a22:0x8a6a70)}));m.position.copy(hp).add(V(S.head*.35,S.head*.05,S.head*.9));g.add(m);parts.mata.push(m)}
  /* anggota gerak: 1 tunas, 2 lempeng, 3 lempeng berjari/ menekuk, 4 jari terpisah */
  parts.tunas=[];const limb=(u,lv,up)=>{if(!lv)return;const base=P(u).addScaledVector(inward(u),rf(u)*.2).add(V(0,0,rf(u)*.8));const grp=new THREE.Group();grp.position.copy(base);g.add(grp);
    const dir=up?V(.6,-.5,.6).normalize():V(.5,.3,.6).normalize();const L=Math.min(1.4,lv*.35)*S.rad*1.6;
    if(lv<2){const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),skin);m.scale.set(S.rad*.45,S.rad*.45*lv,S.rad*.55);m.position.copy(dir).multiplyScalar(S.rad*.25);m.quaternion.setFromUnitVectors(V(0,1,0),dir);grp.add(m);parts.tunas.push(m)}
    else{const arm=new THREE.Mesh(new THREE.CylinderGeometry(S.rad*.18,S.rad*.22,L,10),skin);arm.position.copy(dir).multiplyScalar(L/2);arm.quaternion.setFromUnitVectors(V(0,1,0),dir);grp.add(arm);parts.tunas.push(arm);
      const hand=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),skin);hand.scale.set(S.rad*.4,S.rad*.12,S.rad*.32);const hpos=dir.clone().multiplyScalar(L);hand.position.copy(hpos);grp.add(hand);parts.tunas.push(hand);
      if(lv>=2.5){const ray=new THREE.CylinderGeometry(S.rad*.035,S.rad*.035,S.rad*(lv>=3.5?.45:.3),6);for(let k=0;k<5;k++){const f=new THREE.Mesh(ray,lv>=3.5?skin:new THREE.MeshStandardMaterial({color:lin(0xd99a8a)}));f.position.copy(hpos).add(V((k-2)*S.rad*.09,0,0)).addScaledVector(dir,S.rad*(lv>=3.5?.38:.18));f.quaternion.setFromUnitVectors(V(0,1,0),dir);grp.add(f);parts.tunas.push(f)}}}};
  limb(.68,S.ul,true);limb(.3,S.ll,false);
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(S.rad*.35,S.rad*.35,.25,12),new THREE.MeshStandardMaterial({color:lin(0xe8c8c0),roughness:.4,transparent:true,opacity:.85}));const cu=.47;cord.position.copy(P(cu)).addScaledVector(inward(cu),rf(cu)+.1);cord.quaternion.setFromUnitVectors(V(0,1,0),inward(cu));g.add(cord);parts.cord=[cord];
  if(S.tail>0)parts.ekor=[body];
  /* kulit menyatu dari SDF: tubuh lengkung, kepala, tonjolan jantung, arkus faring, somit, tunas/lempeng anggota gerak.
     Mesh-mesh di atas tetap ada sebagai proksi pick tak terlihat. */
  {const SD=GNSdf,a3=v=>[v.x,v.y,v.z],L=[],k=S.rad*.35;const N=26;for(let i=0;i<N;i++){const ua=u0+(1-u0)*i/N*.92,ub=u0+(1-u0)*(i+1)/N*.92;L.push([SD.cone(a3(P(ua)),a3(P(ub)),rf(ua),rf(ub)),k*.3])}
    L.push([SD.ellipsoid(a3(hp),[S.head*1.05,S.head,S.head*.9]),S.head*.45]);
    L.push([SD.sphere(a3(ht.position),S.heart*1.2),S.heart*.5]);
    parts.arkus.forEach(m=>L.push([SD.ellipsoid(a3(m.position),[.04,.03,.045]),.03]));
    parts.somit.forEach(m=>L.push([SD.sphere(a3(m.position),.03),.025]));
    g.updateMatrixWorld(true);const vv=V(),vw=V();
    parts.tunas.forEach(m=>{m.geometry.computeBoundingBox();const bx=m.geometry.boundingBox;if(m.geometry.type==='CylinderGeometry'){vv.set(0,bx.min.y,0);vw.set(0,bx.max.y,0);m.localToWorld(vv);m.localToWorld(vw);if(m.geometry.parameters.radiusTop<S.rad*.1)return;L.push([SD.cone(a3(vv),a3(vw),Math.max(.05,m.geometry.parameters.radiusBottom*1.5),Math.max(.045,m.geometry.parameters.radiusTop*1.5)),k*.4])}
      else{vv.set(0,0,0);m.localToWorld(vv);const sc=m.scale;L.push([SD.ellipsoid(a3(vv),[Math.max(.05,sc.x),Math.max(.045,sc.y),Math.max(.05,sc.z)],null),k*.5])}});
    const pts=[...Array(30)].map((_,i)=>P(i/29));pts.push(hp);const bb=new THREE.Box3().setFromPoints(pts).expandByScalar(S.head*1.3+.12);
    const key='emb'+cs;const geo=embryo.cache[key]||(embryo.cache[key]=(()=>{const gm=SD.mesh(SD.union(L),[bb.min.x,bb.min.y,bb.min.z,bb.max.x,bb.max.y,bb.max.z],cs>=17?60:52);
      const hc=ht.position;SD.tint(gm,(x,y,z)=>{const d=Math.hypot(x-hc.x,y-hc.y,z-hc.z),h=Math.max(0,1-d/(S.heart*1.8));return[1,1-.3*h,1-.25*h]});return gm})());
    const sm=SD.skin(cs<17?0xf0c4b4:0xecb4a2,{glow:0x5a1a10,extra:{transparent:true,opacity:1,roughness:.42}});
    const ghost=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
    g.children.slice().forEach(m=>{if(m.isMesh&&!parts.mata.includes(m)&&!parts.cord.includes(m)){m.material=ghost;m.userData.ghost=1}else if(m.isGroup)m.traverse(c=>{if(c.isMesh){c.material=ghost;c.userData.ghost=1}})});
    const skm=new THREE.Mesh(geo,sm);g.add(skm);parts.body.push(skm);skin.dispose();skin=sm;
    parts.mata.forEach(m=>{m.material.color.set(lin(cs>=17?0x3a2430:0x9a7a80));m.material.roughness=.3;m.position.add(V(0,0,.012))})}
  if(A)for(const [k,arr] of Object.entries(parts)){if(k==='cord'||k==='ekor')continue;arr.forEach(m=>A.pk(m,pre+(k==='body'?'tubuh':k),k==='body'?0:1))}
  const bb=new THREE.Box3().setFromObject(g),sz=bb.getSize(V()),c=bb.getCenter(V());const sc=1/Math.max(sz.x,sz.y);g.children.forEach(m=>m.position.sub(c));const out=new THREE.Group();out.add(g);g.scale.setScalar(sc);out.userData={parts,skin};return out}
embryo.cache={};GNBio.embryo=embryo;

/* ======================= SCENE 05 — ORGANOGENESIS & CARNEGIE STAGES ======================= */
HJ.gnScene({id:'g03-organ',journey:'G03',n:'05',title:'Organogenesis & Carnegie stages',place:'G03 · Scene 05 · Embrio minggu ke-4–8 (model skematis, ukuran tampilan disamakan)',
  stage:{top:'#1a1830',bot:'#05040c',title:['Carnegie stages','ukuran tampilan disamakan · lihat papan untuk ukuran sebenarnya']},steps:'organ',
  intro:['Embrio ditampilkan dengan ukuran tampilan sama agar bentuknya dapat dibandingkan. Panjang sebenarnya 1,5–31 mm.'],
  next:{id:'g03-check',label:'Scene 06 · Knowledge checkpoint',text:['Scene 06 · Knowledge checkpoint','G03 The Embryonic World']},
  build(ctx,A){const C=V(0,1.45,-1.7),CSS=[10,12,14,17,20,23];const embs=CSS.map(cs=>{const e=embryo(cs,A,'e:');e.scale.setScalar(.85);e.position.copy(C);e.rotation.y=-.35;A.add(e);e.visible=false;return e});
    const brd=HJ.gnBoard(ctx,560,330,.66,()=>{},V(-1.35,1.8,-1.3));const draw=i=>(x,w,h)=>{const c=HJ.G03_CS[i];x.fillStyle='rgba(10,8,20,.9)';x.fillRect(0,0,w,h);x.strokeStyle='#8fd0a0';x.lineWidth=3;x.strokeRect(2,2,w-4,h-4);
      HJ.gnFont(x,34,800);x.fillStyle='#fff';x.fillText('Carnegie stage '+c.cs,20,48);HJ.gnFont(x,22,600);x.fillStyle='#bfe8c8';x.fillText('Usia: '+c.day+' setelah fertilisasi',20,90);x.fillText('Panjang: '+c.len,20,122);
      HJ.gnFont(x,19,500);x.fillStyle='#eee';const words=c.feat.split(' ');let line='',y=165;words.forEach(wd=>{if((line+wd).length>44){x.fillText(line,20,y);y+=28;line=''}line+=wd+' '});x.fillText(line,20,y);
      // bilah ukuran sebenarnya relatif (maks 31 mm)
      const mm=parseFloat(c.len.replace('±','').split('–')[1]);x.fillStyle='#8fd0a0';x.fillRect(20,h-46,Math.max(4,mm/31*(w-40)),14);HJ.gnFont(x,15,500);x.fillStyle='#bbb';x.fillText('panjang relatif terhadap stage 23 · usia = kisaran, bukan patokan',20,h-12)};
    const L=A.D;L('Tonjolan jantung',C.clone().add(V(.33,-.05,.2)),()=>st>=0,.045);L('Arkus faring',C.clone().add(V(.33,.2,.2)),()=>[1,2].includes(st),.04);L('Tunas anggota gerak',C.clone().add(V(.3,-.3,.25)),()=>st>=1,.04);L('Somit',C.clone().add(V(-.42,0,.15)),()=>st<=2,.04);
    let st=0,fade=1;
    return{vps:[{name:'Depan',x:0,z:0,yaw:0},{name:'Dekat',x:.15,z:-.85,yaw:0}],
      onStep:(i,inst)=>{st=i;fade=inst?1:0;embs.forEach((e,k)=>e.visible=k===i);brd.userData.redraw(draw(i))},missionStep:2,
      update(c,dt,sdt){fade=Math.min(1,fade+dt*1.5);const e=embs[st];e.scale.setScalar(.85*(.9+.1*E(fade)));if(!HJ.settings.reduceMotion)e.rotation.y=-.35+Math.sin(performance.now()/2500)*.25}}}});

/* ======================= SCENE 06 — KNOWLEDGE CHECKPOINT ======================= */
HJ.gnScene({id:'g03-check',journey:'G03',n:'06',title:'Knowledge checkpoint',lab:true,ambient:'hub',place:'G03 · Scene 06 · Knowledge checkpoint',
  intro:['Misi akhir G03: urutan perkembangan, anggota gerak, Carnegie stages, lapisan germinal, dan jantung embrio.','·Di Practice dan Assessment, label disembunyikan selama misi identifikasi.'],
  next:{id:'g03-report',label:'Lihat laporan pembelajaran',text:['Laporan pembelajaran','G03 The Embryonic World']},
  build(ctx,A){const e=embryo(14,A,'k:');e.scale.setScalar(.75);e.position.set(0,1.35,-2.1);A.add(e);
    const e2=embryo(23,null,'');e2.scale.setScalar(.45);e2.position.set(1.3,1.35,-1.6);e2.rotation.y=-.6;A.add(e2);
    const e0=embryo(10,null,'');e0.scale.setScalar(.45);e0.position.set(-1.3,1.35,-1.6);e0.rotation.y=.6;A.add(e0);
    [[V(-1.3,1.75,-1.6),'CS 10 · ±1,5–3 mm'],[V(0,1.9,-2.1),'CS 14 · ±5–7 mm'],[V(1.3,1.75,-1.6),'CS 23 · ±27–31 mm']].forEach(([p,t])=>{const l=textPlane([t],{w:512,h:80,ww:.42,fs:32,pad:40});l.position.copy(p);l.lookAt(0,1.6,0);A.add(l)});
    return{scale:[[e,.75]]}}});
})();
