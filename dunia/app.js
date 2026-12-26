/* AVATAR · Dunia bersama — pintu masuk, avatar sendiri dan orang lain, kamera di belakang avatar, chat, emote, daftar orang.
   Tempatnya sendiri (rumah sakit) hanya dikenal lewat window.DuniaTempat dari tempat-rs.js atau tempat-kampus.js. */
(function(){
const W=window.DuniaTempat;if(!W)return;
const K=W.K,{S,cam,rig,R}=K,T=AVATARTubuh,PI=Math.PI,XR=()=>R.xr.isPresenting,V=(x,y,z)=>new THREE.Vector3(x,y,z);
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
<p class="du-kecil">Dunia lain: <a href="${W.lain.h}">${W.lain.t}</a></p>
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
  else{if(o.n!==n){o.n=n;o.A.nama(n)}if(o.kunci!==kunci){o.kunci=kunci;o.A.bentuk(a)}}}
 for(const[id,o]of orang)if(!ada.has(id)){o.A.hapus();orang.delete(id);bisu.delete(id);if(siap)catat('',o.n+' keluar.')}
 lencana();daftarOrang()}
function daftarOrang(){const w=l('#du-orang');w.innerHTML='';const baris=(n,...t)=>{const d=document.createElement('div'),s=document.createElement('span');s.textContent=n;d.appendChild(s);for(const[x,f]of t){const k=document.createElement('button');k.type='button';k.textContent=x;k.onclick=f;d.appendChild(k)}w.appendChild(d)};
 baris(aku.n+' (Anda)');for(const[id,o]of orang)baris(o.n+(!o.d?'':o.d[4]<0?' · melihat dari luar':' · '+W.namaTempat(o.d[4],o.d[5])),['Hampiri',()=>hampiri(o)],[bisu.has(id)?'Suarakan':'Bisukan',()=>{bisu.has(id)?bisu.delete(id):bisu.add(id);daftarOrang()}]);
 if(!orang.size){const e=document.createElement('p');e.textContent=siap?'Belum ada orang lain di sini.':'Belum tersambung.';w.appendChild(e)}}
/* berdiri di dekat seseorang, juga bila ia berada di lantai lain */
async function hampiri(o){if(!o.d||o.d[4]<0)return;buka('');const jauh=!W.terlihat(o.d[4],o.d[5]);if(!await W.datangi(o.d))return;/* posisi orang di lantai lain dikirim lebih jarang, jadi tunggu yang terbaru */if(jauh)await new Promise(r=>setTimeout(r,600));const[x,,z]=o.d;W.pindahkan(...W.dekat(x,z,1.4));cam.getWorldPosition(mata);W.hadap(Math.atan2(mata.x-x,mata.z-z));lurus()}

/* ---------- jaringan ---------- */
const mata=V(0,0,0),kaki=V(0,0,0),dulu=V(0,0,0),bulat=v=>Math.round(v*100)/100;let yaw=0,laju=0,terbuka=true;
const J=AVATARJaringan.buat({profil:()=>({n:aku.n,a:aku.a}),
 pose(){const jalan=!terbuka&&W.berjalan(),d=[bulat(kaki.x),bulat(kaki.y),bulat(kaki.z),bulat(yaw),...(jalan?W.di():[-1,0])];return XR()&&tanganku?d.concat(tanganku):d},
 status(t,ok){const baru=ok&&!siap;siap=ok;status.textContent=t;status.classList.toggle('ok',ok);if(baru)daftarOrang()},
 orang:aturOrang,
 dariPose(id,d){d=AVATARSaring.pose(d);const o=orang.get(id);if(!o||!d)return;const pindah=!o.d||o.d[4]!==d[4]||o.d[5]!==d[5]||Math.hypot(o.d[0]-d[0],o.d[2]-d[2])>8;const lantaiBaru=!o.d||o.d[5]!==d[5]||o.d[4]!==d[4];o.d=d;if(pindah){o.p.set(d[0],d[1],d[2]);o.yaw=d[3]}if(lantaiBaru)daftarOrang();o.A.tangan(d.length>6?d.slice(6):null)},
 dariChat(id,s){s=AVATARSaring.chat(s);if(!s||bisu.has(id))return;const a=id===J.saya,o=orang.get(id);if(!a&&!o)return;(a?saya:o.A).bicara(s);catat(a?'Anda':o.n,s);if(!a&&bukaan!=='chat'){belum++;lencana()}},
 dariEmot(id,e){const o=orang.get(id);if(!o||bisu.has(id)||!AVATARSaring.emot(e))return;if(e==='loncat')o.A.loncat();else o.A.mainkan(e)}});
