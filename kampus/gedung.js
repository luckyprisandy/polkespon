/* AVATAR · Kampus A — sembilan gedung, masjid, dan ruang ME menurut masterplan 23.10.2026.
   Jumlah lantai dan bentuk mengikuti gambar. Tinggi antar-lantai tidak tertulis di masterplan, jadi diperkirakan. */
(function(){
const{X,Z,kotak,poli,sisi,tabung,cincin,batang,halang,tulis}=KA;
const C={atap:0x7a7067,bawahAtap:0x5a4c40,hitam:0x2f2b29,kayu:0xa8866f,kayuTua:0x876a56,coklat:0x5c4a40,putih:0xeeedea,krem:0xddd0b8,abu:0xb4afa9,abuTua:0x8a8580,mauve:0xc2b2ac,tan:0xa98a6b,oranye:0xb87c4c,hijau:0x7fa04a,dak:0xa88672,beton:0xc9c5bf,kolom:0x51473f};
KA.WARNA=C;
const LAB=4.5;  /* tinggi lantai dasar gedung bertingkat */

/* atap miring satu arah: rendah di sisi halaman dalam, tinggi di belakang, dengan dinding ujung berlapis kayu.
   u0..u1 sepanjang sisi, dE = tepi rendah, dR = garis bubungan (negatif, ke dalam), dB = muka badan gedung di bawah atap */
function atapMiring(F,u0,u1,dE,dR,yE,yR,dB,yB,o={}){const t=.35,h=d=>yE+(yR-yE)*(dE-d)/(dE-dR);
 F.p([[u0,yE,dE],[u1,yE,dE],[u1,yR,dR],[u0,yR,dR]],o.bahan||'atap',C.atap);F.p([[u0,yE-t,dE],[u0,yR-t,dR],[u1,yR-t,dR],[u1,yE-t,dE]],'kayu',0x7d6a60);
 F.p([[u0,yE-t,dE],[u1,yE-t,dE],[u1,yE,dE],[u0,yE,dE]],'padat',C.kolom);F.p([[u1,yR-t,dR],[u0,yR-t,dR],[u0,yR,dR],[u1,yR,dR]],'padat',C.kolom);
 for(const[u,s]of[[u0,-1],[u1,1]]){const P=[[u,yE-t,dE],[u,yR-t,dR],[u,yR,dR],[u,yE,dE]];F.p(s>0?P:P.slice().reverse(),'padat',C.kolom)}
 const i=o.masuk===undefined?.6:o.masuk;
 /* dinding di atas muka badan gedung sampai ke atap */
 F.p([[u0+i,yB-.1,dB],[u1-i,yB-.1,dB],[u1-i,h(dB)-t,dB],[u0+i,h(dB)-t,dB]],'kayu',C.kayuTua);
 /* dinding belakang di bawah bubungan dan dinding ujung kayu */
 F.p([[u1-i,yB,dR+.3],[u0+i,yB,dR+.3],[u0+i,h(dR+.3)-t,dR+.3],[u1-i,h(dR+.3)-t,dR+.3]],'kayu',o.belakang||C.hitam);
 for(const[u,s]of[[u0+i,-1],[u1-i,1]]){if(o.lewat===s)continue;const y0=o.ujungBawah===undefined?yB:o.ujungBawah,P=[[u,y0,dB],[u,y0,dR+.3],[u,h(dR+.3)-t,dR+.3],[u,h(dB)-t,dB]];F.p(s>0?P:P.slice().reverse(),'kayu',C.kayu)}}
/* atap datar dengan bibir */
function dak(x0,x1,z0,z1,y,c=C.dak,tinggi=.9){kotak(x0,x1,y-.3,y,z0,z1,'padat',C.beton,'b');poli([[x0+.4,y+.02,z1-.4],[x1-.4,y+.02,z1-.4],[x1-.4,y+.02,z0+.4],[x0+.4,y+.02,z0+.4]],'dek',c);
 kotak(x0,x1,y,y+tinggi,z1-.2,z1,'padat',C.putih,'b');kotak(x0,x1,y,y+tinggi,z0,z0+.2,'padat',C.putih,'b');kotak(x0,x0+.2,y,y+tinggi,z0,z1,'padat',C.putih,'b');kotak(x1-.2,x1,y,y+tinggi,z0,z1,'padat',C.putih,'b')}
/* inti tangga dan lift berlapis panel */
function inti(g,Y,x0,x1,z0,z1,y,c,k='beton'){massa(g,Y,1,x0,x1,z0,z1,k,c,'b');kotak(x0,x1,Y[Y.length-1],y,z0,z1,k,c,'b')}
/* badan gedung per lantai. Y[l-1] = tinggi lantai l, unsur terakhir = atap */
function massa(g,Y,dari,x0,x1,z0,z1,k,c,lewat='',turun=0){for(let l=dari;l<Y.length;l++){KA.tanda=g*10+l;kotak(x0,x1,Y[l-1]-(l===dari?turun:0),Y[l],z0,z1,k,c,lewat+(l<Y.length-1?'a':'')+(l>dari?'b':''))}KA.tanda=0}
const deret=(n,y)=>[0,...Array(n).keys()].map((v,i)=>i?y(i+1):0);
const tanda=(t,f)=>{KA.tanda=t;f();KA.tanda=0};
/* pagar balkon berjeruji: rel atas dan kisi jarang */
function jeruji(F,u0,u1,y,d,n){F.k(u0,u1,y+1,y+1.08,d-.05,d,'padat',C.hitam);const m=n||Math.round((u1-u0)/.9);for(let i=0;i<=m;i++){const u=u0+(u1-u0)*i/m;F.q(u-.03,u+.03,y,y+1,d,'padat',C.hitam)}}
const hijau=(F,u0,u1,y,d)=>{F.k(u0,u1,y,y+.5,d-.45,d,'pagar',0x9db07a);const L=(u1-u0)/2.2,q=(e,y0,y1,v0,v1)=>{const a=F.f(u0,e),b=F.f(u1,e);poli([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],'semai',0xdfe8c8,[[0,v0],[L,v0],[L,v1],[0,v1]])};/* ujung tegak dan sulur yang menjuntai */q(d-.08,y+.3,y+.85,0,.8);q(d+.04,y-.45,y+.35,.75,0)};
/* lampu dinding: badan gelap dengan berkas cahaya ke atas dan ke bawah */
const lampuDinding=(F,u,y,d)=>{F.k(u-.06,u+.06,y-.12,y+.12,d,d+.12,'padat',C.hitam);F.p([[u-.03,y+.12,d+.015],[u+.03,y+.12,d+.015],[u+.1,y+.8,d+.015],[u-.1,y+.8,d+.015]],'lampu',0xa3966f);F.p([[u-.1,y-.8,d+.015],[u+.1,y-.8,d+.015],[u+.03,y-.12,d+.015],[u-.03,y-.12,d+.015]],'lampu',0xa3966f)};
/* taman gantung di celah antara inti tangga dan dinding ujung kayu */
const celahTaman=(F,u0,u1,Y,n)=>{for(let l=2;l<=n;l++){const a=Y[l-1];F.k(u0,u1,a-.25,a,0,1,'padat',C.coklat);hijau(F,u0,u1,a,1.05)}};
/* lantai dasar mundur: kaca di antara kolom */
function dasarKaca(F,L,d,tinggi,bentang=8,batu=0){const n=Math.max(1,Math.round(L/bentang));F.q(0,L,0,tinggi,-d,'kaca',0xffffff,L/4);for(let i=0;i<=n;i++){const u=Math.min(L-.35,Math.max(.35,i*L/n));F.k(u-.35,u+.35,0,tinggi,-.8,-.1,'padat',C.abu,'ab')}if(batu){F.k(0,batu,0,tinggi,-d,-.15,'batu',0xe0d8d0,'ab');F.k(L-batu,L,0,tinggi,-d,-.15,'batu',0xe0d8d0,'ab')}}

/* ---------- 8. Asrama Putri: 8 lantai, bentuk L ---------- */
function asramaPutri(){const x0=X(400),x1=X(727),xi=X(545),z0=Z(374),zi=Z(516),z1=Z(805),H=3.5,y=n=>LAB+(n-2)*H,top=y(9),Y=deret(8,y);
 massa(8,Y,2,x0+1.2,x1,z0+1.2,zi,'padat',C.beton,'b');massa(8,Y,2,x0+1.2,xi,zi,z1,'padat',C.beton,'bu');
 tanda(81,()=>{kotak(x0+2,x1-1,0,LAB,z0+2,zi-2,'batu',0xd6cec6,'ab');kotak(x0+2,xi-2,0,LAB,zi-2,z1-1,'batu',0xd6cec6,'ab')});halang(x0+1,x1,z0+1,zi);halang(x0+1,xi,zi,z1);
 /* sisi halaman dalam: balkon krem lantai 2-6, lapis kayu dengan jeruji hitam lantai 7-8 */
 for(const[F,L]of[[sisi('S',zi,xi),x1-xi],[sisi('T',xi,z1),z1-zi]]){const n=Math.round(L/3.6),b=L/n;tanda(81,()=>dasarKaca(F,L,1.6,LAB));
  for(let l=2;l<=8;l++){const a=y(l),atas=l>=7,d=atas?1.2:1.6;tanda(80+l,()=>F.q(0,L,a,a+H,.02,'pintu',atas?0xb98a63:0xffffff,n));F.k(-d*(F===0?1:0),L,a-.35,a,0,d,'padat',atas?C.kayuTua:C.coklat);
   if(atas){F.k(0,L,a+H-.75,a+H-.35,d-.25,d,'kayu',C.kayu);jeruji(F,0,L,a,d,n*3)}else F.k(0,L,a+.08,a+1.05,d-.1,d,'rel',0xf2eee8,'b');
   for(let i=0;i<=n;i++)F.k(i*b-.13,i*b+.13,a,a+H-.35,0,d-(atas?.02:.3),'padat',atas?C.kayuTua:C.abu,'ab')}}
 /* sisi luar: kerangka balkon putih; di sisi barat berubah menjadi jingga secara bertangga */
 const B=sisi('B',x0+1.2,z0+1.2),LB=z1-z0-1.2,U=sisi('U',z0+1.2,x1),LU=x1-x0-1.2;
 for(const[F,L,barat]of[[B,LB,1],[U,LU,0]]){const n=Math.round(L/4),b=L/n;tanda(81,()=>dasarKaca(F,L,.6,LAB,8,6));
  for(let l=2;l<=8;l++){const a=y(l),mulai=barat?n-Math.round(n*(.8-.075*(l-2))):n,bg=(u0,u1,c,rel)=>{if(u1<=u0)return;tanda(80+l,()=>F.q(u0,u1,a,a+H,.02,'pintu',0xded8d0,Math.round((u1-u0)/b)));F.k(u0,u1,a-.35,a,0,1.3,'padat',c);F.k(u0,u1,a+.1,a+.95,1.2,1.3,'padat',rel,'b')};
   bg(0,mulai*b,C.putih,0xcfcac4);bg(mulai*b,L,C.oranye,C.krem);
   for(let i=0;i<=n;i++)F.k(i*b-.15,i*b+.15,a,a+H-.35,.9,1.3,'padat',i>=mulai&&barat?C.oranye:C.putih,'ab');
   if(barat)hijau(F,(mulai-1.6)*b,(mulai+.2)*b,a+.1,1.6);else if(l%2)hijau(F,(l%3+1)*2*b,((l%3+1)*2+2.4)*b,a+.1,1.6)}}
 dak(x0-.1,X(473)+.3,z0-.1,z1,top);dak(X(473),x1,z0-.1,Z(455)+.3,top);
 /* inti di sudut barat daya, barat laut, dan timur laut */
 celahTaman(sisi('S',z1,X(466)),0,2.4,Y,8);celahTaman(sisi('T',x1,Z(464)),0,2.3,Y,8);inti(8,Y,X(388),X(466),Z(712),Z(812),top+2.4,0xd2cdc7);inti(8,Y,X(396),X(468),Z(372),Z(440),top+1.6,C.beton);inti(8,Y,X(690),X(738),Z(372),Z(446),top+2.4,0xd2cdc7);halang(X(388),X(466),Z(712),Z(812));halang(X(690),X(738),Z(372),Z(446));
 tulis([['ASRAMA 2','#ffffff',190,128]],X(427),top-3,Z(812)+.06,8.4,0);tulis([['ASRAMA 2','#ffffff',190,128]],X(738)+.06,top-3,Z(409),8,Math.PI/2);
 /* atap L: dua bidang bertemu di jurai sudut dalam */
 const yE=top-.4,yR=top+6.6,rx=X(473),rz=Z(455),ex=X(568),ez=Z(540),ux=X(737),uz=Z(818);atapL(rx,rz,ex,ez,ux,uz,yE,yR,xi,zi,top)}
/* atap L. rx,rz = sudut bubungan; ex,ez = sudut tepi rendah; ux,uz = ujung sayap; bx,bz = muka badan gedung */
function atapL(rx,rz,ex,ez,ux,uz,yE,yR,bx,bz,top){const s=Math.sign(ex-rx),t=.35,at=(P,k,c)=>poli(s>0?P:P.slice().reverse(),k,c);
 const A=[rx,yR,rz],D=[ex,yE,ez];
 for(const[d,k,c,balik]of[[0,'atap',C.atap,0],[-t,'kayu',0x7d6a60,1]]){const g=p=>[p[0],p[1]+d,p[2]],q1=[D,[ux,yE,ez],[ux,yR,rz],A].map(g),q2=[A,[rx,yR,uz],[ex,yE,uz],D].map(g);at(balik?q1.reverse():q1,k,c);at(balik?q2.reverse():q2,k,c)}
 const pita=(a,b)=>poli([[a[0],a[1]-t,a[2]],[b[0],b[1]-t,b[2]],b,a],'padat',C.kolom,0,1);pita(D,[ux,yE,ez]);pita([ux,yE,ez],[ux,yR,rz]);pita([ux,yR,rz],A);pita(A,[rx,yR,uz]);pita([rx,yR,uz],[ex,yE,uz]);pita([ex,yE,uz],D);
 /* dinding belakang gelap dan dinding ujung kayu */
 const i=.6*s;poli([[rx+i,top,rz+.4],[ux-i,top,rz+.4],[ux-i,yR-t-.3,rz+.4],[rx+i,yR-t-.3,rz+.4]],'kayu',C.hitam,0,1);poli([[rx+.4*s,top,rz],[rx+.4*s,top,uz-.6],[rx+.4*s,yR-t-.3,uz-.6],[rx+.4*s,yR-t-.3,rz]],'kayu',C.hitam,0,1);
 const hz=z=>yE+(yR-yE)*(ez-z)/(ez-rz)-t,hx=x=>yE+(yR-yE)*(ex-x)/(ex-rx)-t,yb=top-3.5;
 poli([[bx,top-.1,bz+.02],[ux-i,top-.1,bz+.02],[ux-i,hz(bz),bz+.02],[bx,hz(bz),bz+.02]],'kayu',C.kayuTua,0,1);poli([[bx+.02*s,top-.1,bz],[bx+.02*s,top-.1,uz-.6],[bx+.02*s,hx(bx),uz-.6],[bx+.02*s,hx(bx),bz]],'kayu',C.kayuTua,0,1);
 poli([[ux-i,yb,bz+1.2],[ux-i,yb,rz+.4],[ux-i,hz(rz+.4),rz+.4],[ux-i,hz(bz+1.2),bz+1.2]],'kayu',C.kayu,0,1);poli([[rx+.4*s,yb,uz-.6],[bx+1.2*s,yb,uz-.6],[bx+1.2*s,hx(bx+1.2*s),uz-.6],[rx+.4*s,hx(rx+.4*s),uz-.6]],'kayu',C.kayu,0,1)}

/* ---------- 9. Asrama Putra: 5 lantai ---------- */
function asramaPutra(){const x0=X(416),x1=X(726),z0=Z(873),z1=Z(1018),H=3.5,y=n=>LAB+(n-2)*H,top=y(6),L=x1-x0,n=9,b=L/n,Y=deret(5,y);
 massa(9,Y,2,x0,x1,z0+1.2,z1,'padat',C.beton,'b');tanda(91,()=>kotak(x0+1,x1-1,0,LAB,z0+2,z1-1.6,'batu',0xd6cec6,'ab'));halang(x0,x1,z0+1,z1);
 const F=sisi('S',z1,x0);tanda(91,()=>dasarKaca(F,L,1.4,LAB));
 for(let l=2;l<=5;l++){const a=y(l),at=l===5,d=at?.9:1.5;tanda(90+l,()=>F.q(0,L,a,a+H,.02,'pintu',at?0xb98a63:0xffffff,n));F.k(-.6,L+.6,a-.35,a,0,d,'padat',at?C.tan:C.putih);
  if(at)jeruji(F,0,L,a,d,n*3);else F.k(-.6,L+.6,a+.1,a+1.05,d-.1,d,'rel',0xf2eee8,'b');for(let i=0;i<=n;i++)F.k(i*b-.12,i*b+.12,a,a+H-.35,0,at?.8:1.2,'padat',at?C.kayuTua:C.putih,'ab')}
 /* kerangka cokelat muda setinggi lantai 2-4 */
 F.k(-.6,L+.6,y(5)-1.1,y(5)-.2,1.4,1.75,'padat',C.tan);F.k(-.6,L+.6,LAB-.7,LAB-.1,1.4,1.75,'padat',C.tan);for(let i=0;i<=n;i++){F.k(i*b-.3,i*b+.3,LAB-.1,y(5)-1.1,1.5,1.75,'kayu',C.tan,'ab')}
 const G=sisi('U',z0+1.2,x1);tanda(91,()=>dasarKaca(G,L,.6,LAB,8,6));for(let l=2;l<=5;l++){const a=y(l);tanda(90+l,()=>G.q(0,L,a,a+H,.02,'pintu',0xded8d0,n));G.k(0,L,a-.35,a,0,1.3,'padat',C.putih);G.k(0,L,a+.1,a+.95,1.2,1.3,'padat',0xcfcac4,'b');for(let i=0;i<=n;i++)G.k(i*b-.15,i*b+.15,a,a+H-.35,.9,1.3,'padat',C.putih,'ab');hijau(G,(l%2?1.2:5)*b,(l%2?3.6:7.4)*b,a+.1,1.6)}
 /* sisi samping badan depan */
 for(const[a,q]of[['T',x1],['B',x0]]){const W=sisi(a,q,a==='T'?z1:Z(955)),w=z1-Z(955);for(let l=2;l<=4;l++){tanda(90+l,()=>W.q(0,w,y(l),y(l)+H,.03,'jendela',0xe8d6bc,2));W.k(0,w,y(l)-.3,y(l),0,.35,'padat',C.tan)}}
 dak(x0-.4,x1+.2,z0-.2,Z(955)+.3,top,C.dak);
 celahTaman(sisi('T',x1,Z(955)),0,2.2,Y,5);celahTaman(sisi('B',x0,Z(938)),0,2.2,Y,5);inti(9,Y,X(410),X(447),Z(864),Z(938),top+2.2,0xd2cdc7);inti(9,Y,X(660),X(730),Z(864),Z(938),top+2.2,0xd2cdc7);halang(X(410),X(447),Z(864),Z(938));halang(X(660),X(730),Z(864),Z(938));
 tulis([['ASRAMA 1','#ffffff',190,128]],X(730)+.06,top-2,Z(901),7.4,Math.PI/2);tulis([['ASRAMA 1','#ffffff',190,128]],X(410)-.06,top-2,Z(901),7.4,-Math.PI/2);
 const R=sisi('S',z1,X(401));atapMiring(R,0,X(736)-X(401),Z(1048)-z1,Z(955)-z1,top-.5,top+5.6,.9,top,{masuk:1.8,ujungBawah:y(5)})}

/* ---------- 5 dan 6: gedung lab, 6 lantai ---------- */
const HL=3.9,yl=n=>LAB+(n-2)*HL,TL=yl(7),YL=deret(6,yl);
/* muka halaman dalam: selasar terbuka berbibir putih, lantai teratas berjeruji hitam */
function selasar(g,F,L,n,celah){const b=L/n;for(let l=2;l<=6;l++){const a=yl(l);tanda(g*10+l,()=>F.q(0,L,a,a+HL,.02,'jendela',l===6?0x9b8474:0xc9b9aa,n));F.k(0,L,a-.45,a,0,2.4,'padat',C.coklat);if(l<6)for(const[p,q]of celah&&l<4?[[0,celah[0]],[celah[1],L]]:[[0,L]])F.k(p,q,a,a+1.05,2.2,2.4,'padat',C.putih,'b');else jeruji(F,0,L,a,2.3,n*4);
  /* kisi hitam di dekat ujung selasar */tanda(g*10+l,()=>{for(const i of[1,n-2])F.q(i*b+.5,i*b+b*.95,a,a+HL-.45,.09,'roster',0x7d756d)});
  for(let i=0;i<=n;i++)F.k(i*b-.2,i*b+.2,a,a+HL-.45,1.6,2,'padat',l===6?C.kayuTua:C.abuTua,'ab')}}
/* muka luar: jendela menerus dan pagar putih tipis */
function mukaLab(g,F,L,n){const b=L/n;for(let l=2;l<=6;l++){const a=yl(l);tanda(g*10+l,()=>F.q(0,L,a,a+HL,.02,'jendela',0xe9ddd0,n));F.k(0,L,a-.4,a,0,1,'padat',C.putih);F.k(0,L,a+.85,a+.95,.9,1,'padat',C.putih,'b');F.q(0,L,a,a+.85,.96,'padat',0xc9c4be);F.k(0,L,a+HL-.75,a+HL-.4,0,.5,'padat',C.abuTua,'a');for(let i=0;i<=n;i+=2)F.k(i*b-.18,i*b+.18,a,a+HL-.4,0,.55,'padat',C.abu,'ab')}}
const kolong=(x0,x1,z0,z1,nx,nz)=>{for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const x=x0+.5+(x1-x0-1)*i/nx,z=z0+.5+(z1-z0-1)*j/nz;kotak(x-.35,x+.35,0,LAB,z-.35,z+.35,'padat',C.abu,'ab');halang(x-.35,x+.35,z-.35,z+.35)}};
/* inti berpanel mauve dengan lajur anyaman */
function intiLab(g,x0,x1,z0,z1,y,anyam){inti(g,YL,x0,x1,z0,z1,y,C.mauve,'panel');halang(x0,x1,z0,z1);if(anyam){const[a,q,u]=anyam,F=sisi(a,q,u);F.k(0,1.5,LAB-1,y-.2,0,.18,'anyam',0xffffff,'b');for(const e of[-.12,1.5])F.k(e,e+.12,LAB-1.1,y,0,.26,'padat',C.kolom,'b')}
 /* lipatan gelap di kaki dinding */
 for(const[a,q,u,w]of[['U',z0,x1,x1-x0],['T',x1,z1,z1-z0],['S',z1,x0,x1-x0]]){const F=sisi(a,q,u);const qa=w*(1-.55*(LAB-3.4)/(LAB-.2));tanda(g*10+1,()=>F.p(LAB>3.4?[[0,.1,.05],[w,.1,.05],[w,3.4,.05],[qa,LAB,.05],[0,LAB,.05]]:[[0,.1,.05],[w,.1,.05],[w,LAB,.05],[0,LAB,.05]],'panel',0x877a75));tanda(g*10+2,()=>F.p([[0,LAB,.05],[qa,LAB,.05],[w*.45,LAB+3.2,.05],[0,LAB+3.2,.05]],'panel',0x877a75))}}
function osce(){const x0=X(810),x1=X(1180),z0=Z(374),z1=Z(516),L=x1-x0,zk=z1-2.4,zu=Z(366);massa(6,YL,2,x0,x1,zu,zk,'padat',C.mauve,'',.45);
 /* kantin di lantai dasar */
 tanda(61,()=>kotak(x0+4,x1-4,0,LAB-.45,z0+.3,zk-.3,'kaca',0xffffff,'ab'));halang(x0+4,x1-4,z0+.3,zk-.3);kolong(x0,x1,zk-2,z1,6,1);KA.plafonKayu(x0,x1,zk-.2,z1,LAB-.46,14,1);
 selasar(6,sisi('S',zk,x0),L,12,[X(1070)-x0,X(1105)-x0]);mukaLab(6,sisi('U',zu,X(1152)),X(1152)-X(838),10);
 for(const[a,q]of[['T',x1],['B',x0]]){const F=sisi(a,q,a==='T'?zk:Z(445)),w=zk-Z(445);for(let l=2;l<=6;l++){F.k(0,w,yl(l)-.45,yl(l),0,.3,'padat',C.coklat);tanda(60+l,()=>F.q(0,w,yl(l),yl(l)+HL-.45,.03,'kayu',C.kayuTua))}}
 dak(x0,x1,zu-.8,Z(460)+.3,TL);intiLab(6,X(806),X(838),Z(360),Z(442),TL+2.4,['U',Z(360),X(838)]);intiLab(6,X(1152),X(1184),Z(360),Z(442),TL+2.4,['U',Z(360),X(1165)]);
 atapMiring(sisi('S',zk,X(798)),0,X(1189)-X(798),Z(535)-zk,Z(460)-zk,TL-.3,TL+5.6,.02,TL,{masuk:1.6,ujungBawah:yl(6)})}
function labKelas(){const x0=X(1244),x1=X(1616),xi=X(1425),z0=Z(374),zi=Z(516),z1=Z(805),zk=zi-2.4;
 massa(5,YL,2,x0,x1,z0+1,zk,'padat',C.mauve,'',.45);massa(5,YL,2,xi,x1-1,zk,z1,'padat',C.mauve,'u',.45);
 /* lantai 1: parkir motor di kolong sayap utara, ruang HIMA dan Kesehatan Lingkungan di sayap timur */
 kolong(x0,x1-4,z0+1,zi-.5,6,2);tanda(51,()=>kotak(xi+1.5,x1-3.5,0,LAB-.45,zi+1,z1-1,'kaca',0xffffff,'ab'));halang(xi+1.5,x1-3.5,zi+1,z1-1);for(let i=0;i<=5;i++){const z=zi+1+(z1-zi-2)*i/5;kotak(xi+.1,xi+.8,0,LAB,z-.35,z+.35,'padat',C.abu,'ab');kotak(x1-1.8,x1-1.1,0,LAB,z-.35,z+.35,'padat',C.abu,'ab')}
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){const x=X(1275)+i*4.2,z=Z(400)+j*5.2;for(let m=0;m<3;m++)KA.motor(x+m*1.1,z,(i*3+j+m)%5)}
 selasar(5,sisi('S',zk,x0),xi-x0,6);const T=sisi('B',xi,zi);{const L=z1-zi,n=10,b=L/n;for(let l=2;l<=6;l++){const a=yl(l);tanda(50+l,()=>T.q(0,L,a,a+HL,.02,'jendela',l===6?0x9b8474:0xe0d2c4,n));T.k(0,L,a-.45,a,0,.9,'padat',C.coklat);T.k(0,L,a,a+.95,.7,.9,'padat',l<6?C.putih:C.kayuTua,'b');for(let i=0;i<=n;i+=2)T.k(i*b-.2,i*b+.2,a+.95,a+HL-.45,.1,.6,'padat',C.abuTua,'ab')}}
 mukaLab(5,sisi('U',z0+1,X(1587)),X(1587)-x0,11);mukaLab(5,sisi('T',x1-1,Z(776)),Z(776)-Z(440),12);
 dak(x0,x1,z0-.1,Z(460)+.3,TL);dak(X(1503)-.3,x1,Z(460),z1,TL);
 intiLab(5,X(1587),X(1620),Z(360),Z(440),TL+2.4,['T',X(1620),Z(400)]);intiLab(5,X(1550),X(1630),Z(772),Z(808),TL+2.4,['T',X(1630),Z(788)]);
 /* taman gantung pada celah sisi selatan */
 const S=sisi('S',z1,X(1503));for(let l=2;l<=6;l++){S.k(0,X(1550)-X(1503),yl(l)-.3,yl(l),0,.8,'padat',C.coklat);hijau(S,0,X(1550)-X(1503),yl(l),1)}
 const W=sisi('S',z1,xi);for(let l=2;l<=5;l++){tanda(50+l,()=>W.q(0,X(1503)-xi,yl(l),yl(l)+HL,.03,'jendela',0xe0d2c4,2));W.k(0,X(1503)-xi,yl(l)-.4,yl(l),0,.3,'padat',C.coklat)}tanda(56,()=>W.q(0,X(1503)-xi,yl(6),TL,.03,'jendela',0xb98a63,2));
 atapL(X(1503),Z(460),X(1400),Z(540),X(1231),Z(818),TL-.3,TL+5.6,xi,zk,TL);
 /* jembatan penghubung ke gedung 6 di tiap lantai */
 const a=X(1180),b=X(1244),za=Z(437),zb=Z(466);for(let l=2;l<=6;l++){const y=yl(l);kotak(a,b,y-.35,y,za,zb,'padat',C.coklat);for(const z of[za+.1,zb-.1]){kotak(a,b,y,y+.8,z-.25,z+.25,'pagar',0xb9c4a2,'b');const m=(a+b)/2;batang([a,y+.8,z],[m,y+HL-.4,z],.16,'padat',C.abuTua);batang([m,y+HL-.4,z],[b,y+.8,z],.16,'padat',C.abuTua)}}
 kotak(a,b,TL-.2,TL,za,zb,'padat',C.abuTua)}

