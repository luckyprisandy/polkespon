/* AVATAR Virtual Hospital · A02.6 — Farmasi dan hemodialisis, lantai 1 sayap timur bagian belakang.
   Ruang dalam: x 17,75..38,1, z -28,7..-5,1. Masuk lewat pintu geser otomatis dari Poliklinik (x 26,6..28,8).
   Depan: loket dan ruang tunggu farmasi, ruang racik, gudang obat. Belakang: hemodialisis 10 kursi, pos perawat, pengolahan air. */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,bangku,N,Alat,layar,kursiKerja,kursiBundar,troli,defib,tirai,wastafel,isiRak,mejaLab,kulkasDarah,biosafety,sekat}=VH.ALAT,PI=Math.PI;
const X0=17.75,X1=38.1,Z0=-28.7,Z1=-5.1,ATAP=3.6,ZH=-14.52,XK=29.2,P0=26.6,P1=28.8,XA=33;
const PUTIH=0xf3f4f0,ABU=0xc3cacb,HITAM=0x24292b,GELAP=0x3a4245,KRIM=0xf1ece0,KROM={k:'logam'},ARAH={u:0,s:PI,b:PI/2,t:-PI/2};
/* potongan atlas tanda-farmasi.webp */
const pelat=i=>i<9?[i%3*341,Math.floor(i/3)*120,340,119]:i===9?[390,720,340,119]:[640,625,340,90],LAYAR_HD=[0,364,336,252],KARTU=[341,364,255,255],ANTREAN=[600,364,256,256],NOMOR=i=>[i*64,640,63,63],LIMA_O=[0,720,380,290],DAGUSIBU=[390,845,380,170];
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda6');
const lokal=(A,B,r,ar,x,y,z,w,h)=>{const p=new THREE.Vector3(x,y,z).applyMatrix4(A.M);tanda(B,r,ar,p.x,p.y,p.z,w,h)};
/* halangan jalan dari kotak lokal sebuah alat (kelipatan 90 derajat) */
const halang=(A,B,x0,x1,z0,z1)=>{const p=new THREE.Vector3(x0,0,z0).applyMatrix4(A.M),q=new THREE.Vector3(x1,0,z1).applyMatrix4(A.M);B.halang(Math.min(p.x,q.x),Math.max(p.x,q.x),Math.min(p.z,q.z),Math.max(p.z,q.z))};

const HD=[17,38.2,-28.9,ZH],MODUL={f:'ginjal.html',t:'Uro-genital dan ginjal',p:[XA-.06,1.75,-16],u:[.3,1.8,1.8]};
VH.PAPAN_MODUL.push(MODUL);
VH.KETERANGAN.push(
 {t:'Loket farmasi: apoteker memeriksa resep, menyerahkan obat, dan menjelaskan cara pakainya.',p:[21.8,1.4,-9.2],u:[.8,1.3,7.6],q:[X0,XK,ZH,Z1]},
 {t:'Rak obat: obat yang lebih dulu kedaluwarsa dikeluarkan lebih dulu (FEFO).',p:[35.5,1.3,-14.1],u:[4.6,2.4,.7],q:[XK,X1,ZH,-9.8]},
 {t:'Kulkas obat: menyimpan obat yang peka panas, misalnya insulin, pada suhu 2 sampai 8 derajat Celsius.',p:[37.7,1.1,-11.4],u:[.9,2.1,2.6],q:[XK,X1,ZH,-9.8]},
 {t:'Meja racik: obat digerus di mortar dan ditimbang sebelum dibagi menjadi puyer atau kapsul.',p:[33.4,1.25,-7.3],u:[3,.7,1.2],q:[XK,X1,-9.8,Z1]},
 {t:'Lemari aliran udara bersih: menjaga obat steril dari kuman dan debu saat diracik.',p:[36.6,1.5,-9.3],u:[1.7,2.4,1],q:[XK,X1,-9.8,Z1]},
 {t:'Pengolahan air: penyaring dan osmosis balik memurnikan air untuk cairan dialisis.',p:[36.8,1.1,-17],u:[2.2,2,3.4],q:[XA,X1,-19.5,ZH]});

