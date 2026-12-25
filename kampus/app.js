/* AVATAR · Kampus A — kamera udara, jalan kaki, nama gedung, kontrol HP, dan VR. Memakai vrkit.js apa adanya. */
(function(){
const KA=window.KA,{X,Z}=KA,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const henti=t=>{const d=document.createElement('div');d.id='ka-henti';d.setAttribute('role','alert');d.innerHTML='<div><p></p><a href="index.html">Kembali ke Menu AVATAR</a></div>';d.querySelector('p').textContent=t;document.body.appendChild(d)};
{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');if(!g){henti('Perangkat atau browser ini tidak mendukung tampilan 3D (WebGL).');return}const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
const K=VRKit.create({xrScale:1,id:'kampus-a',title:'Kampus A Poltekkes Pontianak',short:'Kampus A',subtitle:'Model 3D dari masterplan 23.10.2026',tag:'Kampus A',intro:'',accent:'#006b68',menu:[],quiz:[],world:true,env:false,pedestal:false,rotate:false,bg:0xdcebf1,update:dt=>update(dt),
 modes:{ka:{pick:true,explode:false,view:()=>panelVR(),onPick:(k,h)=>pilih(k,h)}}});
const{S,cam,rig,R}=K,XR=()=>R.xr.isPresenting,HP=matchMedia('(pointer:coarse)').matches||/OculusBrowser|Quest/.test(navigator.userAgent);
R.domElement.addEventListener('webglcontextlost',()=>henti('Tampilan 3D terhenti karena memori grafis habis. Muat ulang halaman ini.'));
S.children.forEach(o=>{if(o.isLight||o.isMesh&&o.geometry.type==='CircleGeometry')o.visible=false});if(K.logo3d)K.logo3d.visible=false;K.panel.material.depthTest=false;K.panel.renderOrder=50;

/* ---------- pemandangan ---------- */
KA.gedung();KA.kawasan();KA.tanam();const kampus=KA.rakit(S);
/* kabut dan latar tidak melewati pengodean sRGB, jadi warnanya tidak dilinearkan */
S.background=new THREE.Color(0xdcebf1);S.fog=new THREE.Fog(0xdcebf1,190,560);
S.add(new THREE.HemisphereLight(KA.lin(0xe4f0fa),KA.lin(0xa49a86),.72));
const surya=new THREE.DirectionalLight(KA.lin(0xfff1dc),.92);surya.position.set(-95,150,105);surya.target.position.set(0,0,0);surya.castShadow=true;
/* bayangan dihitung satu kali saja, karena semua benda diam */
{const s=surya.shadow,c=s.camera,n=Math.min(HP?2048:4096,R.capabilities.maxTextureSize);s.mapSize.set(n,n);c.left=-128;c.right=128;c.top=118;c.bottom=-118;c.near=20;c.far=400;s.bias=-.0006;s.normalBias=HP?.12:.06}
S.add(surya,surya.target);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
const langit=new THREE.Mesh(new THREE.SphereGeometry(560,32,16),new THREE.MeshBasicMaterial({map:KA.LANGIT,side:THREE.BackSide,fog:false,depthWrite:false}));langit.renderOrder=0;S.add(langit);

/* ---------- nama gedung dan bidang pilih ---------- */
const gaib=new THREE.MeshBasicMaterial({visible:false}),KOTAK={1:[1253,1607,1155,1350,20],2:[404,743,1153,1335,9],3:[1262,1602,845,1040,20],4:[902,1088,1028,1138,8],5:[1231,1630,360,540,30],6:[798,1192,360,535,30],7:[1025,1150,525,650,12],8:[388,738,372,540,36],9:[401,736,862,1048,25],10:[570,705,540,816,.5],11:[1272,1401,540,816,.5],12:[903,1088,670,1006,.5],13:[858,1133,1140,1316,.5],14:[405,580,207,283,4]};
const tambahKotak=(n,[a,b,c,d,t])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(X(b)-X(a),t,Z(d)-Z(c)),gaib);m.position.set((X(a)+X(b))/2,t/2,(Z(c)+Z(d))/2);S.add(m);K.pick(m,'g:'+n)};
for(const n in KOTAK)tambahKotak(n,KOTAK[n]);tambahKotak(5,[1400,1630,540,818,30]);tambahKotak(8,[388,568,540,818,36]);
const tanah=new THREE.Mesh(new THREE.PlaneGeometry(400,400),gaib);tanah.rotation.x=-PI/2;tanah.position.y=.05;S.add(tanah);K.pick(tanah,'tanah');
let nama=true;const LABEL=KA.DATA.map(d=>{const c=document.createElement('canvas'),g=c.getContext('2d'),f='700 44px Inter,Arial,sans-serif';g.font=f;const w=Math.ceil(g.measureText(d.t).width)+110;c.width=w;c.height=72;
 g.fillStyle='rgba(8,44,44,.9)';g.beginPath();g.roundRect?g.roundRect(0,0,w,72,36):g.rect(0,0,w,72);g.fill();g.fillStyle='#c6dc1d';g.beginPath();g.arc(36,36,28,0,7);g.fill();g.font='700 34px Inter,Arial,sans-serif';g.fillStyle='#0a3232';g.textAlign='center';g.textBaseline='middle';g.fillText(d.n,36,38);g.font=f;g.fillStyle='#fff';g.textAlign='left';g.fillText(d.t,76,39);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false,depthTest:false,transparent:true}));s.position.set(...d.p);s.userData.r=w/72;s.renderOrder=20;S.add(s);return s});

