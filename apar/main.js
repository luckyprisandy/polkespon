/* AVATAR · Modul K3-1 Penggunaan APAR: alur skenario, teknik PASS, kontrol, dan penilaian. */
{
const {JENIS,SKENARIO,UNIT,SOAL,PANDUAN}=APAR;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(a,b)=>b?Math.round(a/b*100):0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const K=VRKit.create({id:'k3-apar',title:'VR keselamatan · Penggunaan APAR',short:'Penggunaan APAR',
  subtitle:'RACE dan PASS · golongan kebakaran A, B, C · karakter Microsoft Rocketbox (MIT)',
  tag:'Keselamatan & K3 · Modul K3-1',intro:'Api muncul di ruang jaga perawat. Selamatkan orang, bunyikan alarm, batasi api, pilih APAR yang sesuai, lalu padamkan dengan teknik PASS. Kenali juga saat Anda harus keluar.',accent:'#d2452b',
  menu:[['1 · Tempat sampah kertas terbakar','s1'],['2 · Komputer korsleting','s2'],['3 · Tumpahan alkohol terbakar','s3'],['4 · Api sudah besar','s4'],['Periksa kelayakan APAR','periksa'],['Panduan RACE, PASS, dan kontrol','guide']],
  quiz:SOAL,examCount:10,modes:{},update,world:true,pedestal:false,rotate:false});
const {S,cam,rig,R}=K,M=K.cfg.modes,D=APAR.dunia(K),XR=()=>R.xr.isPresenting;
const stage=document.getElementById('vk-stage'),FN='Inter,system-ui,sans-serif';

/* ================= Suara ================= */
let AC=null;const OPT={voice:true};
function audio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();siapSuara()}catch(e){AC=null}return AC}
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
function beep(f,dur,vol,type='sine',when=0){if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur+.02)}
const chime=ok=>(ok?[660,880]:[300,220]).forEach((f,i)=>beep(f,.22,ok?.14:.08,ok?'sine':'square',i*.12));
let gApi=null,gSem=null,fSem=null;
function siapSuara(){if(gSem)return;const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource();s.buffer=b;s.loop=true;fSem=AC.createBiquadFilter();fSem.type='bandpass';fSem.frequency.value=2200;fSem.Q.value=.5;gSem=AC.createGain();gSem.gain.value=0;s.connect(fSem).connect(gSem).connect(AC.destination);s.start();
  gApi=AC.createGain();gApi.gain.value=0;gApi.connect(AC.destination);fetch('triase/suara/api.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>AC.decodeAudioData(a,ok,no))).then(bf=>{const q=AC.createBufferSource();q.buffer=bf;q.loop=true;q.connect(gApi);q.start()}).catch(()=>{})}
let VOX=null;function vox(){if(VOX!==null)return VOX;try{const v=speechSynthesis.getVoices();if(!v.length)return null;VOX=v.find(x=>/^id/i.test(x.lang))||false}catch(e){VOX=false}return VOX}
let sayT=0,sayM='';function say(t,force){if(!OPT.voice)return;const v=vox();if(!v)return;const n=performance.now();if(!force&&(n-sayT<3000||(t===sayM&&n-sayT<8000)))return;sayT=n;sayM=t;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}
try{speechSynthesis.onvoiceschanged=()=>{VOX=null}}catch(e){}

/* ================= Orang (Rocketbox) ================= */
const GL=new THREE.GLTFLoader(),TL=new THREE.TextureLoader(),texC={};
const rtex=(n,png)=>{if(texC[n])return texC[n];const t=TL.load('triase/tex/'+n+(png?'.png':'.jpg'));t.encoding=THREE.sRGBEncoding;t.flipY=false;return texC[n]=t};
function turunkanLengan(m){m.updateMatrixWorld(true);const q1=new THREE.Quaternion(),q2=new THREE.Quaternion();
  for(const [s,x] of[['L',1],['R',-1]])for(const [b,ar] of[['UpperArm',V(x*.16,-1,.08)],['Forearm',V(x*.1,-.86,.5)]]){const o=m.getObjectByName('Bip01_'+s+'_'+b);if(!o)continue;const c=o.children.find(k=>k.isBone);if(!c)continue;
    const a=o.getWorldPosition(V()),e=c.getWorldPosition(V()).sub(a).normalize(),dq=new THREE.Quaternion().setFromUnitVectors(e,ar.normalize());o.getWorldQuaternion(q1);o.parent.getWorldQuaternion(q2);o.quaternion.copy(q2.clone().invert().multiply(dq.multiply(q1)));m.updateMatrixWorld(true)}}
const ORANG={};
function orang(file){if(ORANG[file])return ORANG[file];const g=new THREE.Group();g.visible=false;S.add(g);D.blob(0,0,.6,g);ORANG[file]=g;
  GL.load('triase/'+file+'.glb',x=>{const m=x.scene;m.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const ms=(Array.isArray(o.material)?o.material:[o.material]).map(mt=>{const op=mt.name.includes('opacity');return new THREE.MeshLambertMaterial({skinning:!!o.isSkinnedMesh,map:rtex(mt.name,op),transparent:op,alphaTest:op?.4:0,depthWrite:!op,side:op?THREE.DoubleSide:THREE.FrontSide})});o.material=ms.length===1?ms[0]:ms});turunkanLengan(m);g.add(m)},undefined,()=>{});return g}

/* ================= Tangan dan kontroler ================= */
const HANDS={},skinM=new THREE.MeshLambertMaterial({color:D.lin(0xd9a27e),skinning:true});
const grips=[0,1].map(i=>{const g=R.xr.getControllerGrip(i);rig.add(g);g.addEventListener('connected',e=>{g.userData.side=(e.data&&e.data.handedness)||(i?'right':'left');g.userData.on=true;tangan(g)});g.addEventListener('disconnected',()=>{g.userData.on=false;if(g.userData.hand){g.remove(g.userData.hand);g.userData.hand=null}});return g});
/* ruas jari generic-hand tidak berantai, jadi tekukan sendi ikut memutar semua ruas sesudahnya */
function bend(m,ch,i,ax,a){const b=ch.map(n=>m.getObjectByName(n)).filter(Boolean);if(!b[i])return;const q=new THREE.Quaternion().setFromAxisAngle(ax,a),p=b[i].position.clone();for(let j=i;j<b.length;j++){b[j].position.sub(p).applyQuaternion(q).add(p);b[j].quaternion.premultiply(q)}}
function klon(src){const c=src.clone(true),bn={};c.traverse(o=>{if(o.isBone)bn[o.name]=o});c.traverse(o=>{if(o.isMesh){o.material=skinM;o.frustumCulled=false}if(o.isSkinnedMesh)o.bind(new THREE.Skeleton(o.skeleton.bones.map(b=>bn[b.name]),o.skeleton.boneInverses),o.bindMatrix)});c.updateMatrixWorld(true);return c}
function genggam(src,side){const m=klon(src),sg=side==='left'?1:-1,Z=V(0,0,1),X=V(1,0,0),Y=V(0,1,0);
  for(const f of['index','middle','ring','pinky']){const k=f==='index'?.9:f==='pinky'?1.05:1,ch=['phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].map(s=>f+'-finger-'+s);[1.45,1.5,.9].forEach((a,i)=>bend(m,ch,i,Z,sg*a*k))}
  const th=['thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip'];bend(m,th,0,X,-.35);bend(m,th,0,Z,sg*.3);bend(m,th,0,Y,-sg*.35);bend(m,th,1,Z,sg*.35);bend(m,th,2,Z,sg*.3);m.updateMatrixWorld(true);
  const a=m.getObjectByName('wrist').getWorldPosition(V()),pc=a.lerp(m.getObjectByName('middle-finger-phalanx-proximal').getWorldPosition(V()),.6),inner=new THREE.Group();inner.add(m);m.position.sub(pc);
  inner.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(1,0,0),V(0,0,1),V(0,-1,0)));inner.position.set(-sg*.042,-.005,.025);const g=new THREE.Group();g.add(inner);return g}
