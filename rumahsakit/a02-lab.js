/* AVATAR Virtual Hospital · A02.5 — Laboratorium dan radiologi, lantai 1 sayap barat bagian belakang.
   Ruang dalam: x -38,1..-17,75, z -28,7..-5,1. Masuk lewat pintu geser otomatis dari IGD (x -24,2..-21,8).
   Koridor di x -24,6..-21,4. Barat: rontgen, CT scan, laboratorium klinik. Timur: pengambilan sampel, bank darah, ruang baca. */
(function(){
const VH=window.VH,{W,BAHAN,L0:c,papan,pot,N,Alat,layar,kursiKerja,kursiTamu,kursiBundar,troli,wastafel,isiRak}=VH.ALAT,PI=Math.PI;
const X0=-38.1,X1=-17.75,Z0=-28.7,Z1=-5.1,ATAP=3.6,KB=-24.6,KT=-21.4;
const PUTIH=0xf3f4f0,ABU=0xc3cacb,HITAM=0x24292b,GELAP=0x3a4245,KRIM=0xf1ece0,KROM={k:'logam'},ARAH={u:0,s:PI,b:PI/2,t:-PI/2};
/* potongan atlas tanda-lab.webp */
const pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],FILM=[0,364,330,400],IRIS=[341,364,330,330],ANALISIS=[682,364,341,200],KONSOL=[682,570,341,200],SEL=[341,700,320,320];
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda5');
const lokal=(A,B,r,ar,x,y,z,w,h)=>{const p=new THREE.Vector3(x,y,z).applyMatrix4(A.M);tanda(B,r,ar,p.x,p.y,p.z,w,h)};

/* alat yang memberi keterangan bila dipilih: pusat, ukuran bidang pilih, dan penjelasan singkat */
VH.KETERANGAN=[
 {t:'Pesawat rontgen: sinar X menembus tubuh dan direkam detektor di bawah meja menjadi gambar.',p:[-32.6,1.5,-8.4],u:[2.4,2.6,1.4]},
 {t:'Tiang detektor dada: pasien berdiri menghadap detektor untuk foto rontgen dada.',p:[-37.7,1.5,-10.9],u:[.7,2.2,.9]},
 {t:'CT scan: tabung sinar X berputar mengelilingi pasien, lalu komputer menyusun gambar irisan tubuh.',p:[-33.2,1.3,-16.4],u:[1.2,2.4,2.4]},
 {t:'Mikroskop: membesarkan sediaan, misalnya apusan darah, supaya bentuk sel terlihat.',p:[-29.6,1.25,-24.6],u:[2.6,.7,1.3]},
 {t:'Alat kimia klinik otomatis: mengukur kadar zat dalam serum, misalnya glukosa dan kolesterol.',p:[-36.9,1,-23.3],u:[1.2,1.8,2.2]},
 {t:'Sentrifus: memutar tabung dengan cepat supaya sel darah terpisah dari plasma atau serum.',p:[-33.6,1.25,-24.6],u:[1,.7,1.3]},
 {t:'Lemari biosafety: aliran udara bersaring melindungi petugas saat menangani sampel infeksius.',p:[-36.3,1.5,-28.1],u:[1.7,2.4,1]},
 {t:'Kulkas darah: menyimpan sel darah merah pada suhu 2 sampai 6 derajat Celsius.',p:[-18.2,1.1,-17.1],u:[.9,2.1,2.8]},
 {t:'Kursi flebotomi: tempat pasien duduk dengan lengan tersangga saat darah diambil.',p:[-18.9,1,-9.6],u:[1.4,1.4,4.4]}];

/* dinding sepanjang z dengan pintu dan jendela. s = arah tebal dinding, buka = [jenis, z awal, z akhir] */
function sekat(B,dd,x,s,z0,z1,buka){const a=Math.min(x,x+s*.12),b=a+.12;let z=z0;for(const[j,p,q,y0=1]of buka){if(p>z)dd(a,b,z,p);const y=c+y0-.15;
  if(j==='pintu'){dd(a,b,p,q,2.5);for(const e of[p,q])B.kotak(a-.03,b+.03,c,2.55,e-.05,e+.05,W.kayu);B.kotak(a-.03,b+.03,2.47,2.55,p,q,W.kayu)}
  else{dd(a,b,p,q,2.5);dd(a,b,p,q,c,y);B.poli([[x+s*.06,y,p],[x+s*.06,y,q],[x+s*.06,2.5,q],[x+s*.06,2.5,p]],0xd9eeec,{k:'kaca',terang:.95});for(const[f,g]of[[y-.03,y+.03],[2.46,2.52]])B.kotak(a-.03,b+.03,f,g,p,q,W.kayu);const n=Math.max(1,Math.round((q-p)/2.2));for(let i=0;i<=n;i++){const e=p+(q-p)*i/n;B.kotak(a-.02,b+.02,y,2.5,e-.035,e+.035,W.kayu)}}
  B.halang(x-.15,x+.15,z,j==='pintu'?p:q);z=q}
 if(z<z1){dd(a,b,z,z1);B.halang(x-.15,x+.15,z,z1)}}
/* sekat pendek sepanjang x dengan satu bukaan */
function sekatX(B,dd,z,x0,x1,p,q){dd(x0,p,z,z+.12);dd(q,x1,z,z+.12);dd(p,q,z,z+.12,2.5);B.halang(x0,p,z-.05,z+.17);B.halang(q,x1,z-.05,z+.17)}

/* ---- radiologi ---- */
function rontgen(B,x,z){const A=new Alat(B,x,z);
 /* rel di plafon, teleskop, tabung, dan kolimator */
 for(const s of[-1.3,1.3])A.e(0,3.38,s,5.4,.07,.1,ABU,{r:.015});A.e(.1,3.3,0,.16,.08,2.7,PUTIH,{r:.02});A.b(.1,3.2,0,.5,.12,.5,PUTIH,{r:.03});
 [[.3,3.0],[.25,2.72],[.2,2.44]].forEach(([w,y])=>A.b(.1,y,0,w,.32,w,PUTIH,{r:.03}));A.b(.1,2.2,0,.24,.2,.26,ABU,{r:.05});A.s(.1,2.1,0,.13,.52,PUTIH,{rx:PI/2,seg:16});for(const s of[-1,1])A.s(.1,2.1,s*.29,.1,.08,ABU,{rx:PI/2,seg:16});A.b(.1,1.92,0,.24,.18,.24,GELAP,{r:.03});A.e(.1,1.825,0,.16,.015,.16,0xfff3c8,{r:.003,terang:1.2});
 A.p([[.24,2.12,-.2],[.38,2.12,-.2],[.38,2.12,.2],[.24,2.12,.2]],.014,HITAM,{n:9});A.e(.235,2.2,0,.02,.12,.2,HITAM,{r:.004});A.k(.247,2.2,0,.004,.08,.15,0x7fd0c4,{terang:.9});A.p([[-.1,2.1,.2],[-.4,2.4,.3],[-.5,3.0,.2],[-.3,3.3,.1]],.022,HITAM,{n:10});
 /* meja mengambang dan detektor */
 A.b(0,.3,0,1.1,.6,.55,PUTIH,{r:.06});A.b(0,.06,0,1.25,.1,.65,ABU,{r:.03});A.b(0,.66,0,1.5,.1,.62,ABU,{r:.03});A.b(0,.76,0,2.2,.055,.78,PUTIH,{r:.025});for(const s of[-1,1])A.e(0,.755,s*.4,2.16,.03,.03,N.logam,Object.assign({r:.008},KROM));A.b(-.85,.83,0,.36,.09,.5,0x7fa9c9,{r:.04});A.e(.1,.62,.33,.42,.05,.05,W.tealM,{r:.012});B.halang(x-1.15,x+1.15,z-.45,z+.45)}
function tiangDada(B,x,z){const A=new Alat(B,x,z,PI/2);A.b(0,1.15,.06,.16,2.2,.1,PUTIH,{r:.03});A.b(0,.04,.2,.5,.06,.46,ABU,{r:.02});A.b(0,1.38,.2,.52,.56,.12,PUTIH,{r:.03});A.e(0,1.38,.263,.46,.5,.008,HITAM,{r:.003});for(const a of[-1,1]){A.p([[a*.27,1.55,.16],[a*.36,1.6,.24],[a*.36,1.2,.24],[a*.27,1.2,.16]],.013,N.logam,Object.assign({n:9},KROM))}A.k(0,1.38,.269,.004,.46,.002,0xe9ecea);A.k(0,1.38,.269,.44,.004,.002,0xe9ecea);A.b(0,1.72,.2,.24,.08,.12,0x7fa9c9,{r:.03});B.halang(x-.1,x+.5,z-.35,z+.35)}
/* gantri CT: cincin berongga di dalam rumah alat, meja pasien ke +x */
function ctScan(B,x,z){const A=new Alat(B,x,z),y=1.12;
 A.l(0,y,0,[[.37,-.2],[.41,-.32],[.56,-.41],[.9,-.42],[1.0,-.34],[1.02,0],[1.0,.34],[.9,.42],[.56,.41],[.41,.32],[.37,.2],[.365,0],[.37,-.2]],PUTIH,{rz:-PI/2,seg:36});
 A.b(0,.3,0,.8,.6,1.9,PUTIH,{r:.08});for(const s of[-1,1])A.b(0,.62,s*.86,.78,.9,.3,PUTIH,{r:.09});A.l(.02,y,0,[[.575,.405],[.6,.412],[.625,.405]],0x4fc6c0,{rz:-PI/2,seg:36,terang:1});A.k(0,.045,0,.9,.09,2.1,GELAP);
 for(const s of[-1,1]){A.b(.425,y+.3,s*.78,.03,.24,.14,GELAP,{r:.01});for(let i=0;i<3;i++)A.k(.442,y+.37-i*.07,s*.78,.006,.03,.06,[0x3f8f4a,0xd9b23c,0xc23b3b][i])}A.b(.42,y+.74,0,.05,.13,.42,HITAM,{r:.02});A.k(.447,y+.74,0,.004,.08,.34,0x6fe0d2,{terang:1});
 A.b(1.85,.32,0,1.5,.62,.44,PUTIH,{r:.07});A.b(1.85,.05,0,1.6,.08,.54,ABU,{r:.03});A.b(1.55,.7,0,2.0,.09,.46,ABU,{r:.03});A.b(1.35,.8,0,2.5,.05,.46,PUTIH,{r:.022});A.b(1.35,.845,0,2.36,.05,.42,0x4c6f8a,{r:.022});A.b(.32,.9,0,.26,.08,.3,0x7fa9c9,{r:.035});
 B.halang(x-.5,x+.5,z-1.1,z+1.1);B.halang(x+.4,x+2.75,z-.35,z+.35);
 /* pompa kontras di samping meja */const P=new Alat(B,x+1.5,z+1.35);P.bintang(0,0,.25);P.s(0,.6,0,.02,1.1,N.logam,Object.assign({seg:8},KROM));P.b(0,1.22,0,.34,.2,.18,PUTIH,{r:.04});for(const s of[-.07,.07])P.s(.24,1.24,s,.028,.18,0xdcebee,{rz:PI/2,seg:10});B.halang(x+1.2,x+1.8,z+1.05,z+1.65)}
/* meja kendali: dua layar dan panel tombol; petugas menghadap jendela ke -x */
function konsol(B,x,z,gbr){B.kotak(x-.35,x+.35,c+.72,c+.77,z-.95,z+.95,W.kayuM,{gain:1.3});for(const q of[-.9,.86])B.kotak(x-.32,x+.32,c,c+.72,z+q,z+q+.04,KRIM);
 [[-.42,gbr],[.24,KONSOL]].forEach(([q,r])=>{const A=new Alat(B,x-.12,z+q,PI/2,c+.77);A.b(0,.01,-.03,.24,.016,.18,GELAP,{r:.007});A.e(0,.12,-.06,.05,.22,.03,GELAP,{r:.01});A.b(0,.33,-.02,.56,.38,.032,HITAM,{r:.012});lokal(A,B,r,'b',0,.33,-.002,r===IRIS?.35:.53,r===IRIS?.35:.32)});
 const A=new Alat(B,x+.14,z,PI/2,c+.77);A.b(.25,.02,0,.42,.03,.15,GELAP,{r:.01});for(let i=0;i<4;i++)A.k(.25,.037,-.045+i*.03,.38,.004,.02,0x6d777a);A.b(-.4,.03,0,.3,.05,.2,PUTIH,{r:.015});for(let i=0;i<6;i++)A.s(-.5+i%3*.1,.06,-.04+(i>2?.08:0),.02,.015,[0x3f8f4a,0xd9b23c,0xd23b2f][i%3],{seg:10});kursiKerja(B,x+.8,z,'t');B.halang(x-.4,x+1.05,z-.95,z+.95)}
/* rak celemek timbal */
function celemek(B,x,z){const A=new Alat(B,x,z);for(const s of[-.5,.5])A.p([[-.22,.02,s],[0,.05,s],[0,1.55,s]],.016,N.logam,Object.assign({n:6},KROM));A.p([[0,1.55,-.5],[0,1.55,.5]],.016,N.logam,Object.assign({n:2},KROM));[0x2f62a8,W.teal,0x8a4a7a].forEach((w,i)=>{A.b(0,1.14,-.32+i*.32,.09,.78,.27,w,{r:.04});A.b(0,1.5,-.32+i*.32,.07,.06,.24,w,{r:.028})});B.halang(x-.25,x+.25,z-.55,z+.55)}

/* ---- laboratorium ---- */
function meja(B,x0,x1,z0,z1){B.kotak(x0,x1,c,c+.86,z0+.03,z1-.03,KRIM);B.kotak(x0-.03,x1+.03,c+.86,c+.9,z0,z1,0x3f4a4e);const n=Math.max(1,Math.round((x1-x0)/.62)),A=new Alat(B,(x0+x1)/2,(z0+z1)/2);for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n-(x0+x1)/2;for(const s of[-1,1]){A.e(x,.43,s*((z1-z0)/2-.025),(x1-x0)/n-.02,.78,.012,0xfaf6ec,{r:.004});A.e(x,.74,s*((z1-z0)/2-.01),.16,.012,.02,N.logam,Object.assign({r:.004},KROM))}}B.halang(x0,x1,z0,z1)}
const Y=.9;
function mikroskop(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar],c+Y);A.b(0,.03,0,.2,.06,.28,PUTIH,{r:.025});A.p([[0,.05,-.1],[0,.2,-.14],[0,.33,-.1],[0,.37,-.02]],.028,PUTIH,{n:9,seg:7});A.e(0,.17,.02,.17,.015,.15,HITAM,{r:.005});A.e(0,.181,.03,.07,.003,.025,0xdcebee,{r:.001});A.s(0,.1,.02,.03,.05,HITAM,{seg:10});A.b(0,.36,.0,.1,.07,.16,PUTIH,{r:.03});A.l(0,.29,.02,[[0,0],[.035,.005],[.042,.03],[.03,.04]],HITAM,{seg:12});for(let i=0;i<3;i++){const a=i*2.1+1.57;A.s(Math.cos(a)*.02,.262,.02+Math.sin(a)*.02,.01,.055,N.logam,Object.assign({seg:8,r2:.013},KROM))}
 for(const s of[-1,1]){A.s(s*.032,.43,.1,.017,.12,HITAM,{rx:.85,seg:10});A.s(s*.11,.14,-.1,.026,.03,HITAM,{rz:PI/2,seg:12})}}
