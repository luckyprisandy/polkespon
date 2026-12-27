/* AVATAR · Dunia bersama — pintu masuk, avatar sendiri dan orang lain, kamera di belakang avatar, chat, emote, daftar orang.
   Tempatnya sendiri (rumah sakit) hanya dikenal lewat window.DuniaTempat dari tempat-rs.js, tempat-kampus.js, atau tempat-kampus-b.js. */
(function(){
const W=window.DuniaTempat;if(!W)return;
const K=W.K,{S,cam,rig,R}=K,T=AVATARTubuh,PI=Math.PI,XR=()=>R.xr.isPresenting,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const DUNIA=[['rs','Rumah Sakit AVATAR','dunia.html'],['kampus','Kampus A','dunia-kampus.html'],['kampusb','Kampus B','dunia-kampus-b.html']];
const LS={get(s,k){try{return JSON.parse(s.getItem(k))}catch(_){return null}},set(s,k,v){try{s.setItem(k,JSON.stringify(v))}catch(_){}}},KUNCI='avatar_dunia';
document.querySelector('.vk-h h1').textContent='Dunia Bersama · '+W.nama;

/* ---------- profil ---------- */
const lama=LS.get(localStorage,KUNCI)||{},ident=K.id||{};
let pernah=false;
const aku={n:lama.n||ident.nama||'',a:lama.a?AVATARSaring.tampilan(lama.a):T.acak(),/* belum memilih gender: pengguna baru, atau profil lama sebelum ada pilihannya */g:!!lama.a&&lama.a.length===6};
/* Hanya bentuk nomornya yang diperiksa. Pemeriksaan ke data kampus belum ada, jadi nomor tidak dikirim ke mana pun
   dan hanya diingat sampai tab ditutup. */
function periksaNomor(j,s){/* hasil tempel sering membawa spasi, tanda hubung, atau karakter yang tidak terlihat */s=s.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'').toUpperCase();
 /* tanggal lahir (8), tahun dan bulan pengangkatan (6), jenis kelamin (1), nomor urut (3). Pada PPPK, tempat bulan berisi kode seperti 21, jadi bulan pengangkatan tidak dibatasi 1 sampai 12 */
 if(j==='nip'){if(!/^\d{18}$/.test(s))return'NIP terdiri dari 18 angka. Yang terisi '+s.replace(/\D/g,'').length+' angka.';const m=s.match(/^(\d{4})(\d\d)(\d\d)(\d{4})\d\d[12]\d{3}$/);return m&&+m[1]>1940&&+m[2]>0&&+m[2]<13&&+m[3]>0&&+m[3]<32&&+m[4]>1960?'':'Susunan NIP tidak sesuai. Periksa lagi angkanya.'}
 return/^[A-Z0-9]{6,20}$/.test(s)&&(s.match(/\d/g)||[]).length>=5?'':'NIM belum lengkap. Periksa lagi nomornya.'}

/* ---------- halaman ---------- */
const tahap=document.getElementById('vk-stage'),el=(h,induk=tahap)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;induk.appendChild(e);return e};
const pintu=el(`<div id="du-pintu"><form aria-labelledby="du-judul" novalidate><h2 id="du-judul"></h2>
<div class="du-langkah" role="group" aria-label="Langkah"><button type="button" data-l="avatar">1. Avatar</button><button type="button" data-l="id">2. Identitas</button></div>
<div id="du-pilih"></div>
<div id="du-ident"><label>Nama panggilan<input id="du-nama" maxlength="20" autocomplete="nickname"></label>
<div class="du-baris"><label>Saya<select id="du-jenis"><option value="nim">Mahasiswa</option><option value="nip">Pegawai</option></select></label><label><span id="du-ln">NIM</span><input id="du-no" maxlength="60" autocomplete="off"></label></div>
<p class="du-kecil">Nomor tidak ditampilkan dan tidak dikirim ke siapa pun. Pada prototipe ini nomor belum dicocokkan dengan data kampus.</p>
<p class="du-kecil">Dunia lain: ${DUNIA.filter(d=>d[0]!==W.id).map(d=>`<a href="${d[2]}">${d[1]}</a>`).join(' · ')}</p>
<p class="du-kecil">Bersikaplah sopan. Jangan membagikan nomor HP, alamat, atau data pasien di chat.</p></div>
<div class="du-baris du-aksi"><p id="du-salah" role="alert"></p><button type="button" id="du-acak">Acak</button><button type="submit" class="utama"></button></div></form>
<div id="du-putar"><button type="button" data-a="1" aria-label="Putar avatar ke kiri">⟲</button><span>Geser untuk memutar</span><button type="button" data-a="-1" aria-label="Putar avatar ke kanan">⟳</button></div></div>`);
const p=s=>pintu.querySelector(s),nama=p('#du-nama'),jenis=p('#du-jenis'),nomor=p('#du-no');
nama.value=aku.n;{const s=LS.get(sessionStorage,KUNCI);if(s){jenis.value=s.j;nomor.value=s.no}else if(ident.nim)nomor.value=ident.nim}
const labelNo=()=>{p('#du-ln').textContent=jenis.value.toUpperCase()};jenis.onchange=labelNo;labelNo();
/* dua langkah: membuat avatar, lalu identitas. Yang sudah punya avatar langsung ke identitas */
const rias=AVATARRias.buat({R,wadah:p('#du-pilih'),aku,berubah(){p('#du-salah').textContent='';saya.bentuk(aku.a)}});let langkah='avatar',putaran=0;
function keLangkah(l){langkah=l;const av=l==='avatar';p('#du-judul').textContent=av?(pernah?'Ubah avatar':'Buat avatar Anda'):'Isi identitas';p('#du-pilih').hidden=!av;p('#du-ident').hidden=av;p('#du-acak').hidden=!av;p('.utama').textContent=pernah?'Simpan':av?'Lanjut':'Masuk';p('#du-salah').textContent='';
 for(const t of pintu.querySelectorAll('[data-l]'))t.setAttribute('aria-pressed',t.dataset.l===l);if(av)rias.gambar();p('form').scrollTop=0}
