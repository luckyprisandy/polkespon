/* AVATAR Virtual Hospital · A08 — Basement timur bagian kedua: CSSD (dekontaminasi, pengemasan, gudang steril) dan laundry (linen kotor, ruang cuci, linen bersih).
   Lanjutan koridor sayap timur melewati x 38,3 sampai 58,4. Alurnya searah dari kotor di barat ke bersih di timur; mesin cuci dan autoklaf menembus dinding pemisah. */
(function(){
const VH=window.VH;VH.mulaiLantai(0);
const {W,BAHAN,L0:c,papan,pot,N,Alat,kursiKerja,wastafel}=VH.ALAT,{lokal,halang,sekatX,lemari,lis,PUTIH,GELAP,KRIM,KROM,ARAH}=VH.ALAT2,{mejaBaja,bakBaja,troliMakan,baja,pipa,dinding,lampu,pipaPlafon}=VH.ALAT0,{lemariApd,sampah}=VH.ALAT3,PI=Math.PI;
const X1=38.3,X2=58.4,Z0=-11.85,Z1=9.9,ATAP=3.6,KU=-.42,KS=2.42,BAJA=N.logam,UBIN=0xeaf1ee,HIJAU=0x4f8f7a;
const tanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda15'),pelat=i=>[i%3*341,Math.floor(i/3)*120,340,119],POSTER=i=>[i%2*348,484+Math.floor(i/2)*210,344,206],LAYAR_UAP=[700,484,320,200],BAHAYA=[700,690,320,100],SUHU_STERIL=[700,796,320,100],LABEL=i=>[650+i%3*124,904+Math.floor(i/3)*60,120,56];

/* kulit sambungan sayap: s = 1 timur, -1 barat. Dinding koridor memakai bukaan [jenis, x awal, x akhir] yang urut menurut x */
function kulit2(B,s,utara,selatan,warna){const dd=dinding(B),nyala=lampu(B),M=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)],h=(a,b,d,e)=>B.halang(...M(a,b),d,e);
 B.kotak(...M(X1,X2+.2),.02,c,-11.95,9.95,N.lantai,{k:'lantai'});B.kotak(...M(X1,X2),ATAP,ATAP+.1,Z0,Z1,0xfcfaf4,{k:'plafon',gain:3});
 dd(...M(X1+.002,X2-.002),-12,Z0);h(X1,X2+1,-12.5,-11.8);dd(...M(X1+.002,X2-.002),Z1,10.05);h(X1,X2+1,9.85,10.5);/* ujungnya berhenti di dalam dinding tegak lurusnya, supaya cahaya di sudut tidak bocor */dd(...M(X2,X2+.2),Z0-.05,Z1+.05);h(X2,X2+1,-12,10.05);
 sekatX(B,dd,KU,-1,...M(X1,X2),utara,0x9fc4bd);sekatX(B,dd,KS,1,...M(X1,X2),selatan,0x9fc4bd);for(let x=40.4;x<58;x+=4)nyala(s*x,1);pipaPlafon(B,...M(X1,X2),KS-.5);B.kotak(...M(X1,X2-1.2),c,c+.012,.82,1.06,warna);pot(B,s*(X2-.6),1,.8);
 return{dd,nyala}}
/* dinding pemisah ruang sepanjang z pada x..x+0,12 */
function pisah(B,dd,x,z0,z1){dd(x,x+.12,z0,z1);B.halang(x-.1,x+.22,z0,z1)}
/* lapisan ubin putih setinggi 2,1 m di dinding luar dan dinding pemisah */
const ubinX=(B,x0,x1,z,s)=>B.kotak(x0,x1,c,2.25,Math.min(z,z+s*.02),Math.max(z,z+s*.02),UBIN,{gain:1.5}),ubinZ=(B,x,s,z0,z1)=>B.kotak(Math.min(x,x+s*.02),Math.max(x,x+s*.02),c,2.25,z0,z1,UBIN,{gain:1.5});