/* ---------- kamera udara: memutari satu titik. Seret untuk memutar, gulir atau cubit untuk mendekat ---------- */
const UDARA={baratdaya:{t:'Dari barat daya',y:-.62,p:-.52,j:205,l:[0,6,8]},depan:{t:'Dari depan',y:0,p:-.56,j:195,l:[0,4,12]},tenggara:{t:'Dari tenggara',y:.62,p:-.52,j:205,l:[0,6,8]},timurlaut:{t:'Dari timur laut',y:2.45,p:-.55,j:215,l:[0,4,4]},baratlaut:{t:'Dari barat laut',y:-2.45,p:-.55,j:215,l:[0,4,4]},atas:{t:'Tepat dari atas',y:0,p:-1.2,j:215,l:[0,0,0]}};
const GERBANG={t:'Gerbang utama barat',d:[X(750),Z(1512),-.32]};
let mode='udara',kini='baratdaya',jarak=205,titik=V(0,6,8),fov=45;const kep=V(0,0,0),arah=V(0,0,0);
let tinggiKini=0;
function udara(k){tutupDalam();const u=UDARA[k];mode='udara';kini=k;jarak=u.j;titik.set(...u.l);rig.rotation.set(0,u.y,0);cam.position.set(0,0,0);cam.rotation.set(u.p,0,0);pesan(null);tombol();orbit()}
/* layar tegak mendapat jarak lebih jauh supaya seluruh kampus tetap terlihat */
const faktor=()=>Math.max(1,1.12/cam.aspect);
function orbit(){const kb=jarak*faktor();S.fog.near=Math.max(190,kb*1.05);S.fog.far=S.fog.near+370;cam.rotation.x=Math.max(-1.45,Math.min(-.06,cam.rotation.x));const p=cam.rotation.x,y=rig.rotation.y,j=jarak*faktor();rig.position.set(titik.x+Math.sin(y)*Math.cos(p)*j,Math.max(2,titik.y-Math.sin(p)*j),titik.z+Math.cos(y)*Math.cos(p)*j)}
const dekatkan=f=>{jarak=Math.max(28,Math.min(300,jarak*f))};

