/* AVATAR Virtual Hospital · A06.1 — Lantai 3: lobi lift dan perawatan ibu di sayap timur (nifas dan rawat gabung, perinatologi, konseling, pos bidan).
   Perawatan anak di sayap barat ada di a06-lantai3-anak.js. */
(function(){
const VH=window.VH;VH.mulaiLantai(3);
const {W,BAHAN,L0:c,papan,pot,N,Alat,ranjang,tiangInfus,kursiTamu,kursiBundar,troli,wastafel,boksBayi,mejaLab,isiRak,tirai}=VH.ALAT,{halang,pos,lemari,lis,PUTIH,ABU,HITAM,GELAP,KRIM,KROM,ARAH,ROSA,bayi,penghangat,kursiKanguru,sekatKaca,lobiAtrium}=VH.ALAT2,PI=Math.PI;
const {X0,X1,Z0,Z1,KU,KS,kulitSayap,panelInap,nakas,mejaMakan,jam,sofa,bingkai}=VH.ALAT3,UNGU=0xb9a7d6,HIJAU=0xa9d3b0;
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda13'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],DIREKTORI=[0,604,320,420],POSTER=i=>[328+i%2*348,604+Math.floor(i/2)*210,344,206];
/* pelat nama ruangan di atas pintu */
const nama=(B,i,ar,x,z)=>tanda(B,pelat(i),ar,x,2.98,z,1.55,.54);
const poster=(B,i,ar,x,y,z,w=1.5)=>{const h=w*206/344;bingkai(B,ar,x,y,z,w+.12,h+.12);tanda(B,POSTER(i),ar,x,y,z,w,h)};

/* boks bayi berisi bayi terbungkus; muka panjang sepanjang x */
function boks(B,x,z,w){boksBayi(B,x,z);const A=new Alat(B,x,z,PI/2);bayi(A,0,.835,-.06,w)}
/* lampu fototerapi beroda, lengannya melintang di atas boks bayi */
function fototerapi(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.28,.28])for(const s of[-.2,.3])A.roda(a,s,.05);A.b(0,.14,.05,.66,.07,.62,ABU,{r:.03});A.b(0,.8,-.18,.1,1.3,.09,PUTIH,{r:.03});A.b(0,1.0,-.1,.24,.3,.12,PUTIH,{r:.03});A.k(0,1.05,-.036,.14,.08,.004,0x7fd0c4,{terang:.95});A.p([[0,1.4,-.18],[0,1.56,-.12],[0,1.6,.1]],.03,PUTIH,{n:7});A.b(0,1.6,.38,.72,.09,.4,PUTIH,{r:.035});A.e(0,1.55,.38,.64,.012,.33,0x4f86ff,{r:.003,terang:1.4});halang(A,B,-.35,.35,-.3,.3)}
/* timbangan bayi di atas meja, y dari lantai */
function timbang(B,x,y,z){const A=new Alat(B,x,z,0,c+y);A.b(0,.045,0,.5,.08,.3,PUTIH,{r:.025});A.l(0,.09,0,[[0,.0],[.2,.0],[.27,.05],[.265,.06],[.19,.012],[0,.012]],0xf0f5f4,{seg:20});A.k(0,.05,.152,.12,.045,.004,0x16352f);A.k(0,.05,.155,.07,.02,.003,0x6fe08a,{terang:1.1})}