for(const t of pintu.querySelectorAll('[data-l]'))t.onclick=()=>keLangkah(t.dataset.l);
p('#du-acak').onclick=()=>{aku.a=T.acak(aku.g?aku.a[5]:undefined);saya.bentuk(aku.a);saya.mainkan('lambai');putaran=0;rias.gambar()};
/* avatar diputar dengan menggeser di luar formulir, atau dengan dua tombolnya */
for(const t of pintu.querySelectorAll('#du-putar button'))t.onclick=()=>{putaran+=t.dataset.a*PI/4};
{let x=null;pintu.addEventListener('pointerdown',e=>{if(e.target===pintu){x=e.clientX;pintu.setPointerCapture(e.pointerId)}});pintu.addEventListener('pointermove',e=>{if(x!==null){putaran+=(e.clientX-x)*.011;x=e.clientX}});for(const k of['pointerup','pointercancel'])pintu.addEventListener(k,()=>{x=null})}
const salah=(l,t,f)=>{keLangkah(l);p('#du-salah').textContent=t;f&&f.focus()};
p('form').onsubmit=e=>{e.preventDefault();
 if(!aku.g){rias.buka('badan');return salah('avatar','Pilih gender dulu.')}
 if(langkah==='avatar'&&!pernah)return keLangkah('id');
 const n=AVATARSaring.nama(nama.value);if(!nama.value.trim())return salah('id','Tulis nama panggilan dulu.',nama);if(n==='Pengunjung')return salah('id','Tulis nama panggilan lain, tanpa simbol atau kata kasar.',nama);
 const sa=periksaNomor(jenis.value,nomor.value);if(sa)return salah('id',sa,nomor);
 aku.n=n;LS.set(localStorage,KUNCI,{n:aku.n,a:aku.a});LS.set(sessionStorage,KUNCI,{j:jenis.value,no:nomor.value});document.activeElement&&document.activeElement.blur();masuk()};
/* selama pintu terbuka, tombol jalan tidak menggerakkan apa pun */
addEventListener('keydown',e=>{if(terbuka&&!/^(INPUT|SELECT)$/.test(e.target.tagName||''))e.stopPropagation()},true);

/* tombol layar penuh milik tempatnya dipindah ke atas, supaya sudah bisa dipakai di halaman masuk */
{const t=tahap.querySelector('.ks-penuh');if(t){tahap.appendChild(t);t.addEventListener('click',()=>{/* iPhone tidak punya layar penuh, dan petunjuk dari tempatnya tertutup halaman masuk */if(!terbuka||document.documentElement.requestFullscreen||navigator.standalone||!document.documentElement.classList.contains('layar-penuh'))return;const q=el('<div class="ks-pesan" role="status">Untuk layar penuh di iPhone: ketuk Bagikan, pilih Tambah ke Layar Utama, lalu buka AVATAR dari sana.</div>',pintu);setTimeout(()=>q.remove(),10000)})}}

const bar=el(`<div id="du-bar"><span id="du-status" role="status"></span><button type="button" data-p="chat">Chat<b hidden></b></button><button type="button" data-p="emot">Emote</button><button type="button" data-p="orang">Orang<b hidden></b></button><button type="button" id="du-pandang" aria-pressed="true" title="Kamera di belakang avatar">Kamera</button></div>`);
const panel=el(`<div id="du-panel" hidden><section data-p="chat"><div id="du-log" role="log" aria-label="Chat"></div><form><input id="du-ketik" maxlength="140" placeholder="Tulis pesan" aria-label="Tulis pesan" autocomplete="off" enterkeyhint="send"><button type="submit">Kirim</button></form></section><section data-p="emot"></section><section data-p="orang"><div id="du-orang"></div><button type="button" id="du-ubah">Ubah avatar saya</button></section></div>`);
const kilas=el('<div id="du-kilas" aria-hidden="true"></div>');
const b=s=>bar.querySelector(s),l=s=>panel.querySelector(s),status=b('#du-status'),log=l('#du-log'),ketik=l('#du-ketik');let bukaan='',belum=0;
function buka(k){bukaan=k;panel.hidden=!k;for(const s of panel.children)s.hidden=s.dataset.p!==k;for(const t of bar.querySelectorAll('[data-p]'))t.setAttribute('aria-expanded',t.dataset.p===k);if(k==='chat'){belum=0;lencana();log.scrollTop=1e9;kilas.innerHTML=''}}
function lencana(){const c=b('[data-p=chat] b');c.hidden=!belum;c.textContent=belum;const o=b('[data-p=orang] b');o.hidden=!orang.size;o.textContent=orang.size+1}
for(const t of bar.querySelectorAll('[data-p]'))t.onclick=()=>{buka(bukaan===t.dataset.p?'':t.dataset.p);if(bukaan==='chat'&&!matchMedia('(pointer:coarse)').matches)ketik.focus()};
for(const e in T.EMOT){const t=document.createElement('button');t.type='button';t.textContent=(T.EMOT[e].i+' '+T.EMOT[e].t).trim();t.onclick=()=>{emot(e);if(matchMedia('(pointer:coarse)').matches)buka('')};l('section[data-p=emot]').appendChild(t)}
addEventListener('keydown',e=>{if(terbuka||XR())return;if(e.key==='Escape'&&bukaan){buka('');ketik.blur()}else if(e.key==='Enter'&&!/^(INPUT|BUTTON|SELECT|A)$/.test(e.target.tagName||'')){e.preventDefault();buka('chat');ketik.focus()}});
let kirimTerakhir=0;panel.querySelector('form').onsubmit=e=>{e.preventDefault();const s=AVATARSaring.chat(ketik.value),k=Date.now();if(!s||k-kirimTerakhir<1000)return;if(!siap){catat('','Belum tersambung, pesan belum terkirim.');return}kirimTerakhir=k;ketik.value='';J.chat(s)};
function catat(n,s,kelas){const d=document.createElement('p');if(n){const q=document.createElement('b');q.textContent=n+' ';d.appendChild(q)}else d.className='sistem';if(kelas)d.className=kelas;d.appendChild(document.createTextNode(s));log.appendChild(d);while(log.children.length>80)log.firstChild.remove();log.scrollTop=1e9;
 if(bukaan!=='chat'){const c=d.cloneNode(true);kilas.appendChild(c);while(kilas.children.length>3)kilas.firstChild.remove();setTimeout(()=>c.remove(),7000)}}

/* ---------- orang lain ---------- */
const orang=new Map(),bisu=new Set();let siap=false;
const saya=T.buat(aku.a);S.add(saya.g);
function aturOrang(L){const ada=new Set();for(const q of L){if(!q||typeof q.id!=='string'||q.id===J.saya)continue;ada.add(q.id);const n=AVATARSaring.nama(q.n),a=AVATARSaring.tampilan(q.a),kunci=a.join();let o=orang.get(q.id);
  if(!o){o={n,kunci,A:T.buat(a),d:null,laju:0,p:V(0,0,0),yaw:0};o.A.nama(n);o.A.g.visible=false;S.add(o.A.g);orang.set(q.id,o);if(siap)catat('',n+' masuk.')}
  else{if(o.n!==n){o.n=n;o.A.nama(n)}if(o.kunci!==kunci){o.kunci=kunci;o.A.bentuk(a)}}orang.get(q.id).m=q.m===1}
 for(const[id,o]of orang)if(!ada.has(id)){o.A.hapus();orang.delete(id);bisu.delete(id);if(siap)catat('',o.n+' keluar.')}
 lencana();daftarOrang()}
