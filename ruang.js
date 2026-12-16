/* AVATAR · Ruang bersama — beberapa headset dalam satu ruang VR.
   Sambungan langsung antar-perangkat (WebRTC) lewat PeerJS; tidak perlu server sendiri.
   Pemandu (dosen) membuat ruang dan mendapat kode 4 angka; peserta bergabung dengan kode itu.
   Uji lokal tanpa internet: tambahkan ?ruang=lokal pada alamat (antar-tab di satu browser). */
(()=>{
const K=window.__VRK;if(!K||!window.THREE)return;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const PAGE=(location.pathname.split('/').pop()||'index.html');
const LOCAL=new URLSearchParams(location.search).get('ruang')==='lokal';
const LSK='avatar_ruang';
const store={get(){try{return JSON.parse(sessionStorage.getItem(LSK))}catch(e){return null}},set(v){try{v?sessionStorage.setItem(LSK,JSON.stringify(v)):sessionStorage.removeItem(LSK)}catch(e){}}};
const myName=()=>{try{const v=JSON.parse(localStorage.getItem('vrp_id'));if(v&&v.nama)return v.nama.trim().split(/\s+/).slice(0,2).join(' ')}catch(e){}return 'Peserta'};
const SEATS=[0,-78,78,-125,125,-160,160,180].map(d=>d*Math.PI/180);
const SLOT=[0,-.55,.55,-1.05,1.05,-1.45,1.45];
const COLORS=[0xbcdc12,0x08b3a6,0xf0a04a,0xe0607a,0x7a8af0,0xd8c040,0x60c0f0,0xc080e0];
const SKIP={quiz:1,exam:1,needid:1};
const r3=a=>a.map(v=>Math.round(v*1000)/1000);

const st={role:null,code:'',status:'',net:null,seat:0,roster:[],follow:true,poses:new Map(),seq:0,applied:-1,last:'',qT:null,pad:'',sub:'',tries:0,auto:false,lastSeen:new Map()};

/* ---------- Transport ---------- */
function loadPeer(){return window.Peer?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=ok;s.onerror=()=>no(new Error('peerjs'));document.head.appendChild(s)})}
function localNet(code,isHost,cb){
  const id=isHost?'host':'g'+Math.random().toString(36).slice(2,8);const bc=new BroadcastChannel('avatar-ruang-'+code);
  bc.onmessage=e=>{const d=e.data;if(d.from===id||(d.to&&d.to!==id))return;
    if(!isHost&&d.from!=='host')return;
    if(d.kind==='join'&&isHost){cb.join(d.from);return}
    if(d.kind==='bye'){cb.leave(d.from);return}
    if(d.kind==='hostup'&&!isHost){bc.postMessage({from:id,to:'host',kind:'join'});return}
    if(d.msg)cb.msg(d.from,d.msg)};
  setTimeout(()=>{cb.open(id);if(isHost)bc.postMessage({from:id,kind:'hostup'});else bc.postMessage({from:id,to:'host',kind:'join'})},60);
  addEventListener('pagehide',()=>{try{bc.postMessage({from:id,kind:'bye'})}catch(e){}});
  return{id,send:(to,msg)=>bc.postMessage({from:id,to,msg}),broadcast:msg=>bc.postMessage({from:id,msg}),close:()=>{try{bc.postMessage({from:id,kind:'bye'});bc.close()}catch(e){}}}}
function peerNet(code,isHost,cb){
  const opts={debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}]}};
  const conns=new Map();let peer,dead=false;
  const wire=c=>{c.on('open',()=>{conns.set(c.peer,c);if(isHost)cb.join(c.peer);else cb.open(peer.id)});
    c.on('data',d=>cb.msg(isHost?c.peer:'host',d));c.on('close',()=>{conns.delete(c.peer);if(!dead)cb.leave(isHost?c.peer:'host')});c.on('error',()=>{})};
  if(isHost){peer=new Peer('avatar-pk-'+code,opts);peer.on('open',id=>cb.open(id));peer.on('connection',wire)}
  else{peer=new Peer(opts);peer.on('open',()=>wire(peer.connect('avatar-pk-'+code,{serialization:'json'})))}
  peer.on('error',e=>cb.err(e&&e.type||'error'));
  peer.on('disconnected',()=>{if(!dead)try{peer.reconnect()}catch(e){}});
  return{get id(){return peer.id},send:(to,m)=>{const c=isHost?conns.get(to):[...conns.values()][0];if(c&&c.open)c.send(m)},
    broadcast:m=>{for(const c of conns.values())if(c.open)c.send(m)},close:()=>{dead=true;try{peer.destroy()}catch(e){}}}}

