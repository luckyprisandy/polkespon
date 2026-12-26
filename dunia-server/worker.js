/* AVATAR · Dunia bersama — server ruang (Cloudflare Workers + Durable Objects).
   Satu ruang = satu Durable Object. Hanya meneruskan posisi, emote, dan chat; tidak menyimpan apa pun.
   Pesannya sama dengan jalur antar perangkat di dunia/jaringan.js. Jalankan di laptop: npx wrangler dev */
import {DurableObject} from 'cloudflare:workers';
import '../dunia/saring.js';
const S=globalThis.AVATARSaring;

export class Ruang extends DurableObject{
 orang=new Map();jam=null;
 async fetch(){const[a,b]=Object.values(new WebSocketPair());b.accept();this.sambut(b);return new Response(null,{status:101,webSocket:a})}
 kirim(w,m){try{w.send(typeof m==='string'?m:JSON.stringify(m))}catch{}}
 siar(m,kecuali){const s=JSON.stringify(m);for(const[id,q]of this.orang)if(q.n&&id!==kecuali)this.kirim(q.w,s)}
 umumkan(){this.siar({t:'daftar',L:[...this.orang].filter(([,q])=>q.n).map(([id,q])=>({id,n:q.n,a:q.a}))})}
 sambut(w){
  if(this.orang.size>=S.MAKS){this.kirim(w,{t:'penuh'});w.close(1000,'penuh');return}
  const id=crypto.randomUUID().slice(0,8),q={w,t:Date.now(),detik:0,jatah:0,chat:0};this.orang.set(id,q);
  w.addEventListener('message',e=>{if(typeof e.data!=='string'||e.data.length>2000)return;let m;try{m=JSON.parse(e.data)}catch{return}if(m&&typeof m==='object')this.terima(id,q,m)});
  const lepas=()=>this.lepas(id);w.addEventListener('close',lepas);w.addEventListener('error',lepas);
  this.jam??=setInterval(()=>this.detak(),200)}
 lepas(id){const q=this.orang.get(id);if(!q)return;this.orang.delete(id);try{q.w.close()}catch{}this.umumkan();if(!this.orang.size){clearInterval(this.jam);this.jam=null}}
 terima(id,q,m){const kini=Date.now();q.t=kini;if(kini-q.detik>1000){q.detik=kini;q.jatah=0}if(++q.jatah>40)return;
  if(m.t==='masuk'||m.t==='profil'){q.n=S.nama(m.n);q.a=S.tampilan(m.a);if(m.t==='masuk')this.kirim(q.w,{t:'halo',id});this.umumkan()}
  else if(!q.n)return;
  else if(m.t==='p'){const d=S.pose(m.d);if(d){q.pose=d;q.baru=true}}
  else if(m.t==='c'){if(kini-q.chat<900)return;q.chat=kini;const s=S.chat(m.s);if(s)this.siar({t:'c',id,s})}
  else if(m.t==='e'&&S.emot(m.e))this.siar({t:'e',id,e:m.e},id)}
 /* lima kali per detik: kirim posisi yang berubah. Tiap 4 detik semua posisi, sekaligus tanda bahwa server masih hidup */
 n=0;detak(){const kini=Date.now(),semua=++this.n%20===0;for(const[id,q]of[...this.orang])if(kini-q.t>15000)this.lepas(id);
  const L=[];for(const[id,q]of this.orang)if(q.pose&&(q.baru||semua)){L.push([id,q.pose]);q.baru=false}if(L.length||semua)this.siar({t:'P',L})}
}
export default{async fetch(req,env){const u=new URL(req.url),r=u.pathname.match(/^\/ruang\/([a-z0-9]{1,12}-[1-6])$/i);
 /* alamat pendek: membuka alamat server di browser langsung menuju halamannya */
 /* alamat halaman selalu baru, supaya browser tidak memakai halaman lama dari simpanannya */if(!r)return new Response(null,{status:302,headers:{Location:env.HALAMAN+'?v='+Date.now().toString(36),'Cache-Control':'no-store'}});
 if(req.headers.get('Upgrade')!=='websocket')return new Response('Perlu WebSocket',{status:426});
 /* ASAL: alamat situs yang boleh tersambung, dipisah koma */
 if(!env.ASAL.split(',').includes(req.headers.get('Origin')))return new Response('Asal tidak diizinkan',{status:403});
 return env.RUANG.get(env.RUANG.idFromName(r[1].toLowerCase())).fetch(req)}};