/* ---------- berjalan ---------- */
const T=KA.TANGGA,P=KA.PERPUS,diTangga=(x,z)=>x>=T.a&&x<=T.b+.6&&z>T.z0+.3&&z<T.z1-.3,cincin=(x,z)=>{const r=Math.hypot(x-P.x,z-P.z);return r>P.r0+.2&&r<P.r1-.2};
function tinggi(x,z){{const t=KA.diTribun(x,z);if(t>=0)return .14+t*.42}if(diTangga(x,z)&&(tinggiKini>1||x<T.a+4.5))return Math.max(.14,Math.min(T.y,T.y*(x-T.a)/(T.b-T.a)));if(tinggiKini>2.5&&cincin(x,z))return P.y;return KA.pulau.some(q=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])?.14:0}
const dalamBatas=(x,z)=>{const B=KA.BATAS;let d=false;for(let i=0,j=B.length-1;i<B.length;j=i++){const[a,b]=B[i],[c,e]=B[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d};
function boleh(x,z){if(tinggiKini>1&&KA.diTribun(kep.x,kep.z)<0)return diTangga(x,z)||tinggiKini>2.5&&cincin(x,z);
 if(z>Z(1497)?z>Z(1540)||Math.abs(x)>95:!dalamBatas(x,z))return false;
 if(Math.hypot(x-P.x,z-P.z)<P.r0+.3)return false;if(x>T.a+1&&x<T.b+1&&z>T.z0-.3&&z<T.z1+.3)return diTangga(x,z)&&x<T.a+4.5;
 const r=.3;return!KA.halangan.some(o=>x>o[0]-r&&x<o[1]+r&&z>o[2]-r&&z<o[3]+r)}
const pijak=()=>{if(dl){pijakDalam();return}cam.getWorldPosition(kep);tinggiKini=tinggi(kep.x,kep.z);rig.position.y=tinggiKini};
function langkah(dx,dz){if(dl){langkahDalam(dx,dz);return}cam.getWorldPosition(kep);const x=kep.x,z=kep.z;if(cobaMasuk(x,z,dx,dz))return;if(boleh(x+dx,z+dz)){rig.position.x+=dx;rig.position.z+=dz}else if(boleh(x+dx,z))rig.position.x+=dx;else if(boleh(x,z+dz))rig.position.z+=dz;rig.updateMatrixWorld(true);pijak()}
function maju(f,s){cam.getWorldDirection(arah);arah.y=0;if(arah.lengthSq()<1e-6)return;arah.normalize();const n=Math.max(1,Math.ceil(Math.hypot(f,s)/.2));for(let i=0;i<n;i++)langkah((arah.x*f-arah.z*s)/n,(arah.z*f+arah.x*s)/n)}
/* cari titik kosong terdekat, supaya tujuan tidak jatuh di dalam semak atau mobil */
function kosong(x,z){for(let r=0;r<9;r+=.6)for(let i=0;i<12;i++){const a=i/12*2*PI,q=x+Math.sin(a)*r,w=z+Math.cos(a)*r;if(boleh(q,w))return[q,w]}return[x,z]}
/* ---------- di dalam gedung ---------- */
/* dl = lantai yang sedang dikunjungi, atau null bila di luar */
let dl=null;const ARAH={s:[0,1],u:[0,-1],t:[1,0],b:[-1,0]},TETANGGA={5:[6],6:[5,7],7:[6]},puntir=n=>Math.atan2(-n[0],-n[1]);
const pindahkan=(x,z)=>{rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=x-kep.x;rig.position.z+=z-kep.z;rig.updateMatrixWorld(true)};
/* putar badan sehingga pandangan menghadap yaw */
const hadap=y=>{if(XR()){cam.getWorldDirection(arah);rig.rotation.y+=y-Math.atan2(-arah.x,-arah.z)}else{rig.rotation.set(0,y,0);cam.rotation.set(0,0,0)}};
function pijakDalam(){cam.getWorldPosition(kep);rig.position.y=dl.y+KA.tinggiDalam(dl,kep.x,kep.z);rig.updateMatrixWorld(true)}
/* perpustakaan digambar tiga lantai sekaligus karena tangga spiralnya terbuka */
function tampak(f,v){f.G.visible=v;if(f.g===7)for(let l=1;l<=KA.jumlahLantai(7);l++)KA.lantaiDalam(7,l,S).G.visible=v}
function tampilLantai(g,l){const f=KA.lantaiDalam(g,l,S);if(dl&&dl!==f&&!(g===7&&dl.g===7))tampak(dl,false);tampak(f,true);dl=f;KA.sembunyi(g*10+l);tanah.position.y=f.y+.01;if(mode!=='dalam'){mode='dalam';fov=70;S.fog.near=190;S.fog.far=560}kini=String(g);isiDaftar();tombol();return f}
function tutupDalam(){if(!dl)return;tampak(dl,false);dl=null;KA.sembunyi(0);tanah.position.y=.05}
function kosongDalam(f,x,z){const r0=f.di(x,z);for(let r=0;r<7;r+=.3)for(let i=0;i<16;i++){const a=i/16*2*PI,q=x+Math.sin(a)*r,w=z+Math.cos(a)*r;if(KA.bebasDalam(f,q,w)&&(!r0||r>4||f.di(q,w)===r0)&&!/^(tangga|lift)$/.test(f.di(q,w).jenis))return[q,w]}return[x,z]}
function berdiri(f,x,z,yaw){const[a,b]=kosongDalam(f,x,z);if(!XR()){cam.position.set(0,1.6,0);cam.rotation.set(0,0,0)}if(yaw!==undefined)hadap(yaw);pindahkan(a,b);pijakDalam()}
function masuk(g,p,terus){p=p||KA.PINTU.find(o=>o.g===g);const n=ARAH[p.s],f=tampilLantai(g,p.l||1),W=p.sg===undefined?(n[0]?X(p.x):Z(p.y)):p.sg,t=p.st===undefined?(n[0]?Z(p.y):X(p.x)):p.st,q=W-(n[0]||n[1])*.85;berdiri(f,n[0]?q:t,n[0]?t:q,terus?undefined:puntir([-n[0],-n[1]]));pesan(null)}
function keluar(p){const g=dl.g,n=ARAH[p.s],teras=p===KA.PERPUS_MASUK;tutupDalam();mode='jalan';kini=String(g);tinggiKini=teras?P.y:0;if(teras)pindahkan(P.x-7.5,P.z);else{let x=X(p.x),z=Z(p.y);for(let i=.6;i<4;i+=.2)if(boleh(x+n[0]*i,z+n[1]*i)){x+=n[0]*(i+.35);z+=n[1]*(i+.35);break}pindahkan(...kosong(x,z))}pijak();tombol();pesan(null)}
/* berjalan ke arah pintu dari luar membuka bagian dalam */
function cobaMasuk(x,z,dx,dz){if(mode!=='jalan')return false;const teras=tinggiKini>2.5,L=teras?[KA.PERPUS_MASUK]:tinggiKini<1?KA.PINTU:[];for(const p of L){const n=ARAH[p.s];if(dx*n[0]+dz*n[1]>-1e-4)continue;const ox=x-X(p.x),oz=z-Z(p.y),j=ox*n[0]+oz*n[1],s=Math.abs(n[0]?oz:ox);if(s<Math.max(.7,p.w/2-.1)&&j>-3&&j<1.1){if(teras)p.l=2,p.g=7,p.sg=P.x-6.1,p.st=P.z;masuk(p.g,p,true);return true}}return false}
function langkahDalam(dx,dz){cam.getWorldPosition(kep);const x=kep.x,z=kep.z;for(const[a,b]of[[dx,dz],[dx,0],[0,dz]]){if(!a&&!b)continue;const h=cobaDalam(x,z,x+a,z+b);if(h==='pindah')return;if(h){rig.position.x+=a;rig.position.z+=b;rig.updateMatrixWorld(true);pijakDalam();return}}}
function cobaDalam(x0,z0,x,z){const f=dl,r=f.di(x,z);
 if(!r){if(f.l===1)for(const p of KA.PINTU){if(p.g!==f.g)continue;const n=ARAH[p.s],ox=x-X(p.x),oz=z-Z(p.y);if(Math.abs(n[0]?oz:ox)<Math.max(1.6,p.w)&&Math.abs(ox*n[0]+oz*n[1])<2){keluar(p);return'pindah'}}
  if(f.g===7&&f.l===2&&x<P.x-5&&Math.abs(z-P.z)<1){keluar(KA.PERPUS_MASUK);return'pindah'}
  for(const t of TETANGGA[f.g]||[])if(f.l>1&&f.l<=KA.jumlahLantai(t)&&KA.bebasDalam(KA.lantaiDalam(t,f.l,S),x,z)){tampilLantai(t,f.l);return true}return false}
 if(r.jenis==='perpus'){const k=KA.gantiSpiral(r,x0,z0,x,z);if(k){if(k>0?!r.naik:!r.turun)return false;tampilLantai(7,f.l+k);return true}}
 if(!KA.bebasDalam(f,x,z))return false;
 if(r.jenis==='tangga'){const[u,v,L,V]=KA.setempat(r,x,z),k=u>L/2,l0=f.di(x0,z0)===r?KA.setempat(r,x0,z0):null;
  if(v>KA.D0){if(l0&&l0[1]>KA.D0&&(l0[0]>L/2)!==k){if(v<V-KA.D1+.12||l0[1]<V-KA.D1+.1)return false;tampilLantai(f.g,f.l+(k?-1:1));return true}if(k?!r.naik:!r.turun)return false;if(Math.abs(u-L/2)<.2&&v<V-KA.D1+.12)return false}
  else if(l0&&l0[1]>KA.D0&&(l0[0]>L/2)!==k)return false;return true}
 return Math.abs(KA.tinggiDalam(f,x,z)-KA.tinggiDalam(f,x0,z0))<.4}
/* naik atau turun dengan lift, atau langsung lewat daftar lantai */
function keLantai(l){if(kabin()&&layanan.includes(l)){tekanLantai(l);return}naik=null;const g=dl.g;cam.getWorldPosition(kep);const x=kep.x,z=kep.z,f=tampilLantai(g,l),L=f.lift.filter(o=>!o.barang).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];L?berdiri(f,L.x,L.z,L.yaw):berdiri(f,x,z);pesan(null)}
/* berdiri di dalam ruang, tepat di depan pintunya */
function keRuang(i){const f=dl,r=f.R.find(o=>o.i===+i);if(!r)return;if(r.jenis==='genset'){masuk(f.g);return}const o=r.pintu&&r.pintu[0];if(!o){const m=r.b-r.a>r.d-r.c,x=(r.a+r.b)/2,z=(r.c+r.d)/2;m?berdiri(f,r.a+(r.b-r.a)*.12,z,-PI/2):berdiri(f,x,r.c+(r.d-r.c)*.12,PI);return}const s=o.s,k=s.A===r?-1:1,q=s.g+k*.75;s.sb?berdiri(f,o.t,q,puntir([0,k])):berdiri(f,q,o.t,puntir([k,0]));if(r.jenis==='tangga')pindahkan(s.sb?o.t:s.g-k*.7,s.sb?s.g-k*.7:o.t),pijakDalam()}
const daftarRuang=()=>{const n={},L=[];for(const r of dl.R){if(!r.nama||/^(lift|poros|jembatan)$/.test(r.jenis)||n[r.nama])continue;n[r.nama]=1;L.push(r)}return L};
function isiDaftar(){const n=KA.jumlahLantai(dl.g);sL.innerHTML=Array.from({length:n},(_,i)=>`<option value="${i+1}">Lantai ${i+1}</option>`).join('');sL.value=dl.l;sL.hidden=n<2;sR.innerHTML='<option value="">Pilih ruang</option>'+daftarRuang().map(r=>`<option value="${r.i}">${r.nama}</option>`).join('')}
/* ---------- lift ----------
   Pintu membuka saat pengunjung menghadapinya. Di dalam kabin, lantai dipilih lewat tombol di dinding, kotak kabar, atau panel VR */
let naik=null,layanan=[],kabinKini=null,layarIsi='';
const kabin=()=>{if(!dl)return null;cam.getWorldPosition(kep);return KA.diKabin(dl,kep.x,kep.z)};
const layarC=document.createElement('canvas');layarC.width=256;layarC.height=640;const layarT=new THREE.CanvasTexture(layarC);layarT.encoding=THREE.sRGBEncoding;
const bidangUV=(w,h,v0,v1)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setY(i,u.getY(i)?v1:v0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:layarT}));m.visible=false;m.renderOrder=2;S.add(m);return m};
const papanTombol=bidangUV(.3,.6,0,.8),papanAngka=bidangUV(.36,.18,.8,1);K.pick(papanTombol,'lift');
/* letak tombol: dua lajur, lantai 1 di kiri bawah */
const tombolLift=()=>layanan.map((l,i)=>{const b=Math.ceil(layanan.length/2),t=Math.min(118,480/b),y=640-16-t*((i>>1)+.5);return{l,x:layanan.length<4?128:70+i%2*116,y:layanan.length<4?640-90-i*140:y,r:Math.min(46,t*.42)}});
const tombolDi=h=>{const x=h.uv.x*256,y=(1-h.uv.y)*640;return tombolLift().find(t=>Math.hypot(t.x-x,t.y-y)<t.r*1.2)};
function gambarLift(angka,arah){const k=[angka,arah,naik&&naik.ke,layanan.join()].join();if(k===layarIsi)return;layarIsi=k;const g=layarC.getContext('2d');g.fillStyle='#10191b';g.fillRect(0,0,256,128);g.fillStyle='#c6dc1d';g.textAlign='center';g.textBaseline='middle';g.font='700 92px Inter,Arial,sans-serif';g.fillText(angka,arah?92:128,70);if(arah){g.beginPath();const y=64,h=arah*30;g.moveTo(158,y+h*.7);g.lineTo(218,y+h*.7);g.lineTo(188,y-h*.8);g.fill()}
 g.fillStyle='#d5dadb';g.fillRect(0,128,256,512);for(const t of tombolLift()){const tuju=naik&&naik.ke===t.l,di=!naik&&dl.l===t.l;g.beginPath();g.arc(t.x,t.y,t.r,0,7);g.fillStyle=tuju?'#c6dc1d':di?'#006b68':'#fff';g.fill();g.lineWidth=5;g.strokeStyle='#5d686b';g.stroke();g.fillStyle=di?'#fff':'#0a3232';g.font=`700 ${t.r*1.15|0}px Inter,Arial,sans-serif`;g.fillText(t.l,t.x,t.y+3)}layarT.needsUpdate=true}