/* ---------- 7. Perpustakaan bundar 3 lantai dan tangga besar ---------- */
function perpustakaan(){const x=X(1087.5),z=Z(588),y2=yl(2),y3=yl(3),top=yl(4);KA.PERPUS={x,z,y:y2,r0:6.7,r1:8.2};
 tanda(71,()=>tabung(x,z,6.6,6.6,0,y2-.4,'kaca',0xffffff,{seg:32,atas:false}));for(let i=0;i<10;i++){const a=i/10*6.283;tabung(x+Math.sin(a)*7.4,z+Math.cos(a)*7.4,.25,.25,0,y2-.4,'padat',C.abuTua,{seg:8,atas:false})}
 tabung(x,z,8.2,8.2,y2-.5,y2,'padat',C.putih,{seg:40,atas:false});cincin(x,z,2.1,8.2,y2,'padat',C.beton,40);cincin(x,z,8.2,2.1,y2-.5,'padat',C.putih,40);tabung(x,z,8.1,8.1,y2+.98,y2+1.05,'padat',C.hitam,{seg:40,atas:false,dua:1});
 tanda(72,()=>tabung(x,z,6.4,6.4,y2,y3,'kaca',0xe6efee,{seg:32,atas:false}));tanda(73,()=>tabung(x,z,6.4,6.4,y3,top,'kaca',0xe6efee,{seg:32,atas:false}));
 /* penghubung ke selasar gedung 6 di lantai 2 dan 3 */
 {const p=X(1070),q=X(1105),u=Z(516)-.1,s=z-6.2;for(const a of[y2,y3]){kotak(p,q,a-.45,a,u,s,'padat',C.coklat);kotak(p-.2,q+.2,a+3.1,a+3.3,u,s,'padat',C.coklat);for(const w of[p+.05,q-.05]){kotak(w-.05,w+.05,a,a+1.05,u,s,'padat',C.putih,'b');kotak(w-.05,w+.05,a,a+3.1,s-.9,s-.8,'padat',C.kolom,'ab')}}}tabung(x,z,6.75,6.75,y3-.25,y3,'padat',C.coklat,{seg:32,atas:false});cincin(x,z,2.1,6.75,y3,'padat',C.coklat);tabung(x,z,6.9,6.9,top-.3,top+.1,'padat',C.coklat,{seg:40,bawah:1,ca:C.putih});
 cincin(x,z,2.6,6.6,top+.12,'padat',C.putih);tabung(x,z,2.6,2.6,top+.1,top+.5,'padat',C.beton,{seg:24,atas:false});cincin(x,z,1.5,2.5,top+.45,'pagar',0xb9c4a2,24);cincin(x,z,0,1.5,top+.4,'padat',0xcfe0df,24);
 /* panel anyaman berselang-seling mengelilingi drum */
 for(let i=0;i<26;i++){if(i%4===3||i===12||i===13)continue;for(const[a,b]of[[y2+.5,y3-.35],[y3+.1,top-.4]]){const p=i/26*6.283,q=(i+.86)/26*6.283,r=6.85,P=(t,y)=>[x+Math.sin(t)*r,y,z+Math.cos(t)*r];poli([P(p,a),P(q,a),P(q,b),P(p,b)],'anyam',0xffffff,[[0,a/1.8],[.64,a/1.8],[.64,b/1.8],[0,b/1.8]],1)}}
 for(let i=0;i<26;i++){const t=(i-.07)/26*6.283,px=x+Math.sin(t)*6.98,pz=z+Math.cos(t)*6.98;if(i===13)continue;batang([px,y2+.05,pz],[px,top+.95,pz],.11,'padat',C.kolom)}for(const r of[top+.95,(y2+y3)/2,(y3+top)/2])tabung(x,z,7,7,r-.05,r+.05,'padat',C.kolom,{seg:26,atas:false,dua:r>top});
 /* tangga besar kayu yang juga menjadi tempat duduk */
 const a=X(925),b=x-7.6,z0=Z(545),z1=Z(622),n=14;KA.TANGGA={a,b,z0,z1,y:y2};for(let i=0;i<n;i++){const u=a+(b-a)*i/n;kotak(u,b,y2*i/n,y2*(i+1)/n,z0,z1,'dek',0xc78f5a,'bt')}
 for(const s of[z0-.08,z1+.08]){poli([[a,.1,s],[b,.1,s],[b,y2+1,s],[a,1.1,s]],'padat',C.putih,0,1)}
 KA.pohonDi.push([X(946),Z(575),0,.62,1.2],[X(990),Z(556),0,.6,3.4])}