/* ---- pos bidan ---- */
function posBidan(B,nyala){pos(B,18.3,21.9,5.0,1,[19.2,21]);mejaLab(B,18.4,22.8,9.35,Z1);for(const y of[1.55,2.0]){B.kotak(18.4,22.8,c+y,c+y+.03,9.62,Z1,W.kayuM,{gain:1.3});for(let i=0;i<8;i++)isiRak(B,18.7+i*.55,c+y+.03,9.76,i*5+(y>1.6?2:0))}troli(B,18.3,8.4,ROSA);boks(B,21.4,3.2,0xdbe8f3);for(const z of[4.2,7.8])nyala(20.6,z)}
/* ---- kamar nifas: dua ibu, masing-masing dengan bayi di sampingnya. a, b: batas x kamar ---- */
function nifas(B,nyala,a,b,ranjangX,w){lis(B,a,b,Z1-.04,Z1,w);ranjangX.forEach((x,i)=>{panelInap(B,x,Z1,'s');ranjang(B,x,Z1-.16,'s',i?0xd9a0b6:0xc98aa8,.55);nakas(B,x-.82,Z1-.02,'s');boks(B,x+1.12,8.35,i?0xdbe8f3:0xf3dbe6);kursiTamu(B,x-.95,7.75,'b',0x8a6f86);nyala(x,7.8);nyala(x,4.4)});tiangInfus(B,ranjangX[0]+.72,9.55,PI);const m=(ranjangX[0]+ranjangX[1])/2;sekatKaca(B,m+.08,7.3,Z1-.04);mejaMakan(B,ranjangX[0],8.55,'s');jam(B,m+.08,2.55,Z1,'s')}
/* ---- perinatologi ---- */
function perinatologi(B,nyala){lis(B,23.54,X1,Z0,Z0+.04,UNGU);lis(B,23.54,23.58,Z0,-2.6,UNGU);nama(B,13,'s',27.0,KU-.15);
 /* baris utara: bayi sehat, dua dengan fototerapi, dan dua penghangat */
 [25.2,27.0,28.8,30.6,32.4].forEach((x,i)=>{boks(B,x,-10.95,i%2?0xdbe8f3:0xf3dbe6);if(i===1||i===3)fototerapi(B,x,-11.4,'u')});for(const x of[34.6,36.6])penghangat(B,x,Z0+.28,'u');
 const A=new Alat(B,28.8,Z0);A.b(0,1.45,.03,8.4,.22,.06,W.kayuM,{r:.02});for(let i=0;i<5;i++)for(const[a,w]of[[-.12,0x3f8f4a],[.02,0xd9b23c]])A.s(-3.6+i*1.8+a,1.45,.075,.03,.03,w,{rx:PI/2,seg:10});
 /* baris depan kaca: bayi yang bisa dilihat keluarga dari koridor */
 [29.2,31.2,33.2,35.2].forEach((x,i)=>boks(B,x,-1.35,i%2?0xf3dbe6:0xdbe8f3));
 pos(B,29.4,33.4,-5.6,-1,[30.4,32.4]);wastafel(B,27.0,KU-.12,-1);
 /* meja mandi dan ganti popok */const L=new Alat(B,23.56,-6.2,PI/2);L.b(0,.43,.32,2.6,.84,.6,KRIM,{r:.02});L.b(0,.87,.33,2.7,.045,.66,0xe2dccf,{r:.015});for(let i=0;i<4;i++)L.e(-.96+i*.64,.42,.625,.6,.72,.014,0xfaf6ec,{r:.006});L.b(-.75,.93,.33,.7,.08,.5,ROSA,{r:.035});L.l(.6,.89,.33,[[.0,.0],[.2,.0],[.26,.12],[.25,.12],[.19,.015],[0,.012]],0xe6f2f6,{seg:22});L.b(.05,.94,.4,.22,.1,.16,0xffffff,{r:.02});halang(L,B,-1.35,1.35,0,.68);timbang(B,23.9,.9,-7.45);
 kursiKanguru(B,25.0,-2.9,'b',0xb08fc4);kursiKanguru(B,36.9,-4.4,'t',0x8a9fc4);troli(B,23.98,-8.3,UNGU);for(const z of[-10,-6.4,-2.6])for(const x of[25.6,29,32.4,35.8])nyala(x,z)}