function pasangLayar(o){const tempat=(m,u,v,h,du,dv)=>{const p=o.B.p(u,v),a=o.B.p(0,0),b=o.B.p(du,dv);m.position.set(p[0],dl.y+h,p[1]);m.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);m.updateMatrixWorld(true)};/* papan tombol di sebelah kanan orang yang menghadap pintu */const k=Math.sign(o.arah[0]*Math.cos(o.yaw)-o.arah[1]*Math.sin(o.yaw))||1;tempat(papanTombol,o.m+k*(o.cw-.045),.55,1.42,-k,0);tempat(papanAngka,o.m,.103,2.24,0,1);papanTombol.visible=papanAngka.visible=true}
function pesanLift(t){pesan({t:'Lift',i:t||`Anda di lantai ${dl.l}. Pilih lantai tujuan.`,lift:true});jeda=1e9}
function tekanLantai(l){const o=kabin();if(!o||naik)return;if(l===dl.l){pesanLift(`Anda sudah di lantai ${l}. Silakan keluar atau pilih lantai lain.`);return}
 /* berdiri di ambang: geser ke dalam supaya pintu bisa menutup */
 const[,v]=KA.setempat(o.r,kep.x,kep.z);if(v<.5)pindahkan(...o.B.p(o.m,.75));naik={o,dari:dl.l,ke:l,fase:'tutup',t:0,lama:1.2+.5*Math.abs(l-dl.l)};pesan({t:'Lift',i:`Menuju lantai ${l}.`});jeda=1e9}
