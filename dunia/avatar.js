/* AVATAR · Dunia bersama — tubuh avatar: bentuk, pilihan tampilan, gerak, nama, dan balon chat.
   Tidak tahu apa-apa tentang jaringan. Avatar menghadap -Z dan kakinya di y = 0.
   const A=AVATARTubuh.buat([kulit,kepala,warnaKepala,baju,bawahan,gender]); A.g masuk ke scene; A.gerak(dt,laju) tiap frame. */
(function(){
const PI=Math.PI,lin=c=>new THREE.Color(c).convertSRGBToLinear();
const PILIHAN=[
 {id:'kulit',t:'Warna kulit',warna:[0xf3cfae,0xe0ac80,0xc68b5e,0x9a6440,0x6b4329]},
 {id:'kepala',t:'Kepala',nama:['Rambut pendek','Rambut panjang','Kerudung','Topi'],/* pilihan yang ditawarkan: laki-laki, perempuan */untuk:[[0,1,3],[2,1,0,3]]},
 {id:'warna',t:'Warna rambut atau penutup kepala',warna:[0x1d1a1a,0x4a2f20,0xf2f2ee,0x006b68,0x27406e,0xb8506a]},
 {id:'baju',t:'Baju',nama:['Seragam putih','Baju jaga hijau','Jas lab','Kemeja khaki','Kaus biru','Kaus merah']},
 {id:'bawahan',t:'Bawahan',warna:[0xf4f4f0,0x24303c,0x1f7a6c,0x8a7650,0x5a5f66]},
 {id:'gender',t:'Gender',nama:['Laki-laki','Perempuan']}];
/* gaya Balok (balok.js) menawarkan lebih banyak rambut dan baju. Tanpa berkas itu, pilihan tambahannya digambar dengan bentuk lama yang paling mirip */
const BALOK=window.AVATARBalok,MIRIP=[[0,1,2,3,0,0,0,1,1],[0,1,2,3,4,5,5,4,4,1]];if(BALOK){PILIHAN[1].nama=BALOK.NAMA_KEPALA;PILIHAN[1].untuk=BALOK.untuk;PILIHAN[3].nama=BALOK.NAMA_BAJU}
const penutup=k=>k===2||k===3;
const BAJU=[{a:0xfafaf6,kerah:0x006b68},{a:0x2a9486,kerah:0x1c6e64},{a:0xfafafa,kerah:0x5b8fc4,jas:true},{a:0xa8915f,kerah:0x7c693f},{a:0x3b74c4,kerah:0xffffff},{a:0xc8473f,kerah:0xffffff}];
const jumlah=p=>(p.warna||p.nama).length,rapikan=AVATARSaring.tampilan;
/* tampilan acak; gender hanya diacak bila belum dipilih */
const acak=g=>{const a=PILIHAN.map(p=>Math.floor(Math.random()*jumlah(p)));if(g===0||g===1)a[5]=g;const u=PILIHAN[1].untuk[a[5]];a[1]=u[Math.floor(Math.random()*u.length)];if(!penutup(a[1]))a[2]%=2;return a};

const bahan={},cat=c=>bahan[c]||(bahan[c]=new THREE.MeshLambertMaterial({color:lin(c),side:THREE.DoubleSide}));
const simpan={},geo=(k,f)=>simpan[k]||(simpan[k]=f());
const kapsul=(r,p,r2)=>geo('k'+[r,p,r2],()=>{const q=[],b=r2||r;for(let i=0;i<=5;i++){const a=i/5*PI/2;q.push(new THREE.Vector2(Math.max(1e-4,Math.sin(a)*b),-p-Math.cos(a)*b))}for(let i=0;i<=5;i++){const a=i/5*PI/2;q.push(new THREE.Vector2(Math.max(1e-4,Math.cos(a)*r),Math.sin(a)*r))}return new THREE.LatheGeometry(q,14)});
const bola=(r,...x)=>geo('b'+[r,...x],()=>new THREE.SphereGeometry(r,22,16,...x));
const profil=(k,t)=>geo('p'+k,()=>new THREE.LatheGeometry(t.map(q=>new THREE.Vector2(q[0],q[1])),20));

/* Semua bagian badan dilebur menjadi satu bentuk yang digerakkan sendi-sendinya, sehingga satu avatar cukup sekali perintah gambar.
   Bentuk, warna, dan jumlah segitiganya sama persis dengan bagian-bagian asalnya. */
let bahanBadan=null;
function lebur(badan){
 const tulang=[],bagian=[];badan.traverse(o=>{if(o.isMesh)bagian.push(o);else tulang.push(o)});let nv=0,ni=0;for(const o of bagian){nv+=o.geometry.attributes.position.count;ni+=o.geometry.index.count}
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),SI=new Uint8Array(nv*4),SW=new Uint8Array(nv*4),I=new Uint16Array(ni),v=new THREE.Vector3(),nm=new THREE.Matrix3();let a=0,b=0;
 for(const o of bagian){o.updateMatrix();nm.getNormalMatrix(o.matrix);const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,x=o.geometry.index,c=o.material.color,s=tulang.indexOf(o.parent);
  for(let i=0;i<p.count;i++){const k=a+i;v.fromBufferAttribute(p,i).applyMatrix4(o.matrix).toArray(P,k*3);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize().toArray(N,k*3);c.toArray(C,k*3);SI[k*4]=s;SW[k*4]=1}
  for(let i=0;i<x.count;i++)I[b+i]=a+x.getX(i);a+=p.count;b+=x.count;o.parent.remove(o)}
 const g=new THREE.BufferGeometry(),at=(n,d,u)=>g.setAttribute(n,new THREE.BufferAttribute(d,u));at('position',P,3);at('normal',N,3);at('color',C,3);at('skinIndex',SI,4);at('skinWeight',SW,4);g.setIndex(new THREE.BufferAttribute(I,1));
 /* titik-titiknya terhadap sendi masing-masing, jadi batasnya ditulis sendiri: seluruh avatar termasuk saat melompat */
 g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1,0),1.5);
 bahanBadan=bahanBadan||new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,skinning:true});
 const m=new THREE.SkinnedMesh(g,bahanBadan),nol=new THREE.Matrix4();m.bind(new THREE.Skeleton(tulang,tulang.map(()=>nol)),nol);m.raycast=()=>{};return m}

