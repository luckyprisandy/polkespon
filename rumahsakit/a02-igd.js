/* AVATAR Virtual Hospital · A02.2 — Instalasi Gawat Darurat, lantai 1 sayap barat.
   Ruang dalam: x -38,1..-17,75, z -4,9..27,3, langit-langit 3,6 m. Masuk dari halaman ambulans (z 18..25) atau koridor lobi (z -0,3..2,3). */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,bangku,N,MONITOR,Alat,ranjang,troli,layar,tirai,kepala,defib,kursiKerja}=VH.ALAT;
const X0=-38.1,X1=-17.75,Z0=-4.9,Z1=27.3,ATAP=3.6;
/* potongan atlas tanda-igd.webp */
const kartu=i=>[i%3*341,Math.floor(i/3)*330,340,329],pelat=i=>[i%3*341,662+Math.floor(i/3)*120,340,119];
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

function meja(B,x0,x1,z0,z1){B.kotak(x0,x1,c,c+.95,z0,z1,0xf1ece0);B.kotak(x0-.06,x1+.06,c+.95,c+1.01,z0-.06,z1+.06,W.teal);B.halang(x0,x1,z0,z1)}

function igd(B){const lantai=(a,b,d,e,w,y=.012)=>B.kotak(a,b,c,c+y,d,e,w,{k:'lantai'});
 /* selubung */
 B.kotak(-38.2,-17.6,0,c,-5,28,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.6});
 dd(-38.2,X0,Z0,Z1);dd(-38.2,-24.2,-5,Z0);dd(-21.8,-17.6,-5,Z0);dd(-24.2,-21.8,-5,Z0,2.6);dd(-38.2,-17.6,Z1,27.4);for(const[d,e]of[[Z0,-.3],[2.3,18],[25,Z1]])dd(X1,-17.7,d,e);dd(X1,-17.7,18,25,3.1);dd(X1,-17.7,-.3,2.3,2.9);
 /* pelindung dinding dari kayu setinggi pinggang di sisi publik */
 for(const[d,e]of[[Z0,-.3],[2.3,18],[25,Z1]])B.kotak(X1-.04,X1,c+.75,c+.95,d,e,W.kayuM,{gain:1.4});for(const[a,b]of[[-29,-25.6],[-20.4,X1]])B.kotak(a,b,c+.75,c+.95,Z0,Z0+.04,W.kayuM,{gain:1.4});
 for(let z=-2;z<27;z+=4)for(const x of[-35.6,-31,-26,-21])B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});
 {const H=0x9fc4bd;VH.lapisDinding(B,'t',X1,[[Z0,-.3],[2.3,18],[25,Z1]],H,[Z0,Z1],.75);VH.lapisDinding(B,'b',X0,[[Z0,Z1]],H,[Z0,Z1]);VH.lapisDinding(B,'u',Z0,[[X0,-24.2],[-21.8,X1]],H,[X0,X1],.75);VH.lapisDinding(B,'s',Z1,[[X0,X1]],H,[X0,X1])}
 /* koridor pendek dari atrium lobi */
 B.kotak(-17.8,-15.8,0,c,-.3,2.3,N.lantai,{k:'lantai'});for(const[d,e]of[[-.4,-.3],[2.3,2.4]])B.kotak(-17.75,-15.95,c,2.9,d,e,N.dinding,{gain:1.3});B.kotak(-17.75,-15.95,2.9,3,-.3,2.3,0xfaf4e8,{terang:.95});tanda(B,P.lobi,'t',X1-.03,3.24,1,1.9,.6);
 /* pintu ambulans: panel geser terbuka */
 for(const[d,e]of[[16.3,18],[25,26.7]])B.kotak(-17.52,-17.46,.05,3,d,e,W.kacaT);tanda(B,P.igd,'b',-17.5,3.27,21.5,1.35,.45);
 /* triase */
 lantai(-28.2,X1,16,Z1-.2,0xd6e4e0);meja(B,-26.6,-25.9,18.6,21);layar(B,-26.25,19.1,'t');layar(B,-26.25,20.4,'t');tanda(B,P.triase,'b',-25.88,c+.5,19.8,1.5,.52);
 for(const z of[19.1,20.4])kursiKerja(B,-27.35,z,'b');
 ranjang(B,-18.7,14.6,'z',0xd98a3c);
 /* papan modul triase START dan RJP */
 PAPAN.forEach((o,i)=>{const[x,,z]=o.p;i<4?(B.kotak(x-1.14,x+1.14,.68,2.82,Z1-.07,Z1,W.kayuM,{gain:1.3}),tanda(B,kartu(i),'s',x,1.75,Z1-.08,2.16,2.06)):(B.kotak(-28.92,-28.86,.68,2.82,z-1.14,z+1.14,W.kayuM,{gain:1.3}),tanda(B,kartu(i),'b',-28.85,1.75,z,2.16,2.06))});
 tanda(B,P.start,'s',-22.85,3.18,Z1-.03,1.75,.61);
 /* zona merah: resusitasi */
 lantai(X0,-29.1,15.7,Z1,N.merah);dd(X0,-31.4,15.5,15.7);dd(-29.1,-28.93,21.6,Z1);B.halang(X0,-31.4,15.4,15.8);B.halang(-29.2,-28.8,21.5,Z1);dd(-29.1,-28.93,15.5,21.6,2.75);tanda(B,P.merah,'b',-28.9,3.17,18.5,2.1,.73);
 for(const z of[18.6,24.2]){ranjang(B,X0+.25,z,'x',0xc9574f);kepala(B,X0,z)}troli(B,-34.6,21.4,0xb3262b);defib(B,-34.62,c+.94,21.4,'b');
 /* ventilator beroda */{const A=new Alat(B,-37.45,21.35,Math.PI/2);for(const a of[-.2,.2])for(const q of[-.2,.2])A.roda(a,q,.06);A.b(0,.2,0,.5,.1,.5,W.tealM,{r:.04});A.b(0,.62,0,.4,.76,.4,N.putih,{r:.05});for(let i=0;i<3;i++)A.e(0,.42+i*.16,.202,.3,.12,.012,0xd9e1e2,{r:.005});VH.ALAT.monitorPasien(B,-37.38,c+1.24,21.35,'b',.48);for(const q of[-.07,.07])A.p([[q,.9,.2],[q*1.4,.98,.42],[q*2+.1,.86,.6],[.3+q,.78,.7],[.55,.84,.72]],.018,0xcfe3ea,{n:12,seg:6})}B.halang(-37.8,-37.1,21,21.7);troli(B,-30.2,26.6,0x2f62a8);
 /* zona kuning: lima ruang berbatas tirai */
 lantai(X0,-35,Z0,15.5,N.kuning);for(let i=0;i<5;i++){const z=-2.9+i*4;ranjang(B,X0+.25,z);kepala(B,X0,z);if(i)tirai(B,X0+.05,-35.1,z-2);{const A=new Alat(B,-37.3,z+1.45,Math.PI/2);A.b(0,.36,0,.42,.62,.4,N.putih,{r:.025});for(const y of[.55,.36,.17])A.e(0,y,.203,.38,.17,.012,0xe3e8e6,{r:.005});A.b(0,.69,0,.46,.03,.44,W.kayuM,{r:.012,k:'kayu'});for(const q of[-.17,.17])for(const e of[-.15,.15])A.s(q,.03,e,.025,.06,W.gelap,{seg:8});A.l(.08,.705,.04,[[0,0],[.03,.0],[.036,.1],[.032,.1],[.027,.01]],0xdff0f4,{seg:10})}B.halang(-37.6,-37,z+1.2,z+1.7)}
 for(const z of[1.1,9.1]){tanda(B,P.kuning,'b',-34.9,2.95,z,1.7,.59);B.kotak(-34.95,-34.91,2.64,3.26,z-.87,z+.87,W.gelap);for(const q of[-.7,.7])B.kotak(-34.94,-34.92,3.26,ATAP,z+q-.01,z+q+.01,W.gelap)}
 /* pos perawat di tengah */
 meja(B,-30.4,-29.8,3.4,10);meja(B,-25.6,-25,3.4,10);meja(B,-29.8,-25.6,3.4,4);meja(B,-29.8,-28.6,9.4,10);for(const z of[5,6.7,8.4]){layar(B,-25.3,z,'t');layar(B,-30.1,z,'b');kursiKerja(B,-26.1,z,'b');kursiKerja(B,-29.3,z,'t')}tanda(B,P.perawat,'b',-24.98,c+.5,6.7,1.5,.52);
 B.kotak(-28.4,-27,c,c+.75,6,7.4,W.kayuM,{gain:1.3});B.halang(-28.4,-27,6,7.4);B.kotak(-30.4,-25,3.2,3.28,3.4,3.5,W.kayu);B.kotak(-30.4,-25,3.2,3.28,9.9,10,W.kayu);for(let x=-30.2;x<-25;x+=.6)B.kotak(x-.05,x+.05,3.1,3.2,3.4,10,W.kayu);
 /* zona hijau: kasus ringan */
 lantai(-22.6,X1,4.2,13.4,N.hijau);for(const[z,a]of[[6,1],[8.4,-1],[11,1]])bangku(B,-20.6,z,5,a);tanda(B,P.hijau,'t',X1-.03,2.65,8.8,2.1,.73);
 /* rel pintu geser otomatis ke lab dan radiologi */
 B.kotak(-25.5,-20.5,2.62,2.72,Z0,Z0+.1,N.logam);tanda(B,P.radiologi,'u',-23,3.08,Z0+.05,1.8,.63);
 pot(B,-18.5,-4,1);pot(B,-28.2,-4.1,1);pot(B,-18.5,3.3,1);pot(B,-24,15,1);}
VH.ALAT.meja=meja;
VH.zonaRuang('igd',igd,BAHAN,{utara:[-39,-34,-5,5.2],selatan:[-39,-34,5.2,15.4],merah:[-39,-29.1,15.4,27.4],tengah:[-34,-17,-5,27.4]},true);
})();
