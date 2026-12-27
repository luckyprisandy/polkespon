/* AVATAR · Dunia bersama — ngobrol dengan suara. Suara dikirim langsung antar perangkat (WebRTC, terenkripsi); server hanya
   mempertemukan mereka dan tidak pernah menerima suaranya. Tidak ada yang direkam.
   Dua orang disambungkan hanya bila berada di lantai yang sama dan sedikitnya satu mikrofonnya menyala.
   const M=AVATARMikrofon.buat({saya:()=>id,kirim(id,d),ice:async()=>[iceServers],konteks:()=>AudioContext,berubah()});
   M.ubah(true) di dalam klik; M.atur([{id,mik,dekat,boleh,keras}]) kira-kira 10 kali per detik; M.dari(id,d) untuk pesan dari orang lain. */
(function(){
const STUN=[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}],LEPAS=8000,SABAR=15000;
/* iPhone tidak mengizinkan halaman mengatur keras suara sebuah pemutar, jadi di sana lewat WebAudio */
const uji=new Audio();uji.volume=.5;const BISA_ATUR=uji.volume===.5;
window.AVATARMikrofon={bisa:!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.RTCPeerConnection),buat(o){
 let nyala=false,suara=null,jalur=null,minta=0,ice=null,ukur=null,nomor=0;const P=new Map(),coba=new Map(),boleh=new Set();
 const server=async()=>{if(!ice)ice=Promise.race([Promise.resolve(o.ice()).catch(()=>[]),new Promise(r=>setTimeout(()=>r([]),4000))]).then(L=>{/* sandi penerus berlaku terbatas, jadi diminta lagi sesudah beberapa jam */setTimeout(()=>{ice=null},L.length?4*36e5:6e4);return[...STUN,...L]});return ice};
 function tutup(id){const p=P.get(id);if(!p)return;P.delete(id);p.pc.onconnectionstatechange=p.pc.ontrack=null;try{p.pc.close()}catch(_){}p.el.srcObject=null;if(p.w){p.w.s.disconnect();p.w.g.disconnect()}}
 function buka(id,pc,n){tutup(id);const el=new Audio();el.autoplay=true;el.volume=0;const p={pc,el,n,mulai:Date.now(),tidakPerlu:0,tr:null,bicara:0,keras:0,w:null};P.set(id,p);
  pc.ontrack=e=>{el.srcObject=new MediaStream([e.track]);el.play().catch(()=>{});const C=!BISA_ATUR&&o.konteks&&o.konteks();if(C){el.muted=true;const s=C.createMediaStreamSource(el.srcObject),g=C.createGain();g.gain.value=0;s.connect(g).connect(C.destination);p.w={s,g}}};
  pc.onconnectionstatechange=()=>{if(P.get(id)!==p)return;const s=pc.connectionState;if(s==='connected')coba.delete(id);else if(s==='failed'){tutup(id);gagal(id)}o.berubah()};return p}
 /* jeda makin panjang bila gagal, supaya jaringan yang memang tertutup tidak dicoba terus-menerus */
 function gagal(id){const c=coba.get(id)||{n:0};c.n++;c.lagi=Date.now()+Math.min(60000,2500*2**c.n);coba.set(id,c)}
 const hanyaOpus=tr=>{try{const L=RTCRtpReceiver.getCapabilities('audio').codecs.filter(c=>/opus/i.test(c.mimeType));if(L.length)tr.setCodecPreferences(L)}catch(_){}};
 /* alamat jaringan dikumpulkan dulu lalu dikirim sekaligus, supaya cukup satu pesan */
 const kumpul=pc=>pc.iceGatheringState==='complete'?Promise.resolve():new Promise(r=>{const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
 const hemat=s=>s.replace(/(a=fmtp:\d+ [^\r\n]*useinbandfec=1)/g,'$1;maxaveragebitrate=28000;usedtx=1');
 async function tawar(id){const n=++nomor,pc=new RTCPeerConnection({iceServers:await server()}),p=buka(id,pc,n);try{p.tr=pc.addTransceiver('audio',{direction:'sendrecv'});hanyaOpus(p.tr);p.tr.sender.replaceTrack(jalur);await pc.setLocalDescription(await pc.createOffer());await kumpul(pc);if(P.get(id)===p)o.kirim(id,{j:'tawar',n,s:pc.localDescription.sdp})}catch(_){if(P.get(id)===p)tutup(id);gagal(id)}}
 async function jawab(id,d){const pc=new RTCPeerConnection({iceServers:await server()}),p=buka(id,pc,d.n);try{await pc.setRemoteDescription({type:'offer',sdp:hemat(d.s)});p.tr=pc.getTransceivers()[0];p.tr.direction='sendrecv';p.tr.sender.replaceTrack(jalur);await pc.setLocalDescription(await pc.createAnswer());await kumpul(pc);if(P.get(id)===p)o.kirim(id,{j:'jawab',n:d.n,s:pc.localDescription.sdp})}catch(_){if(P.get(id)===p)tutup(id)}}
 const sibuk=new Set();/* tawaran yang sedang disiapkan */
 const mulaiTawar=id=>{if(sibuk.has(id))return;sibuk.add(id);tawar(id).finally(()=>sibuk.delete(id))};
 function matikan(){nyala=false;jalur=null;if(suara)for(const t of suara.getTracks()){t.onended=null;t.stop()}suara=null;if(ukur){ukur.s.disconnect();ukur=null}for(const p of P.values())if(p.tr)p.tr.sender.replaceTrack(null).catch(()=>{})}
 return{get nyala(){return nyala},P,
  /* hasil: '' bila berhasil, atau alasan gagalnya */
  async ubah(v,konteks){const g=++minta;if(!v){matikan();o.berubah();return''}
   let s;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){return/NotAllowed|Security/.test(e.name)?'izin':/NotFound|Overconstrained/.test(e.name)?'tidak ada':'dipakai'}
   if(g!==minta){for(const t of s.getTracks())t.stop();return''}
   matikan();suara=s;jalur=s.getAudioTracks()[0];nyala=true;coba.clear();jalur.onended=()=>{matikan();o.berubah()};for(const p of P.values())if(p.tr)p.tr.sender.replaceTrack(jalur).catch(()=>{});
   if(konteks)try{const q=konteks.createMediaStreamSource(s),a=konteks.createAnalyser();a.fftSize=512;q.connect(a);ukur={s:q,a,d:new Float32Array(512)}}catch(_){}o.berubah();return''},
  /* keras suara sendiri, 0 sampai 1 */
  get level(){if(!ukur)return 0;ukur.a.getFloatTimeDomainData(ukur.d);let e=0;for(const v of ukur.d)e+=v*v;return Math.min(1,Math.sqrt(e/512)*8)},
  atur(L){const k=Date.now(),ada=new Set();boleh.clear();for(const q of L){ada.add(q.id);if(q.boleh&&(nyala||q.mik))boleh.add(q.id);const p=P.get(q.id),perlu=q.dekat&&(nyala||q.mik);
    if(p){p.tidakPerlu=perlu?0:p.tidakPerlu||k;if(!perlu&&k-p.tidakPerlu>LEPAS){tutup(q.id);continue}if(perlu&&p.pc.connectionState!=='connected'&&k-p.mulai>(/* tawaran belum dijawab */p.pc.signalingState==='have-local-offer'?SABAR/2:SABAR)){tutup(q.id);gagal(q.id);continue}
     const keras=q.mik&&q.dekat?q.keras:0;p.keras+=(keras-p.keras)*.35;if(p.w)p.w.g.gain.value=p.keras;else{p.el.volume=Math.max(0,Math.min(1,p.keras));p.el.muted=keras<=0}if(keras>0&&p.el.srcObject&&p.el.paused)p.el.play().catch(()=>{});
     const r=q.mik&&p.tr&&p.tr.receiver.getSynchronizationSources?p.tr.receiver.getSynchronizationSources()[0]:null;if(r&&r.audioLevel>.012&&performance.timeOrigin+performance.now()-r.timestamp<600)p.bicara=k}
    else if(perlu&&!sibuk.has(q.id)){const c=coba.get(q.id);if(c&&k<c.lagi)continue;if(o.saya()<q.id)mulaiTawar(q.id);else{/* yang nomornya lebih kecil selalu yang menawarkan, jadi tawaran tidak pernah bersilangan */const m=c||{n:0};m.lagi=k+6000;coba.set(q.id,m);o.kirim(q.id,{j:'minta'})}}}
   for(const id of[...P.keys()])if(!ada.has(id))tutup(id);for(const id of[...coba.keys()])if(!ada.has(id))coba.delete(id)},
  /* hanya melayani orang yang memang berada di dekat, supaya suara tidak bisa diambil dari jauh */
  dari(id,d,lagi=0){if(!d||typeof d!=='object')return;if(!boleh.has(id)){/* posisinya mungkin baru sampai sesaat lagi */if(lagi<10)setTimeout(()=>this.dari(id,d,lagi+1),400);return}if(d.j==='minta'){const p=P.get(id);if(o.saya()<id&&!(p&&(p.pc.connectionState==='connected'||Date.now()-p.mulai<5000)))mulaiTawar(id)}
   else if(d.j==='tawar'&&typeof d.s==='string'&&id<o.saya())jawab(id,d);
   else if(d.j==='jawab'&&typeof d.s==='string'){const p=P.get(id);if(p&&p.n===d.n&&p.pc.signalingState==='have-local-offer')p.pc.setRemoteDescription({type:'answer',sdp:hemat(d.s)}).catch(()=>{tutup(id);gagal(id)})}},
  bicara:id=>{const p=P.get(id);return!!p&&Date.now()-p.bicara<450},
  keadaan(id){const p=P.get(id),c=coba.get(id);return p&&p.pc.connectionState==='connected'?'tersambung':c&&c.n>1?'gagal':p||c?'menyambung':''},
  tutup(){minta++;matikan();for(const id of[...P.keys()])tutup(id);coba.clear();o.berubah()}}}};
})();