function tangan(g){if(g.userData.hand)g.remove(g.userData.hand);g.userData.hand=null;const s=g.userData.side;if(HANDS[s]){g.userData.hand=genggam(HANDS[s],s);g.add(g.userData.hand)}}
for(const s of['left','right'])GL.load('bhd/tangan-'+(s==='left'?'kiri':'kanan')+'.glb',x=>{HANDS[s]=x.scene;grips.forEach(g=>g.userData.on&&g.userData.side===s&&tangan(g))},undefined,()=>{});
function padsOf(){const s=R.xr.getSession&&R.xr.getSession();return s?[...s.inputSources].filter(x=>x.gamepad):[]}
const tekan=(side,n)=>padsOf().some(p=>p.handedness===side&&p.gamepad.buttons[n]&&p.gamepad.buttons[n].pressed);
function getar(v,ms,side){for(const s of padsOf()){if(side&&s.handedness!==side)continue;const h=s.gamepad.hapticActuators&&s.gamepad.hapticActuators[0];if(h&&h.pulse)try{h.pulse(v,ms)}catch(e){}}}
const gripOf=side=>grips.find(g=>g.userData.on&&g.userData.side===side);
let picuAkhir='right';

/* ================= Keadaan skenario ================= */
let SC=null,FL={t:0,x:''};
const flash=(x,s)=>{FL={t:performance.now(),x};if(s)say(x,true)};
const ORD={};
function baru(k){lepas();const sk=SKENARIO[k];for(const i in ORD)delete ORD[i];
  SC={k,sk,t0:performance.now(),i:0,res:sk.langkah.map(()=>({err:0})),akhir:{err:0},salahPilih:0,jenis:null,pilihFb:null,aksi:null,done:false,sent:'',rundukT:0,rundukN:0,runduk:0};
  for(const p in D.prop)D.prop[p].visible=p===k;D.api.mulai(sk);D.tutupPintu(!sk.besar&&k==='s2');D.mcbMati(false);D.alarm(false);D.oksigen.position.set(-1.35,0,-2.35);D.oksigen.visible=k!=='s4';D.semprot.on=false;D.sasaran(null);
  for(const o in ORANG)ORANG[o].visible=false;if(sk.orang){const g=orang(sk.orang);g.visible=true;g.position.set(sk.orangDi[0],0,sk.orangDi[1]);g.rotation.y=Math.atan2(sk.tempat[0]-sk.orangDi[0]+.0,1.6)*.6}
  FL.x='';resHal=0;lihatApi()}
function bersih(){lepas();SC=null;D.api.henti();D.alarm(false);D.semprot.on=false;D.sasaran(null);for(const o in ORANG)ORANG[o].visible=false;for(const p in D.prop)D.prop[p].visible=p==='s2';D.tutupPintu(true);D.mcbMati(false);D.oksigen.visible=true;D.oksigen.position.set(-1.35,0,-3.95);hud.g.visible=kartu.g.visible=false;if(unit){meja.remove(unit.g);unit=null}meja.visible=false}
const besar=()=>SC&&SC.sk.besar;
function lihatApi(){if(besar())pergi(-.7,-.1,-4,-2.42);else pergi(SC.sk.tempat[0]*.5,1.35,SC.sk.tempat[0],SC.sk.tempat[2])}
const idWarn=()=>K.id.nama?[]:['>Belum ada identitas. Isi Nama dan NIM lewat tombol Identitas agar nilai tercatat atas nama Anda.'];

/* ---------- Pilihan bertahap ---------- */
const urut=(id,n)=>ORD[id]||(ORD[id]=shuf([...Array(n).keys()]));
function langkahView(s,r,tag,maju){
  if(r.fb!==undefined){const ok=r.fb===0;return{tag,title:ok?'Tepat':'Belum tepat',flag:ok?'#4fd18b':'#ff8a73',body:[...(ok?[]:['Jawaban Anda: '+s.o[r.fb]]),s.why,...(ok&&s.done?['>'+s.done]:[])],opts:[{t:ok?'Lanjut':'Coba lagi',fn:()=>{delete r.fb;ok?maju():K.draw()}}]}}
  return{tag,title:s.q,body:[],opts:[...urut(s.id,s.o.length).map(k=>({t:s.o[k],fn:()=>{r.fb=k;if(k)r.err++;chime(!k);if(!k&&s.aksi==='orang')antar();K.draw()}})),K.menuBtn]}}
function antar(){const g=SC.sk.orang&&orang(SC.sk.orang);if(g){g.position.set(.75,0,6.3);g.rotation.y=Math.PI}}
function majuLangkah(){const s=SC.sk.langkah[SC.i];if(s.aksi&&s.aksi!=='orang'){SC.aksi=s.aksi;K.go('aksi');return}lanjut()}
function lanjut(){SC.i++;SC.aksi=null;if(SC.i>=SC.sk.langkah.length){if(besar())selesai();else K.go('pilih');return}K.go('langkah')}
for(const k in SKENARIO){const sk=SKENARIO[k];M[k]={enter(){baru(k)},view(){return{tag:`Skenario ${sk.no}`,title:sk.judul,
  body:[sk.cerita,'§Yang akan Anda lakukan',...(sk.besar?['• Menilai apakah api masih bisa dilawan.','• Membatasi api, membunyikan alarm, dan evakuasi.']:['• RACE: selamatkan orang, alarm, batasi api.','• Pilih APAR yang sesuai di dinding.','• PASS: tarik pin, arahkan, tekan, sapukan.']),...idWarn()],
  opts:[{t:'Mulai',fn:()=>K.go('langkah')},K.menuBtn]}}}}
M.langkah={enter(){lihatApi()},view(){const n=SC.sk.langkah.length;return langkahView(SC.sk.langkah[SC.i],SC.res[SC.i],`Skenario ${SC.sk.no} · langkah ${SC.i+1}/${n}`,majuLangkah)}};

/* ---------- Tindakan di ruangan ---------- */
const AKSI={alarm:{t:'Tekan titik panggil alarm',b:'Kotak merah di dinding dekat pintu keluar.',tb:'Tekan alarm',go:()=>pergi(2.2,2.75,3.97,3.05),fn(){D.alarm(true);beep(900,.3,.12,'square');say('Kode merah, ruang jaga perawat',true)}},
  mcb:{t:'Matikan listrik dari panel',b:'Turunkan MCB merah di panel dinding kanan.',tb:'Turunkan MCB',go:()=>pergi(2.1,-1.1,3.97,-1.7),fn(){D.mcbMati(true);beep(160,.12,.2,'square')}},
  pintu:{t:'Tutup pintu gudang linen',b:'Pintu berada di dinding kiri.',tb:'Tutup pintu',go:()=>besar()?pergi(-1.3,-1.1,-4,-2.42):pergi(-1.6,-.7,-4,-2.42),fn(){D.tutupPintu(true);D.oksigen.position.set(-3.3,0,.3);beep(110,.18,.25,'triangle')}},
  keluar:{t:'Keluar sambil merunduk',b:'Berjalan ke pintu dengan tanda KELUAR.',tb:'Jalan ke pintu keluar',go(){pergi(-.4,-.2,0,5);if(!XR())cam.position.y=1.05},fn(){pergi(0,5.6,0,7.4);if(!XR())cam.position.y=1.6}}};