function rakTabung(B,x,z,n=6){const A=new Alat(B,x,z,0,c+Y);A.e(0,.02,0,n*.034+.02,.02,.11,W.tealM,{r:.006});A.e(0,.065,0,n*.034+.02,.008,.11,W.tealM,{r:.003});for(let i=0;i<n;i++)for(const s of[-.025,.025]){const X=(i-(n-1)/2)*.034;A.s(X,.06,s,.009,.08,(i+(s>0?1:0))%3?0x8c1f28:0xe6cf8a,{seg:6});A.s(X,.112,s,.011,.026,[0xc23b3b,0x6d4fa0,0xd9b23c,0x3f8f4a][(i+(s>0?2:0))%4],{seg:8})}}
function sentrifus(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar],c+Y);A.b(0,.14,0,.46,.28,.5,PUTIH,{r:.06});A.l(0,.27,-.03,[[.2,0],[.2,.03],[.17,.055],[.08,.07],[0,.072]],0x9fb0b6,{seg:20});A.e(0,.12,.253,.36,.13,.012,GELAP,{r:.004});A.k(-.07,.13,.261,.14,.05,.004,0x7fd0c4,{terang:.9});for(let i=0;i<3;i++)A.s(.05+i*.05,.13,.262,.014,.01,[0x3f8f4a,0xd9b23c,0xd23b2f][i],{rx:PI/2,seg:8})}
/* alat kimia klinik besar, menghadap +x */
function kimia(B,x,z){const A=new Alat(B,x,z,PI/2);A.b(0,.45,0,2.0,.9,.9,PUTIH,{r:.05});for(const s of[-.5,.5])A.e(s,.42,.455,.94,.7,.012,0xe3e8e6,{r:.005});A.k(0,.05,.02,1.9,.08,.88,GELAP);A.b(0,1.0,-.12,2.0,.18,.64,ABU,{r:.05});A.b(-.62,1.22,-.2,.7,.36,.46,PUTIH,{r:.06});A.e(0,.86,.44,1.9,.05,.05,W.tealM,{r:.012});
 A.l(.2,.93,.18,[[0,0],[.2,0],[.21,.05],[.19,.06],[0,.05]],GELAP,{seg:20});for(let i=0;i<9;i++){const a=i*.698;A.s(.2+Math.cos(a)*.155,1.0,.18+Math.sin(a)*.155,.013,.07,[0xc23b3b,0xe6cf8a,0x6d4fa0][i%3],{seg:6})}A.p([[.2,1.1,-.1],[.2,1.3,-.08],[.2,1.3,.14],[.2,1.1,.16]],.012,N.logam,Object.assign({n:10},KROM));
 A.p([[.75,1.1,-.1],[.75,1.38,-.12],[.75,1.42,-.05]],.022,GELAP,{n:6});A.b(.75,1.5,0,.5,.36,.04,HITAM,{r:.015});lokal(A,B,ANALISIS,'b',.75,1.5,.023,.46,.31);B.halang(x-.5,x+.5,z-1.05,z+1.05)}