function daftarOrang(){const w=l('#du-orang');w.innerHTML='';const baris=(n,...t)=>{const d=document.createElement('div'),s=document.createElement('span');s.textContent=n;d.appendChild(s);for(const[x,f]of t){const k=document.createElement('button');k.type='button';k.textContent=x;k.onclick=f;d.appendChild(k)}w.appendChild(d)};
 baris(aku.n+' (Anda)');for(const[id,o]of orang)baris(o.n+(!o.d?'':o.d[4]<0?' · melihat dari luar':' · '+W.namaTempat(o.d[4],o.d[5]))+(!M||!o.m?'':M.keadaan(id)==='gagal'?' · suaranya belum bisa tersambung':' · mikrofon menyala'),['Hampiri',()=>hampiri(o)],[bisu.has(id)?'Suarakan':'Bisukan',()=>{bisu.has(id)?bisu.delete(id):bisu.add(id);daftarOrang()}]);
 if(!orang.size){const e=document.createElement('p');e.textContent=siap?'Belum ada orang lain di sini.':'Belum tersambung.';w.appendChild(e)}}
/* berdiri di dekat seseorang, juga bila ia berada di lantai lain */
async function hampiri(o){if(!o.d||o.d[4]<0)return;buka('');if(pakai)berdiri();const jauh=!W.terlihat(o.d[4],o.d[5]);if(!await W.datangi(o.d))return;/* posisi orang di lantai lain dikirim lebih jarang, jadi tunggu yang terbaru */if(jauh)await new Promise(r=>setTimeout(r,600));const[x,,z]=o.d;W.pindahkan(...(o.t&&depan(o.t)||W.dekat(x,z,1.4)));cam.getWorldPosition(mata);W.hadap(Math.atan2(mata.x-x,mata.z-z));lurus()}

/* ---------- jaringan ---------- */
const mata=V(0,0,0),kaki=V(0,0,0),dulu=V(0,0,0),bulat=v=>Math.round(v*100)/100;let yaw=0,laju=0,terbuka=true;
let Y=null;const J=AVATARJaringan.buat({profil:()=>({n:aku.n,a:aku.a,m:M&&M.nyala?1:undefined}),dariSuara(id,d){if(M&&orang.has(id))M.dari(id,d)},dariLayar(m){if(Y)Y.pesan(m)},dariBingkai(b){if(Y)Y.bingkai(b)},
 pose(){const jalan=!terbuka&&W.berjalan(),d=[bulat(kaki.x),bulat(kaki.y),bulat(kaki.z),bulat(yaw),...(jalan?W.di():[-1,0])];if(XR()&&tanganku)d.push(...tanganku);if(jalan&&pakai)d.push(pakai.i+1);return d},
 status(t,ok){const baru=ok&&!siap;siap=ok;if(!ok&&Y)Y.putus();status.textContent=t;status.classList.toggle('ok',ok);if(baru)daftarOrang()},
 orang:aturOrang,
 dariPose(id,d){d=AVATARSaring.pose(d);const o=orang.get(id);if(!o||!d)return;const pindah=!o.d||o.d[4]!==d[4]||o.d[5]!==d[5]||Math.hypot(o.d[0]-d[0],o.d[2]-d[2])>8;const lantaiBaru=!o.d||o.d[5]!==d[5]||o.d[4]!==d[4];o.d=d;if(pindah){o.p.set(d[0],d[1],d[2]);o.yaw=d[3]}if(lantaiBaru)daftarOrang();o.A.tangan(d.length>7?d.slice(6,12):null);
  const t=d.length%6?tempatKe(d[d.length-1]-1,kunci(d[4],d[5])):null;if(t!==o.t){o.t=t;o.A.sikap(sikapDi(t))}
  /* dua orang memilih tempat yang sama pada saat bersamaan: yang nomornya lebih kecil yang mendapatkannya */if(t&&t===pakai&&id<J.saya){berdiri();catat('','Tempat itu sudah dipakai '+o.n+'.')}},
 dariChat(id,s){s=AVATARSaring.chat(s);if(!s||bisu.has(id))return;const a=id===J.saya,o=orang.get(id);if(!a&&!o)return;(a?saya:o.A).bicara(s);catat(a?'Anda':o.n,s);if(!a&&bukaan!=='chat'){belum++;lencana()}},
 dariEmot(id,e){const o=orang.get(id);if(!o||bisu.has(id)||!AVATARSaring.emot(e))return;if(e==='loncat')o.A.loncat();else o.A.mainkan(e)}});
/* layar ruang rapat, hanya di dunia yang memuat rapat.js */if(window.AVATARLayar)Y=AVATARLayar.buat({J,tahap,catat:t=>catat('',t),nama:id=>{const q=orang.get(id);return q?q.n:''},latar(){if(M)hitungMik(!terbuka&&W.berjalan())}});
let emotTerakhir=0;function emot(e){const k=Date.now();if(k-emotTerakhir<400)return;emotTerakhir=k;saya.mainkan(e);if(siap)J.emot(e)}

/* ---------- melompat ----------
   Spasi di laptop, tombol Lompat di HP. Spasi di kotak chat tetap menjadi spasi. */
let loncatTerakhir=0;function loncat(){const k=Date.now();if(terbuka||XR()||!W.berjalan()||W.gelap()||pakai||k-loncatTerakhir<720)return;loncatTerakhir=k;saya.loncat();if(siap)J.emot('loncat')}
addEventListener('keydown',e=>{if(e.code!=='Space'||terbuka||/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName||''))return;e.preventDefault();loncat()});
/* tombol yang baru diklik tetikus tidak menahan fokus, supaya Spasi sesudahnya berarti melompat */
tahap.addEventListener('click',e=>{const t=e.detail>0&&e.target.closest('button');if(t&&!pintu.contains(t))t.blur()});
{const w=tahap.querySelector('.ks');if(w){const t=document.createElement('button');t.type='button';t.className='ks-lompat';t.textContent='Lompat';t.addEventListener('pointerdown',e=>{e.preventDefault();loncat()});t.addEventListener('click',e=>{if(!e.detail)loncat()});w.appendChild(t)}}

