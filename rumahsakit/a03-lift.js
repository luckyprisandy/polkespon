/* AVATAR Virtual Hospital · A03.1 — kabin lift dan pemuatan lantai.
   Setiap lantai memakai koordinat x, z yang sama dengan alas y = 0,15. Lantai lain baru diunduh saat pengunjung memilihnya,
   dan lantai lama (selain lantai 1) dilepas dari memori. Gedung dan kawasan diturunkan setinggi lantai itu supaya pemandangan jendela tetap benar. */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,N,Alat}=VH.ALAT,PI=Math.PI,KROM={k:'logam'};
VH.LANTAI_GEDUNG={0:{no:0,nama:'Basement 1',luas:{x0:-60,x1:60,z0:-15,z1:15,plafon:3.6},skrip:['a03-bagian.js','a07-alat.js','a04-basement.js','a08-cssd-laundry.js','a08-logistik-ipsrs.js'],akhiran:'-b1'},1:{nama:'Lantai 1'},2:{no:2,nama:'Lantai 2',skrip:['a03-bagian.js','a03-ibuanak.js','a03-lantai2.js','a03-lantai2-barat.js','a03-lantai2-bedah.js'],akhiran:'-l2'},3:{no:3,nama:'Lantai 3',potong:[[-16.1,16.1,8.55,13.05,-4.15,3.9],[-12,12,8.3,14.1,3.9,5.9],[8.7,9.3,3,8.3,4.3,4.9],[-9.3,-8.7,3,8.3,4.3,4.9]],skrip:['a03-bagian.js','a03-ibuanak.js','a06-sayap.js','a06-lantai3-ibu.js','a06-lantai3-anak.js'],akhiran:'-l3'},4:{no:4,nama:'Lantai 4',potong:[[-16.1,16.1,13.05,17.55,-4.15,4.05],[-12,12,8.3,14.2,3,5.9],[8.7,9.3,3,8.3,4.3,4.9],[-9.3,-8.7,3,8.3,4.3,4.9]],skrip:['a03-bagian.js','a03-ibuanak.js','a06-sayap.js','a07-alat.js','a07-lantai4-timur.js','a07-lantai4-barat.js'],akhiran:'-l4'},5:{no:5,nama:'Lantai 5',skrip:['a03-bagian.js','a05-lantai5.js','a05-osce.js','a05-organ.js','a05-kelas.js'],akhiran:'-l5'},6:{no:6,nama:'Rooftop',alas:VH.UKURAN.ATAP-c,luas:Object.assign({luar:1},VH.LANTAI),skrip:['a03-bagian.js','a07-alat.js','a11-rooftop.js','a11-rooftop-timur.js'],akhiran:'-l6'}};
/* potongan atlas tanda-lift.webp */
const PANEL=[0,490,256,420],INDIKATOR=n=>n===6?[862,500,160,64]:[(n?n-1:5)*170,930,160,64]/* 0 = basement, 6 = rooftop */;
VH.PAPAN_LIFT={pelat:i=>[i%3*341,Math.floor(i/3)*120,340,119],GENESIS:[600,490,255,255],DIREKTORI:[270,490,320,420],CTG:[600,760,330,160]};

/* ---- kabin: x -1,1..1,1, z -6,45..-4,15 ---- */
VH.MODUL_ZONA.lift=()=>{const B=new VH.Zona('lift',BAHAN);B.dalam=true;const A=new Alat(B,0,-5.3);A.B=B;
 B.kotak(-1.15,1.15,0,c,-6.5,-3.88,N.lantai,{k:'lantai'});B.kotak(-1.15,1.15,2.6,2.68,-6.5,-4.1,0xf3f4f0);
 for(const s of[-1,1]){B.kotak(Math.min(s*1.1,s*1.15),Math.max(s*1.1,s*1.15),c,2.62,-6.5,-4.12,0xe9e4d8,{gain:1.5});B.kotak(Math.min(s*1.07,s*1.1),Math.max(s*1.07,s*1.1),c,1.02,-6.45,-4.14,W.kayuM,{gain:1.4})}
 B.kotak(-1.15,1.15,c,2.62,-6.5,-6.45,0xe9e4d8,{gain:1.5});B.kotak(-1.1,1.1,c,1.02,-6.45,-6.42,W.kayuM,{gain:1.4});A.e(0,1.62,-1.135,1.9,1.05,.02,0xc6d4d6,Object.assign({r:.004},KROM));
 for(const s of[-1,1])B.kotak(Math.min(s*1,s*1.15),Math.max(s*1,s*1.15),c,2.62,-4.2,-4.12,N.logam);B.kotak(-1,1,2.28,2.62,-4.2,-4.12,N.logam);
 /* pegangan tangan dan lampu */A.p([[-1.02,.92,.9],[-1.02,.92,-1.05],[-.9,.92,-1.09],[.9,.92,-1.09],[1.02,.92,-1.05],[1.02,.92,.9]],.018,N.logam,Object.assign({n:22},KROM));
 for(const x of[-.5,.5])B.kotak(x-.3,x+.3,2.57,2.6,-6.1,-4.6,0xffffff,{terang:1.3});
 /* panel tombol di kanan pengunjung yang menghadap pintu */A.e(-1.085,1.3,.55,.02,.86,.54,N.logam,Object.assign({r:.006},KROM));papan(B,PANEL,'b',-1.07,c+1.3,-4.75,.48,.79,'tanda7');return B};