const PICK={alarm:'alarm',mcb:'mcb',pintu:'pintu'};
function lakukan(){const a=AKSI[SC.aksi];if(!a||SC.aksiOk)return;SC.aksiOk=true;a.fn();getar(.7,80);D.sasaran(null);K.draw();const sc=SC;setTimeout(()=>{if(SC!==sc||K.mode!=='aksi')return;SC.aksiOk=false;chime(true);lanjut()},SC.aksi==='pintu'?1500:900)}
M.aksi={pick:true,enter(){SC.aksiOk=false;AKSI[SC.aksi].go();D.sasaran(SC.aksi)},exit(){D.sasaran(null)},onPick(k){if(PICK[SC.aksi]===k)lakukan()},view(){const a=AKSI[SC.aksi];
  const cara=SC.aksi==='keluar'?(XR()?'Rendahkan badan Anda sebisanya, lalu berjalan dengan stik kiri.':'Berjalan dengan stik layar, tombol panah, atau W. Pandangan sudah diturunkan.'):XR()?'Tunjuk dengan sinar kontroler lalu tekan pelatuk.':'Klik atau ketuk benda yang diberi lingkaran kuning.';
  return{tag:`Skenario ${SC.sk.no} · tindakan`,title:SC.aksiOk?'Selesai':a.t,flag:SC.aksiOk?'#4fd18b':0,body:SC.aksiOk?[]:[a.b,'·'+cara],opts:SC.aksiOk?[]:[{t:a.tb,fn:lakukan},K.menuBtn]}}};

/* ---------- Memilih APAR ---------- */
function pilih(t){if(SC.jenis)return;const sk=SC.sk,baik=sk.terbaik.includes(t),boleh=(sk.boleh||[]).includes(t);SC.pilihFb={t,baik,boleh};if(!baik&&!boleh){SC.salahPilih++;chime(false);getar(.8,200)}else{SC.jenis=t;SC.nilaiPilih=Math.max(0,(baik?100:80)-SC.salahPilih*50);chime(true);bawa(t)}K.draw()}
M.pilih={pick:true,enter(){SC.jenis=null;SC.pilihFb=null;lepas();pergi(1.15,1.62,3.9,1.62)},onPick(k){if(k.startsWith('apar:')&&!SC.pilihFb)pilih(k.slice(5))},view(){const f=SC.pilihFb;
  if(f){const J=JENIS[f.t],ok=f.baik||f.boleh;return{tag:'Pilih APAR',title:J.nama,flag:f.baik?'#4fd18b':f.boleh?'#ffd23c':'#ff8a73',body:[SC.sk.alasan[f.t],...(ok?['§Periksa cepat',...(f.t==='co2'?['✓ CO₂ tidak punya jarum tekanan']:['✓ Jarum tekanan di zona hijau']),'✓ Pin dan segel utuh','✓ Selang dan mulut pancar baik']:[])],
    opts:ok?[{t:'Bawa ke dekat api',fn:()=>K.go('padam')},...(f.baik?[]:[{t:'Ganti APAR',fn:()=>{K.go('pilih')}}])]:[{t:'Pilih lagi',fn:()=>{SC.pilihFb=null;K.draw()}}]}}
  return{tag:'Pilih APAR',title:SC.sk.pilih,body:['·'+(XR()?'Tunjuk APAR di dinding dengan sinar, lalu tekan pelatuk. Tangan itu akan membawa tabungnya.':'Klik atau ketuk APAR di dinding, atau pakai tombol di bawah.')],opts:[...['serbuk','co2','air'].map(t=>({t:JENIS[t].nama,fn:()=>pilih(t)})),K.menuBtn]}}};

/* ================= Memegang APAR ================= */
let B=null;   // {a, side, pinT, pinOut, isi, ...}
const muz=V(),mdir=V(),q0=new THREE.Quaternion(),head=V(),fwd=V(),e0=new THREE.Euler();
function bawa(t){lepas();const a=D.buat(t);S.add(a.g);const r=D.rak.find(x=>x.t===t);r.g.visible=false;B={a,t,r,side:picuAkhir,pinOut:false,isi:1,pinPeg:null}}
function lepas(){if(!B)return;S.remove(B.a.g);S.remove(B.a.mu);B.r.g.visible=true;B=null;D.semprot.on=false}
function cabutPin(){if(!B||B.pinOut)return;if(SC&&SC.P){SC.P.pin=true;SC.P.fase='padam'}B.pinOut=true;B.cabutT=performance.now();B.a.pin.visible=false;B.a.g.remove(B.a.mu);S.add(B.a.mu);beep(1900,.06,.2,'square');getar(.8,60);say('Arahkan ke pangkal api',true);padBtn();K.draw()}
const bebas=()=>{const s=B.side==='left'?'right':'left';return gripOf(s)?s:B.side};
function pegangTick(dt){if(!B){abaikanPanel=false;return}const g=B.a.g;cam.updateMatrixWorld(true);
  if(XR()){const h=gripOf(B.side)||grips.find(x=>x.userData.on);if(h){h.getWorldPosition(g.position);h.getWorldDirection(fwd);g.rotation.set(0,Math.atan2(fwd.x,fwd.z),0)}g.updateMatrixWorld(true)}
  else{const tw=.55*Math.tan(cam.fov*Math.PI/360)*cam.aspect,x=Math.min(.27,tw*.66);g.position.set(x,-.17,-.56).applyMatrix4(cam.matrixWorld);cam.getWorldQuaternion(g.quaternion);g.rotateY(-.35);g.updateMatrixWorld(true);B.dx=x}
  abaikanPanel=false;if(XR()&&K.mode==='padam'&&!SC.P.hasil){const h=gripOf(bebas());abaikanPanel=D.semprot.on||!!B.pinPeg||performance.now()-(B.cabutT||0)<700||(!B.pinOut&&h&&bebas()!==B.side&&h.getWorldPosition(V()).distanceTo(B.a.pin.getWorldPosition(V()))<.2)}
  /* cabut pin di VR: dekatkan tangan bebas ke pin, tahan grip atau pelatuk, lalu tarik */
  if(XR()&&!B.pinOut&&K.mode==='padam'){const s=bebas(),h=s!==B.side&&gripOf(s);if(h){const p=h.getWorldPosition(V()),pw=B.a.pin.getWorldPosition(V()),t=tekan(s,0)||tekan(s,1);
    if(!B.pinPeg){if(t&&p.distanceTo(pw)<.16){B.pinPeg=true;getar(.4,40,s)}}else if(!t)B.pinPeg=null;else{B.a.pin.position.copy(g.worldToLocal(p.clone())).clampLength(0,.12);if(p.distanceTo(g.localToWorld(V(0,-.014,0)))>.17)cabutPin()}if(!B.pinPeg)B.a.pin.position.set(0,-.014,0)}}
  if(B.pinOut){const mu=B.a.mu;
    if(XR()){const s=bebas(),i=grips.findIndex(x=>x.userData.on&&x.userData.side===s),c=K.ctrls[Math.max(0,i)];if(s===B.side)g.localToWorld(mu.position.set(-.12,0,-.1));else grips[Math.max(0,i)].getWorldPosition(mu.position);c.getWorldQuaternion(mu.quaternion);mdir.set(0,0,-1).applyQuaternion(mu.quaternion)}
    else{mu.position.set(B.dx*.3,-.25,-.52).applyMatrix4(cam.matrixWorld);const n=bidikNDC();const far=V(n.x,n.y,.5).unproject(cam).sub(cam.getWorldPosition(head)).normalize();const j=D.api.F?Math.max(1.2,head.distanceTo(D.api.F.c)):3;mdir.copy(head).addScaledVector(far,j).sub(mu.position).normalize();mu.quaternion.setFromUnitVectors(V(0,0,-1),mdir)}
    mu.updateMatrixWorld(true);muz.copy(mu.position).addScaledVector(mdir,-mu.userData.z);
    const e=g.worldToLocal(mu.position.clone().addScaledVector(mdir,-.02)),dl=mdir.clone().applyQuaternion(g.getWorldQuaternion(q0).invert());B.a.sl.userData.set(B.a.out,V(-.16,.02,0),e.clone().addScaledVector(dl,-.18).add(V(0,-.05,0)),e)}
  B.a.tuas.rotation.x=D.semprot.on?.1:0}

