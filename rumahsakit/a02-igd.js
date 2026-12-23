/* AVATAR Virtual Hospital · A02.2 — Instalasi Gawat Darurat, lantai 1 sayap barat.
   Ruang dalam: x -38,1..-17,75, z -4,9..27,3, langit-langit 3,6 m. Masuk dari halaman ambulans (z 18..25) atau koridor lobi (z -0,3..2,3). */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,bangku}=VH.ALAT;
const X0=-38.1,X1=-17.75,Z0=-4.9,Z1=27.3,ATAP=3.6;
const N={dinding:0xfff4e4,lantai:0xe8ece6,merah:0xe9aca6,kuning:0xf2dd92,hijau:0xb4d8a8,tirai:0xa6d2cc,logam:0xb9c0c2,putih:0xf4f4ef};
/* potongan atlas tanda-igd.webp */
const kartu=i=>[i%3*341,Math.floor(i/3)*330,340,329],pelat=i=>[i%3*341,662+Math.floor(i/3)*120,340,119],MONITOR=[682,330,342,329];
const P={merah:pelat(0),kuning:pelat(1),hijau:pelat(2),igd:pelat(3),triase:pelat(4),perawat:pelat(5),radiologi:pelat(6),start:pelat(7),lobi:pelat(8)};
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda3');

/* papan masuk modul; dipakai a01-app.js untuk bidang yang bisa dipilih */
const PAPAN=[
 {f:'triase.html',t:'Triase kecelakaan lalu lintas',p:[-26.6,1.75,27.2],u:[2.2,2.2,.3]},
 {f:'triase-bus.html',t:'Triase bus terguling',p:[-24.1,1.75,27.2],u:[2.2,2.2,.3]},
 {f:'triase-motor.html',t:'Triase tabrakan beruntun motor',p:[-21.6,1.75,27.2],u:[2.2,2.2,.3]},
 {f:'triase-mobil.html',t:'Triase tabrakan beruntun mobil',p:[-19.1,1.75,27.2],u:[2.2,2.2,.3]},
 {f:'bhd.html',t:'BHD dan RJP dewasa',p:[-28.85,1.75,24.2],u:[.3,2.2,2.2]}];
VH.PAPAN_MODUL=[...PAPAN];

/* ranjang pasien, kepala ke arah -x bila arah = 'x', ke arah -z bila 'z' */
function ranjang(B,x,z,ar='x',selimut=W.tealM){const k=(a0,a1,y0,y1,b0,b1,col)=>ar==='x'?B.kotak(x+a0,x+a1,c+y0,c+y1,z+b0,z+b1,col):B.kotak(x+b0,x+b1,c+y0,c+y1,z+a0,z+a1,col);
 k(0,2.05,.42,.5,-.44,.44,N.logam);const e=(a,y,l,h,w,col,r)=>ar==='x'?B.empuk(x+a,c+y,z,l,h,w,col,{r}):B.empuk(x,c+y,z+a,w,h,l,col,{r});e(1.025,.57,1.99,.15,.86,N.putih,.05);e(1.39,.61,1.28,.12,.9,selimut,.04);e(.3,.69,.4,.13,.58,0xffffff,.055);
 k(-.05,0,.3,1.02,-.45,.45,N.putih);k(2.05,2.1,.3,.86,-.45,.45,N.putih);for(const s of[-1,1])k(.5,1.35,.74,.8,s*.47-.02,s*.47+.02,N.logam);
 for(const a of[.2,1.85])for(const s of[-.34,.34])k(a-.04,a+.04,0,.42,s-.04,s+.04,W.gelap);
 ar==='x'?B.halang(x-.1,x+2.15,z-.5,z+.5):B.halang(x-.5,x+.5,z-.1,z+2.15)}
/* perlengkapan kepala ranjang di dinding barat */
function kepala(B,z){B.kotak(X0,X0+.08,c+1.25,c+1.6,z-1.2,z+1.2,W.kayuM,{gain:1.4});for(const q of[-.5,-.2,.1])B.kotak(X0+.08,X0+.13,c+1.36,c+1.48,z+q-.05,z+q+.05,[0x3f8f4a,0x2f62a8,0xd9b23c][Math.round((q+.5)/.3)]);
 B.kotak(X0,X0+.3,c+1.78,c+1.84,z+.55,z+1.05,W.gelap);B.kotak(X0+.22,X0+.3,c+1.84,c+2.3,z+.5,z+1.1,W.gelap);tanda(B,MONITOR,'b',X0+.31,c+2.07,z+.8,.54,.42);
 B.silinder(X0+.45,c,z-.85,.02,1.95,N.logam,{seg:5});B.kotak(X0+.36,X0+.54,c+1.55,c+1.85,z-.9,z-.8,0xdcebf0);B.kotak(X0+.25,X0+.65,c,c+.05,z-1.05,z-.65,W.gelap)}
