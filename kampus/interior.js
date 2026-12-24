/* AVATAR · Kampus A — bagian dalam gedung. Tiap lantai dibangun saat dikunjungi, dari denah di denah.js.
   Dinding, pintu, jendela, dan perabot dihitung dari jenis ruang. Perabot adalah gambaran, bukan isi masterplan. */
(function(){
const KA=window.KA,{X,Z,poli,kotak,batang}=KA,PI=Math.PI;
const BUKA=/^(lorong|lobi|selasar|jembatan|lounge|terbuka|tunggu|resepsionis)$/,buka=r=>!!r&&BUKA.test(r.jenis);
const W={dinding:0xf3f0e9,kusen:0x5b4636,daun:0xa9784f,logam:0xb9bfc2,gelap:0x33383b,putih:0xfafaf7,kayu:0xc59b6d,kayuTua:0x8a6242,hijau:0x0f7f79,biru:0x3f6f9e,krem:0xe9dcc3,abu:0x9aa0a2,merah:0xb5483a};

/* ---------- bahan: cahaya ruang sudah dimasukkan ke warna, jadi tanpa lampu ---------- */
const teduh=n=>n.y>.5?1:n.y<-.5?.93:Math.abs(n.x)>Math.abs(n.z)?.86:.74;
let MI=null;
function bahan(){if(MI)return;const B=(map,o)=>new THREE.MeshBasicMaterial(Object.assign({vertexColors:true},map?{map}:{},o)),k=KA.kanvas;
 const ubin=k(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){const v=244+KA.acak()*11|0;g.fillStyle=`rgb(${v},${v},${v-3})`;g.fillRect(i%2*128+1,(i>>1)*128+1,126,126)}g.strokeStyle='#c9c6be';g.lineWidth=2;for(const a of[0,128]){g.strokeRect(a,0,128,256);g.strokeRect(0,a,256,128)}}),
  plafon=k(256,256,(g,w,h)=>{g.fillStyle='#ededea';g.fillRect(0,0,w,h);g.strokeStyle='#d2d1cb';g.lineWidth=2;for(let i=0;i<4;i++){g.strokeRect(i*64,-2,64,260);g.strokeRect(-2,i*64,260,64)}g.fillStyle='#fff';g.fillRect(66,66,124,60);g.strokeStyle='#bfbfb9';g.strokeRect(66,66,124,60)}),
  /* bayangan halus di pertemuan dinding dengan lantai dan plafon, serta plin */
  tembok=k(32,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);for(const[a,v]of[[0,205],[.16,236],[.3,255],[.72,255],[.9,240],[.965,222]])q.addColorStop(a,`rgb(${v},${v},${v-2})`);g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#8d7a68';g.fillRect(0,h*.968,w,h)}),
  karpet=k(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){const v=215+KA.acak()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(KA.acak()*w,KA.acak()*h,2,2)}});
 Object.assign(KA.UK,{tembok:[4,1],ubin:[1.2,1.2],plafon:[2.4,2.4],karpet:[1,1]});
 MI={padat:B(),tembok:B(tembok),ubin:B(ubin),plafon:B(plafon),karpet:B(karpet),kayu:B(KA.MAT.kayu.map),dek:B(KA.MAT.dek.map),beton:B(KA.MAT.beton.map),anyam:B(KA.MAT.anyam.map),bening:B(null,{transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide})}}

/* ---------- lantai yang sedang disusun ---------- */
let F=null;
const halang=(a,b,c,d)=>F.halang.push([Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d)]);
/* bingkai setempat sebuah ruang: u sepanjang dinding pintu, v menjauh dari pintu, h dari lantai */
function bingkai(r,s,balik){const{a,b,c,d}=r,m=(s==='s'||s==='u'),L=m?b-a:d-c,V=m?d-c:b-a,p=(u,v)=>{if(balik)u=L-u;return s==='s'?[a+u,d-v]:s==='u'?[a+u,c+v]:s==='b'?[a+v,c+u]:[b-v,c+u]};
 const o={L,V,p,k(u0,u1,h0,h1,v0,v1,k='padat',w=W.putih,lewat='b'){const P=p(u0,v0),Q=p(u1,v1);kotak(P[0],Q[0],F.y+h0,F.y+h1,P[1],Q[1],k,w,lewat)},h(u0,u1,v0,v1){const P=p(u0,v0),Q=p(u1,v1);halang(P[0],Q[0],P[1],Q[1])},
  /* taruh benda hanya bila muat dan tidak menutup pintu */
  t(u0,u1,v0,v1,f,lunak){if(u0<.06||v0<.06||u1>L-.06||v1>V-.06)return false;const P=p(u0,v0),Q=p(u1,v1),a=Math.min(P[0],Q[0]),b=Math.max(P[0],Q[0]),c=Math.min(P[1],Q[1]),d=Math.max(P[1],Q[1]);if(F.jalur.some(z=>a<z[1]&&b>z[0]&&c<z[3]&&d>z[2]))return false;if(!lunak)halang(a,b,c,d);f();return true},
  /* papan datar menempel pada dinding v = v0 menghadap ke ruang */
  papan(u0,u1,h0,h1,v,w,k='padat'){this.k(u0,u1,h0,h1,v,v+.04,k,w,'')},
  datar(u0,u1,v0,v1,h,k,w){const P=p(u0,v0),Q=p(u1,v1),a=Math.min(P[0],Q[0]),b=Math.max(P[0],Q[0]),c=Math.min(P[1],Q[1]),d=Math.max(P[1],Q[1]),y=F.y+h;poli([[a,y,d],[b,y,d],[b,y,c],[a,y,c]],k,w)}};return o}

/* ---------- perabot ---------- */
/* arah kursi: sisi sandaran, 0 = v besar, 1 = v kecil, 2 = u besar, 3 = u kecil */
const kursi=(B,u,v,arah,w=W.biru,ringan)=>{B.k(u-.21,u+.21,.41,.47,v-.21,v+.21,'padat',w,'');B.k(u-.03,u+.03,0,.41,v-.03,v+.03,'padat',W.gelap,'ab');if(!ringan)B.k(u-.2,u+.2,0,.04,v-.2,v+.2,'padat',W.gelap);const s=.17,t=.21;arah===0?B.k(u-t,u+t,.47,.88,v+s,v+t,'padat',w):arah===1?B.k(u-t,u+t,.47,.88,v-t,v-s,'padat',w):arah===2?B.k(u+s,u+t,.47,.88,v-t,v+t,'padat',w):B.k(u-t,u-s,.47,.88,v-t,v+t,'padat',w)};
const bangku=(B,u,v)=>{B.k(u-.16,u+.16,.56,.61,v-.16,v+.16,'padat',W.gelap,'');B.k(u-.03,u+.03,0,.56,v-.03,v+.03,'padat',W.logam,'ab')};
const meja=(B,u0,u1,v0,v1,h=.74,w=W.kayu,kaki=W.logam)=>{B.k(u0,u1,h-.04,h,v0,v1,'padat',w,'');for(const u of[u0+.03,u1-.07])for(const v of[v0+.03,v1-.07])B.k(u,u+.04,0,h-.04,v,v+.04,'padat',kaki,'ab')};
const lemari=(B,u0,u1,v0,v1,h=1.9,w=W.krem)=>{B.k(u0,u1,0,h,v0,v1,'padat',w)};
const layar=(B,u,v,h=.74,balik)=>{B.k(u-.26,u+.26,h+.1,h+.42,v-.015,v+.015,'padat',W.gelap,'');B.k(u-.24,u+.24,h+.12,h+.4,balik?v-.02:v+.015,balik?v-.015:v+.02,'padat',0x9fc7d8,'ab');B.k(u-.03,u+.03,h,h+.1,v-.03,v+.03,'padat',W.gelap,'ab')};
/* kabinet bawah dengan daun meja, dan rak dinding opsional */
const konter=(B,u0,u1,v0,v1,w=W.putih,atas=0x4a5254)=>{B.k(u0,u1,0,.84,v0,v1,'padat',w,'ab');B.k(u0-.01,u1+.01,.84,.89,v0-.01,v1+.01,'padat',atas,'')};
const rak=(B,u0,u1,v0,v1,n=4,h=1.95,isi)=>{const p=u1-u0>v1-v0;for(let i=0;i<=n;i++){const y=.08+(h-.1)*i/n;B.k(u0,u1,y,y+.03,v0,v1,'padat',isi===2?W.kayuTua:W.logam,'');if(i<n&&isi){const g=(h-.1)/n,m=Math.max(1,Math.round((p?u1-u0:v1-v0)/.55));for(let j=0;j<m;j++){if(KA.acak()<.12)continue;const c=isi===2?[0x9c3d34,0x2f5d7a,0x4e7a4a,0xc39a45,0x6d4a73,0xd8cfbd][KA.acak()*6|0]:[0xc9a26b,0xe7e2d6,0x8fb0bf,0xb7c4a2][KA.acak()*4|0],t=g*(.55+KA.acak()*.3);p?B.k(u0+(u1-u0)*(j+.06)/m,u0+(u1-u0)*(j+.94)/m,y+.03,y+.03+t,v0+.03,v1-.03,'padat',c):B.k(u0+.03,u1-.03,y+.03,y+.03+t,v0+(v1-v0)*(j+.06)/m,v0+(v1-v0)*(j+.94)/m,'padat',c)}}}
 for(const u of[u0,u1-.03])for(const v of[v0,v1-.03])B.k(u,u+.03,0,h,v,v+.03,'padat',isi===2?W.kayuTua:W.gelap,'b')};
