/* AVATAR · Dunia bersama — meja rias: memilih tampilan avatar. Setiap pilihan bentuk ditunjukkan dengan gambar avatar pengguna sendiri.
   Tidak tahu apa-apa tentang identitas dan jaringan.
   const M=AVATARRias.buat({R,wadah,aku,berubah}); aku.a = tampilan, aku.g = gender sudah dipilih; berubah(bagian) dipanggil sesudah aku berubah. */
(function(){
const T=AVATARTubuh,P=T.PILIHAN,hex=c=>'#'+c.toString(16).padStart(6,'0');
const NAMA_WARNA={0:['terang','kuning langsat','sawo matang','cokelat','cokelat tua'],2:['hitam','cokelat','putih','hijau','biru tua','merah muda'],4:['putih','biru gelap','hijau','khaki','abu-abu']};
const PENUTUP={2:'kerudung',3:'topi'};
/* i = urutan di PILIHAN; bidik = [tinggi titik tengah, lebar bidang] untuk gambar kecilnya */
const BAGIAN={badan:{t:'Badan',isi:[{i:5,bidik:[1.18,1.3]},{i:0}]},kepala:{t:'Kepala',isi:[{i:1,bidik:[1.5,.66]},{i:2}]},baju:{t:'Baju',isi:[{i:3,bidik:[1.06,.92]},{i:4}]}};

function pemotret(R){
 const U=224,S=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,10),model=T.buat([0,0,0,0,0,0]),rt=new THREE.WebGLRenderTarget(U,U),px=new Uint8Array(U*U*4),simpan=new Map(),warna=new THREE.Color();
 rt.texture.encoding=THREE.sRGBEncoding;S.add(new THREE.HemisphereLight(0xffffff,0xb9c6c4,.85));const l=new THREE.DirectionalLight(0xffffff,.45);l.position.set(-1.5,2.5,-3);S.add(l);S.add(model.g);for(let i=0;i<20;i++)model.gerak(.1,0);
 return(a,[y,lebar])=>{const kunci=a.join()+'/'+y;let c=simpan.get(kunci);if(c)return c;
  model.bentuk(a);model.gerak(.001,0);cam.left=-lebar/2;cam.right=lebar/2;cam.top=lebar/2;cam.bottom=-lebar/2;cam.position.set(-.9,y+.12,-3);cam.lookAt(0,y,0);cam.updateProjectionMatrix();
  const lama=R.getRenderTarget(),al=R.getClearAlpha();R.getClearColor(warna);R.setClearColor(0xdcebe9,1);R.setRenderTarget(rt);R.clear();R.render(S,cam);R.readRenderTargetPixels(rt,0,0,U,U,px);R.setRenderTarget(lama);R.setClearColor(warna,al);
  c=document.createElement('canvas');c.width=c.height=U;const g=c.getContext('2d'),d=g.createImageData(U,U);for(let b=0;b<U;b++)d.data.set(px.subarray((U-1-b)*U*4,(U-b)*U*4),b*U*4);g.putImageData(d,0,0);
  if(simpan.size>80)simpan.clear();simpan.set(kunci,c);return c}}

function buat({R,wadah,aku,berubah}){
 const potret=pemotret(R);let bagian='badan';
 function pilih(i,k){aku.a=dengan(i,k);if(i===5)aku.g=true;gambar();berubah(bagian)}
 /* tampilan sesudah pilihan ke-i menjadi k. Warna kerudung atau topi tidak ikut terbawa menjadi warna rambut */
 function dengan(i,k){let a=aku.a.slice();a[i]=k;if(i===5&&k!==aku.a[5])a=sesuaikan(a);if(!T.penutup(a[1])&&T.penutup(aku.a[1])&&a[2]>1)a[2]=0;return a}
 /* penutup kepala mengikuti pilihan yang ditawarkan untuk gendernya */
 function sesuaikan(a){a=a.slice();const u=P[1].untuk[a[5]];if(!u.includes(a[1])||a[5]===1&&a[1]===0)a[1]=u[0];return a}
 function gambar(){const f=wadah.contains(document.activeElement)&&document.activeElement.dataset.f;wadah.innerHTML='';
  const tab=document.createElement('div');tab.className='du-tab';tab.setAttribute('role','group');tab.setAttribute('aria-label','Bagian avatar');wadah.appendChild(tab);
  for(const k in BAGIAN){const b=document.createElement('button');b.type='button';b.textContent=BAGIAN[k].t;b.dataset.f='tab'+k;b.setAttribute('aria-pressed',k===bagian);b.onclick=()=>buka(k);tab.appendChild(b)}
  for(const{i,bidik}of BAGIAN[bagian].isi){const q=P[i],s=document.createElement('fieldset'),l=document.createElement('legend');l.textContent=i===2?'Warna '+(PENUTUP[aku.a[1]]||'rambut'):i===4?'Warna bawahan':q.t;s.appendChild(l);if(bidik)s.className='kartu k'+i;
   (q.untuk?q.untuk[aku.a[5]]:(q.warna||q.nama).map((_,k)=>k)).forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.f=i+'-'+k;b.setAttribute('aria-pressed',aku.a[i]===k&&(i!==5||aku.g));
    if(bidik){const a=dengan(i,k),c=document.createElement('canvas'),o=potret(a,bidik);c.width=c.height=o.width;c.getContext('2d').drawImage(o,0,0);c.setAttribute('aria-hidden','true');const n=document.createElement('span');n.textContent=q.nama[k];b.append(c,n)}
    else{b.className='warna';b.style.background=hex(q.warna[k]);b.title=NAMA_WARNA[i][k];b.setAttribute('aria-label',l.textContent+' '+NAMA_WARNA[i][k])}
    b.onclick=()=>pilih(i,k);s.appendChild(b)});wadah.appendChild(s)}
  if(f){const z=wadah.querySelector(`[data-f="${f}"]`);z&&z.focus({preventScroll:true})}}
 function buka(k){bagian=k;gambar();berubah(k)}
 return{gambar,buka,get bagian(){return bagian}}}
window.AVATARRias={buat};
})();