/* ---------- duduk dan berbaring ----------
   W.tempat (hanya ada di dunia yang sudah punya datanya) berisi kursi, sofa, dan tempat tidur. Satu tempat untuk satu orang;
   nomor tempatnya ikut di ujung pose, jadi orang yang baru masuk pun melihatnya. */
const JAUH=new Set(W.jauh),RAIH=W.raih||1.3,TEMPAT=(W.tempat||[]).map(([l,j,x,z,y,h,tegak=0,lantai],i)=>({i,l,j,x,z,y,h,tegak,jauh:JAUH.has(i),/* tinggi lantainya; kosong bila sama dengan lantai tempat berdiri */lt:lantai})),/* gedung dan lantai menjadi satu nomor, sama dengan di data tempat */kunci=(g,n)=>g*10+n,tempatKe=(i,l)=>{const t=TEMPAT[i];return t&&t.l===l?t:null},sikapDi=t=>t&&{baring:t.j,h:t.h,tegak:t.tegak};
let pakai=null,asalku=null,tawaran=null,tungguTawar=0;const tombolPakai=el('<button type="button" id="du-pakai" hidden></button>');
const dipakai=t=>{for(const o of orang.values())if(o.t===t)return o;return null};
/* titik berdiri di depan (atau di samping) sebuah tempat */
function depan(t){for(const a of t.j?[PI/2,-PI/2,1.1,-1.1,0]:[0,.4,-.4,.9,-.9,PI/2,-PI/2])for(let r=.6;r<1.8;r+=.15){const x=t.x-Math.sin(t.y+a)*r,z=t.z-Math.cos(t.y+a)*r;if(W.lega(x,z))return[x,z]}return null}
/* jarak ke tempat; tempat tidur dihitung sepanjang badannya */
function jarakKe(t){let x=mata.x-t.x,z=mata.z-t.z;if(t.j){const s=-Math.sin(t.y),c=-Math.cos(t.y),k=Math.max(-.7,Math.min(.8,x*s+z*c));x-=s*k;z-=c*k}return Math.hypot(x,z)}
function cariTempat(){if(terbuka||!W.berjalan()||W.gelap()||pakai)return null;const l=kunci(...W.di());cam.getWorldDirection(arah);let b=null,n=1.8,c=null,nc=9;for(const t of TEMPAT){if(t.l!==l||Math.abs(t.x-mata.x)>4||Math.abs(t.z-mata.z)>4||t.lt!==undefined&&Math.abs(t.lt-rig.position.y)>.75)continue;const j=jarakKe(t),raih=t.j?1.65:RAIH;/* tempat tidur dan kursi periksa lebih lebar, jadi bisa dijangkau dari sedikit lebih jauh */if(j>(!t.jauh?raih:t.j?3.2:2.5))continue;/* yang dilihat didahulukan */const lihat=((t.x-mata.x)*arah.x+(t.z-mata.z)*arah.z)/(Math.hypot(t.x-mata.x,t.z-mata.z)||1),s=j-.25*lihat;/* dari seberang meja: hanya kursi yang dilihat, dan hanya bila tidak ada yang lebih dekat */if(j>raih){if(lihat>.6&&j-lihat<nc&&!dipakai(t)){nc=j-lihat;c=t}continue}if(s<n&&!dipakai(t)){n=s;b=t}}return b||c}
function pilihanPakai(){const t=pakai||tawaran;return t?{t:pakai?'Berdiri':t.j?'Berbaring':'Duduk',fn:()=>pakai?berdiri():duduki(tawaran)}:null}
function segarkanPakai(){const q=pilihanPakai();tombolPakai.hidden=!q||terbuka||XR();if(q)tombolPakai.textContent=q.t+(matchMedia('(pointer:coarse)').matches?'':' (E)');if(XR())K.go(W.panel)}
tombolPakai.onclick=()=>{const q=pilihanPakai();if(q)q.fn()};
function duduki(t){if(!t||dipakai(t)||terbuka)return;if(!pakai)asalku=[mata.x,mata.z,rig.position.y];pakai=t;tawaran=null;mundur=samping=0;W.pindahkan(t.x,t.z,t.lt);const lantai=t.lt===undefined?rig.position.y:t.lt;
 /* mata setinggi orang duduk; badan menghadap ke arah tempatnya */rig.updateMatrixWorld(true);cam.getWorldPosition(mata);rig.position.y+=lantai+(t.j?1.25:t.h+.8)-mata.y;pakai.lantai=lantai;pakai.rig=rig.position.y;rig.updateMatrixWorld(true);cam.getWorldPosition(mata);
 const layar=W.rapat&&W.rapat()&&DuniaRapat.pandang(mata.x,mata.y,mata.z);W.hadap(layar?layar[0]:t.y);/* di ruang rapat langsung memandang layar dari mata sendiri */if(layar){if(!XR())cam.rotation.x=layar[1]}else if(!XR())ukuran={tunda:4};cam.getWorldPosition(mata);saya.sikap(sikapDi(t));segarkanPakai()}
/* tetap: true bila pengguna sudah dipindahkan ke tempat lain, misalnya lewat daftar ruangan */
function berdiri(tetap){if(!pakai)return;const t=pakai;pakai=ukuran=null;saya.sikap(null);if(!tetap||!W.lega(mata.x,mata.z)){const q=asalku&&W.lega(...asalku)?asalku:depan(t);if(q)W.pindahkan(...q)}else if(W.berjalan())W.pindahkan(mata.x,mata.z);mundur=0;lurus();tungguTawar=.4;segarkanPakai()}
addEventListener('keydown',e=>{if(terbuka||XR()||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||''))return;if(e.code==='KeyE'&&!e.repeat){const q=pilihanPakai();if(q)q.fn()}else if(pakai&&!e.repeat&&/^(Key[WASD]|Arrow\w+|Space)$/.test(e.code)&&!/^(BUTTON|A)$/.test(e.target.tagName||''))berdiri()});
/* di HP, menggerakkan stik jalan berarti berdiri */
tahap.addEventListener('pointerdown',e=>{const s=pakai&&e.target.closest('.ks-stik');if(s&&/jalan/i.test(s.getAttribute('aria-label')))berdiri()},true);
function periksaPakai(dt){if(pakai){if(ukuran&&!ukuran.siap)lanjutUkur();const pergi=!W.berjalan()||kunci(...W.di())!==pakai.l||Math.hypot(mata.x-pakai.x,mata.z-pakai.z)>(XR()?.9:.45);let stik=false;if(XR())for(const i of R.xr.getSession().inputSources){const g=i.gamepad;if(i.handedness==='left'&&g&&g.axes.length>3&&Math.hypot(g.axes[2],g.axes[3])>.4)stik=true}if(stik)berdiri();else if(pergi)berdiri(true);return}
 if(!TEMPAT.length||(tungguTawar-=dt)>0)return;tungguTawar=.2;const t=cariTempat();if(t!==tawaran){tawaran=t;segarkanPakai()}}