/* dinding sepanjang x dengan satu bukaan p..q berbingkai kayu */
function sekatX(B,dd,z,x0,x1,p,q){dd(x0,p,z,z+.12);dd(q,x1,z,z+.12);dd(p,q,z,z+.12,2.6);for(const x of[p,q])B.kotak(x-.05,x+.05,c,2.65,z-.03,z+.15,W.kayu);B.kotak(p,q,2.57,2.65,z-.03,z+.15,W.kayu);B.halang(x0,p,z-.05,z+.17);B.halang(q,x1,z-.05,z+.17)}

/* ---- farmasi ---- */
/* rak obat menempel dinding: panel belakang, lima papan, dan deret kemasan obat. Pusat rak di (x, z), menghadap ar */
/* kemasan di rak hanya butuh muka depan, atas, dan samping */
const dus=()=>VH.geo('dus',()=>{const g=new THREE.BoxGeometry(1,1,1),i=g.index.array;g.setIndex([...i.slice(0,18),...i.slice(24,30)]);g.clearGroups();return g}),muka=()=>VH.geo('muka',()=>new THREE.PlaneGeometry(1,1));
const WARNA=[0xf4f6f4,0x7fa9c9,0xd98a86,0xe2c58a,W.tealM,0xf4f6f4,0x8fb97a,0xb7a3d6];
function rakObat(B,x,z,L,ar,benih=0){const A=new Alat(B,x,z,ARAH[ar]);A.k(0,1.15,.015,L,2.3,.03,KRIM);const n=Math.max(1,Math.round(L/1.1));for(let i=0;i<=n;i++)A.k(-L/2+L*i/n,1.15,.18,.035,2.3,.36,KRIM);A.k(0,.05,.17,L,.1,.32,GELAP);A.k(0,2.3,.18,L+.04,.05,.4,W.kayuM);
 for(let j=0;j<5;j++){const y=.12+j*.43;A.k(0,y,.18,L,.03,.35,PUTIH);A.k(0,y,.362,L,.045,.006,W.tealM);let a=-L/2+.06,i=benih+j*5;while(a<L/2-.16){const w=.07+(i*7%5)*.018,h=.13+(i*11%4)*.045,q=1+i%3;for(let k=0;k<q&&a<L/2-.16;k++){A.m(dus(),a+w/2,y+.015+h/2,.2,w-.008,h,.24,WARNA[i%8]);if(j>0)A.m(muka(),a+w/2,y+.015+h*.5,.322,w*.6,h*.3,1,WARNA[(i+3)%8]===0xf4f6f4?0x54707a:0xffffff);a+=w}a+=.03;i++}}
 halang(A,B,-L/2,L/2,0,.4)}
/* satu loket: kaca pembatas berlubang bawah, komputer petugas, dan baki obat */
function loket(B,z,p){const x=21.8;B.poli([[x,1.32,z-.85],[x,1.32,z+.85],[x,2.1,z+.85],[x,2.1,z-.85]],0xcfe8ea,{k:'kaca',terang:.95});const A=new Alat(B,x,z);for(const s of[-.87,.87])A.e(0,1.5,s,.05,1.1,.035,N.logam,Object.assign({r:.01},KROM));A.e(0,1.98,0,.05,.04,1.74,N.logam,Object.assign({r:.01},KROM));layar(B,x-.24,z+.42,'t',.97);kursiKerja(B,x-1,z+.2,'b');
 A.b(.08,1.0,-.35,.3,.05,.4,W.tealM,{r:.02});for(let i=0;i<4;i++)A.k(.0+i%2*.13,1.06,-.45+(i>>1)*.18,.1,.07,.14,WARNA[(i*3+p)%8]);tanda(B,pelat(p),'b',x+.3,2.66,z,1.75,.61);A.e(.27,2.66,0,.05,.66,1.8,W.kayuM,{r:.01});for(const s of[-.7,.7])A.s(.27,3.28,s,.012,.62,N.logam,Object.assign({seg:6},KROM))}