/* ---------- Bidikan laptop dan HP ---------- */
let mouse=null,geserX=0,geserY=0,semK=false,semM=false,semB=false;
const bidikEl=document.createElement('div');bidikEl.id='ap-bidik';stage.appendChild(bidikEl);
const bidikNDC=()=>mouse&&!sentuh.sentuh?mouse:{x:clamp(geserX,-.9,.9),y:clamp(-.12+geserY,-.9,.9)};
const kanvas=R.domElement,rc=new THREE.Raycaster();
const diPanel=n=>{rc.setFromCamera(n,cam);return rc.intersectObjects([K.panel,K.panelHandle],false).length>0};
const ndc=e=>{const r=kanvas.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2}};
stage.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouse=ndc(e)},true);
stage.addEventListener('contextmenu',e=>e.preventDefault());
/* klik kiri ditahan = menyemprot; klik kanan diseret = menoleh (ditangani vrkit) */
stage.addEventListener('pointerdown',e=>{if(e.target!==kanvas||XR()||e.pointerType!=='mouse'||e.button!==0||K.mode!=='padam'||!B||!B.pinOut)return;mouse=ndc(e);if(diPanel(mouse))return;e.stopPropagation();audio();semM=true},true);
addEventListener('pointerup',()=>{semM=false});addEventListener('pointercancel',()=>{semM=false});
const pad=document.createElement('div');pad.id='ap-pad';pad.innerHTML='<button></button>';stage.appendChild(pad);const pb=pad.firstChild;let pp=null;
function padBtn(){const p=B&&B.pinOut;pb.className=p?'':'pin';pb.innerHTML=p?`SEMPROT<small>${sentuh.sentuh?'tahan, geser untuk menyapu':'tahan Spasi atau klik kiri'}</small>`:`TARIK PIN<small>${sentuh.sentuh?'ketuk':'tombol P'}</small>`;pad.classList.toggle('sentuh',sentuh.sentuh)}
pb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();if(!B)return;if(!B.pinOut){cabutPin();return}semB=true;pb.classList.add('on');pp={x:e.clientX,y:e.clientY,gx:geserX,gy:geserY};pb.setPointerCapture(e.pointerId)});
pb.addEventListener('pointermove',e=>{if(!pp||!semB)return;const r=kanvas.getBoundingClientRect(),k=2.4;geserX=clamp(pp.gx+(e.clientX-pp.x)/r.width*k*Math.max(1,r.width/700),-.85,.85);geserY=clamp(pp.gy-(e.clientY-pp.y)/r.height*k,-.8,.8)});
for(const n of['pointerup','pointercancel','lostpointercapture'])pb.addEventListener(n,()=>{semB=false;pp=null;pb.classList.remove('on')});
const keys={},ketik=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||'');
addEventListener('keydown',e=>{if(ketik(e))return;if(K.mode==='padam'){if(e.code==='Space'){e.preventDefault();if(B&&!B.pinOut&&!e.repeat)salahTekan();semK=true}if(e.code==='KeyP'&&!e.repeat)cabutPin()}
  const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','q','e','shift','pageup','pagedown'].includes(k)){keys[k]=true;if(k.startsWith('arrow')||k.startsWith('page'))e.preventDefault()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.code==='Space')semK=false});
addEventListener('blur',()=>{semK=semM=semB=false;for(const k in keys)keys[k]=false});
function salahTekan(){if(SC&&SC.P){SC.P.tekanDulu=true;flash('Tuas terkunci. Tarik pin dulu.',true);chime(false)}}

/* ================= Memadamkan ================= */
const NOL={semprot:0,pangkal:0,tinggi:0,jarak:0,dekat:0,jauh:0,sapu:0,arah:0,eks:0,fase:'pin',pin:false,tekanDulu:false,padamT:0,bara:false,hasil:null,mulai:0,tSem:0,hadap:0,hadapN:0};
M.padam={enter(){if(!B)bawa(SC.jenis);SC.P={...NOL,mulai:performance.now()};geserX=geserY=0;const c=SC.sk.tempat;pergi(c[0]*.6,1.7,c[0],c[2],true);if(!XR())cam.rotation.x=-.2;hud.g.visible=true;tip.style.display='none';padBtn();say('Tarik pin pengaman',true)},
 exit(){D.semprot.on=false;hud.g.visible=false;semK=semM=semB=false},view(){return padamView()}};
const aman=fn=>()=>{if(performance.now()-SC.P.tSem<500)return;fn()};   // pelatuk yang baru dipakai menyemprot tidak menekan tombol panel
function padamView(){const P=SC.P,J=JENIS[B?B.t:SC.jenis];
  if(P.hasil)return{tag:'Hasil semprotan',title:P.hasil==='padam'?'Api padam':P.hasil==='habis'?'Isi APAR habis':'Api membesar',flag:P.hasil==='padam'?'#4fd18b':'#ff8a73',body:[P.hasil==='padam'?(P.akhirOk?'Anda mundur sambil tetap menghadap lokasi api. Tepat.':'Lain kali, mundur sambil tetap menghadap lokasi api, karena api bisa menyala lagi.'):'Berhenti melawan api. Tinggalkan ruangan sekarang, tutup pintu, dan tunggu pemadam di titik kumpul.'],opts:[{t:'Lanjut',fn:aman(()=>P.hasil==='padam'?K.go('lapor'):selesai())}]};
  const lg=K.row({t:'Maju',fn:aman(()=>K.walk(.45))},{t:'Mundur',fn:aman(()=>K.walk(-.45))});
  if(!P.pin)return{tag:'PASS · '+J.pendek,title:'P: Tarik pin pengaman',body:[XR()?'Dekatkan tangan kosong ke cincin kuning, tahan grip, lalu tarik.':sentuh.sentuh?'Ketuk TARIK PIN.':'Tekan P atau tombol TARIK PIN.'],opts:[{t:'Tarik pin',fn:cabutPin},{t:'Kembali ke menu modul',fn:K.menuBtn.fn}]};
  if(P.fase==='awasi')return{tag:'Awasi',title:'Mundur, tetap menghadap api',body:['Api bisa menyala lagi. Jangan membelakanginya.'],opts:[lg]};
  return{tag:'PASS · '+J.pendek,title:'Arahkan, tekan, sapukan',body:[`Jarak ${String(J.jarak[0]).replace('.',',')} sampai ${String(J.jarak[1]).replace('.',',')} m.`,XR()?(padsOf().length>1?'Arahkan selang. Pelatuk tangan pembawa tabung = semprot.':'Arahkan kontroler, tahan pelatuk.'):sentuh.sentuh?'Tahan SEMPROT dan geser jari.':'Arahkan mouse, tahan klik kiri.'],opts:[lg]}}
function akhiri(h){const P=SC.P;P.hasil=h;P.selesaiT=performance.now();D.semprot.on=false;P.isi=B?B.isi:0;chime(h==='padam');if(h!=='padam')say('Tinggalkan ruangan sekarang',true);K.draw()}
let picuLalu=false;const apiR=V(),tmp=V();
function padamTick(dt,now){const P=SC.P,F=D.api.F;if(!F||!B||P.hasil){D.semprot.on=false;return}const J=JENIS[B.t];cam.getWorldPosition(head);
  let tk=semK||semM||semB;
  if(XR()){const p=tekan(B.side,0)&&!K.panelGrabbing();if(p&&!picuLalu&&!B.pinOut&&!panelKena(B.side))salahTekan();picuLalu=p;tk=p&&B.pinOut;
    const o=bebas();if(B.pinOut&&o!==B.side&&tekan(o,0)&&!p&&!panelKena(o)&&now-(P.salahTg||0)>4000){P.salahTg=now;flash('Tuas ada di tangan yang membawa tabung.')}}
  const on=tk&&B.pinOut&&B.isi>0;D.semprot.on=on;D.semprot.j=B.t;D.semprot.o.copy(muz);D.semprot.d.copy(mdir);
  const jr=Math.hypot(head.x-F.c.x,head.z-F.c.z);P.jr=jr;
  /* arah semburan terhadap pangkal api */
  let best=9,bi=0,pt=V();F.sel.forEach((s,i)=>{const t=Math.max(0,tmp.copy(s.p).sub(muz).dot(mdir)),q=muz.clone().addScaledVector(mdir,t),m=q.distanceTo(s.p);if(m<best){best=m;bi=i;pt=q}});
  const lat=Math.abs(pt.x-F.c.x)<F.w/2+.4,tinggi=pt.y-F.c.y>.38&&lat,kena=best<.36&&!tinggi;P.kena=kena;P.tg=tinggi;
  const jauh=jr>J.jarak[1]+.15,dekat=jr<J.jarak[0]-.15;
  let H=D.api.panas();
  if(on){B.isi=Math.max(0,B.isi-dt/J.detik);P.tSem=now;P.semprot+=dt;if(kena)P.pangkal+=dt;if(tinggi)P.tinggi+=dt;if(jauh)P.jauh+=dt;else if(dekat)P.dekat+=dt;else P.jarak+=dt;
    if(kena||tinggi){const u=pt.x-F.c.x,am=Math.max(.14,F.w*.3);if(!P.arah){P.arah=1;P.eks=u}else if(P.arah>0){if(u>P.eks)P.eks=u;else if(P.eks-u>am){P.arah=-1;P.eks=u;P.sapu++}}else{if(u<P.eks)P.eks=u;else if(u-P.eks>am){P.arah=1;P.eks=u;P.sapu++}}}
    const jd=muz.distanceTo(pt),daya=J.cocok[SC.sk.gol]*clamp(1-(jd-J.jarak[1]-.2)/(J.jarak[1]*.35),0,1);
    for(const s of F.sel){const t=Math.max(0,tmp.copy(s.p).sub(muz).dot(mdir)),m=muz.clone().addScaledVector(mdir,t).distanceTo(s.p),kr=.1+.045*t,ef=clamp(1.5-m/kr,0,1)*daya;if(ef>.02){s.kena=now;s.h=Math.max(0,s.h-ef*dt*1.25);if(s.h<.05)s.h=0}}
    if(B.t==='serbuk'&&jd<4.5)D.sisa.material.opacity=Math.min(.85,D.sisa.material.opacity+dt*.12);if(XR()&&now-(P.gt||0)>90){P.gt=now;getar(.35,80,B.side)}}
  H=D.api.panas();
  if(H>.22)for(const s of F.sel)if(now-(s.kena||0)>350)s.h=Math.min(1,s.h+dt*.1*H);
  if(H>.5&&P.fase!=='awasi'&&now-P.mulai>25000)F.k+=dt*.007;
  /* pesan pelatih */
  let m='',c='#ffd23c';const C2=(x,w)=>{m=x;c=w};
  if(!P.pin)C2('Tarik pin pengaman','#ffd23c');
  else if(P.fase==='awasi')C2('Mundur, tetap menghadap api','#4fd18b');
  else if(jauh)C2('Maju, jarak masih terlalu jauh','#ffab40');
  else if(dekat)C2('Terlalu dekat, mundur sedikit','#ff6e5a');
  else if(!on)C2(kena?'Bidikan tepat. Tekan tuas':'Arahkan ke pangkal api',kena?'#4fd18b':'#ffd23c');
  else if(tinggi)C2('Turunkan ke pangkal api','#ff6e5a');
  else if(!kena)C2('Arahkan ke pangkal api','#ffab40');
  else if(P.semprot>1.6&&P.sapu<1)C2('Sapukan ke kiri dan kanan','#ffab40');
  else C2('Bagus, teruskan','#4fd18b');
  if(now-FL.t<2600&&FL.x)C2(FL.x,'#ffd23c');P.msg=m;P.mc=c;if(c!=='#4fd18b'&&P.pin&&(on||jauh||dekat))say(m);
  /* padam, bara, dan pengawasan */
  if(H===0&&P.fase==='padam'){P.fase='awasi';P.padamT=now;P.jr0=jr;F.asap=1;D.semprot.on=false;chime(true);say('Api padam. Mundur, tetap menghadap api',true);K.draw()}
  if(P.fase==='awasi'){if(!P.bara&&SC.sk.bara&&B.isi>.12&&now-P.padamT>2200){P.bara=true;P.fase='padam';const s=F.sel[1];s.h=.45;P.jr0=null;flash('Bara menyala lagi! Semprot kembali.',true);beep(500,.2,.12,'square');K.draw();return}
    cam.getWorldDirection(fwd);const a=tmp.copy(F.c).sub(head).setY(0).normalize().dot(fwd.setY(0).normalize());P.hadapN+=dt;if(a>.6)P.hadap+=dt;P.mundur=jr-P.jr0;const el=now-P.padamT;
    if((el>3000&&P.mundur>.5)||el>12000){P.akhirOk=P.mundur>.5&&P.hadap/P.hadapN>.8;akhiri('padam')}}
  else if(B.isi<=0&&H>0)akhiri('habis');else if(F.k>SC.sk.k*1.85)akhiri('besar')}
function panelKena(side){const i=grips.findIndex(g=>g.userData.on&&g.userData.side===side);if(i<0)return false;const c=K.ctrls[i];tm.identity().extractRotation(c.matrixWorld);rc.ray.origin.setFromMatrixPosition(c.matrixWorld);rc.ray.direction.set(0,0,-1).applyMatrix4(tm);return rc.intersectObjects([K.panel,K.panelHandle],false).length>0}
const tm=new THREE.Matrix4();

/* ---------- Layar pelatih di atas api ---------- */
const hud=K.screen(1000,330,1.5),kartu=K.screen(520,440,.62);for(const s of[hud,kartu]){s.g.visible=false;s.g.children.forEach((m,i)=>{m.renderOrder=44+i;m.material.transparent=true})}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)};
function gambarHud(){const P=SC&&SC.P;if(!P)return;const x=hud.ctx,J=JENIS[B?B.t:SC.jenis],isi=B?B.isi:0;x.fillStyle='#0e1d1d';x.fillRect(0,0,1000,330);
  x.fillStyle='#9fb8b5';x.font=`600 28px ${FN}`;x.textAlign='left';x.fillText('Isi APAR',30,46);x.fillStyle='#24403f';rr(x,30,60,280,36,10);x.fill();x.fillStyle=isi>.35?'#4fd18b':isi>.15?'#ffd23c':'#ff6e5a';if(isi>0){rr(x,30,60,Math.max(12,280*isi),36,10);x.fill()}
  const jr=P.jr||0,X0=350,W=300,mx=6,px=v=>X0+W*clamp(v/mx,0,1);x.fillStyle='#9fb8b5';x.fillText('Jarak '+jr.toFixed(1).replace('.',',')+' m',X0,46);x.fillStyle='#24403f';rr(x,X0,60,W,36,10);x.fill();x.fillStyle='#2ba24c';x.fillRect(px(J.jarak[0]),60,px(J.jarak[1])-px(J.jarak[0]),36);x.fillStyle='#fff';x.fillRect(px(jr)-4,52,8,52);
  const on=[P.pin,P.pin&&(P.kena||P.pangkal>1),P.semprot>.3,P.sapu>=2];['P','A','S','S'].forEach((l,i)=>{const cx=722+i*76;x.fillStyle=on[i]?'#2ba24c':'#24403f';x.beginPath();x.arc(cx,68,32,0,7);x.fill();x.fillStyle='#fff';x.font=`800 38px ${FN}`;x.textAlign='center';x.fillText(l,cx,82)});
  x.fillStyle=P.hasil?(P.hasil==='padam'?'#4fd18b':'#ff6e5a'):P.mc||'#ffd23c';let t=P.hasil?(P.hasil==='padam'?'Api padam':'Tinggalkan ruangan!'):P.msg||'';let fs=84;do{x.font=`800 ${fs}px ${FN}`;fs-=4}while(x.measureText(t).width>940&&fs>40);x.fillText(t,500,240);hud.update()}