/* ---------- Ruang ---------- */
function setStatus(s){st.status=s;refresh()}
async function start(role,code,auto){
  leave(true);st.role=role;st.code=code;st.auto=!!auto;st.roster=[];st.poses.clear();st.applied=-1;st.seat=role==='host'?0:-1;
  store.set({role,code});setStatus(role==='host'?'Menyiapkan ruang…':'Menghubungkan ke ruang '+code+'…');
  if(!LOCAL){try{await loadPeer()}catch(e){setStatus('Pustaka sambungan gagal dimuat. Periksa internet.');return}}
  const cb={open:id=>{st.tries=0;if(role==='host'){st.roster=[{id:'host',name:myName(),seat:0,role:'host'}];setStatus('Ruang '+code+' aktif');sendRoster();sendState(true)}
      else{st.net.send('host',{t:'hello',name:myName()});setStatus('Tersambung ke ruang '+code)}},
    join:id=>{},
    leave:id=>{if(role==='host'){st.roster=st.roster.filter(r=>r.id!==id);st.poses.delete(id);sendRoster();refresh()}else{st.roster=[];st.poses.clear();setStatus('Sambungan terputus, mencoba lagi…');retry()}},
    msg:(from,m)=>role==='host'?hostMsg(from,m):guestMsg(m),
    err:t=>{if(role==='host'&&t==='unavailable-id'){if(st.auto&&st.tries<10){setStatus('Menunggu kode ruang '+code+' tersedia lagi…');retry()}else setStatus('Kode ruang '+code+' sedang dipakai. Buat ruang baru.')}
      else if(t==='peer-unavailable'){setStatus('Ruang '+code+' tidak ditemukan. Pastikan pemandu sudah membuat ruang.');retry()}
      else if(t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed'){setStatus('Tidak bisa terhubung ke layanan sambungan. Periksa internet.');retry()}
      else setStatus('Gangguan sambungan ('+t+').')}};
  st.net=LOCAL?localNet(code,role==='host',cb):peerNet(code,role==='host',cb);
}
let retryT=0;
function retry(){clearTimeout(retryT);if(!st.role)return;st.tries++;if(st.tries>20){setStatus('Belum tersambung. Coba gabung ulang.');return}
  const {role,code}=st;retryT=setTimeout(()=>{if(st.role===role&&st.code===code)start(role,code,true)},role==='host'?3000:4000)}
function leave(keep){clearTimeout(retryT);if(st.net){try{st.net.close()}catch(e){}}st.net=null;if(!keep){st.role=null;st.code='';store.set(null);st.status='';st.roster=[];st.poses.clear();st.tries=0}clearAvatars();refresh()}
function hostMsg(from,m){
  if(m.t==='hello'){let seat=1;const used=new Set(st.roster.map(r=>r.seat));while(used.has(seat)&&seat<SEATS.length-1)seat++;
    st.roster=st.roster.filter(r=>r.id!==from);st.roster.push({id:from,name:String(m.name||'Peserta').slice(0,24),seat,role:'guest'});
    st.net.send(from,{t:'welcome',id:from,seat});sendRoster();sendState(true);refresh()}
  else if(m.t==='pose'){st.poses.set(from,m);st.lastSeen.set(from,performance.now())}}
function guestMsg(m){
  if(m.t==='welcome'){st.myId=m.id;st.seat=m.seat;refresh()}
  else if(m.t==='roster'){st.roster=m.list;const me=m.list.find(r=>r.id===st.myId);if(me)st.seat=me.seat;refresh()}
  else if(m.t==='poses'){const keep=new Set();for(const p of m.list){if(p.id===st.myId)continue;keep.add(p.id);st.poses.set(p.id,p)}for(const id of [...st.poses.keys()])if(!keep.has(id))st.poses.delete(id)}
  else if(m.t==='state')applyState(m)}
function sendRoster(){if(st.net&&st.role==='host')st.net.broadcast({t:'roster',list:st.roster})}

/* ---------- Ikuti pemandu ---------- */
function snapshot(){const q=K.holder.quaternion;return{page:PAGE,mode:K.mode==='ruang'?st.lastMode||'home':K.mode,sel:K.sel||null,ex:Math.round((K.exTarget||0)*100)/100,q:r3([q.x,q.y,q.z,q.w])}}
let lastSync=0;
function sendState(force){if(st.role!=='host'||!st.net)return;if(K.mode!=='ruang')st.lastMode=K.mode;const s=snapshot(),k=JSON.stringify(s);
  if(k!==st.last){st.last=k;st.seq++;force=true}if(force||performance.now()-lastSync>2000){lastSync=performance.now();st.net.broadcast(Object.assign({t:'state',seq:st.seq},s))}}
const syncing={on:false};
function applyState(s){st.hostState=s;if(!st.follow||s.seq===st.applied)return;if(SKIP[K.mode])return;
  if(s.page!==PAGE&&/\.html$/.test(s.page)){store.set({role:'guest',code:st.code});location.href=s.page+(LOCAL?'?ruang=lokal':'');return}
  st.applied=s.seq;syncing.on=true;
  try{const want=s.mode;if(want&&want!==K.mode&&!SKIP[want]&&(want==='home'||(K.cfg.modes&&K.cfg.modes[want])))K.go(want);
    if((s.sel||null)!==(K.sel||null)){if(s.sel)K.select(s.sel);else{K.clearSel();K.draw()}}
    if(typeof s.ex==='number')K.exTarget=s.ex;
    if(s.q)st.qT=new THREE.Quaternion(s.q[0],s.q[1],s.q[2],s.q[3])}finally{syncing.on=false}}

/* ---------- Pose saya ---------- */
const P=new THREE.Vector3(),Q=new THREE.Quaternion(),Sc=new THREE.Vector3(),ray=new THREE.Raycaster(),tm=new THREE.Matrix4();
const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
let mouse=null;K.R.domElement.addEventListener('pointermove',e=>{const r=K.R.domElement.getBoundingClientRect();mouse={x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1}});
K.R.domElement.addEventListener('pointerleave',()=>{mouse=null});
function hitLocal(){const hs=ray.intersectObjects(K.picks.filter(vis),false);if(!hs.length)return null;return r3(K.holder.worldToLocal(hs[0].point.clone()).toArray())}
function myPose(){K.cam.matrixWorld.decompose(P,Q,Sc);const pose={head:r3([P.x,P.y,P.z,Q.x,Q.y,Q.z,Q.w]),hands:[],ptr:null};
  if(K.R.xr.isPresenting){for(const c of K.ctrls){if(!c.visible){pose.hands.push(null);continue}c.matrixWorld.decompose(P,Q,Sc);
      tm.identity().extractRotation(c.matrixWorld);ray.ray.origin.copy(P);ray.ray.direction.set(0,0,-1).applyMatrix4(tm);
      pose.hands.push({p:r3([P.x,P.y,P.z,Q.x,Q.y,Q.z,Q.w]),hit:hitLocal()})}}
  else if(mouse){ray.setFromCamera(mouse,K.cam);pose.ptr=hitLocal()}
  return pose}

/* ---------- Avatar peserta lain ---------- */
const avs=new Map();const avRoot=new THREE.Group();K.S.add(avRoot);
function nameTex(t,col){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=512;c.height=128;x.font='700 54px Inter,system-ui,sans-serif';
  x.fillStyle='rgba(6,40,44,.86)';const w=Math.min(500,x.measureText(t).width+70);x.beginPath();x.roundRect?x.roundRect((512-w)/2,14,w,100,50):x.rect((512-w)/2,14,w,100);x.fill();
  x.fillStyle='#'+col.toString(16).padStart(6,'0');x.beginPath();x.arc((512-w)/2+40,64,14,0,7);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.fillText(t,(512-w)/2+64,66,w-80);
  const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;return tx}
function makeAv(r){const col=COLORS[r.seat%COLORS.length];const g=new THREE.Group();avRoot.add(g);
  const hm=new THREE.MeshStandardMaterial({color:col,roughness:.5});hm.color.convertSRGBToLinear();
  const head=new THREE.Group();g.add(head);
  head.add(new THREE.Mesh(new THREE.SphereGeometry(.1,24,16),hm));
  const visor=new THREE.Mesh(new THREE.BoxGeometry(.17,.07,.07),new THREE.MeshStandardMaterial({color:0x10181a,roughness:.3,metalness:.3}));visor.position.set(0,.01,-.075);head.add(visor);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.07,.16,.45,20),hm);g.add(body);
  const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:nameTex((r.role==='host'?'Pemandu · ':'')+r.name,col),depthTest:false,transparent:true}));lab.scale.set(.42,.105,1);lab.renderOrder=10;g.add(lab);
  const hands=[0,1].map(()=>{const h=new THREE.Mesh(new THREE.SphereGeometry(.032,14,10),hm);g.add(h);
    const lg=new THREE.BufferGeometry().setFromPoints([V(0,0,0),V(0,0,-1)]);const line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.85,depthTest:false}));line.renderOrder=9;line.frustumCulled=false;g.add(line);
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.013,12,8),new THREE.MeshBasicMaterial({color:col,depthTest:false,transparent:true}));dot.renderOrder=10;g.add(dot);return{h,line,dot}});
  const ptr=new THREE.Mesh(new THREE.RingGeometry(.014,.024,24),new THREE.MeshBasicMaterial({color:col,depthTest:false,transparent:true,side:THREE.DoubleSide}));ptr.renderOrder=10;g.add(ptr);
  return{g,head,body,lab,hands,ptr,key:r.name+r.seat+r.role}}