/* ---- alat CSSD ---- */
/* mesin cuci alat dua pintu yang menembus dinding di x; sisi kotor di barat, sisi bersih di timur */
function cuciDuaPintu(B,x,z){const A=new Alat(B,x,z,PI/2);A.b(0,1.02,0,1.0,2.02,.86,BAJA,Object.assign({r:.02},KROM));for(const s of[-1,1]){A.e(0,1.05,s*.44,.74,.86,.03,GELAP,{r:.012});A.e(0,1.05,s*.457,.6,.7,.008,0x4a7f94,{r:.006,terang:.7});for(let i=0;i<3;i++){A.k(0,.86+i*.2,s*.463,.54,.012,.004,BAJA);for(let j=0;j<4;j++)A.k(-.2+j*.13,.9+i*.2,s*.463,.05,.06,.004,0xdfe8ea,{terang:.8})}A.k(0,1.75,s*.434,.34,.13,.008,0x7fd0c4,{terang:1});A.e(.42,1.05,s*.46,.025,.4,.03,BAJA,baja(.008))}halang(A,B,-.52,.52,-.46,.46)}
/* autoklaf uap besar dua pintu yang menembus dinding di x */
function autoklafUap(B,x,z){const A=new Alat(B,x,z,PI/2);A.b(0,1.05,0,1.5,2.08,1.2,BAJA,Object.assign({r:.02},KROM));for(const s of[-1,1]){A.b(-.18,1.02,s*.62,.96,1.16,.09,0xc9d2d4,{r:.035});A.e(-.18,1.02,s*.672,.8,1.0,.014,0xb4bfc2,{r:.02});A.l(-.18,1.02,s*.68,s>0?[[.13,0],[.16,.02],[.13,.04],[.1,.02]]:[[.1,-.02],[.13,-.04],[.16,-.02],[.13,0]],GELAP,{rx:PI/2,seg:16});A.k(-.18,1.02,s*.7,.26,.025,.02,GELAP);A.k(-.18,1.02,s*.7,.025,.26,.02,GELAP);
  lokal(A,B,LAYAR_UAP,s>0?'b':'t',.52,1.42,s*.606,.36,.225,'tanda15');for(let i=0;i<3;i++)A.s(.42+i*.1,1.16,s*.604,.026,.016,[0x3f8f4a,0xd9b23c,0xc23b3b][i],{rx:PI/2,seg:10,terang:1});A.s(.52,1.78,s*.605,.075,.02,0xffffff,{rx:PI/2,seg:16})}A.s(-.4,2.67,.32,.06,1.25,0xc96a3a,{seg:10});A.s(.1,2.67,.32,.05,1.25,0x3f7fc0,{seg:10});halang(A,B,-.77,.77,-.72,.72)}
/* paket alat terbungkus dan kantong pouch pada satu ambang rak */
const BUNGKUS=[0x6fa3cf,0x79b59c,0x8fb8dc];
function paket(A,x,y,z,k){const w=BUNGKUS[k%3];if(k%4===3){for(let i=0;i<4;i++)A.k(x-.13+i*.085,y+.09,z,.012,.18,.28,i%2?0xf6f8f6:0xb9dcea,{rz:.12});return}A.b(x,y+.075,z,.34,.15,.36,w,{r:.03});A.k(x,y+.152,z,.03,.004,.34,0xf0e6c0);A.k(x+.08,y+.153,z+.1,.09,.004,.06,0xffffff)}
/* rak kawat baja untuk barang steril: rak terbawah 0,22 m dari lantai */
function rakSteril(B,x,z,ar,L,b=0){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-L/2+.03,L/2-.03])for(const s of[.06,.5])A.s(a,1.0,s,.016,1.98,BAJA,Object.assign({seg:6},KROM));for(let j=0;j<4;j++){const y=.24+j*.52;A.e(0,y,.28,L,.025,.48,BAJA,baja(.006));for(let i=0;i<Math.floor(L/.42);i++)if((i*5+j*3+b)%7)paket(A,-L/2+.27+i*.42,y+.013,.28,i+j*2+b)}halang(A,B,-L/2,L/2,0,.55)}
/* baki alat bedah terbuka di atas meja */
function bakiAlat(A,x,y,z){A.e(x,y+.012,z,.46,.022,.32,BAJA,baja(.008));A.k(x,y+.026,z,.42,.004,.28,0x7fb39f);for(let i=0;i<6;i++){const a=x-.16+i*.064;A.k(a,y+.034,z+.02,.01,.008,.2,0xdfe6e8);A.k(a+.014,y+.034,z+.02,.008,.008,.2,0xaab6ba);if(i%2)A.s(a+.007,y+.034,z-.09,.02,.008,0xdfe6e8,{seg:8})}}