/* ---------- suara ----------
   Hanya ada di dunia yang memuat suara.js. Langkah orang lain makin pelan bila jauh dan terdengar dari arahnya. */
const U=window.AVATARSuara&&AVATARSuara.buat(LS.get(localStorage,KUNCI+'_suara')!==0),SUARA=['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z','M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11','M16 9.5l5 5M21 9.5l-5 5'];
function aturSuara(v){U.ubah(v);LS.set(localStorage,KUNCI+'_suara',v?1:0);gambarSuara()}
function gambarSuara(){const t=b('#du-suara');t.setAttribute('aria-pressed',U.nyala);t.title=U.nyala?'Matikan suara':'Nyalakan suara';t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SUARA[0]}"/><path d="${SUARA[U.nyala?1:2]}"/></svg>`}
if(U){const t=document.createElement('button');t.type='button';t.id='du-suara';t.setAttribute('aria-label','Suara');t.onclick=()=>aturSuara(!U.nyala);bar.appendChild(t);gambarSuara()}
/* ---------- ngobrol dengan suara ----------
   Hanya ada di dunia yang memuat mikrofon.js. Mikrofon selalu mati saat masuk. Suara terdengar oleh orang di lantai yang sama,
   penuh sampai PENUH meter lalu mengecil pelan-pelan dan hilang pada DENGAR meter. */
const DENGAR=18,PENUH=6,M=window.AVATARMikrofon&&AVATARMikrofon.bisa?AVATARMikrofon.buat({saya:()=>J.saya,kirim:(id,d)=>J.suara(id,d),ice:()=>J.ice(),konteks:()=>U&&U.konteks,berubah(){gambarMik();daftarOrang()}}):null,GAGAL_MIK={izin:'Mikrofon belum diizinkan. Buka izin situs di browser, izinkan mikrofon, lalu coba lagi.','tidak ada':'Mikrofon tidak ditemukan di perangkat ini.',dipakai:'Mikrofon sedang dipakai aplikasi lain. Tutup aplikasi itu, lalu coba lagi.'};
let sibukMik=false,tMik=0,bicaraku=0,adaBicara=0;
async function aturMik(v){if(!M||sibukMik)return;sibukMik=true;const dulu=M.nyala;if(v&&U&&!U.nyala)aturSuara(true);const e=await M.ubah(v);sibukMik=false;if(e)catat('',GAGAL_MIK[e]);else if(M.nyala!==dulu){J.perbarui();catat('',M.nyala?'Mikrofon menyala. Suara Anda terdengar oleh orang yang berada di dekat Anda.':'Mikrofon mati.')}gambarMik();if(XR())K.go(W.panel)}
function gambarMik(){const t=b('#du-mik');if(!t)return;t.setAttribute('aria-pressed',M.nyala);t.title=M.nyala?'Matikan mikrofon':'Nyalakan mikrofon untuk ngobrol';t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'+(M.nyala?'':'<path d="M4 4l16 16"/>')+'</svg>'}
if(M){const t=document.createElement('button');t.type='button';t.id='du-mik';t.setAttribute('aria-label','Mikrofon');t.onclick=()=>aturMik(!M.nyala);bar.appendChild(t);gambarMik();
 /* di HP, berpindah ke aplikasi lain mematikan mikrofon supaya tidak lupa menyala */document.addEventListener('visibilitychange',()=>{if(document.hidden&&M.nyala&&!XR()&&matchMedia('(pointer:coarse)').matches)aturMik(false)});addEventListener('pagehide',()=>M.tutup())}
function hitungMik(jalan){const k=Date.now();if(k-tMik<100)return;tMik=k;const L=[],r=W.rapat?W.rapat():0;for(const[id,o]of orang){const sama=jalan&&o.d&&o.d[4]>=0&&W.terlihat(o.d[4],o.d[5]),j=!sama?1e3:/* di ruang rapat semua terdengar penuh dari kursi mana pun, dan tidak terdengar dari luar ruangnya */W.rapat&&(r||AVATARSaring.ruangRapat(o.d))?(AVATARSaring.ruangRapat(o.d)===r?0:1e3):Math.hypot(o.p.x-mata.x,o.p.y-kaki.y,o.p.z-mata.z);L.push({id,mik:o.m,dekat:j<DENGAR+3,boleh:j<DENGAR+8,keras:bisu.has(id)||U&&!U.nyala?0:Math.max(0,Math.min(1,(DENGAR-j)/(DENGAR-PENUH)))})}M.atur(L);
 for(const[id,o]of orang){const c=o.m&&M.bicara(id);if(c&&!bisu.has(id))adaBicara=k;o.A.mik(!o.m?0:c?2:1)}
 if(M.nyala&&M.level>.12)bicaraku=k;const c=M.nyala&&k-bicaraku<450;saya.mik(!M.nyala?0:c?2:1);b('#du-mik').classList.toggle('bicara',c)}
function bunyikan(A,p,keras){const n=A.langkah,udara=A.tinggi>.02,arahnya=()=>{const x=p.x-mata.x,z=p.z-mata.z,j=Math.hypot(x,z);return A===saya||j<.3?0:(x*-arah.z+z*arah.x)/j*.8},k=A===saya?keras:keras/(1+Math.pow(Math.hypot(p.x-mata.x,p.z-mata.z)/2.5,2));
 if(A.napak!==n){if(A.napak!==undefined&&!udara)U.langkah(W.diDalam(p.x,p.z),k,arahnya());A.napak=n}if(A.udara&&!udara)U.mendarat(k*1.2,arahnya());A.udara=udara}

/* ---------- masuk ---------- */
function bukaPintu(){berdiri();terbuka=true;tombolPakai.hidden=true;tawaran=null;pintu.hidden=false;bar.hidden=true;buka('');document.documentElement.classList.add('du-pintu');putaran=0;keLangkah(aku.g&&!pernah?'id':'avatar');if(!W.berjalan())W.awal();rig.updateMatrixWorld(true);yaw=rig.rotation.y+(W.putarAwal||0)}
/* sesudah dipindahkan: badan menghadap ke arah pandang, dan perpindahannya tidak dihitung sebagai langkah */
function lurus(){cam.getWorldPosition(mata);kaki.set(mata.x,rig.position.y,mata.z);dulu.copy(kaki);cam.getWorldDirection(arah);yaw=Math.atan2(-arah.x,-arah.z)}
function masuk(){if(U)U.buka();terbuka=false;yaw=rig.rotation.y;pintu.hidden=true;bar.hidden=false;document.documentElement.classList.remove('du-pintu');
 if(pernah){J.perbarui();daftarOrang();return}pernah=true;
 /* tersebar di sekitar titik awal supaya tidak saling menumpuk */
 cam.getWorldPosition(mata);W.pindahkan(...W.dekat(mata.x,mata.z+2.5,Math.random()*2.6));lurus();/* bila di belakang terlalu sempit untuk kamera, maju sedikit supaya avatar sendiri terlihat sejak awal */if(!XR()&&orang3)for(let i=0;i<8&&ruangKamera(arah.x,arah.z,2.4)<2;i++){const x=mata.x+arah.x*.5,z=mata.z+arah.z*.5;if(!W.lega(x,z))break;W.pindahkan(x,z);lurus()}J.mulai();catat('',matchMedia('(pointer:coarse)').matches?'Stik kiri untuk berjalan, stik kanan untuk menoleh. Tekan Chat untuk menyapa.':'W A S D untuk berjalan, Spasi untuk melompat. Tekan Enter atau tombol Chat untuk menyapa.')}
l('#du-ubah').onclick=bukaPintu;

/* ---------- kamera di belakang avatar ----------
   Rumah sakit menghitung segalanya dari kamera di mata. Kamera hanya digeser sesaat sebelum menggambar, lalu dikembalikan. */
let orang3=LS.get(localStorage,KUNCI+'_kamera')!==0,mundur=0,samping=0,geser=null;const simpan={rp:V(0,0,0),rr:new THREE.Euler(),cp:V(0,0,0),cr:new THREE.Euler()},arah=V(0,0,0);
b('#du-pandang').setAttribute('aria-pressed',orang3);b('#du-pandang').onclick=()=>{orang3=!orang3;LS.set(localStorage,KUNCI+'_kamera',orang3?1:0);b('#du-pandang').setAttribute('aria-pressed',orang3)};
function kembali(){if(!geser)return;geser=null;rig.position.copy(simpan.rp);rig.rotation.copy(simpan.rr);cam.position.copy(simpan.cp);cam.rotation.copy(simpan.cr);rig.updateMatrixWorld(true)}
function pasang(){if(geser||!tujuan)return;simpan.rp.copy(rig.position);simpan.rr.copy(rig.rotation);simpan.cp.copy(cam.position);simpan.cr.copy(cam.rotation);geser=true;const[x,y,z,py,px]=tujuan;rig.position.set(x,y,z);rig.rotation.set(0,py,0);cam.position.set(0,0,0);cam.rotation.set(px,0,0);rig.updateMatrixWorld(true)}
let tujuan=null,dekatWajah=0,serong=0;/* badan diputar sedikit supaya tetap menghadap kamera yang menyamping */
/* saat duduk atau berbaring, kamera melewati perabot rendah. Karena itu ruang kosong di sekeliling diukur sekali dengan sinar ke 16 arah,
   satu arah tiap frame supaya tidak tersendat, lalu kamera ditempatkan di depan avatar */
const ARAH=16,LK=2.4,sorot=new THREE.Raycaster(),asalSorot=V(0,0,0),arahSorot=V(0,0,0),ujungSorot=V(0,0,0),bolaBatas=new THREE.Sphere();let ukuran=null;
function mulaiUkur(){const L=[];asalSorot.set(pakai.x,pakai.lantai+pakai.h+(pakai.j?.65:.85),pakai.z);S.traverseVisible(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.material||o.material.visible===false||o.material.depthTest===false)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();bolaBatas.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);if(bolaBatas.distanceToPoint(asalSorot)<LK+.5)L.push(o)});ukuran={L:L.filter(o=>o.isInstancedMesh),kumpul:L.filter(o=>!o.isInstancedMesh),p:[],mulai:0}}
/* satu gedung kampus bisa berupa satu benda berisi ratusan ribu segitiga, terlalu berat untuk 32 sinar. Karena itu segitiga di sekitar tempat
   duduk dikumpulkan dulu, dicicil tiap frame, lalu sinar hanya memeriksa kumpulan kecil itu */