function clearAvatars(){for(const a of avs.values())avRoot.remove(a.g);avs.clear()}
const shift=new THREE.Vector3(),RMAX=1.05;const piv=new THREE.Vector3(),yq=new THREE.Quaternion(),up=V(0,1,0),tp=new THREE.Vector3(),tq=new THREE.Quaternion(),hp=new THREE.Vector3();
function place(arr,rel,outP,outQ){outP.set(arr[0],arr[1],arr[2]).sub(piv).applyQuaternion(yq).add(piv);if(outQ)outQ.set(arr[3],arr[4],arr[5],arr[6]).premultiply(yq)}
function drawAvatars(t){
  const list=st.roster.filter(r=>r.id!==(st.role==='host'?'host':st.myId)).sort((a,b)=>a.seat-b.seat);const ids=new Set(list.map(r=>r.id));
  for(const [id,a] of avs)if(!ids.has(id)){avRoot.remove(a.g);avs.delete(id)}
  if(!st.role)return;K.holder.getWorldPosition(piv);
  list.forEach((r,k)=>{const p=st.poses.get(r.id);let a=avs.get(r.id);if(a&&a.key!==r.name+r.seat+r.role){avRoot.remove(a.g);avs.delete(r.id);a=null}
    if(!a){a=makeAv(r);avs.set(r.id,a)}
    if(!p||!p.head){a.g.visible=false;return}a.g.visible=true;
    yq.setFromAxisAngle(up,K.cfg.world?0:Math.PI+SLOT[k%SLOT.length]);
    place(p.head,0,tp,tq);shift.set(tp.x-piv.x,0,tp.z-piv.z);const hd0=shift.length();if(hd0>RMAX&&!K.cfg.world)shift.multiplyScalar(RMAX/hd0-1);else shift.set(0,0,0);tp.add(shift);if(tp.y<piv.y-.2)tp.y=piv.y+.1;a.head.position.lerp(tp,.5);a.head.quaternion.slerp(tq,.5);
    a.body.position.set(a.head.position.x,a.head.position.y-.36,a.head.position.z);a.lab.position.set(a.head.position.x,a.head.position.y+.19,a.head.position.z);
    a.hands.forEach((H,i)=>{const hd=p.hands&&p.hands[i];H.h.visible=H.line.visible=H.dot.visible=!!hd;if(!hd)return;
      place(hd.p,0,tp,tq);tp.add(shift);H.h.position.lerp(tp,.5);let end;
      if(hd.hit){end=K.holder.localToWorld(V(hd.hit[0],hd.hit[1],hd.hit[2]));H.dot.visible=true;H.dot.position.copy(end);H.dot.scale.setScalar(1+.25*Math.sin(t*8))}
      else{end=V(0,0,-.6).applyQuaternion(tq).add(H.h.position);H.dot.visible=false}
      const pa=H.line.geometry.attributes.position;pa.setXYZ(0,H.h.position.x,H.h.position.y,H.h.position.z);pa.setXYZ(1,end.x,end.y,end.z);pa.needsUpdate=true});
    a.ptr.visible=!!p.ptr;if(p.ptr){a.ptr.position.copy(K.holder.localToWorld(V(p.ptr[0],p.ptr[1],p.ptr[2])));a.ptr.lookAt(K.cam.getWorldPosition(hp));a.ptr.scale.setScalar(1+.3*Math.sin(t*6))}})}