/* ---------- 3. Gedung Serbaguna: podium dan atap limas bertingkat ---------- */
function serbaguna(){const x0=X(1262),x1=X(1602),z0=Z(864),z1=Z(1022),a0=X(1296),a1=X(1564),c0=Z(884),c1=Z(1003),P=4.4,E=11.6;
 KA.tanda=31;kotak(x0+.8,x1-.8,0,P-.6,z0+.8,z1-.8,'kayu',C.kayuTua,'ab');kotak(x0,x1,P-.6,P,z0,z1,'padat',C.putih);halang(x0+.6,x1-.6,z0+.6,z1-.6);
 for(const[F,L]of[[sisi('S',z1-.8,x0+.8),x1-x0-1.6],[sisi('U',z0+.8,x1-.8),x1-x0-1.6],[sisi('T',x1-.8,z1-.8),z1-z0-1.6],[sisi('B',x0+.8,z0+.8),z1-z0-1.6]]){const n=Math.round(L/4),b=L/n,panjang=L>30;for(let i=0;i<=n;i++){F.k(i*b-.38,i*b+.38,0,P-1.1,0,.5,'kayu',0xc4aa90,'ab');F.k(i*b-.25,i*b+.25,P-1.1,P-.6,0,.4,'padat',C.abu,'ab');if(panjang&&i&&i<n)lampuDinding(F,i*b,1.9,.5)}
  /* sisi panjang: kisi hitam di ujung dan pintu lipat berukir; sisi pendek: batu alam dengan celah jendela */
  for(let i=0;i<n;i++){const u=i*b+.38,v=(i+1)*b-.38;if(!panjang||!i||i===n-1){F.k(u,v,0,P-.6,0,.1,'batu',0xc9c0b6,'b');panjang||i===0?F.q(u+.1,v-.1,.35,P-.8,.12,'roster',0x4a4643):F.q(u+.1,v-.1,P-1.45,P-.95,.12,'gelap',0x3a3633)}else F.q(u,v,.1,P-.6,.05,'pintuukir',0xffffff,1)}}
 kotak(a0,a1,P,E,c0,c1,'kaca',0xb79c7c,'b');KA.tanda=0;
 for(const[F,L]of[[sisi('S',c1,a0),a1-a0],[sisi('U',c0,a1),a1-a0],[sisi('T',a1,c1),c1-c0],[sisi('B',a0,c0),c1-c0]]){const n=Math.round(L/4.2),b=L/n;F.k(0,L,P,P+.3,0,.3,'padat',C.kolom);F.k(0,L,E-1.1,E,0,.3,'padat',0x6f6e6e,'b');for(let i=0;i<=n;i++)F.k(i*b-.17,i*b+.17,P,E+.1,.2,.62,'padat',0xc3b7ab,'ab');for(let i=0;i<n;i++){const u=i*b,v=u+b;/* celah kaca gelap, panel anyaman berlis ukir, dan panel kayu di bawahnya */F.q(u+.17,v-.17,P+.3,E-1.1,.06,'gelap',0x55534f);F.k(u+.62,v-.62,P+1.55,E-1.12,.06,.3,'padat',0x5a4030,'');F.q(u+1.02,v-1.02,P+1.55,E-1.12,.31,'anyam',0xffffff);for(const[p,q]of[[u+.62,u+1.02],[v-1.02,v-.62]])F.q(p,q,P+1.55,E-1.12,.312,'ukir',0xffffff);F.k(u+.62,v-.62,P+.3,P+1.45,.06,.26,'kayu',0xb78552,'b');F.q(u+b/2-.03,u+b/2+.03,P+.3,P+1.45,.27,'padat',C.hitam);for(const h of[.3,.55,.8])for(const p of[u+.17,v-.62])F.q(p,p+.45,P+h*(E-P),P+h*(E-P)+.09,.12,'padat',C.hitam)}}
 /* atap: rok lebar di bawah, pelana tajam di atas */
 const o=[X(1280),X(1577),Z(845),Z(1040)],i=[X(1328),X(1533),Z(890),Z(992)],y0=E,y1=E+2.8,yr=E+9.2,zr=(i[2]+i[3])/2,mir=1.6;
 const q=(...p)=>poli(p,'atap',C.atap);q([o[0],y0,o[3]],[o[1],y0,o[3]],[i[1],y1,i[3]],[i[0],y1,i[3]]);q([o[1],y0,o[2]],[o[0],y0,o[2]],[i[0],y1,i[2]],[i[1],y1,i[2]]);q([o[1],y0,o[3]],[o[1],y0,o[2]],[i[1],y1,i[2]],[i[1],y1,i[3]]);q([o[0],y0,o[2]],[o[0],y0,o[3]],[i[0],y1,i[3]],[i[0],y1,i[2]]);
 kotak(o[0],o[1],y0-.3,y0,o[2],o[3],'padat',0xd9d2c6,'ab');KA.plafonKayu(o[0],o[1],o[2],o[3],y0-.3,0,0,0xd3bfa8);
 q([i[0],y1,i[3]],[i[1],y1,i[3]],[i[1]+mir,yr,zr],[i[0]-mir,yr,zr]);q([i[1],y1,i[2]],[i[0],y1,i[2]],[i[0]-mir,yr,zr],[i[1]+mir,yr,zr]);
 for(const[x,s]of[[i[0],-1],[i[1],1]]){poli([[x-s*.5,y1-.2,i[2]+.1],[x-s*.5,y1-.2,i[3]-.1],[x+s*(mir-.5),yr-.1,zr]],'padat',0x3b3531,0,1);for(const z of[i[2],i[3]])batang([x,y1,z],[x+s*mir,yr,zr],.42,'padat',0xa98f74);
  /* rangka kayu pada tepi atap pelana */
  const G=(t,h)=>[x-s*.3+s*mir*h,y1+(yr-y1)*h,i[2]+(i[3]-i[2])*t];for(let k=1;k<10;k++){const t=k/10,h=1-Math.abs(t-.5)*2;batang(G(t,0),G(t,h*.97),.13,'padat',0x7d6552)}for(const h of[.3,.6])batang(G(h/2,h),G(1-h/2,h),.16,'padat',0x7d6552)}
 /* serambi pintu masuk */
 kotak(X(1396),X(1466),3.7,4.05,Z(1022),Z(1096),'padat',C.kolom);KA.plafonKayu(X(1396)+.1,X(1466)-.1,Z(1022)+.1,Z(1096)-.1,3.685,4,4);for(const x of[X(1402),X(1460)]){kotak(x-.36,x+.36,0,3.7,Z(1088)-.36,Z(1088)+.36,'kayu',0xc4aa90,'ab');halang(x-.3,x+.3,Z(1088)-.3,Z(1088)+.3)}
 tulis([['GEDUNG SERBAGUNA','#d9b45c',104,128]],X(1431),4.75,Z(1096)-.1,9,0)}

