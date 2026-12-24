/* AVATAR · kontrol sentuh untuk HP dan tablet: stik kiri untuk berjalan, stik kanan untuk menoleh, tombol Lari dan Pilih.
   Bisa dipakai halaman mana pun yang punya mode jalan, dan tidak bergantung pada vrkit.js.

   const S=AVATARSentuh.pasang({
     wadah,                  elemen tempat kontrol diletakkan (position: relative atau absolute)
     aktif:()=>true,         kontrol tampil hanya bila bernilai benar
     jalan:(maju,samping,lari,dt)=>{},   -1 sampai 1 tiap frame selama stik kiri ditekan
     menoleh:(datar,tegak,dt)=>{},       -1 sampai 1 tiap frame selama stik kanan ditekan. Tanpa ini stik kanan tidak dibuat;
                                         pakai begitu bila seret layar sudah untuk menoleh dan sisi kanan ditempati panel
     bidik:()=>false,        benar bila ada benda yang bisa dipilih di tengah layar (opsional)
     pilih:()=>{}            dipanggil saat tombol Pilih ditekan (opsional)
   });
   Panggil S.perbarui(dt) sekali tiap frame. S.petunjuk(elemen,teks) mengganti petunjuk laptop dengan petunjuk sentuh.

   AVATARSentuh.layarPenuh({wadah,pesan:teks=>{}})  tombol layar penuh di sudut kanan atas, seperti pada pemutar video.
   Kepala halaman (.vk-h) disembunyikan selama layar penuh. Browser yang tidak punya layar penuh (iPhone) tetap mendapat
   tampilan tanpa kepala halaman, dan pesan() menerima petunjuk memasangnya di layar utama (tanpa pesan(), petunjuk itu
   tampil sendiri di bawah layar).

   Halaman yang hanya butuh tombol layar penuh cukup memakai satu baris, tanpa kode tambahan:
     <script src="kontrol-sentuh.js" data-layar-penuh></script>
   Tambahkan data-mendatar bila halaman lebih nyaman dalam posisi mendatar: HP diputar mendatar selama layar penuh.
   Halaman tanpa vrkit.js menyebutkan wadahnya, dan bagian yang disembunyikan selama layar penuh:
     <script src="kontrol-sentuh.js" data-layar-penuh="#stage" data-sembunyi="header"></script> */