/* tirai berlipat di antara ranjang */
function tirai(B,x0,x1,z){const n=Math.round((x1-x0)/.28),d=(x1-x0)/n;for(let i=0;i<n;i++)B.balok(x0+(i+.5)*d,c+1.28,z,d*1.12,1.95,.03,N.tirai,{ry:i%2?.5:-.5});B.kotak(x0,x1,c+2.26,c+2.3,z-.02,z+.02,N.logam);B.halang(x0,x1,z-.1,z+.1)}
function troli(B,x,z,warna){B.kotak(x-.32,x+.32,c+.12,c+.95,z-.25,z+.25,warna);for(let i=0;i<4;i++)B.kotak(x+.32,x+.335,c+.2+i*.19,c+.35+i*.19,z-.21,z+.21,N.putih);B.kotak(x-.34,x+.34,c+.95,c+.98,z-.27,z+.27,N.logam);B.halang(x-.36,x+.36,z-.3,z+.3)}
function meja(B,x0,x1,z0,z1){B.kotak(x0,x1,c,c+.95,z0,z1,0xf1ece0);B.kotak(x0-.06,x1+.06,c+.95,c+1.01,z0-.06,z1+.06,W.teal);B.halang(x0,x1,z0,z1)}
function layar(B,x,z,ar){const s={b:[1,0],t:[-1,0],u:[0,1],s:[0,-1]}[ar];B.kotak(x-(s[0]?.02:.27),x+(s[0]?.02:.27),c+1.14,c+1.48,z-(s[0]?.27:.02),z+(s[0]?.27:.02),W.gelap);B.kotak(x-.03,x+.03,c+1,c+1.16,z-.03,z+.03,W.gelap);tanda(B,MONITOR,ar,x+s[0]*.025,c+1.31,z+s[1]*.025,.48,.29)}