/* bubungan adat: pelana curam dengan ujung bersilang (tanduk) */
function gapura(xc,w,z0,z1,y0,yr,yu){const g=(x,z,s)=>[x,z,s],h=w/2,sk=.3;/* lengkung: dua kemiringan */const P=[[-h,y0],[-h*.42,y0+(yr-y0)*.42],[0,yr]];
 for(let i=0;i<2;i++){const a=P[i],b=P[i+1];poli([[xc+a[0],a[1],z1],[xc+b[0],b[1],z1+(i?.5:.2)],[xc+b[0],b[1],z0],[xc+a[0],a[1],z0]].reverse(),'atap',C.atap,0,1);poli([[xc-a[0],a[1],z1],[xc-b[0],b[1],z1+(i?.5:.2)],[xc-b[0],b[1],z0],[xc-a[0],a[1],z0]],'atap',C.atap,0,1);
  for(const s of[1,-1])batang([xc+s*a[0],a[1],z1+.15],[xc+s*b[0],b[1],z1+.15+(i?.4:0)],sk,'kayu',C.kayu)}
 poli([[xc-h+.15,y0,z1-.1],[xc+h-.15,y0,z1-.1],[xc+h*.42,P[1][1],z1-.1],[xc,yr-.2,z1-.1],[xc-h*.42,P[1][1],z1-.1]],'kayu',C.kayuTua);
 for(const s of[1,-1])batang([xc,yr-.2,z1+.55],[xc+s*.65,yr+yu,z1+.75],.2,'kayu',C.kayu)}
