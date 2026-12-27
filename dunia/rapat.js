/* AVATAR · Dunia bersama — layar ruang rapat: berbagi layar laptop, membuka PowerPoint, PDF, dan gambar, serta tombol Perbesar.
   Yang dikirim adalah gambar layar, bukan video: tulisannya tetap tajam, dan selagi slide diam tidak ada yang dikirim. Gambarnya lewat
   server dan hanya diteruskan ke orang yang berada di ruang rapat; server menyimpan gambar terakhir di memori saja, tidak pernah ke disk.
   Berkas dibuka di perangkat penyaji sendiri dan tidak diunggah.
   const L=AVATARLayar.buat({J,tahap,catat(teks),nama:id=>'',latar()}); L.pesan(m) L.bingkai(buf) L.tiap() */
(function(){
const D=window.DuniaRapat;if(!D)return;
const V='?v='+((document.currentScript.src.match(/v=(\d+)/)||[])[1]||''),HP=matchMedia('(pointer:coarse)').matches,BISA_LAYAR=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia)&&!(HP&&/Android|iPhone|iPad/i.test(navigator.userAgent)),DASAR=new URL('dunia/',location.href).href;
window.AVATARLayar={buat(o){const{J,tahap,catat}=o;
 const bar=document.createElement('div');bar.id='du-rapat';bar.hidden=true;bar.innerHTML='<span id="ra-ket" role="status"></span><button type="button" id="ra-layar">Bagikan layar</button><button type="button" id="ra-berkas">Buka berkas</button><button type="button" id="ra-mundur" aria-label="Halaman sebelumnya">‹</button><span id="ra-hal"></span><button type="button" id="ra-maju" aria-label="Halaman berikutnya">›</button><button type="button" id="ra-henti">Berhenti</button><button type="button" id="ra-besar">Perbesar</button><input type="file" id="ra-pilih" hidden accept=".pdf,application/pdf,image/*,.pptx,.ppsx">';tahap.appendChild(bar);
 const besar=document.createElement('div');besar.id='ra-penuh';besar.hidden=true;besar.innerHTML='<img alt="Layar rapat" draggable="false"><div id="ra-kendali"><button type="button" data-k="tutup">Tutup</button><button type="button" data-k="mundur" aria-label="Halaman sebelumnya">‹</button><span></span><button type="button" data-k="maju" aria-label="Halaman berikutnya">›</button><button type="button" data-k="henti">Berhenti</button></div>';tahap.appendChild(besar);
 const e=s=>bar.querySelector('#ra-'+s),img=besar.querySelector('img'),kb=k=>besar.querySelector(`[data-k=${k}]`),hal2=besar.querySelector('span');
 let penyaji=null,aku=null,diterima=false,tAjukan=0,kerja=null,adaGambar=false,url='',dalam=0,terakhir=null;
 /* ---------- tampilan ---------- */
 function tombol(){const p=!!aku,pdf=p&&aku.n>1,lain=!p&&penyaji;e('layar').hidden=!BISA_LAYAR||p||lain;e('berkas').hidden=p||lain;for(const k of['mundur','hal','maju'])e(k).hidden=!pdf;if(pdf){e('hal').textContent=aku.i+' / '+aku.n;e('mundur').disabled=aku.i<=1;e('maju').disabled=aku.i>=aku.n}kb('mundur').hidden=kb('maju').hidden=hal2.hidden=!pdf;hal2.textContent=e('hal').textContent;kb('mundur').disabled=e('mundur').disabled;kb('maju').disabled=e('maju').disabled;e('henti').hidden=kb('henti').hidden=!p;e('besar').hidden=!adaGambar;
  e('ket').textContent=p?(aku.tunggu||(diterima?'Anda sedang presentasi':'Menyambungkan…')):lain?(o.nama(penyaji)||'Seseorang')+' sedang presentasi':'';e('ket').hidden=!e('ket').textContent}
 let urut=0;async function tampilkan(b){const u=++urut;let g;try{g=await createImageBitmap(b)}catch(_){return}/* sudah ada gambar yang lebih baru */if(u!==urut){g.close();return}if(g.width>4096||g.height>4096){g.close();return}const k=D.kain,c=k.getContext('2d'),s=Math.min(k.width/g.width,k.height/g.height),w=g.width*s,h=g.height*s;c.fillStyle='#000';c.fillRect(0,0,k.width,k.height);c.imageSmoothingQuality='high';c.drawImage(g,(k.width-w)/2,(k.height-h)/2,w,h);g.close();D.segar();
  const lama=url;url=URL.createObjectURL(b);img.src=url;if(lama)setTimeout(()=>URL.revokeObjectURL(lama),1500);if(!adaGambar){adaGambar=true;tombol()}}
 function kosongkan(){urut++;adaGambar=false;D.kosong();D.segar();tutup();if(url){URL.revokeObjectURL(url);url=''}img.removeAttribute('src');tombol()}
 /* ---------- memperbesar: cubit atau roda untuk mendekat, geser untuk berpindah ---------- */
 let z=1,px=0,py=0;const J2=new Map();let cubit=null;const atur=()=>{const m=(z-1)/2,w=img.clientWidth,h=img.clientHeight;px=Math.max(-m*w,Math.min(m*w,px));py=Math.max(-m*h,Math.min(m*h,py));img.style.transform=`translate(${px}px,${py}px) scale(${z})`};
 function buka(){if(!adaGambar)return;z=1;px=py=0;atur();besar.hidden=false;document.documentElement.classList.add('ra-besar')}function tutup(){besar.hidden=true;J2.clear();cubit=null;document.documentElement.classList.remove('ra-besar')}
 const dekati=(q,x,y)=>{const b=besar.getBoundingClientRect(),h=img.clientHeight,n=Math.max(1,Math.min(6,z*q)),r=n/z,cx=x-b.left-b.width/2,cy=y-b.top-h/2;px=cx-(cx-px)*r;py=cy-(cy-py)*r;z=n;atur()};
 besar.addEventListener('wheel',v=>{v.preventDefault();dekati(Math.exp(-v.deltaY*.0015),v.clientX,v.clientY)},{passive:false});
 img.addEventListener('dblclick',v=>dekati(z>1.2?.01:2.5,v.clientX,v.clientY));
 besar.addEventListener('pointerdown',v=>{v.stopPropagation();if(v.target!==img&&v.target!==besar)return;besar.setPointerCapture(v.pointerId);J2.set(v.pointerId,[v.clientX,v.clientY]);cubit=null});
 besar.addEventListener('pointermove',v=>{v.stopPropagation();const a=J2.get(v.pointerId);if(!a)return;const dx=v.clientX-a[0],dy=v.clientY-a[1];J2.set(v.pointerId,[v.clientX,v.clientY]);if(J2.size===1){px+=dx;py+=dy;atur()}else{const[p,q]=[...J2.values()],j=Math.hypot(p[0]-q[0],p[1]-q[1]);if(cubit)dekati(j/cubit,(p[0]+q[0])/2,(p[1]+q[1])/2);cubit=j}});
 for(const t of['pointerup','pointercancel'])besar.addEventListener(t,v=>{v.stopPropagation();J2.delete(v.pointerId);cubit=null});
 kb('tutup').onclick=tutup;kb('mundur').onclick=()=>halaman(-1);kb('maju').onclick=()=>halaman(1);kb('henti').onclick=()=>henti('Presentasi selesai.');e('besar').onclick=()=>besar.hidden?buka():tutup();
 /* PageUp/PageDown (juga dikirim oleh remote presentasi) selalu mengganti slide; panah kiri/kanan hanya selagi diperbesar, supaya tetap bisa dipakai berjalan */
 addEventListener('keydown',v=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(v.target.tagName||''))return;if(v.key==='Escape'&&!besar.hidden){tutup();return}const d=/^Page(Up|Down)$/.test(v.key)?(v.key==='PageDown'?1:-1):!besar.hidden&&/^Arrow(Left|Right)$/.test(v.key)?(v.key==='ArrowRight'?1:-1):0;if(!d)return;const bisa=aku&&aku.n>1;if(bisa||!besar.hidden){v.preventDefault();v.stopImmediatePropagation()}if(bisa)halaman(d)},true);
 /* ---------- menyaji ---------- */
 function pekerja(){if(kerja)return kerja;kerja=new Worker(DASAR+'rapat-kerja.js'+V);kerja.onmessage=v=>{const m=v.data;if(m.detak){detak();return}if(m.galat){console.warn('Layar rapat:',m.galat);return}if(!aku||!m.biner)return;const b=new Blob([m.biner]);terakhir=m.biner;if(!document.hidden)tampilkan(b);else aku.lama=true;if(diterima)J.biner(m.biner)};return kerja}
 /* dipanggil empat kali per detik, juga saat halaman ini tidak terlihat */
 function detak(){if(!aku)return;if(document.hidden){J.denyut();o.latar()}else if(aku.lama&&terakhir){aku.lama=false;tampilkan(new Blob([terakhir]))}if(!diterima&&Date.now()-tAjukan>1200)ajukan();if(aku.video&&aku.video.videoWidth&&Date.now()-aku.tv>400){aku.tv=Date.now();createImageBitmap(aku.video).then(g=>{if(aku)kerja.postMessage({gambar:g},[g]);else g.close()}).catch(()=>{})}}
 function ajukan(){tAjukan=Date.now();if(J.bisaLayar)J.layar({on:1});else{J.segera();if(!aku.kabar&&Date.now()-aku.sejak>5000){aku.kabar=true;catat('Sambungan ke server terputus, jadi peserta lain belum melihat layar Anda. Sedang disambungkan lagi, Anda tidak perlu mengulang.')}}}
 function mulai(q){if(aku)henti();aku=Object.assign({i:1,n:1,sejak:Date.now()},q);diterima=false;terakhir=null;pekerja();ajukan();tombol()}
 function henti(t){if(!aku)return;const q=aku;aku=null;if(diterima)J.layar({off:1});diterima=false;terakhir=null;if(q.aliran)for(const j of q.aliran.getTracks()){j.onended=null;j.stop()}if(q.dok)q.dok.tutup();kerja.terminate();kerja=null;penyaji=null;kosongkan();if(t)catat(t)}
 async function bagikanLayar(){let s;try{s=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:8,max:15}},audio:false,selfBrowserSurface:'exclude',surfaceSwitching:'include'})}catch(v){if(v.name!=='NotAllowedError')catat('Layar tidak bisa dibagikan dari browser ini. Coba Chrome atau Edge di laptop.');return}
  if(!D.di()){for(const t of s.getTracks())t.stop();return}const j=s.getVideoTracks()[0];try{j.contentHint='text'}catch(_){}
  if(penyaji&&penyaji!==J.saya){for(const t of s.getTracks())t.stop();catat((o.nama(penyaji)||'Orang lain')+' sudah lebih dulu presentasi.');return}
  mulai({aliran:s});j.onended=()=>henti('Berbagi layar selesai.');
  if(window.MediaStreamTrackProcessor)try{const r=new MediaStreamTrackProcessor({track:j,maxBufferSize:1}).readable;kerja.postMessage({aliran:r},[r]);return}catch(_){}
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;v.play().catch(()=>{});aku.video=v;aku.tv=0}
 /* ---------- membuka berkas ---------- */
 let pustaka=null;const muatPdf=()=>pustaka=pustaka||import(DASAR+'pdf/pdf.min.mjs').then(p=>{p.GlobalWorkerOptions.workerSrc=DASAR+'pdf/pdf.worker.min.mjs';return p}).catch(v=>{pustaka=null;throw v});
 /* berkas berhalaman: {n, gambar(i mulai 1) => kanvas, tutup()} */
 async function dokPdf(buf){const p=await muatPdf(),pdf=await p.getDocument({data:buf,isEvalSupported:false,enableXfa:false,standardFontDataUrl:DASAR+'pdf/standard_fonts/',wasmUrl:DASAR+'pdf/wasm/'}).promise;
  return{n:pdf.numPages,async gambar(i){const h=await pdf.getPage(i),a=h.getViewport({scale:1}),v=h.getViewport({scale:Math.min(2560/a.width,1600/a.height)}),k=document.createElement('canvas');k.width=Math.round(v.width);k.height=Math.round(v.height);await h.render({canvas:k,viewport:v,background:'#fff'}).promise;return k},tutup(){pdf.loadingTask.destroy()}}}
 async function dokPpt(buf){const p=await(await import(DASAR+'rapat-ppt.js'+V)).buka(buf);return{n:p.n,gambar:i=>p.gambar(i-1,2560),tutup:p.tutup}}
 async function gambarHalaman(){const q=aku,i=q.i,k=await q.dok.gambar(i);if(aku!==q||q.i!==i)return;const g=await createImageBitmap(k);if(aku===q&&q.i===i)kerja.postMessage({gambar:g,tajam:true},[g]);else g.close()}
 function halaman(d){if(!aku||!aku.dok)return;const i=Math.max(1,Math.min(aku.n,aku.i+d));if(i===aku.i)return;aku.i=i;tombol();gambarHalaman().catch(()=>catat('Halaman '+i+' tidak bisa ditampilkan.'))}
 async function bukaBerkas(f){if(!f)return;if(penyaji&&penyaji!==J.saya)return catat((o.nama(penyaji)||'Orang lain')+' sudah lebih dulu presentasi.');const n=f.name.toLowerCase();if(f.size>80e6)return catat('Berkasnya terlalu besar. Batasnya 80 MB.');
  const saran=(BISA_LAYAR?'Buka di PowerPoint lalu tekan Bagikan layar, atau simpan':'Simpan')+' dulu sebagai PDF lalu buka di sini.',ppt=/\.(pptx|ppsx)$/.test(n);if(/\.(ppt|pps)$/.test(n))return catat('Berkas PowerPoint lama (.ppt) tidak bisa dibuka langsung. '+saran);
  e('ket').hidden=false;e('ket').textContent='Membuka berkas…';try{
   if(ppt||/\.pdf$/.test(n)||f.type==='application/pdf'){const dok=await(ppt?dokPpt:dokPdf)(await f.arrayBuffer());if(!D.di()||!dok.n){dok.tutup();tombol();return}mulai({dok,n:dok.n});await gambarHalaman();if(ppt)catat('Slide PowerPoint ditampilkan tanpa animasi. Bila ada yang tampil berbeda, '+(BISA_LAYAR?'pakai Bagikan layar.':'simpan dulu sebagai PDF.'))}
   else{const g=await createImageBitmap(f);if(!D.di()){g.close();return}mulai({});kerja.postMessage({gambar:g,tajam:true},[g])}}
  catch(v){console.warn(v);if(aku)henti();catat(v&&v.name==='PasswordException'?'PDF ini memakai kata sandi, jadi tidak bisa dibuka di sini.':ppt?'Berkas PowerPoint ini tidak bisa dibuka langsung. '+saran:'Berkas ini tidak bisa dibuka. Yang bisa: PowerPoint, PDF, dan gambar.')}tombol()}
 e('layar').onclick=bagikanLayar;e('berkas').onclick=()=>e('pilih').click();e('pilih').onchange=()=>{const f=e('pilih').files[0];e('pilih').value='';bukaBerkas(f)};e('mundur').onclick=()=>halaman(-1);e('maju').onclick=()=>halaman(1);e('henti').onclick=()=>henti('Presentasi selesai.');
 tombol();
 return{get penyaji(){return penyaji},get aku(){return aku},get adaGambar(){return adaGambar},bukaBerkas,henti,buka,tutup,tombol,
  /* pesan dari server: {id} penyaji sekarang (null bila tidak ada), {tolak} sudah ada penyaji lain, {minta} kirim ulang gambar terakhir */
  pesan(m){if(m.tolak){if(aku){const n=o.nama(m.tolak);henti();catat((n||'Orang lain')+' sudah lebih dulu presentasi.')}penyaji=m.tolak;tombol();return}
   if(m.minta){if(aku&&terakhir)J.biner(terakhir);return}if(!('id'in m))return;
   if(aku){if(m.id===J.saya){const baru=!diterima;diterima=true;penyaji=m.id;if(baru&&aku.kabar){aku.kabar=false;catat('Sudah tersambung. Peserta lain sekarang melihat layar Anda.')}if(baru&&terakhir)J.biner(terakhir)}else if(m.id){henti('Presentasi diambil alih.');penyaji=m.id}else if(diterima)diterima=false;tombol();return}
   const lama=penyaji;penyaji=m.id||null;if(!penyaji&&adaGambar)kosongkan();if(penyaji&&penyaji!==lama)catat((o.nama(penyaji)||'Seseorang')+' mulai presentasi. Tekan Perbesar untuk melihatnya penuh.');tombol()},
  bingkai(b){J.layar({ok:1});if(aku||!D.di()||!penyaji)return;tampilkan(new Blob([b]))},
  /* sambungan terputus: penyaji mengajukan ulang begitu tersambung lagi */
  putus(){if(aku&&diterima)aku.sejak=Date.now();diterima=false;if(!aku){penyaji=null;if(adaGambar)kosongkan()}tombol()},
  /* tiap frame */
  tiap(aktif){const k=aktif?D.di():0;if(k===dalam)return;/* pindah langsung ke ruang rapat lain dihitung keluar dulu */if(dalam&&k){dalam=0;if(aku)henti('Presentasi berhenti karena Anda keluar dari ruang rapat.');else{penyaji=null;if(adaGambar)kosongkan()}}dalam=k;D.aktifkan(k);bar.hidden=!k;if(k)catat('Ruang rapat: siapa pun yang masuk ke sini bisa mendengar dan melihat layarnya. Jangan tampilkan dokumen rahasia.');document.documentElement.classList.toggle('du-dirapat',!!k);if(!k){tutup();if(aku&&aktif)henti('Presentasi berhenti karena Anda keluar dari ruang rapat.');else if(!aku){penyaji=null;if(adaGambar)kosongkan()}}tombol()}}}};
})();