/* lemari biosafety, menghadap +z */
function biosafety(B,x,z){const A=new Alat(B,x,z);for(const s of[-.68,.68])A.e(s,.35,0,.06,.7,.6,ABU,{r:.015});A.b(0,.76,0,1.5,.12,.74,PUTIH,{r:.03});A.k(0,1.3,-.33,1.4,.95,.04,0xdfe5e5);for(const s of[-1,1])A.b(s*.72,1.32,0,.06,1.0,.7,PUTIH,{r:.02});A.b(0,2.02,0,1.5,.5,.74,PUTIH,{r:.04});A.k(0,1.765,.05,1.3,.015,.5,0xf4fbff,{terang:1.25});A.e(0,2.02,.375,.5,.14,.01,HITAM,{r:.003});A.k(-.1,2.02,.382,.2,.06,.004,0x7fd0c4,{terang:.9});
 const m=.33;B.poli([[x-.69,c+1.12,z+m],[x+.69,c+1.12,z+m],[x+.69,c+1.8,z+m-.06],[x-.69,c+1.8,z+m-.06]],0xcfe8ea,{k:'kaca',terang:.95});A.e(0,1.11,m,1.4,.03,.03,N.logam,Object.assign({r:.008},KROM));for(let i=0;i<4;i++){A.l(-.4+i*.13,.82,-.1,[[0,0],[.05,0],[.05,.012],[0,.014]],[0xc98a8a,0xe6cf8a,0xb8d8a8,0xd8c0dc][i],{seg:14})}A.s(.4,.9,-.1,.035,.15,0xe9ecea,{seg:10});B.halang(x-.78,x+.78,z-.4,z+.42)}