/* mortar dan alu */
function mortar(B,x,z){const A=new Alat(B,x,z,0,c+.9);A.l(0,0,0,[[0,0],[.06,0],[.06,.015],[.045,.025],[.085,.1],[.075,.1],[.045,.045],[0,.035]],0xffffff,{seg:18});A.s(.035,.11,0,.012,.16,0xffffff,{rz:-.5,seg:8,r2:.018})}
function neraca(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar],c+.9);A.b(0,.04,0,.24,.08,.32,PUTIH,{r:.025});A.s(0,.09,-.04,.06,.012,N.logam,Object.assign({seg:16},KROM));A.e(0,.06,.155,.14,.035,.02,HITAM,{r:.005});A.k(0,.06,.166,.08,.018,.003,0x7fd0c4,{terang:.9});for(const s of[-1,1])A.k(s*.115,.19,-.04,.008,.22,.2,ABU);A.k(0,.3,-.04,.235,.008,.2,ABU)}

/* ---- hemodialisis ---- */
/* mesin hemodialisis, pusat di (0, 0) grup A, menghadap +z lokal */
function mesin(A,B,x,z,ar){for(const a of[-.2,.2])for(const s of[-.2,.2])A.roda(x+a,z+s,.05);A.b(x,.17,z,.54,.1,.58,ABU,{r:.035});A.b(x,.5,z-.04,.46,.6,.44,PUTIH,{r:.04});A.b(x,1.03,z-.06,.5,.5,.4,PUTIH,{r:.045});A.e(x,1.02,z+.143,.44,.42,.012,0xdfe7e8,{r:.004});
 /* dua pompa darah berotor */for(const s of[-1,1]){A.s(x+s*.1,1.1,z+.16,.075,.035,GELAP,{rx:PI/2,seg:16});A.e(x+s*.1,1.1,z+.185,.115,.03,.02,N.logam,Object.assign({r:.008,rz:s*.7},KROM));A.s(x+s*.1,1.1,z+.198,.02,.015,PUTIH,{rx:PI/2,seg:8})}
 A.s(x-.12,.92,z+.17,.02,.11,0xb8323c,{seg:8});A.s(x+.12,.92,z+.17,.02,.11,0xcf6a6a,{seg:8});for(let i=0;i<3;i++)A.k(x-.04+i*.04,.9,z+.152,.024,.024,.008,[0x3f8f4a,0xd9b23c,0xc23b3b][i]);
 /* layar */A.p([[x,1.26,z-.08],[x,1.36,z-.09]],.03,ABU,{n:2});A.b(x,1.52,z-.06,.44,.35,.05,GELAP,{r:.018});lokal(A,B,LAYAR_HD,ar,x,1.52,z-.033,.4,.3);
 A.s(x-.2,1.75,z-.12,.01,.8,N.logam,Object.assign({seg:6},KROM));A.s(x-.2,2.03,z-.12,.024,.12,0x4fbf5f,{seg:10,terang:1});A.p([[x-.2,2.12,z-.12],[x-.12,2.16,z-.12],[x-.06,2.1,z-.12]],.006,N.logam,Object.assign({n:5},KROM));A.b(x-.07,1.95,z-.12,.11,.24,.04,0xe3f0f4,{r:.018});
 /* dialiser: tabung bening berisi serat, tutup merah dan biru */A.e(x+.27,1.05,z+.12,.06,.03,.05,ABU,{r:.01});A.s(x+.33,1.05,z+.14,.028,.24,0xf0e3dc,{seg:12});for(const[y,w]of[[1.19,0xc23b3b],[.91,0x2f62a8]])A.s(x+.33,y,z+.14,.034,.045,w,{seg:12});for(const y of[1.13,.97])A.s(x+.37,y,z+.14,.009,.05,0x9fc4e0,{rz:PI/2,seg:6});
 /* jeriken konsentrat */for(const[s,w]of[[-1,0xc23b3b],[1,0x2f62a8]]){A.b(x+s*.115,.36,z+.27,.19,.27,.16,0xf6f8f6,{r:.035});A.s(x+s*.115,.515,z+.27,.03,.035,w,{seg:10});A.k(x+s*.115,.36,z+.3515,.12,.1,.002,w)}}