/* ---- konseling dan ruang menyusui ---- */
const MEJA=[20.5,-3.9];
function konseling(B,dd,nyala){const[x,z]=MEJA;{const A=new Alat(B,x,z);A.l(0,0,0,[[0,0],[.36,0],[.36,.03],[.08,.06],[.07,.68],[.26,.71],[0,.72]],GELAP,{seg:16});A.l(0,.71,0,[[0,0],[.72,0],[.74,.015],[.74,.035],[.72,.045],[0,.045]],0xc68a55,{seg:28});
  /* piring makan seimbang dan contoh alat kontrasepsi */A.l(-.26,.757,.2,[[0,0],[.1,0],[.16,.02],[.155,.024],[.1,.008],[0,.006]],0xffffff,{seg:22});for(const[a,s,w]of[[-.05,-.03,0xf4ead0],[.05,-.04,0x5f9f4a],[.0,.06,0xc9764a]])A.b(-.26+a,.785,.2+s,.085,.04,.07,w,{r:.018});A.b(.28,.775,.18,.3,.035,.22,0xf6f7f4,{r:.012});for(let i=0;i<4;i++)A.k(.18+i*.065,.797,.18,.045,.012,.12,[0xc9708f,0x5f93c9,0xd9b23c,0x5fae6b][i]);
  /* lembar balik */A.k(.05,.9,-.3,.42,.3,.012,0xffffff,{rx:-.25});A.k(.05,.9,-.37,.42,.3,.012,W.tealM,{rx:.25});B.halang(x-.78,x+.78,z-.78,z+.78)}
 kursiTamu(B,x-.75,z+1.0,'s',0x5f9f7c);kursiTamu(B,x+.45,z+1.15,'s',0x5f9f7c);kursiTamu(B,x+.1,z-1.15,'u',W.tealM);
 bingkai(B,'b',X0+.03,1.75,-3.9,1.8,1.8);papan(B,VH.PAPAN_LIFT.GENESIS,'b',X0+.05,1.75,-3.9,1.7,1.7,'tanda7');poster(B,2,'t',23.4,1.85,-3.9,1.9);lemari(B,23.4,-6.2,'t',1.2);
 /* ruang menyusui di balik sekat */dd(X0,19.0,-7.42,-7.3);dd(21.0,23.42,-7.42,-7.3);dd(19.0,21.0,-7.42,-7.3,2.5);for(const e of[19,21])B.kotak(e-.05,e+.05,c,2.55,-7.45,-7.27,W.kayu);B.kotak(19,21,2.47,2.55,-7.45,-7.27,W.kayu);B.halang(X0,19,-7.5,-7.2);B.halang(21,23.5,-7.5,-7.2);nama(B,14,'u',20,-7.27);
 lis(B,X0,23.42,Z0,Z0+.04,HIJAU);kursiKanguru(B,19.3,-10.9,'u',0xc98aa8);kursiKanguru(B,21.9,-10.9,'u',0x8fb59a);nakas(B,20.6,Z0+.02,'u');boks(B,22.6,-8.4,0xf3dbe6);poster(B,0,'u',20.6,2.0,Z0+.03,1.7);pot(B,18.2,-8.1,.7);
 for(const q of[-1.9,-4.6])nyala(20.6,q);nyala(20.6,-9.4)}

function timur(B){const{dd,nyala}=kulitSayap(B,1,{warna:0xd98aa8,jendela:[[-10.6,-7.8],[-5.4,-2.6],[-.1,2.1],[4.6,7.4]],utara:[['pintu',19.2,21],['pintu',24.4,26.2],['kaca',28.2,32.2],['kaca',32.6,36.6]],selatan:[['pintu',18.4,20.2],['kaca',20.8,23],['pintu',24.4,26.2],['pintu',35.4,37.2]]});
 papan(B,VH.PAPAN_LIFT.pelat(5),'b',X0+.03,3.08,1,1.55,.54,'tanda7');nama(B,5,'u',20.1,KU+.03);nama(B,4,'u',25.3,KU+.03);nama(B,10,'s',19.3,KS-.03);nama(B,2,'s',25.3,KS-.03);nama(B,3,'s',36.3,KS-.03);poster(B,1,'s',30.8,1.75,KS-.03,2);
 dd(23.42,23.54,Z0,KU-.12);B.halang(23.32,23.64,Z0,KU);for(const x of[23.4,30.7]){dd(x,x+.12,KS+.12,Z1);B.halang(x-.1,x+.22,KS,Z1)}
 posBidan(B,nyala);nifas(B,nyala,23.52,30.7,[25.4,28.75],ROSA);nifas(B,nyala,30.82,X1,[32.75,36.1],ROSA);wastafel(B,28.2,KS+.12,1);wastafel(B,33.2,KS+.12,1);sofa(B,30.68,5.4,'t',0xc79bb0);sofa(B,30.84,5.4,'b',0xc79bb0);
 pot(B,30.1,3.1,.7);pot(B,31.5,3.1,.7);perinatologi(B,nyala);konseling(B,dd,nyala)}