let emotTerakhir=0;function emot(e){const k=Date.now();if(k-emotTerakhir<400)return;emotTerakhir=k;saya.mainkan(e);if(siap)J.emot(e)}

/* ---------- melompat ----------
   Spasi di laptop, tombol Lompat di HP. Spasi di kotak chat tetap menjadi spasi. */
let loncatTerakhir=0;function loncat(){const k=Date.now();if(terbuka||XR()||!W.berjalan()||W.gelap()||k-loncatTerakhir<720)return;loncatTerakhir=k;saya.loncat();if(siap)J.emot('loncat')}
addEventListener('keydown',e=>{if(e.code!=='Space'||terbuka||/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName||''))return;e.preventDefault();loncat()});
/* tombol yang baru diklik tetikus tidak menahan fokus, supaya Spasi sesudahnya berarti melompat */
tahap.addEventListener('click',e=>{const t=e.detail>0&&e.target.closest('button');if(t&&!pintu.contains(t))t.blur()});
{const w=tahap.querySelector('.ks');if(w){const t=document.createElement('button');t.type='button';t.className='ks-lompat';t.textContent='Lompat';t.addEventListener('pointerdown',e=>{e.preventDefault();loncat()});t.addEventListener('click',e=>{if(!e.detail)loncat()});w.appendChild(t)}}

/* ---------- masuk ---------- */
function bukaPintu(){terbuka=true;pintu.hidden=false;bar.hidden=true;buka('');document.documentElement.classList.add('du-pintu');putaran=0;keLangkah(aku.g&&!pernah?'id':'avatar');if(!W.berjalan())W.awal();rig.updateMatrixWorld(true);yaw=rig.rotation.y+(W.putarAwal||0)}
/* sesudah dipindahkan: badan menghadap ke arah pandang, dan perpindahannya tidak dihitung sebagai langkah */
function lurus(){cam.getWorldPosition(mata);kaki.set(mata.x,rig.position.y,mata.z);dulu.copy(kaki);cam.getWorldDirection(arah);yaw=Math.atan2(-arah.x,-arah.z)}
function masuk(){terbuka=false;yaw=rig.rotation.y;pintu.hidden=true;bar.hidden=false;document.documentElement.classList.remove('du-pintu');
 if(pernah){J.perbarui();daftarOrang();return}pernah=true;
 /* tersebar di sekitar titik awal supaya tidak saling menumpuk */
 cam.getWorldPosition(mata);W.pindahkan(...W.dekat(mata.x,mata.z+2.5,Math.random()*2.6));lurus();J.mulai();catat('',matchMedia('(pointer:coarse)').matches?'Stik kiri untuk berjalan, stik kanan untuk menoleh. Tekan Chat untuk menyapa.':'W A S D untuk berjalan, Spasi untuk melompat. Tekan Enter atau tombol Chat untuk menyapa.')}
l('#du-ubah').onclick=bukaPintu;

/* ---------- kamera di belakang avatar ----------
   Rumah sakit menghitung segalanya dari kamera di mata. Kamera hanya digeser sesaat sebelum menggambar, lalu dikembalikan. */