/* satu tempat dialisis: kursi rebah di dinding, mesin di sisi +x lokal, panel air di dinding */
function tempat(B,x,z,ar,no,jok){const A=new Alat(B,x,z,ARAH[ar]),mx=.82,mz=.5;
 A.b(0,.08,1.0,.62,.07,1.0,ABU,{r:.03});for(const a of[-.27,.27])for(const s of[.6,1.4])A.roda(a,s,.045);A.b(0,.28,1.0,.44,.34,.66,PUTIH,{r:.06});
 A.b(0,.52,1.05,.6,.14,.62,jok,{r:.06});A.b(0,.82,.55,.58,.8,.15,jok,{r:.065,rx:-.62});A.b(0,1.17,.31,.36,.17,.12,jok,{r:.05,rx:-.62});A.b(0,.42,1.6,.54,.62,.12,jok,{r:.055,rx:-1.12});A.b(0,.24,1.9,.5,.05,.2,GELAP,{r:.02,rx:.4});A.b(0,1.14,.4,.44,.05,.3,0xffffff,{r:.02,rx:.95});
 for(const s of[-1,1]){A.p([[s*.3,.35,1.1],[s*.37,.45,1.1],[s*.38,.66,1.0]],.018,N.logam,Object.assign({n:6},KROM));A.b(s*.39,.72,.95,.15,.08,.6,jok,{r:.035})}
 mesin(A,B,mx,mz,ar);
 /* selang darah dari mesin ke sandaran lengan */for(const[d,w]of[[0,0xb8232d],[.03,0x8a2a4a]])A.p([[mx-.12+d*7,.87,mz+.18],[mx-.2,.72,mz+.36+d],[.56,.62,.95+d],[.45,.78,1.02+d],[.38,.77,1.06+d]],.007,w,{n:12});A.p([[mx+.33,.88,mz+.14],[mx+.3,.7,mz+.24],[mx+.05,.8,mz+.24],[mx+.12,.87,mz+.18]],.007,0xb8232d,{n:10});
 /* panel air di dinding dan nomor tempat */A.b(mx,.62,.03,.3,.22,.06,PUTIH,{r:.02});for(const[a,w]of[[-.07,0x2f62a8],[.07,0x8b9599]]){A.s(mx+a,.62,.08,.02,.05,w,{rx:PI/2,seg:8});A.p([[mx+a,.62,.1],[mx+a,.42,.14],[mx+a*.6,.3,mz-.26]],.011,w,{n:6})}
 A.b(0,1.62,.02,2.0,.2,.05,W.kayuM,{r:.02});for(const a of[-.35,-.2])A.s(a,1.62,.055,.03,.025,a<-.3?0x3f8f4a:0xd9b23c,{rx:PI/2,seg:10});lokal(A,B,NOMOR(no),ar,0,2.12,.02,.36,.36);
 /* meja kecil */A.b(-.72,.66,.6,.42,.04,.36,W.kayuM,{r:.016});A.s(-.72,.36,.6,.02,.58,N.logam,Object.assign({seg:8},KROM));A.b(-.72,.04,.6,.4,.04,.34,ABU,{r:.016});A.l(-.68,.68,.62,[[0,0],[.03,0],[.036,.1],[.03,.1],[.026,.01]],0xe8f4f6,{seg:10});
 halang(A,B,-.95,1.2,0,.85);halang(A,B,-.5,.5,0,2)}
