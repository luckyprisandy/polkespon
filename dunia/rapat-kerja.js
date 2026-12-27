/* AVATAR · Dunia bersama — pekerja latar untuk berbagi layar rapat. Berjalan di Web Worker supaya tetap lancar saat penyaji membuka
   PowerPoint atau tab lain (browser memperlambat halaman yang tidak terlihat, tetapi tidak memperlambat worker).
   Masuk: {aliran: ReadableStream<VideoFrame>} atau {gambar: ImageBitmap, tajam}, {henti: true}. Keluar: {detak: 1}, {biner, w, h}.
   Layar yang diam tidak dikirim ulang. Selagi bergerak dikirim gambar sedang; begitu diam, dikirim satu gambar tajam. */
const SELA=420,DIAM=450,MAKS=900000,k=new OffscreenCanvas(16,9),g=k.getContext('2d',{alpha:false}),c=new OffscreenCanvas(320,180),h=c.getContext('2d',{willReadFrequently:true});
let lalu=null,berubah=0,terkirim=0,perluTajam=false,sibuk=false,sesi=0,pembaca=null,jenis='image/webp';
setInterval(()=>{postMessage({detak:1});if(perluTajam&&!sibuk&&performance.now()-berubah>DIAM)kirim(true)},250);
/* ada titik yang berubah nyata dibanding gambar terakhir */
function beda(){h.drawImage(k,0,0,320,180);const d=h.getImageData(0,0,320,180).data;let n=!lalu;if(lalu)for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-lalu[i])+Math.abs(d[i+1]-lalu[i+1])+Math.abs(d[i+2]-lalu[i+2])>14){n=true;break}lalu=d;return n}
function pasang(s,w0,h0){const u=Math.min(1,1920/w0,1200/h0),w=Math.max(2,Math.round(w0*u)),t=Math.max(2,Math.round(h0*u));if(k.width!==w||k.height!==t){k.width=w;k.height=t;lalu=null}g.imageSmoothingQuality='high';g.drawImage(s,0,0,w,t)}
async function jadi(s,m){let b=await s.convertToBlob({type:jenis,quality:m});if(b.type!==jenis){/* Safari belum bisa membuat WebP */jenis='image/jpeg';b=await s.convertToBlob({type:jenis,quality:m})}return b}
async function kirim(tajam){sibuk=true;const n=sesi;try{let s=k;if(!tajam&&k.width>1280){const q=1280/k.width;s=new OffscreenCanvas(1280,Math.round(k.height*q));s.getContext('2d',{alpha:false}).drawImage(k,0,0,s.width,s.height)}
  if(tajam)perluTajam=false;const w=k.width,t=k.height;let b=await jadi(s,tajam?.92:.6);for(const m of[.8,.6,.4])if(b.size>MAKS*(tajam?.6:.3))b=await jadi(s,m);if(n===sesi&&b.size<=MAKS){const biner=await b.arrayBuffer();if(n===sesi)postMessage({biner,w,h:t},[biner])}}catch(e){postMessage({galat:String(e)})}terkirim=performance.now();sibuk=false}
function baru(s,w,t,tajam){if(sibuk)return false;pasang(s,w,t);if(!beda()&&!tajam)return true;berubah=performance.now();perluTajam=true;kirim(!!tajam);return true}
async function baca(aliran,n){const r=pembaca=aliran.getReader();try{while(n===sesi){const{value:f,done}=await r.read();if(done)break;
  /* gambar terakhir selalu diolah, juga bila datang terlalu cepat: ditunggu sampai jedanya habis */
  for(;;){const sisa=SELA-(performance.now()-terkirim);if(n!==sesi||!sibuk&&sisa<=0)break;await new Promise(o=>setTimeout(o,Math.max(20,sisa)))}
  if(n===sesi)baru(f,f.displayWidth,f.displayHeight);f.close()}}catch(e){postMessage({galat:String(e)})}try{r.cancel()}catch(_){}}
let antre=null;async function tunggal(b,tajam){if(antre)antre.close();antre=b;while(sibuk)await new Promise(o=>setTimeout(o,25));if(antre!==b)return;antre=null;baru(b,b.width,b.height,tajam);b.close()}
onmessage=e=>{const m=e.data;if(m.henti){sesi++;perluTajam=false;lalu=null;if(pembaca){try{pembaca.cancel()}catch(_){}pembaca=null}}else if(m.aliran){sesi++;lalu=null;terkirim=0;baca(m.aliran,sesi)}else if(m.gambar)tunggal(m.gambar,m.tajam)};
