/* AVATAR · Dunia bersama — suara: langkah kaki, mendarat, dan suasana pelan. Semua suara dihitung sendiri saat pertama kali dipakai,
   jadi tidak ada berkas suara yang diunduh. Tidak tahu apa-apa tentang avatar atau jaringan.
   const U=AVATARSuara.buat(nyala); U.buka() di dalam klik atau ketukan (browser melarang suara sebelum itu);
   U.langkah(diDalam,keras,arah) sekali tiap kaki menapak, arah -1 kiri sampai 1 kanan; U.suasana(diDalam,dt) tiap frame. */
(function(){
const HZ=22050,acak=(a,b)=>a+Math.random()*(b-a);
/* semua hitungan bunyi. Dijalankan di Worker supaya gambar 3D tidak tersendat, atau di sini bila Worker tidak tersedia */
function bunyi(){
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
/* musik lobi: karangan sendiri untuk AVATAR, piano elektrik lembut dan lapisan nada panjang dalam C mayor (senada dengan belnya),
   24 birama lalu berulang. Dihitung sekali. Angka = nada MIDI, 0 = diam */
const KETUK=60/76,AKOR=[[48,55,64,71],[45,55,60,64],[41,57,60,64],[43,55,59,64],[48,55,62,64],[45,55,60,64],[50,57,60,65],[43,57,59,65],
 [41,57,60,67],[40,55,59,62],[50,57,60,65],[48,55,64,71],[41,57,60,64],[40,55,59,67],[50,57,60,64],[43,57,60,65],
 [48,55,64,71],[52,59,62,67],[41,57,60,64],[43,55,59,64],[45,55,60,64],[50,57,60,65],[43,57,59,65],[48,55,62,64]],
LAGU=[[76,0,79,0],[0,72,76,0],[81,0,79,76],[74,0,0,0],[76,0,79,84],[0,83,79,0],[77,0,76,74],[71,0,74,0],
 [0,81,79,0],[79,0,74,0],[77,0,81,0],[79,0,0,0],[0,76,81,0],[83,0,79,0],[76,77,76,72],[74,0,0,0],
 [76,0,79,0],[0,79,83,0],[84,0,81,79],[74,0,79,0],[76,0,72,0],[0,77,76,74],[71,0,74,0],[72,0,0,0]];
function musikLobi(){const birama=KETUK*4,lama=birama*AKOR.length,n=Math.round(lama*HZ),x=new Float32Array(n),ulang=Math.floor(HZ*4.5);
 /* satu nada yang meluruh; osilatornya berupa putaran kecil, jadi murah. Ekor di ujung lagu dilanjutkan di awal ulangannya */
 const satu=(f,t,keras,redam,masuk)=>{const w=PI2*f/HZ,k=2*Math.cos(w),m=Math.round(masuk*HZ),d=Math.exp(-1/(redam*HZ)),N=Math.min(ulang,m+Math.round(redam*HZ*5));let a=0,b=-Math.sin(w),e=1,i=Math.round(t*HZ)%n;for(let j=0;j<N;j++){const s=k*a-b;b=a;a=s;if(j<m)x[i]+=a*keras*j/m;else{x[i]+=a*keras*e;e*=d}if(++i===n)i=0}};
 const f=q=>440*Math.pow(2,(q-69)/12),tuts=(q,t,k)=>{satu(f(q),t,k,.75,.008);satu(f(q)*2,t,k*.28,.35,.006);satu(f(q)*4,t,k*.07,.08,.004)};
 AKOR.forEach((A,b)=>{const t=b*birama;/* nada panjang */A.slice(1).forEach((q,i)=>{const v=f(q)*(1+(i-1)*.0015);satu(v,t,.03,.9,birama*.45);satu(v*3,t,.003,.7,birama*.45)});tuts(A[0],t,.15);tuts(A[0]+7*(b%2),t+KETUK*2.5,.07);
  /* petikan akor */[1,2,3,2,1,3,2].forEach((k,i)=>tuts(A[k],t+KETUK*.5*(i+1)+Math.random()*.012,.05+.02*(i%2)));LAGU[b].forEach((q,i)=>q&&tuts(q,t+i*KETUK+Math.random()*.015,.15+(i?0:.03)))});
 /* gema: empat gaung sejajar lalu dua peratanya. Dua putaran, supaya gema ujung lagu sampai ke awalnya */
 const g=[1117,1361,1493,1613].map(p=>({b:new Float32Array(p),i:0,y:0})),r=[223,557].map(p=>({b:new Float32Array(p),i:0})),h=new Float32Array(n);
 for(let u=n-HZ*3;u<n*2;u++){const j=u%n,v=x[j];let s=0;for(const c of g){const o=c.b[c.i];c.y=o*.65+c.y*.35;c.b[c.i]=v+c.y*.8;if(++c.i===c.b.length)c.i=0;s+=o}for(const c of r){const o=c.b[c.i],w=s+o*.5;c.b[c.i]=w;if(++c.i===c.b.length)c.i=0;s=o-w*.5}h[j]=s}
 let p=0;for(let i=0;i<n;i++){x[i]+=h[i]*.09;p=Math.max(p,Math.abs(x[i]))}for(let i=0;i<n;i++)x[i]/=p;return x}
const ratakan=d=>{let p=0;for(const v of d)p=Math.max(p,Math.abs(v));for(let i=0;i<d.length;i++)d[i]=d[i]/p*(d.length>HZ?1:Math.min(1,(d.length-i)/200));return d};
return{dasar(){const L={dalam:[],luar:[]};for(let i=0;i<6;i++){L.dalam.push(ratakan(tapak()));L.luar.push(ratakan(tapakLuar()))}L.hentak=[ratakan(hentak())];L.desau=[ratakan(desau(180,900,5)),ratakan(desau(120,600,7))];return L},musik:musikLobi}}
let pekerja=null;function hitungkan(apa){const disini=()=>new Promise(r=>setTimeout(()=>r(bunyi()[apa]()),50));if(!window.Worker)return disini();
 return new Promise((ya,tidak)=>{try{if(!pekerja)pekerja=new Worker(URL.createObjectURL(new Blob(['const B=('+bunyi+')();onmessage=e=>postMessage([e.data,B[e.data]()])'],{type:'text/javascript'})));const dengar=e=>{if(e.data[0]===apa){pekerja.removeEventListener('message',dengar);ya(e.data[1])}};pekerja.addEventListener('message',dengar);pekerja.addEventListener('error',tidak);pekerja.postMessage(apa)}catch(e){tidak(e)}}).catch(disini)}
window.AVATARSuara={buat(nyala){
 let C=null,utama=null,L={},dalam=null,luar=null,terakhir=-1,di=null,tunggu=acak(25,40),hitung=0,musik=null,kerasMusik=-1;
 const simpan=d=>{const b=C.createBuffer(1,d.length,HZ);b.getChannelData(0).set(d);return b};
 const ulang=d=>{const s=C.createBufferSource(),g=C.createGain();s.buffer=simpan(d);s.loop=true;g.gain.value=0;s.connect(g).connect(utama);s.start();return g.gain};
 function siapkan(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;C=new A();utama=C.createGain();utama.connect(C.destination);
  hitungkan('dasar').then(h=>{for(const k of['dalam','luar','hentak'])L[k]=h[k].map(simpan);dalam=ulang(h.desau[0]);luar=ulang(h.desau[1])});return true}
 const jalan=()=>C&&nyala&&C.state==='running';
 function atur(){if(!C)return;if(nyala&&!document.hidden){if(C.state!=='running')C.resume().catch(()=>{})}else if(C.state==='running')C.suspend().catch(()=>{})}
 function putar(b,keras,arah=0,laju=1){if(!jalan()||keras<.004)return;const s=C.createBufferSource(),g=C.createGain();s.buffer=b;s.playbackRate.value=laju;g.gain.value=keras;let u=s.connect(g);if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,arah));u=u.connect(p)}u.connect(utama);s.start()}
 function nada(f,mulai,lama,keras,f2=f){const t=C.currentTime+mulai,o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+lama);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(keras,t+Math.min(.012,lama/4));g.gain.exponentialRampToValueAtTime(.0001,t+lama);o.connect(g).connect(utama);o.start(t);o.stop(t+lama+.02)}
 const burung=()=>{const f=acak(2500,3700),n=2+Math.floor(Math.random()*4),j=acak(.1,.17);for(let i=0;i<n;i++)nada(f*acak(.95,1.05),i*j,.075,acak(.012,.024),f*acak(1.12,1.35))};
 document.addEventListener('visibilitychange',atur);
 /* setelah telepon masuk atau pindah aplikasi, suara baru boleh menyala lagi lewat sentuhan */
 for(const k of['pointerup','keydown'])addEventListener(k,()=>{if(C&&nyala&&C.state!=='running')atur()},true);
 let redupnya=1;return{get nyala(){return nyala},
  /* mengecilkan semua suara dunia, misalnya saat ada yang bicara: cepat turun, pelan naik */
  redup(k){if(!C||k===redupnya)return;redupnya=k;utama.gain.setTargetAtTime(k,C.currentTime,k<1?.12:.9)},get jumlah(){return hitung},get konteks(){return C},get utama(){return utama},
  buka(){if(nyala&&(C||siapkan()))atur()},
  ubah(v){nyala=v;if(v&&!C)siapkan();atur()},
  langkah(diDalam,keras,arah){if(!jalan()||!L.dalam)return;const D=diDalam?L.dalam:L.luar;let i;do i=Math.floor(Math.random()*D.length);while(i===terakhir);terakhir=i;hitung++;putar(D[i],keras*acak(.8,1),arah,acak(.93,1.07))},
  mendarat(keras,arah){putar(L.hentak&&L.hentak[0],keras,arah,acak(.95,1.05))},
  suasana(diDalam,dt){if(!jalan()||!dalam)return;if(di!==diDalam){di=diDalam;const t=C.currentTime;dalam.setTargetAtTime(diDalam?.03:0,t,.7);luar.setTargetAtTime(diDalam?.006:.045,t,.7);tunggu=acak(2,5)}
   /* burung, hanya di luar */if(!diDalam&&(tunggu-=dt)<0){burung();tunggu=acak(4,12)}},
  /* musik latar; keras 0 sampai 1. Baru dibuat saat pertama kali diperlukan */
  musik(keras){if(!jalan())return;if(!musik){if(keras<=0)return;musik={};hitungkan('musik').then(d=>{const s=C.createBufferSource(),g=C.createGain();s.buffer=simpan(d);s.loop=true;g.gain.value=0;s.connect(g).connect(utama);s.start();musik.g=g.gain;kerasMusik=-1})}
   if(musik.g&&Math.abs(keras-kerasMusik)>.02){kerasMusik=keras;musik.g.setTargetAtTime(keras*.17,C.currentTime,1.2)}},get kerasMusik(){return musik&&musik.g?musik.g.value:0}}}};
})();