/* ---------- Status di VR ---------- */
const sc=document.createElement('canvas');sc.width=640;sc.height=96;const sx=sc.getContext('2d');const stx=new THREE.CanvasTexture(sc);stx.encoding=THREE.sRGBEncoding;
const sMesh=new THREE.Mesh(new THREE.PlaneGeometry(.3,.045),new THREE.MeshBasicMaterial({map:stx,transparent:true,depthWrite:false}));sMesh.position.set(.12,.6,.001);K.panel.add(sMesh);sMesh.visible=false;
function statusLine(){if(!st.role)return'';const n=st.roster.length;return 'Ruang '+st.code+' · '+n+' orang'+(st.role==='guest'?(st.follow?' · mengikuti':' · bebas'):' · pemandu')}
function drawStatus(){const t=statusLine();sMesh.visible=!!t;if(!t)return;sx.clearRect(0,0,640,96);sx.fillStyle='rgba(8,120,112,.92)';sx.beginPath();sx.roundRect?sx.roundRect(0,8,640,80,40):sx.rect(0,8,640,80);sx.fill();
  sx.fillStyle='#fff';sx.font='700 36px Inter,system-ui,sans-serif';sx.textBaseline='middle';sx.fillText(t,28,50,590);stx.needsUpdate=true}

/* ---------- Panel VR ---------- */
K.homeExtra=()=>[{t:'Ruang bersama (beberapa headset)'+(st.role?' · '+st.code:''),fn:()=>{st.sub='';K.go('ruang')}}];
const names=()=>st.roster.map(r=>(r.role==='host'?'Pemandu: ':'· ')+r.name).slice(0,8);
K.cfg.modes=K.cfg.modes||{};
K.cfg.modes.ruang={view(){
  if(st.sub==='pad'){const d=n=>({t:String(n),fn:()=>{if(st.pad.length<4)st.pad+=n;K.draw()}});
    return{tag:'Ruang bersama',title:'Kode ruang: '+(st.pad.padEnd(4,'_').split('').join(' ')),body:['Masukkan 4 angka kode dari pemandu.'],
      opts:[K.row(d(1),d(2),d(3)),K.row(d(4),d(5),d(6)),K.row(d(7),d(8),d(9)),K.row({t:'⌫ Hapus',fn:()=>{st.pad=st.pad.slice(0,-1);K.draw()}},d(0),{t:'Gabung ▸',fn:()=>{if(st.pad.length===4){st.sub='';start('guest',st.pad)}}}),{t:'Batal',fn:()=>{st.sub='';K.draw()}}]}}
  if(!st.role)return{tag:'Ruang bersama',title:'Belajar bersama dalam satu ruang VR',
    body:['Pemandu (dosen) membuat ruang dan mendapat kode 4 angka. Peserta bergabung dengan kode itu dari headset atau laptop masing-masing.','Semua melihat model yang sama dan avatar peserta lain, termasuk sinar penunjuk yang menandai bagian organ.','Perlu internet. Isi nama lewat tombol Identitas agar tampil di avatar.'],
    opts:[{t:'Buat ruang (sebagai pemandu)',fn:()=>start('host',String(1000+Math.floor(Math.random()*9000)))},{t:'Gabung dengan kode',fn:()=>{st.pad='';st.sub='pad';K.draw()}},K.menuBtn]};
  return{tag:'Ruang bersama · '+(st.role==='host'?'Anda pemandu':'Anda peserta'),title:st.role==='host'?'Kode ruang: '+st.code:st.status,
    body:[st.role==='host'?'>Bagikan kode ini ke peserta. '+st.status+'.':'>Ruang '+st.code+'.',
      st.role==='host'?'Peserta mengikuti modul, mode, bagian yang dipilih, pecahan dan putaran model Anda.':(st.follow?'Mengikuti pemandu: tampilan Anda berubah saat pemandu berpindah mode, memilih bagian, memecah atau memutar model. Di antara itu Anda tetap bisa menjelajah sendiri.':'Mode bebas: tampilan Anda tidak mengikuti pemandu.'),
      '§Di ruang ('+st.roster.length+')',...names()],
    opts:[...(st.role==='guest'?[{t:(st.follow?'● ':'')+'Ikuti pemandu'+(st.follow?' (aktif)':''),fn:()=>{st.follow=!st.follow;st.applied=-1;if(st.follow&&st.hostState)applyState(st.hostState);K.draw()}}]:[]),
      {t:'Keluar dari ruang',fn:()=>{leave();K.draw()}},K.menuBtn]}}};