/* papan khas lantai 3 di lobi lift */
const lobi=B=>lobiAtrium(B,{lt:3,balkon:1,depan:B=>{tanda(B,DIREKTORI,'u',-10,1.9,-3.83,1.78,2.34);tanda(B,pelat(12),'u',10,2.5,-3.83,2.6,.91)},sisi:B=>{tanda(B,pelat(0),'t',15.77,3.05,1,1.9,.66);tanda(B,pelat(1),'b',-15.77,3.05,1,1.9,.66)}});
VH.ALAT3.tanda=tanda;VH.ALAT3.pelat=pelat;VH.ALAT3.nama=nama;VH.ALAT3.poster=poster;

const KN=[17.7,23.5,-12,-.4],PR=[23.4,38.2,-12,-.4],N1=[23.4,30.75,KS,10],N2=[30.75,38.2,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.zonaRuang('l3lobi',lobi,BAHAN,{lobi:[-16.2,16.2,-4.2,4.2]});
VH.zonaRuang('l3timur',timur,BAHAN,{bidan:[17,23.46,KS,10],nifas1:[23.46,30.76,KS,10],nifas2:[30.76,38.3,KS,10],konseling:[17,23.46,-7.36,-.4],menyusui:[17,23.46,-12,-7.36],perina1:[23.46,31.5,-12,-8.6],perina2:[31.5,38.3,-12,-8.6],perinapos:[23.46,38.3,-8.6,-2],perinadepan:[23.46,38.3,-2,-.4]});
const RG='Rawat gabung: ibu dan bayi dirawat bersama 24 jam, supaya bayi bisa menyusu kapan saja dan ibu belajar merawatnya.';
VH.selesaiLantai(3,{
 tinggi:(x,z)=>(Math.abs(x)<15.9&&z>-4&&z<4)||(x>=15.8&&x<17.8&&z>-.3&&z<2.3)||(x>17.6&&x<38.2&&z>-12&&z<10)?c:0,
 papan:[{f:'genesis.html',t:'AVATAR GENESIS',p:[X0+.05,1.75,-3.9],u:[.3,1.8,1.8]}],
 ket:[...[[25.4,N1],[28.75,N1],[32.75,N2],[36.1,N2]].flatMap(([x,q])=>[ket('Tempat tidur ibu nifas: bidan memantau tekanan darah, perdarahan, dan kontraksi rahim setelah persalinan.',[x,.95,8.8],[1,.9,1.9],q),ket(RG,[x+1.12,1,8.35],[.9,.6,.6],q)]),
  ...[27.0,30.6].map(x=>ket('Fototerapi: cahaya biru membantu menurunkan kadar bilirubin pada bayi kuning. Mata bayi ditutup selama penyinaran.',[x,1.3,-11.1],[.9,1.2,.8],PR)),...[25.2,28.8,32.4].map(x=>ket('Boks bayi: bayi dibedong longgar, tidur telentang, dan selalu memakai gelang identitas.',[x,1,-10.95],[.9,.6,.6],PR)),ket('Penghangat bayi: panas pancaran menjaga suhu bayi baru lahir selama dinilai dan dirawat.',[35.6,1.3,-11.2],[3,1.8,.9],PR),
  ket('Timbangan bayi: berat badan dicatat setiap hari untuk memantau kecukupan minum.',[23.9,1.2,-7.45],[.6,.45,.6],PR),ket('Meja perawatan: tempat memandikan bayi, mengganti popok, dan merawat tali pusat.',[23.9,1.1,-5.9],[.7,.4,1.9],PR),ket('Kursi rebah: ibu bisa menyusui atau mendekap bayi dengan kontak kulit ke kulit.',[36.8,.8,-4.4],[1.4,1.2,1],PR),ket('Kursi rebah: ibu bisa menyusui atau mendekap bayi dengan kontak kulit ke kulit.',[25.1,.8,-2.9],[1.4,1.2,1],PR),
  ket('Meja konseling: contoh piring makan seimbang untuk ibu menyusui, contoh alat kontrasepsi, dan lembar balik.',[MEJA[0],1,MEJA[1]],[1.5,.5,1.5],KN),ket('Ruang menyusui: ruang tertutup dan tenang. Bidan atau konselor membantu posisi dan perlekatan bayi.',[20.6,.8,-10.8],[3.6,1.2,1.3],KN)]});
})();