function gerakLift(dt){if(!dl||naik&&!dl.lift.includes(naik.o)){naik=null}
 const o=kabin();if(!dl){if(kabinKini){kabinKini=null;papanTombol.visible=papanAngka.visible=false}return}
 if(o!==kabinKini){const pindah=o&&kabinKini;kabinKini=o;if(o){layanan=KA.layananLift(dl.g,o);layarIsi='';pasangLayar(o);if(!naik&&!pindah)pesanLift()}else{papanTombol.visible=papanAngka.visible=false;naik=null;if(kabarKini&&kabarKini.t==='Lift')pesan(null)}}
 /* pintu yang paling dekat dan dihadapi pengunjung */
 let dekat=null,j=1.35;cam.getWorldDirection(arah);if(!o)for(const q of dl.lift){const d=Math.hypot(q.px-kep.x,q.pz-kep.z);if(d<j&&(arah.x*(q.px-kep.x)+arah.z*(q.pz-kep.z)>.45*d||q.buka>0&&d<.9)){j=d;dekat=q}}
 for(const q of dl.lift){const mau=naik&&naik.o===q?naik.fase==='buka':q===o||q===dekat;if(mau?q.buka<1:q.buka>0){q.buka=Math.max(0,Math.min(1,q.buka+(mau?dt:-dt)/.7));const e=q.buka*q.buka*(3-2*q.buka)*(q.w-.02);for(const m of q.daun)m.position.set(q.arah[0]*m.userData.e*e,0,q.arah[1]*m.userData.e*e)}}
 if(naik){const n=naik,s=Math.sign(n.ke-n.dari);if(n.fase==='tutup'){if(n.o.buka<=0){n.fase='jalan';KA.lantaiDalam(dl.g,n.ke,S)}}
  else if(n.fase==='jalan'){n.t+=dt;/* di layar, pandangan berbalik ke pintu selama lift berjalan */if(!XR()){const y=Math.atan2(Math.sin(n.o.yaw-Math.atan2(-arah.x,-arah.z)),Math.cos(n.o.yaw-Math.atan2(-arah.x,-arah.z)));if(Math.abs(y)>.5||n.putar){n.putar=1;rig.rotation.y+=y*Math.min(1,dt*4)}}if(n.t>=n.lama){const f=tampilLantai(dl.g,n.ke),q=f.lift.find(q=>Math.abs(q.x-n.o.x)<.05&&Math.abs(q.z-n.o.z)<.05);n.o=kabinKini=q;q.buka=0;n.fase='buka';pijakDalam();pasangLayar(q)}}
  else if(n.o.buka>=1){naik=null;pesanLift(`Anda tiba di lantai ${dl.l}. Silakan keluar, atau pilih lantai lain.`)}
  if(naik){const p=n.fase==='tutup'?0:n.fase==='jalan'?Math.min(1,n.t/n.lama):1;gambarLift(Math.round(n.dari+(n.ke-n.dari)*p),p<1?s:0);return}}
 if(o)gambarLift(dl.l,0)}

