/* AVATAR · Dunia bersama — server ruang (Cloudflare Workers + Durable Objects).
   Satu ruang = satu Durable Object. Hanya meneruskan posisi, emote, dan chat, serta mempertemukan dua perangkat
   yang ingin ngobrol dengan suara (suaranya sendiri tidak lewat sini). Tidak menyimpan apa pun.
   Pesannya sama dengan jalur antar perangkat di dunia/jaringan.js. Jalankan di laptop: npx wrangler dev */
import {DurableObject} from 'cloudflare:workers';
import '../dunia/saring.js';
const S=globalThis.AVATARSaring;

/* Kerja server dibuat sesedikit mungkin:
   - hanya bekerja saat ada yang berubah. Bila semua diam, ruang ditidurkan Cloudflare dan sambungannya tetap hidup; 'ping' dijawab
     tanpa membangunkannya. Karena itu data tiap orang dititipkan pada sambungannya (serializeAttachment)
   - posisi hanya dikirim ke orang di lantai yang sama. Untuk lantai lain cukup tiap 2 detik, untuk daftar orang dan tombol Hampiri */
const SELA=200,JAUH=2000,MATI=25000,PERIKSA=30000;
/* kunci tempat: gedung dan lantai. Aula (gedung 7) satu ruang terbuka. null = memakai kamera luar, melihat semua */
const tempat=d=>!d||d[4]<0?null:d[4]===7?700:d[4]*100+d[5];