/* ---------- Setelah padam dan penilaian ---------- */
M.lapor={enter(){lepas()},view(){return langkahView(APAR.SELESAI,SC.akhir,`Skenario ${SC.sk.no} · setelah padam`,selesai)}};
function nilai(){const r=[...SC.res,...(besar()||SC.P&&SC.P.hasil!=='padam'?[]:[SC.akhir])],benar=r.filter(x=>!x.err).length,urutan=pct(benar,r.length);
  if(besar())return{urutan,benar,n:r.length,nilai:urutan};
  const P=SC.P,s=P.semprot||1e-6,pangkal=P.semprot?pct(P.pangkal,s):0,jarak=P.semprot?pct(P.jarak,s):0,sapu=Math.min(100,P.sapu*50),pin=P.tekanDulu?0:100,teknik=Math.round(pangkal*.35+jarak*.3+sapu*.2+pin*.15),padam=P.hasil==='padam'?100:0,akhir=P.akhirOk?100:0;
  return{urutan,benar,n:r.length,pilih:SC.nilaiPilih,pangkal,jarak,sapu,pin,teknik,padam,akhir,nilai:Math.round(urutan*.25+SC.nilaiPilih*.15+teknik*.35+padam*.2+akhir*.05)}}
function kirim(judul,n,jawaban,mode,simpan){simpan('mengirim…');VRKit.submit({waktu:new Date().toISOString(),nama:K.id.nama,nim:K.id.nim,modul:'k3-apar',judul:'Penggunaan APAR · '+judul,mode,skor:n,total:100,nilai:n,durasi_detik:Math.round((performance.now()-(SC?SC.t0:PR.t0))/1000),jawaban}).then(s=>{simpan(s==='sent'?'Nilai dikirim ke rekap dosen.':s==='queued'?'Belum terkirim (offline); akan dikirim otomatis nanti.':'Rekap dosen belum diatur; nilai tersimpan di perangkat ini.');K.draw()})}
function selesai(){SC.done=true;SC.dur=(performance.now()-SC.t0)/1000;const r=SC.r=nilai();lepas();D.alarm(false);
  kirim(`skenario ${SC.sk.no} ${SC.sk.judul}`,r.nilai,`urutan=${r.benar}/${r.n}`+(besar()?'':` apar=${SC.jenis} pilih=${r.pilih} pangkal=${r.pangkal}% jarak=${r.jarak}% sapuan=${SC.P.sapu} hasil=${SC.P.hasil}`)+` VR=${XR()?1:0}`,'skenario',s=>{SC&&(SC.sent=s)});K.go('hasil')}
