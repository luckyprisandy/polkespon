/* AVATAR Virtual Hospital · A01 — enam kamera, jalan kaki, pintu, dan angka performa. Memakai vrkit.js apa adanya. */
(function(){
const VH=window.VH,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const TAMPAK={perspektif:{t:'Perspektif',p:[30,4,88],l:[2,10,6],f:46},depan:{t:'Depan',p:[0,16,150],l:[0,9,0],f:27},kanan:{t:'Kanan',p:[150,26,3],l:[0,8,3],f:27},kiri:{t:'Kiri',p:[-150,26,3],l:[0,8,3],f:27},belakang:{t:'Belakang',p:[0,30,-150],l:[0,8,0],f:27},atas:{t:'Atas',p:[0,190,30],l:[0,0,9],f:38},jalan:{t:'Jalan kaki'},lobi:{t:'Lobi'},igd:{t:'IGD'},poli:{t:'Poliklinik'},lab:{t:'Lab dan radiologi'},farmasi:{t:'Farmasi dan hemodialisis'}};
/* perangkat tanpa WebGL: beri keterangan, bukan layar kosong */
const henti=(t,ulang)=>{const d=document.createElement('div');d.id='a01-henti';d.setAttribute('role','alert');d.innerHTML='<div><p></p>'+(ulang?'<button onclick="location.reload()">Muat ulang</button> ':'')+'<a href="index.html">Kembali ke Menu AVATAR</a></div>';d.querySelector('p').textContent=t;document.body.appendChild(d)};
{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');if(!g){henti('Perangkat atau browser ini tidak mendukung tampilan 3D (WebGL).');return}const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
const K=VRKit.create({xrScale:1,id:'a01-hospital',title:'AVATAR Virtual Hospital',short:'AVATAR Virtual Hospital',subtitle:'Eksterior dan lantai 1 · dalam pengembangan',tag:'A01',intro:'Eksterior rumah sakit.',accent:'#006b68',menu:[],quiz:[],world:true,env:false,pedestal:false,rotate:false,bg:0xbfe0f2,update:dt=>update(dt),
 modes:{a01:{pick:true,explode:false,view:()=>view(),onPick:(k,h)=>onPick(k,h)}}});
const {S,cam,rig,R}=K,XR=()=>R.xr.isPresenting;
R.domElement.addEventListener('webglcontextlost',()=>henti('Tampilan 3D terhenti karena memori grafis habis.',true));
cam.near=.08;cam.far=600;S.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='CircleGeometry')o.visible=false});if(K.logo3d)K.logo3d.visible=false;K.panel.material.depthTest=false;K.panel.renderOrder=50;
VH.bangun(S);VH.pasangCahaya();
/* langit dan kabut jarak jauh */
S.fog=new THREE.Fog(VH.lin(0xd8eaf2),150,410);
VH.LANGIT.repeat.set(2,1);const langit=new THREE.Mesh(new THREE.SphereGeometry(440,32,12,0,PI*2,0,PI/2+.02),new THREE.MeshBasicMaterial({map:VH.LANGIT,side:THREE.BackSide,fog:false,depthWrite:false}));langit.renderOrder=4.5;S.add(langit);
/* bidang ketuk untuk berpindah */
const lantai=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshBasicMaterial({visible:false}));lantai.rotation.x=-PI/2;lantai.position.y=.05;S.add(lantai);K.pick(lantai,'tanah');
/* pintu ke bagian yang belum dibangun: bisa dipilih, hanya memberi keterangan */
const NAMA={lift:'Lift',servis:'Akses servis dan basement',courtyard:'Pintu courtyard'};let pesan='',jeda=0;
let bidangServis;for(const k in NAMA){const a=VH.ANCHOR[k].p,m=new THREE.Mesh(new THREE.BoxGeometry(...(k==='lift'?[9.4,4,.4]:[5.4,4.2,.6])),lantai.material);m.position.set(a[0],2.1,a[2]);S.add(m);K.pick(m,'pintu:'+k);if(k==='servis')bidangServis=m}
/* papan masuk ke modul AVATAR yang sudah ada: dipilih dulu, baru dibuka */
/* bidang pilih alat hanya aktif di ruangan tempat pengunjung berdiri, supaya tidak terpilih dari balik dinding */
const didalam=(q,x,z)=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3],bidangAlat=[];
(VH.KETERANGAN||[]).forEach((o,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...o.u),lantai.material);m.position.set(...o.p);S.add(m);K.pick(m,'alat:'+i);bidangAlat.push([m,o.p[1],o.q||Object.values(VH.ALAT_BAGIAN).find(q=>didalam(q,o.p[0],o.p[2]))])});
const pintu=VH.PINTU.map(p=>({...p,buka:0,daun:VH.buatPintu(p)}));for(const p of pintu)p.daun.forEach(g=>S.add(g));const [pLab,pFar]=pintu;
let modul=null;for(const o of VH.PAPAN_MODUL||[]){const m=new THREE.Mesh(new THREE.BoxGeometry(...o.u),lantai.material);m.position.set(...o.p);S.add(m);K.pick(m,'modul:'+o.f)}
const keluarKe=f=>{const s=XR()&&R.xr.getSession(),ke=()=>location.href=f;s?s.end().then(ke,ke):ke()};
/* titik mulai di dalam gedung: x, z, arah */
const DALAM={lobi:[8,25.4,0],igd:[-18.6,21.5,PI/2],poli:[18.8,1,-PI/2],lab:[-23,-6.4,0],farmasi:[27.7,-6.4,0]};
let kini='perspektif',fov=46,panel=false;const kep=V(0,0,0),arah=V(0,0,0);
const boleh=(x,z)=>Math.abs(x)<73&&Math.abs(z)<73&&!VH.halangan.some(o=>x>o[0]-.35&&x<o[1]+.35&&z>o[2]-.35&&z<o[3]+.35);
function hadap(p,l){const d=V(l[0]-p[0],l[1]-p[1],l[2]-p[2]);rig.rotation.y=Math.atan2(-d.x,-d.z);cam.rotation.set(Math.atan2(d.y,Math.hypot(d.x,d.z)),0,0)}
function tampak(k){kini=k;const t=TAMPAK[k];if(k==='jalan'||DALAM[k]||XR()){fov=70;const d=DALAM[k]||[0,62,0];rig.position.set(d[0],VH.tinggi(d[0],d[1]),d[1]);cam.position.set(0,1.6,0);rig.rotation.y=d[2];if(!XR())cam.rotation.set(.1,0,0)}else{const j=Math.max(1,1.5/cam.aspect),q=Math.min(1.35,j);fov=Math.atan(Math.tan(t.f*PI/360)*q)*360/PI;const m=Math.pow(j/q,.96),p=t.p.map((v,i)=>i===1&&k!=='atas'?v:t.l[i]+(v-t.l[i])*m);cam.position.set(0,0,0);rig.position.set(...p);hadap(p,t.l)}tombol()}
const jalanKah=()=>kini==='jalan'||!!DALAM[kini];
/* ketinggian lantai mengikuti posisi: halaman 0, lobi 0,15 */
const pijak=()=>{cam.getWorldPosition(kep);rig.position.y=VH.tinggi(kep.x,kep.z)};
const klik=(x,z)=>{cam.getWorldPosition(kep);if(boleh(x,z)){rig.position.x+=x-kep.x;rig.position.z+=z-kep.z;pijak()}};
function onPick(k,h){if(k.startsWith('modul:')){if(!jalanKah()&&!XR())return;modul=VH.PAPAN_MODUL.find(o=>o.f===k.slice(6));pesan='Modul dipilih: '+modul.t+'.';jeda=12;kabar.textContent=modul.t;const a=document.createElement('a');a.href=modul.f;a.textContent='Buka modul';kabar.appendChild(a);kabar.hidden=false;if(XR())K.go('a01');return}if(k.startsWith('alat:')){if(!jalanKah()&&!XR())return;modul=null;pesan=VH.KETERANGAN[+k.slice(5)].t;jeda=12;kabar.textContent=pesan;kabar.hidden=false;if(XR())K.go('a01');return}if(k.startsWith('pintu:')){if(!jalanKah()&&!XR())return;modul=null;pesan=NAMA[k.slice(6)]+' belum tersedia. Dibangun pada tahap berikutnya.';jeda=5;kabar.textContent=pesan;kabar.hidden=false;if(XR())K.go('a01');return}if(k==='tanah'&&(jalanKah()||XR()))klik(h.point.x,h.point.z)}
function langkah(dx,dz){cam.getWorldPosition(kep);const x=kep.x,z=kep.z;if(boleh(x+dx,z+dz)){rig.position.x+=dx;rig.position.z+=dz}else if(boleh(x+dx,z))rig.position.x+=dx;else if(boleh(x,z+dz))rig.position.z+=dz;rig.updateMatrixWorld(true);pijak()}
const maju=(f,s)=>{cam.getWorldDirection(arah);arah.y=0;arah.normalize();langkah(arah.x*f-arah.z*s,arah.z*f+arah.x*s)};
K.walk=d=>{if(jalanKah())for(let i=0;i<4;i++)maju(d*.25,0)};
const tk={};const isi=e=>/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'');addEventListener('keydown',e=>{if(isi(e))return;tk[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});addEventListener('keyup',e=>{tk[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in tk)tk[k]=0});
/* pengukur kelancaran: mencatat jarak antar-frame selama 20 detik, lalu menggambar panel satu kali saja */
let ukur=null,hasil='';const mulaiUkur=()=>{hasil='Mengukur 20 detik. Berjalanlah dan lihat sekeliling.';ukur=[];K.go('a01')};
function catat(){const w=performance.now();if(!ukur)return;if(ukur.t)ukur.push(w-ukur.t);ukur.t=w;ukur.m=ukur.m||w;if(w-ukur.m<20000)return;const s=ukur.slice(5).sort((a,b)=>a-b),r=s.reduce((a,b)=>a+b,0)/s.length,p=s[Math.floor(s.length*.95)];ukur=null;const f=v=>v.toFixed(1).replace('.',',');hasil=`Rata-rata ${Math.round(1000/r)} fps. 95% frame selesai dalam ${f(p)} ms, terlama ${f(s[s.length-1])} ms.`;VH.hasilUkur=hasil;K.go('a01')}
function view(){return{tag:'Dalam pengembangan',title:'AVATAR Virtual Hospital',body:[pesan||'Rumah sakit pendidikan virtual, 5 lantai. Yang sudah dibuka: lobi, IGD, Poliklinik, lab dan radiologi, serta farmasi dan hemodialisis.','Arahkan ke tanah lalu tekan pelatuk untuk berpindah.',...(hasil?[hasil]:[])],opts:[...(modul?[{t:'Buka: '+modul.t,fn:()=>keluarKe(modul.f)}]:[]),{t:'Masuk ke lobi',fn:()=>tampak('lobi')},{t:'Masuk ke IGD',fn:()=>tampak('igd')},{t:'Masuk ke Poliklinik',fn:()=>tampak('poli')},{t:'Masuk ke Lab dan radiologi',fn:()=>tampak('lab')},{t:'Masuk ke Farmasi dan hemodialisis',fn:()=>tampak('farmasi')},{t:'Kembali ke halaman depan',fn:()=>tampak('jalan')},{t:'Ukur kelancaran (20 detik)',fn:mulaiUkur},{t:'Kembali ke Menu AVATAR',fn:()=>keluarKe('index.html')}]}}
K.placeUI=paksa=>{const p=K.panel;if(!p||K.panelGrabbing()||!XR())return;cam.getWorldPosition(kep);cam.getWorldDirection(arah);const y=Math.atan2(-arah.x,-arah.z);const w=kep.clone().add(V(.6,-.32,-1.2).applyAxisAngle(V(0,1,0),y));paksa?p.position.copy(w):p.position.lerp(w,.06);p.lookAt(kep)};
/* tombol tampak */
const ui=document.createElement('div');ui.id='a01-ui';ui.innerHTML='<div id="a01-tampak" role="group" aria-label="Pilih tampak">'+Object.keys(TAMPAK).map(k=>`<button data-k="${k}">${TAMPAK[k].t}</button>`).join('')+'</div><p id="a01-info"></p><p id="a01-kabar" role="status" hidden></p>';document.getElementById('vk-stage').appendChild(ui);
ui.querySelectorAll('button').forEach(b=>b.onclick=()=>tampak(b.dataset.k));const info=ui.querySelector('#a01-info'),kabar=ui.querySelector('#a01-kabar');addEventListener('resize',()=>{if(!XR()&&!jalanKah())tampak(kini)});function tombol(){ui.querySelectorAll('button').forEach(b=>{const ya=b.dataset.k===kini,w=b.parentNode;b.setAttribute('aria-pressed',ya);if(ya)w.scrollLeft=b.offsetLeft-(w.clientWidth-b.offsetWidth)/2})}
const tip=document.getElementById('vk-tip');if(tip)tip.style.display='none';
let snap=0,tik=0,acc=0,n=0;
/* yang tidak mungkin terlihat tidak digambar: ruang dalam yang jauh, alat di ruangan lain, dan bagian gedung yang tertutup dinding */
const RUANG_DALAM={igd:[-38,-15.8,-5,27.4],poli:[15.8,38,-5,28.4]};
const jarak=q=>Math.hypot(Math.max(q[0]-kep.x,0,kep.x-q[1]),kep.y-1.6,Math.max(q[2]-kep.z,0,kep.z-q[3])),atur=(k,v)=>{VH.zona[k].visible=v};
function pilihZona(){cam.getWorldPosition(kep);const x=kep.x,z=kep.z,dalam=VH.tinggi(x,z)>0,diLab=dalam&&VH.diLab(x,z),diFar=dalam&&VH.diFarmasi(x,z),belakang=diLab||diFar,diIgd=dalam&&!diLab&&x<-17.5,diPoli=dalam&&!diFar&&x>17.5,batas=!dalam?18:Math.abs(x)<16&&z<6?36:27;
 atur('igd',belakang?diLab&&pLab.buka>0:jarak(RUANG_DALAM.igd)<batas);atur('poli',belakang?diFar&&pFar.buka>0:jarak(RUANG_DALAM.poli)<batas);atur('lab',diLab||diIgd&&pLab.buka>0);atur('farmasi',diFar||diPoli&&pFar.buka>0);
 for(const k in VH.ALAT_BAGIAN){const induk=VH.zona[k.split('-')[0]].visible,d=jarak(VH.ALAT_BAGIAN[k]),dekat=d<(k==='igd-tengah'?18:diIgd&&k.startsWith('igd')?14:dalam?10:5);atur(k,induk&&dekat&&!(diPoli&&(k==='farmasi-gudang'||k==='farmasi-racik')));if(VH.zona[k+'-jauh'])atur(k+'-jauh',induk&&!dekat&&(dalam||k==='igd-selatan'||k==='igd-tengah'))}
 atur('sayap-timur',!belakang&&!(dalam&&x<-18));atur('sayap-barat',!belakang&&!(dalam&&x>18));atur('hub',!belakang);atur('kawasan',!belakang||diFar&&pFar.buka>0);if(bidangServis)bidangServis.position.y=belakang?-50:2.1;for(const[m,y,q]of bidangAlat)m.position.y=didalam(q,x,z)?y:-50;for(const g of pLab.daun)g.visible=diLab||diIgd;for(const g of pFar.daun)g.visible=diFar||diPoli}
/* pintu geser otomatis membuka bila pengunjung kurang dari 4 m */
function gerakPintu(dt){for(const p of pintu){const mau=Math.hypot(kep.x-p.x,kep.z-p.z)<4;p.buka=Math.max(0,Math.min(1,p.buka+(mau?dt:-dt)/.6));const e=p.buka*p.buka*(3-2*p.buka);for(const g of p.daun)g.position.x=g.userData.s*p.lebar*e}}
function update(dt){pilihZona();gerakPintu(dt);catat();K.panel.visible=XR();if(!XR()&&(cam.fov!==fov||cam.far!==600)){cam.far=600;cam.fov=fov;cam.updateProjectionMatrix()}
 if(XR()){const ss=R.xr.getSession();if(ss)for(const i of ss.inputSources){const g=i.gamepad;if(!g||g.axes.length<4)continue;const x=g.axes[2],y=g.axes[3];if(i.handedness==='left'&&Math.hypot(x,y)>.2)maju(-y*2*dt,x*2*dt);if(i.handedness==='right'){snap-=dt;if(Math.abs(x)>.7&&snap<=0){snap=.35;cam.getWorldPosition(kep);const a=kep.clone();rig.rotation.y-=Math.sign(x)*PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=a.x-kep.x;rig.position.z+=a.z-kep.z}}}}
 else if(jalanKah()){const v=(tk.shift?7:3)*dt,f=(tk.w||tk.arrowup?1:0)-(tk.s||tk.arrowdown?1:0),b=(tk.a||tk.arrowleft?1:0)-(tk.d||tk.arrowright?1:0);if(f)maju(f*v,0);if(b)rig.rotation.y+=b*1.5*dt}
 if(jeda>0&&(jeda-=dt)<=0){kabar.hidden=true;pesan='';modul=null;if(XR())K.go('a01')}
 K.placeUI(false);acc+=dt;n++;if((tik+=dt)>.5){const r=R.info.render;info.textContent=`${r.triangles.toLocaleString('id-ID')} segitiga · ${r.calls} draw call · ${Math.round(n/acc)} fps di perangkat ini`+(jalanKah()?' · W A S D untuk jalan, seret untuk menoleh, ketuk tanah untuk pindah':'');tik=acc=n=0}}
R.xr.addEventListener('sessionstart',()=>setTimeout(()=>{const s=R.xr.getSession(),l=s&&s.renderState.baseLayer;if(l&&'fixedFoveation' in l)l.fixedFoveation=.6; /* tepi pandangan digambar lebih kasar */tampak('jalan');K.placeUI(true)},120));R.xr.addEventListener('sessionend',()=>setTimeout(()=>tampak('jalan'),120));
K.start();K.go('a01');rig.rotation.order='YXZ';tampak(TAMPAK[new URLSearchParams(location.search).get('tampak')]?new URLSearchParams(location.search).get('tampak'):'perspektif');
window.__A01={pilihZona,gerakPintu,mulaiUkur,K,VH,tampak,boleh,klik};
})();
