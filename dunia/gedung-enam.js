/* AVATAR · Dunia bersama — gedung Rumah Sakit AVATAR menjadi enam lantai: Rooftop naik satu tingkat (4,5 m) dan Lantai 6 (nomor 7) disisipkan
   di bawahnya. Bentuk gedung dari rumahsakit/a01-massa.js tidak diubah di berkasnya; segitiganya digeser dan disalin di sini, sesudah data
   cahayanya terpasang. Dimuat sesudah a01-app.js dan sebelum rapat-ruang.js. */
(function(){
const A=window.__A01;if(!A)return;
const{VH,K}=A,N=VH.UKURAN.FH,NO=7,GEDUNG=['hub','sayap-barat','sayap-timur'];
VH.LANTAI_GEDUNG[6].alas+=N;
/* bagian luar yang ditambahkan: pelat lantai selalu ada, dindingnya disembunyikan bagi orang yang berada di Lantai 6 */
function luar(){VH.ltBangun=1;const PT=0xf3efe4,GL=0x23292b,KM=0xb67a45,k={k:'kayu'},a=new VH.Zona('l7pelat',VH.ALAT.BAHAN),B=new VH.Zona('l7luar',VH.ALAT.BAHAN);
 for(const s of[-1,1])a.kotak(Math.min(s*18,s*38),Math.max(s*18,s*38),22.15,22.58,-27.8,24.6,PT);a.kotak(-18,18,22.15,22.58,-12,4.4,PT);a.kotak(-17.5,17.5,21.05,22.2,-12,4.1,KM,k);
 B.kotak(-18,18,22.6,26.4,-12,-11.9,0x2c4a50);B.poli([[-18,22.6,4],[18,22.6,4],[18,26.4,4],[-18,26.4,4]],0xbfe0dc,{k:'kaca',terang:.9});for(let i=0;i<=12;i++)B.kotak(-18+i*3-.06,-18+i*3+.06,22.6,26.5,3.95,4.1,GL);
 B.kotak(-18,18,26.3,27.1,-12,4.2,KM,k);B.kotak(-18,18,22.6,26.3,-4,-3.9,KM,k);const g=new THREE.Group();g.add(a.bangun());g.add(g.userData.dinding=B.bangun());return g}
const LUAR=luar();LUAR.visible=false;K.S.add(LUAR);
/* data cahaya bekerja menurut urutan titik, jadi gedung baru boleh diubah sesudah selesai dipasang */
const siap=()=>['sayap-barat','sayap-timur'].every(k=>VH.zona[k].children.every(m=>m.userData.rendah!==undefined));
let naik=false;const tanpa=new Map();
function naikkan(){if(naik||!siap())return naik;naik=true;for(const k of GEDUNG)for(const m of VH.zona[k].children){const g=m.geometry,u=m.userData,asal=(u.penuh||g.index).array,P=g.attributes,p=P.position.array,n0=P.position.count,tambah=[],peta=new Map(),I=[],kulit=[],sayap=k!=='hub',daun=/daun/.test(m.name);
  const atas=i=>{let j=peta.get(i);if(j===undefined){j=n0+tambah.length;tambah.push(i);peta.set(i,j)}return j};
  for(let q=0;q<asal.length;q+=3){const t=[asal[q],asal[q+1],asal[q+2]],y=t.map(v=>p[v*3+1]),lo=Math.min(...y),hi=Math.max(...y);
   /* atap dan Rooftop naik; dinding lantai teratas digandakan untuk Lantai 6 */if(hi>22.56&&lo>19.5){I.push(...t.map(atas));continue}I.push(...t);
   if(lo>=17.9&&hi<=22.56&&!daun&&(!sayap||t.every(v=>{const X=Math.abs(p[v*3]),Z=p[v*3+2];return X<37.9&&X>18.05&&Z<24.6&&Z>-27.8})))kulit.push(...t.map(atas))}
  if(!tambah.length)continue;const n=n0+tambah.length,G=new THREE.BufferGeometry();
  for(const a in P){const s=P[a].itemSize,L=P[a].array,b=new L.constructor(n*s);b.set(L);tambah.forEach((i,j)=>{for(let c=0;c<s;c++)b[(n0+j)*s+c]=L[i*s+c]+(a==='position'&&c===1?N:0)});G.setAttribute(a,new THREE.BufferAttribute(b,s,P[a].normalized))}
  const idx=L=>new THREE.BufferAttribute(new(n>65535?Uint32Array:Uint16Array)(L),1);G.setIndex(idx(I.concat(kulit)));tanpa.set(m,idx(I));g.dispose();m.geometry=G;u.penuh=G.index;delete u.potong}
 VH.potongHub(VH.lantaiKini);return true}
/* di Lantai 6 dinding gedung setinggi lantai itu dilepas, karena dinding dan kacanya digambar oleh rapat-ruang.js */
const potong=VH.potongHub;VH.potongHub=n=>{naikkan();if(n!==NO||!naik)return potong(n);for(const k of GEDUNG)for(const m of VH.zona[k].children){m.userData.penuh=m.userData.penuh||m.geometry.index;m.geometry.setIndex(tanpa.get(m)||m.userData.penuh)}};
const p=new THREE.Vector3(),asli=K.cfg.update;K.cfg.update=(dt,t)=>{asli(dt,t);if(!naik)naikkan();const n=VH.lantaiKini;K.cam.getWorldPosition(p);LUAR.position.y=VH.zona.kawasan.position.y;LUAR.visible=naik&&(n===6||n===NO||n===1&&VH.tinggi(p.x,p.z)===0);LUAR.userData.dinding.visible=n!==NO;
 if(n===NO)for(const k of['kawasan',...GEDUNG])VH.zona[k].visible=!VH.diLift(p.x,p.z)||A.status().liftBuka>0};
window.DuniaGedung={NO,ALAS:5*N,get naik(){return naik}};
})();