(function(){
const GAYA=`
.ks{position:absolute;inset:0;pointer-events:none;z-index:5;--ks:clamp(104px,30vmin,132px);--ks-bawah:78px;--ks-tepi:14px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.ks[hidden]{display:none}
.ks-stik{position:absolute;bottom:var(--ks-bawah);width:var(--ks);height:var(--ks);border-radius:50%;box-sizing:border-box;background:rgba(6,44,44,.38);border:2px solid rgba(255,255,255,.75);pointer-events:auto;touch-action:none}
.ks-stik.kiri{left:var(--ks-tepi)}.ks-stik.kanan{right:var(--ks-tepi)}
.ks-stik i{position:absolute;left:50%;top:50%;width:46%;height:46%;margin:-23% 0 0 -23%;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(0,0,0,.35)}
.ks-stik.pakai{background:rgba(6,44,44,.55)}.ks-stik.pakai i{background:#c6dc1d}
.ks-stik b{position:absolute;left:0;right:0;top:100%;padding-top:2px;text-align:center;color:#fff;font:600 12px/1.2 Inter,system-ui,sans-serif;text-shadow:0 0 4px #000,0 0 2px #000;pointer-events:none}
.ks button{position:absolute;bottom:calc(var(--ks-bawah) + var(--ks) + 12px);width:66px;height:66px;padding:0;border-radius:50%;border:2px solid #fff;background:rgba(0,90,86,.9);color:#fff;font:600 14px Inter,system-ui,sans-serif;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ks .ks-lari{left:calc(var(--ks-tepi) + var(--ks)/2 - 33px)}.ks .ks-pilih{right:calc(var(--ks-tepi) + var(--ks)/2 - 33px)}
.ks button[aria-pressed=true],.ks .ks-pilih.ada{background:#c6dc1d;color:#0a3232;border-color:#0a3232}
.ks button:focus-visible{outline:3px solid #c6dc1d;outline-offset:2px}
.ks-titik{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;box-sizing:border-box;border-radius:50%;border:2px solid #fff;box-shadow:0 0 3px #000}
.ks-titik.ada{width:26px;height:26px;margin:-13px 0 0 -13px;border-color:#c6dc1d;border-width:3px}
/* HP mendatar: tombol berada di sisi dalam stik supaya muat */
@media(orientation:landscape) and (max-height:500px){.ks{--ks-bawah:26px}.ks button{bottom:var(--ks-bawah)}.ks .ks-lari{left:calc(var(--ks-tepi) + var(--ks) + 10px)}.ks .ks-pilih{right:calc(var(--ks-tepi) + var(--ks) + 10px)}}
/* tanpa stik kanan: tombol Lari selalu di samping stik, supaya sisi atas dan kanan bebas untuk panel */
.ks.satu .ks-lari{bottom:var(--ks-bawah);left:calc(var(--ks-tepi) + var(--ks) + 10px)}`;
/* zona mati di tengah, lalu makin peka ke tepi supaya gerakan kecil tetap halus */
const lengkung=v=>{const a=Math.hypot(v.x,v.y);if(a<.14)return{x:0,y:0};const k=Math.pow((Math.min(a,1)-.14)/.86,1.5)/a;return{x:v.x*k,y:v.y*k}};
function buatStik(induk,kelas,label){const e=document.createElement('div');e.className='ks-stik '+kelas;e.setAttribute('role','img');e.setAttribute('aria-label',label);e.innerHTML='<i></i><b></b>';e.lastChild.textContent=label;induk.appendChild(e);
 const kenop=e.firstChild,v={x:0,y:0};let id=null;
 const geser=p=>{const r=e.getBoundingClientRect(),R=r.width/2*.62;let x=(p.clientX-r.left-r.width/2)/R,y=(p.clientY-r.top-r.height/2)/R;const a=Math.hypot(x,y);if(a>1){x/=a;y/=a}v.x=x;v.y=y;kenop.style.transform=`translate(${x*R}px,${y*R}px)`};
 const lepas=()=>{id=null;v.x=v.y=0;kenop.style.transform='';e.classList.remove('pakai')};
 e.addEventListener('pointerdown',p=>{if(id!==null)return;p.preventDefault();id=p.pointerId;try{e.setPointerCapture(id)}catch(_){}e.classList.add('pakai');geser(p)});
 e.addEventListener('pointermove',p=>{if(p.pointerId===id)geser(p)});
 for(const n of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,p=>{if(p.pointerId===id)lepas()});
 return{v,lepas}}
const GAYA_PENUH=`
.ks-penuh{position:absolute;right:8px;top:8px;z-index:7;width:44px;height:44px;padding:0;border:0;border-radius:10px;background:rgba(10,40,40,.78);color:#fff;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent}
.ks-penuh svg{display:block;width:24px;height:24px;margin:auto;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.ks-penuh:focus-visible{outline:3px solid #c6dc1d;outline-offset:2px}
html.layar-penuh .vk-h,html.layar-penuh .vk-id{display:none!important}
.ks-pesan{position:absolute;left:12px;right:12px;bottom:12px;z-index:8;margin:0 auto;max-width:460px;padding:10px 14px;box-sizing:border-box;border-radius:10px;background:rgba(6,44,44,.94);color:#fff;font:15px/1.4 Inter,system-ui,sans-serif;pointer-events:none}`,IKON={buka:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',tutup:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5'};
function layarPenuh(o){const d=document,akar=d.documentElement,gaya=d.createElement('style');gaya.textContent=GAYA_PENUH+(o.sembunyi?`\n:is(${o.sembunyi}):is(html.layar-penuh *){display:none!important}`:'');d.head.appendChild(gaya);
 const b=d.createElement('button');b.type='button';b.className='ks-penuh';o.wadah.appendChild(b);
 const minta=akar.requestFullscreen||akar.webkitRequestFullscreen,elemen=()=>d.fullscreenElement||d.webkitFullscreenElement;
 const terpasang=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
 const pesan=o.pesan||(teks=>{const p=d.createElement('div');p.className='ks-pesan';p.setAttribute('role','status');p.textContent=teks;o.wadah.appendChild(p);setTimeout(()=>p.remove(),10000)});
 const atur=v=>{akar.classList.toggle('layar-penuh',v);b.setAttribute('aria-label',v?'Keluar dari layar penuh':'Layar penuh');b.title=b.getAttribute('aria-label');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(v?IKON.tutup:IKON.buka)+'"/></svg>';dispatchEvent(new Event('resize'))};
 const tanpaApi=()=>{atur(true);if(!terpasang())pesan('Untuk layar penuh di iPhone: ketuk Bagikan, pilih Tambah ke Layar Utama, lalu buka AVATAR dari sana.')};
 b.onclick=()=>{if(akar.classList.contains('layar-penuh')){if(elemen())(d.exitFullscreen||d.webkitExitFullscreen).call(d);else atur(false);return}
  if(!minta){tanpaApi();return}try{const p=minta.call(akar,{navigationUI:'hide'});if(p&&p.then)p.then(()=>{if(o.mendatar&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})},tanpaApi)}catch(_){tanpaApi()}};
 for(const n of['fullscreenchange','webkitfullscreenchange'])d.addEventListener(n,()=>atur(!!elemen()));atur(false);return b}
const skrip=document.currentScript;
window.AVATARSentuh={layarPenuh,pasang(o){
 const gaya=document.createElement('style');gaya.textContent=GAYA;document.head.appendChild(gaya);
 const ui=document.createElement('div');ui.className=o.menoleh?'ks':'ks satu';ui.hidden=true;ui.addEventListener('contextmenu',e=>e.preventDefault());o.wadah.appendChild(ui);
 const kiri=buatStik(ui,'kiri','Jalan'),kanan=o.menoleh?buatStik(ui,'kanan','Menoleh'):null;
 const tombol=(kelas,teks,fn)=>{const b=document.createElement('button');b.type='button';b.className=kelas;b.textContent=teks;b.onclick=fn;ui.appendChild(b);return b};
 let lari=false;const bLari=tombol('ks-lari','Lari',()=>{lari=!lari;bLari.setAttribute('aria-pressed',lari)});bLari.setAttribute('aria-pressed',false);
 let bPilih=null,titik=null,petunjuk=null;if(o.pilih){bPilih=tombol('ks-pilih','Pilih',()=>o.pilih());titik=document.createElement('span');titik.className='ks-titik';ui.appendChild(titik)}
 /* tampil di perangkat yang alat utamanya jari, atau begitu layar benar-benar disentuh */
 let sentuh=matchMedia('(pointer:coarse)').matches,hitung=0;const lepas=()=>{kiri.lepas();if(kanan)kanan.lepas()};
 addEventListener('pointerdown',e=>{if(e.pointerType==='touch')sentuh=true},true);addEventListener('blur',lepas);document.addEventListener('visibilitychange',()=>document.hidden&&lepas());
 return{ui,get sentuh(){return sentuh},lepas,
  petunjuk(el,teks){if(!el||!sentuh)return;petunjuk=el;el.textContent=teks;el.style.bottom='auto';el.style.top='8px';el.style.maxWidth='calc(100% - 76px)'},
  perbarui(dt){const tampil=sentuh&&!!o.aktif();if(ui.hidden===tampil){ui.hidden=!tampil;if(!tampil)lepas()}if(!tampil)return;
   const j=lengkung(kiri.v);if(j.x||j.y){o.jalan(-j.y,j.x,lari,dt);if(petunjuk){petunjuk.style.display='none';petunjuk=null}}if(kanan){const t=lengkung(kanan.v);if(t.x||t.y)o.menoleh(t.x,t.y,dt)}
   if(bPilih&&o.bidik&&++hitung%8===0){const a=!!o.bidik();bPilih.classList.toggle('ada',a);titik.classList.toggle('ada',a)}}}}};
/* pemasangan otomatis: wadah bisa baru dibuat oleh skrip halaman sesudah berkas ini, jadi ditunggu */
if(skrip&&skrip.hasAttribute('data-layar-penuh')){const pilih=skrip.dataset.layarPenuh||'#vk-stage',sembunyi=skrip.dataset.sembunyi;
 const coba=()=>{const wadah=document.querySelector(pilih);if(wadah)layarPenuh({wadah,sembunyi,mendatar:skrip.hasAttribute('data-mendatar')});else requestAnimationFrame(coba)};coba()}
})();