const sofa=(B,u0,u1,v0,v1,arah,w=W.hijau)=>{B.k(u0,u1,.08,.42,v0,v1,'padat',w);const t=.16;arah===0?B.k(u0,u1,.42,.8,v1-t,v1,'padat',w):arah===1?B.k(u0,u1,.42,.8,v0,v0+t,'padat',w):arah===2?B.k(u1-t,u1,.42,.8,v0,v1,'padat',w):B.k(u0,u0+t,.42,.8,v0,v1,'padat',w)};
const ranjang=(B,u0,u1,v0,v1,w=0x9fc4c9)=>{B.k(u0,u1,.5,.58,v0,v1,'padat',W.logam,'');B.k(u0+.02,u1-.02,.58,.7,v0+.02,v1-.02,'padat',w);B.k(u0+.08,u1-.08,.7,.78,v1-.42,v1-.08,'padat',W.putih);for(const u of[u0+.04,u1-.08])for(const v of[v0+.1,v1-.14])B.k(u,u+.04,0,.5,v,v+.04,'padat',W.logam,'ab')};
const kloset=(B,u,v,arah)=>{const s=arah?-1:1;B.k(u-.18,u+.18,0,.4,Math.min(v,v+s*.5),Math.max(v,v+s*.5),'padat',W.putih);B.k(u-.2,u+.2,.4,.78,Math.min(v,v-s*.18),Math.max(v,v-s*.18),'padat',W.putih)};
const pot=(B,u,v)=>B.t(u-.22,u+.22,v-.22,v+.22,()=>{B.k(u-.17,u+.17,0,.42,v-.17,v+.17,'padat',0xd6cfc2);for(const[a,b,h,s]of[[0,0,1.25,.24],[.1,.07,.95,.2],[-.1,-.06,.8,.22]])B.k(u+a-s,u+a+s,h-.38,h,v+b-s,v+b+s,'padat',[0x4f7f45,0x5f9150,0x3f6e3b][KA.acak()*3|0],'')});
const mejaKerja=(B,u,v,w)=>B.t(u-.7,u+.7,v-.35,v+.98,()=>{B.k(u-.7,u+.7,.7,.74,v-.35,v+.35,'padat',W.kayu,'');B.k(u-.7,u-.66,0,.7,v-.33,v+.33,'padat',W.kayuTua,'ab');B.k(u+.3,u+.68,0,.7,v-.3,v+.3,'padat',W.putih,'ab');layar(B,u-.1,v-.12);kursi(B,u-.1,v+.7,0,w||W.gelap)});
const kursigigi=(B,u,v)=>B.t(u-.75,u+.75,v-1,v+1,()=>{const c=0x3f8f98;B.k(u-.3,u+.3,.5,.62,v-.35,v+.9,'padat',c,'');B.k(u-.28,u+.28,.6,1.02,v-.75,v-.35,'padat',c);B.k(u-.12,u+.12,.98,1.22,v-.84,v-.72,'padat',c);B.k(u-.2,u+.2,0,.5,v-.1,v+.35,'padat',W.putih,'ab');B.k(u+.42,u+.7,0,.95,v-.35,v+.05,'padat',W.putih);B.k(u+.38,u+.72,.95,1,v-.4,v+.1,'padat',W.logam,'');B.k(u-.5,u-.44,0,2.05,v-.5,v-.44,'padat',W.logam,'b');B.k(u-.5,u+.05,2,2.05,v-.5,v-.44,'padat',W.logam,'');B.k(u-.12,u+.14,1.88,2,v-.56,v-.38,'padat',0xfff4c8,'');bangku(B,u-.6,v-.8)});