function igd(){const B=new VH.Zona('igd',BAHAN);B.dalam=true;/* diterangi lampu, bukan langit */const lantai=(a,b,d,e,w,y=.012)=>B.kotak(a,b,c,c+y,d,e,w,{k:'lantai'});
 /* selubung */
 B.kotak(-38.2,-17.6,0,c,-5,28,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.6});
 dd(-38.2,X0,Z0,Z1);dd(-38.2,-17.6,-5,Z0);dd(-38.2,-17.6,Z1,27.4);for(const[d,e]of[[Z0,-.3],[2.3,18],[25,Z1]])dd(X1,-17.7,d,e);dd(X1,-17.7,18,25,3.1);dd(X1,-17.7,-.3,2.3,2.9);
 /* pelindung dinding dari kayu setinggi pinggang di sisi publik */
 for(const[d,e]of[[Z0,-.3],[2.3,18],[25,Z1]])B.kotak(X1-.04,X1,c+.75,c+.95,d,e,W.kayuM,{gain:1.4});B.kotak(-29,X1,c+.75,c+.95,Z0,Z0+.04,W.kayuM,{gain:1.4});
 for(let z=-2;z<27;z+=4)for(const x of[-35.6,-31,-26,-21])B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});
 /* koridor pendek dari atrium lobi */
 B.kotak(-17.8,-15.8,0,c,-.3,2.3,N.lantai,{k:'lantai'});for(const[d,e]of[[-.4,-.3],[2.3,2.4]])B.kotak(-17.75,-15.95,c,2.9,d,e,N.dinding,{gain:1.3});B.kotak(-17.75,-15.95,2.9,3,-.3,2.3,0xfaf4e8,{terang:.95});tanda(B,P.lobi,'t',X1-.03,3.24,1,1.9,.6);
 /* pintu ambulans: panel geser terbuka */
 for(const[d,e]of[[16.3,18],[25,26.7]])B.kotak(-17.52,-17.46,.05,3,d,e,W.kacaT);tanda(B,P.igd,'b',-17.5,3.27,21.5,1.35,.45);
 /* triase */
 lantai(-28.2,X1,16,Z1-.2,0xd6e4e0);meja(B,-26.6,-25.9,18.6,21);layar(B,-26.25,19.1,'t');layar(B,-26.25,20.4,'t');tanda(B,P.triase,'b',-25.88,c+.5,19.8,1.5,.52);
 for(const z of[19.1,20.4]){B.kotak(-27.6,-27.1,c+.42,c+.5,z-.25,z+.25,W.gelap);B.kotak(-27.64,-27.58,c+.55,c+1.05,z-.25,z+.25,W.teal);B.silinder(-27.35,c,z,.04,.42,W.gelap,{seg:6})}
 ranjang(B,-18.7,14.6,'z',0xd98a3c);
 /* papan modul triase START dan RJP */
 PAPAN.forEach((o,i)=>{const[x,,z]=o.p;i<4?(B.kotak(x-1.14,x+1.14,.68,2.82,Z1-.07,Z1,W.kayuM,{gain:1.3}),tanda(B,kartu(i),'s',x,1.75,Z1-.08,2.16,2.06)):(B.kotak(-28.92,-28.86,.68,2.82,z-1.14,z+1.14,W.kayuM,{gain:1.3}),tanda(B,kartu(i),'b',-28.85,1.75,z,2.16,2.06))});
 tanda(B,P.start,'s',-22.85,3.18,Z1-.03,1.75,.61);
 /* zona merah: resusitasi */
 lantai(X0,-29.1,15.7,Z1,N.merah);dd(X0,-31.4,15.5,15.7);dd(-29.1,-28.93,21.6,Z1);B.halang(X0,-31.4,15.4,15.8);B.halang(-29.2,-28.8,21.5,Z1);dd(-29.1,-28.93,15.5,21.6,2.75);tanda(B,P.merah,'b',-28.9,3.17,18.5,2.1,.73);
 for(const z of[18.6,24.2]){ranjang(B,X0+.25,z,'x',0xc9574f);kepala(B,z)}troli(B,-34.6,21.4,0xb3262b);B.kotak(-34.85,-34.35,c+.98,c+1.24,21.2,21.6,N.putih);tanda(B,MONITOR,'b',-34.34,c+1.12,21.4,.34,.22);
 B.kotak(-37.7,-37.2,c+.1,c+1.05,21.1,21.6,0xdfe7ea);B.kotak(-37.7,-37.3,c+1.05,c+1.45,21.05,21.65,W.gelap);tanda(B,MONITOR,'b',-37.29,c+1.25,21.35,.52,.36);B.halang(-37.8,-37.1,21,21.7);troli(B,-30.2,26.6,0x2f62a8);
 /* zona kuning: lima ruang berbatas tirai */
 lantai(X0,-35,Z0,15.5,N.kuning);for(let i=0;i<5;i++){const z=-2.9+i*4;ranjang(B,X0+.25,z);kepala(B,z);if(i)tirai(B,X0+.05,-35.1,z-2);B.kotak(-37.5,-37.1,c,c+.7,z+1.25,z+1.65,N.putih);B.halang(-37.6,-37,z+1.2,z+1.7)}
 for(const z of[1.1,9.1]){tanda(B,P.kuning,'b',-34.9,2.95,z,1.7,.59);B.kotak(-34.95,-34.91,2.64,3.26,z-.87,z+.87,W.gelap);for(const q of[-.7,.7])B.kotak(-34.94,-34.92,3.26,ATAP,z+q-.01,z+q+.01,W.gelap)}
 /* pos perawat di tengah */
 meja(B,-30.4,-29.8,3.4,10);meja(B,-25.6,-25,3.4,10);meja(B,-29.8,-25.6,3.4,4);meja(B,-29.8,-28.6,9.4,10);for(const z of[5,6.7,8.4]){layar(B,-25.3,z,'t');layar(B,-30.1,z,'b')}tanda(B,P.perawat,'b',-24.98,c+.5,6.7,1.5,.52);
 B.kotak(-28.4,-27,c,c+.75,6,7.4,W.kayuM,{gain:1.3});B.halang(-28.4,-27,6,7.4);B.kotak(-30.4,-25,3.2,3.28,3.4,3.5,W.kayu);B.kotak(-30.4,-25,3.2,3.28,9.9,10,W.kayu);for(let x=-30.2;x<-25;x+=.6)B.kotak(x-.05,x+.05,3.1,3.2,3.4,10,W.kayu);
 /* zona hijau: kasus ringan */
 lantai(-22.6,X1,4.2,13.4,N.hijau);for(const[z,a]of[[6,1],[8.4,-1],[11,1]])bangku(B,-20.6,z,5,a);tanda(B,P.hijau,'t',X1-.03,2.65,8.8,2.1,.73);
 /* pintu ke radiologi, masih tertutup */
 B.kotak(-24.2,-21.8,c,2.6,Z0,Z0+.08,W.kacaT);B.kotak(-23.03,-22.97,c,2.6,Z0+.08,Z0+.11,W.gelap);tanda(B,P.radiologi,'u',-23,3.08,Z0+.05,1.8,.63);
 pot(B,-18.5,-4,1);pot(B,-28.2,-4.1,1);pot(B,-18.5,3.3,1);pot(B,-24,15,1);
 return B}
/* perabot medis untuk ruang berikutnya */
Object.assign(VH.ALAT,{ranjang,troli,meja,layar,MONITOR,N});
VH.MODUL_ZONA.igd=igd;
})();