function cssd(B,dd,nyala){for(const x of[45.2,52.2])pisah(B,dd,x,Z0,KU-.12);
 tanda(B,pelat(2),'u',40.4,2.98,KU+.03,1.55,.54);tanda(B,pelat(3),'u',47,2.98,KU+.03,1.55,.54);tanda(B,pelat(4),'u',54,2.98,KU+.03,1.55,.54);
 /* dekontaminasi: alat kotor direndam, disikat, lalu masuk mesin cuci dua pintu */
 ubinX(B,X1,45.2,Z0,1);ubinZ(B,45.2,-1,Z0,KU-.12);ubinZ(B,X1,1,Z0,KU-.12);bakBaja(B,40,Z0+.04,'u',2.4);bakBaja(B,42.9,Z0+.04,'u',2.4);
 {const A=mejaBaja(B,41.6,-6.9,3,.9);bakiAlat(A,-1.05,.885,.05);bakiAlat(A,-.45,.885,.05);/* pembersih ultrasonik */A.b(.45,1.0,0,.62,.24,.42,BAJA,Object.assign({r:.03},KROM));A.k(.45,1.123,0,.5,.004,.3,0x7fc4dc);A.k(.45,1.0,.213,.2,.07,.006,0x7fd0c4,{terang:1});for(let i=0;i<3;i++){A.s(1.05+i*.13,.98,-.05,.045,.19,[0xf0c83a,0x5fa9c0,0xe9ecea][i],{seg:12});A.s(1.05+i*.13,1.1,-.05,.018,.05,GELAP,{seg:8})}for(let i=0;i<3;i++)A.b(-.9+i*.75,.34,0,.5,.16,.42,[0xc9584a,0x7d888c,0xc9584a][i],{r:.03})}
 cuciDuaPintu(B,45.26,-9.6);cuciDuaPintu(B,45.26,-7.9);cuciDuaPintu(B,45.26,-6.2);troliMakan(B,39.1,-4.3,PI/2,0xb5524a);lemariApd(B,X1+.04,-8.6,'b');wastafel(B,42.5,KU-.12,-1);sampah(B,44.7,-1.1,0xf0c828);sampah(B,44.2,-1.1,0x2a2e30);
 for(const x of[40.2,43.4])for(const z of[-9.4,-6,-2.4])nyala(x,z);
 /* pengemasan: periksa di bawah kaca pembesar, bungkus, beri indikator, lalu masuk autoklaf */
 lis(B,45.32,52.2,Z0,Z0+.04,0xa9c8e0);for(const[z,g]of[[-8.7,0],[-5.2,1]]){const A=mejaBaja(B,48.7,z,3.2,.9);bakiAlat(A,-1.2,.885,.08);bakiAlat(A,-.62,.885,.08);A.e(.1,.89,0,.66,.006,.6,BUNGKUS[g],{r:.002});paket(A,.1,.893,.02,g);paket(A,.75,.885,.05,g+1);A.p([[1.42,.88,-.35],[1.42,1.35,-.35],[1.3,1.5,-.2],[1.05,1.45,.05]],.012,GELAP,{n:10});A.s(1.02,1.43,.07,.11,.025,0xffffff,{rz:.25,seg:18});A.s(1.02,1.42,.07,.085,.03,0xdff2f6,{rz:.25,seg:18,terang:1.1});for(let i=0;i<3;i++)A.b(-1.1+i*.62,.36,0,.44,.2,.4,BUNGKUS[i],{r:.03});kursiKerja(B,48.2,z+1.05,'s',0x4f7fa8)}
 {/* mesin segel pouch dan gulungan */const A=mejaBaja(B,48.2,Z0+.46,2.6,.7);A.b(-.7,1.0,0,.6,.22,.34,PUTIH,{r:.03});A.k(-.7,1.02,.173,.24,.07,.006,0x7fd0c4,{terang:1});for(let i=0;i<3;i++)A.s(.1+i*.3,1.02,0,.13,.24,[0xb9dcea,0x9fd0b4,0xb9dcea][i],{rz:PI/2,seg:18})}
 B.kotak(50.15,51.95,1.2,2.4,Z0+.03,Z0+.05,W.kayuM);tanda(B,POSTER(0),'u',51.05,1.8,Z0+.07,1.7,1.02);
 autoklafUap(B,52.26,-9.4);autoklafUap(B,52.26,-7.2);{const A=mejaBaja(B,51.3,-3.6,.7,1.7);for(let i=0;i<3;i++)paket(A,0,.885,-.5+i*.5,i)}lemari(B,45.34,-2.6,'b',2.4);
 for(const x of[46.9,50.3])for(const z of[-10.4,-7,-3])nyala(x,z);
 /* gudang steril: rak kawat, tidak menempel lantai, plafon, atau dinding */
 lis(B,52.32,X2,Z0,Z0+.04,0xa9d3bf);rakSteril(B,55.4,Z0+.09,'u',4.6);rakSteril(B,X2-.05,-6.4,'t',5.2,2);rakSteril(B,55.35,-5.7,'s',2.9,1);rakSteril(B,55.35,-5.7,'u',2.9,4);
 {/* troli tertutup untuk mengantar paket steril */const A=new Alat(B,53.2,-2.5,PI/2);for(const a of[-.42,.42])for(const s of[-.24,.24])A.roda(a,s,.07);A.b(0,.85,0,1.05,1.3,.66,0xdfe9ea,{r:.03});for(const s of[-1,1])A.e(s*.25,.85,.334,.47,1.18,.014,0xf6f9f8,{r:.01});for(const s of[-1,1])A.e(s*.05,.88,.35,.02,.2,.022,GELAP,{r:.008});A.k(0,1.32,.343,.36,.1,.006,HIJAU);halang(A,B,-.56,.56,-.36,.38)}
 /* papan syarat ruang simpan di dinding timur */tanda(B,SUHU_STERIL,'t',X2-.02,1.9,-2.1,1.9,.6);
 for(const x of[53.7,57])for(const z of[-10.2,-6,-2.4])nyala(x,z)}