const ISI={
 kamar(B,r){const L=B.L,V=B.V,bw=L*.69,bd=2.2,w=W.dinding,t=.09,H=F.plafon;
  /* kamar mandi di samping pintu */
  B.k(0,bw,0,H,bd-t,bd,'tembok',w,'ab');B.h(0,bw,bd-t,bd);B.k(bw-t,bw,0,H,1.05,bd,'tembok',w,'ab');B.h(bw-t,bw,1.05,bd);B.k(bw-t,bw,0,H,.08,.3,'tembok',w,'ab');B.h(bw-t,bw,0,.3);B.k(bw-t,bw,2.05,H,.3,1.05,'padat',w,'a');
  B.datar(.08,bw-t,.08,bd-t,.012,'ubin',0xbfd3d6);kloset(B,.95,1.75,1);B.h(.7,1.2,1.2,bd);B.k(1.5,2,.72,.86,1.72,2.1,'padat',W.putih,'');B.k(1.48,2.02,1.2,1.85,2.08,2.1,'padat',0xb9d3d9,'');B.k(.62,.65,0,1.9,.9,2.1,'bening',0xcfe6ea,'');
  lemari(B,.1,1.7,bd+.02,bd+.6,2.1,W.kayu);for(const u of[.5,.9,1.3])B.k(u-.008,u+.008,.1,2,bd+.6,bd+.612,'padat',W.kayuTua,'');B.h(.1,1.7,bd,bd+.6);
  const v0=bd+.85;for(const s of[0,1]){const a=s?L-1:.08,b=s?L-.08:1;B.t(a,b,v0,v0+2,()=>{for(const h of[.38,1.5]){B.k(a,b,h,h+.08,v0,v0+2,'padat',W.kayuTua,'');B.k(a+.03,b-.03,h+.08,h+.22,v0+.04,v0+1.96,'padat',[0x8fb3c6,0xd9a679,0xa9c08c,0xc9a0b0][(r.i+s*2+(h>1?1:0))%4]);B.k(a+.12,b-.12,h+.22,h+.3,v0+1.55,v0+1.9,'padat',W.putih)}for(const u of[a,b-.05])for(const v of[v0,v0+1.95])B.k(u,u+.05,0,1.95,v,v+.05,'padat',W.kayuTua,'b');const e=s?a:b-.03;B.k(e,e+.03,1.72,1.82,v0+.5,v0+2,'padat',W.kayuTua,'')});
   const m0=v0+2.25,m1=Math.min(V-.35,m0+2.3);if(m1-m0>1.1)B.t(s?L-.62:.08,s?L-.08:.62,m0,m1,()=>{const p=s?L-.62:.08,q=s?L-.08:.62;B.k(p,q,.7,.74,m0,m1,'padat',W.kayu,'');for(const v of[m0,(m0+m1)/2,m1-.03])B.k(p,q,0,.7,v,v+.03,'padat',W.kayuTua,'ab');B.k(s?L-.32:.08,s?L-.08:.32,1.25,1.28,m0,m1,'padat',W.kayuTua,'');for(const v of[m0*.75+m1*.25,m0*.25+m1*.75])kursi(B,s?L-.85:.85,v,s?3:2,W.gelap)})}},
 kelas(B){const n=Math.min(8,Math.floor((B.V-3.6)/1.12)),L=B.L,k=L>9?3:2,lb=(L-1.2-(k-1)*.95)/k,ps=Math.max(1,Math.floor(lb/.66));
  B.papan(L*.12,Math.min(L*.62,L*.12+4),.9,2.15,.09,0xfdfdfb);B.papan(L*.12-.05,Math.min(L*.62,L*.12+4)+.05,.84,.9,.09,W.logam);B.t(L*.3,L*.3+1.4,1.1,1.75,()=>{meja(B,L*.3,L*.3+1.4,1.1,1.7);layar(B,L*.3+.9,1.3,.74,true)});
  for(let i=0;i<n;i++)for(let j=0;j<k;j++)for(let m=0;m<ps;m++){const u=.6+j*(lb+.95)+(m+.5)*lb/ps,v=3+i*1.12;B.t(u-.27,u+.27,v-.32,v+.62,()=>{B.k(u-.26,u+.26,.7,.73,v-.28,v+.06,'padat',W.kayu,'');B.k(u-.24,u-.2,0,.7,v-.2,v-.02,'padat',W.gelap,'ab');B.k(u+.2,u+.24,0,.7,v-.2,v-.02,'padat',W.gelap,'ab');kursi(B,u,v+.36,0,W.hijau,1)})}},
 lab(B,r,o={}){const L=B.L,V=B.V,m=o.jenis||0;
  if(L>4&&V>4)B.papan(L*.15,L*.15+Math.min(3,L*.4),.95,2.05,.09,0xfdfdfb);
  /* meja samping dengan bak cuci dan rak dinding */
  B.t(L-.72,L-.08,1.2,V-.4,()=>{konter(B,L-.72,L-.08,1.2,V-.4);for(let v=2;v<V-1.2;v+=3.2){B.k(L-.6,L-.2,.86,.9,v,v+.5,'padat',W.logam,'');B.k(L-.24,L-.2,.9,1.2,v+.23,v+.27,'padat',W.logam)}B.k(L-.42,L-.08,1.5,2.1,1.2,V-.4,'padat',m?W.krem:0xdfe7e8,'');for(let v=1.8;v<V-1;v+=1.7)B.k(L-.6,L-.25,.89,1.2,v+.9,v+1.3,'padat',[W.putih,W.gelap,0xb8d0d6][KA.acak()*3|0])});
  const lebar=L-1.9,n=Math.max(1,Math.floor((lebar+.9)/2.5)),g=lebar/n;for(let i=0;i<n;i++){const u=.6+g*(i+.5)-.1,vs=V>5?2.2:1.3,ve=V-.9,jb=Math.max(1,Math.round((ve-vs)/3.6)),p=(ve-vs)/jb;for(let j=0;j<jb;j++){const a=vs+j*p+.1,b=vs+(j+1)*p-.8;if(b-a<.8)continue;B.t(u-.85,u+.85,a,b,()=>{konter(B,u-.45,u+.45,a,b,m?W.logam:W.putih,m?0xc9ced0:0x3d4749);
    if(m)for(let v=a+.45;v<b-.3;v+=1.1){B.k(u-.32,u+.32,.89,.92,v-.25,v+.25,'padat',W.gelap,'b');for(const[x,y]of[[-.15,-.1],[.15,.1]])B.k(u+x-.09,u+x+.09,.92,.94,v+y-.09,v+y+.09,'padat',W.abu,'b');if(KA.acak()<.6)B.k(u-.28,u-.02,.94,1.1,v-.22,v+.04,'padat',W.logam)}
    else{B.k(u-.1,u+.1,1.25,1.28,a+.1,b-.1,'padat',W.logam,'');for(const v of[a+.1,b-.13])B.k(u-.02,u+.02,.89,1.25,v,v+.03,'padat',W.logam,'ab');for(let v=a+.35;v<b-.2;v+=.42)B.k(u-.05,u+.05,1.28,1.42+KA.acak()*.1,v,v+.1,'padat',[0xd9b45c,0x7fb0c0,0xb5685a,0xe8e8e0][KA.acak()*4|0]);
     for(let v=a+.5;v<b-.3;v+=1.1)for(const s of[-1,1]){const q=u+s*.28;B.k(q-.08,q+.08,.89,.93,v-.1,v+.1,'padat',W.gelap);B.k(q-.03,q+.03,.93,1.2,v+.04,v+.09,'padat',W.putih);B.k(q-.035,q+.035,1.08,1.24,v-.06,v+.06,'padat',W.putih)}}
    for(let v=a+.5;v<b-.3;v+=1.1)for(const s of[-1,1])bangku(B,u+s*.68,v)})}}},
 dapurlab(B,r){ISI.lab(B,r,{jenis:1})},
 bengkel(B,r){ISI.lab(B,r,{jenis:1})},
 dapur(B,r){ISI.lab(B,r,{jenis:1});B.t(.08,.85,B.V-1.8,B.V-.1,()=>lemari(B,.08,.85,B.V-1.8,B.V-.1,1.95,W.logam))},
 osce(B,r){const L=B.L,V=B.V;B.t(L-1,L-.12,V-2.1,V-.15,()=>ranjang(B,L-1,L-.12,V-2.1,V-.15));B.t(.1,.65,V-1.5,V-.3,()=>{meja(B,.1,.65,V-1.5,V-.3);B.k(.2,.45,.74,.9,V-1.2,V-.9,'padat',W.putih)});B.t(.75,1.2,V-1.15,V-.7,()=>kursi(B,.97,V-.92,2));B.papan(L*.55,L*.9,1.25,1.7,.09,0xcfe6ea);B.k(L-1.15,L-1.12,.5,1.95,V-2,V-.3,'padat',0xb8d8d0,'')},
 oscegigi(B,r){const L=B.L,V=B.V;kursigigi(B,L*.42,V*.58);B.t(L-.62,L-.08,1.3,V-.3,()=>{konter(B,L-.62,L-.08,1.3,V-.3);B.k(L-.4,L-.3,.89,1.2,1.7,2,'padat',W.putih)})},
 labgigi(B,r){const L=B.L,V=B.V;B.papan(L*.15,L*.6,.95,2.05,.09,0xfdfdfb);for(let v=3;v<V-1.1;v+=2.3)for(let u=1.1;u<L-1.6;u+=2)kursigigi(B,u,v);B.t(L-.66,L-.08,1.4,V-.4,()=>{konter(B,L-.66,L-.08,1.4,V-.4);B.k(L-.4,L-.08,1.5,2.05,1.4,V-.4,'padat',W.krem,'')})},
 klinikgigi(B,r){const L=B.L,V=B.V;for(let v=3.2;v<V-1.2;v+=3)for(let u=1.6;u<L-1.2;u+=2.7)B.t(u-1.3,u+1.3,v-1.2,v+1.2,()=>{B.k(u-1.28,u-1.24,0,1.4,v-1.1,v+1.1,'padat',0xd5e4e2)},true)&&kursigigi(B,u,v);for(let u=1;u<L-3;u+=4)B.t(u,u+3,V-.7,V-.1,()=>konter(B,u,u+3,V-.7,V-.1))},
 gigi(B,r){const n=Math.floor(B.L/2.8);for(let i=0;i<n;i++)kursigigi(B,(i+.5)*B.L/n,B.V*.6);B.t(1,B.L-1,B.V-.62,B.V-.08,()=>konter(B,1,B.L-1,B.V-.62,B.V-.08))},
 siap(B,r){const L=B.L,V=B.V;B.t(L-.7,L-.08,1.1,V-.2,()=>{konter(B,L-.7,L-.08,1.1,V-.2);B.k(L-.4,L-.08,1.45,2.05,1.1,V-.2,'padat',W.krem,'')});B.t(.08,.55,1.2,V-.2,()=>rak(B,.08,.55,1.2,V-.2,4,1.9,1));if(L>3)B.t(L/2-.4,L/2+.4,V*.45,V*.45+1.6,()=>meja(B,L/2-.4,L/2+.4,V*.45,V*.45+1.6,.85,W.logam))},
 steril(B,r){const L=B.L,V=B.V;for(let u=.4;u<L-.9;u+=.95)B.t(u,u+.8,V-.8,V-.08,()=>{lemari(B,u,u+.8,V-.8,V-.08,1.65,W.logam);B.k(u+.15,u+.65,.75,1.25,V-.83,V-.8,'padat',W.gelap,'');B.k(u+.1,u+.7,1.35,1.5,V-.82,V-.8,'padat',0x9fd0c8,'')});B.t(.08,.7,1.2,V-1.1,()=>konter(B,.08,.7,1.2,V-1.1,W.logam));B.t(L-.6,L-.08,1.2,V-1.1,()=>rak(B,L-.6,L-.08,1.2,V-1.1,4,1.9,1))},
 gudang(B,r){const L=B.L,V=B.V;for(const[a,b]of[[.08,.58],[L-.58,L-.08]])for(let v=.3;v<V-.6;v+=1.7){const e=Math.min(V-.1,v+1.6);if(e-v>.6)B.t(a,b,v,e,()=>rak(B,a,b,v,e,4,2,1))}for(let u=1.6;u<L-2;u+=1.7)B.t(u,u+1.5,V-.6,V-.08,()=>rak(B,u,u+1.5,V-.6,V-.08,4,2,1))},
 arsip(B,r){const L=B.L,V=B.V;for(let u=.1;u<L-.5;u+=1.5)B.t(u,u+.45,1,V-.1,()=>rak(B,u,u+.45,1,V-.1,5,2.1,2));for(let u=.1;u<L-1.4;u+=1.45)B.t(u,u+1.35,V-.5,V-.08,()=>rak(B,u,u+1.35,V-.5,V-.08,5,2.1,2))},
 loker(B,r){const L=B.L,V=B.V;for(const[a,b]of[[.08,.53],[L-.53,L-.08]])for(let v=.2;v<V-.5;v+=.45)B.t(a,b,v,v+.43,()=>lemari(B,a,b,v,v+.43,1.85,[0x7fa6b5,0x8fb5a5][Math.round(v/.45)%2]));if(L>2.4)B.t(L/2-.2,L/2+.2,1.2,V-.6,()=>B.k(L/2-.2,L/2+.2,.4,.46,1.2,V-.6,'kayu',W.kayu,''))},
 kantor(B,r){const L=B.L,V=B.V;for(let v=1.5;v<V-1;v+=2.2)for(let u=.95;u<L-.7;u+=1.9)mejaKerja(B,u,v);for(let u=.1;u<L-.9;u+=.95)B.t(u,u+.9,V-.48,V-.08,()=>lemari(B,u,u+.9,V-.48,V-.08,1.2,W.krem))},
 pimpinan(B,r){const L=B.L,V=B.V;mejaKerja(B,L*.68,V*.68);B.t(.2,.95,V*.35,V*.35+2.2,()=>sofa(B,.2,.95,V*.35,V*.35+2.2,3,W.kayuTua));B.t(1.4,2.1,V*.35+.5,V*.35+1.7,()=>meja(B,1.4,2.1,V*.35+.5,V*.35+1.7,.42));B.t(L-.5,L-.08,1.2,V*.45,()=>rak(B,L-.5,L-.08,1.2,V*.45,5,2.1,2));pot(B,.5,V-.5);pot(B,L-.5,V-.5)},
 rapat(B,r){const L=B.L,V=B.V,p=L>V,a=p?1.4:L/2-.6,b=p?L-1.2:L/2+.6,c=p?V/2-.6:1.5,d=p?V/2+.6:V-1.2;B.t(a,b,c,d,()=>{meja(B,a,b,c,d,.74,W.kayuTua)});if(p)for(let u=a+.4;u<b-.2;u+=.75){B.t(u-.22,u+.22,c-.75,c-.3,()=>kursi(B,u,c-.5,1,W.gelap));B.t(u-.22,u+.22,d+.3,d+.75,()=>kursi(B,u,d+.5,0,W.gelap))}else for(let v=c+.4;v<d-.2;v+=.75){B.t(a-.75,a-.3,v-.22,v+.22,()=>kursi(B,a-.5,v,3,W.gelap));B.t(b+.3,b+.75,v-.22,v+.22,()=>kursi(B,b+.5,v,2,W.gelap))}B.k(L/2-.9,L/2+.9,1.1,2.1,V-.14,V-.1,'padat',W.gelap,'')},
 kontrol(B,r){const L=B.L,V=B.V;B.t(.3,L-.3,V-.85,V-.1,()=>{meja(B,.3,L-.3,V-.85,V-.1);for(let u=.7;u<L-.5;u+=.7)layar(B,u,V-.4,.74,true)});for(let u=.9;u<L-.5;u+=1.2)B.t(u-.22,u+.22,V-1.4,V-.95,()=>kursi(B,u,V-1.2,1,W.gelap));for(let u=.4;u<L-.8;u+=.75)B.k(u,u+.7,1.5,1.95,V-.12,V-.09,'padat',0x6f97a8,'')},
 toilet(B,r){const L=B.L,V=B.V,n=Math.max(1,Math.floor((L-.2)/1)),w=(L-.16)/n,v0=V-1.5,c=0xd9e0de;for(let i=0;i<=n;i++){const u=Math.min(L-.1,.08+i*w);B.k(u-.02,u+.02,.12,2.05,v0,V-.08,'padat',c,'')}for(let i=0;i<n;i++){const u=.08+(i+.5)*w;B.k(u-w/2+.05,u+w/2-.05,.14,2.02,v0,v0+.03,'padat',0x8fb0ae,'');kloset(B,u,V-.7,1)}B.h(0,L,v0,V);
  for(let v=1.05;v<v0-.9;v+=.8)B.t(.08,.56,v,v+.6,()=>{B.k(.08,.56,.74,.86,v,v+.6,'padat',W.putih,'');B.k(.08,.1,1.15,1.95,v,v+.6,'padat',0xb9d3d9,'')})},
 cuci(B,r){const L=B.L,V=B.V;for(let u=.2;u<L-.7;u+=.72)B.t(u,u+.65,V-.75,V-.1,()=>{B.k(u,u+.65,0,.88,V-.75,V-.1,'padat',W.putih);B.k(u+.14,u+.51,.25,.62,V-.77,V-.75,'padat',W.gelap,'');B.k(u,u+.65,1,1.88,V-.75,V-.1,'padat',0xeceff0);B.k(u+.14,u+.51,1.25,1.62,V-.77,V-.75,'padat',0x55707a,'')});if(V>4)B.t(1,L-1,V*.45,V*.45+.8,()=>meja(B,1,L-1,V*.45,V*.45+.8,.88))},
 bersama(B,r){const L=B.L,V=B.V;B.t(.3,1.1,V*.25,V*.25+2.4,()=>sofa(B,.3,1.1,V*.25,V*.25+2.4,3));B.t(1.6,2.3,V*.25+.6,V*.25+1.8,()=>meja(B,1.6,2.3,V*.25+.6,V*.25+1.8,.42));for(let u=3.6;u<L-1;u+=2.4)for(let v=V*.3;v<V-1.2;v+=2.6)B.t(u-.4,u+.4,v-1,v+1,()=>{meja(B,u-.4,u+.4,v-.45,v+.45);kursi(B,u,v-.75,1);kursi(B,u,v+.75,0)});pot(B,L-.5,V-.5);pot(B,.5,V-.5)},
 lounge(B,r){ISI.tunggu(B,r)},
 tamu(B,r){const L=B.L,V=B.V;for(let v=1.8;v<V-1.6;v+=2.8)for(const s of[0,1]){const u=s?L*.75:L*.25;B.t(u-1,u+1,v-.9,v+.9,()=>{sofa(B,u-1,u+1,v+.3,v+.9,0);meja(B,u-.5,u+.5,v-.5,v,.42)})}pot(B,.5,V-.5);pot(B,L-.5,V-.5)},
 tunggu(B,r){const L=B.L,V=B.V;for(let v=1.6;v<V-.8;v+=1.7)for(let u=.5;u+2<L-.3;u+=2.6)B.t(u,u+2,v,v+.6,()=>{for(let i=0;i<4;i++)kursi(B,u+.25+i*.5,v+.3,0,r.jenis==='lounge'?0xc98a4b:W.hijau)});pot(B,L-.45,V-.45)},
 lobi(B,r){const L=B.L,V=B.V;if(L>9&&r.o.meja!==0){const u=L*.28;B.t(u-1.7,u+1.7,V*.45,V*.45+.8,()=>{B.k(u-1.7,u+1.7,0,1.08,V*.45,V*.45+.3,'kayu',W.kayu,'b');B.k(u-1.75,u+1.75,1.08,1.13,V*.45-.04,V*.45+.42,'padat',W.putih,'');layar(B,u-.6,V*.45+.5,.9)})}for(let u=1;u<L-2.2;u+=3.4)for(const v of[V*.3,V*.72])B.t(u,u+1.9,v-.38,v+.38,()=>sofa(B,u,u+1.9,v-.38,v+.38,v>V/2?0:1));for(const[u,v]of[[.45,.45],[L-.45,.45],[.45,V-.45],[L-.45,V-.45]])pot(B,u,v)},
 resepsionis(B,r){const L=B.L,V=B.V;B.t(.8,L-.8,.75,1.45,()=>{B.k(.8,L-.8,0,1.08,.75,1.05,'kayu',W.kayu,'b');B.k(.75,L-.75,1.08,1.13,.7,1.15,'padat',W.putih,'');layar(B,L*.35,1.3,.95,true);layar(B,L*.65,1.3,.95,true)});for(const f of[.35,.65])B.t(L*f-.22,L*f+.22,1.7,2.15,()=>kursi(B,L*f,1.92,0,W.gelap));B.k(L/2-1.3,L/2+1.3,1.3,2.1,V-.12,V-.09,'anyam',0xffffff,'')},
 terbuka(B,r){const L=B.L,V=B.V;for(let u=1.3;u<L-1.2;u+=3.2)for(let v=1.6;v<V-1.2;v+=2.3){mejaKerja(B,u,v);mejaKerja(B,u+1.42,v);B.t(u-.7,u+2.12,v-.42,v-.38,()=>B.k(u-.7,u+2.12,.3,1.25,v-.42,v-.38,'padat',0x8fb5b2),true)}},
 pantri(B,r){const L=B.L,V=B.V;B.t(.5,L-.2,V-.65,V-.08,()=>{konter(B,.5,L-.2,V-.65,V-.08);B.k(.5,L-.2,1.45,2.05,V-.42,V-.08,'padat',W.kayu,'')});B.t(.08,.7,1.1,1.75,()=>lemari(B,.08,.7,1.1,1.75,1.7,W.logam))},
 kantin(B,r){const L=B.L,V=B.V;for(let u=1.6;u<L-1.2;u+=2.5)for(let v=1.7;v<V-.9;v+=2.25)B.t(u-.75,u+.75,v-.95,v+.95,()=>{meja(B,u-.6,u+.6,v-.38,v+.38,.74,0xd9a679);for(const s of[-.3,.3]){kursi(B,u+s,v-.68,1,0xd07f3f);kursi(B,u+s,v+.68,0,0xd07f3f)}})},
 serba(B,r){const L=B.L,V=B.V;for(let v=2;v<V-1.6;v+=2.3)for(let u=1.3;u<L-1.2;u+=2.3)B.t(u-.75,u+.75,v-.95,v+.95,()=>{meja(B,u-.7,u+.7,v-.35,v+.35);kursi(B,u-.3,v-.68,1);kursi(B,u+.3,v+.68,0)});B.papan(L*.3,L*.3+Math.min(2.6,L*.5),.95,2.05,.09,0xfdfdfb);for(let u=.2;u<L-1.4;u+=1.5)B.t(u,u+1.4,V-.5,V-.08,()=>rak(B,u,u+1.4,V-.5,V-.08,3,1.4,2))},
 periksa(B,r){const L=B.L,V=B.V;B.t(L-1,L-.12,V-2.2,V-.2,()=>ranjang(B,L-1,L-.12,V-2.2,V-.2));B.t(.12,.75,V-1.9,V-.6,()=>{meja(B,.12,.75,V-1.9,V-.6);B.k(.2,.24,.84,1.16,V-1.5,V-1,'padat',W.gelap,'')});B.t(.95,1.4,V-1.45,V-1,()=>kursi(B,1.17,V-1.22,2));B.k(L-1.2,L-1.17,.4,2,V-2.2,V-.3,'padat',0xb8d8d0,'')},
 tindakan(B,r){const L=B.L,V=B.V;for(let u=1.1;u<L-.6;u+=2.1)B.t(u-.5,u+.5,V-2.3,V-.2,()=>{ranjang(B,u-.45,u+.45,V-2.2,V-.2);B.k(u+.55,u+.58,0,1.9,V-.6,V-.57,'padat',W.logam,'b')});B.t(L-.62,L-.08,.9,V-2.5,()=>konter(B,L-.62,L-.08,.9,V-2.5))},
 genset(B,r){const L=B.L,V=B.V;for(let u=3;u<L-2;u+=5)B.t(u-.9,u+.9,V*.4,V*.4+3.6,()=>{B.k(u-.7,u+.7,.2,1.6,V*.4,V*.4+3.4,'padat',0xc9a23c);B.k(u-.9,u+.9,0,.2,V*.4,V*.4+3.6,'padat',W.gelap);B.k(u-.12,u+.12,1.6,3.1,V*.4+2.6,V*.4+2.84,'padat',W.abu)});for(let u=.6;u<L-1;u+=1)B.t(u,u+.95,V-.75,V-.1,()=>lemari(B,u,u+.95,V-.75,V-.1,2,0xb7bec0))},
 panel(B,r){for(let u=.4;u<B.L-1;u+=1)B.t(u,u+.95,B.V-.8,B.V-.1,()=>lemari(B,u,u+.95,B.V-.8,B.V-.1,2.05,0xa9b2b5))},
 aula(B,r){const y=F.y,x0=X(1502),x1=X(1550),a=Z(893),b=Z(994),A=Z(884),Bz=Z(1003);kotak(x0,x1,y,y+1,a,b,'kayu',W.kayuTua,'ab');poli([[x0,y+1,b],[x1,y+1,b],[x1,y+1,a],[x0,y+1,a]],'dek',0xd6a672);
  const p=X(1532),q=X(1548);F.naik.push([x0,x1,a,b,()=>1],[p,q,A,a,(x,z)=>(z-A)/(a-A)],[p,q,b,Bz,(x,z)=>(Bz-z)/(Bz-b)]);halang(x0,p,A,a);halang(q,x1,A,a);halang(x0,p,b,Bz);halang(q,x1,b,Bz);for(let i=0;i<5;i++){const h=(i+1)*.2-.02;kotak(p,q,y,y+h,A+(a-A)*i/5,a,'kayu',W.kayu,'b');kotak(p,q,y,y+h,b,Bz-(Bz-b)*i/5,'kayu',W.kayu,'b')}
  kotak(x1-.25,x1-.1,y+1,y+5.4,Z(905),Z(982),'padat',0x7a2b2b,'b');kotak(x1-.33,x1-.27,y+2.2,y+4.8,Z(925),Z(962),'padat',0xf7f7f2,'');kotak(x0+.8,x0+1.3,y+1,y+2.1,Z(910)-.35,Z(910)+.35,'kayu',W.kayu,'b');
  for(let i=0;i<22;i++){const x=X(1320+i*7.6);for(const[s,e]of[[893,942],[949,998]]){for(let j=0;j<13;j++){const z=Z(s)+(Z(e)-Z(s))*(j+.5)/13;kotak(x-.22,x+.2,y+.36,y+.45,z-.22,z+.22,'padat',0x9c2f35,'b');kotak(x-.28,x-.2,y+.3,y+.92,z-.22,z+.22,'padat',0x84262c,'b')}kotak(x-.1,x+.05,y,y+.36,Z(s),Z(e),'padat',W.gelap,'ab');halang(x-.26,x+.18,Z(s),Z(e))}}},
 masjid(B,r){const{a,b,c,d}=r,y=F.y,z=(c+d)/2;for(let x=a+2.2;x<b-.8;x+=1.25){poli([[x,y+.012,d-.5],[x+1.05,y+.012,d-.5],[x+1.05,y+.012,c+.5],[x,y+.012,c+.5]],'karpet',0x2f7a5c);poli([[x+.05,y+.016,d-.5],[x+.12,y+.016,d-.5],[x+.12,y+.016,c+.5],[x+.05,y+.016,c+.5]],'padat',0xe0c77a)}
  kotak(a+.1,a+.2,y,y+2.9,z-1.25,z+1.25,'anyam',0xffffff,'b');kotak(a+.2,a+.24,y,y+2.3,z-.75,z+.75,'padat',0x2f5f50,'b');kotak(a+.35,a+1.35,y,y+.6,z+1.6,z+2.6,'kayu',W.kayu,'b');kotak(a+1,a+1.35,y+.6,y+1.35,z+1.7,z+2.5,'kayu',W.kayuTua,'b');halang(a,a+1.4,z+1.5,z+2.7);for(const s of[c+.35,d-.35]){kotak(a+3,a+4.6,y,y+1.1,s-.18,s+.18,'kayu',W.kayu,'b');halang(a+3,a+4.6,s-.2,s+.2)}},
 lift(){},poros(){},tangga(){},lorong(){},selasar(){},jembatan(){}
};
const LANTAI={kamar:['dek',0xe6cfae],kelas:['ubin',0xe9e4d8],aula:['karpet',0x8b8f94],masjid:['ubin',0xe9e4d8],toilet:['ubin',0xc4d6d8],kantor:['karpet',0x9fb0b3],rapat:['karpet',0x8fa3a8],pimpinan:['dek',0xc99b6b],terbuka:['karpet',0xa7b3b0],genset:['beton',0xb0aca6],panel:['beton',0xb0aca6],gudang:['ubin',0xd2cfc8],bengkel:['beton',0xc9c5bf],tangga:['ubin',0xcfcac0],perpus:['karpet',0xb5a78c],lounge:['dek',0xd9b98f],bersama:['dek',0xd9b98f],tamu:['dek',0xd9b98f]};