/* ---------- Tombol di halaman ---------- */
const bar=document.querySelector('.vk-r');let dom=null;
if(bar){const b=document.createElement('button');b.className='vk-b ghost';b.id='vk-ruang';b.textContent='Ruang bersama';bar.insertBefore(b,bar.firstChild);
  dom=document.createElement('div');dom.className='vk-id';dom.style.cssText='display:none;flex-wrap:wrap;gap:8px;align-items:center';
  dom.innerHTML='<span id="vr-st" style="flex-basis:100%;font-size:14px"></span><button class="vk-b" id="vr-host" type="button">Buat ruang (pemandu)</button><input id="vr-code" inputmode="numeric" maxlength="4" placeholder="Kode 4 angka" style="width:9em"><button class="vk-b ghost" id="vr-join" type="button">Gabung</button><label style="display:flex;gap:6px;align-items:center;font-size:14px"><input type="checkbox" id="vr-follow" checked>Ikuti pemandu</label><button class="vk-b ghost" id="vr-leave" type="button">Keluar ruang</button>';
  document.querySelector('header.vk-h').after(dom);
  b.onclick=()=>{dom.style.display=dom.style.display==='none'?'flex':'none';refresh()};
  dom.querySelector('#vr-host').onclick=()=>start('host',String(1000+Math.floor(Math.random()*9000)));
  dom.querySelector('#vr-join').onclick=()=>{const c=dom.querySelector('#vr-code').value.replace(/\D/g,'');if(c.length===4)start('guest',c);else setStatus('Kode ruang terdiri dari 4 angka.')};
  dom.querySelector('#vr-follow').onchange=e=>{st.follow=e.target.checked;st.applied=-1;if(st.follow&&st.hostState)applyState(st.hostState);refresh()};
  dom.querySelector('#vr-leave').onclick=()=>leave()}