/* ---- alat laundry ---- */
/* mesin cuci atau pengering bermuka bulat; muka ke +z lokal */
function muka(A,s,r,air){A.l(0,.95,s*.505,s>0?[[r+.07,0],[r+.08,.03],[r+.03,.06],[r,.05]]:[[r,-.05],[r+.03,-.06],[r+.08,-.03],[r+.07,0]],0xc9d2d4,Object.assign({rx:PI/2,seg:26},KROM));A.s(0,.95,s*.515,r,.03,0x2b373b,{rx:PI/2,seg:24});A.s(0,.95-r*.18,s*.522,r*.72,.024,air,{rx:PI/2,seg:18});A.e(r+.05,.95,s*.55,.03,.16,.03,GELAP,{r:.01});A.k(-.16,1.6,s*.503,.3,.11,.008,0x7fd0c4,{terang:1});for(let i=0;i<3;i++)A.s(.14+i*.09,1.6,s*.505,.022,.02,[0x3f8f4a,0xd9b23c,0xc23b3b][i],{rx:PI/2,seg:8})}
/* mesin cuci berpenghalang: linen kotor masuk dari barat, linen bersih keluar di timur */
function mesinCuci(B,x,z){const A=new Alat(B,x,z,PI/2);A.b(0,.92,0,1.15,1.8,1.0,0xdfe5e5,{r:.03});A.b(0,.08,0,1.1,.12,.94,GELAP,{r:.02});for(const s of[-1,1])muka(A,s,.3,s<0?0xb9c6c9:0xf2f5f5);A.s(-.3,2.55,.32,.045,1.5,0x3f7fc0,{seg:10});A.s(.1,2.55,.32,.045,1.5,0xc96a3a,{seg:10});halang(A,B,-.6,.6,-.56,.56)}
function pengering(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);A.b(0,1.0,.5,1.1,1.96,.98,0xd3dadb,{r:.03});const C=new Alat(B,x,z,ARAH[ar]);C.M.multiply(new THREE.Matrix4().makeTranslation(0,.05,.49));muka(C,1,.34,0xe6ecec);A.e(0,.3,1.0,.8,.24,.014,0xb4bfc2,{r:.008});A.s(0,2.68,.4,.11,1.44,BAJA,{seg:10});halang(A,B,-.56,.56,0,1.06)}
/* troli linen berangka pipa dengan kantong; w = warna kantong, isi = warna linen */
function troliLinen(B,x,z,ry,w,isi){const A=new Alat(B,x,z,ry);for(const a of[-.26,.26])for(const s of[-.26,.26])A.roda(a,s,.055);A.b(0,.52,0,.56,.72,.56,w,{r:.08});for(const a of[-.29,.29])for(const s of[-.29,.29])A.s(a,.52,s,.014,.9,BAJA,Object.assign({seg:6},KROM));for(const s of[-1,1]){A.k(0,.96,s*.29,.6,.025,.025,BAJA,KROM);A.k(s*.29,.96,0,.025,.025,.6,BAJA,KROM)}if(isi){A.b(-.08,.92,.04,.36,.16,.4,isi,{r:.07,ry:.4});A.b(.13,.95,-.1,.24,.14,.28,isi,{r:.06,ry:-.3})}halang(A,B,-.34,.34,-.34,.34)}
/* tumpukan linen terlipat: tinggi bertahap */
function lipatan(A,x,y,z,n,w,v=.36,d=.32){for(let i=0;i<n;i++)A.k(x+(i%2)*.006,y+.022+i*.042,z,v,.038,d,w);A.b(x,y+n*.042+.01,z,v,.03,d,w,{r:.012})}
const LINEN=[0xffffff,0x9fc6df,0xa9d3bf,0xf2ead6];
function rakLinen(B,x,z,ar,L,b=0){const A=new Alat(B,x,z,ARAH[ar]);A.k(0,1.05,.015,L,2.0,.03,KRIM);for(const a of[-L/2,0,L/2])A.k(a*.985,1.05,.26,.03,2.0,.5,KRIM);for(let j=0;j<5;j++){const y=.12+j*.47;A.k(0,y,.26,L,.03,.5,KRIM);if(j<4)for(let i=0;i<Math.floor(L/.44);i++)lipatan(A,-L/2+.26+i*.44,y+.015,.27,5+(i*3+j+b)%3,LINEN[(i+j*2+b)%4])}halang(A,B,-L/2,L/2,0,.54)}

