/* AVATAR Virtual Hospital · A07.1 — Lantai 4: lobi lift, rawat inap interna, geriatri, dan pos perawat di sayap timur.
   Rawat inap bedah, isolasi, dan rehabilitasi di sayap barat ada di a07-lantai4-barat.js. */
(function(){
const VH=window.VH;VH.mulaiLantai(4);
const {W,BAHAN,L0:c,papan,pot,Alat,ranjang,monitorPasien,tiangInfus,kursiTamu,troli,wastafel}=VH.ALAT,{titik,pos,lemari,lis,GELAP,ARAH,sekatKaca,lobiAtrium}=VH.ALAT2,PI=Math.PI;
const {X0,X1,Z0,Z1,KU,KS,kulitSayap,panelInap,nakas,mejaMakan,jam,sofa,bingkai,ranjangRendah,kursiRoda,walker,pegangan}=VH.ALAT3,BIRU=0xa9c4e0,KREM=0xe6cfa3,MODUL_AE=[0,370,255,255];
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda14'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],DIREKTORI=[0,604,320,420],POSTER=i=>[328+i%2*348,604+Math.floor(i/2)*210,344,206];
const nama=(B,i,ar,x,z)=>tanda(B,pelat(i),ar,x,2.98,z,1.55,.54);
const poster=(B,i,ar,x,y,z,w=1.5)=>{const h=w*206/344;bingkai(B,ar,x,y,z,w+.12,h+.12);tanda(B,POSTER(i),ar,x,y,z,w,h)};
const modulAE=(B,ar,x,z)=>{bingkai(B,ar,x,1.75,z,1.8,1.8);papan(B,MODUL_AE,ar,x+(ar==='b'?.02:-.02),1.75,z,1.7,1.7,'tanda8')};
/* satu tempat rawat dewasa di dinding utara (u) atau selatan (s). o: kain, infus, monitor, meja */
function rawatDewasa(B,x,ar,o={}){const z=ar==='u'?Z0:Z1,s=ar==='u'?1:-1,A=new Alat(B,x,z,ARAH[ar]),p=(a,b)=>{const q=titik(A,a,0,b);return[q.x,q.z]};panelInap(B,x,z,ar);ranjang(B,x,z+s*.18,ar==='u'?'z':'s',o.kain||0x6f9cc0,.45);nakas(B,...p(-.85,.02),ar);kursiTamu(B,...p(1.05,1.25),ar,0x4f7fa8);if(o.infus)tiangInfus(B,...p(.8,.4),ar==='u'?0:PI);if(o.meja)mejaMakan(B,...p(0,1.35),ar);if(o.monitor){const[a,b]=p(.62,.3);monitorPasien(B,a,2.1,b,ar,.46,{kabel:1})}}
VH.ALAT4={tanda,pelat,nama,poster,modulAE,rawatDewasa};

const TT=[20.4,24,27.6,31.2,34.8],GR=[26.6,30.2,33.8];
/* rawat inap interna: lima tempat tidur dan pos kerja perawat di tengah ruangan */
function interna(B,nyala){lis(B,X0,X1,Z0,Z0+.04,BIRU);TT.forEach((x,i)=>rawatDewasa(B,x,'u',{infus:i%2===0,meja:i===1||i===4,monitor:i===2||i===4,kain:i%2?0x6f9cc0:0x7fb0a8}));for(const x of[22.25,25.85,29.45,33.05])sekatKaca(B,x,Z0+.04,-9.4);
 pos(B,25.4,30.6,-5.9,1,[26.6,28,29.4]);troli(B,23.6,-5.6,0x2f62a8);troli(B,32.4,-5.6,0x3f8f7c);modulAE(B,'b',X0+.03,-4.2);wastafel(B,22.0,KU-.12,-1);sofa(B,X1-.02,-6.7,'t',0x7d9ab8,1.5);jam(B,29.45,2.6,Z0,'u');kursiRoda(B,34.4,-1.5,-.5);for(const x of TT)for(const z of[-9.6,-6,-2.4])nyala(x,z)}
/* geriatri: tempat tidur rendah, pegangan di dinding, dan meja makan bersama */
function geriatri(B,nyala){const a=23.52;lis(B,a,X1,Z1-.04,Z1,KREM);GR.forEach((x,i)=>{panelInap(B,x,Z1,'s');ranjangRendah(B,x,Z1-.02,'s',[0x7f9fb8,0xb08a7a,0x8fae8a][i]);nakas(B,x+.85,Z1-.02,'s');kursiTamu(B,x-1.0,8.2,'s',0x9a7f5f)});for(const x of[28.3,31.9])sekatKaca(B,x,7.6,Z1-.04);
 pegangan(B,'b',3.2,9.4,a);pegangan(B,'t',7.6,9.5,X1);pegangan(B,'s',24.0,25.4,Z1);walker(B,27.75,7.3,.3);kursiRoda(B,34.9,7.7,PI*.8,0x8a5f4f);poster(B,2,'b',a+.03,1.95,6.0,1.9);
 {const x=36.2,z=5.0,A=new Alat(B,x,z);A.l(0,0,0,[[0,0],[.34,0],[.34,.03],[.07,.06],[.06,.68],[.24,.71],[0,.72]],GELAP,{seg:16});A.l(0,.71,0,[[0,0],[.68,0],[.7,.015],[.7,.035],[.68,.045],[0,.045]],0xc68a55,{seg:26});for(const[e,f]of[[-.3,.1],[.25,-.25]]){A.l(e,.757,f,[[0,0],[.08,0],[.125,.022],[.12,.026],[.075,.008],[0,.006]],0xffffff,{seg:18});A.b(e,.785,f,.1,.035,.08,0xe2b45f,{r:.016});A.l(e+.2,.757,f+.05,[[0,0],[.03,0],[.036,.09],[.032,.09],[.026,.01]],0x8fc0de,{seg:10})}B.halang(x-.74,x+.74,z-.74,z+.74);kursiTamu(B,x-1.0,z+.1,'b',0x9a7f5f);kursiTamu(B,x,z+1.1,'s',0x9a7f5f)}
 pot(B,37.5,3.1,.7);jam(B,28.3,2.55,Z1,'s');for(const x of[25.4,...GR])for(const z of[4.2,7.8])nyala(x+.6,z)}
function posPerawat(B,nyala){pos(B,18.3,21.9,5.0,1,[19.2,21]);lemari(B,20.6,Z1-.02,'s',3.6);troli(B,18.3,8.2,0x2f62a8);kursiRoda(B,22.7,8.6,-PI/2);for(const z of[4.2,7.8])nyala(20.6,z)}

function timur(B){const{dd,nyala}=kulitSayap(B,1,{warna:0x3f7fb8,jendela:[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1],[4.6,7.4]],utara:[['pintu',18.6,20.4],['kaca',23.4,28],['kaca',28.6,33.2],['pintu',35,36.8]],selatan:[['pintu',18.4,20.2],['kaca',20.8,23],['pintu',24.6,26.8],['kaca',28,31.4],['kaca',32.4,35.8]]});
 papan(B,VH.PAPAN_LIFT.pelat(5),'b',X0+.03,3.08,1,1.55,.54,'tanda7');nama(B,2,'u',19.5,KU+.03);nama(B,2,'u',35.9,KU+.03);nama(B,7,'s',19.3,KS-.03);nama(B,3,'s',25.7,KS-.03);
 for(const[p,q]of[[20.7,23.2],[33.4,34.8]])pegangan(B,'u',p,q,KU);for(const[p,q]of[[26.95,27.9],[35.95,37.6]])pegangan(B,'s',p,q,KS);
 dd(23.4,23.52,KS+.12,Z1);B.halang(23.3,23.62,KS,Z1);interna(B,nyala);geriatri(B,nyala);posPerawat(B,nyala)}
/* papan khas lantai 4 di lobi lift */
const lobi=B=>lobiAtrium(B,{lt:4,balkon:1,depan:B=>{tanda(B,DIREKTORI,'u',-10,1.9,-3.83,1.78,2.34);tanda(B,pelat(11),'u',10,2.5,-3.83,2.6,.91)},sisi:B=>{tanda(B,pelat(0),'t',15.77,3.05,1,1.9,.66);tanda(B,pelat(1),'b',-15.77,3.05,1,1.9,.66)}});

const IN=[17.7,38.2,-12,-.4],GE=[23.4,38.2,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.zonaRuang('l4lobi',lobi,BAHAN,{lobi:[-16.2,16.2,-4.2,4.2]});
VH.zonaRuang('l4timur',timur,BAHAN,{interna1:[17,25.9,-12,-7.6],interna2:[25.9,33.1,-12,-7.6],interna3:[33.1,38.3,-12,-7.6],internapos:[17,38.3,-7.6,-.4],pos:[17,23.46,KS,10],geriatri1:[23.46,32,KS,10],geriatri2:[32,38.3,KS,10]});
VH.selesaiLantai(4,{
 tinggi:(x,z)=>(Math.abs(x)<15.9&&z>-4&&z<4)||(x>=15.8&&x<17.8&&z>-.3&&z<2.3)||(x>17.6&&x<38.2&&z>-12&&z<10)?c:0,
 papan:[{f:'keperawatan.html',t:'Pengkajian awal A sampai E',p:[X0+.05,1.75,-4.2],u:[.3,1.8,1.8]}],
 ket:[...TT.map(x=>ket('Tempat tidur rawat inap: pagar terpasang, roda terkunci, dan bel perawat mudah dijangkau pasien.',[x,.9,-10.5],[1,.9,2],IN)),...[20.4,27.6,34.8].map(x=>ket('Tiang infus: perawat memeriksa jenis cairan, kecepatan tetesan, dan lokasi pemasangan secara berkala.',[x+.8,1.4,-11.4],[.45,1.5,.5],IN)),ket('Pos kerja perawat: dekat dengan tempat tidur supaya perubahan kondisi pasien cepat terlihat.',[28,1,-5.6],[5.2,.9,.9],IN),
  ...GR.map(x=>ket('Tempat tidur rendah: mengurangi risiko cedera jika pasien lanjut usia terjatuh saat turun dari tempat tidur.',[x,.45,8.8],[1,.8,2],GE)),ket('Pegangan dinding: membantu pasien lanjut usia menjaga keseimbangan saat berjalan.',[23.6,.95,4.2],[.3,.4,1.6],GE),ket('Alat bantu jalan: tingginya disesuaikan setinggi pergelangan tangan saat pasien berdiri tegak.',[27.75,.6,7.3],[.7,.9,.6],GE),ket('Kursi roda: kunci kedua rodanya sebelum pasien duduk atau berdiri.',[34.9,.6,7.7],[.8,1,1],GE),ket('Meja makan bersama: makan bersama membantu pasien lanjut usia tetap aktif dan bersosialisasi.',[36.2,.8,5],[1.4,.4,1.4],GE)]});
})();