function refresh(){drawStatus();
  if(dom){dom.querySelector('#vr-st').textContent=st.role?(st.role==='host'?'Anda pemandu · kode ruang '+st.code+' · ':'Anda peserta · ')+st.status+' · '+st.roster.length+' orang di ruang':(st.status||'Belum di ruang. Pemandu membuat ruang, peserta gabung dengan kode.');
    dom.querySelector('#vr-leave').style.display=st.role?'':'none';dom.querySelector('#vr-follow').parentNode.style.display=st.role==='guest'?'':'none';
    const rb=document.getElementById('vk-ruang');if(rb)rb.textContent=st.role?'Ruang '+st.code+' · '+st.roster.length:'Ruang bersama'}
  if(K.mode==='ruang'||K.mode==='home')K.draw()}

/* ---------- Putaran ---------- */
let poseT=0,chk=0;
K.hooks.push(dt=>{
  if(st.qT){if(st.follow&&st.role==='guest'){K.holder.quaternion.slerp(st.qT,1-Math.exp(-dt*6));if(K.holder.quaternion.angleTo(st.qT)<.002)st.qT=null}else st.qT=null}
  if(!st.net){drawAvatars(K.t);return}
  poseT+=dt;if(poseT>=1/15){poseT=0;const me=myPose();
    if(st.role==='host'){const list=[{id:'host',...me}];for(const r of st.roster){if(r.id==='host')continue;const p=st.poses.get(r.id);if(p)list.push({id:r.id,head:p.head,hands:p.hands,ptr:p.ptr})}st.net.broadcast({t:'poses',list});sendState(false);
      chk+=1/15;if(chk>2){chk=0;const now=performance.now();let ch=false;for(const r of [...st.roster])if(r.id!=='host'&&now-(st.lastSeen.get(r.id)||now)>12000){st.roster=st.roster.filter(x=>x.id!==r.id);st.poses.delete(r.id);ch=true}if(ch){sendRoster();refresh()}}}
    else st.net.send('host',{t:'pose',...me,page:PAGE,mode:K.mode,vr:K.R.xr.isPresenting})}
  drawAvatars(K.t)});

/* ---------- Lanjutkan ruang setelah pindah halaman ---------- */
const qs=new URLSearchParams(location.search),qJoin=(qs.get('gabung')||'').replace(/\D/g,''),qMake=qs.get('ruang')==='buat';
if(qMake||qJoin.length===4){history.replaceState(null,'',location.pathname+(LOCAL?'?ruang=lokal':''));if(dom)dom.style.display='flex';
  if(qMake)start('host',String(1000+Math.floor(Math.random()*9000)));else start('guest',qJoin)}
else{const saved=store.get();if(saved&&saved.code&&/^\d{4}$/.test(saved.code)&&(saved.role==='host'||saved.role==='guest')){if(dom)dom.style.display='flex';start(saved.role,saved.code,true)}}
refresh();
})();