/* ---------- papan nama ruang, satu gambar untuk satu lantai ---------- */
function papanNama(G,T){if(!T.length)return;const nama=[...new Set(T.map(t=>t.s))],n=64,c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';
 nama.slice(0,n).forEach((s,i)=>{const x=i%4*256,y=(i>>2)*64;g.fillStyle=s==='Pintu keluar'?'#16803c':'#0b4f4c';g.fillRect(x,y,256,64);const baris=[];let b='';g.font='600 25px Inter,Arial,sans-serif';for(const k of s.split(' ')){const t=b?b+' '+k:k;if(b&&g.measureText(t).width>236){baris.push(b);b=k}else b=t}baris.push(b);if(baris.length>2)baris.splice(1,9,baris.slice(1).join(' '));g.fillStyle='#fff';baris.forEach((k,j)=>g.fillText(k,x+128,y+33+(j-(baris.length-1)/2)*27,240))});
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const p=[],uv=[],ix=[];T.forEach(({s,x,z,nx,nz,y})=>{const i=nama.indexOf(s);if(i>=n)return;const u=i%4/4,v=1-(i>>2)/16,q=p.length/3,w=.56,h=.14,rx=nz,rz=-nx;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x+rx*a*w,y+b*h,z+rz*a*w);uv.push(u+(a>0?.25:0),v-(b>0?0:1/16))}ix.push(q,q+1,q+2,q,q+2,q+3)});
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));b.setIndex(ix);const m=new THREE.Mesh(b,new THREE.MeshBasicMaterial({map:t}));m.userData.sendiri=true;m.renderOrder=2;G.add(m)}