function laundry(B,dd,nyala){for(const x of[44.6,52])pisah(B,dd,x,KS+.12,Z1);
 tanda(B,pelat(5),'s',40.2,2.98,KS-.03,1.55,.54);tanda(B,pelat(6),'s',46.4,2.98,KS-.03,1.55,.54);tanda(B,pelat(7),'s',53.8,2.98,KS-.03,1.55,.54);
 /* linen kotor: kantong kuning untuk linen infeksius, putih untuk linen biasa */
 ubinX(B,X1,44.6,Z1,-1);ubinZ(B,44.6,-1,KS+.12,Z1);ubinZ(B,X1,1,KS+.12,Z1);for(let i=0;i<3;i++)troliLinen(B,39+i*.85,9.35,0,0xf0c828);for(let i=0;i<3;i++)troliLinen(B,41.75+i*.85,9.35,0,0xf0f2ef,LINEN[i]);
 {const A=mejaBaja(B,41,6.3,2.2,1.0);A.b(-.6,.95,.05,.5,.13,.44,0xe9eef0,{r:.06,ry:.3});A.b(.05,.94,-.1,.44,.11,.4,0x9fc6df,{r:.05,ry:-.4});A.b(.62,.95,.08,.46,.13,.42,0xa9d3bf,{r:.06,ry:.2})}
 {/* timbangan lantai */const A=new Alat(B,39,4.6,PI/2);A.b(0,.06,0,.9,.09,.8,BAJA,Object.assign({r:.015},KROM));A.s(0,.62,-.36,.025,1.1,BAJA,Object.assign({seg:8},KROM));A.b(0,1.2,-.34,.32,.2,.08,PUTIH,{r:.02});A.k(0,1.21,-.297,.22,.09,.004,0x7fd0c4,{terang:1});A.b(0,.4,.05,.52,.56,.5,0xf0c828,{r:.12});halang(A,B,-.46,.46,-.42,.42)}
 for(const z of[4.7,6.35,8])mesinCuci(B,44.66,z);sampah(B,42.4,KS+.4,0xf0c828);for(const x of[39.9,42.9])for(const z of[4.4,7.8])nyala(x,z);
 /* ruang cuci: linen basah keluar dari mesin cuci, lalu dikeringkan */
 ubinX(B,44.72,52,Z1,-1);for(const x of[46.7,47.95,49.2,50.45])pengering(B,x,Z1-.04,'s');troliLinen(B,46.2,6.3,.3,0x5f93c9,0xffffff);troliLinen(B,48.6,7.2,0,0x5f93c9,0x9fc6df);
 {const A=mejaBaja(B,49.2,5.1,2.4,.9);A.b(-.7,.95,0,.6,.13,.5,0xffffff,{r:.06,ry:.2});A.b(.05,.94,.05,.5,.11,.44,0xa9d3bf,{r:.05,ry:-.3});lipatan(A,.8,.885,0,4,0x9fc6df)}
 {/* tangki sabun dengan pompa takar */const A=new Alat(B,51.55,6.3,-PI/2);for(let i=0;i<4;i++){const a=-.95+i*.62;A.l(a,0,0,[[0,0],[.22,0],[.24,.03],[.24,.62],[.2,.7],[.07,.73],[.07,.79],[0,.79]],[0x3f7fc0,0xe9ecea,0x4f9a5a,0xf0c83a][i],{seg:18});pipa(A,[[a,.78,0],[a,1.1,-.1],[a,1.35,-.24]],.012,0xf4f6f6,6);A.k(a,.4,.243,.2,.16,.004,0xffffff)}A.b(0,1.5,-.27,2.1,.34,.14,PUTIH,{r:.03});for(let i=0;i<4;i++)A.s(-.95+i*.62,1.5,-.19,.06,.03,[0x3f7fc0,0xe9ecea,0x4f9a5a,0xf0c83a][i],{rx:PI/2,seg:14});halang(A,B,-1.25,1.25,-.36,.28)}
 B.kotak(44.73,44.76,1.2,2.4,2.62,3.98,W.kayuM);tanda(B,POSTER(1),'b',44.78,1.8,3.3,1.3,.78);for(const x of[46.4,50])for(const z of[4.4,7.4])nyala(x,z);
 /* linen bersih: setrika rol, meja lipat, dan rak */
 lis(B,52.12,X2,Z1-.04,Z1,0xa9d3bf);{const A=new Alat(B,54.6,6.9);A.b(0,.45,0,3.0,.7,.9,0xdfe5e5,{r:.03});for(const s of[-1,1])A.b(s*1.42,.95,0,.18,.5,.86,GELAP,{r:.03});A.s(0,1.0,-.05,.17,2.68,0xe9e4d6,{rz:PI/2,seg:20});A.b(0,.86,.36,2.66,.03,.24,0xffffff,{r:.012});A.k(0,.86,.485,2.5,.3,.008,0xf6f8f8);A.k(1.42,1.02,.436,.12,.16,.008,0x7fd0c4,{terang:1});halang(A,B,-1.55,1.55,-.5,.55)}
 {const A=mejaBaja(B,54.6,4.7,2.6,.9);for(let i=0;i<4;i++)lipatan(A,-1+i*.52,.885,(i%2)*.1-.05,3+i%3,LINEN[i]);A.e(.95,.89,0,.5,.008,.7,0xffffff,{r:.002})}
 rakLinen(B,54.4,Z1-.05,'s',4.2);rakLinen(B,X2-.02,6.6,'t',4.8,1);{/* lemari dorong tertutup */const A=new Alat(B,57.75,3.3,PI);for(const a of[-.42,.42])for(const s of[-.2,.2])A.roda(a,s,.06);A.b(0,.88,0,1.05,1.4,.58,0xa9d3bf,{r:.04});for(const s of[-1,1])A.e(s*.25,.88,.294,.47,1.28,.012,0xc4e2d4,{r:.01});halang(A,B,-.56,.56,-.32,.34)}
 for(const x of[53.8,56.8])for(const z of[4.4,7.8])nyala(x,z)}