/* pengolahan air: dua tabung penyaring, rangka membran osmosis balik, dan bak penampung */
function olahAir(B){for(const z of[-15.2,-15.95]){const A=new Alat(B,37.6,z);A.s(0,.06,0,.24,.12,GELAP,{seg:18});A.l(0,.1,0,[[.2,0],[.25,.08],[.25,1.2],[.2,1.36],[.08,1.44],[0,1.45]],0x3f78b5,{seg:20});A.b(0,1.6,0,.2,.16,.24,HITAM,{r:.03});A.p([[-.1,1.6,0],[-.25,1.6,0],[-.3,1.45,0],[-.3,.2,0]],.022,0xdfe6ea,{n:9})}
 const A=new Alat(B,37.65,-17.6,-PI/2);for(const s of[-.75,.75])for(const q of[-.22,.22])A.e(s,.85,q,.05,1.7,.05,ABU,{r:.01});for(const y of[.12,1.68])for(const q of[-.22,.22])A.e(0,y,q,1.5,.05,.05,ABU,{r:.01});for(let i=0;i<3;i++){A.s(0,.95+i*.24,.05,.085,1.4,0xf4f6f6,{rz:PI/2,seg:16});for(const s of[-1,1])A.s(s*.7,.95+i*.24,.05,.095,.07,0x2f62a8,{rz:PI/2,seg:16})}
 A.s(-.35,.35,0,.13,.46,0x2f62a8,{rz:PI/2,seg:16});A.b(.05,.35,0,.2,.22,.22,GELAP,{r:.03});A.p([[.15,.35,0],[.5,.35,0],[.6,.5,.05],[.6,.95,.12]],.025,0xdfe6ea,{n:8});A.b(.35,.62,.22,.5,.34,.08,PUTIH,{r:.02});lokal(A,B,LAYAR_HD,'t',.25,.62,.263,.26,.2);for(let i=0;i<3;i++){A.s(-.45+i*.2,.68,.25,.05,.03,0xffffff,{rx:PI/2,seg:14});A.e(-.45+i*.2,.69,.267,.006,.06,.003,0xc23b3b,{r:.001,rz:i-.8})}halang(A,B,-.8,.8,-.3,.35);
 const T=new Alat(B,34.2,-15.3);T.l(0,.02,0,[[0,0],[.5,0],[.52,.04],[.52,1.25],[.46,1.36],[.16,1.42],[.16,1.47],[0,1.48]],0xe9f1f4,{seg:24});for(const y of[.35,.7,1.05])T.l(0,y,0,[[.515,0],[.535,.015],[.515,.03]],0xd3dfe4,{seg:24});T.p([[.4,1.42,0],[.8,1.75,-.1],[2.4,1.75,-.1],[3.1,1.75,-.3],[3.4,1.7,-1]],.022,0x7fa9c9,{n:12});B.halang(33.6,34.8,-15.9,ZH);B.halang(37.2,X1,-16.3,ZH)}