/* ---------- dinding ---------- */
function segmen(C){const di=(x,z)=>{const k=C.find(k=>x>k.a&&x<k.b&&z>k.c&&z<k.d);return k?k.r:null},S=[],un=L=>[...new Set(L.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b),gx=un(C.flatMap(k=>[k.a,k.b])),gz=un(C.flatMap(k=>[k.c,k.d]));
 for(const sb of[0,1])for(const g of sb?gz:gx){const P=sb?gx:gz;let z=null;for(let i=1;i<P.length;i++){const m=(P[i-1]+P[i])/2;if(P[i]-P[i-1]<.02)continue;const A=sb?di(m,g-.03):di(g-.03,m),B=sb?di(m,g+.03):di(g+.03,m);if(A===B||buka(A)&&buka(B)){z=null;continue}if(z&&z.A===A&&z.B===B&&z.t1===P[i-1])z.t1=P[i];else S.push(z={sb,g,t0:P[i-1],t1:P[i],A,B,o:[]})}}return S}
function pasangPintu(s,t,w,dari,luar){const e=w/2+.12;if(s.t1-s.t0<w+.1)w=s.t1-s.t0-.14;t=Math.max(s.t0+Math.min(e,(s.t1-s.t0)/2),Math.min(s.t1-Math.min(e,(s.t1-s.t0)/2),t));if(s.o.some(o=>o.luar===luar&&Math.abs(o.t-t)<.5))return;const o={t,t0:t-w/2,t1:t+w/2,h0:0,h1:luar?2.4:2.1,pintu:1,dari,luar};s.o.push(o);const n=1.05;F.jalur.push(s.sb?[o.t0-.1,o.t1+.1,s.g-n,s.g+n]:[s.g-n,s.g+n,o.t0-.1,o.t1+.1]);o.s=s;return o}
function gambarDinding(s){const y=F.y,H=F.H,luar=!s.A||!s.B,d=luar?.1:.07,r=s.A||s.B,b=(t0,t1,h0,h1,e=d,k='tembok',w=W.dinding,lewat='')=>s.sb?kotak(t0,t1,y+h0,y+h1,s.g-e,s.g+e,k,w,lewat):kotak(s.g-e,s.g+e,y+h0,y+h1,t0,t1,k,w,lewat);
 const hb=(t0,t1)=>s.sb?halang(t0,t1,s.g-d,s.g+d):halang(s.g-d,s.g+d,t0,t1);
 const tepi=luar&&/^(selasar|jembatan)$/.test(r.jenis);
 /* jendela pada bagian yang tidak terpakai pintu */
 const j=r.jenis;let jd=null;if(luar&&!tepi){if(/^(lobi|kantin|tunggu|terbuka|lorong|lounge|masjid|resepsionis|bersama|tamu)$/.test(j)&&!(j==='masjid'&&!s.sb&&s.g<(r.a+r.b)/2))jd=[.12,Math.min(F.plafon-.25,3.1),.25];else if(j==='kamar')jd=[.05,2.35,.75];else if(j==='toilet')jd=[1.75,2.3,.5];else if(j==='aula')jd=null;else if(!/^(tangga|lift|poros|gudang|steril|panel|genset|aula|arsip|kontrol|masjid)$/.test(j))jd=[.9,2.55,.4]}
 else if(!luar){const T=buka(s.A)?s.B:buka(s.B)?s.A:null;if(T&&/^(lab|dapurlab|kantor|rapat|kantin|labgigi|klinikgigi|bengkel|serba)$/.test(T.jenis)&&s.t1-s.t0>2.6)jd=[1.1,2.1,.35]}
 const O=s.o.slice().sort((a,b)=>a.t0-b.t0);if(jd){let p=s.t0;const J=[];for(const o of[...O,{t0:s.t1,t1:s.t1}]){const a=p+(jd[2]),e=o.t0-(jd[2]);if(e-a>.6)J.push({t0:a,t1:e,h0:jd[0],h1:jd[1],kaca:1});p=o.t1}O.push(...J);O.sort((a,b)=>a.t0-b.t0)}
 let p=s.t0;for(const o of O){if(!tepi&&o.t0>p)b(p,o.t0,0,H,d,'tembok',W.dinding,'ab');if(o.t0>p)hb(p,o.t0);p=o.t1;if(tepi)continue;if(o.h1<H)b(o.t0,o.t1,o.h1,H,d,'tembok',W.dinding,'a');if(o.h0>.06)b(o.t0,o.t1,0,o.h0,d,'tembok',W.dinding,'b');if(o.kaca)hb(o.t0,o.t1);
  if(o.kaca){const q=(t,h,...x)=>s.sb?[t,y+h,s.g]:[s.g,y+h,t];poli([q(o.t0,o.h0),q(o.t1,o.h0),q(o.t1,o.h1),q(o.t0,o.h1)],'bening',0xbfe0e2);const n=Math.max(1,Math.round((o.t1-o.t0)/1.5));for(let i=0;i<=n;i++){const t=o.t0+(o.t1-o.t0)*i/n;b(t-.025,t+.025,o.h0,o.h1,.035,'padat',W.kusen,'ab')}for(const h of[o.h0,o.h1-.05])b(o.t0,o.t1,h,h+.05,.035,'padat',W.kusen,'')}
  if(o.pintu&&!o.lewat){for(const t of[o.t0,o.t1-.05])b(t,t+.05,0,o.h1,d+.02,'padat',W.kusen,'ab');b(o.t0,o.t1,o.h1-.05,o.h1,d+.02,'padat',W.kusen,'');
   const ke=o.dari,arah=s.A===ke?-1:1,w=o.t1-o.t0,daun=(t,l)=>{const a=s.g+arah*d,e=s.g+arah*(d+l),q=o.luar?'bening':'padat',c=o.luar?0x9fc9cc:W.daun;s.sb?kotak(t-.02,t+.02,y+.02,y+o.h1-.06,a,e,q,c,''):kotak(a,e,y+.02,y+o.h1-.06,t-.02,t+.02,q,c,'')};
   if(ke&&ke.jenis!=='toilet'||o.luar){if(w>1.2){daun(o.t0+.06,w/2-.06);daun(o.t1-.06,w/2-.06)}else daun(o.t0+.06,w-.1)}
   /* papan nama di sisi luar ruang; di atas pintu keluar papan menghadap ke dalam */
   const n=o.luar?(s.A?-1:1):-arah,e=s.g+n*(d+.03),m=(o.t0+o.t1)/2,nama=o.luar?'Pintu keluar':ke&&ke.nama;if(nama)F.papan.push({s:nama,x:s.sb?m:e,z:s.sb?e:m,nx:s.sb?0:n,nz:s.sb?n:0,y:y+(o.luar?2.6:2.28)})}}
 if(s.t1>p){if(!tepi)b(p,s.t1,0,H,d,'tembok',W.dinding,'ab');hb(p,s.t1)}}

/* ---------- tangga berbentuk U yang bisa dinaiki ----------
   v < D0 datar di lantai ini, lalu lajur kanan (u > L/2) naik dan lajur kiri turun sampai bordes di antara dua lantai */
const D0=1.5,D1=1.3;
function tangga(r){const B=bingkai(r,r.o.ujung),{L,V}=B,Y=F.Y,l=F.l,n=Y.length-1,y=F.y;r.B=B;r.naik=l<n?Y[l]-Y[l-1]:0;r.turun=l>1?Y[l-1]-Y[l-2]:0;const va=D0,vb=V-D1;
 const lari=(kanan,y0,y1)=>{const N=Math.max(2,Math.round(Math.abs(y1-y0)/.175)),a=kanan?L/2+.05:.08,b=kanan?L-.08:L/2-.05;for(let i=0;i<N;i++){const h=y0+(y1-y0)*(y1>y0?(i+1)/N:i/N)-y;B.k(a,b,h-.19,h,va+(vb-va)*i/N,va+(vb-va)*(i+1)/N,'padat',0xd8d3c8,'')}
  const P=(u,h,v)=>{const q=B.p(u,v);return[q[0],h,q[1]]},m=[P(a,y0-.2,va),P(b,y0-.2,va),P(b,y1-.2,vb),P(a,y1-.2,vb)];poli(m,'padat',0xe6e2d8,0,1);const u=kanan?L/2+.07:L/2-.07;batang(P(u,y0+.9,va),P(u,y1+.9,vb),.05,'padat',W.kusen);for(let i=0;i<=5;i++){const v=va+(vb-va)*i/5,h=y0+(y1-y0)*i/5;batang(P(u,h,v),P(u,h+.9,v),.03,'padat',W.gelap)}};
 const bordes=h=>B.k(.08,L-.08,h-y-.18,h-y,vb,V-.08,'ubin',0xd8d3c8,''),lantai=h=>B.k(.08,L-.08,h-y-.2,h-y,.08,va,'ubin',0xd8d3c8,'');
 const badan=(y0,y1)=>{for(const[u0,u1,v0,v1]of[[0,L,-.06,.06],[0,L,V-.06,V+.06],[-.06,.06,0,V],[L-.06,L+.06,0,V]])B.k(u0,u1,y0-y,y1-y,v0,v1,'tembok',W.dinding,'ab')};
 if(l<n){const m=y+r.naik/2,z=Y[l];lari(1,y,m);bordes(m);lari(0,z,m);lantai(z);badan(z,z+3);B.k(0,L,z-y+2.9,z-y+3,0,V,'padat',W.dinding,'')}else{B.k(L/2,L-.08,.0,.95,va,va+.06,'padat',W.kusen,'b');B.k(0,L,F.H-.1,F.H,0,V,'padat',W.dinding,'')}
 if(l>1){const m=y-r.turun/2,z=Y[l-2];lari(0,y,m);bordes(m);lari(1,z,m);lantai(z);badan(z,y)}else{B.datar(.08,L-.08,va,V-.08,0,'ubin',0xcfcac0);B.k(.08,L/2,0,.95,va,va+.06,'padat',W.kusen,'b')}}

/* ---------- lift ---------- */
function lift(r){const s=r.o.hadap,B=bingkai(r,s),m=B.L/2,w=Math.min(.65,B.L/2-.2);const d=.12;for(const[a,b]of[[m-w,m-.01],[m+.01,m+w]])B.k(a,b,.02,2.1,-d,-d+.03,'padat',W.logam,'');B.k(m-w-.1,m-w,0,2.2,-d-.02,-d+.03,'padat',W.gelap,'');B.k(m+w,m+w+.1,0,2.2,-d-.02,-d+.03,'padat',W.gelap,'');B.k(m-w-.1,m+w+.1,2.1,2.2,-d-.02,-d+.03,'padat',W.gelap,'');B.k(m+w+.16,m+w+.24,1.05,1.25,-d,-d+.03,'padat',W.hijau,'');
 const n={s:[0,1],u:[0,-1],t:[1,0],b:[-1,0]}[s],q=B.p(m,-.13);F.papan.push({s:r.nama,x:q[0],z:q[1],nx:n[0],nz:n[1],y:F.y+2.4});const f=B.p(m,-1);F.lift.push({x:f[0],z:f[1],yaw:Math.atan2(-n[0],-n[1]),barang:/barang/.test(r.nama)})}

/* ---------- perpustakaan bundar ---------- */
const RB=6.3;
function bundar(r){const{x,z}=r,y=F.y,l=F.l,N=32,P=(a,q,h)=>[x+Math.sin(a)*q,y+h,z+Math.cos(a)*q],H=F.H,h=F.plafon;poli([...Array(N).keys()].map(i=>P(i/N*2*PI,RB,0)),'karpet',0xb5a78c);poli([...Array(N).keys()].reverse().map(i=>P(i/N*2*PI,RB,h)),'plafon',0xffffff);
 for(let i=0;i<N;i++){const a=(i-.5)/N*2*PI,b=(i+.5)/N*2*PI,m=i/N*2*PI,bolong=l>1&&Math.abs(i-16)<=1||l===1&&i===0||l===2&&i===24;for(const[p,q,k,w]of bolong?[[2.5,H,'padat',W.dinding]]:[[0,.35,'padat',W.dinding],[.35,h-.1,'bening',0xbfe0e2],[h-.1,H,'padat',W.dinding]])poli([P(b,RB,p),P(a,RB,p),P(a,RB,q),P(b,RB,q)],k,w,0,k==='padat');const c=P(a,RB-.04,0);kotak(c[0]-.04,c[0]+.04,y,y+h,c[2]-.04,c[2]+.04,'padat',W.kusen,'ab')}
 /* rak buku melingkar dan meja baca */
 const G=(cx,cz,p)=>{const s=[cx-.9,cx+.9,cz-.6,cz+.6];return bingkai({a:s[0],b:s[1],c:s[2],d:s[3]},p)};for(let i=0;i<16;i++){const a=(i+.5)/16*2*PI;if(l>1&&i>5&&i<10||l===1&&(i===0||i===15)||l===2&&(i===11||i===12)||i%4===1&&l!==1)continue;const c=P(a,RB-1.05,0),t=Math.abs(Math.sin(a))>.7;const B=bingkai({a:c[0]-(t?.2:.75),b:c[0]+(t?.2:.75),c:c[2]-(t?.75:.2),d:c[2]+(t?.75:.2)},'u');rak(B,0,B.L,0,B.V,4,l===3?1.5:1.9,2);B.h(0,B.L,0,B.V)}
 for(let i=0;i<4;i++){const a=(i+.5)/4*2*PI,c=P(a,2.6,0),B=G(c[0],c[2],'u');meja(B,.3,1.5,.35,.85,.74);kursi(B,.6,.1,1,0xc98a4b);kursi(B,1.2,1.1,0,0xc98a4b);B.h(.3,1.5,0,1.2)}
 const B=G(x,z,'u');B.k(.4,1.4,0,.45,.1,1.1,'padat',0x6f8f5f,'b');B.h(.4,1.4,.1,1.1);
 if(l===1)F.papan.push({s:'Pintu keluar',x,z:z+RB-.1,nx:0,nz:-1,y:y+2.65});if(l===2)F.papan.push({s:'Pintu keluar',x:x-RB+.1,z,nx:1,nz:0,y:y+2.65})}
const bundarTolak=(l,x,z)=>{const p=KA.PERPUS,dx=x-p.x,dz=z-p.z;if(Math.hypot(dx,dz)<RB-.25)return false;if(l>1&&dz<0&&Math.abs(dx)<1.6)return false;if(l===1&&dz>0&&Math.abs(dx)<.75)return false;if(l===2&&dx<0&&Math.abs(dz)<.75)return false;return true};

/* ---------- susun satu lantai ---------- */
/* lubang ke gedung sebelah: [gedung, lantai awal, lantai akhir, x tetap | 0, y tetap | 0, awal, akhir] */
const LEWAT=[[6,2,6,1180,0,438,466],[5,2,6,1180,0,438,466],[6,2,3,0,518,1070,1105],[7,2,3,0,518,1070,1105],[7,2,3,0,546,1070,1105]];
const SIMPAN=new Map();
KA.jumlahLantai=g=>KA.TINGGI[g].length-1;
function susun(g,l){bahan();const Y=KA.TINGGI[g],dasar=g===4?.32:.17,naik=Y.map((v,i)=>v+(i?.02:dasar)),y=naik[l-1],H=naik[l]-y;F={g,l,Y:naik,y,H,plafon:g===3?3.5:g===4?4.05:Math.min(3.5,H-.5),halang:[],jalur:[],papan:[],lift:[],naik:[],R:[],C:[]};
 F.R=KA.DENAH[g]?KA.DENAH[g](l).map((r,i)=>({i,a:X(r[0]),b:X(r[1]),c:Z(r[2]),d:Z(r[3]),jenis:r[4],nama:r[5],o:r[6]||{}})):[];if(g===7&&l===1)F.R=[];
 for(const r of F.R){F.C.push({a:r.a,b:r.b,c:r.c,d:r.d,r});for(const q of r.o.r||[])F.C.push({a:X(q[0]),b:X(q[1]),c:Z(q[2]),d:Z(q[3]),r})}
 if(g===7){const p=KA.PERPUS;F.R.push(F.bundar={i:99,a:p.x-5,b:p.x+5,c:p.z-5,d:p.z+5,x:p.x,z:p.z,jenis:'perpus',nama:'Perpustakaan lantai '+l,o:{}})}
 const f=F;f.di=(x,z)=>{for(const k of f.C)if(x>=k.a&&x<=k.b&&z>=k.c&&z<=k.d)return k.r;return f.bundar&&Math.hypot(x-f.bundar.x,z-f.bundar.z)<RB?f.bundar:null};
 const wadah=KA.wadah(()=>{KA.teduh=teduh;try{
  const S=segmen(F.C);
  /* lubang antargedung */
  for(const[a,b,c,x,z,p,q]of LEWAT)if(a===g&&l>=b&&l<=c)for(const s of S){if(x?s.sb||Math.abs(s.g-X(x))>.05:!s.sb||Math.abs(s.g-Z(z))>.05)continue;const t0=Math.max(s.t0,x?Z(p):X(p)),t1=Math.min(s.t1,x?Z(q):X(q));if(t1-t0>.5)s.o.push({t:(t0+t1)/2,t0:t0+.05,t1:t1-.05,h0:0,h1:2.7,pintu:1,lewat:1})}
  /* pintu keluar lantai 1 */
  if(l===1)for(const p of KA.PINTU)if(p.g===g&&g!==7){const sb=/[su]/.test(p.s),q=sb?X(p.x):Z(p.y),G=sb?Z(p.y):X(p.x);let s=null,j=9;for(const k of S)if(k.sb==sb&&(!k.A||!k.B)&&q>k.t0&&q<k.t1&&Math.abs(k.g-G)<j){j=Math.abs(k.g-G);s=k}if(s&&j<2){const o=pasangPintu(s,q,p.w||1.8,s.A||s.B,true);if(o){p.sg=s.g;p.st=o.t}}else console.warn('pintu luar tanpa dinding',p)}
  /* pintu tiap ruang */
  for(const r of F.R){if(buka(r)||/^(lift|poros|perpus)$/.test(r.jenis))continue;const milik=S.filter(s=>s.A===r||s.B===r),w=/^(kelas|lab|dapurlab|labgigi|aula|kantin|klinikgigi|serba|dapur|genset|bengkel)$/.test(r.jenis)?1.5:/^tangga$/.test(r.jenis)?1.1:.95;let P=[];
   if(r.o.p)for(const[px,pz]of r.o.p){const x=X(px),z=Z(pz);let s=null,j=9;for(const k of milik){const t=k.sb?x:z,q=Math.hypot((k.sb?z:x)-k.g,Math.max(0,k.t0-t,t-k.t1));if(q<j&&k.A&&k.B){j=q;s=k}}if(s&&j<1)P.push([s,s.sb?x:z]);else console.warn('pintu ruang meleset',g,l,r.nama)}
   else{let s=milik.filter(k=>buka(k.A)||buka(k.B)).sort((p,q)=>(q.t1-q.t0)-(p.t1-p.t0));/* kamar: pintu di sisi pendek yang menghadap koridor */if(r.jenis==='kamar')s=s.filter(k=>k.t1-k.t0>3).reverse();s=s[0];if(s)P=[[s,r.jenis==='kamar'?(r.i%2?s.t0+.62:s.t1-.62):s.t1-s.t0>4?s.t1-1.1:(s.t0+s.t1)/2]];else if(r.jenis!=='masjid'&&r.jenis!=='genset')console.warn('ruang tanpa pintu',g,l,r.nama)}
   r.pintu=P.map(([s,t])=>pasangPintu(s,t,w,r)).filter(Boolean)}
  for(const s of S)gambarDinding(s);
  /* kolom gedung yang berdiri di dalam ruang lantai 1 */
  if(l===1)for(const h of KA.halangan)if(h[1]-h[0]<1&&h[3]-h[2]<1&&F.di((h[0]+h[1])/2,(h[2]+h[3])/2))F.halang.push(h);
  /* tepi selasar: kolom dan pagar luar tidak bisa ditembus, kecuali di depan jembatan ke perpustakaan */
  for(const r of F.R)if(r.jenis==='selasar'){const e=r.d-1;if(g===6&&l<4){halang(r.a,X(1070),e,r.d);halang(X(1105),r.b,e,r.d)}else halang(r.a,r.b,e,r.d)}
  /* lantai dan plafon */
  for(const k of F.C){const r=k.r;if(/^(tangga|lift|poros)$/.test(r.jenis)){if(r.jenis==='tangga')continue}const[m,w]=LANTAI[r.jenis]||['ubin',0xe4dfd3];poli([[k.a,y,k.d],[k.b,y,k.d],[k.b,y,k.c],[k.a,y,k.c]],m,w);if(r.jenis==='jembatan'&&g===5||r.jenis==='poros'||r.jenis==='lift')continue;const h=y+(r.o.t||F.plafon);poli([[k.a,h,k.c],[k.b,h,k.c],[k.b,h,k.d],[k.a,h,k.d]],'plafon',0xffffff)}
  for(const r of F.R){if(r.jenis==='perpus'){bundar(r);continue}if(r.jenis==='tangga'){tangga(r);continue}if(r.jenis==='lift'){lift(r);continue}
   const o=r.pintu&&r.pintu[0]||S.flatMap(s=>s.A===r||s.B===r?s.o.filter(o=>o.luar):[])[0];let s='s',balik=false;if(o){const k=o.s;s=k.sb?(Math.abs(k.g-r.d)<.1?'s':'u'):(Math.abs(k.g-r.b)<.1?'t':'b');if(r.jenis==='kamar'){const a=k.sb?r.a:r.c,b=k.sb?r.b:r.d;balik=o.t<(a+b)/2}}
   (ISI[r.jenis]||(()=>{}))(bingkai(r,s,balik),r)}
 }finally{KA.teduh=null}});
 const G=new THREE.Group();G.name=`interior-${g}-${l}`;let n=0;if(wadah.tembok){const b=wadah.tembok;for(let i=1,j=1;i<b.t.length;i+=2,j+=3)b.t[i]=(b.p[j]-y)/H*.998+.001}for(const k in wadah){const m=new THREE.Mesh(KA.geo(wadah[k]),MI[k]||MI.padat);m.matrixAutoUpdate=false;m.renderOrder=k==='bening'?6:1;n+=wadah[k].i.length/3;G.add(m)}papanNama(G,F.papan);F.segitiga=n;F.G=G;delete F.papan;return F}
KA.lantaiDalam=(g,l,S)=>{const k=g*10+l;let f=SIMPAN.get(k);if(!f){f=susun(g,l);S.add(f.G);f.G.visible=false}SIMPAN.delete(k);SIMPAN.set(k,f);
 /* simpan paling banyak enam lantai di memori */
 for(const[q,o]of SIMPAN){if(SIMPAN.size<=6)break;if(o.G.visible||q===k)continue;S.remove(o.G);o.G.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.userData.sendiri){m.material.map.dispose();m.material.dispose()}}});SIMPAN.delete(q)}return f};