let orang3=LS.get(localStorage,KUNCI+'_kamera')!==0,mundur=0,samping=0,geser=null;const simpan={rp:V(0,0,0),rr:new THREE.Euler(),cp:V(0,0,0),cr:new THREE.Euler()},arah=V(0,0,0);
b('#du-pandang').setAttribute('aria-pressed',orang3);b('#du-pandang').onclick=()=>{orang3=!orang3;LS.set(localStorage,KUNCI+'_kamera',orang3?1:0);b('#du-pandang').setAttribute('aria-pressed',orang3)};
function kembali(){if(!geser)return;geser=null;rig.position.copy(simpan.rp);rig.rotation.copy(simpan.rr);cam.position.copy(simpan.cp);cam.rotation.copy(simpan.cr);rig.updateMatrixWorld(true)}
function pasang(){if(geser||!tujuan)return;simpan.rp.copy(rig.position);simpan.rr.copy(rig.rotation);simpan.cp.copy(cam.position);simpan.cr.copy(cam.rotation);geser=true;const[x,y,z,py,px]=tujuan;rig.position.set(x,y,z);rig.rotation.set(0,py,0);cam.position.set(0,0,0);cam.rotation.set(px,0,0);rig.updateMatrixWorld(true)}
let tujuan=null,dekatWajah=0,serong=0;/* badan diputar sedikit supaya tetap menghadap kamera yang menyamping */
/* tembok dan benda besar menahan kamera: dicari jarak terjauh yang masih bebas dari kepala ke belakang.
   Selama layar diredupkan (lift, pindah lantai) kamera tetap di mata, karena tirai gelapnya berada di sana */
function hitungKamera(dt){tujuan=null;if(XR()||!W.berjalan())return false;if(W.gelap()){mundur=0;return false}
 if(terbuka){/* di layar tegak formulir menempati bagian bawah, jadi avatar digeser ke sepertiga atas */const lebar=tahap.clientWidth>tahap.clientHeight,tg=Math.tan(cam.fov*PI/360),/* memilih kepala: kamera mendekat ke wajah */dk=dekatWajah+=((langkah==='avatar'&&rias.bagian==='kepala'?1:0)-dekatWajah)*(1-Math.exp(-dt*7)),j=(lebar?2.9:3.4/tg)*(1-.52*dk),s=Math.sin(yaw),c=Math.cos(yaw),/* di tengah bidang yang tidak tertutup formulir */g=lebar?j*tg*cam.aspect*(p('form').offsetWidth+16)/tahap.clientWidth:0;serong=Math.atan(g/j);/* depan avatar = -Z diputar yaw */tujuan=[kaki.x-s*j+c*g,kaki.y+(lebar?1.15+.38*dk:1+.5*dk),kaki.z-c*j-s*g,yaw+PI,lebar?-.06:-Math.atan(.56*tg)];return true}
 const diDalam=W.diDalam(mata.x,mata.z),mau=orang3?(diDalam?2.3:3.4):0;cam.getWorldDirection(arah);const px=arah.x,pz=arah.z;let d=0;while(d<mau&&W.lega(mata.x-px*(d+.35),mata.z-pz*(d+.35)))d+=.15;d=Math.min(d,mau);
 mundur=d<mundur?d:mundur+(d-mundur)*(1-Math.exp(-dt*5));if(mundur<.7){/* dari mata sendiri, pandangan ikut naik */if(saya.tinggi>0)tujuan=[mata.x,mata.y+saya.tinggi,mata.z,rig.rotation.y,cam.rotation.x];return false}
 /* sedikit di atas bahu kanan, supaya orang di depan tidak tertutup avatar sendiri */const y=mata.y+.35-arah.y*mundur;let sx=mata.x-px*mundur,sz=mata.z-pz*mundur;if(W.lega(sx-pz*.75,sz+px*.75)){samping+=((cam.aspect<1?.3:.5)-samping)*(1-Math.exp(-dt*5))}else samping=0;sx-=pz*samping;sz+=px*samping;tujuan=[sx,Math.max(kaki.y+.25,diDalam?Math.min(y,kaki.y+2.45):y),sz,rig.rotation.y,cam.rotation.x];return true}