/* ---------- 1. Gedung Dosen dan Administrasi: 3 lantai ---------- */
function administrasi(){const x0=X(1268),x1=X(1590),z0=Z(1161),z1=Z(1304),H=4,y=n=>LAB+(n-2)*H,top=y(4),L=x1-x0,zm=Z(1238),Y=deret(3,y);
 tanda(11,()=>kotak(x0,x1,0,LAB,z0+.5,z1-.3,'kaca',0xffffff,'ab'));massa(1,Y,2,x0,x1,z0+.5,z1,'padat',C.coklat,'b');halang(x0,x1,z0,z1);
 const F=sisi('S',z1,x0),n=10,b=L/n;for(let l=2;l<=3;l++){const a=y(l);tanda(10+l,()=>F.q(0,L,a,a+H-.4,.02,'jendelaT',0xffffff,n));F.k(-1.4,L+1.4,a-.4,a,0,1.9,'padat',0x9c9892);F.k(-1.4,L+1.4,a+.02,a+1.05,1.8,1.9,'rel',0xffffff,'b')}
 /* kolom tinggi khas rumah Radakng */
 for(let i=0;i<=8;i++){const u=i*L/8;if(i===4)continue;F.k(u-.26,u+.26,0,top+.2,2.35,2.8,'padat',0x5a4f48,'b');F.k(u-.09,u+.09,.4,top+.1,2.8,2.86,'padat',0xcdc8c0,'b');lampuDinding(F,u,2.4,2.86);F.k(u-.18,u+.18,top-.8,top-.35,.2,4,'padat',C.kolom);const p=F.f(u,2.6);halang(p[0]-.3,p[0]+.3,p[1]-.3,p[1]+.3)}
 const G=sisi('U',z0+.5,x1);for(let l=1;l<=3;l++){const a=l===1?0:y(l),h=l===1?LAB:H;KA.tanda=10+l;G.q(X(1590)-X(1525),L-(X(1335)-x0),a,a+h,.03,l===1?'kaca':'jendela',0xe6dccf,6);KA.tanda=0;if(l>1){G.k(6,L-6,a-.3,a,0,1.2,'padat',C.abu);G.k(6,L-6,a+.05,a+1.05,1.1,1.2,'rel',0xf2eee8,'b')}}
 for(const[a,q]of[['T',x1],['B',x0]]){const W=sisi(a,q,a==='T'?z1:zm),w=z1-zm;for(let l=2;l<=3;l++){tanda(10+l,()=>W.q(0,w,y(l),y(l)+H-.4,.03,'jendelaT',0xffffff,2));W.k(0,w,y(l)-.4,y(l),0,1.4,'padat',C.abuTua);W.k(0,w,y(l)+.05,y(l)+1.05,1.3,1.4,'rel',0xf2eee8,'b')}}
 dak(x0,x1,z0,zm+.3,top,0xcfc5b8);for(const[p,q]of[[1262,1335],[1525,1597]]){inti(1,Y,X(p),X(q),Z(1155),Z(1224),top+1.6,0x9a7d69);{const e=p<1400?['B',X(p),Z(1155)]:['T',X(q),Z(1224)],F=sisi(...e);KA.tanda=0;F.k(4,4.75,.1,top+1.5,0,.07,'roster',0xffffff,'b');const N=sisi('U',Z(1155),X(q));for(const u of[.2,X(q)-X(p)-1.1])N.k(u,u+.9,.1,top+1.4,0,.07,'anyam',0xf4e8d8,'b')}halang(X(p),X(q),Z(1155),Z(1224));for(let l=2;l<=3;l++)kotak(X(p)+.4,X(q)-.4,y(l),y(l)+.8,Z(1224),Z(1234),'pagar',0xb9c4a2)}
 atapMiring(sisi('S',z1,X(1253)),0,X(1607)-X(1253),Z(1350)-z1,zm-z1,top+.3,top+5.4,0,top,{masuk:2});
 /* gapura tengah: dinding miring melebar ke atas */
 const xc=X(1430),zf=Z(1350)+.6,wb=3.1,wa=4.4,ya=LAB+.4,yb=top+1.4;for(const s of[1,-1]){const A=xc+s*wb,B=xc+s*wa;for(const[o,c]of[[0,C.kayu],[-.45*s,C.kayuTua]])poli([[A+o,ya,zf],[A+o,ya,z1],[B+o,yb,z1],[B+o,yb,zf]],'granit',c===C.kayu?0xb0927b:0x957a66,0,1);poli([[A,ya,zf],[B,yb,zf],[B-.45*s,yb,zf],[A-.45*s,ya,zf]],'padat',C.tan,0,1)}
 for(let l=2;l<=3;l++){const w=l===2?3:3.6;kotak(xc-w,xc+w,y(l)-.1,y(l)+.25,z1,zf-.8,'padat',C.tan);kotak(xc-w,xc+w,y(l)+.25,y(l)+.95,zf-1.5,zf-.8,'pagar',0xb9c4a2);poli([[xc-w,y(l),zf-3],[xc+w,y(l),zf-3],[xc+w,y(l)+3,zf-3],[xc-w,y(l)+3,zf-3]],'kaca',0xffffff,[[0,0],[1.5,0],[1.5,.8],[0,.8]])}
 poli([[xc-3.6,y(3)+3,zf-2.9],[xc+3.6,y(3)+3,zf-2.9],[xc+3.6,y(3)+4.4,zf-2.9],[xc-3.6,y(3)+4.4,zf-2.9]],'anyam',0xffffff);
 kotak(xc-wa,xc+wa,yb-.3,yb,z1,zf,'padat',C.tan);gapura(xc,wa*2+.3,zm,zf,yb,top+7,1.1);
 kotak(X(1383),X(1477),LAB-.6,LAB-.25,z1+1,Z(1378),'padat',C.abuTua);KA.plafonKayu(X(1383)+.1,X(1477)-.1,z1+1.1,Z(1378)-.1,LAB-.615,5,3);for(const x of[X(1392),X(1468)]){kotak(x-.15,x+.15,0,LAB-.6,Z(1370),Z(1370)+.3,'padat',C.kolom,'ab');halang(x-.15,x+.15,Z(1370),Z(1370)+.3)}}
