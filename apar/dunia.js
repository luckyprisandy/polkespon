/* AVATAR · Modul K3-1: ruang jaga perawat, model APAR, api, dan semburan. Dipanggil dari main.js: APAR.dunia(K) */
APAR.dunia=function(K){
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{S}=K,FN='Inter,system-ui,sans-serif';
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const LAM=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:lin(c)},o));
const PHO=(c,s=60,o={})=>new THREE.MeshPhongMaterial(Object.assign({color:lin(c),shininess:s,specular:lin(0x666666)},o));
function ctex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
const room=new THREE.Group();S.add(room);S.background=lin(0xdfe6e6);
const bx=(w,h,d,m,x,y,z,p)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);(p||room).add(b);return b};
const cy=(r0,r1,h,m,x,y,z,p,s=20)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,s),m);b.position.set(x,y,z);(p||room).add(b);return b};
const plane=(w,h,t,x,y,z,ry,p,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(Object.assign({map:t},o)));m.position.set(x,y,z);m.rotation.y=ry||0;(p||room).add(m);return m};
const BLOB=ctex(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
const blob=(x,z,r,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r,r),new THREE.MeshBasicMaterial({map:BLOB,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.006,z);(p||room).add(m);return m};

/* ================= Ruang jaga perawat: x -4..4, z -4,5..5 ================= */
const wall=LAM(0xd3dcd9),pan=LAM(0x9fc4c0),trim=LAM(0x2c7a76),dark=LAM(0x37403f),wood=LAM(0xa9825c),steel=PHO(0xb8c0c4,80),white=LAM(0xe2e7e5);
{const fl=new THREE.Mesh(new THREE.PlaneGeometry(8,9.5),new THREE.MeshLambertMaterial({map:ctex(512,512,(x,w,h)=>{x.fillStyle='#aab5b1';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'70,90,90'},${Math.random()*.09})`;x.fillRect(Math.random()*w,Math.random()*h,3,3)}x.strokeStyle='rgba(90,110,108,.35)';x.lineWidth=3;x.strokeRect(0,0,w,h)},[6,7])}));fl.rotation.x=-Math.PI/2;fl.position.z=.25;room.add(fl);
 bx(8.1,3,.1,wall,0,1.5,-4.55);bx(.1,3,9.6,wall,4.05,1.5,.25);
 bx(.1,3,1.5,wall,-4.05,1.5,-3.8);bx(.1,3,6.85,wall,-4.05,1.5,1.62);bx(.1,.9,1.25,wall,-4.05,2.55,-2.42);          // dinding kiri dengan lubang pintu gudang
 bx(3.2,3,.1,wall,-2.45,1.5,5.05);bx(3.2,3,.1,wall,2.45,1.5,5.05);bx(1.7,.7,.1,wall,0,2.65,5.05);                      // dinding pintu keluar
 bx(8.1,.1,9.6,new THREE.MeshBasicMaterial({color:lin(0xf0f3f2)}),0,3.02,.25);
 bx(8,.9,.02,pan,0,.45,-4.49);bx(.02,.9,9.5,pan,3.99,.45,.25);bx(.02,.9,1.45,pan,-3.99,.45,-3.78);bx(.02,.9,6.8,pan,-3.99,.45,1.6);
 bx(8,.05,.03,trim,0,.92,-4.48);bx(.03,.05,9.5,trim,3.98,.92,.25);bx(.03,.05,1.45,trim,-3.98,.92,-3.78);bx(.03,.05,6.8,trim,-3.98,.92,1.6);
 for(const [x,z] of[[-2,-2.4],[2,-2.4],[-2,2],[2,2]]){bx(1.2,.03,.6,new THREE.MeshBasicMaterial({color:0xffffff}),x,2.96,z)}
 plane(3.2,.5,ctex(1536,240,(x,w,h)=>{x.fillStyle='#0d4f4c';x.fillRect(0,0,w,h);x.fillStyle='#bcdc12';x.fillRect(0,h-14,w,14);x.fillStyle='#fff';x.font=`700 112px ${FN}`;x.textAlign='center';x.fillText('Ruang Jaga Perawat',w/2,150)}),0,2.6,-4.48);
 /* gudang linen di balik dinding kiri */
 const gd=LAM(0xd9dedb);bx(1.5,3,.1,gd,-4.85,1.5,-3.1);bx(1.5,3,.1,gd,-4.85,1.5,-1.75);bx(.1,3,1.4,gd,-5.6,1.5,-2.42);bx(1.5,.1,1.4,gd,-4.85,3.0,-2.42);bx(1.5,.02,1.3,LAM(0xaab4b0),-4.85,0,-2.42);
 for(let r=0;r<3;r++){bx(.45,.03,1.25,wood,-5.3,.55+r*.55,-2.42);for(let i=0;i<4;i++)bx(.36,.2,.24,LAM([0xe8eef2,0xcfe0ea,0xf5f1e6][(i+r)%3]),-5.3,.67+r*.55,-2.86+i*.3)}
 plane(.62,.16,ctex(512,132,(x,w,h)=>{x.fillStyle='#0d4f4c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`700 64px ${FN}`;x.textAlign='center';x.fillText('Gudang Linen',w/2,88)}),-3.98,2.28,-2.42,Math.PI/2);
 /* meja perawat (kiri belakang) */
 bx(1.9,.05,.75,white,-2.1,.98,-3.7);bx(1.8,.95,.6,pan,-2.1,.48,-3.75);bx(.42,.3,.03,dark,-2.3,1.28,-3.8);bx(.05,.14,.05,dark,-2.3,1.07,-3.8);for(let i=0;i<4;i++)bx(.3,.04,.22,LAM([0xe0a24a,0x4a8ac0,0xc85a5a,0x6aa870][i]),-1.45,1.03+i*.04,-3.7);blob(-2.1,-3.65,2.4);
 /* meja administrasi (kanan belakang) */
 bx(1.7,.05,.8,wood,1.75,.77,-3.5);for(const x of[.97,2.53])bx(.05,.75,.7,wood,x,.375,-3.5);blob(1.75,-3.4,2.1);bx(.28,.02,.2,white,1.15,.805,-3.3);
 /* pintu keluar */
 bx(.06,2.35,.14,trim,-.85,1.17,5);bx(.06,2.35,.14,trim,.85,1.17,5);bx(1.76,.06,.14,trim,0,2.33,5);bx(3,3,.1,LAM(0xcfd8d4),0,1.5,7.4);bx(3,.02,2.4,LAM(0xb9c3bf),0,0,6.2);bx(.1,3,2.4,LAM(0xdde3e0),-1.5,1.5,6.2);bx(.1,3,2.4,LAM(0xdde3e0),1.5,1.5,6.2);bx(3,.1,2.4,white,0,3,6.2);
 const ex=ctex(512,160,(x,w,h)=>{x.fillStyle='#0a8a4a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`800 84px ${FN}`;x.textAlign='center';x.fillText('KELUAR  →',w/2,110)});plane(.9,.28,ex,0,2.62,4.98,Math.PI);
 const jj=ctex(256,512,x=>{x.strokeStyle='rgba(10,138,74,.85)';x.lineWidth=36;x.lineJoin='round';for(const y of[130,330]){x.beginPath();x.moveTo(60,y);x.lineTo(128,y+80);x.lineTo(196,y);x.stroke()}});
 for(const z of[1.2,3.4]){const p=new THREE.Mesh(new THREE.PlaneGeometry(.5,1),new THREE.MeshBasicMaterial({map:jj,transparent:true,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.set(0,.008,z);room.add(p)}
 /* bangku, tanaman, tabung oksigen, poster */
 for(const z of[1.2,2.3]){bx(.5,.05,.95,LAM(0x2f7f8f),-3.6,.45,z);bx(.05,.5,.95,LAM(0x2f7f8f),-3.86,.72,z);for(const d of[-.4,.4])bx(.4,.42,.04,dark,-3.6,.21,z+d)}
 for(const [x,z] of[[3.6,-4.05],[-3.6,4.5]]){cy(.18,.14,.36,LAM(0xd9d4ca),x,.18,z);for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),LAM(0x3f8a4f));l.scale.y=1.4;l.position.set(x+(Math.random()-.5)*.28,.55+Math.random()*.4,z+(Math.random()-.5)*.28);room.add(l)}blob(x,z,.8)}
 plane(.75,1.05,ctex(512,720,(x,w,h)=>{x.fillStyle='#fffdf8';x.fillRect(0,0,w,h);x.fillStyle='#c62828';x.fillRect(0,0,w,104);x.fillStyle='#fff';x.font=`800 52px ${FN}`;x.fillText('Cara pakai APAR',34,70);
  [['P','Tarik pin'],['A','Arahkan ke pangkal api'],['S','Tekan tuas'],['S','Sapukan kiri kanan']].forEach(([a,b],i)=>{const y=190+i*122;x.fillStyle='#c62828';x.beginPath();x.arc(80,y,42,0,7);x.fill();x.fillStyle='#fff';x.font=`800 50px ${FN}`;x.textAlign='center';x.fillText(a,80,y+18);x.textAlign='left';x.fillStyle='#1c2b2a';x.font=`600 31px ${FN}`;x.fillText(b,140,y+11)});
  x.fillStyle='#0a6a3a';x.font=`700 30px ${FN}`;x.fillText('Ragu? Keluar dan tutup pintu.',34,h-32)}),3.98,1.62,.1,-Math.PI/2)}

/* properti tiap skenario */
const prop={s1:new THREE.Group(),s2:new THREE.Group(),s3:new THREE.Group()};for(const k in prop)room.add(prop[k]);
{const p=prop.s1;const bin=new THREE.Mesh(new THREE.CylinderGeometry(.2,.16,.42,24,1,true),new THREE.MeshPhongMaterial({color:lin(0x6d7a80),side:THREE.DoubleSide,shininess:40}));bin.position.set(-.35,.21,-2.7);p.add(bin);
 for(let i=0;i<9;i++){const k=new THREE.Mesh(new THREE.IcosahedronGeometry(.07,0),LAM(0xf3efe2));const a=i*2.4,r=i<5?.09:.36;k.position.set(-.35+Math.cos(a)*r,i<5?.36:.06,-2.7+Math.sin(a)*r*.6);p.add(k)}blob(-.35,-2.7,1,p)}
const layar=new THREE.MeshBasicMaterial({color:lin(0x2b6f9a)});
{const p=prop.s2;bx(.62,.38,.04,dark,1.75,1.1,-3.5,p);const s=new THREE.Mesh(new THREE.PlaneGeometry(.57,.33),layar);s.position.set(1.75,1.1,-3.478);p.add(s);bx(.06,.14,.06,dark,1.75,.87,-3.52,p);bx(.22,.02,.16,dark,1.75,.805,-3.5,p);
 bx(.44,.025,.15,LAM(0x22282a),1.7,.81,-3.2,p);bx(.18,.4,.4,LAM(0x2a3033),2.28,1,-3.5,p);bx(.4,.05,.08,white,1.35,.83,-3.62,p)}
let genangan;{const p=prop.s3;bx(.7,.03,.45,steel,.9,.85,-3.4,p);bx(.7,.03,.45,steel,.9,.35,-3.4,p);for(const [x,z] of[[.58,-3.6],[1.22,-3.6],[.58,-3.2],[1.22,-3.2]])cy(.012,.012,.9,steel,x,.45,z,p,8);blob(.9,-3.4,1.1,p);
 cy(.035,.035,.14,LAM(0xeaf4f8),.75,.935,-3.4,p);bx(.2,.06,.14,LAM(0x5a9fb0),1.05,.895,-3.4,p);
 const b=cy(.04,.04,.16,LAM(0xeaf4f8),.68,.04,-2.75,p);b.rotation.z=Math.PI/2;b.rotation.y=.4;
 genangan=new THREE.Mesh(new THREE.CircleGeometry(.62,40),new THREE.MeshPhongMaterial({color:lin(0x9fc4d2),transparent:true,opacity:.5,shininess:140,depthWrite:false}));genangan.rotation.x=-Math.PI/2;genangan.scale.y=.45;genangan.position.set(.15,.01,-2.6);p.add(genangan)}
/* tabung oksigen, ikut menjauh saat api dibatasi */
const oksigen=new THREE.Group();room.add(oksigen);cy(.09,.09,.95,PHO(0xf2f4f4,70),0,.55,0,oksigen);{const t=new THREE.Mesh(new THREE.SphereGeometry(.09,16,8,0,7,0,1.57),PHO(0xf2f4f4,70));t.position.y=1.025;oksigen.add(t)}cy(.02,.02,.1,steel,0,1.15,0,oksigen);bx(.26,.03,.26,dark,0,.06,0,oksigen);blob(0,0,.5,oksigen);
plane(.13,.2,ctex(130,200,x=>{x.fillStyle='#fff';x.fillRect(0,0,130,200);x.fillStyle='#1c2b2a';x.font=`800 70px ${FN}`;x.textAlign='center';x.fillText('O₂',65,120)}),0,.65,.092,0,oksigen);

/* pintu gudang (engsel di z=-3,03) */
const pintu=new THREE.Group();pintu.position.set(-4,0,-3.03);room.add(pintu);bx(.05,2.08,1.22,LAM(0x7aa5a0),0,1.05,.61,pintu);bx(.06,.45,.3,LAM(0xcfe6ea),0,1.55,.61,pintu);cy(.018,.018,.14,steel,.06,1.02,1.1,pintu);const pintuPick=bx(.3,2.1,1.25,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),-3.9,1.05,-2.42);K.pick(pintuPick,'pintu');
let pintuT=1.75,pintuA=1.75;pintu.rotation.y=pintuA;
/* titik panggil alarm, bel, dan panel MCB di dinding kanan */
const alarm=new THREE.Group();alarm.position.set(3.97,1.4,3.05);alarm.rotation.y=-Math.PI/2;room.add(alarm);bx(.16,.16,.05,PHO(0xc62828),0,0,.02,alarm);bx(.09,.09,.012,white,0,0,.05,alarm);const almBtn=cy(.028,.028,.015,PHO(0x1c1c1c),0,0,.06,alarm);almBtn.rotation.x=Math.PI/2;
plane(.34,.15,ctex(340,150,x=>{x.fillStyle='#c62828';x.fillRect(0,0,340,150);x.fillStyle='#fff';x.font=`800 44px ${FN}`;x.textAlign='center';x.fillText('ALARM',170,62);x.fillText('KEBAKARAN',170,116)}),0,.2,.012,0,alarm);
const lampu=new THREE.Mesh(new THREE.SphereGeometry(.06,16,10),new THREE.MeshBasicMaterial({color:0x5a1414}));lampu.position.set(0,.42,.04);alarm.add(lampu);
const almPick=bx(.4,.6,.2,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,.08,.06,alarm);K.pick(almPick,'alarm');
const mcb=new THREE.Group();mcb.position.set(3.97,1.45,-1.7);mcb.rotation.y=-Math.PI/2;room.add(mcb);bx(.46,.56,.08,LAM(0xd8dcda),0,0,.03,mcb);bx(.38,.16,.02,LAM(0x2a3033),0,.02,.075,mcb);const tuas=[];for(let i=0;i<5;i++)tuas.push(bx(.035,.06,.04,i===2?PHO(0xc62828):white,-.13+i*.065,.04,.1,mcb));
plane(.4,.09,ctex(400,90,x=>{x.fillStyle='#ffd23c';x.fillRect(0,0,400,90);x.fillStyle='#1c1c1c';x.font=`800 48px ${FN}`;x.textAlign='center';x.fillText('PANEL LISTRIK',200,62)}),0,.36,.012,0,mcb);
const mcbPick=bx(.6,.8,.24,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,.05,.08,mcb);K.pick(mcbPick,'mcb');
const almL=new THREE.PointLight(0xff3020,0,9,2);almL.position.set(2.8,2.6,2.6);S.add(almL);

/* ================= Model APAR. Titik asal di gagang, tabung menggantung ke bawah ================= */
const merah=PHO(0xc41f1f,90),karat=PHO(0x8a5a3a,10),hitam=PHO(0x1b1d20,40),kuning=PHO(0xffcf2e,60),segel=PHO(0xf4c400,40);
const labelTex={};function label(t){if(labelTex[t])return labelTex[t];const J=APAR.JENIS[t];return labelTex[t]=ctex(512,640,(x,w,h)=>{x.fillStyle='#f7f7f2';x.fillRect(0,0,w,h);x.fillStyle={serbuk:'#1d5fae',co2:'#1c1c1c',air:'#0a8a8a'}[t];x.fillRect(0,0,w,170);x.fillStyle='#fff';x.textAlign='center';x.font=`800 ${t==='serbuk'?72:110}px ${FN}`;x.fillText(J.pendek,w/2,118);
 x.fillStyle='#1c2b2a';x.font=`700 44px ${FN}`;x.fillText('Untuk golongan',w/2,240);const W=J.gol.length*130;J.gol.forEach((g,i)=>{const cx=w/2-W/2+65+i*130;x.fillStyle={A:'#2e8b3d',B:'#c62828',C:'#1d5fae'}[g];x.fillRect(cx-52,275,104,104);x.fillStyle='#fff';x.font=`800 80px ${FN}`;x.fillText(g,cx,355)});
 x.fillStyle='#c62828';x.font=`700 40px ${FN}`;const no={serbuk:'',co2:'Jangan pegang corong',air:'Bukan untuk listrik'}[t];if(no)x.fillText(no,w/2,445);x.fillStyle='#8a9290';for(let i=0;i<4;i++)x.fillRect(70,490+i*32,w-140-i*40,10)})}
/* jarum: -1 kurang, 0 hijau, 1 berlebih */
APAR.gambarJarum=(x,cx,cy2,r,j)=>{const A0=Math.PI*.8,A1=Math.PI*2.2,L=A1-A0;x.fillStyle='#fff';x.beginPath();x.arc(cx,cy2,r,0,7);x.fill();x.lineWidth=r*.24;for(const [a,b,c] of[[0,.33,'#d23b3b'],[.33,.67,'#2ba24c'],[.67,1,'#d23b3b']]){x.strokeStyle=c;x.beginPath();x.arc(cx,cy2,r*.72,A0+L*a,A0+L*b);x.stroke()}
 const a=A0+L*(.5+j*.38);x.strokeStyle='#111';x.lineWidth=r*.09;x.beginPath();x.moveTo(cx,cy2);x.lineTo(cx+Math.cos(a)*r*.78,cy2+Math.sin(a)*r*.78);x.stroke();x.fillStyle='#111';x.beginPath();x.arc(cx,cy2,r*.12,0,7);x.fill();x.strokeStyle='#333';x.lineWidth=r*.08;x.beginPath();x.arc(cx,cy2,r*.97,0,7);x.stroke()};
function mulut(t){const g=new THREE.Group();   // moncong menghadap -Z
 const add=(r0,r1,h,m,z)=>{const c=cy(r0,r1,h,m,0,0,z,g);c.rotation.x=-Math.PI/2;return c};
 if(t==='co2'){add(.012,.012,.1,steel,-.02);add(.014,.014,.09,hitam,.0);add(.055,.018,.2,hitam,-.17);g.userData.z=-.27}
 else if(t==='air'){add(.009,.013,.14,hitam,-.05);g.userData.z=-.12}
 else{add(.02,.013,.1,hitam,-.04);g.userData.z=-.09}return g}
/* selang yang bentuknya diperbarui dari titik ke titik */
function selang(r=.011){const N=18,R=7,pos=new Float32Array((N+1)*R*3),idx=[];for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*R+j,b=i*R+(j+1)%R;idx.push(a,b,a+R,b,b+R,a+R)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);const m=new THREE.Mesh(g,hitam);m.frustumCulled=false;const p=V(),q=V(),n=V(),b=V(),ref=V(.13,.2,.97);
 const bez=(o,a,c,d,e,u)=>{const w=1-u;return o.set(0,0,0).addScaledVector(a,w*w*w).addScaledVector(c,3*w*w*u).addScaledVector(d,3*w*u*u).addScaledVector(e,u*u*u)};
 m.userData.set=(a,c,d,e)=>{for(let i=0;i<=N;i++){const u=i/N;bez(p,a,c,d,e,u);bez(q,a,c,d,e,Math.min(1,u+.02)).sub(bez(b,a,c,d,e,Math.max(0,u-.02))).normalize();n.crossVectors(q,ref).normalize();b.crossVectors(q,n);for(let j=0;j<R;j++){const t=j/R*6.283,cs=Math.cos(t)*r,sn=Math.sin(t)*r,k=(i*R+j)*3;pos[k]=p.x+n.x*cs+b.x*sn;pos[k+1]=p.y+n.y*cs+b.y*sn;pos[k+2]=p.z+n.z*cs+b.z*sn}}g.attributes.position.needsUpdate=true;g.computeVertexNormals()};return m}
function buat(t,o={}){const g=new THREE.Group(),r=t==='co2'?.068:.08,h=t==='co2'?.5:.42,top=-.085;
 const pr=[[0,-h],[r*.85,-h],[r,-h+.02],[r,-.07],[r*.86,-.03],[r*.5,-.005],[.022,0]].map(p=>new THREE.Vector2(p[0],p[1]));const bd=new THREE.Mesh(new THREE.LatheGeometry(pr,30),merah);bd.position.y=top;g.add(bd);
 const lb=new THREE.Mesh(new THREE.CylinderGeometry(r+.0015,r+.0015,h*.52,24,1,true,-1.05,2.1),new THREE.MeshLambertMaterial({map:label(t)}));lb.position.y=top-h*.47;g.add(lb);
 cy(.021,.024,.06,steel,0,top+.025,0,g);
 const gag=bx(.02,.012,.15,hitam,0,-.025,.03,g);const tu=new THREE.Group();tu.position.set(0,-.005,-.04);g.add(tu);bx(.02,.01,.16,hitam,0,.012,.075,tu).rotation.x=-.12;
 const pin=new THREE.Group();pin.position.set(0,-.014,0);g.add(pin);const ps=cy(.004,.004,.06,steel,0,0,0,pin,8);ps.rotation.z=Math.PI/2;const rg=new THREE.Mesh(new THREE.TorusGeometry(.019,.0038,8,20),kuning);rg.position.x=.048;pin.add(rg);const sg=bx(.012,.035,.012,segel,-.026,-.012,0,pin);sg.rotation.z=.3;if(o.tanpaPin)pin.visible=false;
 if(t!=='co2'){const d=new THREE.Mesh(new THREE.CircleGeometry(.024,24),new THREE.MeshBasicMaterial({map:ctex(128,128,x=>APAR.gambarJarum(x,64,64,62,o.jarum||0))}));d.position.set(0,top+.035,.036);g.add(d);const cs=cy(.026,.026,.014,steel,0,top+.035,.027,g);cs.rotation.x=Math.PI/2}
 const sl=selang();g.add(sl);const out=V(-.024,top+.03,0);const mu=mulut(t);g.add(mu);const kait=()=>{mu.visible=true;mu.position.set(-r-.03,top-h*.62,.02);mu.rotation.set(-Math.PI/2,0,0);sl.userData.set(out,V(-.15,top+.06,0),V(-r-.07,top-h*.2,.02),V(-r-.03,top-h*.6,.02))};kait();
 if(o.selang){const c=new THREE.Mesh(new THREE.TorusGeometry(.0135,.006,8,14),PHO(0xe8d9b0,5));c.position.set(-.105,top-.03,.012);c.rotation.x=1.2;g.add(c);const c2=c.clone();c2.position.set(-.112,top-.075,.014);g.add(c2)}
 if(o.karat){const c=new THREE.Mesh(new THREE.CylinderGeometry(r+.001,r+.001,.05,24,1,true),karat);c.position.y=top-h+.05;g.add(c)}
 return{g,t,pin,tuas:tu,sl,mu,out,kait,tinggi:h-top}}

/* rak APAR di dinding kanan: puncak 1,15 m, tanda segitiga 125 cm */
const tanda=ctex(512,460,(x,w)=>{x.fillStyle='#d01f1f';x.beginPath();x.moveTo(w/2,8);x.lineTo(w-8,452);x.lineTo(8,452);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=10;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.font=`800 44px ${FN}`;x.fillText('ALAT',w/2,225);x.fillText('PEMADAM',w/2,272);x.fillText('API',w/2,319);x.beginPath();x.moveTo(w/2,430);x.lineTo(w/2-40,370);x.lineTo(w/2-14,370);x.lineTo(w/2-14,335);x.lineTo(w/2+14,335);x.lineTo(w/2+14,370);x.lineTo(w/2+40,370);x.closePath();x.fill()});
const rak=['serbuk','co2','air'].map((t,i)=>{const z=1.0+i*.62,a=buat(t);a.g.position.set(3.86,1.12,z);a.g.rotation.y=-Math.PI/2;room.add(a.g);a.rumah=a.g.position.clone();
 plane(.35,.31,tanda,3.985,1.43,z,-Math.PI/2,room,{transparent:true});bx(.08,.04,.06,steel,3.95,1.08,z);
 const p=bx(.45,1.1,.56,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),3.8,.95,z);K.pick(p,'apar:'+t);a.pick=p;return a});

/* ================= Partikel ================= */
const sprite=(f)=>{const t=ctex(128,128,f);t.encoding=THREE.LinearEncoding;return t};
const halus=(a,b)=>x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)};
const awan=x=>{for(let i=0;i<16;i++){const a=i*2.4,r=8+i*1.9,cx=64+Math.cos(a)*r,cy=64+Math.sin(a)*r,g=x.createRadialGradient(cx,cy,0,cx,cy,26);g.addColorStop(0,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}};
const lidah=x=>{x.translate(64,0);for(const [w,h,a] of[[44,118,.28],[32,100,.4],[20,78,.6]]){const g=x.createLinearGradient(0,126-h,0,126);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.45,`rgba(255,255,255,${a})`);g.addColorStop(.85,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,126-h);x.bezierCurveTo(w*.35,126-h*.6,w,126-h*.4,w*.55,118);x.quadraticCurveTo(0,130,-w*.55,118);x.bezierCurveTo(-w,126-h*.4,-w*.35,126-h*.6,0,126-h);x.fill()}};
const LAP=[];
/* tambah: 1 = cahaya murni, 0 = tertutup biasa (warna sudah dikalikan alfa) */
function lapis(n,tex,tambah,order){const g=new THREE.BufferGeometry();for(const [k,s] of[['position',3],['size',1],['col',4]])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*s),s).setUsage(THREE.DynamicDrawUsage));
 const m=new THREE.ShaderMaterial({uniforms:{map:{value:tex},scale:{value:900},add:{value:tambah}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
  vertexShader:'attribute float size;attribute vec4 col;varying vec4 vC;uniform float scale;void main(){vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*scale*projectionMatrix[1][1]/max(.15,-mv.z),700.);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D map;uniform float add;varying vec4 vC;void main(){float a=texture2D(map,gl_PointCoord).a*vC.a;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*a,a*(1.-add));}'});
 const p=new THREE.Points(g,m);p.frustumCulled=false;p.renderOrder=order;S.add(p);const L={p,m,n,P:Array.from({length:n},()=>({l:0}))};LAP.push(L);return L}
function langkah(L,dt,lahir,ubah){const a=L.p.geometry.attributes;for(let i=0;i<L.n;i++){const q=L.P[i];if(q.l<=0){q.s=q.a=0;lahir(q,i)}if(q.l>0){q.l-=dt/q.m;ubah(q,dt)}const o=q.l>0;a.position.setXYZ(i,q.x||0,o?q.y:-9,q.z||0);a.size.setX(i,o?q.s:0);a.col.setXYZW(i,q.r||0,q.g||0,q.b||0,o?q.a:0)}for(const k in a)a[k].needsUpdate=true}
const apiL=lapis(110,sprite(lidah),.62,12),asapL=lapis(60,sprite(awan),0,11),semL=lapis(150,sprite(awan),0,13),baraL=lapis(24,sprite(halus('rgba(255,255,255,1)','rgba(255,255,255,.5)')),.9,14);
const apiC=new THREE.PointLight(0xff8a30,0,7,2);S.add(apiC);
const hangus=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:BLOB,transparent:true,opacity:0,depthWrite:false}));hangus.rotation.x=-Math.PI/2;S.add(hangus);
const sisa=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:ctex(256,256,x=>{for(let i=0;i<60;i++){const a=Math.random()*6.3,r=Math.pow(Math.random(),.6)*90,cx=128+Math.cos(a)*r,cy=128+Math.sin(a)*r,g=x.createRadialGradient(cx,cy,0,cx,cy,34);g.addColorStop(0,'rgba(250,246,226,.35)');g.addColorStop(1,'rgba(250,246,226,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}}),transparent:true,opacity:0,depthWrite:false}));sisa.rotation.x=-Math.PI/2;S.add(sisa);
/* selubung asap di plafon saat api besar */
const kabut=new THREE.Mesh(new THREE.PlaneGeometry(8,9.4),new THREE.MeshBasicMaterial({color:lin(0x4a4a4c),transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));kabut.rotation.x=Math.PI/2;kabut.position.set(0,2.15,.25);kabut.renderOrder=10;S.add(kabut);const kabut2=kabut.clone();kabut2.material=kabut.material.clone();kabut2.position.y=2.45;S.add(kabut2);

/* ================= Api: beberapa sel di sepanjang pangkal, masing-masing punya panas 0..1 ================= */
let F=null;
const api={get F(){return F},
 mulai(sk){F={sk,c:V(...sk.tempat),k:sk.k,sel:[],w:sk.lebar};const sumbuZ=!!sk.besar;for(let i=0;i<sk.sel;i++){const u=sk.sel>1?i/(sk.sel-1)-.5:0;F.sel.push({p:V(F.c.x+(sumbuZ?0:u*sk.lebar),F.c.y+(sk===APAR.SKENARIO.s1?.32:0),F.c.z+(sumbuZ?u*sk.lebar:0)),h:sk.besar?1:.75})}
  hangus.scale.set(sk.lebar*2.2,sk.lebar*1.6,1);hangus.position.set(F.c.x,F.c.y+.012,F.c.z);hangus.material.opacity=0;sisa.scale.set(sk.lebar*3.2,sk.lebar*2.6,1);sisa.position.set(F.c.x,F.c.y+.014,F.c.z);sisa.material.opacity=0;for(const L of LAP)for(const q of L.P)q.l=0},
 henti(){F=null;for(const L of LAP)for(const q of L.P)q.l=0;hangus.material.opacity=sisa.material.opacity=0},
 panas:()=>F?F.sel.reduce((a,s)=>a+s.h,0)/F.sel.length:0};
const T={o:V(),d:V(),on:false,j:null};
function apiTick(dt,t){const H=api.panas();
 langkah(apiL,dt,(q,i)=>{if(!F)return;const s=F.sel[i%F.sel.length];if(s.h<.04||Math.random()>s.h*1.3)return;const k=F.k*(.45+.55*s.h),sp=F.w/F.sel.length*.75+.06;q.x=s.p.x+(Math.random()-.5)*(F.sk.besar?.7:sp);q.z=s.p.z+(Math.random()-.5)*(F.sk.besar?sp:.16);q.y=s.p.y+.04;q.vy=(.55+Math.random()*.75)*k;q.m=.38+Math.random()*.42;q.l=1;q.s0=(.36+Math.random()*.4)*k;q.f=Math.random()*6},
  (q,dt)=>{q.y+=q.vy*dt;q.x+=Math.sin(t*9+q.f)*.12*dt;const l=Math.max(0,q.l);q.s=q.s0*(.55+.75*Math.sin(Math.PI*Math.min(1,1.12-l)));q.r=1;q.g=.2+.62*l*l;q.b=.02+.3*l*l*l;q.a=.8*Math.min(1,l*2.2)*Math.min(1,(1-l)*7+.2)});
 langkah(asapL,dt,(q,i)=>{if(!F)return;const hot=H>.04||Math.random()<.25*(F.asap||0);if(!hot||Math.random()>.12)return;const s=F.sel[i%F.sel.length];q.x=s.p.x;q.z=s.p.z;q.y=s.p.y+.35*F.k*(H>.04?1:.2);q.vy=.45+Math.random()*.35;q.m=2+Math.random()*1.4;q.l=1;q.s0=.3+.3*F.k;q.a0=H>.04?.34:.22;q.vx=(Math.random()-.5)*.16+(F.sk.besar?.38:0)},
  (q,dt)=>{q.y=Math.min(2.85,q.y+q.vy*dt);q.x+=q.vx*dt;const l=Math.max(0,q.l);q.s=q.s0*(1+2.2*(1-l));q.r=q.g=q.b=.2;q.a=q.a0*Math.min(1,(1-l)*4)*l});
 langkah(baraL,dt,(q)=>{if(!F||H<.1||Math.random()>.05)return;const s=F.sel[Math.floor(Math.random()*F.sel.length)];q.x=s.p.x;q.z=s.p.z;q.y=s.p.y+.2;q.vy=.8+Math.random();q.vx=(Math.random()-.5)*.6;q.m=.7+Math.random()*.7;q.l=1},(q,dt)=>{q.y+=q.vy*dt;q.x+=q.vx*dt;q.s=.03;q.r=1;q.g=.6;q.b=.2;q.a=q.l});
 let lahir=0;const J=T.j&&APAR.JENIS[T.j],W={serbuk:[.93,.89,.74],co2:[.93,.96,1],air:[.62,.78,.9]}[T.j||'serbuk'];
 langkah(semL,dt,q=>{if(!T.on||lahir>=Math.ceil(150*dt/.62)+1)return;lahir++;const sp=T.j==='air'?.035:T.j==='co2'?.1:.085,k=Math.random()*dt;q.vx=(T.d.x+(Math.random()-.5)*sp*2)*J.laju;q.vy=(T.d.y+(Math.random()-.5)*sp*2)*J.laju;q.vz=(T.d.z+(Math.random()-.5)*sp*2)*J.laju;q.x=T.o.x+q.vx*k;q.y=T.o.y+q.vy*k;q.z=T.o.z+q.vz*k;q.m=T.j==='co2'?.55:.7;q.l=1;q.t=T.j},
  (q,dt)=>{const dr=Math.exp(-dt*(q.t==='air'?.4:2.4));q.vx*=dr;q.vy=q.vy*dr-(q.t==='air'?2.5:0)*dt;q.vz*=dr;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.y<.04){q.y=.04;q.vy=Math.abs(q.vy)*.12;q.vx*=.75;q.vz*=.75}if(q.z<-4.4){q.z=-4.4;q.vz*=-.1}const u=1-Math.max(0,q.l);q.s=q.t==='air'?.035+.16*u:.05+(q.t==='co2'?.55:.62)*u;q.r=W[0];q.g=W[1];q.b=W[2];q.a=(q.t==='air'?.5:.5)*Math.min(1,q.l*1.8)});
 if(F){apiC.position.set(F.c.x,F.c.y+.6,F.c.z+.4);if(F.sk.besar)apiC.position.x+=.9;apiC.intensity=Math.min(1.5,H*F.k*1.9)*(.8+.14*Math.sin(t*17)+.1*Math.sin(t*31));if(!F.sk.besar)hangus.material.opacity=Math.min(1,hangus.material.opacity+dt*.12*(H>.05))}else apiC.intensity=0;
 const kb=F&&F.sk.besar?(pintuT<.1?.32:.5):F&&H>.05?.06*F.k:0;kabut.material.opacity+=(kb-kabut.material.opacity)*Math.min(1,dt*.8);kabut2.material.opacity=kabut.material.opacity;kabut.visible=kabut2.visible=kabut.material.opacity>.01}

/* penanda sasaran aksi */
const tanda3=new THREE.Mesh(new THREE.RingGeometry(.16,.2,40),new THREE.MeshBasicMaterial({color:0xffd23c,transparent:true,depthTest:false}));tanda3.renderOrder=40;tanda3.visible=false;S.add(tanda3);
let almOn=false;
const D={V,lin,LAM,PHO,ctex,cy,bx,blob,room,prop,oksigen,rak,buat,mulut,selang,api,semprot:T,LAP,sisa,layar,genangan,
 tutupPintu(v){pintuT=v?0:1.75},pintuTertutup:()=>pintuT===0,
 mcbMati(v){tuas[2].position.y=v?0:.04;layar.color.copy(lin(v?0x0a0d0f:0x2b6f9a))},
 alarm(v){almOn=v;almBtn.position.z=v?.052:.06},get alarmNyala(){return almOn},
 sasaran(k){const p={alarm:[3.9,1.4,3.05],mcb:[3.84,1.47,-1.7],pintu:[-3.9,1.05,-2.3]}[k];tanda3.visible=!!p;if(p)tanda3.position.set(...p)},
 tick(dt,t){pintuA+=(pintuT-pintuA)*Math.min(1,dt*3.2);pintu.rotation.y=pintuA;apiTick(dt,t);const on=almOn&&Math.floor(t*2.4)%2===0;lampu.material.color.setHex(on?0xff3a2a:0x5a1414);almL.intensity=on?.55:0;
  if(tanda3.visible){tanda3.lookAt(K.cam.getWorldPosition(V()));tanda3.scale.setScalar(1+.14*Math.sin(t*5))}}};
return D};