/* bidang pilih tombol panel: nomor lantai, z, y */
VH.TOMBOL_LIFT=[[6,-4.75,1.67,.42],[5,-4.64,1.503],[4,-4.86,1.503],[3,-4.64,1.326],[2,-4.86,1.326],[1,-4.64,1.149],[0,-4.86,1.149]].map(([n,z,y,w])=>({n,p:[-1.05,y,z],u:[.08,.17,w||.21]}));

/* bagian yang bergerak: dua daun pintu, penunjuk lantai, dan penutup bukaan lantai 2 bila dilihat dari lobi */
VH.buatLift=()=>{const zona=f=>{const z=new VH.Zona('lift-gerak',BAHAN);f(z);return z.bangun()};
 const daun=[-1,1].map(s=>{const g=zona(z=>{const a=s<0?-1.01:0,b=a+1.01;z.kotak(a,b,c+.01,2.52,-4.1,-4.05,0xaab4b7,{terang:.72,k:'padat'});for(const y of[.6,1.1,1.6,2.1])z.kotak(a+.03,b-.03,y,y+.012,-4.05,-4.045,0x7d888c,{terang:.7,k:'padat'})});g.userData.s=s;return g});
 const angka=Object.keys(VH.LANTAI_GEDUNG).map(n=>{const g=zona(z=>{papan(z,INDIKATOR(+n),'s',0,2.45,-4.21,.5,.2,'tanda7');papan(z,INDIKATOR(+n),'u',0,2.79,-3.8,.4,.16,'tanda7')});g.userData.n=+n;return g});
 const tutup=zona(z=>z.kotak(-1.25,1.25,4.5,7.2,-4.04,-4,0xaab4b7,{terang:.72,k:'padat'}));return{daun,angka,tutup}};

/* dinding dan jendela gedung di depan lift lantai 3 dan 4 ikut dilepas supaya bukaan pintu tidak tertutup; balkon atrium lantai 3 pada gedung luar lebih sempit daripada lobi liftnya, dan perdu lantai 4 menutupi pandangan dari lift: segitiga gedung di dalam kotak-kotak L.potong (koordinat gedung) tidak digambar selama pengunjung di lantai itu */
/* dari rooftop, badan gedung di bawah atap tertutup atapnya sendiri: hanya atap, teras, dan muka dalam sayap yang menghadap halaman tengah yang digambar */
const DARI_ATAP=t=>t[1]>20.2||(Math.abs(t[0])>15.8&&Math.abs(t[0])<18.2&&t[2]>5.5&&t[1]>8);
VH.potongHub=n=>{const q=VH.LANTAI_GEDUNG[n].potong,atap=n===6;for(const m of[...VH.zona.hub.children,...VH.zona['sayap-barat'].children,...VH.zona['sayap-timur'].children]){const g=m.geometry,u=m.userData;u.penuh=u.penuh||g.index;if(!atap&&(!q||m.parent!==VH.zona.hub)){g.setIndex(u.penuh);continue}u.potong=u.potong||{};if(!u.potong[n]){const a=u.penuh.array,p=g.attributes.position.array,b=[];for(let i=0;i<a.length;i+=3){const t=[0,1,2].map(k=>(p[a[i]*3+k]+p[a[i+1]*3+k]+p[a[i+2]*3+k])/3);if(atap?DARI_ATAP(t):!q.some(q=>t.every((v,k)=>v>=q[k*2]&&v<=q[k*2+1])))b.push(a[i],a[i+1],a[i+2])}u.potong[n]=b.length===a.length?u.penuh:new THREE.BufferAttribute(new a.constructor(b),1)}g.setIndex(u.potong[n])}};