/* ---------- 2. Gedung Layanan Sehat Terpadu (klinik): 1 lantai ---------- */
const xt0=L=>L/2-4.2;
function klinik(){const x0=X(412),x1=X(729),z0=Z(1161),z1=Z(1304),zm=Z(1243),L=x1-x0,E=4.3;
 KA.tanda=21;kotak(x0,x1,0,E,z0,z1,'padat',0xd9d2c6,'b');halang(x0,x1,z0,z1);const F=sisi('S',z1,x0);F.q(5,L-10,0,E-.5,.04,'kaca',0xffffff,7);F.q(L-10,L-1,.9,E-.8,.04,'kaca',0xf4ead8,3);F.k(0,5,0,E,0,.15,'granit',0x9b8372,'b');for(const u of[xt0(L),L-xt0(L)])F.k(u-.9,u+.9,0,E,0,.2,'granit',0xa88b76,'b');KA.tanda=0;for(let i=0;i<=6;i++){const u=.4+i*(L-.8)/6;F.k(u-.26,u+.26,0,E,1.65,2.2,'padat',C.kolom,'ab');lampuDinding(F,u,2.1,2.2);const p=F.f(u,1.9);halang(p[0]-.3,p[0]+.3,p[1]-.3,p[1]+.3)}
 KA.tanda=21;const G=sisi('U',z0,x1);G.k(0,9,0,E-.3,0,.12,'granit',0x8a7268,'b');G.k(L-7,L,0,E-.3,0,.12,'granit',0x8a7268,'b');for(let i=0;i<6;i++)G.k(10.4+i*4.6,10.8+i*4.6,0,E-.25,0,.3,'padat',C.kolom,'ab');for(let i=0;i<5;i++)G.q(11+i*6,16+i*6,1.4,3.2,.03,'kaca',0xf4ead8,2);for(const[a,q]of[['T',x1],['B',x0]]){const W=sisi(a,q,a==='T'?z1:z0),w=z1-z0;W.q(1,8,1.4,3.2,.03,'kaca',0xf4ead8,3);W.k(w-9.5,w-.1,0,E-.3,0,.1,'granit',0x8a7268,'b');W.k(w-4.6,w-3.9,.1,E-.35,.1,.15,'roster',0xffffff,'b')}KA.tanda=0;
 atapMiring(sisi('S',z1,X(404)),0,X(733)-X(404),Z(1335)-z1,zm-z1,E,E+4.6,0,E,{masuk:.9,belakang:0x876a56,bahan:'genteng'});
 /* atap metal rendah di belakang */
 {const a=X(398),b=X(743),p=Z(1153),e=E+1.7,k=2.6,c=0x736c66;poli([[b,E,p],[a,E,p],[a+k,e,zm],[b-k,e,zm]],'atap',c);poli([[a,E,p],[a,E,zm],[a+k,e,zm]],'atap',c);poli([[b,E,zm],[b,E,p],[b-k,e,zm]],'atap',c);poli([[a,E-.3,p],[b,E-.3,p],[b,E-.3,zm],[a,E-.3,zm]],'padat',0x3f3935);kotak(a,b,E-.28,E+.02,p-.1,p,'padat',0xe2dfd8);for(const x of[a,b])kotak(x-.05,x+.05,E-.28,E+.02,p,zm,'padat',0xe2dfd8);for(const[x,s]of[[a+k,-1],[b-k,1]])poli([[x,E,zm],[x-s*k,E,zm],[x,e,zm]],'kayu',C.kayuTua,0,1)}
 const xc=X(569),zp=Z(1335)+.8;for(const s of[1,-1]){kotak(xc+s*3.6-.35,xc+s*3.6+.35,0,E+.3,zp-.9,zp-.2,'granit',0xa88b76,'ab');halang(xc+s*3.6-.35,xc+s*3.6+.35,zp-.9,zp-.2)}
 kotak(xc-4,xc+4,E+.2,E+1.1,zp-.5,zp-.2,'anyam',0xffffff);gapura(xc,8.6,zm+1,zp,E+1.1,E+5.2,1);
 kotak(X(523),X(615),E-.3,E,Z(1330),Z(1381),'padat',C.abuTua);KA.plafonKayu(X(523)+.1,X(615)-.1,Z(1330)+.1,Z(1381)-.1,E-.315,5,3);for(const x of[X(531),X(607)]){kotak(x-.15,x+.15,0,E-.3,Z(1374),Z(1374)+.3,'padat',C.kolom,'ab');halang(x-.15,x+.15,Z(1374),Z(1374)+.3)}}