/* kulkas pintu kaca berisi kantong darah, menghadap -x */
function kulkasDarah(B,x,z,isi=1){const A=new Alat(B,x,z,-PI/2);A.k(0,1.0,-.33,1.1,1.86,.05,PUTIH);for(const s of[-1,1])A.b(s*.56,1.0,0,.06,1.96,.72,PUTIH,{r:.02});A.b(0,.12,0,1.16,.2,.72,PUTIH,{r:.03});A.b(0,1.95,0,1.16,.24,.72,PUTIH,{r:.04});A.k(-.2,1.97,.366,.26,.08,.006,HITAM);A.k(-.2,1.97,.37,.18,.045,.004,0x6fe08a,{terang:1});A.k(0,1.815,.1,1.0,.02,.3,0xf4fbff,{terang:1.2});
 for(let j=0;j<4;j++){const y=.3+j*.39;A.e(0,y,0,1.05,.018,.58,N.logam,Object.assign({r:.004},KROM));if(isi)for(let i=0;i<6;i++){A.b(-.42+i*.168,y+.13,.14,.14,.21,.07,i%4===3?0xe3c878:0x9c1c26,{r:.022});A.k(-.42+i*.168,y+.12,.177,.09,.1,.004,0xffffff)}else for(let i=0;i<4;i++)A.b(-.36+i*.24,y+.12,.1,.19,.2,.3,[0xdfe8ea,W.tealM,0xe2c58a,0x7fa9c9][(i+j)%4],{r:.015})}
 const p=(a,b)=>new THREE.Vector3(a,b,.36).applyMatrix4(A.M).toArray();B.poli([p(-.52,.24),p(.52,.24),p(.52,1.82),p(-.52,1.82)],0xcfe8ea,{k:'kaca',terang:.95});A.e(0,1.03,.365,.05,1.6,.03,ABU,{r:.01});for(const s of[-1,1])A.p([[s*.06,.85,.37],[s*.06,.87,.42],[s*.06,1.2,.42],[s*.06,1.22,.37]],.01,N.logam,Object.assign({n:7},KROM));B.halang(x-.4,x+.4,z-.6,z+.6)}