let resHal=0;
M.hasil={enter(){resHal=0},view(){const r=SC.r,P=SC.P,mk=(v,g=80)=>v>=g?'✓ ':'✗ ',tips=[];
  if(!besar()){if(SC.salahPilih)tips.push('Kenali golongan kebakaran sebelum mengambil APAR.');if(r.pangkal<80)tips.push('Bidik bahan yang terbakar di pangkal, bukan lidah apinya.');if(r.jarak<80)tips.push(P.dekat>P.jauh?'Jaga jarak. Terlalu dekat berbahaya dan bisa memercikkan bahan.':'Maju sampai masuk jangkauan sebelum menekan tuas, supaya isi tidak terbuang.');if(P.sapu<2)tips.push('Sapukan mulut pancar ke kiri dan kanan di sepanjang pangkal api.');if(P.tekanDulu)tips.push('Tarik pin dulu, baru tekan tuas.');if(P.hasil==='padam'&&!P.akhirOk)tips.push('Setelah padam, mundur sambil tetap menghadap lokasi api.');if(P.hasil!=='padam')tips.push('Bila isi habis atau api membesar, segera evakuasi.')}
  if(r.urutan<100)tips.push('Ulangi urutan RACE: selamatkan, alarm, batasi, padamkan atau evakuasi.');if(besar()&&SC.runduk!==null&&SC.runduk<50)tips.push('Merunduk lebih rendah saat ada asap, bila kondisi badan memungkinkan.');if(!tips.length)tips.push('Semua langkah sudah tepat. Pertahankan!');
  const h=[[`${K.id.nama?K.id.nama+' · '+K.id.nim+' · ':''}waktu ${fmt(SC.dur)}`,SC.sent,mk(r.urutan)+`Keputusan tepat pada percobaan pertama: ${r.benar}/${r.n}`,...(besar()?['✓ Anda tidak melawan api yang sudah besar']:[mk(r.pilih)+`Pemilihan APAR: ${JENIS[SC.jenis].nama}`+(SC.salahPilih?` (salah pilih ${SC.salahPilih} kali)`:''),mk(r.pin)+'Pin ditarik sebelum menekan tuas',mk(r.pangkal)+`Semprotan ke pangkal api: ${r.pangkal}%`,mk(r.jarak)+`Jarak sesuai: ${r.jarak}%`,mk(r.sapu)+`Sapuan: ${P.sapu} kali`,mk(r.padam)+(P.hasil==='padam'?`Api padam, sisa isi APAR ${Math.round(P.isi*100)}%`:P.hasil==='habis'?'Isi APAR habis sebelum api padam':'Api terlanjur membesar'),...(P.hasil==='padam'?[mk(r.akhir)+'Mundur sambil menghadap api']:[])])],['§Saran',...tips.map(t=>'• '+t)]];
  return{tag:`Hasil skenario ${SC.sk.no} · ${resHal+1}/2`,title:`Nilai ${r.nilai}`,flag:r.nilai>=80?'#4fd18b':r.nilai>=60?'#ffd23c':'#ff8a73',body:h[resHal],opts:[K.row({t:'‹ Rincian',fn:resHal?()=>{resHal=0;K.draw()}:null},{t:'Saran ›',fn:resHal?null:()=>{resHal=1;K.draw()}}),{t:'Ulangi skenario',fn:()=>K.go(SC.k)},...(SC.sk.no<4?[{t:'Skenario berikutnya',fn:()=>K.go('s'+(SC.sk.no+1))}]:[]),K.menuBtn]}}};