/* ---------- 4. Masjid ---------- */
function masjid(){const x0=X(906),x1=X(1085),z0=Z(1032),z1=Z(1132),E=4.6,xc=X(995),zc=Z(1082),q=.18;
 kotak(X(898),X(1092),.1,q+.12,Z(1026),Z(1140),'padat',C.abu,'b');
 for(const[F,L]of[[sisi('S',z1,x0),x1-x0],[sisi('U',z0,x1),x1-x0],[sisi('T',x1,z1),z1-z0],[sisi('B',x0,z0),z1-z0]]){const n=Math.round(L/5.8),b=L/n;F.k(0,L,E-1.15,E-.1,-.35,-.08,'granit',0xb59b86);for(let i=0;i<=n;i++){const u=Math.min(L-.25,Math.max(.25,i*b));F.k(u-.2,u+.2,.2,E,-.45,.03,'padat',C.kolom,'ab');F.k(u-.27,u+.27,.45,E-.45,-.4,-.02,'padat',0x5f554d,'');lampuDinding(F,u,2.2,.03);const p=F.f(u,-.2);halang(p[0]-.3,p[0]+.3,p[1]-.3,p[1]+.3)}}
 /* ruang salat berdinding kaca dengan deret lengkung */
 const a=x0+2.6,b=x1-2.6,c=z0+1.6,d=z1-2.6;tanda(41,()=>kotak(a,b,.2,E-.2,c,d,'gelap',0x383c3b,'ab'));halang(a,b,c,d);KA.MASJID={a,b,c,d,E};
 for(const[F,L]of[[sisi('S',d,a),b-a],[sisi('U',c,b),b-a],[sisi('T',b,d),d-c],[sisi('B',a,c),d-c]]){const n=Math.round(L/3.7),w=L/n;for(let i=0;i<n;i++){lengkung(F,i*w,w,.2,E-.2,.32);for(const t of[.18,.5,.82])F.k(i*w+w*t-.025,i*w+w*t+.025,.2,E-.2,0,.05,'padat',0x23201e,'ab')}F.k(0,L,2.55,2.61,0,.05,'padat',0x23201e)}
 for(const[p,r]of[[X(900),X(912)],[X(1078),X(1092)]]){kotak(p,r,.2,2.4,Z(1090),Z(1126),'granit',0x9d8471,'b');halang(p,r,Z(1090),Z(1126))}
 /* atap limas landai dan drum lonjong berlapis anyaman */
 const o=[X(902),X(1088),Z(1028),Z(1138)],i=[xc-7.2,xc+7.2,zc-4.6,zc+4.6],y1=E+1;kotak(o[0],o[1],E-.1,E+.12,o[2],o[3],'padat',0xd8d5ce,'a');KA.plafonKayu(o[0]+.1,o[1]-.1,o[2]+.1,o[3]-.1,E-.115,8,4);const r=(...p)=>poli(p,'atap',0x8d847b);
 r([o[0],E+.12,o[3]],[o[1],E+.12,o[3]],[i[1],y1,i[3]],[i[0],y1,i[3]]);r([o[1],E+.12,o[2]],[o[0],E+.12,o[2]],[i[0],y1,i[2]],[i[1],y1,i[2]]);r([o[1],E+.12,o[3]],[o[1],E+.12,o[2]],[i[1],y1,i[2]],[i[1],y1,i[3]]);r([o[0],E+.12,o[2]],[o[0],E+.12,o[3]],[i[0],y1,i[3]],[i[0],y1,i[2]]);
 poli([[i[0],y1,i[3]],[i[1],y1,i[3]],[i[1],y1,i[2]],[i[0],y1,i[2]]],'atap',0x8d847b);
 tabung(xc,zc,7.1,4.9,E+.3,E+3.1,'anyam',0xfff8ec,{seg:36,atas:false,dua:1});for(let k=0;k<18;k++){const t=k/18*6.283,px=xc+Math.sin(t)*7.14,pz=zc+Math.cos(t)*4.94;batang([px,E+.4,pz],[px,E+3.15,pz],.09,'padat',C.kolom)}tabung(xc,zc,7.16,4.96,E+3.05,E+3.17,'padat',C.kolom,{seg:36,atas:false,dua:1});tabung(xc,zc,6.6,4.4,E+1,E+2.2,'atap',0x8d847b,{seg:36,r2:0});for(let k=0;k<18;k++){const t=k/18*6.283;batang([xc+Math.sin(t)*7.1,E+3,zc+Math.cos(t)*4.9],[xc,E+3.4,zc],.12,'padat',C.kolom)}
 /* menara */
 const mx=X(1112),mz=Z(1118);kotak(mx-1.1,mx-.75,0,13.4,mz-.6,mz+.6,'padat',C.kolom,'b');kotak(mx+.75,mx+1.1,0,13.4,mz-.6,mz+.6,'padat',C.kolom,'b');kotak(mx-.75,mx+.75,1,13,mz-.35,mz+.35,'padat',0xb5ada3);halang(mx-1.1,mx+1.1,mz-.6,mz+.6);
 tulis([['الله','#4a3a2c',430,270]],mx,11.4,mz+.37,2.2,0,{h:560,font:'"Traditional Arabic","Noto Naskh Arabic",serif'});tulis([['الله','#4a3a2c',430,270]],mx,11.4,mz-.37,2.2,Math.PI,{h:560,font:'"Traditional Arabic","Noto Naskh Arabic",serif'})}