function papan(){const c=document.createElement('canvas'),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,fog:false,depthWrite:false}));s.visible=false;s.renderOrder=21;
 return{s,gambar(w,h,f,tinggi){t.dispose();c.width=w;c.height=h;const g=c.getContext('2d');f(g);t.needsUpdate=true;s.userData.w=tinggi*w/h;s.userData.h=tinggi;s.visible=true}}}
const HURUF='Inter,Arial,sans-serif',bulat=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
function bagi(g,teks,lebar,maks){const L=[];let b='';for(let k of teks.split(/\s+/)){while(g.measureText(k).width>lebar){let n=k.length;while(n>1&&g.measureText(k.slice(0,n)).width>lebar)n--;if(b){L.push(b);b=''}L.push(k.slice(0,n));k=k.slice(n)}if(!k)continue;const c=b?b+' '+k:k;if(g.measureText(c).width>lebar){L.push(b);b=k}else b=c}if(b)L.push(b);if(L.length>maks){L.length=maks;L[maks-1]=L[maks-1].slice(0,-1)+'…'}return L}

const EMOT={lambai:{t:'Lambai',i:'👋',d:3},salam:{t:'Salam',i:'🙏',d:3},tepuk:{t:'Tepuk tangan',i:'👏',d:3.5},jempol:{t:'Setuju',i:'👍',d:3},joget:{t:'Joget',i:'🎵',d:7},lompat:{t:'Lompat',i:'🎉',d:2.4},duduk:{t:'Duduk',i:'',d:1e9}};
/* sendi: x positif = ke depan; kiri dan kanan dari sudut pandang avatar */
const LONCAT=.66;
const NOL={kix:0,kiz:-.1,kis:.12,kisz:0,kax:0,kaz:.1,kas:.12,kasz:0,pki:0,lki:0,pka:0,lka:0,y:0,putar:0,bungkuk:0,baring:0};

