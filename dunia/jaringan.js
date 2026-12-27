/* AVATAR · Dunia bersama — sambungan antar pengguna, dengan dua jalur yang memakai pesan yang sama:
   1. window.DUNIA_SERVER terisi (wss://…): lewat server di dunia-server/ (Cloudflare Workers).
   2. kosong: langsung antar perangkat (WebRTC lewat PeerJS, sama seperti ruang.js), tanpa server sendiri. Orang pertama
      yang masuk menjadi simpul dan meneruskan data. Bila ia keluar, salah satu yang tersisa menggantikannya.
   Bila server tidak terjangkau, jalur 2 menjadi cadangan sampai server pulih. Berjalan dan menjelajah tidak pernah bergantung pada sambungan.
   const J=AVATARJaringan.buat({profil:()=>({n,a}),pose:()=>[…],status(teks,tersambung),orang(daftar),dariPose(id,d),dariChat(id,s),dariEmot(id,e),dariSuara(id,d)});
   J.mulai() J.chat(s) J.emot(e) J.perbarui() J.suara(id,d) J.ice() J.tutup() J.saya */
(function(){
const SERVER=window.DUNIA_SERVER||'';
/* tiap dunia punya ruangnya sendiri */
const DUNIA=window.DuniaTempat.id,VERSI='1',MAKS=AVATARSaring.MAKS,/* jalur cadangan antar perangkat lebih berat, jadi batasnya lebih kecil */MAKS_P=Math.min(16,MAKS),RUANG=6,UJI=(new URLSearchParams(location.search).get('uji')||'').replace(/[^a-z0-9]/gi,'').slice(0,12);
const alamat=r=>`avatar-pk-dunia-${DUNIA}-v${VERSI}${UJI?'-'+UJI:''}-${r}`;
const OPSI={debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}]}};
const tunggu=(a,b)=>a+Math.random()*(b-a);
function buat(o){
 /* lewatServer salah selama memakai jalur cadangan */
 let lewatServer=!!SERVER,gagalServer=0,intip=0,peer=null,peran=null,saya='',ruang=1,gagal=0,giliran=0,hidup=false,pewaktu=0,pusat=null,terakhirPusat=0,poseLalu='',tPose=0,tPing=0,tSiar=0;
 /* tamu: id -> {c,n,a,pose,t,chat,jatah} ; hanya dipakai simpul */
 const tamu=new Map();
 const kirim=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(_){}},siar=(m,kecuali)=>{for(const[id,q]of tamu)if(q.n&&id!==kecuali)kirim(q.c,m)};
 const daftar=()=>[{id:'simpul',...o.profil()},...[...tamu].filter(([,q])=>q.n).map(([id,q])=>({id,n:q.n,a:q.a,m:q.m}))];
 const umumkan=()=>{const L=daftar();siar({t:'daftar',L});o.orang(L);o.status(`Ruang ${ruang}`+(SERVER?' (cadangan)':''),true)};
 function bersihkan(){giliran++;clearTimeout(pewaktu);if(peer){const p=peer;peer=null;try{p.destroy()}catch(_){}}pusat=null;peran=null;tamu.clear();poseLalu=''}
 const ulang=(ms,f)=>{const g=giliran;clearTimeout(pewaktu);pewaktu=setTimeout(()=>{if(hidup&&g===giliran)f()},ms)};
 const pindah=()=>{ruang=ruang%RUANG+1;gagal=0};
 function gagalLagi(ms){if(++gagal>=3)pindah();bersihkan();ulang(ms,cari)}
 /* jeda makin panjang dan acak, supaya server yang baru pulih tidak diserbu semua orang sekaligus */
 const takTerhubung=()=>{bersihkan();o.orang([]);if(lewatServer&&++gagalServer>=2){keCadangan();return}o.status('Belum tersambung, Anda tetap bisa menjelajah',false);ulang(Math.min(60000,4000*2**Math.min(4,putus++))*tunggu(.6,1.2),cari)};
 let putus=0;
 function keCadangan(){lewatServer=false;gagal=0;ruang=1;putus=0;jadwalIntip();muatPeer(cari)}
 /* selama memakai cadangan, server diintip tiap satu sampai dua menit. Begitu menjawab, semua kembali ke sana */
 function jadwalIntip(){clearTimeout(intip);intip=setTimeout(()=>{if(!hidup||lewatServer)return;const w=new WebSocket(`${SERVER}/ruang/${UJI||DUNIA}-${RUANG}`),batas=setTimeout(()=>w.close(),8000);let ok=false;
  w.onopen=()=>{ok=true;w.close()};w.onclose=()=>{clearTimeout(batas);if(!hidup||lewatServer)return;if(ok){lewatServer=true;gagalServer=gagal=putus=0;ruang=1;cari()}else jadwalIntip()}},UJI?tunggu(6000,8000):tunggu(60000,120000))}
 function muatPeer(f){if(window.Peer){f();return}const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>hidup&&f();s.onerror=()=>{s.remove();o.status('Belum tersambung, Anda tetap bisa menjelajah',false);setTimeout(()=>hidup&&!lewatServer&&!window.Peer&&muatPeer(f),30000)};document.head.appendChild(s)}
 const JARING=/^(network|server-error|socket-error|socket-closed)$/;
 /* 1. coba bergabung sebagai tamu; bila ruang belum ada, 2. jadi simpulnya */
 function cari(){if(lewatServer){cariServer();return}bersihkan();const g=giliran,sah=()=>hidup&&g===giliran;o.status('Menghubungkan…',false);const p=peer=new Peer(OPSI);ulang(12000,()=>gagalLagi(500));
  p.on('open',()=>{if(!sah())return;const c=p.connect(alamat(ruang),{serialization:'json',reliable:true});
   c.on('open',()=>{if(!sah())return;pusat=c;kirim(c,{t:'masuk',...o.profil()})});
   c.on('data',m=>{if(sah())dariPusat(m)});c.on('close',()=>{if(sah())simpulHilang()})});
  p.on('error',e=>{if(!sah())return;if(e.type==='peer-unavailable')jadiSimpul();else if(JARING.test(e.type))takTerhubung();else gagalLagi(1500)})}
 function cariServer(){bersihkan();const g=giliran,sah=()=>hidup&&g===giliran,w=new WebSocket(`${SERVER}/ruang/${UJI||DUNIA}-${ruang}`);o.status('Menghubungkan…',false);ulang(12000,takTerhubung);
  w.binaryType='arraybuffer';peer={destroy(){w.close()}};pusat={get open(){return w.readyState===1},send(m){w.send(typeof m==='string'||m instanceof ArrayBuffer?m:JSON.stringify(m))},get antre(){return w.bufferedAmount}};
  w.onopen=()=>{if(sah())kirim(pusat,{t:'masuk',...o.profil()})};w.onmessage=e=>{if(!sah())return;if(typeof e.data!=='string'){terakhirPusat=Date.now();if(o.dariBingkai)o.dariBingkai(e.data);return}if(e.data==='pong'){terakhirPusat=Date.now();return}let m;try{m=JSON.parse(e.data)}catch(_){return}dariPusat(m)};
  w.onclose=()=>{if(!sah())return;if(peran==='tamu')simpulHilang();else takTerhubung()}}
 function simpulHilang(){const pernah=peran==='tamu';bersihkan();o.orang([]);o.status('Menyambung ulang…',false);if(pernah)gagal=0;else gagal++;if(gagal>=3)pindah();ulang(tunggu(200,1800),cari)}
 function jadiSimpul(){bersihkan();const g=giliran,sah=()=>hidup&&g===giliran,p=peer=new Peer(alamat(ruang),OPSI);ulang(12000,takTerhubung);
  p.on('open',()=>{if(!sah())return;clearTimeout(pewaktu);if(peran!=='simpul'){peran='simpul';saya='simpul';gagal=putus=0}umumkan()});
  p.on('connection',c=>{if(!sah())return;const id=c.peer;
   c.on('open',()=>{if(!sah())return;if(tamu.size>=MAKS_P-1){kirim(c,{t:'penuh'});setTimeout(()=>c.close(),800);return}tamu.set(id,{c,t:Date.now(),chat:0,jatah:0,detik:0})});
   c.on('data',m=>{if(sah())dariTamu(id,m)});c.on('close',()=>{if(sah()&&tamu.get(id)&&tamu.get(id).c===c)lepas(id)})});
  p.on('disconnected',()=>{if(sah()&&peran==='simpul')setTimeout(()=>{if(sah()&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch(_){}},2000)});
  p.on('error',e=>{if(!sah())return;if(e.type==='unavailable-id')gagalLagi(tunggu(700,2500));else if(JARING.test(e.type)&&peran!=='simpul')takTerhubung()})}
 function lepas(id){const q=tamu.get(id);if(!q)return;tamu.delete(id);try{q.c.close()}catch(_){}umumkan()}
 function dariTamu(id,m){const q=tamu.get(id);if(!q||!m||typeof m!=='object')return;const kini=Date.now();q.t=kini;
  if(kini-q.detik>1000){q.detik=kini;q.jatah=0}if(++q.jatah>40)return;
  if(m.t==='masuk'||m.t==='profil'){const n=AVATARSaring.nama(m.n);q.n=n;q.a=AVATARSaring.tampilan(m.a);q.m=m.m===1?1:undefined;if(m.t==='masuk')kirim(q.c,{t:'halo',id,r:ruang});umumkan()}
  else if(!q.n)return;
  else if(m.t==='p'){const d=AVATARSaring.pose(m.d);if(!d)return;q.pose=d;o.dariPose(id,d);siarPose()}
  else if(m.t==='c'){if(kini-q.chat<900)return;q.chat=kini;const s=AVATARSaring.chat(m.s);if(s){siar({t:'c',id,s});o.dariChat(id,s)}}
  else if(m.t==='v'){const d=AVATARSaring.suara(m.d);if(d)antar(id,m.ke,d)}
  else if(m.t==='e'&&AVATARSaring.emot(m.e)){siar({t:'e',id,e:m.e},id);o.dariEmot(id,m.e)}}
 /* pesan perantara suara, dari seseorang ke satu orang saja */
 function antar(dari,ke,d){if(ke==='simpul'){if(o.dariSuara)o.dariSuara(dari,d)}else if(tamu.has(ke))kirim(tamu.get(ke).c,{t:'v',id:dari,d})}
 let tungguIce=null,susul=0;
 function dariPusat(m){if(!m||typeof m!=='object')return;terakhirPusat=Date.now();
  if(m.t==='halo'){clearTimeout(pewaktu);peran='tamu';saya=m.id;gagal=gagalServer=putus=0;poseLalu='';o.status(`Ruang ${ruang}`+(SERVER&&!lewatServer?' (cadangan)':''),true)}
  else if(m.t==='penuh'){pindah();bersihkan();ulang(300,cari)}
  else if(m.t==='daftar'&&Array.isArray(m.L))o.orang(m.L.slice(0,MAKS));
  else if(m.t==='P'&&Array.isArray(m.L)){for(const q of m.L)if(Array.isArray(q)&&q[0]!==saya)o.dariPose(q[0],q[1])}
  else if(m.t==='c')o.dariChat(m.id,m.s);else if(m.t==='e')o.dariEmot(m.id,m.e);
  else if(m.t==='L'){if(o.dariLayar)o.dariLayar(m)}
  else if(m.t==='v'){const d=AVATARSaring.suara(m.d);if(d&&o.dariSuara)o.dariSuara(m.id,d)}else if(m.t==='ice'&&Array.isArray(m.L)&&tungguIce){tungguIce(m.L);tungguIce=null}}
 /* diteruskan saat data datang juga, supaya simpul yang tabnya di belakang tetap lancar */
 function siarPose(){const k=Date.now();if(k-tSiar<90)return;tSiar=k;const L=[['simpul',o.pose()]];for(const[id,q]of tamu)if(q.pose)L.push([id,q.pose]);siar({t:'P',L})}
 const denyut=()=>{if(!hidup||!peran)return;const k=Date.now();
  if(peran==='simpul'){siarPose();for(const[id,q]of[...tamu])if(k-q.t>15000)lepas(id);return}
  if(k-terakhirPusat>(lewatServer?20000:9000)){simpulHilang();return}
  const d=o.pose(),s=JSON.stringify(d);
  /* lewat server: posisi dikirim hanya bila berubah, dan selebihnya cukup 'ping' yang dijawab tanpa membangunkan ruang */
  if(lewatServer){if(s!==poseLalu&&k-tPose>190){poseLalu=s;tPose=k;kirim(pusat,{t:'p',d})}/* ping tetap dikirim selagi bergerak: kiriman posisi tidak dijawab server, jadi tanpa ini orang yang bergerak sendirian mengira sambungannya putus */if(k-tPing>5000){tPing=k;kirim(pusat,'ping')}return}
  if(s!==poseLalu||k-tPose>1000){poseLalu=s;tPose=k;kirim(pusat,{t:'p',d})}};setInterval(denyut,100);
 /* tab di belakang hanya diberi satu detak per menit oleh browser, sehingga server mengiranya sudah pergi. Detak dari worker tidak ikut diperlambat */
 try{const u=URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),2000)'],{type:'text/javascript'})),w=new Worker(u);w.onmessage=()=>{if(document.hidden)denyut()}}catch(_){}
 /* sambungan ke server dicoba sekarang juga, tanpa menunggu jeda dan tanpa menunggu giliran keluar dari jalur cadangan */
 let tSegera=0;function segera(){const k=Date.now();if(!hidup||!SERVER||lewatServer&&peran||k-tSegera<10000)return;tSegera=k;clearTimeout(intip);lewatServer=true;gagalServer=gagal=putus=0;ruang=1;cari()}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)segera()});
 /* internet perangkat baru kembali: langsung coba server lagi, tanpa menunggu jeda */
 addEventListener('online',()=>{if(hidup&&!peran){clearTimeout(intip);lewatServer=!!SERVER;gagalServer=gagal=putus=0;ruang=1;if(lewatServer||window.Peer)cari();else muatPeer(cari)}});
 addEventListener('pagehide',()=>{if(hidup)bersihkan()});addEventListener('pageshow',e=>{if(e.persisted&&hidup)cari()});
 return{get saya(){return saya},get peran(){return peran},get ruang(){return ruang},
  mulai(){hidup=true;if(lewatServer)cari();else muatPeer(cari)},
  get cadangan(){return!!SERVER&&!lewatServer},
  tutup(){hidup=false;clearTimeout(intip);bersihkan();o.orang([])},
  perbarui(){if(peran==='simpul')umumkan();else if(peran)kirim(pusat,{t:'profil',...o.profil()})},
  chat(s){if(peran==='simpul'){siar({t:'c',id:saya,s});o.dariChat(saya,s)}else kirim(pusat,{t:'c',s})},
  suara(ke,d){if(peran==='simpul')antar(saya,ke,d);else kirim(pusat,{t:'v',ke,d})},
  /* layar ruang rapat, hanya lewat server. biner() melewatkan gambar bila internet penyaji belum selesai mengirim yang sebelumnya */
  denyut,segera,get bisaLayar(){return lewatServer&&peran==='tamu'},layar(m){if(lewatServer&&peran)kirim(pusat,{t:'L',...m})},biner(b){if(!lewatServer||!peran)return;clearTimeout(susul);if(pusat.antre>4e5){susul=setTimeout(()=>this.biner(b),300);return}kirim(pusat,b)},
  /* alamat penerus suara, hanya ada lewat server */
  ice(){if(!lewatServer||peran!=='tamu')return Promise.resolve([]);return new Promise(r=>{tungguIce=r;kirim(pusat,{t:'ice'})})},
  emot(e){if(peran==='simpul')siar({t:'e',id:saya,e});else kirim(pusat,{t:'e',e})}}}
window.AVATARJaringan={buat};
})();