const RJ=.21;
/* boleh berdiri di (x, z)? */
KA.bebasDalam=(f,x,z)=>{const r=f.di(x,z);if(!r||/^(lift|poros)$/.test(r.jenis))return false;if(r.jenis==='perpus'&&bundarTolak(f.l,x,z))return false;for(const o of f.halang)if(x>o[0]-RJ&&x<o[1]+RJ&&z>o[2]-RJ&&z<o[3]+RJ)return false;return true};
KA.setempat=(r,x,z)=>{const o=r.B,q=r.o.ujung;return q==='s'?[x-r.a,r.d-z,o.L,o.V]:q==='u'?[x-r.a,z-r.c,o.L,o.V]:q==='b'?[z-r.c,x-r.a,o.L,o.V]:[z-r.c,r.b-x,o.L,o.V]};
KA.D0=D0;KA.D1=D1;
KA.tinggiDalam=(f,x,z)=>{const r=f.di(x,z);if(r&&r.jenis==='tangga'){const[u,v,L,V]=KA.setempat(r,x,z),t=Math.max(0,Math.min(1,(v-D0)/(V-D0-D1)));return u>L/2?t*r.naik/2:-t*r.turun/2}for(const n of f.naik)if(x>=n[0]&&x<=n[1]&&z>=n[2]&&z<=n[3])return n[4](x,z);return 0};