/* kursi flebotomi dengan sandaran lengan lebar, menghadap -x */
function flebotomi(B,x,z,jok){const A=new Alat(B,x,z,-PI/2);A.b(0,.06,0,.62,.08,.66,ABU,{r:.03});A.b(0,.25,0,.34,.34,.36,PUTIH,{r:.05});A.b(0,.5,.02,.56,.14,.56,jok,{r:.06});A.b(0,.86,-.27,.54,.68,.13,jok,{r:.06,rx:-.2});A.b(0,1.26,-.36,.34,.16,.1,jok,{r:.045,rx:-.2});A.b(0,.3,.33,.46,.36,.09,jok,{r:.04,rx:.25});for(const s of[-1,1]){A.p([[s*.3,.3,-.08],[s*.38,.45,-.08],[s*.4,.7,-.02]],.02,N.logam,Object.assign({n:6},KROM));A.b(s*.42,.74,.06,.17,.07,.56,jok,{r:.032})}B.halang(x-.5,x+.42,z-.5,z+.5)}

/* ---- susunan ruang ---- */
function lab(B){
 B.kotak(-38.2,-17.6,0,c,-28.85,-5,N.lantai,{k:'lantai'});B.kotak(X0,X1,ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 const dd=(a,b,d,e,y0=c,y1=ATAP)=>B.kotak(a,b,y0,y1,d,e,N.dinding,{gain:1.85}),jalur=(a,b,d,e,w)=>B.kotak(a,b,c,c+.012,d,e,w,{k:'lantai'});
 dd(-38.2,X0,Z0,Z1);dd(X1,-17.7,Z0,Z1);dd(-38.2,-17.7,-28.8,Z0);dd(-38.2,-24.2,Z1,-5.02);dd(-21.8,-17.7,Z1,-5.02);dd(-24.2,-21.8,Z1,-5.02,2.6);tanda(B,pelat(6),'s',-23,3.08,Z1-.03,1.8,.63);
 /* lampu */
 for(let z=-26.5;z<-5;z+=4)B.kotak(-23.3,-22.7,ATAP-.04,ATAP,z-.7,z+.7,0xffffff,{terang:1.3});
 for(const z of[-26.6,-22.6,-18.4,-14.6,-10.6,-7])for(const x of z<-20.5?[-36,-32.5,-29,-26]:[-36.2,-30,-26])B.kotak(x-.6,x+.6,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});for(const z of[-26.6,-22.4,-18.6,-15,-11.6,-7.4])B.kotak(-20.1,-18.9,ATAP-.04,ATAP,z-.3,z+.3,0xffffff,{terang:1.3});
 /* dinding koridor */
 sekat(B,dd,KB,-1,Z0,Z1,[['kaca',-27.8,-23.4],['pintu',-22.6,-21],['pintu',-20,-18.4],['pintu',-12,-10.4]]);
 sekat(B,dd,KT,1,Z0,Z1,[['kaca',-27.6,-23.6],['pintu',-22.4,-20.8],['kaca',-19.4,-16.2],['pintu',-15.4,-13.8],['kaca',-12.4,-8.4],['pintu',-7.5,-5.9]]);
 for(const z of[-20.52,-12.52]){dd(X0,-24.72,z,z+.12);B.halang(X0,KB,z-.05,z+.17)}for(const z of[-20.12,-13.32]){dd(-21.28,X1,z,z+.12);B.halang(KT,X1,z-.05,z+.17)}
 for(const[i,z,ar]of[[2,-21.8,'b'],[1,-19.2,'b'],[0,-11.2,'b'],[5,-21.6,'t'],[4,-14.6,'t'],[3,-6.7,'t']])tanda(B,pelat(i),ar,ar==='b'?KB+.03:KT-.03,2.98,z,1.55,.54);
 for(const[z,w]of[[-21.8,0xb7a3d6],[-19.2,0x8db4d9],[-11.2,0x8db4d9]])jalur(-26.4,KB-.12,z-.8,z+.8,w);for(const[z,w]of[[-21.6,0x8db4d9],[-14.6,0xd98a86],[-6.7,0x8fcac4]])jalur(KT+.12,-20,z-.8,z+.8,w);
 /* ujung koridor */B.kotak(KB,KT,c,3.2,Z0,Z0+.06,W.kayuM,{gain:1.4});for(let x=KB+.15;x<KT;x+=.42)B.kotak(x-.05,x+.05,c,3.2,Z0+.06,Z0+.12,W.kayu);tanda(B,pelat(8),'u',-23,2.1,Z0+.15,2.3,.8);pot(B,-24,-28,1);pot(B,-22,-28,1);
 for(const[z,x]of[[-16,-24.3],[-8,-24.3],[-14,-24.3]]){B.kotak(x-.2,x+.2,c+.4,c+.47,z-.9,z+.9,W.kayuM,{gain:1.4});for(const q of[-.7,.7])B.kotak(x-.17,x+.17,c,c+.4,z+q-.04,z+q+.04,W.gelap);B.halang(x-.25,x+.25,z-.9,z+.9)}

 /* rontgen dan CT: ruang kendali berjendela timbal di dekat koridor */
 for(const[z0,z1,gbr]of[[-9.6,Z1,FILM],[-17.6,-12.52,IRIS]]){sekat(B,dd,-27.6,-1,z0+.12,z1,[['kaca',z0+.6,z1-.6,1.15]]);sekatX(B,dd,z0,-27.72,-24.72,-26.3,-25);konsol(B,-26.95,(z0+z1)/2-.1,gbr);
  const A=new Alat(B,KB+.06,z0-1.6,PI/2);A.b(0,3.38,.02,.5,.14,.1,0xd23b2f,{r:.03,terang:1});tanda(B,pelat(7),'b',KB+.03,1.75,gbr===FILM?-9.9:-17.9,.8,.28)}
 rontgen(B,-32.6,-8.4);tiangDada(B,X0+.02,-10.9);celemek(B,-28.1,-11.6);
 B.kotak(-31.6,-29.2,1.35,2.35,Z1-.08,Z1,PUTIH);for(const x of[-31,-29.8])tanda(B,FILM,'s',x,1.85,Z1-.09,.74,.88);
 B.kotak(X0,X0+.04,c+.0,c+1.05,-12.4,Z1,0x8db4d9,{gain:1.2});B.kotak(X0,X0+.05,c+1.03,c+1.08,-12.4,Z1,W.kayu);
 ctScan(B,-33.2,-16.4);B.kotak(X0,X0+.04,c,c+1.05,-20.4,-12.52,0x8fcac4,{gain:1.2});B.kotak(X0,X0+.05,c+1.03,c+1.08,-20.4,-12.52,W.kayu);
 wastafel(B,-30,-20.4,1);{const x0=-36.8,x1=-34;B.kotak(x0,x1,c,c+.85,-20.4,-19.95,KRIM);B.kotak(x0-.02,x1+.02,c+.85,c+.89,-20.4,-19.93,W.kayuM,{gain:1.3});for(let i=0;i<7;i++)isiRak(B,x0+.3+i*.37,c+.89,-20.2,i*7+1);B.halang(x0,x1,-20.4,-19.9)}

 /* laboratorium klinik */
 B.kotak(X0,X0+.04,c,c+1.05,Z0,-20.52,0xb7a3d6,{gain:1.2});B.kotak(X0,X0+.05,c+1.03,c+1.08,Z0,-20.52,W.kayu);
 meja(B,-34.4,-28,-25.2,-24);for(const[x,ar,q]of[[-30.4,'u',.25],[-28.8,'u',.25],[-30.4,'s',-.25],[-28.8,'s',-.25]]){mikroskop(B,x,-24.6+q,ar);kursiBundar(B,x,-24.6+q*4,W.teal)}
 sentrifus(B,-33.7,-24.35,'u');sentrifus(B,-33.7,-24.88,'s');for(const x of[-32.8,-32.3,-31.6])rakTabung(B,x,-24.4);for(const x of[-32.6,-31.9])rakTabung(B,x,-24.85);
 for(const x of[-34.3,-28.1])B.kotak(x-.03,x+.03,c+.9,c+1.6,-24.63,-24.57,N.logam);B.kotak(-34.4,-28,c+1.6,c+1.63,-24.75,-24.45,W.kayuM,{gain:1.3});for(let i=0;i<14;i++)isiRak(B,-34.1+i*.45,c+1.63,-24.6,i*5+2);
 kimia(B,-37.55,-23.3);biosafety(B,-36.3,-28.25);meja(B,-35,-26,Z0,-28);for(const x of[-34.4,-33.9])rakTabung(B,x,-28.3);sentrifus(B,-33,-28.35,'u');mikroskop(B,-27,-28.35,'u');
 {const A=new Alat(B,-31.6,-28.38,0,c+Y);A.b(0,.24,0,.62,.46,.52,PUTIH,{r:.05});A.e(-.12,.26,.263,.32,.3,.012,0x9fc4cc,{r:.004});A.k(.2,.34,.263,.14,.08,.01,HITAM);A.k(.2,.34,.27,.1,.04,.004,0xe0633a,{terang:1})}
 {const A=new Alat(B,-29.7,-28.4,0,c+Y);A.b(0,.2,0,.5,.4,.46,0xe3e8ea,{r:.05});A.b(.0,.44,-.08,.42,.1,.28,W.tealM,{r:.03});lokal(A,B,ANALISIS,'u',0,.25,.237,.3,.19)}
 {const A=new Alat(B,-28.4,-28.5,0,c+Y);A.b(0,.012,0,.3,.02,.18,GELAP,{r:.008});A.b(0,.3,0,.42,.42,.035,HITAM,{r:.012});A.e(0,.08,-.04,.05,.14,.03,GELAP,{r:.01});lokal(A,B,SEL,'u',0,.3,.02,.37,.37)}
 for(const y of[1.75,2.2]){B.kotak(-35,-26,c+y,c+y+.03,Z0,Z0+.28,W.kayuM,{gain:1.3});for(let i=0;i<16;i++)isiRak(B,-34.7+i*.55,c+y+.03,Z0+.14,i*7+(y>2?3:0))}
 wastafel(B,-27,-20.4-.12,-1);{B.kotak(-36.4,-28.6,c,c+.85,-20.97,-20.52,KRIM);B.kotak(-36.42,-28.58,c+.85,c+.89,-21,-20.52,W.kayuM,{gain:1.3});for(let i=0;i<12;i++)isiRak(B,-36+i*.62,c+.89,-20.75,i*5);B.halang(-36.4,-28.6,-21,-20.5)}

 /* pengambilan sampel */
 for(const[z,w]of[[-11.3,0x2f8f8a],[-9.6,0x5d8fc4],[-7.9,0x2f8f8a]]){flebotomi(B,-18.6,z,w)}troli(B,-18.6,-12.5,0x8fcac4);troli(B,-20.5,-12.6,0x8fcac4);kursiBundar(B,-19.8,-10.45);kursiBundar(B,-19.8,-8.75);
 {const A=new Alat(B,-18.1,-5.45);A.b(0,.4,0,.6,.8,.5,PUTIH,{r:.03});A.b(0,.82,0,.64,.03,.54,W.tealM,{r:.012})}B.halang(-18.5,-17.7,-5.8,Z1);for(let i=0;i<3;i++)isiRak(B,-18.3+i*.18,c+.835,-5.45,i*3);
 B.kotak(X1-.04,X1,c,c+1.05,-13.2,Z1,0x8fcac4,{gain:1.2});B.kotak(X1-.05,X1,c+1.03,c+1.08,-13.2,Z1,W.kayu);
 /* bank darah */
 kulkasDarah(B,X1-.38,-17.75);kulkasDarah(B,X1-.38,-16.5);kulkasDarah(B,X1-.38,-15.25,0);meja(B,-20.9,-18.9,-20,-19.4);rakTabung(B,-20.5,-19.7);rakTabung(B,-20.1,-19.7);sentrifus(B,-19.4,-19.68,'u');kursiBundar(B,-20.2,-18.9);
 /* ruang baca radiologi */
 for(const z of[-26.9,-24.3]){B.kotak(-18.5,X1,c+.72,c+.77,z-1.1,z+1.1,W.kayuM,{gain:1.3});for(const q of[-1.05,1.01])B.kotak(-18.45,X1,c,c+.72,z+q,z+q+.04,KRIM);[[-.62,FILM,.42,.5],[0,IRIS,.5,.5],[.62,z<-26?FILM:IRIS,z<-26?.42:.5,.5]].forEach(([q,r,w,h])=>{const A=new Alat(B,-17.98,z+q,-PI/2,c+.77);A.b(0,.01,0,.24,.016,.18,GELAP,{r:.007});A.e(0,.1,-.03,.05,.2,.03,GELAP,{r:.01});A.b(0,.4,0,.56,.58,.035,HITAM,{r:.012});lokal(A,B,r,'t',0,.4,.02,w,h)});const A=new Alat(B,-18.3,z,-PI/2,c+.77);A.b(0,.014,0,.44,.02,.14,GELAP,{r:.008});kursiKerja(B,-19.1,z,'b');B.halang(-19.4,X1,z-1.1,z+1.1)}
 pot(B,-18.3,-20.75,.8);
 B.kotak(-21,-18.6,1.35,2.35,Z0,Z0+.08,PUTIH);for(const x of[-20.4,-19.2])tanda(B,FILM,'u',x,1.85,Z0+.09,.74,.88)}
