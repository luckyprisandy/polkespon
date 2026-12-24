/* VRKit — mesin bersama modul AVATAR (three.js r128 + WebXR)
   Dipakai oleh setiap modul: VRKit.create({...}) */
(function(){
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const F='Inter,system-ui,sans-serif';
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- Pengiriman nilai ke rekap dosen ---------- */
function sheetUrl(){return (window.VRP_CONFIG&&window.VRP_CONFIG.sheetUrl)||''}
function post(rec){return fetch(sheetUrl(),{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(rec)})}
function flushQueue(){if(!sheetUrl())return;const q=LS.get('vrp_queue',[]);if(!q.length)return;LS.set('vrp_queue',[]);q.forEach(r=>post(r).catch(()=>{const qq=LS.get('vrp_queue',[]);qq.push(r);LS.set('vrp_queue',qq)}))}
function submit(rec){
  const hist=LS.get('vrp_history',[]);hist.push(rec);LS.set('vrp_history',hist.slice(-200));
  if(!sheetUrl())return Promise.resolve('local');
  return post(rec).then(()=>'sent').catch(()=>{const q=LS.get('vrp_queue',[]);q.push(rec);LS.set('vrp_queue',q);return 'queued'});
}

function create(cfg){
  const K={cfg,V,esc,shuf};
  /* ---------- DOM ---------- */
  const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap';document.head.appendChild(fl);
  const acc=cfg.accent||'#1aa39f';
  const st=document.createElement('style');st.textContent=`
:root{color-scheme:light dark;--bg:light-dark(#eef1f1,#0f1515);--ink:light-dark(#12201f,#e8efee);--acc:${acc}}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:16px/1.5 ${F};overflow:hidden}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.vk-h{display:flex;gap:10px 14px;align-items:center;justify-content:space-between;padding:10px 16px;flex-wrap:wrap}
.vk-h h1{font-size:20px;margin:0;line-height:1.15}
.vk-logo{width:40px;height:40px;flex:none}.vk-t{flex:1;min-width:200px}.vk-h p{margin:2px 0 0;font-size:13px;opacity:.75}
.vk-h a{color:inherit;font-size:13px;opacity:.8}
.vk-r{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.vk-b{min-height:44px;padding:0 18px;border-radius:22px;border:0;background:var(--acc);color:#fff;font:600 15px ${F};cursor:pointer}
.vk-b:disabled{background:#6f7b7a;cursor:default}.vk-b.ghost{background:transparent;color:var(--ink);border:2px solid color-mix(in srgb,var(--ink) 25%,transparent)}
.vk-b:focus-visible,.vk-id input:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.vk-id{display:none;gap:8px;align-items:center;flex-wrap:wrap;padding:0 16px 10px}.vk-id.on{display:flex}
.vk-id input{min-height:44px;font:16px ${F};padding:0 12px;border-radius:10px;border:2px solid color-mix(in srgb,var(--ink) 25%,transparent);background:transparent;color:var(--ink);width:min(260px,100%)}
#vk-stage{flex:1;position:relative;overflow:hidden}#vk-stage canvas{display:block;width:100%;height:100%;touch-action:none}
#vk-tip{position:absolute;left:12px;bottom:12px;max-width:calc(100% - 24px);font-size:13px;background:rgba(10,20,20,.72);color:#fff;padding:6px 10px;border-radius:8px;pointer-events:none}`;
  document.head.appendChild(st);
  if(!document.querySelector('link[rel=icon]')){const fi=document.createElement('link');fi.rel='icon';fi.type='image/png';fi.href='favicon.png';document.head.appendChild(fi)}
  const hd=document.createElement('header');hd.className='vk-h';
  hd.innerHTML=`<img class="vk-logo" src="avatar-mark.png" alt="AVATAR" width="40" height="40"><div class="vk-t"><h1>${esc(cfg.title)}</h1><p>${esc(cfg.subtitle||'')} · <a href="index.html">← Menu AVATAR</a></p></div>
  <div class="vk-r"><button class="vk-b ghost" id="vk-who">Identitas</button><button class="vk-b" id="vk-vr" disabled>Memeriksa VR…</button></div>`;
  const idf=document.createElement('form');idf.className='vk-id';
  idf.innerHTML=`<input id="vk-nama" placeholder="Nama mahasiswa" autocomplete="name"><input id="vk-nim" placeholder="NIM" inputmode="numeric"><button class="vk-b">Simpan</button>`;
  const stage=document.createElement('div');stage.id='vk-stage';stage.innerHTML='<div id="vk-tip">Seret untuk memutar · gulir untuk zoom · ketuk objek dan tombol di panel</div>';
  document.body.prepend(hd,idf,stage);
  K.id=LS.get('vrp_id',{nama:'',nim:''});
  const whoBtn=document.getElementById('vk-who');
  const showWho=()=>{whoBtn.textContent=K.id.nama?`${K.id.nama} · ${K.id.nim}`:'Isi identitas'};showWho();
  idf.querySelector('#vk-nama').value=K.id.nama;idf.querySelector('#vk-nim').value=K.id.nim;
  whoBtn.onclick=()=>idf.classList.toggle('on');
  idf.addEventListener('submit',e=>{e.preventDefault();K.id={nama:idf.querySelector('#vk-nama').value.trim(),nim:idf.querySelector('#vk-nim').value.trim()};LS.set('vrp_id',K.id);showWho();idf.classList.remove('on');draw()});
  flushQueue();

  /* ---------- Scene ---------- */
  let sess=null;
  const R=new THREE.WebGLRenderer({antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio,2.5));R.xr.enabled=true;R.xr.setFramebufferScaleFactor(cfg.xrScale||1.3);R.outputEncoding=THREE.sRGBEncoding;
  const ANI=R.capabilities.getMaxAnisotropy();
  stage.prepend(R.domElement);
  const S=new THREE.Scene();S.background=new THREE.Color(cfg.bg||0x141b1b);
  const cam=new THREE.PerspectiveCamera(60,1,.03,60);
  const rig=new THREE.Group();rig.add(cam);S.add(rig);K.S=S;K.cam=cam;K.rig=rig;
  S.add(new THREE.HemisphereLight(0xffffff,0x334444,.85));
  const d1=new THREE.DirectionalLight(0xffffff,.8);d1.position.set(1,2,2);S.add(d1);
  const d2=new THREE.DirectionalLight(0xcfe8ff,.3);d2.position.set(-2,-1,-1);S.add(d2);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(3,48),new THREE.MeshStandardMaterial({color:cfg.floor||0x1b2524,roughness:1}));floor.material.color.convertSRGBToLinear();floor.rotation.x=-Math.PI/2;S.add(floor);floor.visible=cfg.env===false;
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,.9,32),new THREE.MeshStandardMaterial({color:cfg.ped||0x263332,roughness:.7}));ped.material.color.convertSRGBToLinear();ped.position.y=.45;S.add(ped);ped.visible=cfg.pedestal!==false;
  /* ---------- Ruang Lab Anatomi ---------- */
  const env=new THREE.Group();S.add(env);
  function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
  const lin=c=>new THREE.Color(c).convertSRGBToLinear();
  const std=(o)=>{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.8},o));if(o.color!==undefined)m.color=lin(o.color);return m};
  const bx=(w,h,d,m,x,y,z,p)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);(p||env).add(b);return b};
  if(cfg.env!==false){
    S.background=lin(0xcfe3ea);
    const floorT=ctex(512,512,(x,w,h)=>{x.fillStyle='#c9cfcd';x.fillRect(0,0,w,h);x.strokeStyle='#b4bbb9';x.lineWidth=4;x.strokeRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.08})`;x.fillRect(Math.random()*w,Math.random()*h,30,30)}},[9,9]);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshStandardMaterial({map:floorT,roughness:.6}));fl.rotation.x=-Math.PI/2;env.add(fl);
    const wallM=std({color:0xe6ecea}),trim=std({color:0x1f5f5c});
    bx(9,3.2,.1,wallM,0,1.6,-3.6);bx(.1,3.2,9,wallM,-4.2,1.6,0);bx(.1,3.2,9,wallM,4.2,1.6,0);bx(9,3.2,.1,wallM,0,1.6,4.5);
    bx(9,.12,.12,trim,0,.06,-3.54);bx(.12,.12,9,trim,-4.14,.06,0);bx(.12,.12,9,trim,4.14,.06,0);
    bx(9,.1,9,new THREE.MeshBasicMaterial({color:lin(0xeef2f1)}),0,3.2,0);
    for(const [x,z] of [[-1.6,-1.2],[1.6,-1.2],[-1.6,1.6],[1.6,1.6]]){const l=bx(1.2,.04,.6,new THREE.MeshBasicMaterial({color:0xffffff}),x,3.14,z)}
    // banner
    const ban=ctex(2048,512,(x,w,h)=>{x.fillStyle='#14403e';x.fillRect(0,0,w,h);x.fillStyle=acc;x.fillRect(0,h-40,w,40);x.fillStyle='#fff';x.font=`700 150px ${F}`;x.fillText('Lab Anatomi Fisiologi',90,240);x.font=`400 80px ${F}`;x.fillStyle='#bfe6e2';x.fillText('AVATAR · ruang belajar virtual',96,370)});
    const bn=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:ban}));bn.position.set(0,2.45,-3.54);env.add(bn);
    // poster
    const poster=(title,draw,x)=>{const t=ctex(512,700,(c,w,h)=>{c.fillStyle='#fbfaf6';c.fillRect(0,0,w,h);c.fillStyle='#14403e';c.font=`700 40px ${F}`;c.fillText(title,32,70);draw(c);c.fillStyle='#8a9997';c.font=`400 22px ${F}`;c.fillText('AVATAR',32,h-30)});
      const m=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.1),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,1.55,-3.54);env.add(m);bx(.86,1.16,.02,trim,x,1.55,-3.56)};
    poster('Kardiovaskuler',c=>{c.fillStyle='#c0392b';c.beginPath();c.moveTo(256,560);c.bezierCurveTo(40,400,60,170,256,260);c.bezierCurveTo(452,170,472,400,256,560);c.fill();c.strokeStyle='#2f5ec4';c.lineWidth=18;c.beginPath();c.moveTo(200,250);c.lineTo(200,130);c.stroke();c.strokeStyle='#c0201c';c.beginPath();c.moveTo(290,250);c.quadraticCurveTo(300,120,380,150);c.stroke()},-2.6);
    poster('Respirasi',c=>{c.fillStyle='#e39a9a';c.beginPath();c.ellipse(170,380,95,180,0,0,7);c.fill();c.beginPath();c.ellipse(342,380,95,180,0,0,7);c.fill();c.strokeStyle='#8a5a5a';c.lineWidth=20;c.beginPath();c.moveTo(256,120);c.lineTo(256,240);c.moveTo(256,240);c.lineTo(190,290);c.moveTo(256,240);c.lineTo(322,290);c.stroke()},-1.6);
    poster('Digesti',c=>{c.fillStyle='#d98c6a';c.beginPath();c.ellipse(300,230,110,70,-.5,0,7);c.fill();c.strokeStyle='#c97a5c';c.lineWidth=34;c.beginPath();for(let i=0;i<5;i++){c.moveTo(130,330+i*50);c.bezierCurveTo(220,300+i*50,300,360+i*50,390,330+i*50)}c.stroke()},1.6);
    poster('Ginjal & endokrin',c=>{c.fillStyle='#8e3a33';c.beginPath();c.ellipse(170,360,70,120,.2,0,7);c.fill();c.beginPath();c.ellipse(342,360,70,120,-.2,0,7);c.fill();c.fillStyle='#e7c34a';c.beginPath();c.ellipse(170,230,50,22,0,0,7);c.fill();c.beginPath();c.ellipse(342,230,50,22,0,0,7);c.fill()},2.6);
    // jendela
    const sky=ctex(256,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fc3ea');g.addColorStop(.7,'#d9f0fa');g.addColorStop(1,'#a9d5a0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(Math.random()*w,60+Math.random()*180,50,14,0,0,7);c.fill()}});
    for(const z of[-2,0,2]){const wv=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.5),new THREE.MeshBasicMaterial({map:sky}));wv.rotation.y=Math.PI/2;wv.position.set(-4.14,1.7,z);env.add(wv);
      bx(.06,1.6,.08,trim,-4.12,1.7,z-.69);bx(.06,1.6,.08,trim,-4.12,1.7,z+.69);bx(.06,.08,1.46,trim,-4.12,2.48,z);bx(.06,.08,1.46,trim,-4.12,.92,z);bx(.06,.05,1.4,trim,-4.12,1.7,z)}
    // rak & toples
    const wood=std({color:0x8a6a4a,roughness:.7});
    for(let r=0;r<3;r++){bx(.35,.04,2.6,wood,4.0,.7+r*.55,-1.2);
      for(let i=0;i<7;i++){const col=[0xcde7e3,0xe8d9b0,0xf2c9c4,0xc9d6f0][(i+r)%4];const j=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.22,16),std({color:col,roughness:.2,transparent:true,opacity:.85}));j.position.set(4.0,.83+r*.55,-2.3+i*.35);env.add(j)}}
    bx(.36,1.75,.04,wood,4.0,1.15,.1);bx(.36,1.75,.04,wood,4.0,1.15,-2.5);
    // meja lab
    const bench=std({color:0xf1f3f2}),top=std({color:0x2b3a39,roughness:.5});
    for(const x of[-2.6,2.6]){bx(1.8,.05,.8,top,x,.9,-2.6);bx(1.7,.85,.7,bench,x,.45,-2.6)}
    // tanaman
    for(const [x,z] of[[-3.7,-3.1],[3.7,3.9],[-3.7,3.9]]){const pot=new THREE.Mesh(new THREE.CylinderGeometry(.18,.14,.35,16),std({color:0xd9d4ca}));pot.position.set(x,.18,z);env.add(pot);
      for(let i=0;i<5;i++){const lf=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),std({color:0x3f8a4f}));lf.position.set(x+(Math.random()-.5)*.25,.5+Math.random()*.35,z+(Math.random()-.5)*.25);env.add(lf)}}
    // podium bercahaya
    const pod=new THREE.Mesh(new THREE.CylinderGeometry(.75,.8,.08,48),std({color:0x22302f,roughness:.4}));pod.position.y=.04;env.add(pod);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.77,.012,8,64),new THREE.MeshBasicMaterial({color:acc}));ring.rotation.x=Math.PI/2;ring.position.y=.085;env.add(ring);
    const ring2=new THREE.Mesh(new THREE.TorusGeometry(.25,.006,8,48),new THREE.MeshBasicMaterial({color:acc,transparent:true,opacity:.45}));ring2.rotation.x=Math.PI/2;ring2.position.y=.905;env.add(ring2);K.ring2=ring2;
    S.add(pod,ring,ring2);
    // studio tenang (bawaan)
    const studio=new THREE.Group();S.add(studio);
    const dome=new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:ctex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0e1717');g.addColorStop(.48,'#22302f');g.addColorStop(.52,'#1a2423');g.addColorStop(1,'#101716');c.fillStyle=g;c.fillRect(0,0,w,h)})}));studio.add(dome);
    const sf=new THREE.Mesh(new THREE.CircleGeometry(6,64),new THREE.MeshBasicMaterial({transparent:true,map:ctex(512,512,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(58,78,76,1)');g.addColorStop(.35,'rgba(36,50,49,1)');g.addColorStop(1,'rgba(16,23,22,0)');c.fillStyle=g;c.fillRect(0,0,w,h)})}));sf.rotation.x=-Math.PI/2;sf.position.y=.002;studio.add(sf);
    K.setEnv=lab=>{K.envLab=lab;env.visible=lab;studio.visible=!lab;S.background=lab?lin(0xcfe3ea):lin(0x101716);LS.set('vrp_env',lab?'lab':'studio')};
    K.setEnv(LS.get('vrp_env','studio')==='lab');
    if(cfg.world){env.visible=false;studio.visible=false;pod.visible=ring.visible=ring2.visible=false;K.setEnv=()=>{}}
  }
  const holder=new THREE.Group();holder.position.set(0,1.42,0);S.add(holder);
  Object.assign(K,{R,S,cam,rig,holder,ANI});

  K.mat=(c,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.05},o));m.color.convertSRGBToLinear();if(o.emissive!==undefined)m.emissive.convertSRGBToLinear();return m};
  K.mesh=(geo,mat,p,parent)=>{const m=new THREE.Mesh(geo,mat);if(p)m.position.copy(p);(parent||holder).add(m);return m};
  K.tube=(pts,r,mat,parent,seg)=>{const cv=new THREE.CatmullRomCurve3(pts);const m=new THREE.Mesh(new THREE.TubeGeometry(cv,seg||Math.max(24,pts.length*24),r,12,false),mat);(parent||holder).add(m);m.userData.curve=cv;return m};
  K.fade=(m,op)=>{m.material.transparent=op<1;m.material.opacity=op;m.material.depthWrite=op>=1;m.material.needsUpdate=true};

  /* ---------- Muat model bank data (GLB BodyParts3D) ---------- */
  // K.loadModel('bp3d-respirasi.glb',{size:.7,onLoad:(g,parts)=>{...}}) -> bagian bernama bisa diketuk (userData.key = nama node)
  function dequant(g){const a=g.attributes.position;if(!a||!a.normalized||a.array instanceof Float32Array)return;const ar=a.array,d=ar instanceof Int16Array?32767:ar instanceof Uint16Array?65535:ar instanceof Int8Array?127:ar instanceof Uint8Array?255:1;
  const f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=Math.max(-1,a.getX(i)/d);f[i*3+1]=Math.max(-1,a.getY(i)/d);f[i*3+2]=Math.max(-1,a.getZ(i)/d)}g.setAttribute('position',new THREE.BufferAttribute(f,3))}
  const EXP=[];K.exAmt=0;K.exTarget=0;
  K.exHint='Controller: A/X = pecah ↔ satukan · tuas analog naik/turun = atur jarak';
  K.partOffset=k=>{for(const e of EXP)if(e.dirs[k])return e.dirs[k].clone().multiplyScalar(K.exAmt).add(e.wrap.position.clone().sub(e.wrap.position));return new THREE.Vector3()};
  K.explodeRow=()=>({row:[{t:'◂ Satukan',w:1,fn:()=>{K.exTarget=Math.max(0,K.exTarget-.25);draw()}},{t:(K.exTarget>.5?'Satukan semua':'Pecah semua')+' (A/X)',w:1.7,fn:()=>{K.exTarget=K.exTarget>.5?0:1;draw()}},{t:'Pecah ▸',w:1,fn:()=>{K.exTarget=Math.min(1,K.exTarget+.25);draw()}}]});
  function applyExplode(dt){const prev=K.exAmt;K.exAmt+=(K.exTarget-K.exAmt)*Math.min(1,dt*6);if(Math.abs(K.exAmt-K.exTarget)<.001)K.exAmt=K.exTarget;if(prev===K.exAmt)return;
    for(const e of EXP)for(const m of e.meshes){m.position.copy(m.userData.ex0).addScaledVector(m.userData.exd,K.exAmt)}}
  K.loadModel=(url,o={})=>{
    if(!THREE.GLTFLoader){if(o.onError)o.onError('GLTFLoader tidak ada');return}
    const L=new THREE.GLTFLoader();if(window.MeshoptDecoder)L.setMeshoptDecoder(MeshoptDecoder);
    L.load(url,g=>{const root=g.scene,parts={};
      root.traverse(m=>{if(!m.isMesh)return;dequant(m.geometry);const k=m.name||m.parent.name;m.material=m.material.clone();if(m.material.transparent)m.material.depthWrite=false;(parts[k]=parts[k]||[]).push(m);if(o.pick!==false&&m.material.opacity>.25)K.pick(m,k)});
      const b=new THREE.Box3();root.traverse(m=>{if(m.isMesh&&m.material.opacity>.4)b.expandByObject(m)});
      const c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),sc=(o.size||.7)/Math.max(sz.x,sz.y,sz.z);
      const wrap=new THREE.Group();root.position.sub(c);wrap.add(root);wrap.scale.setScalar(sc);(o.parent||holder).add(wrap);
      if(o.explode!==false){wrap.updateMatrixWorld(true);const rad=Math.max(sz.x,sz.y,sz.z)/2,dirs={},meshes=[],O=new THREE.Vector3();
        for(const [k,arr] of Object.entries(parts)){const bw=new THREE.Box3();arr.forEach(m=>bw.expandByObject(m));if(bw.isEmpty())continue;
          const cc=wrap.worldToLocal(bw.getCenter(new THREE.Vector3()));const n=cc.lengthSq()>1e-8?cc.clone().normalize():new THREE.Vector3(0,1,0);
          const dir=cc.clone().multiplyScalar(.5).add(n.multiplyScalar(.14*rad));dirs[k]=dir.clone().multiplyScalar(sc);
          arr.forEach(m=>{m.userData.ex0=m.position.clone();const a0=m.parent.worldToLocal(wrap.localToWorld(O.clone())),b0=m.parent.worldToLocal(wrap.localToWorld(dir.clone()));m.userData.exd=b0.sub(a0);meshes.push(m)})}
        EXP.push({wrap,dirs,meshes})}
      if(o.onLoad)o.onLoad(wrap,parts)},
      x=>{if(o.onProgress&&x.total)o.onProgress(x.loaded/x.total)},e=>{if(o.onError)o.onError(e)})};

  /* ---------- Objek yang bisa disentuh ---------- */
  const picks=[];K.picks=picks;
  K.pick=(m,key)=>{m.userData.key=key;picks.push(m);return m};
  K.sel=null;
  function clearHi(){for(const p of picks)if(p.material.emissive&&!p.userData.glow)p.material.emissive.setHex(0)}
  function hiKey(k){clearHi();if(!k)return;for(const p of picks)if(p.userData.key===k&&p.material.emissive&&!p.userData.glow)p.material.emissive.setHex(0x444422)}
  K.select=k=>{K.sel=k;hiKey(k);draw()};
  K.clearSel=()=>{K.sel=null;clearHi()};

  /* ---------- Label ---------- */
  K.label=(t,p,parent,size=.034)=>{const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`600 80px ${F}`;const w=Math.ceil(x.measureText(t).width)+72;c.width=w;c.height=128;
    x.fillStyle='rgba(12,20,20,.86)';x.beginPath();x.roundRect?x.roundRect(0,0,w,128,36):x.rect(0,0,w,128);x.fill();x.fillStyle='#fff';x.font=`600 80px ${F}`;x.fillText(t,36,90);
    const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=ANI;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));
    s.scale.set(size*w/128,size,1);s.position.copy(p);s.renderOrder=20;(parent||holder).add(s);return s};

  /* ---------- Panel ---------- */
  const PC=document.createElement('canvas');PC.width=2048;PC.height=2560;const px=PC.getContext('2d');
  const PT=new THREE.CanvasTexture(PC);PT.encoding=THREE.sRGBEncoding;PT.anisotropy=ANI;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(.72,.9),new THREE.MeshBasicMaterial({map:PT,transparent:true}));S.add(panel);K.panel=panel;
  {const lt=new THREE.TextureLoader().load('avatar-logo-terang.png');lt.encoding=THREE.sRGBEncoding;lt.anisotropy=8;const lg=new THREE.Mesh(new THREE.PlaneGeometry(.46,.46*301/1400),new THREE.MeshBasicMaterial({map:lt,transparent:true,depthWrite:false}));lg.position.set(-.1,.52,0);panel.add(lg);K.logo3d=lg}

  /* ---------- Tombol keluar VR ---------- */
const EXC=document.createElement('canvas');EXC.width=512;EXC.height=136;{const x=EXC.getContext('2d');x.fillStyle='#c62828';x.beginPath();if(x.roundRect)x.roundRect(4,4,504,128,64);else x.rect(4,4,504,128);x.fill();x.fillStyle='#fff';x.font='700 56px Inter,system-ui,sans-serif';x.textAlign='center';x.fillText('\u2715  Keluar VR',256,88)}
const EXT=new THREE.CanvasTexture(EXC);EXT.encoding=THREE.sRGBEncoding;
const exitBtn=new THREE.Mesh(new THREE.PlaneGeometry(.3,.08),new THREE.MeshBasicMaterial({map:EXT,transparent:true}));exitBtn.visible=false;exitBtn.material.depthTest=false;exitBtn.renderOrder=70;exitBtn.position.set(0,-.515,.004);panel.add(exitBtn);
/* bidikan geser panel (pojok kanan atas): arahkan sinar + tahan pelatuk untuk menggeser */
const HT=(()=>{const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d');
  g.fillStyle='#ffd23c';g.strokeStyle='#0b3a40';g.lineWidth=8;g.beginPath();if(g.roundRect)g.roundRect(6,6,372,116,58);else g.rect(6,6,372,116);g.fill();g.stroke();
  g.save();g.translate(70,64);g.strokeStyle='#0b3a40';g.fillStyle='#0b3a40';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,-34);g.lineTo(0,34);g.moveTo(-34,0);g.lineTo(34,0);g.stroke();
  for(let a=0;a<4;a++){g.save();g.rotate(a*Math.PI/2);g.beginPath();g.moveTo(0,-44);g.lineTo(12,-28);g.lineTo(-12,-28);g.closePath();g.fill();g.restore()}g.restore();
  g.fillStyle='#0b3a40';g.font='800 60px Inter,system-ui,sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText('Geser',128,68);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const handle=new THREE.Mesh(new THREE.PlaneGeometry(.2,.0667),new THREE.MeshBasicMaterial({map:HT,transparent:true,depthTest:false}));handle.renderOrder=72;handle.position.set(.25,.45,.006);handle.userData.prio=1;handle.visible=false;panel.add(handle);K.panelHandle=handle;
function placeExit(){exitBtn.visible=R.xr.isPresenting;handle.visible=true}
  let btns=[],hov=-1;
  function wrap(t,w,font){px.font=font;const out=[];let line='';for(const word of String(t).split(' ')){const tt=line?line+' '+word:word;if(px.measureText(tt).width>w&&line){out.push(line);line=word}else line=tt}out.push(line);return out}
  function rr(x,y,w,h,r){px.beginPath();if(px.roundRect)px.roundRect(x,y,w,h,r);else px.rect(x,y,w,h)}
  const PAL={bg:cfg.panelBg||'#132222',tag:cfg.panelTag||'#7fd6cf',btn:'#1f3a3a',btnLine:'#2f5757',hov:acc,hovLine:'#bff1ec'};
  function btn(x,y,w,h,ls,font,i,fn,lab){
    rr(x,y,w,h,22);px.fillStyle=lab?'rgba(255,255,255,.05)':i===hov?PAL.hov:PAL.btn;px.fill();
    if(!lab){px.lineWidth=3;px.strokeStyle=i===hov?PAL.hovLine:PAL.btnLine;px.stroke()}
    px.fillStyle='#fff';px.font=font;const small=h<=76;
    ls.forEach((l,j)=>{const tw=px.measureText(l).width;px.fillText(l,small?x+(w-tw)/2:x+30,small?y+h/2+9:y+50+j*40)});
    if(fn)btns.push({x,y,w,h,fn})}
  function draw(){
    const v=view();px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,2048,2560);px.setTransform(2,0,0,2,0,0);
    rr(0,0,1024,1280,40);px.fillStyle=PAL.bg;px.fill();
    let y=78;px.fillStyle=PAL.tag;px.font=`600 30px ${F}`;px.fillText(v.tag||'',56,y);y+=72;
    px.fillStyle=v.flag||'#fff';for(const l of wrap(v.title||'',912,`700 50px ${F}`)){px.fillText(l,56,y);y+=60}
    y+=14;
    for(let b of (v.body||[])){
      let font=`400 31px ${F}`,col='#dbe7e6',ind=56,lh=43;
      if(b[0]==='§'){b=b.slice(1);font=`600 33px ${F}`;col='#fff';y+=14}
      if(b[0]==='>'||b[0]==='·'){const on=b[0]==='>';b=b.slice(1);ind=92;lh=39;font=`${on?700:400} 28px ${F}`;col=on?'#fff':'#a9bdbb';
        if(on){const n=wrap(b,968-ind,font).length;rr(48,y-33,928,n*lh+10,12);px.fillStyle='rgba(255,255,255,.12)';px.fill()}
        px.fillStyle=on?acc:'#4f6866';px.beginPath();px.arc(68,y-10,on?10:6,0,7);px.fill()}
      if(b[0]==='•'){ind=86;px.fillStyle=PAL.tag;px.fillRect(60,y-14,10,10);b=b.slice(2)}
      if(b[0]==='✓'||b[0]==='✗')col=b[0]==='✓'?'#8fe3b9':'#ffab97';
      px.fillStyle=col;for(const l of wrap(b,968-ind,font)){px.fillText(l,ind,y);y+=lh}y+=8;
    }
    y+=20;btns=[];let i=0;
    /* rapatkan tombol bila tidak muat di panel */
    const OP=v.opts||[];let need=0;for(const o of OP)need+=o.row?86:wrap(o.t,850,`600 30px ${F}`).length*40+52;
    const room=1252-y,k=need>room?Math.max(.55,room/need):1,fs=Math.round(30*Math.max(.8,k));
    for(const o of OP){
      if(o.row){const n=o.row.length,ws=o.row.map(b=>b.w||1),sw=ws.reduce((a,c)=>a+c,0),free=912-(n-1)*12;let x=56;const rh=Math.round(72*k);o.row.forEach((b,j)=>{const w=free*ws[j]/sw;btn(x,y,w,rh,[b.t],`600 ${Math.round((n>3||w<300?23:26)*Math.max(.85,k))}px ${F}`,b.fn?i++:-9,b.fn,!b.fn);x+=w+12});y+=Math.round(86*k);continue}
      const ls=wrap(o.t,850,`600 ${fs}px ${F}`),h=Math.round((ls.length*40+36)*k);btn(56,y,912,h,ls,`600 ${fs}px ${F}`,i++,o.fn);y+=h+Math.round(16*k);
    }
    PT.needsUpdate=true;
  }
  K.draw=draw;

  /* ---------- Layar sekunder (monitor) ---------- */
  let screen=null;
  K.screen=(w=768,h=360,worldW=.64)=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);
    const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=ANI;const g=new THREE.Group();S.add(g);
    const wh=worldW*h/w;g.add(new THREE.Mesh(new THREE.BoxGeometry(worldW+.04,wh+.04,.03),new THREE.MeshStandardMaterial({color:0x1b1d20})));
    const m=new THREE.Mesh(new THREE.PlaneGeometry(worldW,wh),new THREE.MeshBasicMaterial({map:tx}));m.position.z=.016;g.add(m);
    screen={g,ctx,w,h,update(){tx.needsUpdate=true}};layout(lastKind);return screen};

  /* ---------- Mode ---------- */
  K.mode='home';const modes=cfg.modes||{};
  K.go=m=>{const old=modes[K.mode];if(old&&old.exit)old.exit();K.mode=m;if(modes[m]&&modes[m].explode===false){K.exTarget=0}K.clearSel();hov=-1;const nw=modes[m];if(nw&&nw.enter)nw.enter();draw()};
  K.menuBtn={t:'Kembali ke menu modul',fn:()=>K.go('home')};
  K.row=(...b)=>({row:b});
  const identLine=()=>K.id.nama?`Masuk sebagai ${K.id.nama} (${K.id.nim}).`:'Isi Nama & NIM lewat tombol Identitas di atas halaman sebelum ujian.';
  function homeView(){return{tag:cfg.tag,title:cfg.short||cfg.title,body:[cfg.intro,identLine()],
    opts:[...(cfg.menu||[]).map(([t,m])=>({t,fn:()=>K.go(m)})),{t:'Latihan kuis (dengan pembahasan)',fn:()=>startQuiz(false)},{t:'Mode ujian (acak, berwaktu)',fn:()=>startQuiz(true)},...(K.homeExtra?K.homeExtra():[]),...(R.xr.isPresenting?[{t:'✕ Keluar dari VR',fn:()=>{if(sess)sess.end()}}]:[]),...(cfg.world?[]:[K.row({t:'Latar: '+(K.envLab?'ruang lab':'studio tenang'),fn:()=>{K.setEnv(!K.envLab);draw()}})]),...(cfg.homeRows?cfg.homeRows():[])]}}

  /* ---------- Kuis & ujian ---------- */
  let Q=null;
  function startQuiz(exam){
    if(exam&&(!K.id.nama||!K.id.nim)){K.mode='needid';draw();return}
    const pool=shuf(cfg.quiz);const n=exam?Math.min(cfg.examCount||10,pool.length):pool.length;
    Q={exam,items:pool.slice(0,n).map(q=>({q,order:shuf([...q[1].keys()]),pick:-1})),i:0,phase:'q',t0:performance.now(),limit:exam?(cfg.examSeconds||n*45):0,sent:''};
    K.go(exam?'exam':'quiz')}
  function finishQuiz(){
    Q.phase='end';const score=Q.items.filter(it=>it.pick===0).length;Q.score=score;
    const rec={waktu:new Date().toISOString(),nama:K.id.nama,nim:K.id.nim,modul:cfg.id,judul:cfg.title,mode:Q.exam?'ujian':'latihan',skor:score,total:Q.items.length,
      nilai:Math.round(score/Q.items.length*100),durasi_detik:Math.round((performance.now()-Q.t0)/1000),jawaban:Q.items.map((it,i)=>`${i+1}:${it.pick===0?'B':'S'}`).join(' ')};
    Q.sent='mengirim…';draw();
    submit(rec).then(s=>{Q.sent=s==='sent'?'Nilai dikirim ke rekap dosen.':s==='queued'?'Belum terkirim (offline); akan dikirim otomatis nanti.':'Rekap dosen belum diatur; nilai tersimpan di perangkat ini.';draw()})}
  function quizView(){
    const tot=Q.items.length;
    if(Q.phase==='end'){const nil=Math.round(Q.score/tot*100);return{tag:(Q.exam?'Hasil ujian · ':'Hasil latihan · ')+cfg.short,title:`Nilai ${nil} (${Q.score}/${tot} benar)`,
      body:[`${K.id.nama?K.id.nama+' · '+K.id.nim+' · ':''}waktu ${Math.round((performance.now()-Q.t0)/1000)} detik`,Q.sent,...Q.items.map((it,i)=>(it.pick===0?'✓ ':'✗ ')+(i+1)+'. '+it.q[0])].slice(0,14),
      opts:[...(Q.exam?[{t:'Lihat pembahasan',fn:()=>{Q.review=0;Q.phase='rev';draw()}}]:[]),K.menuBtn]}}
    if(Q.phase==='rev'){const it=Q.items[Q.review];return{tag:`Pembahasan ${Q.review+1}/${tot}`,title:it.q[0],flag:it.pick===0?'#8fe3b9':'#ffab97',
      body:[(it.pick===0?'✓ Jawaban Anda benar: ':'✗ Jawaban Anda: '+(it.pick<0?'(kosong)':it.q[1][it.pick])),...(it.pick===0?[it.q[1][0]]:['Jawaban tepat: '+it.q[1][0]]),it.q[2]],
      opts:[K.row({t:'‹ Sebelumnya',fn:Q.review>0?()=>{Q.review--;draw()}:null},{t:'Berikutnya ›',fn:Q.review<tot-1?()=>{Q.review++;draw()}:null}),{t:'Selesai',fn:()=>{Q.phase='end';draw()}}]}}
    const it=Q.items[Q.i];let tag=`${Q.exam?'Ujian':'Latihan'} · soal ${Q.i+1}/${tot}`;
    if(Q.exam){const left=Math.max(0,Q.limit-Math.floor((performance.now()-Q.t0)/1000));tag+=` · sisa ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`}
    if(Q.phase==='q')return{tag,title:it.q[0],body:[],opts:[...it.order.map(k=>({t:it.q[1][k],fn:()=>{it.pick=k;if(Q.exam)next();else{Q.phase='fb';draw()}}})),Q.exam?K.row({t:'Lewati',fn:next},{t:'Kumpulkan sekarang',fn:finishQuiz}):K.menuBtn]};
    const ok=it.pick===0;return{tag,title:ok?'Tepat':'Belum tepat',flag:ok?'#4fd18b':'#ff8a73',body:[...(ok?[]:['Jawaban tepat: '+it.q[1][0]]),it.q[2]],opts:[{t:Q.i===tot-1?'Lihat nilai':'Soal berikutnya',fn:next}]};
  }
  function next(){if(Q.i===Q.items.length-1){finishQuiz();return}Q.i++;Q.phase='q';draw()}
  let lastSec=-1;
  function examTick(){if(!Q||!Q.exam||Q.phase!=='q'||K.mode!=='exam')return;const s=Math.floor((performance.now()-Q.t0)/1000);if(s!==lastSec){lastSec=s;if(s>=Q.limit){finishQuiz()}else draw()}}

  function view(){
    if(K.mode==='home')return homeView();
    if(K.mode==='quiz'||K.mode==='exam')return quizView();
    if(K.mode==='needid')return{tag:'Mode ujian',title:'Isi identitas dulu',body:['Lepas headset sebentar (atau keluar VR), tekan tombol Identitas di atas halaman, isi Nama dan NIM, lalu tekan Simpan.','Nilai ujian dikirim ke rekap dosen bersama identitas ini.'],opts:[K.menuBtn]};
    const m=modes[K.mode];return m&&m.view?m.view():{title:'…'};
  }

  /* ---------- Interaksi ---------- */
  const ray=new THREE.Raycaster(),tm=new THREE.Matrix4(),wp=new THREE.Vector3();
  const pickOn=()=>{const m=modes[K.mode];return !!(m&&m.pick)};
  function targets(){const b=exitBtn.visible?[handle,panel,exitBtn]:[panel];return pickOn()?[...b,...picks.filter(p=>p.visible&&visibleUp(p))]:b}
  function visibleUp(o){while(o){if(!o.visible)return false;o=o.parent}return true}
  function btnAt(h){if(!h||h.object!==panel||!h.uv)return -1;const y=(1-h.uv.y)*1280,x=h.uv.x*1024;return btns.findIndex(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)}
  function choose(hs){const pr=hs.find(h=>h.object.userData.prio);return pr||hs[0]}
  function act(h){if(!h)return;if(h.object===exitBtn){if(sess)sess.end();return}if(h.object===panel){const i=btnAt(h);if(i>=0)btns[i].fn();return}
    const k=h.object.userData.key;if(k){const m=modes[K.mode];if(m&&m.onPick)m.onPick(k,h);else K.select(k)}}
  function setHov(i){if(i!==hov){hov=i;draw()}}
  const el=R.domElement,tip=document.getElementById('vk-tip');
  function camHit(e,only){const r=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);return choose(ray.intersectObjects(only||targets(),false))}
  let down=null,zoom=1;
  let mHov=false;const mRay=new THREE.Raycaster();
  /* laptop: seret bidikan di pojok kanan atas panel dengan mouse; klik dua kali bidikan = posisi awal */
  function mouseRay(e){const r=el.getBoundingClientRect();mRay.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);return mRay.ray}
  function onHandle(e){if(!handle.visible||!panel.visible)return null;return mouseRay(e)&&mRay.intersectObject(handle,false)[0]||null}
  el.addEventListener('dblclick',e=>{if(!R.xr.isPresenting&&onHandle(e)){K.panelOffCam=null;K.resetPanel()}});
  el.addEventListener('pointerdown',e=>{if(!R.xr.isPresenting&&!pgrab){const h=onHandle(e);if(h){tip.style.display='none';pgrab={mouse:true,dist:h.distance,off:handle.position.clone()};el.setPointerCapture(e.pointerId);el.style.cursor='grabbing';return}}
    tip.style.display='none';down={x:e.clientX,y:e.clientY,ry:holder.rotation.y,rx:holder.rotation.x,yaw:rig.rotation.y,pitch:cam.rotation.x,moved:false};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{
    if(R.xr.isPresenting)return;
    if(pgrab&&pgrab.mouse){const r=mouseRay(e),eye=new THREE.Vector3();cam.getWorldPosition(eye);panel.position.copy(r.origin).addScaledVector(r.direction,pgrab.dist);panel.lookAt(eye);panel.position.sub(pgrab.off.clone().multiply(panel.scale).applyQuaternion(panel.quaternion));return}
    if(!down&&e.pointerType==='mouse'){mHov=!!onHandle(e);if(mHov){el.style.cursor='move';setHov(-1);return}}
    if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)>6)down.moved=true;if(down.moved&&cfg.world){rig.rotation.y=down.yaw+dx*.005;cam.rotation.x=Math.max(-1.2,Math.min(1,down.pitch+dy*.004))}else if(down.moved&&cfg.rotate!==false){holder.rotation.y=down.ry+dx*.008;holder.rotation.x=Math.max(-1.2,Math.min(1.2,down.rx+dy*.008))}}
    else if(e.pointerType==='mouse'){const h=camHit(e,[panel]);setHov(btnAt(h));el.style.cursor=btnAt(h)>=0?'pointer':'grab'}});
  el.addEventListener('pointerup',e=>{if(pgrab&&pgrab.mouse){pgrab=null;el.style.cursor='move';if(cfg.world){cam.updateMatrixWorld(true);K.panelOffCam=cam.worldToLocal(panel.position.clone())}return}if(down&&!down.moved&&!R.xr.isPresenting){initAudio();act(camHit(e))}down=null});
  el.addEventListener('wheel',e=>{e.preventDefault();if(cfg.world){K.walk&&K.walk(e.deltaY>0?-.6:.6);return}zoom=Math.max(.45,Math.min(1.6,zoom*(e.deltaY>0?1.08:.93)));fit()},{passive:false});
  let grab=null,pgrab=null;const pRay=new THREE.Raycaster(),pM=new THREE.Matrix4();
  /* Geser panel dengan kontroler: tunjuk panel + tahan grip; stik maju/mundur = jarak; B/Y = posisi awal */
  function setPRay(c){pM.identity().extractRotation(c.matrixWorld);pRay.ray.origin.setFromMatrixPosition(c.matrixWorld);pRay.ray.direction.set(0,0,-1).applyMatrix4(pM)}
  function panelRay(c){setPRay(c);return pRay.intersectObject(panel,false)[0]||null}
  K.panelGrabbing=()=>!!pgrab;K.panelOff=null;K.panelResetBtns=[3,5];
  K.resetPanel=()=>{K.panelOff=null;if(cfg.world){K.placeUI&&K.placeUI(true)}else layout('land');draw()};
  function panelHold(){if(pgrab||!cfg.world)return;if(!R.xr.isPresenting){if(K.panelOffCam){cam.updateMatrixWorld(true);const eye=new THREE.Vector3();cam.getWorldPosition(eye);panel.position.copy(cam.localToWorld(K.panelOffCam.clone()));panel.lookAt(eye)}return}if(!K.panelOff)return;const eye=new THREE.Vector3();cam.getWorldPosition(eye);panel.position.copy(eye).add(K.panelOff.clone().applyAxisAngle(new THREE.Vector3(0,1,0),rig.rotation.y));panel.lookAt(eye)}
  function panelGrabTick(){panelHold();if(!pgrab||pgrab.mouse)return;setPRay(pgrab.c);panel.position.copy(pRay.ray.origin).addScaledVector(pRay.ray.direction,pgrab.dist);const eye=new THREE.Vector3();cam.getWorldPosition(eye);panel.lookAt(eye);
    if(pgrab.off){panel.updateMatrixWorld(true);panel.position.sub(pgrab.off.clone().multiply(panel.scale).applyQuaternion(panel.quaternion))}}
  function endPGrab(c){if(!pgrab||pgrab.c!==c)return;pgrab=null;if(cfg.world){const eye=new THREE.Vector3();cam.getWorldPosition(eye);K.panelOff=panel.position.clone().sub(eye).applyAxisAngle(new THREE.Vector3(0,1,0),-rig.rotation.y)}}
  const ctrls=[0,1].map(i=>{const c=R.xr.getController(i);
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0,0,0),V(0,0,-1)]),new THREE.LineBasicMaterial({color:0xbff1ec}));line.scale.z=3;c.add(line);c.userData.line=line;
    /* titik kursor di ujung sinar */
    const dot=new THREE.Group(),dm=(r0,r1,col)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,24),new THREE.MeshBasicMaterial({color:col,depthTest:false,transparent:true}));m.renderOrder=999;return m};
    const core=new THREE.Mesh(new THREE.CircleGeometry(.007,16),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));core.renderOrder=1000;
    dot.add(dm(.009,.014,0x0b3a40),core);dot.userData.core=core;dot.visible=false;S.add(dot);c.userData.dot=dot;
    c.addEventListener('select',()=>{initAudio();if(pgrab&&pgrab.off&&pgrab.c===c)return;act(ctrlHit(c))});
    c.addEventListener('squeezestart',()=>{{const h=panel.visible&&panelRay(c);if(h){pgrab={c,dist:h.distance};return}}if(cfg.rotate!==false)grab={c,q0:c.quaternion.clone().invert(),h0:holder.quaternion.clone()}});
    c.addEventListener('squeezeend',()=>{if(grab&&grab.c===c)grab=null;endPGrab(c)});
    c.addEventListener('selectstart',()=>{if(pgrab||!handle.visible||!panel.visible)return;setPRay(c);const h=pRay.intersectObject(handle,false)[0];if(h)pgrab={c,dist:h.distance,off:handle.position.clone()}});
    c.addEventListener('selectend',()=>{if(pgrab&&pgrab.off)endPGrab(c)});rig.add(c);return c});K.ctrls=ctrls;K.R=R;K.hooks=[];
  const cEye=new THREE.Vector3();
  function cursorTick(){const xr=R.xr.isPresenting;cam.getWorldPosition(cEye);for(const c of ctrls){const d=c.userData.dot,l=c.userData.line;if(!d)continue;
    if(!xr){d.visible=false;continue}let pt=null,dist=3;
    if(pgrab&&pgrab.c===c){setPRay(c);dist=pgrab.dist;pt=pRay.ray.origin.clone().addScaledVector(pRay.ray.direction,dist)}
    else{const h=ctrlHit(c);if(h){pt=h.point;dist=h.distance}}
    l.scale.z=Math.max(.05,dist);d.visible=!!pt;if(!pt)continue;d.position.copy(pt);d.lookAt(cEye);d.scale.setScalar(Math.max(.6,Math.min(3,cEye.distanceTo(pt)/1.2)));
    d.userData.core.material.color.setHex(pgrab&&pgrab.c===c?0xffd23c:0xffffff)}
    const hv=!!pgrab&&!!pgrab.off||!R.xr.isPresenting&&mHov||ctrls.some(c=>{setPRay(c);return pRay.intersectObject(handle,false).length>0});handle.scale.setScalar(hv?1.25:1)}
  K.cursorTick=cursorTick;
  function ctrlHit(c,only){tm.identity().extractRotation(c.matrixWorld);ray.ray.origin.setFromMatrixPosition(c.matrixWorld);ray.ray.direction.set(0,0,-1).applyMatrix4(tm);return choose(ray.intersectObjects(only||targets(),false))}

  /* ---------- Tata letak ---------- */
  let lastKind='land';
  function layout(kind){lastKind=kind;if(cfg.world){K.placeUI&&K.placeUI(true);return}ped.visible=cfg.pedestal!==false&&kind!=='portrait';if(K.ring2)K.ring2.visible=ped.visible;
    if(kind==='portrait'){panel.position.set(0,.5,.3);panel.rotation.set(-.15,0,0);if(screen){screen.g.position.set(0,2.14,0);screen.g.rotation.set(.12,0,0)}}
    else{panel.position.set(.8,1.4,.08);const eye=V(0,1.5,rig.position.z);panel.lookAt(eye);if(screen){screen.g.position.set(-.82,1.5,.05);screen.g.lookAt(eye)}}}
  function fit(){if(R.xr.isPresenting)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    R.setSize(w,h,false);cam.aspect=w/h;cam.fov=cfg.world?70:60;cam.updateProjectionMatrix();if(cfg.world){if(!K._wInit){K._wInit=1;cam.position.set(0,1.6,0);cam.rotation.order='YXZ'}layout('land');return}
    const portrait=w/h<.9,t=Math.tan(cam.fov*Math.PI/360);
    const d=Math.max((portrait?.95:2.75)/(2*t*cam.aspect),(portrait?2.2:1.1)/(2*t))*zoom+.15;
    rig.position.set(0,0,d);cam.position.set(0,portrait?1.33:1.42,0);cam.rotation.set(0,0,0);layout(portrait?'portrait':'land')}
  new ResizeObserver(fit).observe(stage);fit();

  /* ---------- Tombol VR ---------- */
  const vb=document.getElementById('vk-vr');
  (async()=>{let ok=false;try{ok=!!navigator.xr&&await navigator.xr.isSessionSupported('immersive-vr')}catch(e){}
    if(!ok){vb.textContent='VR tidak tersedia di sini';return}
    vb.disabled=false;vb.textContent='Masuk VR';
    vb.addEventListener('click',async()=>{if(sess){sess.end();return}
      try{initAudio();sess=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','hand-tracking']});K.panelOff=null;
        if(!cfg.world)rig.position.set(0,0,.85);K._camDesk=cam.rotation.x;cam.position.set(0,0,0);cam.rotation.set(0,0,0);layout('land');R.xr.setReferenceSpaceType('local-floor');await R.xr.setSession(sess);vb.textContent='Keluar VR';draw();
        sess.addEventListener('end',()=>{sess=null;K.panelOff=null;vb.textContent='Masuk VR';if(cfg.world){cam.position.set(0,1.6,0);cam.rotation.set(0,0,0)}setTimeout(()=>{fit();draw()},50)})}
      catch(e){sess=null;vb.textContent='Gagal masuk VR — coba lagi'}})})();

  /* ---------- Audio ---------- */
  let AC=null;
  function initAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){AC=null}}
  K.sound=false;
  K.thump=(f,dur,vol)=>{if(!AC||!K.sound)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur+.02)};

  /* ---------- Controller Quest: A/X & tuas analog ---------- */
  const prevA={},prevB={};let padDraw=0;
  const exOK=()=>{const m=modes[K.mode];return EXP.length&&!(m&&m.explode===false)&&K.mode!=='quiz'&&K.mode!=='exam'};
  function readPads(dt){if(!R.xr.isPresenting||!sess)return;
    for(const src of sess.inputSources){const gp=src.gamepad;if(!gp)continue;const id=src.handedness||'x';
      const rb=K.panelResetBtns.some(n=>gp.buttons[n]&&gp.buttons[n].pressed);if(rb&&!prevB[id]&&!pgrab)K.resetPanel();prevB[id]=rb;
      const y=gp.axes.length>3?gp.axes[3]:0;if(pgrab){if(Math.abs(y)>.2)pgrab.dist=Math.min(3,Math.max(.4,pgrab.dist-y*1.2*dt));continue}
      if(Math.abs(y)>.45&&exOK()){K.exTarget=Math.max(0,Math.min(1,K.exTarget-y*dt*.9));padDraw+=dt;if(padDraw>.25){padDraw=0;draw()}}
      const a=!!(gp.buttons[4]&&gp.buttons[4].pressed);if(a&&!prevA[id]&&exOK()){K.exTarget=K.exTarget>.5?0:1;draw()}prevA[id]=a}}

  /* ---------- Loop ---------- */
  const clk=new THREE.Clock(),tq=new THREE.Quaternion();K.t=0;
  K.start=()=>{
    R.setAnimationLoop(()=>{const dt=Math.min(clk.getDelta(),.1);K.t+=dt;
      if(cfg.update)cfg.update(dt,K.t);const m=modes[K.mode];if(m&&m.update)m.update(dt,K.t);
      examTick();readPads(dt);panelGrabTick();placeExit();cursorTick();applyExplode(dt);
      if(grab){tq.copy(grab.c.quaternion).multiply(grab.q0);holder.quaternion.copy(tq).multiply(grab.h0)}
      if(R.xr.isPresenting){let i=-1;for(const c of ctrls){const j=btnAt(ctrlHit(c,[panel]));if(j>=0)i=j}setHov(i)}
      R.render(S,cam);for(const f of K.hooks)f(dt)});
    window.__VRK=K;if(!window.__ruang){window.__ruang=1;const sc=document.createElement('script');sc.src='ruang.js';document.body.appendChild(sc)}
    draw();if(document.fonts)document.fonts.load(`700 50px Inter`).then(draw).catch(()=>{});
  };
  return K;
}
window.VRKit={create,submit};
})();