/* ---------- pintu masuk terlihat dari luar ---------- */
KA.pintuLuar=()=>{const g=(p,b)=>{KA.tanda=b>1?72:p.g*10+1;const n={s:[0,1],u:[0,-1],t:[1,0],b:[-1,0]}[p.s],x=X(p.x),z=Z(p.y),h=p.w/2,k=(u0,u1,h0,h1,d0,d1,m,c)=>n[0]?kotak(x+n[0]*(p.e+d0),x+n[0]*(p.e+d1),h0+b,h1+b,z+u0,z+u1,m,c):kotak(x+u0,x+u1,h0+b,h1+b,z+n[1]*(p.e+d0),z+n[1]*(p.e+d1),m,c);
  k(-h,h,0,2.5,.02,.1,'padat',0x2f2723);for(const s of[-1,1]){k(Math.min(s*.04,s*(h-.1)),Math.max(s*.04,s*(h-.1)),.08,2.32,.1,.13,'kaca',0xffffff);k(s*.14-.025,s*.14+.025,.9,1.4,.13,.18,'padat',0xd9d9d4)}k(-h-.15,h+.15,2.5,2.72,.02,.5,'padat',0x006b68);
  KA.tanda=0;KA.tulis([['MASUK','#ffffff',150,128]],x+n[0]*(p.e+.52),2.61+b,z+n[1]*(p.e+.52),.95,Math.atan2(n[0],n[1]))};
 for(const p of KA.PINTU)if(p.w)g(p,p.g===4?.2:0);
 const q=KA.PERPUS_MASUK={x:1087.5-6.25/.1311,y:588,s:'b',e:.2,w:1.6};g(q,KA.TINGGI[7][1])};
})();