/* ---- susunan ruang ---- */
function farmasi(B){
 B.kotak(17.6,38.2,0,c,-28.85,-5,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85}),jalur=(a,b,d,e,w)=>B.kotak(a,b,c,c+.012,d,e,w,{k:'lantai'});
 const lampu=(x,z,p=0)=>B.kotak(x-(p?.3:.6),x+(p?.3:.6),ATAP-.04,ATAP,z-(p?.7:.3),z+(p?.7:.3),0xffffff,{terang:1.3});
 dd(X1,38.2,Z0,Z1);dd(17.7,X0,Z0,Z1);dd(17.7,38.2,-28.8,Z0);dd(17.7,P0,Z1,-5.02);dd(P1,38.2,Z1,-5.02);dd(P0,P1,Z1,-5.02,2.6);tanda(B,pelat(5),'s',27.7,3.08,Z1-.03,1.8,.63);
 sekatX(B,dd,ZH,X0,X1,P0,P1);sekat(B,dd,XK,1,ZH+.12,Z1,[['kaca',-13.9,-12.5],['pintu',-11.9,-10.3],['pintu',-9.3,-7.7],['kaca',-7.1,-5.7]]);dd(XK+.12,X1,-9.82,-9.7);B.halang(XK,X1,-9.87,-9.65);
 tanda(B,pelat(3),'u',27.7,3.08,ZH+.15,1.75,.61);tanda(B,pelat(2),'t',XK-.03,2.98,-11.1,1.55,.54);tanda(B,pelat(1),'t',XK-.03,2.98,-8.5,1.55,.54);tanda(B,pelat(0),'s',27.7,2.98,ZH-.03,1.55,.54);
 for(const z of[-12,-7.5]){lampu(27.7,z,1);lampu(24.4,z);lampu(20,z)}for(const z of[-12.2,-7.4])for(const x of[31.8,35.6])lampu(x,z);
 for(const z of[-26.8,-23.2,-19.6,-16.4])for(const x of[19.8,23.8,27.7,31.4])lampu(x,z);for(const z of[-26.8,-23.2,-17])lampu(35.8,z);

 /* loket dan ruang tunggu farmasi */
 B.kotak(21.5,22.1,c,c+.93,-13.2,Z1,W.kayuM,{gain:1.4});for(let z=-13.05;z<Z1;z+=.42)B.kotak(22.1,22.14,c+.1,c+.86,z-.05,z+.05,W.kayu);B.kotak(21.4,22.25,c+.93,c+.97,-13.24,Z1,0xeae6da);B.halang(21.4,22.25,-13.24,Z1);
 [-12,-9.2,-6.4].forEach((z,i)=>loket(B,z,6+i));
 rakObat(B,X0,-11.9,4.6,'b');rakObat(B,X0,-7.2,4,'b',9);rakObat(B,19.7,Z1,2.9,'s',4);rakObat(B,19.7,ZH+.12,2.9,'u',17);
 bangku(B,24.8,-7.6,4,-1);bangku(B,24.8,-9.6,4,1);bangku(B,24.8,-11.9,4,-1);jalur(23.2,26.4,-12.7,-6.8,0xb9d6cf);
 B.kotak(23.2,24.7,1.5,2.9,ZH+.12,ZH+.17,HITAM);tanda(B,ANTREAN,'u',23.95,2.2,ZH+.18,1.36,1.3);B.kotak(22.5,26.3,1.35,2.5,Z1-.05,Z1,W.kayuM,{gain:1.3});tanda(B,LIMA_O,'s',23.35,1.93,Z1-.06,1.42,1.08);tanda(B,DAGUSIBU,'s',25.2,1.93,Z1-.06,1.95,.87);
 pot(B,25.8,-13.9,.9);pot(B,26,-5.7,.8);

 /* gudang obat */
 rakObat(B,33.2,ZH+.12,7.2,'u',3);rakObat(B,34.2,-9.82,5.2,'s',11);kulkasDarah(B,X1-.38,-12.0,0);kulkasDarah(B,X1-.38,-10.7,0);
 {const A=new Alat(B,33,-12.1);A.roda(-.5,-.25,.07);A.roda(.5,-.25,.07);A.roda(-.5,.25,.07);A.roda(.5,.25,.07);A.b(0,.2,0,1.2,.05,.7,0x2f62a8,{r:.02});A.p([[-.58,.2,-.3],[-.62,1.0,-.3],[-.62,1.0,.3],[-.58,.2,.3]],.016,N.logam,Object.assign({n:10},KROM));for(const[x,y,z,w]of[[-.25,.4,0,.5],[.3,.4,.05,.45],[-.05,.72,0,.5]]){A.k(x,y,z,w,.32,.5,0xc79a63);A.k(x,y+.161,z,w,.002,.07,0xe3cfa4)}B.halang(32.35,33.65,-12.5,-11.7)}
 /* ruang racik */
 mejaLab(B,31.9,34.9,-7.8,-6.8);mortar(B,32.4,-7.1);mortar(B,32.8,-7.4);neraca(B,33.5,-7.2,'u');neraca(B,34.2,-7.2,'u');for(let i=0;i<5;i++)isiRak(B,32.3+i*.5,c+.9,-7.62,i*4+1);kursiBundar(B,32.7,-6.3);kursiBundar(B,34,-6.3);
 biosafety(B,36.6,-9.32);wastafel(B,31.8,Z1,-1);mejaLab(B,33.6,37.4,-5.7,Z1);for(const y of[1.75,2.2]){B.kotak(33.6,37.4,c+y,c+y+.03,Z1-.28,Z1,W.kayuM,{gain:1.3});for(let i=0;i<8;i++)isiRak(B,33.85+i*.46,c+y+.03,Z1-.14,i*7+(y>2?3:0))}layar(B,36.6,-5.4,'s',.9);
 for(const[a,b]of[[-9.7,Z1]]){B.kotak(X1-.04,X1,c,c+1.05,a,b,0x8fcac4,{gain:1.2});B.kotak(X1-.05,X1,c+1.03,c+1.08,a,b,W.kayu)}

 /* hemodialisis */
 for(const[x,s,z1]of[[X0,1,ZH],[X1,-1,-19.52]]){B.kotak(Math.min(x,x+s*.04),Math.max(x,x+s*.04),c,c+1.05,Z0,z1,0x8db4d9,{gain:1.2});B.kotak(Math.min(x,x+s*.05),Math.max(x,x+s*.05),c+1.03,c+1.08,Z0,z1,W.kayu)}B.kotak(X0,X1,c,c+1.05,Z0,Z0+.04,0x8db4d9,{gain:1.2});B.kotak(X0,X1,c+1.03,c+1.08,Z0,Z0+.05,W.kayu);
 [-26.6,-23.7,-20.8,-17.9].forEach((z,i)=>tempat(B,X0+.05,z,'b',i,i%2?0x5d8fc4:0x2f8f8a));[23.2,26.9,30.6].forEach((x,i)=>tempat(B,x,Z0+.05,'u',4+i,i%2?0x5d8fc4:0x2f8f8a));[-26.8,-24.1,-21.4].forEach((z,i)=>tempat(B,X1-.05,z,'t',7+i,i%2?0x5d8fc4:0x2f8f8a));
 for(const z of[-25.28,-22.38,-19.48])tirai(B,X0+.1,20.1,z);for(const z of[-25.32,-22.62])tirai(B,35.75,X1-.1,z);
 /* pos perawat */
 B.kotak(25,30.4,c,c+1.05,-19.9,-19.6,W.kayuM,{gain:1.4});for(let x=25.2;x<30.4;x+=.42)B.kotak(x-.05,x+.05,c+.1,c+1,-19.6,-19.56,W.kayu);B.kotak(24.9,30.5,c+1.05,c+1.1,-20,-19.5,0xeae6da);B.kotak(25,30.4,c+.7,c+.75,-20.6,-19.9,0xeae6da);for(const x of[25,30.32])B.kotak(x,x+.08,c,c+1.05,-20.6,-19.9,W.kayuM,{gain:1.3});tanda(B,pelat(10),'u',27.7,.72,-19.54,1.75,.46);B.halang(24.9,30.5,-20.6,-19.5);
 for(const x of[26,27.7,29.4]){layar(B,x,-20.15,'s',.75);kursiKerja(B,x,-21.1,'u')}troli(B,31.6,-20,0xe9aca6);defib(B,31.6,c+.945,-20,'u');
 wastafel(B,20.6,ZH,-1);pot(B,25.6,-15.1,1);pot(B,29.8,-15.1,1);
 /* papan modul ginjal pada dinding ruang pengolahan air */
 sekat(B,dd,XA,1,-19.4,ZH,[['pintu',-19.1,-17.5]]);dd(XA,X1,-19.52,-19.4);B.halang(XA-.1,X1,-19.57,-19.35);tanda(B,pelat(4),'t',XA-.03,2.98,-18.3,1.55,.54);B.kotak(XA-.05,XA,.85,2.65,-16.9,-15.1,W.kayuM,{gain:1.3});tanda(B,KARTU,'t',XA-.06,1.75,-16,1.7,1.7);
 olahAir(B)}
VH.KETERANGAN.push(...[[18.6,-27.42],[18.6,-24.52],[18.6,-21.62],[18.6,-18.72],[24.02,-28.1],[27.72,-28.1],[31.42,-28.1],[37.4,-25.98],[37.4,-23.28],[37.4,-20.58]].map(p=>({t:'Mesin hemodialisis: memompa darah melewati dialiser, yang menyaring sisa metabolisme dan kelebihan cairan, lalu mengembalikannya ke tubuh.',p:[p[0],1.1,p[1]],u:[.9,1.9,.9],q:HD})));
VH.zonaRuang('farmasi',farmasi,BAHAN,{loket:[17,XK,ZH,Z1],gudang:[XK,38.2,ZH,-9.8],racik:[XK,38.2,-9.8,Z1],hdbarat:[17,21.5,-29,ZH],hdutara:[21.5,33,-29,-24],pos:[21.5,XA,-24,ZH],hdtimur:[33,38.2,-29,-19.45],air:[XA,38.2,-19.45,ZH]});
VH.PINTU.push({x:27.7,z:-5,lebar:1.1,ke:'farmasi'});
})();