/* ---- pendaftaran dan pemuatan lantai ---- */
const siap={};
/* dipanggil di awal dan akhir berkas lantai: zona yang didaftarkan di antaranya menjadi milik lantai itu */
let simpan;
/* satu lantai boleh terdiri atas beberapa berkas: zona, papan, dan keterangannya digabung */
VH.mulaiLantai=n=>{const L=VH.LANTAI_GEDUNG[n];simpan=[VH.MODUL_ZONA,VH.ALAT_BAGIAN];VH.MODUL_ZONA=L.modul||{};VH.ALAT_BAGIAN=L.bagian||{};return L};
VH.selesaiLantai=(n,o)=>{const L=VH.LANTAI_GEDUNG[n];Object.assign(L,{modul:VH.MODUL_ZONA,bagian:VH.ALAT_BAGIAN,pintu:Object.assign({},L.pintu,o.pintu),papan:[...(L.papan||[]),...(o.papan||[])],ket:[...(L.ket||[]),...(o.ket||[])]});[VH.MODUL_ZONA,VH.ALAT_BAGIAN]=simpan;const lama=VH.TINGGI[n];VH.TINGGI[n]=lama?(x,z)=>lama(x,z)||o.tinggi(x,z):o.tinggi};
VH.bangunLantai=(n,S)=>{const L=VH.LANTAI_GEDUNG[n],H=[],g=new THREE.Group();VH.MAT['lantai-'+n]=VH.bahanLantai(L.akhiran,VH.luasLantai(n));VH.ltBangun=n;L.zona={};try{for(const k in L.modul){const B=L.modul[k]();H.push(...B.halangan);g.add(L.zona[k]=B.bangun())}}finally{VH.ltBangun=1}
 /* kabin lift ada di semua lantai */for(const s of[-1,1])H.push([Math.min(s,s*1.6),Math.max(s,s*1.6),-6.8,-3.9]);H.push([-1.6,1.6,-7,-6.35]);VH.HALANGAN[n]=H;S.add(L.grup=g);return L};
/* melepas satu lantai dari memori: bentuk, peta cahaya, pantulan, dan atlas papan yang hanya dipakai di lantai itu. Atlasnya dikirim lagi ke kartu grafis bila lantainya dikunjungi kembali */
const lepas=L=>{const tetap=new Set(VH.semuaMesh().map(m=>m.material));L.grup.parent.remove(L.grup);L.grup.traverse(m=>{if(!m.isMesh)return;m.geometry.dispose();if(m.material.map&&!tetap.has(m.material))m.material.map.dispose()});const M=VH.MAT['lantai-'+L.no];for(const t of[M.lightMap,M.map,M.userData.pantulan])if(t)t.dispose();M.dispose();L.grup=L.zona=null};
const sudah={},unduh=f=>sudah[f]=sudah[f]||new Promise((ok,gagal)=>{const e=document.createElement('script');e.src='rumahsakit/'+f;e.onload=ok;e.onerror=()=>{delete sudah[f];e.remove();gagal(Error('Lantai belum bisa dimuat'))};document.head.appendChild(e)});
VH.muatLantai=(n,S)=>{const L=VH.LANTAI_GEDUNG[n];if(n===1||L.grup)return Promise.resolve(L);
 siap[n]=siap[n]||(async()=>{for(const f of L.skrip.slice(L.dimuat||0)){await unduh(f);L.dimuat=(L.dimuat||0)+1}})().catch(e=>{delete siap[n];throw e});
 return siap[n].then(async()=>{for(const k in VH.LANTAI_GEDUNG)if(+k!==n&&VH.LANTAI_GEDUNG[k].grup)lepas(VH.LANTAI_GEDUNG[k]);VH.bangunLantai(n,S);await VH.pasangCahaya(`cahaya${L.akhiran}.bin`,L.zona);return L})};
})();
