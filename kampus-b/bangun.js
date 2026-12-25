/* AVATAR · Kampus B — penyusun geometri dan tekstur.
   Satuan 1 = 1 meter. +X ke kanan denah (timur laut), +Z ke Jl. Dr. Soedarso (tenggara), Y ke atas.
   Letak benda ditulis dalam piksel denah masterplan 27.10.2026 (hal. 33-37), lalu diubah ke meter oleh X() dan Z().
   Skala 0,163 m per piksel diturunkan dari jarak kolom 8 m, dan sudah dicocokkan dengan citra satelit. */
(function(){
const KB=window.KB={},SK=.163;
const X=KB.X=p=>(p-1275)*SK,Z=KB.Z=p=>(p-800)*SK;
const lin=KB.lin=c=>new THREE.Color(c).convertSRGBToLinear();
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- tekstur, digambar langsung di browser ---------- */
let benih=7;const acak=KB.acak=()=>(benih=(benih*16807)%2147483647)/2147483647;
function kanvas(w,h,gambar,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;gambar(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(o.ulang!==false)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
KB.kanvas=kanvas;
/* anyaman bidai bermotif belah ketupat, warna kayu lembut */
const anyaman=(g,x0,y0,l,t)=>{g.fillStyle='#93714f';g.fillRect(x0,y0,l,t);for(let y=0;y<t;y+=5)for(let x=0;x<l;x+=5){const a=Math.abs(x%80-40)+Math.abs(y%80-40),b=(a/9|0)%4;if(b===1)continue;g.fillStyle=b===3?'#dcc4a0':(x+y)%2?'#ccab85':'#c19f7a';g.fillRect(x0+x,y0+y,Math.min(4.4,l-x),4.4)}};
const dasar=(g,w,h,c)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
const bintik=(g,w,h,n,a,s=2)=>{for(let i=0;i<n;i++){const v=acak()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${acak()*a})`;g.fillRect(acak()*w,acak()*h,s+acak()*s,s+acak()*s)}};
const T={
 /* atap gelombang: alur searah kemiringan */
 atap:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#f1efec');for(let i=0;i<16;i++){const x=i*16,l=g.createLinearGradient(x,0,x+16,0);l.addColorStop(0,'#c9c5c0');l.addColorStop(.3,'#fff');l.addColorStop(.8,'#e4e1dd');l.addColorStop(1,'#bdb8b2');g.fillStyle=l;g.fillRect(x,0,16,h);g.fillStyle='#4c4641';g.fillRect(x,0,2.4,h)}bintik(g,w,h,500,.04)}),
 /* papan halus: tritisan, kolom berlapis kayu terang, dan panel kecil */
 susur:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#f4f1ec');for(let i=0;i<150;i++){g.fillStyle=`rgba(${acak()<.6?'110,84,62':'255,255,250'},${.04+acak()*.1})`;const x=acak()*w;g.fillRect(x,acak()*h,1+acak()*2,40+acak()*150)}g.fillStyle='rgba(70,52,40,.42)';for(let i=0;i<8;i++)g.fillRect(i*32,0,1.6,h)}),
 /* pagar jala kawat di tepi luar gedung akademik */
 jala:kanvas(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(205,208,210,.34)';g.fillRect(0,0,w,h);g.strokeStyle='rgba(66,68,72,.85)';g.lineWidth=2.2;for(let i=-4;i<8;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+128,128);g.moveTo(i*32+128,0);g.lineTo(i*32,128);g.stroke()}}),
 kayu:kanvas(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const v=205+acak()*45|0;dasarStrip(g,i*32,v,h);g.fillStyle='rgba(30,15,5,.55)';g.fillRect(i*32,0,3,h)}bintik(g,w,h,900,.06)}),
 /* satu bentang jendela: kaca di tengah, kusen gelap, dinding di atas dan bawah */
 jendela:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#efe6da');bintik(g,w,h,500,.03,3);g.fillStyle='rgba(90,74,64,.4)';g.fillRect(0,92,w,2);g.fillStyle='#cdb3ac';g.fillRect(0,94,62,h);g.fillStyle='rgba(60,46,40,.55)';g.fillRect(0,94,2,h);g.fillRect(61,94,2,h);g.fillStyle='#1b1a19';g.fillRect(66,196,440,196);const l=g.createLinearGradient(0,204,0,384);l.addColorStop(0,'#e3e6d2');l.addColorStop(1,'#b9c2ab');g.fillStyle=l;for(let i=0;i<6;i++)g.fillRect(74+i*72,205,63,178);g.fillStyle='rgba(90,100,90,.22)';for(let i=0;i<6;i++)g.fillRect(74+i*72,205,63,34);g.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<6;i+=2){g.beginPath();g.moveTo(76+i*72,350);g.lineTo(122+i*72,208);g.lineTo(134+i*72,208);g.lineTo(84+i*72,380);g.fill()}}),
 /* pintu kaca balkon kamar asrama */
 pintu:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#d3cfcb');g.fillStyle='#8d776a';g.fillRect(0,0,w,150);g.fillStyle='rgba(45,36,32,.6)';g.fillRect(0,149,w,3);g.fillStyle='#1b1a19';g.fillRect(96,170,340,182);g.fillRect(96,170,128,342);const l=g.createLinearGradient(0,176,0,512);l.addColorStop(0,'#a7acac');l.addColorStop(1,'#7c8384');g.fillStyle=l;g.fillRect(107,181,48,320);g.fillRect(165,181,48,320);for(let i=0;i<3;i++)g.fillRect(234+i*66,181,56,160);g.fillStyle='rgba(255,255,255,.16)';for(const x of[107,234,366]){g.beginPath();g.moveTo(x,320);g.lineTo(x+40,184);g.lineTo(x+48,184);g.lineTo(x+4,338);g.fill()}}),
 kaca:kanvas(256,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#d9d1b8');l.addColorStop(.35,'#c3b797');l.addColorStop(1,'#93876c');g.fillStyle=l;g.fillRect(0,0,w,h);/* bayangan dinding batu dan kolom di balik kaca */g.fillStyle='rgba(92,78,60,.28)';for(let y=110;y<h;y+=18)for(let x=-(y%36);x<w;x+=46)g.strokeStyle='rgba(80,66,50,.13)',g.strokeRect(x,y,46,18);g.fillRect(150,40,26,h);g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(0,190);g.lineTo(150,0);g.lineTo(200,0);g.lineTo(0,250);g.fill();g.fillStyle='#3a3632';for(let i=0;i<4;i++)g.fillRect(i*64,0,3,h);g.fillRect(0,0,w,4);g.fillRect(0,90,w,3)}),
 beton:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#ececec');bintik(g,w,h,2200,.06,3);g.fillStyle='rgba(40,40,40,.5)';for(const x of[0,46,120,168])g.fillRect(x,0,2,h);for(const[x,y,l]of[[0,60,46],[46,150,74],[120,30,48],[168,110,88],[120,205,48],[0,190,46]])g.fillRect(x,y,l,2)}),
 batu:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#8c8883');for(let y=0;y<h;y+=32)for(let x=-(acak()*30);x<w;){const l=34+acak()*50,v=165+acak()*75|0;g.fillStyle=`rgb(${v},${v-4},${v-9})`;g.fillRect(x+2,y+2,l-3,29);x+=l}bintik(g,w,h,1600,.08,3)}),
 paving:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#7d8468');for(let y=0,b=0;y<h;y+=32,b++)for(let x=(b%2)*-24;x<w;x+=48){const v=205+acak()*40|0;g.fillStyle=`rgb(${v},${v-5},${v-14})`;g.fillRect(x+2,y+2,45,29)}bintik(g,w,h,3000,.07,3)}),
 aspal:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#e2e2e2');bintik(g,w,h,6000,.16,1.5)}),
 rumput:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#dfe6cf');for(let i=0;i<9000;i++){const v=150+acak()*105|0;g.strokeStyle=`rgba(${v-20},${v},${v-70},.5)`;const x=acak()*w,y=acak()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+acak()*6-3,y-3-acak()*7);g.stroke()}}),
 /* grass block pada tempat parkir */
 blok:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#9fb77e');for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=205+acak()*30|0;g.strokeStyle=`rgb(${v},${v},${v-12})`;g.lineWidth=7;g.strokeRect(x*32+3,y*32+3,26,26)}}),
 /* anyaman bidai: belah ketupat bertingkat */
 anyam:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#a98a63');for(let y=0;y<64;y++)for(let x=0;x<64;x++){const a=Math.abs((x%32)-15.5)+Math.abs((y%32)-15.5);if((a|0)%6<3)continue;g.fillStyle=(x+y)%2?'#f0dfc0':'#e2cba4';g.fillRect(x*4,y*4,4,4)}}),
 dek:kanvas(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const v=205+acak()*40|0;g.fillStyle=`rgb(${v},${v-8},${v-18})`;g.fillRect(0,i*32,w,30);g.fillStyle='#5a4630';g.fillRect(0,i*32+30,w,2)}}),
 pagar:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#5f7538');for(let i=0;i<2600;i++){const v=105+acak()*115|0;g.fillStyle=`rgb(${v*.76|0},${v*.95|0},${v*.42|0})`;g.beginPath();g.ellipse(acak()*w,acak()*h,2.5+acak()*3,6+acak()*7,acak()*1.2-.6,0,7);g.fill()}}),
  /* muka lantai 2 rektorat dan administrasi, satu bentang 4 m: anyaman, panel, jendela tinggi, sirip */
 sirip:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#e6e3df');for(let i=0;i<70;i++){g.fillStyle=`rgba(120,108,96,${acak()*.08})`;g.fillRect(232+acak()*280,0,2+acak()*4,h)}g.fillStyle='#8c8d90';g.fillRect(236,150,268,90);const q=g.createLinearGradient(0,250,0,390);q.addColorStop(0,'#5f605e');q.addColorStop(1,'#83847f');g.fillStyle=q;g.fillRect(236,252,268,136);g.fillStyle='#262321';for(const y of[148,238,250,386])g.fillRect(236,y,268,4);g.fillRect(369,252,4,136);g.fillStyle='rgba(60,56,52,.4)';g.fillRect(368,0,3,150);g.fillRect(368,390,3,122);anyaman(g,8,0,84,h);anyaman(g,144,0,84,h);g.fillStyle='#dfddda';g.fillRect(96,0,44,h);g.fillStyle='#332e2b';for(const x of[4,92,102,118,134,142,228,504])g.fillRect(x,0,3,h)}),
 /* muka selatan lantai 2: anyaman penuh dengan pita kaca di atas dan bawah */
 anyamS:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#e3e1dd');for(let i=0;i<60;i++){g.fillStyle=`rgba(120,110,100,${acak()*.08})`;g.fillRect(acak()*w,0,2+acak()*5,h)}anyaman(g,92,70,372,372);g.strokeStyle='#3f342a';g.lineWidth=3;g.strokeRect(92,70,372,372);g.fillStyle='#3f342a';g.fillRect(92,194,372,3);g.fillRect(92,318,372,3);g.fillStyle='#6c6865';g.fillRect(4,0,40,h);g.fillStyle='#2a2725';for(const x of[2,16,30,44])g.fillRect(x,0,3,h)}),
 /* lantai 3: panel kelabu di atas, kaca gelap di bawah */
 klere:kanvas(256,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,120);q.addColorStop(0,'#9d9d9f');q.addColorStop(.5,'#c2c2c4');q.addColorStop(1,'#cfcfd0');dasar(g,w,h,'#d5d4d3');g.fillStyle=q;g.fillRect(8,8,240,112);g.strokeStyle='#3b3633';g.lineWidth=2;g.strokeRect(8,8,240,112);g.fillStyle='#e4e3e1';g.fillRect(0,122,w,10);g.fillStyle='#2a2725';g.fillRect(0,120,w,2);g.fillRect(0,132,w,124);const l=g.createLinearGradient(0,132,0,256);l.addColorStop(0,'#6b6b67');l.addColorStop(1,'#8a8a84');g.fillStyle=l;for(let i=0;i<4;i++)g.fillRect(2+i*64,136,61,120)}),
 /* inti tangga akademik: panel besar berselang dengan celah jendela tegak */
 menara:kanvas(512,1024,(g,w,h)=>{dasar(g,w,h,'#ece6e3');bintik(g,w,h,2500,.035,3);const C=[[96,300],[180,420],[60,330],[230,440]];for(let r=0;r<4;r++){const y=r*256;g.fillStyle='rgba(45,38,36,.8)';g.fillRect(0,y,w,4);C[r].forEach((x,i)=>{g.fillStyle='rgba(45,38,36,.7)';g.fillRect(x,y,3,256);const a=i?x-34:x+4;if((r+i)%2===0||i){g.fillStyle='#4b4a4b';g.fillRect(a,y+6,30,150);g.fillStyle='#7f8587';g.fillRect(a+4,y+10,22,142)}});g.fillStyle='rgba(45,38,36,.45)';g.fillRect((C[r][0]+C[r][1])/2,y,2,256)}}),
 /* selubung anyaman menara: petak berbingkai hitam, pola sirip ikan */
 cevron:kanvas(256,512,(g,w,h)=>{dasar(g,w,h,'#ead9c6');const P=['#c9a486','#f3ebe1','#dcc2aa','#b59277'];for(let y=-40;y<h+40;y+=10)for(let x=0;x<w;x+=4){const z=Math.abs((x%64)-32);g.fillStyle=P[(((y/10|0)+(z/11|0))%4+4)%4];g.fillRect(x,y+z*.5,4,8)}g.fillStyle='#2e2825';for(let x=0;x<=w;x+=64)g.fillRect(x-2,0,4,h);for(let y=0;y<=h;y+=128)g.fillRect(0,y-3,w,6)}),
 /* bilah muka auditorium: papan terang dengan alur tegak berkelompok */
 bilah:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#e9dfd2');for(let i=0;i<260;i++){g.fillStyle=`rgba(${acak()<.5?'112,92,74':'255,252,246'},${.03+acak()*.07})`;g.fillRect(acak()*w,0,1+acak()*4,h)}for(const x of[118,134,150,330,346,430]){g.fillStyle='#4b3a2b';g.fillRect(x,0,3.4,h);g.fillStyle='rgba(80,60,42,.22)';g.fillRect(x+3.4,0,5,h)}}),
 /* terali muka lobi auditorium: jeruji berpucuk teratai */
 terali:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#847b75');g.fillStyle='#a9b5b2';g.fillRect(0,0,w,34);g.fillStyle='#2b2624';for(const y of[62,100,470])g.fillRect(0,y,w,6);for(let i=0;i<4;i++){const x=i*128+64;g.fillRect(x-7,150,4,h);g.fillRect(x+3,150,4,h);g.fillRect(x-66,100,4,h);g.beginPath();g.moveTo(x-22,102);g.lineTo(x+22,102);g.lineTo(x+18,146);g.quadraticCurveTo(x,172,x-18,146);g.fill();for(const t of[-.9,0,.9]){g.save();g.translate(x,66);g.rotate(t);g.beginPath();g.ellipse(0,-20,9,22,0,0,7);g.fill();g.restore()}g.beginPath();g.arc(x+64,80,13,0,7);g.fill()}}),
 /* ketapang kencana dari samping: dahan mendatar bertingkat */
 pohon:kanvas(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';const D=[];/* dahan menyerong ke atas, bertingkat longgar, daun halus */
  for(let j=0;j<7;j++){const t=j/6,y=452-t*372,a=(j?1-t*.7:.86)*215,n=j===6?16:30+26*(1-t);for(const s of[-1,1])for(const f of[1,.62]){const L=a*f*(.86+acak()*.16),nk=n*f;g.strokeStyle='#77624c';g.lineWidth=(4.4-2.6*t)*f;g.beginPath();g.moveTo(256,y+34);g.quadraticCurveTo(256+s*L*.45,y+22,256+s*L,y+34-nk);g.stroke();D.push([s,L,y+34,nk,t])}}
  for(const[s,L,y,n]of D)for(let i=0;i<20;i++){const u=.2+.86*Math.pow(acak(),.7),x=256+s*L*u,yy=y-n*u*u-6,r=15+10*(1-u);for(let k=0;k<20;k++){const dx=(acak()+acak()-1)*r*1.7,dy=(acak()+acak()-1)*r*.52,v=.86-dy/r*.7+acak()*.34;g.fillStyle=`rgb(${138*v|0},${156*v|0},${92*v|0})`;g.beginPath();g.ellipse(x+dx,yy+dy,2+acak()*2.6,1.4+acak()*1.4,acak()*3,0,7);g.fill()}}},{ulang:false}),
 /* pohon rindang: batang bercabang, tajuk bergumpal dengan sela-sela */
 rimbun:kanvas(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';const U=[];const dahan=(x,y,t,l,b)=>{t=Math.max(-1.25,Math.min(1.25,t));const x1=x+Math.sin(t)*l,y1=y-Math.cos(t)*l;g.strokeStyle='#6e6255';g.lineWidth=b;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(t*.4)*l*.5,y-Math.cos(t*.4)*l*.5,x1,y1);g.stroke();if(b<3||l<24){U.push([x1,y1]);return}for(const d of[-.52,.1,.55])dahan(x1,y1,t+d+(acak()-.5)*.35,l*(.66+acak()*.12),b*.6)};
  dahan(256,512,0,150,17);dahan(256,400,-.85,92,9);dahan(256,390,.85,92,9);U.sort((a,b)=>b[1]-a[1]);
  for(const[x,y]of U){const r=24+acak()*16;for(let i=0;i<64;i++){const a=acak()*6.283,q=Math.sqrt(acak())*r,dx=Math.cos(a)*q*1.25,dy=Math.sin(a)*q*.85,X0=Math.max(10,Math.min(502,x+dx)),Y0=Math.max(10,Math.min(338-Math.abs(X0-256)*.16+acak()*14,y+dy)),v=.84-dy/r*.34+(300-Y0)/900+acak()*.22;g.fillStyle=`rgb(${128*v|0},${150*v|0},${98*v|0})`;g.beginPath();g.ellipse(X0,Y0,2.6+acak()*3.4,1.8+acak()*2,acak()*3,0,7);g.fill()}}},{ulang:false}),
 /* selubung panel tegak: inti asrama dan dinding auditorium */
 panel:kanvas(512,512,(g,w,h)=>{for(let x=0;x<w;){const l=26+acak()*46|0,v=214+acak()*36|0;g.fillStyle=`rgb(${v},${v-3},${v-7})`;g.fillRect(x,0,l,h);g.fillStyle='rgba(40,36,32,.62)';g.fillRect(x,0,3,h);x+=l}g.fillStyle='rgba(40,36,32,.7)';g.fillRect(0,0,w,4);g.fillRect(0,300,w,3);bintik(g,w,h,1500,.05,3)}),
 roster:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#3a3836');g.fillStyle='#a19b95';for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillRect(x*32+8,y*32+8,16,16)}}),
 kisi:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#2d2622');for(let i=0;i<10;i++){g.fillStyle='#6a5546';g.fillRect(i*25.6+4,0,12,h)}}),
 panjat:kanvas(1024,512,(g,w,h)=>{dasar(g,w,h,'#aaa49e');const P=[];for(let j=0;j<=4;j++)for(let i=0;i<=8;i++)P.push([i*128+(i%8?(acak()-.5)*70:0),j*128+(j%4?(acak()-.5)*60:0)]);for(let j=0;j<4;j++)for(let i=0;i<8;i++){const a=P[j*9+i],b=P[j*9+i+1],c=P[j*9+i+10],d=P[j*9+i+9];for(const q of acak()<.5?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]]){const v=150+acak()*38|0;g.fillStyle=acak()<.24?'#dccf8c':`rgb(${v},${v-4},${v-8})`;g.beginPath();q.forEach((p,n)=>n?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.strokeStyle='rgba(30,28,26,.7)';g.lineWidth=2;g.stroke()}}for(let i=0;i<260;i++){g.fillStyle=['#3a3734','#6b625b','#e4e0d8','#4b4541'][acak()*4|0];g.beginPath();g.ellipse(acak()*w,acak()*h,5+acak()*4,4+acak()*3,0,0,7);g.fill()}},{ulang:false}),
 /* interior */
 ubin:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#eeece6');for(let i=0;i<70;i++){const x=acak()*w,y=acak()*h,r=30+acak()*70,v=acak()<.5?'255,255,255':'150,145,135';for(const a of[-w,0,w])for(const b of[-h,0,h]){const q=g.createRadialGradient(x+a,y+b,0,x+a,y+b,r);q.addColorStop(0,`rgba(${v},.16)`);q.addColorStop(1,`rgba(${v},0)`);g.fillStyle=q;g.fillRect(x+a-r,y+b-r,r*2,r*2)}}bintik(g,w,h,1500,.03,2);g.strokeStyle='rgba(120,115,105,.42)';g.lineWidth=2;for(let j=0;j<4;j++){g.strokeRect(-1,j*128,w+2,128);for(const x of j%2?[128,384]:[0,256]){g.beginPath();g.moveTo(x,j*128);g.lineTo(x,j*128+128);g.stroke()}}}),
 /* kayu halus untuk perabot dan panel dinding */
 mebel:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#e6dccd');for(let i=0;i<260;i++){const x=acak()*w,a=3+acak()*9,f=acak()*6,v=acak()<.6?'96,62,34':'255,246,228';g.strokeStyle=`rgba(${v},${.05+acak()*.13})`;g.lineWidth=.6+acak()*2.4;for(const d of[-w,0,w]){g.beginPath();for(let y=0;y<=h;y+=16)g.lineTo(x+d+Math.sin(y/h*6.283+f)*a,y);g.stroke()}}}),
 /* pita hias corak insang, ragam hias Melayu Pontianak */
 tenun:kanvas(512,128,(g,w,h)=>{dasar(g,w,h,'#6f4c33');g.fillStyle='#8a6444';g.fillRect(0,10,w,h-20);for(let i=0;i<8;i++){const x=i*64+32;for(const[s,c]of[[44,'#d9b06a'],[34,'#5a3a26'],[24,'#1f8f8a'],[13,'#e8d3a0']]){g.fillStyle=c;g.beginPath();g.moveTo(x-s*.7,h/2);g.quadraticCurveTo(x-s*.1,h/2-s*.35,x,h/2-s);g.quadraticCurveTo(x+s*.1,h/2-s*.35,x+s*.7,h/2);g.quadraticCurveTo(x+s*.1,h/2+s*.35,x,h/2+s);g.quadraticCurveTo(x-s*.1,h/2+s*.35,x-s*.7,h/2);g.fill()}g.fillStyle='#d9b06a';for(const y of[22,h-22]){g.beginPath();g.moveTo(x+32,y-9);g.lineTo(x+41,y);g.lineTo(x+32,y+9);g.lineTo(x+23,y);g.fill()}}g.fillStyle='#d9b06a';g.fillRect(0,4,w,4);g.fillRect(0,h-8,w,4)}),
 bayang:kanvas(128,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=Math.min(x,w-1-x,y,h-1-y)/26,t=Math.min(1,e);d.data[(y*w+x)*4+3]=150*t*t*(3-2*t)}g.putImageData(d,0,0)},{ulang:false}),
 /* poster dinding: empat kolom, dua baris */
 poster:kanvas(1024,720,(g,w,h)=>{const P=[['Cuci tangan','6 langkah','#1f8f8a','tangan'],['Bantuan','Hidup Dasar','#c0392b','jantung'],['Lima momen','kebersihan tangan','#2f6fb0','lima'],['Jalur','evakuasi','#2e8b57','lari'],['Kawasan','tanpa rokok','#b8332a','rokok'],['Kampus','sehat','#7a9a1a','daun'],['Gizi','seimbang','#d9822b','piring'],['Tanda-tanda','vital','#5a4a8a','nadi']];P.forEach(([a,b,c,i],n)=>{const x=(n%4)*256,y=(n/4|0)*360;g.fillStyle='#fdfcf8';g.fillRect(x,y,256,360);g.fillStyle=c;g.fillRect(x,y,256,112);g.fillStyle='#fff';g.font='700 34px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(a,x+128,y+48,236);g.font='600 26px Inter,Arial,sans-serif';g.fillText(b,x+128,y+86,236);const X=x+128,Y=y+212;g.strokeStyle=g.fillStyle=c;g.lineWidth=11;g.lineCap='round';g.beginPath();
  if(i==='tangan'){g.roundRect?g.roundRect(X-34,Y-8,68,62,20):g.rect(X-34,Y-8,68,62);g.fill();for(let k=0;k<4;k++){g.beginPath();g.moveTo(X-26+k*17,Y);g.lineTo(X-30+k*20,Y-50);g.stroke()}g.beginPath();g.moveTo(X+34,Y+20);g.lineTo(X+58,Y-8);g.stroke()}
  else if(i==='jantung'){g.moveTo(X,Y+56);g.bezierCurveTo(X-90,Y-6,X-50,Y-70,X,Y-26);g.bezierCurveTo(X+50,Y-70,X+90,Y-6,X,Y+56);g.fill()}
  else if(i==='lima'){for(let k=0;k<5;k++){const t=k*1.257-1.57;g.beginPath();g.arc(X+Math.cos(t)*48,Y+Math.sin(t)*48,19,0,7);g.fill()}g.beginPath();g.arc(X,Y,18,0,7);g.stroke()}
  else if(i==='lari'){g.arc(X+14,Y-46,13,0,7);g.fill();g.beginPath();g.moveTo(X+8,Y-26);g.lineTo(X-6,Y+10);g.lineTo(X+22,Y+28);g.lineTo(X+18,Y+58);g.moveTo(X-6,Y+10);g.lineTo(X-24,Y+34);g.lineTo(X-52,Y+30);g.moveTo(X+6,Y-20);g.lineTo(X+38,Y-2);g.moveTo(X+4,Y-20);g.lineTo(X-28,Y-6);g.stroke()}
  else if(i==='rokok'){g.arc(X,Y,56,0,7);g.stroke();g.fillRect(X-34,Y-6,68,13);g.beginPath();g.moveTo(X-38,Y-38);g.lineTo(X+38,Y+38);g.stroke()}
  else if(i==='daun'){g.moveTo(X-46,Y+48);g.quadraticCurveTo(X-54,Y-52,X+52,Y-54);g.quadraticCurveTo(X+48,Y+44,X-46,Y+48);g.fill();g.strokeStyle='#fdfcf8';g.lineWidth=6;g.beginPath();g.moveTo(X-44,Y+46);g.lineTo(X+28,Y-30);g.stroke()}
  else if(i==='piring'){for(const[t,q]of[[0,'#6faa3a'],[1.9,'#e0b23c'],[3.6,'#c05a3a'],[5.1,'#8a6a4a']]){g.fillStyle=q;g.beginPath();g.moveTo(X,Y);g.arc(X,Y,56,t,t+1.9);g.fill()}g.strokeStyle='#d9d4c8';g.lineWidth=6;g.beginPath();g.arc(X,Y,60,0,7);g.stroke()}
  else{g.moveTo(X-84,Y);g.lineTo(X-34,Y);g.lineTo(X-18,Y-46);g.lineTo(X+4,Y+46);g.lineTo(X+22,Y-14);g.lineTo(X+32,Y);g.lineTo(X+84,Y);g.stroke()}
  g.fillStyle='rgba(60,60,60,.3)';for(let k=0;k<3;k++)g.fillRect(x+44,y+294+k*17,168-k*34,6)})},{ulang:false}),
 /* tayangan proyektor: empat materi */
 slide:kanvas(1024,576,(g,w,h)=>{[['Tanda-tanda vital','#0f6e6a',['Suhu','Nadi','Pernapasan','Tekanan darah']],['Asuhan persalinan','#a34a66',['Kala I','Kala II','Kala III','Kala IV']],['Anatomi jantung','#8a3030',['Atrium','Ventrikel','Katup','Pembuluh besar']],['Komunikasi terapeutik','#2f5d8a',['Mendengar','Empati','Kejelasan','Umpan balik']]].forEach(([a,c,L],i)=>{const x=(i%2)*512,y=(i/2|0)*288;g.fillStyle='#fbfaf6';g.fillRect(x,y,512,288);g.fillStyle=c;g.fillRect(x,y,512,64);g.fillStyle='#fff';g.textAlign='left';g.font='700 34px Inter,Arial,sans-serif';g.fillText(a,x+24,y+44,460);g.font='500 27px Inter,Arial,sans-serif';L.forEach((s,k)=>{g.fillStyle=c;g.beginPath();g.arc(x+38,y+102+k*44,7,0,7);g.fill();g.fillStyle='#333';g.fillText(s,x+60,y+111+k*44,230)});g.strokeStyle=c;g.lineWidth=6;g.beginPath();for(let k=0;k<=60;k++){const u=k/60,v=(u*3)%1;g.lineTo(x+316+u*172,y+178-(v>.4&&v<.5?62:v>=.5&&v<.58?-34:Math.sin(v*9)*5))}g.stroke()})},{ulang:false}),
 /* papan nama dalam ruang: dua kolom, dua baris */
 papan:kanvas(1024,288,(g,w,h)=>{[['Selamat datang','Kampus B Poltekkes Kemenkes Pontianak'],['Perpustakaan','Kampus B Poltekkes Kemenkes Pontianak'],['Informasi','Silakan bertanya di sini'],['Asrama Mahasiswa','Kampus B Poltekkes Kemenkes Pontianak']].forEach(([a,b],i)=>{const x=(i%2)*512,y=(i/2|0)*144;g.fillStyle='#0b5a56';g.fillRect(x,y,512,144);g.fillStyle='#c6dc1d';g.fillRect(x,y+136,512,8);g.fillStyle='#fff';g.textAlign='center';g.font='700 56px Inter,Arial,sans-serif';g.fillText(a,x+256,y+70,470);g.font='500 25px Inter,Arial,sans-serif';g.fillText(b,x+256,y+112,470)})},{ulang:false}),
 /* tanaman hias, empat jenis berjajar: pakis, lidah mertua, pisang hias, semak berbunga */
 hias:kanvas(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);const daun=(x,y,t,l,s,c)=>{g.save();g.translate(x,y);g.rotate(t);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-s,-l*.5,0,-l);g.quadraticCurveTo(s,-l*.5,0,0);g.fill();g.strokeStyle='rgba(20,40,10,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();g.restore()},hj=()=>{const v=.75+acak()*.55;return`rgb(${88*v|0},${138*v|0},${52*v|0})`};
  for(let i=0;i<34;i++){const t=(acak()-.5)*2.5;daun(128,254,t,120+acak()*110*(1-Math.abs(t)*.25),7+acak()*8,hj())}
  for(let i=0;i<22;i++){const t=(acak()-.5)*.75;daun(384+(acak()-.5)*60,255,t,130+acak()*115,15,hj())}
  for(let i=0;i<15;i++){const t=(acak()-.5)*1.5;daun(640+(acak()-.5)*30,255,t,130+acak()*85,30,hj())}for(let i=0;i<8;i++){const x=570+i*20,y=30+acak()*70;for(let k=0;k<5;k++)daun(x+(k%2?5:-5),y+k*14,k%2?.9:-.9,26,8,k%2?'#d9442b':'#ef7a2c')}
  for(let i=0;i<420;i++){const a=acak()*Math.PI,q=Math.sqrt(acak());g.fillStyle=hj();g.beginPath();g.ellipse(896+Math.cos(a)*q*118,254-Math.sin(a)*q*160,9,5,acak()*3,0,7);g.fill()}for(let i=0;i<64;i++){const a=acak()*Math.PI,q=.35+acak()*.65;g.fillStyle=['#e8508a','#f4f0ea','#f0b23c'][i%3];g.beginPath();g.arc(896+Math.cos(a)*q*112,250-Math.sin(a)*q*152,5+acak()*3,0,7);g.fill()}},{ulang:false}),
 parket:kanvas(256,256,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=-1;x<2;x++){const v=212+acak()*38|0;g.fillStyle=`rgb(${v},${v-10},${v-22})`;g.fillRect(x*170+(y%3)*56,y*32,169,31)}bintik(g,w,h,700,.05,3)}),
 karpet:kanvas(128,128,(g,w,h)=>{dasar(g,w,h,'#e6e6e6');bintik(g,w,h,3200,.2,1)}),
 plafon:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#fafaf7');bintik(g,w,h,1400,.05,2);g.strokeStyle='#d5d4cf';g.lineWidth=4;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(128,0);g.lineTo(128,h);g.stroke()}),
 jaring:kanvas(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#4a4a44';g.lineWidth=2.4;for(let i=-128;i<=256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+128,128);g.moveTo(i,0);g.lineTo(i-128,128);g.stroke()}}),
 /* satu ranting berdaun: kiri = lapis datar ketapang kencana, kanan = tajuk rimbun */
 daun:kanvas(1024,512,(g,w,h)=>{g.clearRect(0,0,w,h);const helai=(x,y,s,t)=>{const v=t||.85+acak()*.5;g.fillStyle=`rgb(${136*v|0},${156*v|0},${98*v|0})`;g.beginPath();g.ellipse(x,y,s,s*.55,acak()*3,0,7);g.fill()};
  g.strokeStyle='#6b5238';for(let k=0;k<13;k++){const a=k/13*6.283,r=215;g.lineWidth=6;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.cos(a)*r,256+Math.sin(a)*r);g.stroke();for(let i=0;i<105;i++){const q=.2+.82*Math.sqrt(acak()),s=(acak()-.5)*.4;helai(256+Math.cos(a+s)*r*q*1.08,256+Math.sin(a+s)*r*q*1.08,4+acak()*6)}}
  const gumpal=[];for(let i=0;i<30;i++){const a=acak()*6.283,q=Math.sqrt(acak())*172;gumpal.push([768+Math.cos(a)*q,256+Math.sin(a)*q,46+acak()*28])}gumpal.sort((a,b)=>b[1]-a[1]);for(const[x,y,r]of gumpal)for(let i=0;i<130;i++){const a=acak()*6.283,q=Math.sqrt(acak())*r,dy=Math.sin(a)*q;helai(x+Math.cos(a)*q,y+dy,4+acak()*6,.86-dy/r*.42+acak()*.22)}},{ulang:false})
};
function dasarStrip(g,x,v,h){g.fillStyle=`rgb(${v},${v-3},${v-8})`;g.fillRect(x,0,32,h)}
KB.LANGIT=kanvas(2048,1024,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h/2);l.addColorStop(0,'#4f95cf');l.addColorStop(.55,'#9ccbe8');l.addColorStop(1,'#dcebf1');g.fillStyle=l;g.fillRect(0,0,w,h);
 for(let i=0;i<26;i++){const cx=acak()*w,cy=250+acak()*190,s=.3+acak()*.6;for(let k=0;k<16;k++){const x=cx+(acak()-.5)*260*s,y=cy+(acak()-.6)*46*s,r=(24+acak()*46)*s;for(const d of[-w,0,w]){const q=g.createRadialGradient(x+d,y,0,x+d,y,r);q.addColorStop(0,'rgba(255,255,255,.38)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x+d-r,y-r,r*2,r*2)}}}});
const pantul=KB.LANGIT.clone();pantul.needsUpdate=true;pantul.mapping=THREE.EquirectangularReflectionMapping;

/* ---------- bahan ---------- */
/* ukuran satu ulangan tekstur dalam meter [lebar, tinggi] */
const UK={atap:[4.8,4.8],kayu:[2.4,2.4],susur:[1.2,1.2],jala:[.5,.5],jendela:[4,3.8],pintu:[3.6,3.5],kaca:[4,4.5],beton:[6,6],batu:[2.4,2.4],paving:[4,4],aspal:[3,3],rumput:[5,5],blok:[1.6,1.6],anyam:[2.6,2.6],dek:[2.4,2.4],pagar:[1.6,1.6],jaring:[.9,.9],sirip:[4,3.6],panel:[5,5],anyamS:[2.8,3.5],klere:[4,3.8],menara:[7,16.4],cevron:[3.2,6.4],bilah:[4,4],terali:[2.8,3.5],roster:[1.6,1.6],kisi:[2,2],panjat:[24,13],ubin:[2.4,2.4],mebel:[1.6,1.6],tenun:[1.6,.4],parket:[2,1.6],karpet:[1,1],plafon:[1.2,1.2]};
const L=(k,o)=>new THREE.MeshLambertMaterial(Object.assign({vertexColors:true},T[k]?{map:T[k]}:{},o));
const kilap=r=>({envMap:pantul,combine:THREE.MixOperation,reflectivity:r});
KB.MAT={padat:L(),jendela:L('jendela',kilap(.05)),pintu:L('pintu',kilap(.05)),kaca:L('kaca',kilap(.1)),air:L(null,kilap(.2)),jaring:L('jaring',{alphaTest:.35,side:THREE.DoubleSide}),daun:L('daun',{alphaTest:.45,side:THREE.DoubleSide}),jala:L('jala',{transparent:true,depthWrite:false,side:THREE.DoubleSide}),bening:L(null,{transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide})};
for(const k in UK)if(!KB.MAT[k])KB.MAT[k]=L(k);
/* daun tidak ikut dihitung cahayanya: terang-gelapnya sudah ada di gambar, sehingga kedua sisinya sama */
for(const k of['poster','slide','papan'])KB.MAT[k]=L(k);KB.MAT.hias=new THREE.MeshBasicMaterial({vertexColors:true,map:T.hias,alphaTest:.45,side:THREE.DoubleSide});
KB.MAT.daun=new THREE.MeshBasicMaterial({vertexColors:true,map:T.daun,alphaTest:.45,side:THREE.DoubleSide});
KB.MAT.pohon=new THREE.MeshBasicMaterial({vertexColors:true,map:T.pohon,alphaTest:.4,side:THREE.DoubleSide});
KB.MAT.rimbun=new THREE.MeshBasicMaterial({vertexColors:true,map:T.rimbun,alphaTest:.4,side:THREE.DoubleSide});
/* bidang pohon yang terlihat dari samping disembunyikan supaya tidak tampak seperti lembaran */
for(const k of['pohon','rimbun'])KB.MAT[k].onBeforeCompile=s=>{s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvP=mvPosition.xyz;');s.fragmentShader='varying vec3 vP;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(abs(dot(normalize(cross(dFdx(vP),dFdy(vP))),normalize(vP)))<.3)discard;')};
const bayangDaun=k=>new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:T[k],alphaTest:.45,side:THREE.DoubleSide});

/* ---------- penyusun ---------- */
let buf={};KB.halangan=[];
KB.teduh=null;
/* kumpulkan bidang ke wadah sementara: dipakai interior */
KB.wadah=f=>{const b=buf;buf={};try{f();return buf}finally{buf=b}};
KB.geo=b=>{const g=new THREE.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));f('position',b.p,3);f('normal',b.n,3);f('color',b.c,3);f('uv',b.t,2);g.setIndex(b.i);return g};
/* poligon datar, titik berlawanan arah jarum jam dilihat dari luar */
const WARNA=new Map(),warna=c=>{let w=WARNA.get(c);if(!w)WARNA.set(c,w=lin(c));return w},NN={x:0,y:0,z:0},PP={x:0,y:0,z:0};
/* garis tepi tipis seperti gambar masterplan; memudar menurut jarak */
KB.tepi=false;const RUAS=new Map(),TITIK=[],ruas=(a,b)=>{if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<.3)return;const f=p=>p.map(v=>Math.round(v*20)).join(),p=f(a),q=f(b),k=p<q?p+'|'+q:q+'|'+p;if(RUAS.has(k))return;RUAS.set(k,1);TITIK.push(...a,...b)};
KB.lingkar=P=>{if(KB.tepi)P.forEach((p,i)=>ruas(p,P[(i+1)%P.length]))};
KB.poli=(P,k,col,uv,dua)=>{const b=buf[k]||(buf[k]={p:[],n:[],c:[],t:[],i:[]}),m=P.length,o=P[0];let nx=0,ny=0,nz=0;
 for(let i=1;i<m-1&&nx*nx+ny*ny+nz*nz<1e-10;i++){const a=P[i],c=P[i+1],ax=a[0]-o[0],ay=a[1]-o[1],az=a[2]-o[2],cx=c[0]-o[0],cy=c[1]-o[1],cz=c[2]-o[2];nx=ay*cz-az*cy;ny=az*cx-ax*cz;nz=ax*cy-ay*cx}if(k==='daun'){nx=nz=0;ny=1}const l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nx/=l;ny/=l;nz/=l;
 const u=UK[k],X=Math.abs(nx),Y=Math.abs(ny),A=Math.abs(nz),n0=b.p.length/3,c=warna(col===undefined?0xffffff:col);NN.x=nx;NN.y=ny;NN.z=nz;
 for(let i=0;i<m;i++){const p=P[i];b.p.push(p[0],p[1],p[2]);b.n.push(nx,ny,nz);let q=1;if(KB.teduh){PP.x=p[0];PP.y=p[1];PP.z=p[2];q=KB.teduh(NN,PP)}b.c.push(c.r*q,c.g*q,c.b*q);
  if(uv)b.t.push(uv[i][0],uv[i][1]);else if(!u)b.t.push(0,0);else if(Y>.75)b.t.push(p[0]/u[0],p[2]/u[1]);else if(X>A)b.t.push(p[2]/u[0],p[1]/u[1]);else b.t.push(p[0]/u[0],p[1]/u[1])}
 for(let i=1;i<m-1;i++)b.i.push(n0,n0+i,n0+i+1);
 if(dua)KB.poli(P.slice().reverse(),k,col,uv&&uv.slice().reverse())};
/* kotak; lewat = muka yang tidak perlu digambar, misalnya 'b' (bawah), 'a' (atas), 'u' 's' 'l' 't' (utara, selatan, barat, timur) */
KB.kotak=(x0,x1,y0,y1,z0,z1,k,col,lewat='')=>{if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];if(KB.tepi&&k!=='pagar'&&[x1-x0,y1-y0,z1-z0].sort((a,b)=>a-b)[1]>.15){const A=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],B=A.map(p=>[p[0],y1,p[2]]);KB.lingkar(A);KB.lingkar(B);A.forEach((p,i)=>ruas(p,B[i]))}const q=(s,...P)=>{if(!lewat.includes(s))KB.poli(P,k,col)};
 q('s',[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);q('u',[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);q('t',[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);q('l',[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);q('a',[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);q('b',[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1])};
/* batang miring dari a ke b, penampang persegi w */
KB.batang=(a,b,w,k,col)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A).normalize(),s=(Math.abs(d.y)>.95?V(1,0,0):V(0,1,0)).cross(d).normalize().multiplyScalar(w/2),t=d.clone().cross(s).normalize().multiplyScalar(w/2),R=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>s.clone().multiplyScalar(i).addScaledVector(t,j));
 for(let i=0;i<4;i++){const p=R[i],q=R[(i+1)%4],f=(o,r)=>o.clone().add(r).toArray();KB.poli([f(A,p),f(A,q),f(B,q),f(B,p)],k,col)}};
/* silinder atau elips tegak: sisi, tutup atas, tutup bawah */
KB.tabung=(x,z,rx,rz,y0,y1,k,col,o={})=>{const s=o.seg||24,r2=o.r2===undefined?1:o.r2,P=(i,y,f)=>{const a=i/s*Math.PI*2;return[x+Math.sin(a)*rx*f,y,z+Math.cos(a)*rz*f]},u=UK[k]||[1,1],kel=2*Math.PI*Math.sqrt((rx*rx+rz*rz)/2);
 if(o.sisi!==false)for(let i=0;i<s;i++){const a=i/s*kel/u[0],b=(i+1)/s*kel/u[0];KB.poli([P(i,y0,1),P(i+1,y0,1),P(i+1,y1,r2),P(i,y1,r2)],k,col,[[a,y0/u[1]],[b,y0/u[1]],[b,y1/u[1]],[a,y1/u[1]]],o.dua)}
 if(o.atas!==false&&r2)KB.poli([...Array(s).keys()].map(i=>P(i,y1,r2)),o.ka||k,o.ca===undefined?col:o.ca);if(o.bawah)KB.poli([...Array(s).keys()].reverse().map(i=>P(i,y0,1)),k,col)};
/* cincin datar */
KB.cincin=(x,z,r0,r1,y,k,col,s=32,a0=0,a1=Math.PI*2)=>{for(let i=0;i<s;i++){const a=a0+(a1-a0)*i/s,b=a0+(a1-a0)*(i+1)/s,p=(r,t)=>[x+Math.sin(t)*r,y,z+Math.cos(t)*r];KB.poli([p(r1,a),p(r1,b),p(r0,b),p(r0,a)],k,col)}};
/* bingkai sebuah sisi gedung. sisi: S, U, T, B; garis = letak bidang; u berjalan ke kanan dilihat dari luar */
KB.sisi=(arah,garis,awal)=>{const f={S:(u,d)=>[awal+u,garis+d],U:(u,d)=>[awal-u,garis-d],T:(u,d)=>[garis+d,awal-u],B:(u,d)=>[garis-d,awal+u]}[arah],dalam={S:'u',U:'s',T:'l',B:'t'}[arah];
 return{f,k(u0,u1,y0,y1,d0,d1,k,c,lewat=''){const a=f(u0,d0),b=f(u1,d1);KB.kotak(a[0],b[0],y0,y1,a[1],b[1],k,c,lewat+(d0<=0?dalam:''))},
  /* bidang bertekstur yang diulang tiap n bentang */
  q(u0,u1,y0,y1,d,k,c,n){const a=f(u0,d),b=f(u1,d);KB.poli([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],k,c,n?[[0,0],[n,0],[n,1],[0,1]]:0)},
  p(P,k,c,dua){KB.poli(P.map(([u,y,d])=>{const a=f(u,d);return[a[0],y,a[1]]}),k,c,0,dua)}}};
KB.halang=(x0,x1,z0,z1)=>KB.halangan.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1)]);
/* tulisan pada bidang: P = pusat, lebar meter, putar terhadap sumbu Y */
KB.tulisan=[];
KB.tulis=(baris,x,y,z,lebar,putar,o={})=>{const w=1024,h=o.h||256,t=kanvas(w,h,g=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';baris.forEach(([s,c,px,yy])=>{g.fillStyle=c;g.font=`700 ${px}px ${o.font||'Inter,Arial,sans-serif'}`;g.fillText(s,w/2,yy,w-20)})},{ulang:false});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(lebar,lebar*h/w),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,y,z);m.rotation.y=putar||0;KB.tulisan.push(m)};
/* satukan menjadi satu mesh per bahan */
KB.rakit=S=>{const G=new THREE.Group();G.name='kampus-b';for(const k in buf){const m=new THREE.Mesh(KB.geo(buf[k]),KB.MAT[k]);
  m.name=k;m.matrixAutoUpdate=false;m.receiveShadow=!/^(daun|hias|pohon|rimbun|bening|jala)$/.test(k);m.castShadow=!/^(aspal|rumput|blok|paving|air|bening|jala)$/.test(k);if(k==='daun'||k==='jaring'||k==='hias'||k==='pohon'||k==='rimbun')m.customDepthMaterial=bayangDaun(k);m.renderOrder=/^(aspal|rumput|blok|paving|dek)$/.test(k)?2:/^(daun|hias|pohon|rimbun)$/.test(k)?3:/^(bening|jala)$/.test(k)?6:1;G.add(m);delete buf[k]}
 for(const m of KB.tulisan)G.add(m);
 if(TITIK.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(TITIK,3));const b=new THREE.LineBasicMaterial({color:0x1d1917,transparent:true,depthWrite:false});b.onBeforeCompile=s=>{s.vertexShader='varying float vJ;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.xyz*=.9985;gl_Position=projectionMatrix*mvPosition;vJ=-mvPosition.z;');s.fragmentShader='varying float vJ;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=mix(.8,.24,smoothstep(15.,170.,vJ));')};const m=new THREE.LineSegments(g,b);m.name='tepi';m.matrixAutoUpdate=false;m.renderOrder=4;G.add(m);KB.jumlahTepi=TITIK.length/6;TITIK.length=0;RUAS.clear()}
 S.add(G);return G};
/* bahan interior: tanpa hitungan cahaya, terang-gelapnya sudah ditulis pada warna titik (KB.teduh) */
KB.DALAM={};for(const k in KB.MAT)if(!/^(daun|hias|pohon|rimbun|jala|susur|anyamS|klere|menara|cevron|bilah|terali)$/.test(k))KB.DALAM[k]=new THREE.MeshBasicMaterial({vertexColors:true,map:T[k]||null,transparent:k==='bening',opacity:k==='bening'?.22:1,depthWrite:k!=='bening',side:k==='bening'||k==='jaring'?THREE.DoubleSide:THREE.FrontSide,alphaTest:k==='jaring'?.35:0});KB.DALAM.hias=KB.MAT.hias;KB.DALAM.bayang=new THREE.MeshBasicMaterial({map:T.bayang,transparent:true,depthWrite:false});
/* cahaya ruang: terang di bawah lampu, redup di dekat dinding dan di bawah perabot */
KB.ruangTeduh=null;KB.teduhDalam=(n,p)=>{const r=KB.ruangTeduh,d=n.y>.6?.97:n.y<-.6?.84:Math.abs(n.x)>.7?.86:.95;if(!r)return d;const t=(p.y-r.y)/r.h;
 if(Math.abs(n.y)>.6&&(t<.03||t>.96)){const e=Math.min(p.x-r.x0,r.x1-p.x,p.z-r.z0,r.z1-p.z),l=r.lampu?r.lampu.reduce((m,q)=>Math.min(m,Math.hypot(q[0]-p.x,q[1]-p.z)),9):2;return(t<.5?.8+.22*Math.exp(-l*l/2.2):.84+.08*Math.exp(-l*l/3))*(.8+.2*Math.min(1,Math.max(0,e)/1.3))}
 return d*(.84+.16*Math.min(1,Math.max(0,p.y-r.y)/1.3))};
})();
