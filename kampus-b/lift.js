/* AVATAR · Kampus B — lift yang bisa dinaiki. Letak ruang lift dari denah masterplan, ukuran kabin perkiraan.
   Satu kabin dipakai bergantian: ia menunggu di lift dan lantai yang didekati pejalan, lalu bergerak naik turun bersama penumpangnya.
   Koordinat kabin: u = sepanjang pintu, y = tinggi, v = ke dalam. Bidang pintu berada di v = 0. Data KB.LIFT ada di denah.js. */
(function(){
const PI=Math.PI,{poli,kotak}=KB,BAJA=0xc3c7c9,GELAP=0x55595c,{lb:LB,t:TP,u1:U1,v0:V0,v1:V1}=KB.KABIN,TK=2.42;
const PUTAR={T:-PI/2,B:PI/2,S:PI,U:0};
/* dari dunia ke koordinat lift, dan sebaliknya */
const lokal=(l,x,z)=>{const a=PUTAR[l.s],p=l.s==='T'||l.s==='B'?[x-l.g,z-l.u]:[x-l.u,z-l.g];return[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]};
const dunia=(l,u,v)=>{const a=PUTAR[l.s],x=u*Math.cos(a)+v*Math.sin(a),z=-u*Math.sin(a)+v*Math.cos(a);return l.s==='T'||l.s==='B'?[l.g+x,l.u+z]:[l.u+x,l.g+z]};

/* ---------- bingkai pintu di tiap lantai, digambar bersama gedung ---------- */
KB.bingkaiLift=(s,garis,u,y)=>{const F=KB.sisi(s,garis,u),w=LB/2;for(const a of[-w-.14,w])F.k(a,a+.14,y,y+TP+.14,-.02,.1,'padat',0x8d9193,'b');F.k(-w,w,y+TP,y+TP+.14,-.02,.1,'padat',0x8d9193);F.k(w+.3,w+.44,y+1,y+1.3,.05,.09,'padat',0x2f3436);F.k(w+.345,w+.395,y+1.17,y+1.22,.09,.1,'padat',0xc6dc1d)};

/* ---------- kabin ---------- */
const kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function buatKabin(){const G=new THREE.Group(),w=LB/2,D=KB.dindingDalam,t=KB.teduh;KB.teduh=(n,p)=>n.y>.6?.95:n.y<-.6?1:(Math.abs(n.x)>.7?.9:.97)*(.8+.2*Math.min(1,p.y/1.4));
 const b=KB.wadah(()=>{const datar=(a,c,d,e,y,k,q,atas)=>{const P=[[a,y,e],[c,y,e],[c,y,d],[a,y,d]];poli(atas?P:P.reverse(),k,q)};
  datar(-U1,U1,V0,V1,.045,'ubin',0xb9b6b0,true);datar(-w,w,-.03,V0,.045,'padat',0x8d9193,true);datar(-U1,U1,V0,V1,TK,'padat',0xf2f3f2,false);
  D('U',V0,-U1,U1,.045,TK,'padat',BAJA,[[-w,w,0,TP]]);D('B',-w,0,V0,.045,TP,'padat',0x9da1a3,[]);D('T',w,0,V0,.045,TP,'padat',0x9da1a3,[]);datar(-w,w,0,V0,TP,'padat',0x9da1a3,false);
  for(const[s,g,a,c]of[['B',-U1,V0,V1],['T',U1,V0,V1],['S',V1,-U1,U1]]){D(s,g,a,c,.045,.95,'mebel',0x9a7350,[]);D(s,g,a,c,.95,TK,'padat',s==='S'?0xd9dedf:BAJA,[])}
  /* pegangan tangan dan lis */for(const x of[-U1,U1-.05])kotak(x,x+.05,.9,.96,V0+(x>0?.75:.1),V1-.08,'padat',GELAP);kotak(-U1+.05,U1-.05,.9,.96,V1-.06,V1-.01,'padat',GELAP);
  for(const x of[-.5,.5])datar(x-.28,x+.28,V0+.35,V1-.35,TK-.012,'padat',0xffffff,false)});
 KB.teduh=t;for(const k in b){const m=new THREE.Mesh(KB.geo(b[k]),KB.DALAM[k]);m.renderOrder=1;G.add(m)}return G}
const daunGeo=()=>{const b=KB.wadah(()=>{kotak(-LB/4,LB/4,.03,TP,-.018,.018,'padat',0xd0d4d6,'ab');for(const s of[-1,1])kotak(-.012,.012,.2,TP-.2,s*.02-.004,s*.02+.004,'padat',0xa9aeb1,'ab')});return KB.geo(b.padat)};

KB.pasangLift=(S,pick)=>{
 const L=KB.LIFT,gd=daunGeo(),bahan=KB.DALAM.padat,V=new THREE.Vector3(),o=new THREE.Object3D();
 /* daun pintu semua lantai */const D=[];L.forEach(l=>{l.d0=D.length;l.ys.forEach((y,i)=>D.push([l,i]))});const M=new THREE.InstancedMesh(gd,bahan,D.length*2);M.name='pintu-lift';M.frustumCulled=false;M.renderOrder=1;
 const pasang=(l,i,e)=>{for(const s of[0,1]){const[x,z]=dunia(l,(s?1:-1)*(LB/4+e*(LB/2+.02)),.045);o.position.set(x,l.ys[i],z);o.rotation.set(0,PUTAR[l.s],0);o.updateMatrix();M.setMatrixAt((l.d0+i)*2+s,o.matrix)}M.instanceMatrix.needsUpdate=true};
 for(const[l,i]of D)pasang(l,i,0);S.add(M);
 /* papan "Lift" di atas pintu, satu gambar untuk semua lantai */
 {const n=7,c=kanvas(512,n*64),g=c.getContext('2d');for(let i=0;i<n;i++){g.fillStyle='#0b5a56';g.fillRect(0,i*64,512,64);g.fillStyle='#c6dc1d';g.fillRect(0,i*64,10,64);g.fillStyle='#fff';g.font='700 38px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Lift · Lantai '+(i+1),260,i*64+34)}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const b={p:[],t:[],i:[]};for(const[l,i]of D){const k=b.p.length/3,y=l.ys[i]+TP+.2,h=.19,a=.76;for(const[u,q,tx,ty]of[[a,0,0,0],[-a,0,1,0],[-a,1,1,1],[a,1,0,1]]){const[x,z]=dunia(l,u,-.105);b.p.push(x,y+q*h,z);b.t.push(tx,1-(i+1-ty)/n)}b.i.push(k,k+1,k+2,k,k+2,k+3)}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(b.t,2));q.setIndex(b.i);const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({map:t}));m.name='papan-lift';m.renderOrder=1;S.add(m)}
 /* kabin, daunnya, layar lantai, dan panel tombol */
 const G=buatKabin(),daun=[-1,1].map(s=>{const m=new THREE.Mesh(gd,bahan);m.position.set(s*LB/4,0,.13);m.renderOrder=1;G.add(m);return m});G.name='kabin';G.visible=false;S.add(G);
 const cv=kanvas(256,640),cg=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.minFilter=THREE.LinearFilter;tx.generateMipmaps=false;
 const bidang=(w,h,v0,v1)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setY(i,v0+(v1-v0)*u.getY(i));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tx}));m.renderOrder=2;G.add(m);return m};
 const layar=bidang(.5,.25,.8,1);layar.position.set(0,TP+.135,V0+.012);layar.scale.setScalar(.86);const pn=bidang(.4,.8,0,.8);pn.position.set(U1-.012,1.32,V0+.42);pn.rotation.y=-PI/2;
 /* tombol: dua lajur, lantai terbawah di baris bawah */const letak=n=>[n%2?.13:-.13,-.3+(n>>1)*.2],gaib=new THREE.MeshBasicMaterial({visible:false}),TB=[...Array(7).keys()].map(n=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.19,.18),gaib),[a,b]=letak(n);m.position.set(U1-.02,1.32+b,V0+.42+a);m.rotation.y=-PI/2;G.add(m);pick(m,'lift:'+n);return m});
 let gbr='';const gambar=()=>{const l=K.l,ke=K.gerak?K.gerak.i:-1,n=K.gerak?K.gerak.kini:K.i,k=[l.id,ke,n].join();if(k===gbr)return;gbr=k;cg.fillStyle='#101a1c';cg.fillRect(0,0,256,128);cg.fillStyle='#c6dc1d';cg.textAlign='center';cg.textBaseline='middle';cg.font='700 92px Inter,Arial,sans-serif';cg.fillText(String(n+1),ke<0?128:158,68);
  if(ke>=0){const a=l.ys[ke]>K.gerak.dari?1:-1;cg.beginPath();cg.moveTo(70,64-34*a);cg.lineTo(100,64+22*a);cg.lineTo(40,64+22*a);cg.fill()}
  cg.fillStyle='#d9dddf';cg.fillRect(0,128,256,512);l.ys.forEach((_,i)=>{const[a,b]=letak(i),x=128+a*640,y=384-b*640,nyala=i===ke||ke<0&&i===K.i;cg.beginPath();cg.arc(x,y,48,0,7);cg.fillStyle=nyala?'#c6dc1d':'#fff';cg.fill();cg.lineWidth=5;cg.strokeStyle='#4b5154';cg.stroke();cg.fillStyle='#123';cg.font='700 52px Inter,Arial,sans-serif';cg.fillText(String(i+1),x,y+3)});tx.needsUpdate=true};
 const taruh=(l,i)=>{if(K.l&&K.buka)pasang(K.l,K.i,0);K.l=l;K.i=i;K.buka=0;G.visible=true;const[x,z]=dunia(l,0,0);G.position.set(x,l.ys[i],z);G.rotation.y=PUTAR[l.s];TB.forEach((m,n)=>{m.visible=n<l.ys.length});gambar()};
 const daunnya=()=>{const e=K.buka*K.buka*(3-2*K.buka);daun.forEach((m,i)=>{m.position.x=(i?1:-1)*(LB/4+e*(LB/2+.02))});pasang(K.l,K.i,e)};
 const K={l:null,tombol:TB,i:0,buka:0,gerak:null,lokal,dunia,
  /* lift yang ruangnya memuat titik ini */di:(x,z)=>{if(!K.l)return false;const[u,v]=lokal(K.l,x,z);return Math.abs(u)<=U1&&v>V0-.02&&v<=V1},
  /* berdiri di depan pintu lift yang sedang dilayani */depan:(x,z,y)=>{if(!K.l||K.gerak||Math.abs(y-K.l.ys[K.i])>.7)return false;const[u,v]=lokal(K.l,x,z);return Math.abs(u)<1.3&&v>-2&&v<=V0-.02},
  /* daun pintu yang belum terbuka menahan langkah */tutup:(x,z,y)=>{for(const l of L){if(Math.abs(x-(l.r[0]+l.r[1])/2)>8||Math.abs(z-(l.r[2]+l.r[3])/2)>8)continue;const[u,v]=lokal(l,x,z);if(Math.abs(u)<LB/2+.24&&v>-.22&&v<.38&&!(l===K.l&&!K.gerak&&K.buka>.8&&Math.abs(y-l.ys[K.i])<.7))return true}return false},
  pilih:i=>{if(!K.l||K.gerak||i<0||i>=K.l.ys.length)return false;if(i===K.i)return false;const a=K.l.ys[K.i],b=K.l.ys[i];K.gerak={i,dari:a,ke:b,t:0,lama:1.4+Math.abs(b-a)/3.2,kini:K.i,jalan:false};gambar();return true},
  batal:()=>{if(K.gerak){const i=K.gerak.i;K.gerak=null;taruh(K.l,i)}},
  /* mengembalikan ketinggian kabin selama bergerak, atau null */
  perbarui:(dt,x,z,y,kabar)=>{const g=K.gerak;
   if(g){if(K.buka>0){K.buka=Math.max(0,K.buka-dt/.8);daunnya();return null}if(!g.jalan){g.jalan=true;kabar('berangkat')}
    g.t=Math.min(1,g.t+dt/g.lama);const e=g.t*g.t*(3-2*g.t),h=g.dari+(g.ke-g.dari)*e;let n=0;K.l.ys.forEach((q,j)=>{if(Math.abs(q-h)<Math.abs(K.l.ys[n]-h))n=j});g.kini=n;G.position.y=h;gambar();
    if(g.t>=1){K.i=g.i;K.gerak=null;G.position.y=g.ke;gambar();kabar('tiba');return g.ke}return h}
   let dk=null;for(const l of L){const[u,v]=lokal(l,x,z);if(Math.abs(u)>1.5||v<-2.4||v>V1+.1)continue;const i=l.ys.findIndex(q=>Math.abs(q-y)<.7);if(i>=0)dk=[l,i]}
   if(dk&&(dk[0]!==K.l||dk[1]!==K.i))taruh(...dk);if(!K.l)return null;const b=Math.max(0,Math.min(1,K.buka+(dk?dt:-dt)/.8));if(b!==K.buka){K.buka=b;daunnya()}G.visible=!!dk||b>0;return null},
  sembunyi:()=>{K.gerak=null;if(K.l&&K.buka){K.buka=0;daunnya()}K.l=null;G.visible=false}};
 return K};
})();