const bahanUkur=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),balikUkur=new THREE.Matrix4(),pusatUkur=V(0,0,0),tikUkur=V(0,0,0);
function kumpulkan(){let jatah=150000;const U=ukuran,B=LK+.6;while(U.kumpul.length&&jatah>0){const o=U.kumpul[0],g=o.geometry,P=g.attributes.position,I=g.index&&g.index.array,n=I?I.length:P.count,a=Math.max(0,g.drawRange.start),akhir=Math.min(n,a+g.drawRange.count),sampai=Math.min(akhir,a+U.mulai+jatah*3);
  /* titik tempat duduk dibawa ke ukuran setempat benda itu, supaya tidak semua sudut perlu dihitung */const s=o.matrixWorld.getMaxScaleOnAxis()||1;balikUkur.copy(o.matrixWorld).invert();pusatUkur.copy(asalSorot).applyMatrix4(balikUkur);const e=o.matrixWorld.elements,k=Math.min(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10]))||s,r=B/k,cx=pusatUkur.x,cy=pusatUkur.y,cz=pusatUkur.z,A=P.isInterleavedBufferAttribute?null:P.array;
  const di=A?(t,s)=>A[t*3+s]:(t,s)=>s===0?P.getX(t):s===1?P.getY(t):P.getZ(t),jauh=(p,q,w,c)=>p>c+r&&q>c+r&&w>c+r||p<c-r&&q<c-r&&w<c-r;
  let i=a+U.mulai;for(;i<sampai;i+=3){const x=I?I[i]:i,y=I?I[i+1]:i+1,z=I?I[i+2]:i+2;if(jauh(di(x,0),di(y,0),di(z,0),cx)||jauh(di(x,2),di(y,2),di(z,2),cz)||jauh(di(x,1),di(y,1),di(z,1),cy))continue;
   for(const t of[x,y,z]){tikUkur.set(di(t,0),di(t,1),di(t,2)).applyMatrix4(o.matrixWorld);U.p.push(tikUkur.x,tikUkur.y,tikUkur.z)}}
  jatah-=(i-a-U.mulai)/3;if(i>=akhir){U.kumpul.shift();U.mulai=0}else U.mulai=i-a}
 if(U.kumpul.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(U.p,3));if(U.p.length)U.L.push(new THREE.Mesh(g,bahanUkur));U.p=null;U.j=[]}
