/* AVATAR · Dunia bersama — suara: langkah kaki, mendarat, dan suasana pelan. Semua suara dihitung sendiri saat pertama kali dipakai,
   jadi tidak ada berkas suara yang diunduh. Tidak tahu apa-apa tentang avatar atau jaringan.
   const U=AVATARSuara.buat(nyala); U.buka() di dalam klik atau ketukan (browser melarang suara sebelum itu);
   U.langkah(diDalam,keras,arah) sekali tiap kaki menapak, arah -1 kiri sampai 1 kanan; U.suasana(diDalam,dt) tiap frame. */
(function(){
const HZ=22050,PI2=Math.PI*2,acak=(a,b)=>a+Math.random()*(b-a);
/* saringan satu kutub: rendah(k)(x) meloloskan bagian di bawah f hertz */
const rendah=f=>{const k=1-Math.exp(-PI2*f/HZ);let y=0;return x=>y+=(x-y)*k};
/* sol karet di lantai keramik: tumit, lalu ujung kaki yang lebih pelan */
function tapak(){const n=Math.round(HZ*.16),d=new Float32Array(n),a=rendah(acak(2300,3200)),b=rendah(650),f=acak(105,130),jeda=acak(.045,.06);
 for(let i=0;i<n;i++){const t=i/HZ,u=t-jeda,r=Math.random()*2-1,s=a(r)-b(r);d[i]=Math.sin(PI2*(f+90*Math.exp(-t/.01))*t)*Math.exp(-t/.02)*.38+s*(Math.exp(-t/.009)*1.2+(u>0?Math.exp(-u/.012)*.55:0))}return d}
/* sepatu di aspal dan rumput: lebih redup dan berpasir */
function tapakLuar(){const n=Math.round(HZ*.2),d=new Float32Array(n),a=rendah(acak(1300,1900)),b=rendah(320);
 for(let i=0;i<n;i++){const t=i/HZ,r=Math.random()*2-1,s=a(r)-b(r);d[i]=Math.sin(PI2*85*t)*Math.exp(-t/.022)*.35+s*Math.min(1,t/.004)*Math.exp(-t/.034)*(.7+.5*Math.random())}return d}
function hentak(){const n=Math.round(HZ*.26),d=new Float32Array(n),a=rendah(1500);
 for(let i=0;i<n;i++){const t=i/HZ;d[i]=Math.sin(PI2*(70+80*Math.exp(-t/.02))*t)*Math.exp(-t/.05)*.8+a(Math.random()*2-1)*Math.exp(-t/.02)}return d}
/* desau yang bisa diulang tanpa sambungan terdengar: ujungnya dilebur ke awalnya */
function desau(f0,f1,detik){const n=HZ*detik,m=HZ,x=new Float32Array(n+m),a=rendah(f1),a2=rendah(f1),b=rendah(f0);for(let i=0;i<n+m;i++){const s=a2(a(Math.random()*2-1));x[i]=s-b(s)}
 for(let i=0;i<m;i++){const k=i/m;x[i]=x[i]*Math.sqrt(k)+x[n+i]*Math.sqrt(1-k)}return x.slice(0,n)}
window.AVATARSuara={buat(nyala){
 let C=null,utama=null,L={},dalam=null,luar=null,terakhir=-1,di=null,tunggu=acak(9,14),hitung=0;
 const simpan=d=>{let p=0;for(const v of d)p=Math.max(p,Math.abs(v));const b=C.createBuffer(1,d.length,HZ),q=b.getChannelData(0);for(let i=0;i<d.length;i++)q[i]=d[i]/p*Math.min(1,(d.length-i)/200+ +(d.length>HZ));return b};
 const ulang=d=>{const s=C.createBufferSource(),g=C.createGain();s.buffer=simpan(d);s.loop=true;g.gain.value=0;s.connect(g).connect(utama);s.start();return g.gain};
 function siapkan(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;C=new A();utama=C.createGain();utama.connect(C.destination);
  L={dalam:[],luar:[],hentak:[simpan(hentak())]};for(let i=0;i<6;i++){L.dalam.push(simpan(tapak()));L.luar.push(simpan(tapakLuar()))}
  dalam=ulang(desau(180,900,5));luar=ulang(desau(120,600,7));return true}
 const jalan=()=>C&&nyala&&C.state==='running';
 function atur(){if(!C)return;if(nyala&&!document.hidden){if(C.state!=='running')C.resume().catch(()=>{})}else if(C.state==='running')C.suspend().catch(()=>{})}
 function putar(b,keras,arah=0,laju=1){if(!jalan()||keras<.004)return;const s=C.createBufferSource(),g=C.createGain();s.buffer=b;s.playbackRate.value=laju;g.gain.value=keras;let u=s.connect(g);if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,arah));u=u.connect(p)}u.connect(utama);s.start()}
 function nada(f,mulai,lama,keras,f2=f){const t=C.currentTime+mulai,o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+lama);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(keras,t+Math.min(.012,lama/4));g.gain.exponentialRampToValueAtTime(.0001,t+lama);o.connect(g).connect(utama);o.start(t);o.stop(t+lama+.02)}
 /* bel pengumuman dari kejauhan */
 const bel=()=>[659.3,523.3,392].forEach((f,i)=>{nada(f,i*.42,1.5,.03);nada(f*2,i*.42,.7,.007)});
 const burung=()=>{const f=acak(2500,3700),n=2+Math.floor(Math.random()*4),j=acak(.1,.17);for(let i=0;i<n;i++)nada(f*acak(.95,1.05),i*j,.075,acak(.012,.024),f*acak(1.12,1.35))};
 document.addEventListener('visibilitychange',atur);
 /* setelah telepon masuk atau pindah aplikasi, suara baru boleh menyala lagi lewat sentuhan */
 for(const k of['pointerup','keydown'])addEventListener(k,()=>{if(C&&nyala&&C.state!=='running')atur()},true);
 return{get nyala(){return nyala},get jumlah(){return hitung},get konteks(){return C},get utama(){return utama},
  buka(){if(nyala&&(C||siapkan()))atur()},
  ubah(v){nyala=v;if(v&&!C)siapkan();atur()},
  langkah(diDalam,keras,arah){if(!jalan())return;const D=diDalam?L.dalam:L.luar;let i;do i=Math.floor(Math.random()*D.length);while(i===terakhir);terakhir=i;hitung++;putar(D[i],keras*acak(.8,1),arah,acak(.93,1.07))},
  mendarat(keras,arah){putar(L.hentak&&L.hentak[0],keras,arah,acak(.95,1.05))},
  suasana(diDalam,dt){if(!jalan())return;if(di!==diDalam){di=diDalam;const t=C.currentTime;dalam.setTargetAtTime(diDalam?.03:0,t,.7);luar.setTargetAtTime(diDalam?.006:.045,t,.7);tunggu=Math.min(tunggu,diDalam?acak(9,14):acak(2,5))}
   if((tunggu-=dt)<0){diDalam?bel():burung();tunggu=diDalam?acak(45,90):acak(4,12)}}}}};
})();
