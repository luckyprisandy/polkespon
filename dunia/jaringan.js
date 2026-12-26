/* AVATAR · Dunia bersama — sambungan antar pengguna, dengan dua jalur yang memakai pesan yang sama:
   1. window.DUNIA_SERVER terisi (wss://…): lewat server di dunia-server/ (Cloudflare Workers).
   2. kosong: langsung antar perangkat (WebRTC lewat PeerJS, sama seperti ruang.js), tanpa server sendiri. Orang pertama
      yang masuk menjadi simpul dan meneruskan data. Bila ia keluar, salah satu yang tersisa menggantikannya.
   const J=AVATARJaringan.buat({profil:()=>({n,a}),pose:()=>[…],status(teks,tersambung),orang(daftar),dariPose(id,d),dariChat(id,s),dariEmot(id,e)});
   J.mulai() J.chat(s) J.emot(e) J.perbarui() J.tutup() J.saya */
(function(){
const SERVER=window.DUNIA_SERVER||'';
/* tiap dunia punya ruangnya sendiri */
const DUNIA=window.DuniaTempat.id,VERSI='1',MAKS=AVATARSaring.MAKS,RUANG=6,UJI=(new URLSearchParams(location.search).get('uji')||'').replace(/[^a-z0-9]/gi,'').slice(0,12);
const alamat=r=>`avatar-pk-dunia-${DUNIA}-v${VERSI}${UJI?'-'+UJI:''}-${r}`;
const OPSI={debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}]}};
const tunggu=(a,b)=>a+Math.random()*(b-a);
function buat(o){
 let peer=null,peran=null,saya='',ruang=1,gagal=0,giliran=0,hidup=false,pewaktu=0,pusat=null,terakhirPusat=0,poseLalu='',tPose=0,tSiar=0;
 /* tamu: id -> {c,n,a,pose,t,chat,jatah} ; hanya dipakai simpul */
 const tamu=new Map();
 const kirim=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(_){}},siar=(m,kecuali)=>{for(const[id,q]of tamu)if(q.n&&id!==kecuali)kirim(q.c,m)};
 const daftar=()=>[{id:'simpul',...o.profil()},...[...tamu].filter(([,q])=>q.n).map(([id,q])=>({id,n:q.n,a:q.a}))];
 const umumkan=()=>{const L=daftar();siar({t:'daftar',L});o.orang(L);o.status(`Ruang ${ruang}`,true)};
 function bersihkan(){giliran++;clearTimeout(pewaktu);if(peer){const p=peer;peer=null;try{p.destroy()}catch(_){}}pusat=null;peran=null;tamu.clear();poseLalu=''}
 const ulang=(ms,f)=>{const g=giliran;clearTimeout(pewaktu);pewaktu=setTimeout(()=>{if(hidup&&g===giliran)f()},ms)};
 const pindah=()=>{ruang=ruang%RUANG+1;gagal=0};
 function gagalLagi(ms){if(++gagal>=3)pindah();bersihkan();ulang(ms,cari)}
 const takTerhubung=()=>{bersihkan();o.orang([]);o.status('Tidak ada sambungan, mencoba lagi…',false);ulang(5000,cari)};
 const JARING=/^(network|server-error|socket-error|socket-closed)$/;
 /* 1. coba bergabung sebagai tamu; bila ruang belum ada, 2. jadi simpulnya */
 function cari(){if(SERVER){cariServer();return}bersihkan();const g=giliran,sah=()=>hidup&&g===giliran;o.status('Menghubungkan…',false);const p=peer=new Peer(OPSI);ulang(12000,()=>gagalLagi(500));
  p.on('open',()=>{if(!sah())return;const c=p.connect(alamat(ruang),{serialization:'json',reliable:true});
   c.on('open',()=>{if(!sah())return;pusat=c;kirim(c,{t:'masuk',...o.profil()})});
   c.on('data',m=>{if(sah())dariPusat(m)});c.on('close',()=>{if(sah())simpulHilang()})});
  p.on('error',e=>{if(!sah())return;if(e.type==='peer-unavailable')jadiSimpul();else if(JARING.test(e.type))takTerhubung();else gagalLagi(1500)})}
 function cariServer(){bersihkan();const g=giliran,sah=()=>hidup&&g===giliran,w=new WebSocket(`${SERVER}/ruang/${UJI||DUNIA}-${ruang}`);o.status('Menghubungkan…',false);ulang(12000,takTerhubung);
  peer={destroy(){w.close()}};pusat={get open(){return w.readyState===1},send(m){w.send(JSON.stringify(m))}};
  w.onopen=()=>{if(sah())kirim(pusat,{t:'masuk',...o.profil()})};w.onmessage=e=>{if(!sah())return;let m;try{m=JSON.parse(e.data)}catch(_){return}dariPusat(m)};
  w.onclose=()=>{if(!sah())return;if(peran==='tamu')simpulHilang();else takTerhubung()}}
 function simpulHilang(){const pernah=peran==='tamu';bersihkan();o.orang([]);o.status('Menyambung ulang…',false);if(pernah)gagal=0;else gagal++;if(gagal>=3)pindah();ulang(tunggu(200,1800),cari)}
 function jadiSimpul(){bersihkan();const g=giliran,sah=()=>hidup&&g===giliran,p=peer=new Peer(alamat(ruang),OPSI);ulang(12000,takTerhubung);
  p.on('open',()=>{if(!sah())return;clearTimeout(pewaktu);if(peran!=='simpul'){peran='simpul';saya='simpul';gagal=0}umumkan()});
  p.on('connection',c=>{if(!sah())return;const id=c.peer;
   c.on('open',()=>{if(!sah())return;if(tamu.size>=MAKS-1){kirim(c,{t:'penuh'});setTimeout(()=>c.close(),800);return}tamu.set(id,{c,t:Date.now(),chat:0,jatah:0,detik:0})});
   c.on('data',m=>{if(sah())dariTamu(id,m)});c.on('close',()=>{if(sah()&&tamu.get(id)&&tamu.get(id).c===c)lepas(id)})});
  p.on('disconnected',()=>{if(sah()&&peran==='simpul')setTimeout(()=>{if(sah()&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch(_){}},2000)});
  p.on('error',e=>{if(!sah())return;if(e.type==='unavailable-id')gagalLagi(tunggu(700,2500));else if(JARING.test(e.type)&&peran!=='simpul')takTerhubung()})}
 function lepas(id){const q=tamu.get(id);if(!q)return;tamu.delete(id);try{q.c.close()}catch(_){}umumkan()}
 function dariTamu(id,m){const q=tamu.get(id);if(!q||!m||typeof m!=='object')return;const kini=Date.now();q.t=kini;
  if(kini-q.detik>1000){q.detik=kini;q.jatah=0}if(++q.jatah>40)return;
  if(m.t==='masuk'||m.t==='profil'){const n=AVATARSaring.nama(m.n);q.n=n;q.a=AVATARSaring.tampilan(m.a);if(m.t==='masuk')kirim(q.c,{t:'halo',id,r:ruang});umumkan()}
  else if(!q.n)return;
  else if(m.t==='p'){const d=AVATARSaring.pose(m.d);if(!d)return;q.pose=d;o.dariPose(id,d);siarPose()}
  else if(m.t==='c'){if(kini-q.chat<900)return;q.chat=kini;const s=AVATARSaring.chat(m.s);if(s){siar({t:'c',id,s});o.dariChat(id,s)}}
  else if(m.t==='e'&&AVATARSaring.emot(m.e)){siar({t:'e',id,e:m.e},id);o.dariEmot(id,m.e)}}
 function dariPusat(m){if(!m||typeof m!=='object')return;terakhirPusat=Date.now();
  if(m.t==='halo'){clearTimeout(pewaktu);peran='tamu';saya=m.id;gagal=0;poseLalu='';o.status(`Ruang ${ruang}`,true)}
  else if(m.t==='penuh'){pindah();bersihkan();ulang(300,cari)}
  else if(m.t==='daftar'&&Array.isArray(m.L))o.orang(m.L.slice(0,MAKS));
  else if(m.t==='P'&&Array.isArray(m.L)){for(const q of m.L)if(Array.isArray(q)&&q[0]!==saya)o.dariPose(q[0],q[1])}
  else if(m.t==='c')o.dariChat(m.id,m.s);else if(m.t==='e')o.dariEmot(m.id,m.e)}
 /* diteruskan saat data datang juga, supaya simpul yang tabnya di belakang tetap lancar */
 function siarPose(){const k=Date.now();if(k-tSiar<90)return;tSiar=k;const L=[['simpul',o.pose()]];for(const[id,q]of tamu)if(q.pose)L.push([id,q.pose]);siar({t:'P',L})}
 setInterval(()=>{if(!hidup||!peran)return;const k=Date.now();
  if(peran==='simpul'){siarPose();for(const[id,q]of[...tamu])if(k-q.t>15000)lepas(id);return}
  if(k-terakhirPusat>(SERVER?20000:9000)){simpulHilang();return}
  const d=o.pose(),s=JSON.stringify(d);if(s!==poseLalu&&(!SERVER||k-tPose>190)||k-tPose>(SERVER?4000:1000)){poseLalu=s;tPose=k;kirim(pusat,{t:'p',d})}},100);
 addEventListener('pagehide',()=>{if(hidup)bersihkan()});addEventListener('pageshow',e=>{if(e.persisted&&hidup)cari()});
 return{get saya(){return saya},get peran(){return peran},get ruang(){return ruang},
  mulai(){hidup=true;if(SERVER||window.Peer){cari();return}const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>hidup&&cari();s.onerror=()=>o.status('Pustaka sambungan gagal dimuat.',false);document.head.appendChild(s)},
  tutup(){hidup=false;bersihkan();o.orang([])},
  perbarui(){if(peran==='simpul')umumkan();else if(peran)kirim(pusat,{t:'profil',...o.profil()})},
  chat(s){if(peran==='simpul'){siar({t:'c',id:saya,s});o.dariChat(saya,s)}else kirim(pusat,{t:'c',s})},
  emot(e){if(peran==='simpul')siar({t:'e',id:saya,e});else kirim(pusat,{t:'e',e})}}}
window.AVATARJaringan={buat};
})();