/* ketukan memilih benda menurut kamera yang terlihat, tetapi akibatnya dihitung dari mata */
addEventListener('pointerup',pasang,true);addEventListener('pointerup',kembali);
{const m=K.cfg.modes[W.panel],asli=m.onPick,lihat=m.view;m.onPick=(k,h)=>{kembali();asli(k,h)};
 /* di VR: emote lewat panel. Chat di VR menyusul */
 let menu=false;const tampil=v=>()=>{menu=v;K.go(W.panel)};m.view=()=>{if(terbuka||!XR())return lihat();if(!menu){const v=lihat();return{...v,opts:[...v.opts,{t:'Emote',fn:tampil(true)}]}}
  const L=Object.keys(T.EMOT).filter(e=>e!=='duduk').map(e=>({t:T.EMOT[e].t,fn:()=>emot(e)})),o=[];for(let i=0;i<L.length;i+=2)o.push(L[i+1]?K.row(L[i],L[i+1]):L[i]);return{tag:`Dunia bersama · ${orang.size+1} orang`,title:'Emote',body:[],opts:[...o,{t:'Kembali',fn:tampil(false)}]}}}

/* letak tangan pengguna VR terhadap badannya */
let tanganku=null;const balik=new THREE.Matrix4(),tg=V(0,0,0);
function bacaTangan(){tanganku=null;if(!XR())return;const ss=R.xr.getSession();if(!ss)return;const h=[-.24,.9,-.1,.24,.9,-.1];let ada=false;balik.makeRotationY(-yaw);
 ss.inputSources.forEach((s,i)=>{const c=K.ctrls[i];if(!c||!c.visible||s.handedness==='none')return;tg.setFromMatrixPosition(c.matrixWorld).sub(kaki).applyMatrix4(balik);const k=s.handedness==='left'?0:3;h[k]=bulat(tg.x);h[k+1]=bulat(tg.y);h[k+2]=bulat(tg.z);ada=true});if(ada)tanganku=h}

/* ---------- tiap frame ---------- */
const putar=(a,z,k)=>a+Math.atan2(Math.sin(z-a),Math.cos(z-a))*k,asli=K.cfg.update;
K.cfg.update=(dt,t)=>{kembali();asli(dt,t);rig.updateMatrixWorld(true);cam.getWorldPosition(mata);
 if(W.berjalan())kaki.set(mata.x,rig.position.y,mata.z);
 const dx=kaki.x-dulu.x,dz=kaki.z-dulu.z,j=Math.hypot(dx,dz);dulu.copy(kaki);const v=j>1.2?0:j/Math.max(dt,.001);laju+=(v-laju)*Math.min(1,dt*12);
 cam.getWorldDirection(arah);const pandang=Math.atan2(-arah.x,-arah.z);
 if(!terbuka)yaw=XR()||!orang3?putar(yaw,pandang,1-Math.exp(-dt*12)):v>.4?putar(yaw,Math.atan2(-dx,-dz),1-Math.exp(-dt*12)):yaw;
 bacaTangan();const tampak=hitungKamera(dt);
 for(const o of orang.values()){const d=o.d,sama=d&&d[4]>=0&&W.terlihat(d[4],d[5]);
  if(d){const k=1-Math.exp(-dt*9),x=o.p.x,z=o.p.z;o.p.x+=(d[0]-x)*k;o.p.y+=(d[1]-o.p.y)*k;o.p.z+=(d[2]-z)*k;o.yaw=putar(o.yaw,d[3],k);const w=Math.hypot(o.p.x-x,o.p.z-z)/Math.max(dt,.001);o.laju+=(w-o.laju)*Math.min(1,dt*8)}
  o.A.g.visible=!!sama;o.A.g.position.copy(o.p);o.A.g.rotation.y=o.yaw}
 saya.g.visible=tampak;saya.g.position.copy(kaki);saya.g.rotation.y=terbuka?yaw-serong+putaran:yaw;
 pasang();saya.gerak(dt,terbuka?0:laju,cam);for(const o of orang.values())o.A.gerak(dt,o.laju,cam)};
K.hooks.push(kembali);

window.__DU={J,orang,emot,hampiri,saya,aku,kaki,get siap(){return siap},get geser(){return geser},masukUji(n,a){aku.n=n;if(a){aku.a=a;saya.bentuk(a)}masuk()}};
bukaPintu();saya.mainkan('lambai');daftarOrang();
})();