/* lengkung runcing bertumpuk: dinding berlubang di depan dan rusuk lebih kecil di belakangnya */
function lengkung(F,u,w,y0,y1,d){const m=u+w/2,ys=y0+1.75,busur=(r,yt)=>{const H=yt-ys,c=Math.max(0,(H*H-r*r)/(2*r)),R=r+c;return[0,.16,.34,.52,.7,.86,1].map(t=>[r*(1-t),ys+Math.sqrt(Math.max(0,R*R-Math.pow(r*(1-t)+c,2)))])},r=w/2-.17,A=busur(r,y1-.12),B=busur(r-.24,y1-.45);
 const isi=(P,atas,e,c)=>{for(let i=0;i<P.length-1;i++){const[a,p]=P[i],[b,q]=P[i+1],[s,x]=atas(i),[t,y]=atas(i+1);F.p([[m-a,p,e],[m-b,q,e],[m-t,y,e],[m-s,x,e]],'padat',c);F.p([[m+b,q,e],[m+a,p,e],[m+s,x,e],[m+t,y,e]],'padat',c)}};
 F.k(u,m-r,y0,ys,d-.3,d,'padat',0x96918b,'ab');F.k(m+r,u+w,y0,ys,d-.3,d,'padat',0x96918b,'ab');F.q(u,m-r,ys,y1,d,'padat',0x8b8680);F.q(m+r,u+w,ys,y1,d,'padat',0x8b8680);isi(A,i=>[A[i][0],y1],d,0x8b8680);
 /* rusuk dalam */isi(B,i=>A[i],d-.12,0xa9a49d);for(const s of[-1,1])F.q(Math.min(m+s*r,m+s*(r-.24)),Math.max(m+s*r,m+s*(r-.24)),y0,ys,d-.12,'padat',0xa9a49d)}

/* ---------- 14. Ruang ME dan pos jaga ---------- */
function me(){const a=X(405),b=X(543),c=X(580);tanda(141,()=>{kotak(a,b,0,4.2,Z(207),Z(283),'beton',0x9b8579,'b');kotak(b,c,0,3.4,Z(207),Z(246),'beton',0x9b8579,'b')});kotak(a-.1,b+.1,4.2,4.45,Z(207)-.1,Z(283)+.1,'padat',C.kolom);halang(a,b,Z(207),Z(283));halang(b,c,Z(207),Z(246));const F=sisi('S',Z(283),a);KA.tanda=141;for(let i=0;i<3;i++)F.k(2+i*5,5.4+i*5,0,3,0,.08,'padat',C.abuTua,'b');KA.tanda=0}
KA.TINGGI={1:[0,4.5,8.5,12.5],2:[0,4.3],3:[0,11],4:[0,4.4],5:YL,6:YL,7:YL.slice(0,4),8:deret(8,n=>LAB+(n-2)*3.5),9:deret(5,n=>LAB+(n-2)*3.5),14:[0,4.2]};
KA.gedung=()=>{KA.pintuLuar();asramaPutri();asramaPutra();osce();labKelas();perpustakaan();serbaguna();administrasi();klinik();masjid();me()};
/* keterangan: jumlah lantai dan luas dari legenda masterplan hal. 12 dan 48 */
KA.DATA=[
 {n:1,t:'Gedung Dosen dan Administrasi',i:'3 lantai · 2.596 m²',p:[X(1430),20,Z(1260)],d:[X(1262),Z(1408),-.94]},
 {n:2,t:'Gedung Layanan Sehat Terpadu',i:'Klinik · 1 lantai · 903 m²',p:[X(569),12,Z(1260)],d:[X(735),Z(1408),.94]},
 {n:3,t:'Gedung Serbaguna',i:'1 lantai · 805 m² · 572 orang',p:[X(1431),23.5,Z(941)],d:[X(1225),Z(1092),-.97]},
 {n:4,t:'Masjid',i:'1 lantai · 250 m²',p:[X(995),10,Z(1082)],d:[X(975),Z(1235),0]},
 {n:5,t:'Gedung Laboratorium dan Kelas Terpadu',i:'6 lantai · 11.110 m² · lantai 1: parkir motor, ruang HIMA/BEM',p:[X(1480),32,Z(500)],d:[X(1212),Z(790),-.75]},
 {n:6,t:'Gedung OSCE dan Laboratorium Terpadu',i:'6 lantai · 5.538 m² · lantai 1: kantin',p:[X(960),32,Z(430)],d:[X(880),Z(655),-.25]},
 {n:7,t:'Perpustakaan',i:'3 lantai · 771 m² termasuk tangga besar',p:[X(1087),15,Z(588)],d:[X(895),Z(662),-1.15]},
 {n:8,t:'Asrama Putri',i:'8 lantai · 12.200 m² · 784 mahasiswa',p:[X(500),38,Z(490)],d:[X(770),Z(838),.73]},
 {n:9,t:'Asrama Putra',i:'5 lantai · 5.130 m² · 224 mahasiswa',p:[X(569),26,Z(960)],d:[X(700),Z(1092),.35]},
 {n:10,t:'Lapangan Basket',i:'',p:[X(637),5,Z(680)],d:[X(637),Z(806),0]},
 {n:11,t:'Lapangan Voli',i:'',p:[X(1338),5,Z(680)],d:[X(1338),Z(806),0]},
 {n:12,t:'Lapangan Mini Soccer',i:'',p:[X(995),7,Z(838)],d:[X(995),Z(990),0]},
 {n:13,t:'Lapangan Upacara',i:'',p:[X(995),4,Z(1240)],d:[X(995),Z(1385),0]},
 {n:14,t:'Ruang ME',i:'Mekanikal dan elektrikal',p:[X(474),7,Z(245)],d:[X(474),Z(312),0]}];
})();
