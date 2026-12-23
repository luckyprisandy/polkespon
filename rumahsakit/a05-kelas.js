/* AVATAR Virtual Hospital · A05.3 — Lantai 5 sisi selatan: virtual classroom dan debriefing di sayap timur, IPE Center dan galeri anatomi di sayap barat.
   Isinya masuk ke zona sayap yang dibuat a05-lantai5.js dan a05-osce.js. Model organ: BodyParts3D (c) DBCLS, CC BY 4.0 (a05-organ.js). */
(function(){
const VH=window.VH;VH.mulaiLantai(5);
const {W,L0:c,papan,pot,N,Alat,layar,kursiTamu}=VH.ALAT,{titik,halang,lemari,lis,PUTIH,ABU,HITAM,GELAP,KROM}=VH.ALAT2,PI=Math.PI;
const {X0,X1,Z1,KS,tanda,pelat,mejaLatih}=VH.ALAT5,kelasTanda=(B,r,ar,x,y,z,w,h)=>papan(B,r,ar,x,y,z,w,h,'tanda12');
const KARTU=i=>[i*256,0,255,255],LAYAR_KELAS=[0,260,520,292],LAYAR_REFLEKSI=[524,260,500,292],LAYAR_IPE=[0,556,520,292],PERAN=i=>[524+i%3*167,556+Math.floor(i/3)*97,164,94],NAMA=i=>[524+i%2*252,752+Math.floor(i/2)*66,248,62],SUMBER=[0,852,520,56];
const JURUSAN=[0x2f62a8,0x96305c,0x17807f,0x5c3e8e,0x3f8f4a,0xb0702a];
/* layar lebar berbingkai pada dinding */
function layarBesar(B,r,ar,x,y,z,w,h){const u=ar==='s'||ar==='u',t=ar==='s'||ar==='t'?.05:-.05;u?B.kotak(x-w/2-.06,x+w/2+.06,y-h/2-.06,y+h/2+.06,Math.min(z,z+t),Math.max(z,z+t),HITAM):B.kotak(Math.min(x,x+t),Math.max(x,x+t),y-h/2-.06,y+h/2+.06,z-w/2-.06,z+w/2+.06,HITAM);kelasTanda(B,r,ar,x-(u?0:t*.25),y,z-(u?t*.25:0),w,h)}
/* kursi rapat, menghadap arah putar ry */
function kursi(B,x,z,ry,col){const A=new Alat(B,x,z,ry);A.bintang(0,0,.27);A.s(0,.25,0,.026,.34,N.logam,Object.assign({seg:8},KROM));A.b(0,.455,0,.48,.08,.46,col,{r:.035});A.b(0,.76,-.23,.46,.44,.06,col,{r:.028,rx:-.12});A.b(0,.53,-.225,.08,.2,.03,GELAP,{r:.012})}
/* headset VR dengan tali kepala dan dua pengendali; y dari lantai */
function headset(B,x,y,z,ry){const A=new Alat(B,x,z,ry,c+y);A.b(0,.055,.04,.19,.105,.09,PUTIH,{r:.035});A.b(0,.055,.088,.165,.08,.012,0x4a5558,{r:.005});for(const s of[-1,1])A.p([[s*.09,.06,.02],[s*.1,.06,-.06],[s*.06,.07,-.14],[0,.075,-.155]],.011,0x59656a,{n:7});for(const s of[-1,1]){A.l(s*.17,.028,.04,[[.028,0],[.034,.004],[.034,.012],[.028,.014]],PUTIH,{seg:12});A.b(s*.17,.018,-.03,.028,.03,.09,PUTIH,{r:.012})}}

/* ---- timur: x 24,52..37,4 ---- */
function isiTimur(B,dd,nyala){const xB=32;dd(xB,xB+.12,KS+.12,Z1);B.halang(xB-.1,xB+.22,KS,Z1);tanda(B,pelat(5),'s',27.3,2.98,KS-.03,1.55,.54);tanda(B,pelat(6),'s',33.9,2.98,KS-.03,1.55,.54);
 /* virtual classroom: tiga baris meja menghadap layar di dinding timur */
 lis(B,24.52,xB,Z1-.04,Z1,0xb9d8d2);for(let i=0;i<3;i++)for(const z of[5.05,8.35]){const x=25.25+i*1.6;mejaLatih(B,x+.68,z,2.3,.6,PI/2);for(const q of[-.75,0,.75]){kursiTamu(B,x,z+q,'b',[W.tealM,0x4f7fa8,W.tealM][i]);headset(B,x+.72,.77,z+q,-PI/2)}B.halang(x-.25,x+.3,z-1.1,z+1.1)}
 layarBesar(B,LAYAR_KELAS,'t',xB-.03,1.95,6.7,3.4,1.91);B.kotak(xB-.05,xB,.85,2.45,3.05,4.55,W.kayuM,{gain:1.3});kelasTanda(B,KARTU(2),'t',xB-.06,1.65,3.8,1.4,1.4);
 {const A=new Alat(B,30.95,9.1);A.b(0,.52,0,.55,1.0,.6,W.kayuM,{r:.02});A.e(0,1.04,0,.65,.035,.7,0xeae6da,{r:.01});halang(A,B,-.35,.35,-.38,.38);layar(B,30.95,9.1,'b',1.06)}
 for(const x of[25.8,28.4,31])for(const z of[4.6,8])nyala(x,z);
 /* debriefing: meja bundar enam kursi */
 const mx=34.9,mz=6.1;{const A=new Alat(B,mx,mz);A.l(0,.0,0,[[0,0],[.42,0],[.42,.03],[.1,.06],[.08,.7],[.3,.73],[0,.74]],GELAP,{seg:18});A.l(0,.73,0,[[0,0],[.98,0],[1.0,.015],[1.0,.035],[.98,.045],[0,.045]],0xc68a55,{seg:32});A.b(0,.785,0,.2,.03,.2,HITAM,{r:.013});for(let i=0;i<6;i++){const a=i*PI/3+PI/6,s=Math.sin(a),k=Math.cos(a);A.e(s*.68,.782,k*.68,.21,.008,.29,0xffffff,{r:.002,ry:a});A.l(s*.72+k*.22,.776,k*.72-s*.22,[[0,0],[.032,0],[.036,.1],[.032,.1],[.028,.01]],0xdcecf0,{seg:10});kursi(B,mx+s*1.42,mz+k*1.42,a+PI,0xc9853a)}}B.halang(mx-1.05,mx+1.05,mz-1.05,mz+1.05);
 layarBesar(B,LAYAR_REFLEKSI,'s',mx,2.22,Z1-.01,3.1,1.81);lis(B,xB+.12,X1,Z1-.04,Z1,0xe9c9a0);pot(B,36.8,9.2,.8);{const A=new Alat(B,32.7,9.35);A.s(0,.75,0,.018,1.5,ABU,{seg:8});A.bintang(0,0,.26);A.b(0,1.55,0,.13,.09,.16,HITAM,{r:.02});A.s(0,1.55,-.1,.032,.05,0x4a5558,{rx:PI/2,seg:12});halang(A,B,-.25,.25,-.25,.25)}for(const x of[33.6,36.2])for(const z of[4.4,7.8])nyala(x,z)}

/* ---- barat: x -37,4..-25,92 ---- */
/* geometri organ dari a05-organ.js: satu per bagian, sisi terpanjang = 1, berpusat di alas */
const baca=(b,T)=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new T(a.buffer)};
const organ=k=>VH.ORGAN[k].b.map(([n,w,p,f],i)=>[VH.geo('organ-'+k+i,()=>{const q=baca(p,Uint16Array),u=VH.ORGAN[k].u,P=new Float32Array(q.length);for(let j=0;j<q.length;j++)P[j]=q[j]/65535-(j%3===1?0:u[j%3]/2);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex([...baca(f,Uint16Array)]);g.computeVertexNormals();return g}),parseInt(w.slice(1),16)]);
/* alas pamer bundar; ar = arah hadap pelat nama */
const PUTAR={s:PI,b:PI/2,t:-PI/2,u:0};
function pamer(B,k,i,x,z,ar,t){const A=new Alat(B,x,z,PUTAR[ar]);A.l(0,0,0,[[0,0],[.4,0],[.42,.03],[.36,.08],[.34,.9],[.38,.95],[.38,1.0],[0,1.0]],PUTIH,{seg:24});A.l(0,1.0,0,[[.34,0],[.34,.012],[0,.012]],0x1c3438,{seg:24});A.s(0,1.06,0,.016,.12,N.logam,Object.assign({seg:8},KROM));A.b(0,.72,.4,.7,.2,.05,0x14343a,{r:.01});{const p=titik(A,0,0,.43);kelasTanda(B,NAMA(i),ar,p.x,c+.72,p.z,.66,.165)}
 for(const[g,w]of organ(k))A.m(g,0,1.1,0,t,t,t,w);B.halang(x-.45,x+.45,z-.45,z+.45)}
const ORGAN=[['jantung',-35.1,6.5,'s',.62,'jantung.html','Jantung'],['paru',-36.5,8.7,'s',.78,'respirasi.html','Respirasi'],['digesti',-34.2,9.1,'s',.95,'digesti.html','Sistem digesti'],['ginjal',-32.9,8.7,'s',.78,'ginjal.html','Uro-genital dan ginjal'],['otak',-36.6,5.4,'b',.52,'endokrin.html','Sistem endokrin']];
function isiBarat(B,dd,nyala){const xB=-32;dd(xB,xB+.12,KS+.12,Z1);B.halang(xB-.1,xB+.22,KS,Z1);tanda(B,pelat(7),'s',-29,2.98,KS-.03,1.55,.54);tanda(B,pelat(8),'s',-34.1,2.98,KS-.03,1.55,.54);
 /* IPE Center: meja segi enam, satu sisi untuk tiap jurusan */
 const mx=-28.9,mz=6.2;{const A=new Alat(B,mx,mz);A.s(0,.36,0,.32,.7,PUTIH,{seg:6});A.s(0,.745,0,1.22,.05,0xeae6da,{seg:6});A.l(0,.77,0,[[.3,0],[.3,.006],[0,.006]],0x2f62a8,{seg:24});A.b(0,.79,0,.16,.035,.16,HITAM,{r:.013});
  for(let i=0;i<6;i++){const a=i*PI/3+PI/6,s=Math.sin(a),k=Math.cos(a);A.e(s*.78,.775,k*.78,.72,.008,.36,JURUSAN[i],{r:.002,ry:a});A.e(s*.72-k*.12,.785,k*.72+s*.12,.21,.008,.27,0xffffff,{r:.002,ry:a});A.e(s*.72+k*.2,.787,k*.72-s*.2,.17,.012,.24,GELAP,{r:.004,ry:a});kursi(B,mx+s*1.62,mz+k*1.62,a+PI,JURUSAN[i])}}B.halang(mx-1.15,mx+1.15,mz-1.15,mz+1.15);
 layarBesar(B,LAYAR_IPE,'s',mx,2.25,Z1-.01,3.4,1.91);lis(B,xB+.12,-25.92,Z1-.04,Z1,0xa9c4e0);
 /* dinding barat: enam kartu peran di atas papan catatan */
 B.kotak(xB+.12,xB+.16,1.0,2.6,4.3,8.1,W.kayuM,{gain:1.3});B.kotak(xB+.16,xB+.175,1.08,2.52,4.38,8.02,0xf6f7f4,{gain:1.2});for(let i=0;i<6;i++){const z=7.4-i%3*1.2,y=i<3?2.28:1.58;kelasTanda(B,PERAN(i),'b',xB+.185,y,z,.7,.4);for(let j=0;j<2;j++)B.kotak(xB+.175,xB+.182,y-.48+j*.0,y-.27,z-.33+j*.36,z-.05+j*.36,[0xffe88a,0xbfe3f0][j],{gain:1.2})}
 lemari(B,-25.94,7.6,'t',1.8);for(const x of[-30.4,-27.4])for(const z of[4.4,7.8])nyala(x,z);
 /* galeri anatomi */
 ORGAN.forEach(([k,x,z,ar,t],i)=>pamer(B,k,i,x,z,ar,t));for(const[i,z]of[[0,4.2],[1,6.4]]){B.kotak(xB-.05,xB,.85,2.65,z-.9,z+.9,W.kayuM,{gain:1.3});kelasTanda(B,KARTU(i),'t',xB-.06,1.75,z,1.7,1.7)}
 lis(B,-X1,xB,Z1-.04,Z1,0xb9d3cf);kelasTanda(B,SUMBER,'s',-34.7,2.75,Z1-.03,3.7,.4);for(const x of[-36.2,-33.4])for(const z of[4.2,6.4,8.6])nyala(x,z)}
Object.assign(VH.ALAT5,{isiTimur,isiBarat});

const KL=[24.4,32.05,KS,10],DB=[32.05,37.5,KS,10],IP=[-31.95,-25.8,KS,10],ket=(t,p,u,q)=>({t,p,u,q});
VH.selesaiLantai(5,{
 tinggi:(x,z)=>{const a=Math.abs(x);return a>24.4&&a<37.5&&z>=2.4&&z<10?c:0},
 papan:[{f:'dosen.html',t:'Dasbor dosen',p:[31.95,1.65,3.8],u:[.3,1.5,1.5]},{f:'journey.html',t:'AVATAR Human Journey',p:[-32.05,1.75,4.2],u:[.3,1.8,1.8]},{f:'bankdata.html',t:'Bank data model 3D',p:[-32.05,1.75,6.4],u:[.3,1.8,1.8]},
  ...ORGAN.map(([k,x,z,ar,t,f,n])=>({f,t:n,p:[x,1.2,z],u:[.9,1.9,.9]}))],
 ket:[ket('Layar kelas: dosen memulai kelas dari dasbor, lalu peserta bergabung dengan kode ruang.',[31.95,1.95,6.7],[.3,2,3.5],KL),...[0,1,2].map(i=>ket('Headset VR: setiap peserta memakai headset sendiri dan melihat model yang sama dengan dosen.',[25.95+i*1.6,1,6.7],[.7,.5,5.8],KL)),
  ket('Debriefing: setelah simulasi, peserta membahas perasaan, tindakan, dan rencana perbaikan tanpa saling menyalahkan.',[34.9,.95,6.1],[2.2,.5,2.2],DB),ket('Tiga langkah debriefing: reaksi, analisis, lalu rangkuman.',[34.9,2.22,9.85],[3.2,1.9,.3],DB),
  ket('Meja IPE: enam jurusan duduk bersama dan menyusun satu rencana untuk pasien yang sama.',[-28.9,.95,6.2],[2.5,.5,2.5],IP),ket('Contoh kasus: ibu hamil dengan kadar Hb rendah. Setiap jurusan menyumbang peran yang berbeda.',[-28.9,2.25,9.85],[3.5,2,.3],IP),ket('Papan peran: setiap jurusan menempelkan temuan dan usulnya di sini.',[-31.8,1.8,6.2],[.3,1.7,3.9],IP)]});
})();