/* ================= Periksa kelayakan APAR ================= */
const meja=new THREE.Group();meja.position.set(.28,0,.3);meja.visible=false;S.add(meja);D.cy(.24,.24,.04,D.LAM(0xf4f6f5),0,.74,0,meja,32);D.cy(.03,.03,.72,D.LAM(0x37403f),0,.37,0,meja);D.cy(.2,.22,.03,D.LAM(0x37403f),0,.015,0,meja,28);D.blob(0,0,.9,meja);
let PR=null,unit=null;const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],tgl=n=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-n);return BLN[d.getMonth()]+' '+d.getFullYear()};
M.periksa={enter(){bersih();const ok=shuf(UNIT.filter(u=>u.ok)).slice(0,2),no=shuf(UNIT.filter(u=>!u.ok)).slice(0,4);PR={t0:performance.now(),L:shuf([...ok,...no]),i:0,b:0,fb:null,sent:'',end:false};meja.visible=true;kartu.g.visible=true;pergi(0,cam.aspect<.9&&!XR()?2.35:1.6,0,.3);if(!XR())cam.rotation.x=cam.aspect<.9?-.1:-.32;tampilUnit()},exit(){if(unit)meja.remove(unit.g);unit=null;meja.visible=false;kartu.g.visible=false},view(){
  if(PR.end)return{tag:'Hasil pemeriksaan',title:`Nilai ${pct(PR.b,PR.L.length)} (${PR.b}/${PR.L.length} tepat)`,body:[PR.sent,...PR.L.map((u,i)=>(u.jw===u.ok?'✓ ':'✗ ')+`APAR ${i+1}: ${u.ok?'layak':'tidak layak'}`)],opts:[{t:'Ulangi dengan APAR lain',fn:()=>K.go('periksa')},K.menuBtn]};
  const u=PR.L[PR.i],tag=`Periksa APAR ${PR.i+1}/${PR.L.length}`;if(PR.fb!==null)return{tag,title:PR.fb===u.ok?'Tepat':'Belum tepat',flag:PR.fb===u.ok?'#4fd18b':'#ff8a73',body:[`APAR ini ${u.ok?'LAYAK':'TIDAK LAYAK'} pakai.`,u.why,...(u.ok?[]:['>Beri tanda, laporkan ke petugas K3, dan ganti dengan APAR yang layak.'])],opts:[{t:PR.i===PR.L.length-1?'Lihat nilai':'APAR berikutnya',fn:()=>{PR.fb=null;PR.i++;if(PR.i>=PR.L.length){PR.i--;PR.end=true;kirim('periksa kelayakan',pct(PR.b,PR.L.length),PR.L.map((x,i)=>`${i+1}:${x.jw===x.ok?'B':'S'}`).join(' '),'latihan-periksa',s=>{PR.sent=s})}else tampilUnit();K.draw()}}]};
  return{tag,title:'Apakah APAR ini layak pakai?',body:['• Jarum tekanan','• Pin dan segel','• Selang dan mulut pancar','• Tanggal pemeriksaan terakhir','·APAR berputar pelan. Periksa semua sisinya.'],opts:[{t:'Layak',fn:()=>jawab(true)},{t:'Tidak layak',fn:()=>jawab(false)},K.menuBtn]}}};
function jawab(v){const u=PR.L[PR.i]={...PR.L[PR.i],jw:v};PR.fb=v;if(v===u.ok)PR.b++;chime(v===u.ok);K.draw()}
function tampilUnit(){if(unit)meja.remove(unit.g);const u=PR.L[PR.i];unit=D.buat(u.t,u);unit.g.position.y=.76+unit.tinggi;meja.add(unit.g);
  const x=kartu.ctx;x.fillStyle='#fffdf4';x.fillRect(0,0,520,440);x.fillStyle='#c62828';x.fillRect(0,0,520,70);x.fillStyle='#fff';x.textAlign='center';x.font=`800 36px ${FN}`;x.fillText('KARTU PEMERIKSAAN',260,48);x.fillStyle='#1c2b2a';x.textAlign='left';
  if(u.t==='co2'){x.font=`600 28px ${FN}`;x.fillText('CO₂: tanpa',50,170);x.fillText('jarum tekanan',50,206)}else APAR.gambarJarum(x,140,175,82,u.jarum);x.font=`600 27px ${FN}`;x.fillText('Isi',280,140);x.font=`800 36px ${FN}`;x.fillText(JENIS[u.t].pendek,280,182);x.fillStyle='#d9d4c4';x.fillRect(30,280,460,3);x.fillStyle='#1c2b2a';x.font=`600 28px ${FN}`;x.fillText('Diperiksa terakhir',30,330);x.fillText('Hari ini',30,390);x.font=`800 34px ${FN}`;x.textAlign='right';x.fillText(tgl(u.bulan),490,331);x.fillText(tgl(0),490,391);kartu.update()}

let gHal=0;M.guide={enter(){bersih();gHal=0;pergi(0,2.2,0,-2.7)},view(){const p=PANDUAN[gHal];return{tag:`Panduan · ${gHal+1}/${PANDUAN.length}`,title:p.title,body:p.body,opts:[K.row({t:'‹ Sebelumnya',fn:gHal?()=>{gHal--;K.draw()}:null},{t:'Berikutnya ›',fn:gHal<PANDUAN.length-1?()=>{gHal++;K.draw()}:null}),K.row({t:'Suara pelatih: '+(OPT.voice?'aktif':'mati'),fn:()=>{OPT.voice=!OPT.voice;K.draw()}}),K.menuBtn]}}};
const go0=K.go;K.go=m=>{if(m==='home'){go0(m);bersih();pergi(0,2.6,0,-2.7);return}go0(m)};K.menuBtn.fn=()=>K.go('home');

/* ================= Navigasi dan panel ================= */
/* saat mencabut pin atau menyemprot di VR, sinar kontroler tidak boleh menggeser atau menekan panel */
let abaikanPanel=false;for(const o of[K.panel,K.panelHandle]){const f=o.raycast;o.raycast=function(r,h){if(!abaikanPanel)f.call(this,r,h)}}
const yawKep=()=>{cam.getWorldDirection(fwd);return Math.atan2(-fwd.x,-fwd.z)};
/* berpindah ke (x,z) dan menghadap (lx,lz). Di laptop pandangan digeser sedikit supaya sasaran tidak tertutup panel */
function pergi(x,z,lx,lz,lurus){let y=Math.atan2(x-lx,z-lz);
  if(XR()){rig.rotation.y+=y-yawKep();rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.x+=x-head.x;rig.position.z+=z-head.z}
  else{if(!lurus&&cam.aspect>=.9)y-=.3;rig.position.set(x,0,z);rig.rotation.y=y;cam.position.y=1.6;cam.rotation.x=-.12}rig.updateMatrixWorld(true);K.placeUI(true)}