function lanjutUkur(){/* tunggu sampai ruangan di sekitar tempat baru ini ditampilkan */if(!ukuran.j){if(ukuran.kumpul)kumpulkan();else if(--ukuran.tunda<=0)mulaiUkur();return}const a=ukuran.j.length/ARAH*2*PI,naik=(pakai.j?1.3:1.2)-(pakai.j?.65:.85),p=Math.hypot(LK+.35,naik);arahSorot.set(Math.sin(a)*(LK+.35),naik,Math.cos(a)*(LK+.35)).divideScalar(p);sorot.far=p;sorot.set(asalSorot,arahSorot);let h=sorot.intersectObjects(ukuran.L)[0],d=h?h.distance:p;
 /* dinding dan tirai yang hanya bermuka satu terlihat dari arah sebaliknya */sorot.set(ujungSorot.copy(asalSorot).addScaledVector(arahSorot,p),arahSorot.negate());const L=sorot.intersectObjects(ukuran.L);if(L.length)d=Math.min(d,p-L[L.length-1].distance);ukuran.j.push(Math.max(0,d-.35))
 if(ukuran.j.length<ARAH||ukuran.siap)return;ukuran.siap=true;ukuran.L=null;if(!orang3)return;for(const batas of[1.7,1.1])for(const a of pakai.j?[PI/2+.5,-PI/2-.5,PI/2,-PI/2,PI]:[PI-.6,PI+.6,PI-1.1,PI+1.1,PI/2,-PI/2]){const y=pakai.y+a;if(ruangDuduk(-Math.sin(y),-Math.cos(y))>batas){W.hadap(y);return}}}
/* jarak mundur kamera saat duduk, untuk arah pandang (px, pz) */
function ruangDuduk(px,pz){if(!ukuran||!ukuran.siap)return 0;const a=((Math.atan2(-px,-pz)/(2*PI)*ARAH)%ARAH+ARAH)%ARAH,i=Math.floor(a);return Math.min(ukuran.j[i],ukuran.j[(i+1)%ARAH])}
/* sejauh mana kamera bisa mundur dari mata */
function ruangKamera(px,pz,mau){if(pakai)return Math.min(LK,ruangDuduk(px,pz));let d=0;while(d<mau&&W.lega(mata.x-px*(d+.35),mata.z-pz*(d+.35)))d+=.15;return Math.min(d,mau)}
/* tembok dan benda besar menahan kamera: dicari jarak terjauh yang masih bebas dari kepala ke belakang.
   Selama layar diredupkan (lift, pindah lantai) kamera tetap di mata, karena tirai gelapnya berada di sana */
function hitungKamera(dt){tujuan=null;if(XR()||!W.berjalan())return false;if(W.gelap()){mundur=0;return false}
 if(terbuka){/* di layar tegak formulir menempati bagian bawah, jadi avatar digeser ke sepertiga atas */const lebar=tahap.clientWidth>tahap.clientHeight,tg=Math.tan(cam.fov*PI/360),/* memilih kepala: kamera mendekat ke wajah */dk=dekatWajah+=((langkah==='avatar'&&rias.bagian==='kepala'?1:0)-dekatWajah)*(1-Math.exp(-dt*7)),j=(lebar?2.9:3.4/tg)*(1-.52*dk),s=Math.sin(yaw),c=Math.cos(yaw),/* di tengah bidang yang tidak tertutup formulir */g=lebar?j*tg*cam.aspect*(p('form').offsetWidth+16)/tahap.clientWidth:0;serong=Math.atan(g/j);/* depan avatar = -Z diputar yaw */tujuan=[kaki.x-s*j+c*g,kaki.y+(lebar?1.15+.38*dk:1+.5*dk),kaki.z-c*j-s*g,yaw+PI,lebar?-.06:-Math.atan(.56*tg)];return true}
 const diDalam=W.diDalam(mata.x,mata.z),mau=orang3?(diDalam?2.3:3.4):0;cam.getWorldDirection(arah);const px=arah.x,pz=arah.z;const d=mau?ruangKamera(px,pz,mau):0;
 if(pakai&&ukuran&&!ukuran.siap){mundur=0;return false}
 mundur=d<mundur?d:mundur+(d-mundur)*(1-Math.exp(-dt*5));if(mundur<.7){/* dari mata sendiri, pandangan ikut naik */if(saya.tinggi>0)tujuan=[mata.x,mata.y+saya.tinggi,mata.z,rig.rotation.y,cam.rotation.x];return false}
 if(pakai){samping=0;tujuan=[mata.x-px*mundur,pakai.lantai+pakai.h+(pakai.j?1.3:1.2)-arah.y*mundur*.6,mata.z-pz*mundur,rig.rotation.y,cam.rotation.x-(pakai.j?.42:.24)];return true}
 /* sedikit di atas bahu kanan, supaya orang di depan tidak tertutup avatar sendiri */const y=mata.y+.35-arah.y*mundur;let sx=mata.x-px*mundur,sz=mata.z-pz*mundur;if(W.lega(sx-pz*.75,sz+px*.75)){samping+=((cam.aspect<1?.3:.5)-samping)*(1-Math.exp(-dt*5))}else samping=0;sx-=pz*samping;sz+=px*samping;const ty=Math.max(kaki.y+.25,diDalam?Math.min(y,kaki.y+2.45):y);tujuan=[sx,ty,sz,rig.rotation.y,cam.rotation.x-(W.tampakKaki?tunduk(sx,ty,sz):0)];return true}
/* seberapa jauh kamera perlu menunduk supaya kaki avatar tidak terpotong tepi bawah atau tertutup tombol. Berkurang bila pengguna sengaja mendongak */
function tunduk(x,y,z){const h=tahap.clientHeight,mendatar=tahap.clientWidth>h,sentuh=matchMedia('(pointer:coarse)').matches,batas=Math.atan(Math.tan(cam.fov*PI/360)*(1-2*(sentuh&&mendatar&&h<=500?18:66)/h)),p=cam.rotation.x;
 return Math.max(0,Math.min(.24,Math.atan2(y-kaki.y,Math.hypot(x-kaki.x,z-kaki.z))+p-batas))*Math.min(1,(mundur-.7)/.6)*Math.max(0,1-Math.max(0,p)*3)}