function buat(tampilan){
 const g=new THREE.Group(),badan=new THREE.Group();g.add(badan);
 const m=(ge,c,induk,x=0,y=0,z=0)=>{const o=new THREE.Mesh(ge,cat(c));o.position.set(x,y,z);induk.add(o);return o},sendi=(induk,x,y,z=0)=>{const o=new THREE.Group();o.position.set(x,y,z);induk.add(o);return o};
 const bayang=new THREE.Mesh(geo('bayang',()=>new THREE.CircleGeometry(.3,20)),bahan.bayang||(bahan.bayang=new THREE.MeshBasicMaterial({color:0x0a1a1a,transparent:true,opacity:.28,depthWrite:false})));bayang.rotation.x=-PI/2;bayang.position.y=.025;g.add(bayang);
 let J={},kulitBadan=null;const buang=()=>{if(kulitBadan){g.remove(kulitBadan);kulitBadan.geometry.dispose();kulitBadan.skeleton.dispose()}};
 function bentuk(t){t=rapikan(t);badan.clear();buang();if(BALOK){J=BALOK.susun(badan,t,{m,sendi,PILIHAN});g.add(kulitBadan=lebur(badan));return}
  t[1]=MIRIP[0][t[1]];t[3]=MIRIP[1][t[3]];J={};
  const kulit=PILIHAN[0].warna[t[0]],rk=PILIHAN[2].warna[t[2]],b=BAJU[t[3]],celana=PILIHAN[4].warna[t[4]],pr=t[5]===1,bahu=pr?.19:.222;
  for(const[s,x]of[['ki',pr?-.08:-.095],['ka',pr?.08:.095]]){const p=J['p'+s]=sendi(badan,x,.79);m(pr?kapsul(.078,.33,.066):kapsul(.088,.33,.07),celana,p);const l=J['l'+s]=sendi(p,0,-.37);m(kapsul(.07,.3,.058),celana,l);const sp=m(bola(.075),0x20262a,l,0,-.365,-.045);sp.scale.set(.85,.62,1.5)}
  const d=J.dada=sendi(badan,0,.78);
  /* perempuan: bahu lebih sempit, pinggang ramping, baju lebih panjang; laki-laki: bahu lebar dan badan lurus */
  const tubuh=m(pr?profil('tubuhP',[[.215,-.17],[.19,-.04],[.142,.17],[.163,.33],[.158,.44],[.11,.512],[.05,.54]]):profil('tubuhL',[[.0001,-.05],[.15,-.05],[.168,0],[.166,.18],[.2,.38],[.19,.455],[.125,.518],[.058,.54]]),b.a,d);tubuh.scale.z=.7;
  if(b.jas){const j=m(pr?profil('jasP',[[.235,-.28],[.2,-.04],[.156,.17],[.176,.33],[.169,.445],[.115,.52]]):profil('jasL',[[.215,-.26],[.188,0],[.18,.18],[.212,.38],[.2,.46],[.13,.525]]),b.a,d);j.scale.z=.74;const dl=m(geo('dl',()=>new THREE.BoxGeometry(.1,.4,.02)),b.kerah,d,0,.27,-.135);dl.rotation.x=.05}
  const k=m(geo('kerah',()=>new THREE.TorusGeometry(.075,.021,8,20)),b.kerah,d,0,.525);k.rotation.x=PI/2;
  m(geo('lencana',()=>new THREE.BoxGeometry(.055,.035,.012)),0xc6dc1d,d,.085,.36,b.jas?-.147:-.132);
  m(geo('leher',()=>new THREE.CylinderGeometry(.05,.055,.12,12)),kulit,d,0,.57);
  for(const[s,x]of[['ki',-1],['ka',1]]){const a=J['b'+s]=sendi(d,x*bahu,.44);m(kapsul(.06,.23,.05),b.a,a);const e=J['s'+s]=sendi(a,0,-.25);m(kapsul(.047,.19,.04),b.jas||t[3]===0?b.a:kulit,e);m(bola(.052),kulit,e,0,-.25)}
  const h=J.kepala=sendi(d,0,.75);const kp=m(bola(.17),kulit,h);kp.scale.set(1,1.06,.98);
  for(const x of[-1,1]){const e=m(bola(.02),0x14181a,h,x*.062,.015,-.157);e.scale.set(.85,1.25,.5);if(t[1]!==2)m(bola(.032),kulit,h,x*.168,0,0)}
  for(const x of[-1,1]){if(pr){for(const k of[0,1]){const l=m(geo('bulu',()=>new THREE.BoxGeometry(.018,.005,.006)),0x14181a,h,x*(.08+k*.004),.03-k*.012,-.152);l.rotation.z=x*(.65-k*.4)}}else{const l=m(geo('alis',()=>new THREE.BoxGeometry(.046,.011,.012)),0x1d1a1a,h,x*.062,.06,-.158);l.rotation.z=-x*.1}}
  const sn=m(geo('senyum',()=>new THREE.TorusGeometry(.045,.0075,6,14,PI*.8)),0x8a3a34,h,0,-.035,-.155);sn.rotation.z=PI+PI*.1;sn.rotation.x=.12;
  if(t[1]===0||t[1]===1){const r=m(bola(.185,0,PI*2,0,1.5),rk,h,0,.02,.012);r.rotation.x=.5;if(t[1]===1){const p=m(kapsul(.14,.24,.11),rk,h,0,-.02,.085);p.scale.z=.6}}
  else if(t[1]===2){/* lubang wajah berada di kutub bola yang diarahkan ke depan */const r=m(geo('kerudung',()=>new THREE.SphereGeometry(.196,26,18,0,PI*2,.86,PI-.86).rotateX(-PI/2)),rk,h,0,.01,.012);r.scale.set(1,1.1,1);const p=m(profil('juntai',[[.25,-.3],[.225,-.2],[.15,-.1],[.13,-.02]]),rk,h,0,-.08,.005);p.scale.z=.78}
  else{m(bola(.186,0,PI*2,0,1.42),rk,h,0,.035,.005);const l=m(geo('lidah',()=>new THREE.CylinderGeometry(.13,.13,.018,20)),rk,h,0,.068,-.14);l.scale.set(1,1,.9);const r=m(bola(.18,0,PI*2,0,1.5),0x1d1a1a,h,0,.015,.012);r.rotation.x=.55}
  g.add(kulitBadan=lebur(badan))}
 bentuk(tampilan);
 const pNama=papan(),pChat=papan(),pEmot=papan(),pMik=papan();let mik=0,mikDulu=-1;pNama.s.position.y=1.93;g.add(pNama.s,pChat.s,pEmot.s,pMik.s);pMik.s.visible=false;
 const skala=(s,k)=>s.scale.set(s.userData.w*k,s.userData.h*k,1),ini={...NOL};let ly=0,tl=-1,fase=0,t=Math.random()*9,emot=null,te=0,sisaChat=0,tangan=null,sikap=null;const dunia=new THREE.Vector3(),mata=new THREE.Vector3(),arah=new THREE.Vector3(),turun=new THREE.Vector3(0,-1,0),q=new THREE.Quaternion();
 const A={g,bentuk,/* papan nama memudar saat pandangan mendekat ke layar rapat, supaya tidak menutupi tulisannya */pudar(v){pNama.s.material.opacity=1-v},get tinggi(){return ly},/* bertambah satu tiap kali satu kaki menapak */get langkah(){return Math.floor(fase/PI-.5)},
  /* satu lompatan setinggi setengah meter, bisa sambil berjalan */
  loncat(){if(tl<0&&!sikap){tl=0;if(emot==='duduk')emot=null}},get emot(){return emot},
  nama(n){pNama.gambar(8,8,x=>{},.2);const c=document.createElement('canvas').getContext('2d');c.font='700 40px '+HURUF;const w=Math.ceil(c.measureText(n).width)+44;pNama.gambar(w,60,x=>{x.fillStyle='rgba(6,40,44,.82)';bulat(x,0,0,w,60,30);x.font='700 40px '+HURUF;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(n,w/2,32)},.17)},
  bicara(s){const c=document.createElement('canvas').getContext('2d');c.font='600 40px '+HURUF;const L=bagi(c,s,520,4),w=Math.ceil(Math.max(...L.map(l=>c.measureText(l).width)))+56,h=L.length*50+34;
   pChat.gambar(w,h+20,x=>{x.fillStyle='#fff';bulat(x,0,0,w,h,28);x.beginPath();x.moveTo(w/2-16,h-1);x.lineTo(w/2+16,h-1);x.lineTo(w/2,h+19);x.fill();x.font='600 40px '+HURUF;x.fillStyle='#0a3232';x.textAlign='center';x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,w/2,43+i*50))},(h+20)/60*.17);sisaChat=5+s.length*.05},
  mainkan(e){if(!EMOT[e]||sikap&&/^(joget|lompat|duduk)$/.test(e))return;emot=e;te=0;pEmot.s.visible=false;if(EMOT[e].i)pEmot.gambar(96,96,x=>{x.font='72px "Segoe UI Emoji","Noto Color Emoji","Apple Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(EMOT[e].i,48,52)},.34)},
  /* mikrofon: 0 mati, 1 menyala, 2 sedang bicara. Lambangnya di sebelah kiri nama */
  mik(v){if(v===mik)return;mik=v;if(!v){pMik.s.visible=false;return}if(mikDulu===v){pMik.s.visible=true;return}mikDulu=v;pMik.gambar(60,60,x=>{x.fillStyle=v===2?'#c6dc1d':'rgba(6,40,44,.82)';x.beginPath();x.arc(30,30,30,0,PI*2);x.fill();x.strokeStyle=x.fillStyle=v===2?'#0a3232':'#fff';x.lineWidth=4;x.lineCap='round';bulat(x,23,12,14,24,7);x.beginPath();x.arc(30,29,13,.15,PI-.15);x.moveTo(30,42);x.lineTo(30,49);x.stroke()},.17)},
  /* memakai perabot: null, atau {baring, h: tinggi permukaan, tegak: kemiringan sandaran}. Tangan tetap bisa melambai */
  sikap(q){if(q&&!sikap){emot=null;tl=-1}sikap=q;bayang.visible=!q},
  /* letak kedua tangan pengguna VR, terhadap badan: [kiri x,y,z, kanan x,y,z] */
  tangan(h){tangan=h},
  gerak(dt,laju,kamera){t+=dt;if(tl>=0&&(tl+=dt)>LONCAT)tl=-1;ly=tl<0?0:3.1*tl*(1-tl/LONCAT);const T={...NOL},a=Math.min(1,laju/3.2),lari=Math.min(1,Math.max(0,(laju-4.5)/3));
   if(laju>.25){fase+=dt*(4.2+laju*1.25);const s=Math.sin(fase),ay=(.55+.35*lari)*a;T.pki=s*ay;T.pka=-s*ay;T.lki=-Math.max(0,-Math.cos(fase))*(.7+.7*lari)*a;T.lka=-Math.max(0,Math.cos(fase))*(.7+.7*lari)*a;T.kix=-s*ay*.9;T.kax=s*ay*.9;T.kis=T.kas=.2+lari*1.1;T.y=Math.abs(Math.cos(fase))*.03*a;T.bungkuk=lari*.14;if(emot==='duduk'||emot==='joget')emot=null}
   else{T.kiz-=.02*Math.sin(t*1.6);T.kaz+=.02*Math.sin(t*1.6)}
   if(emot){te+=dt;const s=Math.sin(te*9);
    if(emot==='lambai'){T.kaz=2.35;T.kax=.1;T.kas=.1;T.kasz=.35+s*.45}
    else if(emot==='salam'){T.kix=T.kax=.62;T.kiz=.12;T.kaz=-.12;T.kis=T.kas=1.65;T.kisz=.62;T.kasz=-.62;T.bungkuk=.22*Math.min(1,te*2)}
    else if(emot==='tepuk'){const z=.42+.3*Math.sin(te*16);T.kix=T.kax=.75;T.kiz=.1;T.kaz=-.1;T.kisz=z;T.kasz=-z;T.kis=T.kas=.95}
    else if(emot==='jempol'){T.kax=1.25;T.kas=.45;T.kaz=.05}
    else if(emot==='joget'){const p=Math.sin(te*6.5);T.kix=1.1+p*.7;T.kax=1.1-p*.7;T.kis=T.kas=1.2;T.kiz=-.4;T.kaz=.4;T.putar=p*.35;T.y=-.03+Math.abs(p)*.05;T.pki=Math.max(0,p)*.6;T.lki=-Math.max(0,p)*.9;T.pka=Math.max(0,-p)*.6;T.lka=-Math.max(0,-p)*.9}
    else if(emot==='lompat'){const p=Math.abs(Math.sin(te*PI/.6));T.y=p*.34;T.kiz=-2.6;T.kaz=2.6;T.pki=T.pka=.25*(1-p);T.lki=T.lka=-.5*(1-p)}
    else if(emot==='duduk'){T.y=-.66;T.pki=T.pka=1.5;T.lki=T.lka=-.25;T.kix=T.kax=.55;T.kis=T.kas=.35}
    if(te>EMOT[emot].d)emot=null}
   if(sikap){const b=sikap.baring;T.y=sikap.h-.73;T.pki=T.pka=b?0:1.36;T.lki=T.lka=b?0:-1.3;T.baring=b?1:0;T.bungkuk=b?sikap.tegak:0;if(!emot){T.kix=T.kax=b?.05:.5;T.kiz=b?-.16:-.04;T.kaz=-T.kiz;T.kis=T.kas=b?.1:.55}}
   if(tl>=0){T.pki=.75;T.lki=-1.15;T.pka=.15;T.lka=-.5;T.kiz=-.75;T.kaz=.75;T.kis=T.kas=.5}
   const k=1-Math.exp(-dt*(tl>=0?22:emot==='tepuk'||emot==='lompat'?30:13));for(const n in ini)ini[n]+=(T[n]-ini[n])*k;
   {const b=ini.baring;badan.position.y=(ini.y+ly)*(1-b)+((sikap?sikap.h:.4)+.1)*b;badan.position.z=-.79*b;badan.rotation.x=b*PI/2}badan.rotation.y=ini.putar;J.dada.rotation.x=-ini.bungkuk;J.kepala.rotation.x=ini.bungkuk*.5;
   J.pki.rotation.x=ini.pki;J.pka.rotation.x=ini.pka;J.lki.rotation.x=ini.lki;J.lka.rotation.x=ini.lka;
   J.bki.rotation.set(ini.kix,0,ini.kiz);J.bka.rotation.set(ini.kax,0,ini.kaz);J.ski.rotation.set(ini.kis,0,ini.kisz);J.ska.rotation.set(ini.kas,0,ini.kasz);
   if(tangan&&!emot)for(const[i,b,s]of[[0,'bki','ski'],[3,'bka','ska']]){const o=J[b].position;arah.set(tangan[i]-o.x,tangan[i+1]-.78-o.y,tangan[i+2]-o.z);const j=arah.length();if(j<.05||j>1.6)continue;/* siku ditekuk sesuai jarak tangan ke bahu */const lipat=2*Math.acos(Math.min(1,j/.5));J[b].quaternion.setFromUnitVectors(turun,arah.normalize()).multiply(q.setFromAxisAngle(mata.set(1,0,0),-lipat/2));J[s].rotation.set(lipat,0,0)}
   bayang.position.y=.025;
   if(kamera){g.getWorldPosition(dunia);kamera.getWorldPosition(mata);const z=Math.max(.55,Math.min(5,dunia.distanceTo(mata)*.17)),y=ly+(sikap?sikap.h-(sikap.baring?1.05:.73):emot==='duduk'?-.6:0);skala(pNama.s,z);pNama.s.position.y=1.9+y+.05*z;if(mik){const s=pMik.s;skala(s,z);s.position.y=pNama.s.position.y;s.center.set(.5+(pNama.s.userData.w/2+s.userData.w*.62)/s.userData.w,.5)}let atas=pNama.s.position.y+.11*z;
    if(sisaChat>0&&(sisaChat-=dt)<=0)pChat.s.visible=false;if(pChat.s.visible){skala(pChat.s,z);pChat.s.position.y=atas+pChat.s.scale.y/2;atas+=pChat.s.scale.y}
    if(!emot||!EMOT[emot].i)pEmot.s.visible=false;if(pEmot.s.visible){skala(pEmot.s,z);pEmot.s.position.y=atas+.2*z+Math.sin(te*5)*.03}}},
  hapus(){if(g.parent)g.parent.remove(g);buang();for(const p of[pNama,pChat,pEmot,pMik]){p.s.material.map.dispose();p.s.material.dispose()}}};
 return A}
window.AVATARTubuh={PILIHAN,penutup,EMOT,rapikan,acak,buat};
})();