function jepit(){cam.updateMatrixWorld(true);const h=cam.getWorldPosition(head),luar=K.mode==='aksi'&&SC&&SC.aksi==='keluar';let x=clamp(h.x,-3.4,3.4),z=clamp(h.z,-2.7,luar?6.6:4.4);if(z>4.5)x=clamp(x,-.55,.55);const F=D.api.F;if(F&&!F.sk.besar){const dx=x-F.c.x,dz=z-F.c.z,d=Math.hypot(dx,dz);if(d<.75){const k=.75/Math.max(.01,d);x=F.c.x+dx*k;z=F.c.z+dz*k}}rig.position.x+=x-h.x;rig.position.z+=z-h.z}
function geser(maju,samping){cam.getWorldDirection(fwd);fwd.y=0;fwd.normalize();const kn=V(-fwd.z,0,fwd.x);rig.position.addScaledVector(fwd,maju).addScaledVector(kn,samping);jepit()}
K.walk=d=>geser(d,0);
let uiY=null;const padam=()=>K.mode==='padam';
K.placeUI=force=>{const p=K.panel;if(!p||K.panelGrabbing())return;const kecil=padam()&&!XR()&&!(SC.P&&SC.P.hasil);p.scale.setScalar(kecil?(cam.aspect<.9?.62:.62):1);cam.updateMatrixWorld(true);cam.getWorldPosition(head);const yaw=yawKep();
  if(force||uiY===null||Math.abs(((yaw-uiY+Math.PI*3)%(Math.PI*2))-Math.PI)>(padam()?.9:.65))uiY=yaw;let off;const man=XR()&&K.panelOff,pt=cam.aspect<.9;
  if(!XR())off=(kecil?(pt?V(0,-40,-1.6):V(Math.min(.98,1.25*Math.tan(cam.fov*Math.PI/360)*cam.aspect-.3),.34,-1.25)):pt?V(0,.5,-1.6):V(.66,-.02,-1.25)).applyQuaternion(cam.getWorldQuaternion(q0));
  else off=man?K.panelOff.clone().applyAxisAngle(V(0,1,0),rig.rotation.y):(padam()?V(.62,-.12,-.6):V(.42,-.12,-.72)).applyAxisAngle(V(0,1,0),uiY);
  const w=head.clone().add(off);if(XR()&&!man)w.y=Math.max(.6,w.y);if(force||!XR())p.position.copy(w);else p.position.lerp(w,.08);p.lookAt(head)};
let snapCD=0;
function jalanVR(dt){if(K.panelGrabbing())return;for(const s of padsOf()){const g=s.gamepad;if(g.axes.length<4)continue;const x=g.axes[2],y=g.axes[3];
  if(s.handedness==='left'&&Math.hypot(x,y)>.25)geser(-y*1.4*dt,x*1.4*dt);
  if(s.handedness==='right'){snapCD-=dt;if(Math.abs(x)>.7&&snapCD<=0){snapCD=.35;cam.getWorldPosition(head);const b=head.clone();rig.rotation.y-=Math.sign(x)*Math.PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(head);rig.position.add(b.sub(head))}}}}
function papan(dt){if(XR())return;const f=(keys.arrowup||keys.w?1:0)-(keys.arrowdown||keys.s?1:0),b=(keys.arrowleft?1:0)-(keys.arrowright?1:0)+(padam()?0:(keys.a?1:0)-(keys.d?1:0)),s=(keys.e?1:0)-(keys.q?1:0)+(padam()?(keys.d?1:0)-(keys.a?1:0):0),v=1.4*(keys.shift?2:1)*dt;
  if(b)rig.rotation.y+=b*1.6*dt;if(f||s)geser(f*v,s*v);if(keys.pageup)cam.rotation.x=Math.min(1.2,cam.rotation.x+dt);if(keys.pagedown)cam.rotation.x=Math.max(-1.3,cam.rotation.x-dt)}
const tip=document.getElementById('vk-tip');tip.innerHTML='<b>Laptop:</b> panah atau W A S D = jalan · seret mouse = menoleh · klik benda dan tombol panel · P = tarik pin · klik kiri atau Spasi = semprot';
const sentuh=AVATARSentuh.pasang({wadah:stage,aktif:()=>!XR(),jalan:(m,s,l,dt)=>{const v=1.4*(l?2:1)*Math.min(dt,.1);geser(m*v,s*v)}});
sentuh.petunjuk(tip,'Stik kiri untuk berjalan · geser layar untuk menoleh · ketuk tombol di panel');

/* ================= Putaran utama ================= */
let hT=0,almT=0,almN=0;const buf=new THREE.Vector2();
function update(dt,t){const now=performance.now();
  if(XR()){jalanVR(dt);for(const p of padsOf())if(p.gamepad.buttons[0]&&p.gamepad.buttons[0].pressed)picuAkhir=p.handedness}else papan(dt);
  sentuh.perbarui(dt);
  R.getDrawingBufferSize(buf);let tb=buf.y;if(XR()){const l=R.xr.getSession().renderState.baseLayer;if(l&&l.framebufferHeight)tb=l.framebufferHeight}const sk=tb/2;for(const L of D.LAP)L.m.uniforms.scale.value=sk;
  pegangTick(dt);if(padam()&&SC&&SC.P)padamTick(dt,now);D.tick(dt,t);
  if(unit)unit.g.rotation.y=Math.sin(t*.7)*1.5;
  if(SC&&SC.aksi==='keluar'&&K.mode==='aksi'&&!SC.aksiOk){cam.getWorldPosition(head);if(XR()&&head.z<4){SC.rundukN+=dt;if(head.y<1.3)SC.rundukT+=dt}SC.runduk=XR()&&SC.rundukN?pct(SC.rundukT,SC.rundukN):null;if(head.z>4.95)lakukan()}
  K.placeUI(false);
  hT+=dt;if(hT>.08){hT=0;if(hud.g.visible&&D.api.F){const c=D.api.F.c;gambarHud();cam.getWorldPosition(head);hud.g.scale.setScalar(clamp(Math.hypot(head.x-c.x,head.z-c.z)/2.9,.7,1.5));hud.g.position.set(c.x,2.14,c.z+.15);hud.g.rotation.set(0,Math.atan2(head.x-c.x,head.z-c.z),0)}}
  if(kartu.g.visible){kartu.g.position.set(-.3,1.16,.32);kartu.g.rotation.set(-.1,.12,0)}
  const p=padam()&&B&&!XR()&&!(SC.P&&SC.P.hasil);pad.classList.toggle('on',!!p&&SC.P.fase!=='awasi');const bd=p&&B.pinOut;bidikEl.classList.toggle('on',!!bd);if(bd){const n=bidikNDC();bidikEl.style.left=(n.x+1)*50+'%';bidikEl.style.top=(1-n.y)*50+'%';bidikEl.classList.toggle('ok',!!SC.P.kena);bidikEl.classList.toggle('no',!SC.P.kena)}
  if(gSem){const a=AC.currentTime,F=D.api.F;gSem.gain.setTargetAtTime(D.semprot.on?.22:0,a,.04);if(B)fSem.frequency.setTargetAtTime({serbuk:1500,co2:3200,air:900}[B.t],a,.05);cam.getWorldPosition(head);gApi.gain.setTargetAtTime(F?Math.min(1,D.api.panas()*F.k*1.6/Math.max(1,head.distanceTo(F.c)*.6)):0,a,.2)}
  if(D.alarmNyala){almT-=dt;if(almT<=0){almT=.85;almN++;const v=almN<10?.05:.018;beep(960,.35,v,'square');beep(760,.35,v,'square',.4)}}else almN=0}

let LASTV=null;for(const k in M){const f=M[k].view;if(f)M[k].view=function(){return LASTV=f.call(this)}}
bersih();pergi(0,2.6,0,-2.7);K.start();
window.__APAR={K,D,opt:t=>{const L=((LASTV&&LASTV.opts)||[]).flatMap(o=>o.row||[o]),b=L.find(o=>o.t.startsWith(t));if(b&&b.fn)b.fn();return L.map(o=>o.t)},get view(){return LASTV},get SC(){return SC},get B(){return B},pilih,cabutPin,pergi};
}