function timur2(B){const{dd,nyala}=kulit2(B,1,[['pintu',39.4,41.4],['kaca',42.2,44.6],['pintu',46,48],['kaca',48.8,51.6],['pintu',53,55],['kaca',55.7,57.9]],[['pintu',39.2,41.2],['kaca',41.9,44],['pintu',45.4,47.4],['kaca',48.2,51.4],['pintu',52.8,54.8],['kaca',55.5,57.9]],0x4f9a5a);cssd(B,dd,nyala);laundry(B,dd,nyala)}

Object.assign(VH.ALAT0,{kulit2,pisah,tanda15:tanda,pelat15:pelat,POSTER,BAHAYA,LABEL,troliLinen,lipatan});
const ket=(t,p,u,q)=>({t,p,u,q}),DK=[38.2,45.2,-12,-.4],KM=[45.2,52.3,-12,-.4],ST=[52.2,58.6,-12,-.4],LK=[38.2,44.7,KS,10],LC=[44.6,52.1,KS,10],LB=[52,58.6,KS,10];
VH.zonaRuang('l0timur2',timur2,BAHAN,{dekon:[38.2,45.75,-12,-.4],kemas:[45.75,51.55,-12,-.4],steril1:[51.55,58.6,-12,-8.5],steril2:[51.55,58.6,-8.5,-.4],kotor:[38.2,45.2,KS,10],cuci:[45.2,51.95,KS,10],bersih:[51.95,58.6,KS,10]});
VH.selesaiLantai(0,{
 tinggi:(x,z)=>x>=38.1&&x<X2+.1&&z>-12&&z<10?c:0,
 ket:[ket('Bak dekontaminasi: alat kotor direndam lalu disikat di bawah permukaan air supaya percikan tidak menyebar.',[41.4,1.1,-11.4],[5.4,.9,.9],DK),ket('Pembersih ultrasonik: getaran halus melepas kotoran dari celah alat yang sulit dijangkau sikat.',[42.05,1.05,-6.9],[.8,.5,.7],DK),ket('Lemari APD: petugas memakai gaun, sarung tangan tebal, masker, dan pelindung mata sebelum memegang alat kotor.',[38.6,1.1,-8.6],[.6,2,1.9],DK),
  ...[-9.6,-7.9,-6.2].map(z=>ket('Mesin cuci dua pintu: alat kotor masuk dari sini dan keluar bersih di ruang pengemasan, jadi keduanya tidak pernah bertemu.',[44.9,1.1,z],[.5,2,1],DK)),...[-9.6,-7.9,-6.2].map(z=>ket('Sisi bersih mesin cuci: alat diambil dari sini setelah pencucian dan pengeringan selesai.',[45.6,1.1,z],[.5,2,1],KM)),
  ...[-8.7,-5.2].map(z=>ket('Meja pengemasan: alat diperiksa dengan kaca pembesar, disusun menurut daftar set, dibungkus, lalu diberi indikator dan tanggal.',[48.7,1.1,z],[3.2,.7,.9],KM)),...[-9.4,-7.2].map(z=>ket('Autoklaf uap: contoh siklus 134 derajat Celsius. Suhu, tekanan, dan waktu dicatat pada setiap siklus.',[51.7,1.1,z],[.6,2,1.5],KM)),...[-9.4,-7.2].map(z=>ket('Sisi steril autoklaf: paket didinginkan sampai kering sebelum dipegang dan disimpan.',[52.8,1.1,z],[.6,2,1.5],ST)),
  ket('Rak steril: paket yang lebih dulu kedaluwarsa dipakai lebih dulu. Paket yang basah, sobek, atau terbuka dianggap tidak steril.',[55.4,1.2,-11.5],[4.6,2,.6],ST),ket('Rak steril: rak tidak menempel ke lantai, plafon, dan dinding supaya udara mengalir dan paket tetap kering.',[55.35,1.2,-5.7],[2.9,2,1.2],ST),
  ket('Kantong kuning: linen infeksius, misalnya terkena darah atau cairan tubuh, dipisahkan sejak dari ruang rawat.',[39.85,.7,9.35],[2.4,1.1,.8],LK),ket('Kantong putih: linen kotor biasa yang tidak terkena darah atau cairan tubuh.',[42.6,.7,9.35],[2.4,1.1,.8],LK),ket('Timbangan: berat linen dicatat supaya muatan mesin dan takaran sabun sesuai.',[39,.8,4.6],[.9,1.2,1],LK),
  ...[4.7,6.35,8].map(z=>ket('Mesin cuci berpenghalang: linen kotor masuk dari sini dan linen bersih keluar di ruang sebelah.',[44.2,1,z],[.4,1.8,1.1],LK)),...[4.7,6.35,8].map(z=>ket('Pencucian air panas: 70 derajat Celsius selama 25 menit, atau 95 derajat Celsius selama 10 menit.',[45.2,1,z],[.4,1.8,1.1],LC)),ket('Mesin pengering: linen dikeringkan sepenuhnya karena kuman mudah tumbuh pada kain lembap.',[48.6,1,9.3],[4.9,2,1.1],LC),ket('Tangki sabun: pompa takar mengalirkan bahan pencuci sesuai berat linen.',[51.6,.9,6.3],[.6,1.7,2.5],LC),
  ket('Setrika rol: panasnya merapikan kain lebar seperti seprai.',[54.6,.9,6.9],[3.1,1,1],LB),ket('Rak linen bersih: disimpan terpisah dari linen kotor, dan yang lebih dulu masuk dipakai lebih dulu.',[54.4,1.2,9.6],[4.2,2,.6],LB),ket('Rak linen bersih: disimpan terpisah dari linen kotor, dan yang lebih dulu masuk dipakai lebih dulu.',[58.1,1.2,6.6],[.6,2,4.8],LB)]});
})();