Object.assign(VH.ALAT,{mejaLab:meja,mikroskop,rakTabung,kulkasDarah,biosafety,sekat});
VH.zonaRuang('lab',lab,BAHAN,{rontgen:[-39,KB,-12.5,-5],ct:[-39,KB,-20.5,-12.5],klinik:[-39,KB,-29,-20.5],sampel:[KT,-17,-13.3,-5],darah:[KT,-17,-20.1,-13.3],baca:[KT,-17,-29,-20.1]});

/* pintu geser otomatis ke ruang belakang (dinding z -5): dua daun, digerakkan a01-app.js menurut jarak pengunjung */
VH.PINTU=[{x:-23,z:-5,lebar:1.2,ke:'lab'}];
VH.buatPintu=p=>[-1,1].map(s=>{const z=new VH.Zona('daun-pintu',BAHAN),a=s<0?p.x-p.lebar-.02:p.x+.01,b=a+p.lebar+.01;z.kotak(a,b,c+.02,2.62,-4.88,-4.83,0xa9cfcb,{terang:.62,k:'padat'});z.kotak(a+.12,b-.12,1.2,2.3,-4.9,-4.81,0xdff0ef,{terang:.85,k:'padat'});z.kotak(a+.06,b-.06,c+.06,c+.4,-4.895,-4.815,0xb9c0c2,{terang:.6,k:'padat'});const g=z.bangun();g.userData.s=s;return g});
})();