export class Ruang extends DurableObject{
 orang=new Map();jam=null;jamJauh=null;terakhir=0;jauhTerakhir=0;
 constructor(ctx,env){super(ctx,env);ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
  for(const w of ctx.getWebSockets()){const q=w.deserializeAttachment();if(q)this.orang.set(w,q)}}
 async fetch(){const[a,b]=Object.values(new WebSocketPair());this.ctx.acceptWebSocket(b);this.sapu();
  if(this.orang.size>=S.MAKS){this.kirim(b,{t:'penuh'});b.close(1000,'penuh')}
  else{const q={id:crypto.randomUUID().slice(0,8),t:Date.now(),chat:0};this.orang.set(b,q);this.titip(b,q);if(!await this.ctx.storage.getAlarm())await this.ctx.storage.setAlarm(Date.now()+PERIKSA)}
  return new Response(null,{status:101,webSocket:a})}
 kirim(w,m){try{w.send(typeof m==='string'?m:JSON.stringify(m))}catch{}}
 siar(m,kecuali){const s=JSON.stringify(m);for(const[w,q]of this.orang)if(q.n&&w!==kecuali)this.kirim(w,s)}
 titip(w,q){try{w.serializeAttachment({id:q.id,t:q.t,chat:q.chat,n:q.n,a:q.a,m:q.m,pose:q.pose})}catch{}}
 umumkan(){this.siar({t:'daftar',L:[...this.orang.values()].filter(q=>q.n).map(q=>({id:q.id,n:q.n,a:q.a,m:q.m}))})}
 lepas(w){const q=this.orang.get(w);if(!q)return;this.orang.delete(w);try{w.close(1000)}catch{}if(q.n)this.umumkan()}
 /* melepas sambungan yang diam-diam mati, misalnya HP yang kehilangan sinyal */
 sapu(){const k=Date.now();for(const[w,q]of[...this.orang]){const p=this.ctx.getWebSocketAutoResponseTimestamp(w);if(k-Math.max(q.t,p?p.getTime():0)>MATI)this.lepas(w)}}
 async alarm(){this.sapu();if(this.orang.size)await this.ctx.storage.setAlarm(Date.now()+PERIKSA)}
 webSocketClose(w){this.lepas(w)}
 webSocketError(w){this.lepas(w)}
 webSocketMessage(w,data){const q=this.orang.get(w);if(!q||typeof data!=='string'||data.length>9000)return;let m;try{m=JSON.parse(data)}catch{return}if(!m||typeof m!=='object'||data.length>2000&&m.t!=='v')return;
  const kini=q.t=Date.now();if(kini-(q.detik||0)>1000){q.detik=kini;q.jatah=0}if(++q.jatah>40)return;
  if(m.t==='masuk'||m.t==='profil'){q.n=S.nama(m.n);q.a=S.tampilan(m.a);/* mikrofonnya menyala */q.m=m.m===1?1:undefined;if(m.t==='masuk'){q.semua=true;this.kirim(w,{t:'halo',id:q.id})}this.titip(w,q);this.umumkan();this.jadwalkan()}
  else if(!q.n)return;
  else if(m.t==='p'){const d=S.pose(m.d);if(!d)return;const sama=q.pose&&q.pose.length===d.length&&q.pose.every((v,i)=>v===d[i]);
   /* posisi yang tidak berubah hanya tanda hidup dari halaman versi lama */
   if(sama){this.kirim(w,'{"t":"P","L":[]}');return}
   if(!q.pose||tempat(q.pose)!==tempat(d))q.pindah=q.semua=true;q.pose=d;q.baru=q.jauh=true;this.jadwalkan()}
  else if(m.t==='c'){if(kini-q.chat<900)return;q.chat=kini;const s=S.chat(m.s);if(s)this.siar({t:'c',id:q.id,s})}
  else if(m.t==='v'){const d=S.suara(m.d);if(d)for(const[v,r]of this.orang)if(r.id===m.ke&&r.n&&v!==w)this.kirim(v,{t:'v',id:q.id,d})}
  else if(m.t==='ice')this.penerus().then(L=>this.kirim(w,{t:'ice',L}))
  else if(m.t==='e'&&S.emot(m.e))this.siar({t:'e',id:q.id,e:m.e},w)}
 /* sandi sementara untuk penerus suara (Cloudflare TURN), dipakai bila dua perangkat tidak bisa terhubung langsung.
    Kosong selama TURN_KEY_ID dan TURN_KEY_API_TOKEN belum diisi. Berlaku 12 jam, dipakai bersama satu ruang selama 4 jam */
 penerus(){const e=this.env,k=Date.now();if(!e.TURN_KEY_ID||!e.TURN_KEY_API_TOKEN)return Promise.resolve([]);if(this.turn&&k<this.turnSampai)return this.turn;this.turnSampai=k+4*36e5;
  return this.turn=fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${e.TURN_KEY_ID}/credentials/generate-ice-servers`,{method:'POST',headers:{Authorization:'Bearer '+e.TURN_KEY_API_TOKEN,'Content-Type':'application/json'},body:'{"ttl":43200}'})
   .then(async r=>{if(!r.ok)throw new Error('TURN '+r.status);const L=(await r.json()).iceServers.filter(s=>s.username).map(s=>({username:s.username,credential:s.credential,urls:[].concat(s.urls).filter(u=>/:3478\?transport=udp|^turns:.*:443\?/.test(u))}));return L}).catch(x=>{console.log(String(x));this.turnSampai=Date.now()+60000;return[]})}
 jadwalkan(){this.jam??=setTimeout(()=>{this.jam=null;this.sebar()},Math.max(0,SELA-(Date.now()-this.terakhir)))}
 sebar(){const kini=this.terakhir=Date.now(),giliranJauh=kini-this.jauhTerakhir>=JAUH;if(giliranJauh)this.jauhTerakhir=kini;const ada=[...this.orang].filter(([,q])=>q.pose);
  for(const[w,q]of this.orang){if(!q.n)continue;const sini=tempat(q.pose),L=[];
   for(const[v,r]of ada)if(v!==w&&(q.semua||r.pindah||(sini===null||tempat(r.pose)===sini?r.baru:giliranJauh&&r.jauh)))L.push([r.id,r.pose]);
   q.semua=false;if(L.length)this.kirim(w,{t:'P',L})}
  let sisa=false;for(const[w,r]of ada){if(r.baru)this.titip(w,r);r.baru=r.pindah=false;if(giliranJauh)r.jauh=false;else if(r.jauh)sisa=true}
  /* posisi terakhir orang yang baru berhenti tetap harus sampai ke lantai lain */
  if(sisa)this.jamJauh??=setTimeout(()=>{this.jamJauh=null;this.jadwalkan()},JAUH-(kini-this.jauhTerakhir))}
}
export default{async fetch(req,env){const u=new URL(req.url),r=u.pathname.match(/^\/ruang\/([a-z0-9]{1,12}-[1-6])$/i);
 /* alamat pendek: membuka alamat server di browser langsung menuju halamannya */
 /* alamat halaman selalu baru, supaya browser tidak memakai halaman lama dari simpanannya */if(!r)return new Response(null,{status:302,headers:{Location:env.HALAMAN+'?v='+Date.now().toString(36),'Cache-Control':'no-store'}});
 if(req.headers.get('Upgrade')!=='websocket')return new Response('Perlu WebSocket',{status:426});
 /* ASAL: alamat situs yang boleh tersambung, dipisah koma */
 if(!env.ASAL.split(',').includes(req.headers.get('Origin')))return new Response('Asal tidak diizinkan',{status:403});
 return env.RUANG.get(env.RUANG.idFromName(r[1].toLowerCase())).fetch(req)}};