/* ketukan memilih benda menurut kamera yang terlihat, tetapi akibatnya dihitung dari mata */
addEventListener('pointerup',pasang,true);addEventListener('pointerup',kembali);
{const m=K.cfg.modes[W.panel],asli=m.onPick,lihat=m.view;m.onPick=(k,h)=>{kembali();asli(k,h)};
 /* di VR: emote lewat panel. Chat di VR menyusul */
 let menu=false;const tampil=v=>()=>{menu=v;K.go(W.panel)};m.view=()=>{if(terbuka||!XR())return lihat();if(!menu){const v=lihat(),q=pilihanPakai();return{...v,opts:[...(q?[q]:[]),...v.opts,{t:M?'Emote dan mikrofon':'Emote',fn:tampil(true)},...(window.DuniaRapat&&!W.rapat()?[{t:'Ke ruang rapat (Lantai 6)',fn:tampil('rapat')}]:[])]}}
  if(menu==='rapat'){const ke=r=>()=>{menu=false;DuniaRapat.masuk(r);K.go(W.panel)};return{tag:'Lantai 6',title:'Ruang rapat',body:[],opts:[...DuniaRapat.RUANG.map((r,i)=>({t:`${r.n}, ${r.k} kursi`,fn:ke(i+1)})),{t:'Lobi Lantai 6',fn:ke(0)},{t:'Kembali',fn:tampil(false)}]}}
  const L=Object.keys(T.EMOT).filter(e=>e!=='duduk').map(e=>({t:T.EMOT[e].t,fn:()=>emot(e)})),o=[];for(let i=0;i<L.length;i+=2)o.push(L[i+1]?K.row(L[i],L[i+1]):L[i]);if(U)o.push({t:U.nyala?'Matikan suara':'Nyalakan suara',fn:()=>{aturSuara(!U.nyala);K.go(W.panel)}});if(M)o.push({t:M.nyala?'Matikan mikrofon':'Nyalakan mikrofon',fn:()=>aturMik(!M.nyala)});return{tag:`Dunia bersama · ${orang.size+1} orang`,title:M?'Emote dan suara':'Emote',body:[],opts:[...o,{t:'Kembali',fn:tampil(false)}]}}}

/* letak tangan pengguna VR terhadap badannya */
let tanganku=null;const balik=new THREE.Matrix4(),tg=V(0,0,0);
function bacaTangan(){tanganku=null;if(!XR())return;const ss=R.xr.getSession();if(!ss)return;const h=[-.24,.9,-.1,.24,.9,-.1];let ada=false;balik.makeRotationY(-yaw);
 ss.inputSources.forEach((s,i)=>{const c=K.ctrls[i];if(!c||!c.visible||s.handedness==='none')return;tg.setFromMatrixPosition(c.matrixWorld).sub(kaki).applyMatrix4(balik);const k=s.handedness==='left'?0:3;h[k]=bulat(tg.x);h[k+1]=bulat(tg.y);h[k+2]=bulat(tg.z);ada=true});if(ada)tanganku=h}

/* ---------- tiap frame ---------- */
const putar=(a,z,k)=>a+Math.atan2(Math.sin(z-a),Math.cos(z-a))*k,asli=K.cfg.update;
K.cfg.update=(dt,t)=>{kembali();asli(dt,t);/* Kampus B mengatur ulang tinggi mata tiap frame */if(pakai)rig.position.y=pakai.rig;rig.updateMatrixWorld(true);cam.getWorldPosition(mata);
 periksaPakai(dt);if(pakai)kaki.set(pakai.x,pakai.lantai,pakai.z);else if(W.berjalan())kaki.set(mata.x,rig.position.y,mata.z);
 const dx=kaki.x-dulu.x,dz=kaki.z-dulu.z,j=Math.hypot(dx,dz);dulu.copy(kaki);const v=j>1.2?0:j/Math.max(dt,.001);laju+=(v-laju)*Math.min(1,dt*12);
 cam.getWorldDirection(arah);const pandang=Math.atan2(-arah.x,-arah.z);
 if(!terbuka)yaw=XR()||!orang3?putar(yaw,pandang,1-Math.exp(-dt*12)):v>.4?putar(yaw,Math.atan2(-dx,-dz),1-Math.exp(-dt*12)):yaw;
 if(pakai){yaw=pakai.y;laju=0}
 bacaTangan();const tampak=hitungKamera(dt);
 for(const o of orang.values()){const d=o.d,sama=d&&d[4]>=0&&W.terlihat(d[4],d[5]);
  if(d){const k=1-Math.exp(-dt*9),x=o.p.x,z=o.p.z;o.p.x+=(d[0]-x)*k;o.p.y+=(d[1]-o.p.y)*k;o.p.z+=(d[2]-z)*k;o.yaw=putar(o.yaw,d[3],k);const w=Math.hypot(o.p.x-x,o.p.z-z)/Math.max(dt,.001);o.laju+=(w-o.laju)*Math.min(1,dt*8)}
  o.A.g.visible=!!sama;o.A.g.position.copy(o.p);o.A.g.rotation.y=o.yaw}
 saya.g.visible=tampak;saya.g.position.copy(kaki);saya.g.rotation.y=terbuka?yaw-serong+putaran:yaw;
 pasang();saya.gerak(dt,terbuka?0:laju,cam);const dkt=window.DuniaRapat?DuniaRapat.dekat:0;for(const o of orang.values()){o.A.gerak(dt,o.laju,cam);o.A.pudar(dkt)}
 if(U){const jalan=!terbuka&&W.berjalan();if(jalan)bunyikan(saya,kaki,.5);for(const o of orang.values())if(jalan&&o.A.g.visible)bunyikan(o.A,o.p,.5);else o.A.napak=undefined;U.suasana(!jalan?false:W.diDalam(mata.x,mata.z),dt);if(W.musik)U.musik(jalan?W.musik(mata.x,mata.z):0);/* musik, suasana, dan langkah mengalah saat ada yang bicara */U.redup(Date.now()-Math.max(bicaraku,adaBicara)<2500?.22:1)}if(M)hitungMik(!terbuka&&W.berjalan());if(Y){Y.tiap(!terbuka&&W.berjalan());DuniaRapat.fokus=!!pakai&&Y.adaGambar}};
K.hooks.push(kembali);

window.__DU={U,M,get Y(){return Y},aturMik,TEMPAT,duduki,berdiri,get pakai(){return pakai},get tawaran(){return tawaran},get mundur(){return mundur},J,orang,emot,hampiri,saya,aku,kaki,get siap(){return siap},get geser(){return geser},masukUji(n,a){aku.n=n;if(a){aku.a=a;saya.bentuk(a)}masuk()}};
bukaPintu();saya.mainkan('lambai');daftarOrang();
})();