function jalan(k){tutupDalam();S.fog.near=190;S.fog.far=560;const t=k==='gerbang'?GERBANG:KA.DATA[+k-1];mode='jalan';kini=k;fov=70;tinggiKini=0;const[x,z]=kosong(t.d[0],t.d[1]);rig.rotation.set(0,t.d[2],0);if(XR()){rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=x-kep.x;rig.position.z+=z-kep.z}else{cam.position.set(0,1.6,0);cam.rotation.set(.1,0,0);rig.position.set(x,0,z)}rig.updateMatrixWorld(true);pijak();pesan(null);tombol()}
const berjalan=()=>mode==='jalan'||mode==='dalam';
K.walk=d=>{if(mode==='udara')dekatkan(d>0?.92:1.087);else maju(d,0)};
const tk={},isi=e=>/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'');addEventListener('keydown',e=>{if(isi(e))return;tk[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow'))e.preventDefault()});addEventListener('keyup',e=>{tk[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in tk)tk[k]=0});
/* cubit dua jari pada kamera udara */
const jari=new Map();let cubit=0;const el=R.domElement,lepas=e=>{jari.delete(e.pointerId);cubit=0};el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')jari.set(e.pointerId,e)},true);el.addEventListener('pointermove',e=>{if(!jari.has(e.pointerId))return;jari.set(e.pointerId,e);if(jari.size<2)return;e.stopImmediatePropagation();const[a,b]=[...jari.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(cubit&&mode==='udara'&&d>10)dekatkan(cubit/d);cubit=d},true);for(const n of['pointerup','pointercancel'])el.addEventListener(n,lepas,true);

/* ---------- memilih gedung ---------- */
let kabarKini=null,jeda=0;
function pilih(k,h){if(mode==='dalam'){if(k==='lift'){const t=tombolDi(h);if(t)tekanLantai(t.l);return}if(k!=='tanah')return;cam.getWorldPosition(kep);const dx=h.point.x-kep.x,dz=h.point.z-kep.z,j=Math.hypot(dx,dz),n=Math.ceil(Math.min(j,14)/.18),f=dl;for(let i=0;i<n&&dl===f;i++)langkah(dx/j*.18,dz/j*.18);return}
 if(k==='tanah'){if(mode!=='jalan'&&!XR())return;cam.getWorldPosition(kep);const{x,z}=h.point;if(tinggiKini<1&&boleh(x,z)){rig.position.x+=x-kep.x;rig.position.z+=z-kep.z;rig.updateMatrixWorld(true);pijak()}return}
 const d=KA.DATA[+k.slice(2)-1];
 /* lapangan juga bisa diinjak: di mode jalan, ketukan pada lapangan berarti pindah ke sana */
 if(mode==='jalan'&&d.n>=10&&d.n<=13){pilih('tanah',h);return}pesan(d)}
function pesan(d){kabarKini=d;jeda=d?12:0;kabar.hidden=!d;if(d){kabar.innerHTML='<b></b><span></span>';kabar.firstChild.textContent=d.t;kabar.children[1].textContent=d.i;const b=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;kabar.append(b,' ')};if(d.lift){for(const l of layanan)if(l!==dl.l)b('Lantai '+l,()=>tekanLantai(l))}else if(d.n){if(mode==='udara')b('Berjalan ke sini',()=>jalan(String(d.n)));if(KA.TINGGI[d.n])b('Masuk ke dalam',()=>masuk(d.n))}}if(XR())K.go('ka')}
let menu='',hal=0;const buka=m=>()=>{menu=m;K.go('ka')};
function panelVR(){const pasang=L=>{const o=[];for(let i=0;i<L.length;i+=2)o.push(L[i+1]?K.row(L[i],L[i+1]):L[i]);return o},ke=d=>({t:d.t.replace('Gedung ','').replace('Laboratorium','Lab'),fn:()=>{menu='';jalan(String(d.n))}});
 if(mode==='dalam'){const g=KA.DATA[dl.g-1],n=KA.jumlahLantai(dl.g),tag=`${g.t.replace('Gedung ','')} · Lantai ${dl.l}`,tutup=f=>()=>{menu='';f();K.go('ka')};
  if(!menu&&kabinKini)return{tag,title:'Lift',body:[kabarKini?kabarKini.i:'Pilih lantai tujuan.'],opts:[...(naik?[]:pasang(layanan.filter(l=>l!==dl.l).map(l=>({t:'Lantai '+l,fn:()=>{tekanLantai(l);K.go('ka')}})))),{t:'Pindah ke gedung lain',fn:buka('tempat')}]};
  if(menu==='lantai')return{tag,title:'Pindah lantai',body:[],opts:[...pasang(Array.from({length:n},(_,i)=>({t:'Lantai '+(i+1),fn:tutup(()=>keLantai(i+1))}))),{t:'Kembali',fn:buka('')}]};
  if(menu==='ruang'){const L=daftarRuang(),m=Math.ceil(L.length/12);hal=(hal+m)%m;return{tag,title:`Pilih ruang (${hal+1}/${m})`,body:[],opts:[...pasang(L.slice(hal*12,hal*12+12).map(r=>({t:r.nama,fn:tutup(()=>keRuang(r.i))}))),...(m>1?[K.row({t:'Sebelumnya',fn:()=>{hal--;K.go('ka')}},{t:'Berikutnya',fn:()=>{hal++;K.go('ka')}})]:[]),{t:'Kembali',fn:buka('')}]}}
  if(menu!=='tempat')return{tag,title:g.t,body:['Berjalan ke pintu untuk keluar masuk ruang. Tangga dan lift bisa dipakai.'],opts:[...(n>1?[{t:'Pindah lantai',fn:buka('lantai')}]:[]),{t:'Pilih ruang',fn:()=>{hal=0;buka('ruang')()}},{t:'Keluar gedung',fn:tutup(keluarGedung)},{t:'Pindah ke gedung lain',fn:buka('tempat')}]}}
 if(menu)return{tag:'Kampus A',title:'Pindah ke',body:[],opts:[{t:GERBANG.t,fn:()=>{menu='';jalan('gerbang')}},...pasang(KA.DATA.map(ke)),{t:'Kembali',fn:buka('')}]};
 return{tag:'Kampus A · Poltekkes Pontianak',title:kabarKini?kabarKini.t:'Kampus A',body:[kabarKini?kabarKini.i:'Tuas kiri untuk berjalan, tuas kanan untuk berputar. Arahkan ke tanah lalu tekan pelatuk untuk berpindah.'],opts:[...(KA.TINGGI[+kini]?[{t:'Masuk ke dalam gedung ini',fn:()=>{menu='';masuk(+kini);K.go('ka')}}]:[]),{t:'Pindah ke gedung lain',fn:buka('tempat')},{t:nama?'Sembunyikan nama gedung':'Tampilkan nama gedung',fn:()=>{gantiNama();K.go('ka')}},{t:'Kembali ke Menu AVATAR',fn:()=>{const s=R.xr.getSession(),p=()=>location.href='index.html';s?s.end().then(p,p):p()}}]}}
K.placeUI=paksa=>{const p=K.panel;if(!p||K.panelGrabbing&&K.panelGrabbing())return;if(!XR()){p.position.set(0,-900,0);return}cam.getWorldPosition(kep);cam.getWorldDirection(arah);const y=Math.atan2(-arah.x,-arah.z),w=kep.clone().add(V(.6,-.32,-1.2).applyAxisAngle(V(0,1,0),y));paksa?p.position.copy(w):p.position.lerp(w,.06);p.lookAt(kep)};

/* ---------- tombol di layar ---------- */
const ui=document.createElement('div');ui.id='ka-ui';ui.innerHTML=`<p id="ka-info"></p><p id="ka-kabar" role="status" hidden></p><a id="ka-osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Peta sekitar © OpenStreetMap</a><div id="ka-bawah" role="group" aria-label="Kamera dan tujuan"><select id="ka-udara" aria-label="Kamera udara"><option value="">Kamera udara</option>${Object.keys(UDARA).map(k=>`<option value="${k}">${UDARA[k].t}</option>`).join('')}</select><select id="ka-jalan" aria-label="Berjalan ke"><option value="">Berjalan ke</option><option value="gerbang">${GERBANG.t}</option>${KA.DATA.map(d=>`<option value="${d.n}">${d.n}. ${d.t}</option>`).join('')}</select><button type="button" id="ka-nama" aria-pressed="true">Nama<i> gedung</i></button><button type="button" id="ka-masuk">Masuk<i> gedung</i></button><select id="ka-lantai" aria-label="Lantai"></select><select id="ka-ruang" aria-label="Ruang"></select><button type="button" id="ka-keluar">Keluar<i> gedung</i></button></div><button type="button" id="ka-mulai" hidden>Mulai berjalan</button>`;
document.getElementById('vk-stage').appendChild(ui);const q=s=>ui.querySelector(s),info=q('#ka-info'),kabar=q('#ka-kabar'),sU=q('#ka-udara'),sJ=q('#ka-jalan'),bN=q('#ka-nama'),sL=q('#ka-lantai'),sR=q('#ka-ruang'),bM=q('#ka-masuk');
function keluarGedung(){if(dl)jalan(String(dl.g))}q('#ka-keluar').onclick=keluarGedung;sL.onchange=()=>{keLantai(+sL.value);sL.blur()};sR.onchange=()=>{if(sR.value)keRuang(sR.value);sR.blur()};bM.onclick=()=>{if(KA.TINGGI[+kini])masuk(+kini)};
sU.onchange=()=>{if(sU.value)udara(sU.value);sU.blur()};sJ.onchange=()=>{if(sJ.value)jalan(sJ.value);sJ.blur()};function gantiNama(){nama=!nama;bN.setAttribute('aria-pressed',nama)}bN.onclick=gantiNama;
function tombol(){sU.value=mode==='udara'?kini:'';sJ.value=mode==='jalan'?kini:'';sU.classList.toggle('aktif',mode==='udara');sJ.classList.toggle('aktif',mode==='jalan');ui.classList.toggle('jalan',berjalan());ui.classList.toggle('dalam',mode==='dalam');bM.hidden=!(mode==='jalan'&&KA.TINGGI[+kini]);ruangKini=undefined}
let ruangKini;
let sdt=0;
/* tombol Pilih di HP, seperti di rumah sakit virtual: memilih gedung atau tombol lift di tengah layar. Bila keterangan gedung sudah tampil, tekan sekali lagi untuk masuk */
const sinar=new THREE.Raycaster(),TENGAH=new THREE.Vector2(0,0);
const dibidik=()=>{cam.updateMatrixWorld(true);sinar.setFromCamera(TENGAH,cam);sinar.far=mode==='dalam'?4:90;const h=sinar.intersectObjects(K.picks.filter(m=>m.visible&&(mode==='dalam')===(m.userData.key==='lift')))[0];if(!h||h.object.userData.key==='tanah')return null;if(mode==='dalam')return tombolDi(h)&&!naik?h:null;return KA.DATA[+h.object.userData.key.slice(2)-1].n>=10&&!KA.TINGGI[+h.object.userData.key.slice(2)]?null:h};
const pilihTengah=()=>{const h=dibidik();if(!h)return;const k=h.object.userData.key,g=+k.slice(2);if(k!=='lift'&&kabarKini&&kabarKini.n===g&&KA.TINGGI[g])masuk(g);else pilih(k,h)};
const sentuh=AVATARSentuh.pasang({wadah:ui,aktif:()=>berjalan()&&!XR(),jalan:(f,s,lari)=>{const v=(lari?mode==='dalam'?6:9:mode==='dalam'?3:3.6)*sdt;maju(f*v,s*v)},menoleh:(x,y)=>{rig.rotation.y-=x*2.1*sdt;cam.rotation.x=Math.max(-1.1,Math.min(1.1,cam.rotation.x-y*1.3*sdt))},bidik:()=>!!dibidik(),pilih:pilihTengah});
const mulai=q('#ka-mulai');mulai.onclick=()=>jalan('gerbang');
AVATARSentuh.layarPenuh({wadah:ui,pesan:t=>pesan({t:'Layar penuh',i:t})});

/* ketajaman menyesuaikan kemampuan perangkat di layar biasa */
let tajam=Math.min(devicePixelRatio||1,HP?1.5:2);R.setPixelRatio(tajam);const batasTajam=[.7,tajam];let hitung=0,waktu=0,diam=2;
function aturTajam(dt){if(XR()||document.hidden)return;if((diam-=dt)>0)return;hitung++;waktu+=dt;if(waktu<1.5)return;const ms=waktu/hitung*1000;hitung=waktu=0;if(ms>28&&tajam>batasTajam[0]){tajam=Math.max(batasTajam[0],tajam*.82);batasTajam[1]=tajam;R.setPixelRatio(tajam);diam=1}}

/* nama gedung: ukuran tetap di layar, dan yang bertumpuk disembunyikan (yang dekat dan gedung bernomor kecil didahulukan) */
const pt=V(0,0,0);function aturNama(){if(mode==='dalam'){for(const s of LABEL)s.visible=false;return}const di=mode!=='jalan'&&!XR(),pakai=[],tg=Math.tan(cam.fov*PI/360)*2;if(di)cam.updateMatrixWorld(true);
 const urut=LABEL.map((s,i)=>({s,i,j:s.position.distanceTo(kep)+(i>8?1000:0)})).sort((a,b)=>a.j-b.j);
 for(const o of urut){const s=o.s,j=o.j%1000,h=di?tg*j*(cam.aspect<.9?.02:.028):Math.max(.5,j*.036);s.scale.set(h*s.userData.r,h,1);let ada=nama&&(di||j<75);
  if(ada&&di){pt.copy(s.position).project(cam);const l=h*s.userData.r/(tg*j*cam.aspect),t=h/(tg*j),k=[pt.x-l,pt.x+l,pt.y-t,pt.y+t];ada=!pakai.some(q=>k[0]<q[1]&&k[1]>q[0]&&k[2]<q[3]&&k[3]>q[2]);if(ada)pakai.push(k)}
  s.visible=ada;if(s.material.depthTest===di){s.material.depthTest=!di;s.material.needsUpdate=true}}}

/* ---------- tiap frame ---------- */
let snap=0,tik=0,acc=0,n=0;
function update(dt){aturTajam(dt);sdt=Math.min(dt,.1);
 if(XR()){const ss=R.xr.getSession();if(ss)for(const i of ss.inputSources){const g=i.gamepad;if(!g||g.axes.length<4)continue;const x=g.axes[2],y=g.axes[3];if(i.handedness==='left'&&Math.hypot(x,y)>.2)maju(-y*3*dt,x*3*dt);if(i.handedness==='right'){snap-=dt;if(Math.abs(x)>.7&&snap<=0){snap=.35;cam.getWorldPosition(kep);const a=kep.clone();rig.rotation.y-=Math.sign(x)*PI/6;rig.updateMatrixWorld(true);cam.getWorldPosition(kep);rig.position.x+=a.x-kep.x;rig.position.z+=a.z-kep.z}}}}
 else{const f=(tk.w||tk.arrowup?1:0)-(tk.s||tk.arrowdown?1:0),b=(tk.a||tk.arrowleft?1:0)-(tk.d||tk.arrowright?1:0);
  if(berjalan()){if(f)maju(f*(tk.shift?10:3.6)*dt,0);if(b)rig.rotation.y+=b*1.5*dt}
  else{if(f)dekatkan(1-f*dt*.8);if(b)rig.rotation.y-=b*dt*.9;if(mode==='udara')orbit()}
  const dekat=mode==='udara'?1.5:.1,sudut=mode==='bebas'?58:mode==='udara'?45:cam.aspect<.8?82:70;if(cam.fov!==sudut||cam.near!==dekat||cam.far!==1200){cam.fov=sudut;cam.near=dekat;cam.far=1200;cam.updateProjectionMatrix()}}
 rig.updateMatrixWorld(true);cam.getWorldPosition(kep);langit.position.copy(kep);
 aturNama();gerakLift(sdt);cam.getWorldPosition(kep);if(dl){KA.hemat(dl,kep.x,kep.z,kabinKini&&kabinKini.buka<=0?0:XR()?11:HP?13:18,XR()||HP?2:3);const r=dl.di(kep.x,kep.z);if(r&&r!==ruangKini){ruangKini=r;const o=[...sR.options].find(o=>o.text===r.nama);sR.value=o?o.value:'';if(sL.value!=dl.l)sL.value=dl.l}}
 sentuh.perbarui(dt);ui.classList.toggle('sentuh',sentuh.sentuh);mulai.hidden=!sentuh.sentuh||mode!=='udara'||XR();if(jeda>0&&(jeda-=dt)<=0)pesan(null);K.placeUI(false);
 acc+=dt;n++;if((tik+=dt)>.5){const fps=Math.round(n/acc);info.textContent=dl?`${KA.DATA[dl.g-1].t.replace(/^Gedung /,'')} · Lantai ${dl.l}${ruangKini&&ruangKini.nama?' · '+ruangKini.nama:''} · ${fps} fps`:sentuh.sentuh?(mode==='udara'?'Seret: putar · cubit: dekat · ':'')+fps+' fps':(mode==='udara'?'Seret untuk memutar, gulir untuk mendekat, klik gedung untuk keterangan':'W A S D untuk jalan, Shift untuk lari, seret untuk menoleh, jalan ke pintu untuk masuk gedung')+` · ${fps} fps`;tik=acc=n=0}}
/* kamera udara memakai batas dekat 1,5 m; di VR harus 0,1 m supaya panel dan benda dekat tidak terpotong */
R.xr.addEventListener('sessionstart',()=>{cam.near=.1;cam.far=1200;cam.updateProjectionMatrix()});
R.xr.addEventListener('sessionstart',()=>setTimeout(()=>{const s=R.xr.getSession(),l=s&&s.renderState.baseLayer;if(l&&'fixedFoveation' in l)l.fixedFoveation=.7;if(dl){rig.updateMatrixWorld(true);pijakDalam()}else jalan(mode==='jalan'?kini:'gerbang');menu='';K.go('ka');K.placeUI(true)},120));R.xr.addEventListener('sessionend',()=>setTimeout(()=>{if(dl){cam.getWorldPosition(kep);berdiri(dl,kep.x,kep.z,rig.rotation.y)}else jalan(kini)},120));
K.start();K.go('ka');rig.rotation.order='YXZ';const tanya=new URLSearchParams(location.search),awal=tanya.get('ke');awal&&(awal==='gerbang'||KA.DATA[+awal-1])?jalan(awal):udara(UDARA[awal]?awal:'baratdaya');
/* tautan langsung ke dalam gedung: ?masuk=5&lantai=3 */
{const g=+tanya.get('masuk'),l=+tanya.get('lantai');if(KA.TINGGI[g]){masuk(g);if(l>1&&l<=KA.jumlahLantai(g))keLantai(l)}}
window.__KA={K,KA,masuk,keLantai,keRuang,cobaDalam,berdiri,pindahkan,langkah,hadap,keluarGedung,get dl(){return dl},udara,jalan,boleh,maju,pilih,pijak,kosong,tekanLantai,gerakLift,get naik(){return naik},get kabin(){return kabinKini},kampus,surya,get tinggi(){return tinggiKini},get mode(){return mode},set(p,l,f){mode='bebas';rig.position.set(...p);cam.position.set(0,0,0);rig.rotation.set(0,0,0);const d=V(l[0]-p[0],l[1]-p[1],l[2]-p[2]);rig.rotation.y=Math.atan2(-d.x,-d.z);cam.rotation.set(Math.atan2(d.y,Math.hypot(d.x,d.z)),0,0)}};
})();
