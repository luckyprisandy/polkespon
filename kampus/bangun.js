/* AVATAR · Kampus A — penyusun geometri dan tekstur.
   Satuan 1 = 1 meter. +X ke timur, +Z ke selatan (Jl. 28 Oktober), Y ke atas.
   Letak benda ditulis dalam piksel site plan masterplan (hal. 12), lalu diubah ke meter oleh X() dan Z().
   Skala 0,1311 m per piksel diturunkan dari luas lahan 31.041 m2. */
(function(){
const KA=window.KA={},SK=.1311;
const X=KA.X=p=>(p-995)*SK,Z=KA.Z=p=>(p-840)*SK;
const lin=KA.lin=c=>new THREE.Color(c).convertSRGBToLinear();
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- tekstur, digambar langsung di browser ---------- */
let benih=7;const acak=KA.acak=()=>(benih=(benih*16807)%2147483647)/2147483647;
function kanvas(w,h,gambar,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;gambar(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(o.ulang!==false)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
KA.kanvas=kanvas;
const dasar=(g,w,h,c)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
const bintik=(g,w,h,n,a,s=2)=>{for(let i=0;i<n;i++){const v=acak()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${acak()*a})`;g.fillRect(acak()*w,acak()*h,s+acak()*s,s+acak()*s)}};
const T={
 /* atap gelombang: alur searah kemiringan */
 atap:kanvas(256,256,(g,w,h)=>{for(let i=0;i<16;i++){const l=g.createLinearGradient(i*16,0,i*16+16,0);l.addColorStop(0,'#9a9a9a');l.addColorStop(.35,'#fff');l.addColorStop(.75,'#dcdcdc');l.addColorStop(1,'#8c8c8c');g.fillStyle=l;g.fillRect(i*16,0,16,h)}bintik(g,w,h,500,.05)}),
 kayu:kanvas(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const v=205+acak()*45|0;dasarStrip(g,i*32,v,h);g.fillStyle='rgba(30,15,5,.55)';g.fillRect(i*32,0,3,h)}bintik(g,w,h,900,.06)}),
 /* satu bentang jendela: empat daun kaca berkusen gelap, ambang bawah, dan bayangan kusen pada kaca */
 jendela:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#d8d2c8');g.fillStyle='rgba(60,45,35,.28)';g.fillRect(24,104,464,14);g.fillStyle='#2f2b29';g.fillRect(26,114,460,274);for(let i=0;i<4;i++){const x=36+i*112,l=g.createLinearGradient(0,126,0,376);l.addColorStop(0,'#a9bcb0');l.addColorStop(.12,'#dce8da');l.addColorStop(.6,'#b0c3b6');l.addColorStop(1,'#7d9087');g.fillStyle=l;g.fillRect(x,126,104,250);g.fillStyle='rgba(20,24,22,.3)';g.fillRect(x,126,104,9);g.fillRect(x,126,6,250);if(i%3){g.fillStyle='rgba(244,240,226,.35)';g.fillRect(x+6,135,98,60+i*18)}g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(x+8,300);g.lineTo(x+78,130);g.lineTo(x+98,130);g.lineTo(x+20,340);g.fill();g.strokeStyle='rgba(150,142,132,.75)';g.lineWidth=2;g.strokeRect(x-1,125,106,252)}g.fillStyle='#f1ece2';g.fillRect(18,388,476,12);g.fillStyle='rgba(60,45,35,.35)';g.fillRect(18,400,476,6)}),
 /* jendela tinggi gedung administrasi: kaca di bawah, panel cokelat berbintik di atas, tiang kusen abu-abu */
 jendelaT:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#8d6b51');bintik(g,w,200,2600,.16,2);const l=g.createLinearGradient(0,190,0,512);l.addColorStop(0,'#c3cfcf');l.addColorStop(.5,'#9fb0b1');l.addColorStop(1,'#75868a');g.fillStyle=l;g.fillRect(0,190,w,322);g.fillStyle='rgba(255,246,220,.4)';for(const x of[40,300])g.fillRect(x,226,90,8);g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(0,470);g.lineTo(210,190);g.lineTo(290,190);g.lineTo(40,512);g.lineTo(0,512);g.fill();for(let i=0;i<4;i++){g.fillStyle='#63686a';g.fillRect(i*128,0,12,h);g.fillStyle='#a9adad';g.fillRect(i*128+2,0,4,h)}g.fillStyle='#4c4a48';g.fillRect(0,184,w,8)}),
 /* dinding batu buatan berbintik dengan alur tegak */
 granit:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#dcd6d2');for(let i=0;i<15000;i++){const v=acak()<.5?120+acak()*50:220+acak()*35;g.fillStyle=`rgba(${v|0},${v-4|0},${v-8|0},.36)`;g.fillRect(acak()*w,acak()*h,1+acak()*3,1+acak()*3)}g.fillStyle='rgba(25,18,14,.75)';for(let i=0;i<4;i++)g.fillRect(i*128,0,3,h)}),
 /* atap sirap bersusun */
 genteng:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#7c7672');for(let y=0,b=0;y<h;y+=32,b++)for(let x=(b%2)*-21;x<w;x+=43){const v=196+acak()*56|0,l=g.createLinearGradient(0,y,0,y+32);l.addColorStop(0,`rgb(${v-34},${v-38},${v-42})`);l.addColorStop(1,`rgb(${v},${v-3},${v-7})`);g.fillStyle=l;g.fillRect(x+1,y+1,41,28)}}),
 /* lis ukir jingga di kedua tepi panel anyaman */
 ukir:kanvas(64,256,(g,w,h)=>{dasar(g,w,h,'#a9682f');g.fillStyle='#7c451d';g.fillRect(0,0,4,h);g.fillRect(60,0,4,h);g.lineWidth=3.5;for(let y=0;y<h;y+=64){g.strokeStyle='#e2ae72';g.beginPath();g.moveTo(32,y+4);g.lineTo(54,y+32);g.lineTo(32,y+60);g.lineTo(10,y+32);g.closePath();g.stroke();g.strokeStyle='#6f3c18';g.beginPath();g.moveTo(32,y+16);g.lineTo(44,y+32);g.lineTo(32,y+48);g.lineTo(20,y+32);g.closePath();g.stroke();g.fillStyle='#e8bd86';g.fillRect(28,y+28,8,8);for(const x of[10,46])g.fillRect(x,y+60,8,7)}}),
 /* pintu lipat berukir: bilah tegak dengan kuncup di puncaknya, kaca di atas */
 pintuukir:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#8d8078');bintik(g,w,h,2600,.07,3);const l=g.createLinearGradient(0,0,0,86);l.addColorStop(0,'#c9c0a2');l.addColorStop(1,'#9b9279');g.fillStyle=l;g.fillRect(0,0,w,86);g.fillStyle='#3a322d';g.fillRect(0,82,w,8);for(let i=0;i<8;i++){const x=i*64+32;g.fillStyle='#3d342f';g.fillRect(x-3,170,6,342);g.beginPath();g.moveTo(x,96);g.quadraticCurveTo(x+30,136,x,176);g.quadraticCurveTo(x-30,136,x,96);g.fill();g.fillStyle='#a08f80';g.beginPath();g.moveTo(x,112);g.quadraticCurveTo(x+14,136,x,160);g.quadraticCurveTo(x-14,136,x,112);g.fill();g.fillStyle='#3d342f';g.beginPath();g.arc(x+32,100,11,0,7);g.arc(x,184,8,0,7);g.fill()}g.fillStyle='#2b2521';for(const x of[0,254,508])g.fillRect(x,86,5,426)}),
 /* barisan perdu rendah berujung bunga pucat, seperti tepi taman pada gambar masterplan */
 semai:kanvas(512,128,(g,w,h)=>{g.clearRect(0,0,w,h);for(let k=0;k<3;k++)for(let i=0;i<44;i++){const x=(i+acak()*.8)*w/44,t=h*(.52+k*-.06+acak()*.22),v=.62+k*.2+acak()*.2;for(const d of[-w,0,w])for(let j=0;j<4;j++){const a=(j-1.5)*.42+(acak()-.5)*.2;g.strokeStyle=`rgb(${84*v|0},${132*v|0},${50*v|0})`;g.lineWidth=5.5-k;g.beginPath();g.moveTo(x+d,h);g.quadraticCurveTo(x+d+Math.sin(a)*t*.3,h-t*.7,x+d+Math.sin(a)*t*.85,h-t*Math.cos(a)*.98);g.stroke()}}
  for(let i=0;i<20;i++){const x=(i+.2+acak()*.6)*w/20,y=h*(.1+acak()*.16);g.fillStyle=`rgb(${226+acak()*22|0},${222+acak()*20|0},${196+acak()*20|0})`;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+7,y+17,x+1,y+38);g.quadraticCurveTo(x-6,y+18,x,y);g.fill()}}),
 /* pintu kaca balkon kamar asrama */
 pintu:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#cfcac2');g.fillStyle='#2f2b29';g.fillRect(52,52,152,204);const l=g.createLinearGradient(0,52,0,256);l.addColorStop(0,'#b9cbc8');l.addColorStop(1,'#59696a');g.fillStyle=l;for(let i=0;i<3;i++)g.fillRect(58+i*49,60,43,196)}),
 kaca:kanvas(256,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#b3bcb8');l.addColorStop(.5,'#8f9a96');l.addColorStop(1,'#646e6a');g.fillStyle=l;g.fillRect(0,0,w,h);/* pantulan pohon dan lampu ruang di balik kaca */for(let i=0;i<90;i++){g.fillStyle=`rgba(${46+acak()*30|0},${70+acak()*34|0},${44+acak()*20|0},.2)`;g.beginPath();g.ellipse(acak()*w,h-20-acak()*acak()*110,8+acak()*18,6+acak()*12,0,0,7);g.fill()}for(let i=0;i<4;i++){g.fillStyle='rgba(255,240,205,.55)';g.fillRect(14+i*64,24+i%2*14,30,5);g.fillStyle='rgba(255,236,196,.13)';g.fillRect(8+i*64,24,46,150)}
  g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(0,190);g.lineTo(150,0);g.lineTo(200,0);g.lineTo(0,250);g.fill();g.fillStyle='#4a4642';for(let i=0;i<4;i++)g.fillRect(i*64,0,5,h);g.fillRect(0,0,w,6);g.fillRect(0,78,w,4)}),
 beton:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#ececec');for(let i=0;i<6;i++){g.fillStyle=`rgba(0,0,0,${acak()*.07})`;g.fillRect(i*43,0,43,h)}bintik(g,w,h,1500,.05,3);g.fillStyle='rgba(40,40,40,.55)';for(const x of[0,43,86,129,172,215])g.fillRect(x,0,2,h);g.fillStyle='rgba(40,40,40,.28)';g.fillRect(0,0,w,2)}),
 /* panel dinding inti gedung laboratorium: bidang persegi berselang-seling dengan celah sempit */
 panel:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#e6e2e0');for(const[x,y,a,b]of[[0,0,150,130],[150,0,110,220],[260,0,140,90],[400,0,112,180],[0,130,90,210],[90,130,60,120],[260,90,140,170],[90,250,170,110],[400,180,112,160],[260,260,140,120],[0,340,90,172],[90,360,100,152],[190,360,70,152],[260,380,140,132],[400,340,112,172]]){const v=214+acak()*34|0;g.fillStyle=`rgb(${v},${v-4},${v-6})`;g.fillRect(x,y,a,b);g.strokeStyle='rgba(50,42,40,.6)';g.lineWidth=2.5;g.strokeRect(x,y,a,b)}bintik(g,w,h,2200,.05,3);g.fillStyle='#3a3432';for(const[x,y]of[[244,20],[386,196],[74,236],[176,372]])g.fillRect(x,y,9,92)}),
 /* kisi roster putih */
 roster:kanvas(64,64,(g,w,h)=>{dasar(g,w,h,'#4a4642');g.strokeStyle='#efece6';g.lineWidth=9;for(const a of[0,32,64]){g.beginPath();g.moveTo(a,0);g.lineTo(a,64);g.moveTo(0,a);g.lineTo(64,a);g.stroke()}}),
 /* panel pagar balkon krem */
 rel:kanvas(256,128,(g,w,h)=>{dasar(g,w,h,'#ece3d2');for(let i=0;i<4;i++){g.fillStyle=`rgba(120,95,65,${.05+acak()*.12})`;g.fillRect(i*64+4,8,56,112)}g.fillStyle='#8d7d69';for(let i=0;i<4;i++)g.fillRect(i*64,0,4,h);g.fillRect(0,0,w,9);g.fillRect(0,121,w,7)}),
 batu:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#8c8883');for(let y=0;y<h;y+=32)for(let x=-(acak()*30);x<w;){const l=34+acak()*50,v=165+acak()*75|0;g.fillStyle=`rgb(${v},${v-4},${v-9})`;g.fillRect(x+2,y+2,l-3,29);x+=l}bintik(g,w,h,1600,.08,3)}),
 paving:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#7d8468');for(let y=0,b=0;y<h;y+=32,b++)for(let x=(b%2)*-24;x<w;x+=48){const v=205+acak()*40|0;g.fillStyle=`rgb(${v},${v-5},${v-14})`;g.fillRect(x+2,y+2,45,29)}bintik(g,w,h,3000,.07,3)}),
 aspal:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#e2e2e2');bintik(g,w,h,6000,.16,1.5)}),
 rumput:kanvas(512,512,(g,w,h)=>{dasar(g,w,h,'#dfe6cf');for(let i=0;i<9000;i++){const v=150+acak()*105|0;g.strokeStyle=`rgba(${v-20},${v},${v-70},.5)`;const x=acak()*w,y=acak()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+acak()*6-3,y-3-acak()*7);g.stroke()}}),
 /* grass block pada tempat parkir */
 blok:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#9fb77e');for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=205+acak()*30|0;g.strokeStyle=`rgb(${v},${v},${v-12})`;g.lineWidth=7;g.strokeRect(x*32+3,y*32+3,26,26)}}),
 /* anyaman bidai: belah ketupat bertingkat */
 anyam:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#84705c');for(let y=0;y<64;y++)for(let x=0;x<64;x++){const a=Math.abs((x%32)-15.5)+Math.abs((y%32)-15.5);if((a|0)%6<3)continue;g.fillStyle=(x+y)%2?'#e6dac6':'#d6c5ab';g.fillRect(x*4,y*4,4,4)}}),
 dek:kanvas(256,256,(g,w,h)=>{for(let i=0;i<8;i++){const v=205+acak()*40|0;g.fillStyle=`rgb(${v},${v-8},${v-18})`;g.fillRect(0,i*32,w,30);g.fillStyle='#5a4630';g.fillRect(0,i*32+30,w,2)}}),
 pagar:kanvas(256,256,(g,w,h)=>{dasar(g,w,h,'#4d6a34');for(let i=0;i<2600;i++){const v=90+acak()*130|0;g.fillStyle=`rgb(${v*.62|0},${v},${v*.35|0})`;g.beginPath();g.ellipse(acak()*w,acak()*h,2.5+acak()*3,6+acak()*7,acak()*1.2-.6,0,7);g.fill()}}),
 jaring:kanvas(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#4a4a44';g.lineWidth=2.4;for(let i=-128;i<=256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+128,128);g.moveTo(i,0);g.lineTo(i-128,128);g.stroke()}}),
 /* satu ranting berdaun: kiri = lapis datar ketapang kencana, kanan = tajuk rimbun */
 daun:kanvas(1024,512,(g,w,h)=>{g.clearRect(0,0,w,h);const helai=(x,y,s,t)=>{const v=t||.85+acak()*.5;g.fillStyle=`rgb(${122*v|0},${143*v|0},${78*v|0})`;g.beginPath();g.ellipse(x,y,s,s*.55,acak()*3,0,7);g.fill()};
  g.strokeStyle='#6b5238';for(let k=0;k<13;k++){const a=k/13*6.283,r=215;g.lineWidth=6;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.cos(a)*r,256+Math.sin(a)*r);g.stroke();for(let i=0;i<190;i++){const q=.2+.82*Math.sqrt(acak()),s=(acak()-.5)*.44;helai(256+Math.cos(a+s)*r*q*1.08,256+Math.sin(a+s)*r*q*1.08,3+acak()*4.4)}}
  const gumpal=[];for(let i=0;i<30;i++){const a=acak()*6.283,q=Math.sqrt(acak())*172;gumpal.push([768+Math.cos(a)*q,256+Math.sin(a)*q,46+acak()*28])}gumpal.sort((a,b)=>b[1]-a[1]);for(const[x,y,r]of gumpal)for(let i=0;i<270;i++){const a=acak()*6.283,q=Math.sqrt(acak())*r,dy=Math.sin(a)*q;helai(x+Math.cos(a)*q,y+dy,3+acak()*3.8,.86-dy/r*.42+acak()*.22)}},{ulang:false})
};
/* tajuk bertingkat ketapang kencana dilihat dari samping */
T.tajuk=kanvas(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);const D=(x,y,s,v)=>{g.fillStyle=`rgb(${134*v|0},${146*v|0},${88*v|0})`;g.beginPath();g.ellipse(x,y,s,s*.5,acak()*1.2-.6,0,7);g.fill()};
 for(const[y,r,t]of[[430,246,74],[340,226,78],[250,190,76],[168,140,70],[98,82,58]]){g.strokeStyle='#5f4c38';for(let i=-3;i<=3;i++){g.lineWidth=4;g.beginPath();g.moveTo(256,y+34);g.quadraticCurveTo(256+i*r*.18,y+8,256+i*r*.31,y-6);g.stroke()}
  /* gugus daun kecil di ujung ranting, dengan celah langit di antaranya */const n=r/8|0;for(let i=0;i<n;i++){const u=acak()*2-1,e=acak(),cx=256+u*r*.93,cy=y-Math.abs(u)*r*.16+(e-.7)*t*(1-Math.abs(u)*.5),R=15+acak()*17;for(let j=0;j<30;j++){const a=acak()*6.283,q=Math.sqrt(acak());D(cx+Math.cos(a)*q*R*1.25,cy+Math.sin(a)*q*R*.5,2.4+acak()*3.4,1.12-Math.sin(a)*q*-.0-(Math.sin(a)*q+1)*.2-e*.16+acak()*.2)}}}},{ulang:false});
function dasarStrip(g,x,v,h){g.fillStyle=`rgb(${v},${v-3},${v-8})`;g.fillRect(x,0,32,h)}
KA.LANGIT=kanvas(2048,1024,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h/2);l.addColorStop(0,'#8fc0e0');l.addColorStop(.5,'#bfdcec');l.addColorStop(1,'#eaf2f5');g.fillStyle=l;g.fillRect(0,0,w,h);
 for(let i=0;i<34;i++){const cx=acak()*w,cy=250+acak()*190,s=.35+acak()*.8;for(let k=0;k<20;k++){const x=cx+(acak()-.5)*260*s,y=cy+(acak()-.6)*46*s,r=(24+acak()*46)*s;for(const d of[-w,0,w]){const q=g.createRadialGradient(x+d,y,0,x+d,y,r);q.addColorStop(0,'rgba(255,255,255,.38)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x+d-r,y-r,r*2,r*2)}}}});
const pantul=KA.LANGIT.clone();pantul.needsUpdate=true;pantul.mapping=THREE.EquirectangularReflectionMapping;

/* ---------- bahan ---------- */
/* ukuran satu ulangan tekstur dalam meter [lebar, tinggi] */
const UK={atap:[4.8,4.8],kayu:[2.6,5],jendela:[4,3.8],jendelaT:[4,4],granit:[3.6,3.6],genteng:[3,2.6],ukir:[.42,1.6],pintuukir:[4,3.6],semai:[2.2,.55],pintu:[3.6,3.5],kaca:[4,4.5],beton:[7.2,7.8],panel:[7.4,11],roster:[.62,.62],rel:[3.6,1],tajuk:[1,1],batu:[3.2,3.2],pita:[1.12,.28],paving:[4,4],aspal:[3,3],rumput:[5,5],blok:[1.6,1.6],anyam:[2.2,1.8],dek:[2.4,2.4],pagar:[1.6,1.6],jaring:[.9,.9]};
KA.UK=UK;
const L=(k,o)=>new THREE.MeshLambertMaterial(Object.assign({vertexColors:true},T[k]?{map:T[k]}:{},o));
const kilap=r=>({envMap:pantul,combine:THREE.MixOperation,reflectivity:r});
KA.MAT={padat:L(),jendela:L('jendela',kilap(.1)),pintu:L('pintu',kilap(.08)),kaca:L('kaca',kilap(.24)),air:L(null,kilap(.45)),jaring:L('jaring',{alphaTest:.35,side:THREE.DoubleSide}),daun:L('daun',{alphaTest:.45,side:THREE.DoubleSide}),bening:L(null,{transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide})};
for(const k in UK)if(!KA.MAT[k])KA.MAT[k]=L(k);
/* daun tidak ikut dihitung cahayanya: terang-gelapnya sudah ada di gambar, sehingga kedua sisinya sama */
for(const k of['daun','tajuk'])KA.MAT[k]=new THREE.MeshBasicMaterial({vertexColors:true,map:T[k],alphaTest:.45,side:THREE.DoubleSide});KA.MAT.gelap=L(null,kilap(.05));KA.MAT.semai=new THREE.MeshBasicMaterial({vertexColors:true,map:T.semai,alphaTest:.4,side:THREE.DoubleSide});KA.MAT.jendelaT=L('jendelaT',kilap(.1));
/* tanaman hias dari atlas gambar yang sama dengan rumah sakit virtual */
KA.MAT.tanaman=new THREE.MeshBasicMaterial({vertexColors:true,alphaTest:.42,side:THREE.DoubleSide,visible:false});KA.MAT.lampu=new THREE.MeshBasicMaterial({vertexColors:true});
/* gambar yang lebih rinci menggantikan tekstur buatan begitu selesai dimuat; bila gagal, tekstur buatan tetap dipakai */
KA.muat=(berkas,pakai)=>{if(location.protocol==='file:')return;const i=new Image();i.onload=()=>pakai(i);i.src='kampus/tekstur/'+berkas};
KA.gantiGambar=(tex,berkas,terang=1,n=512,m=n)=>KA.muat(berkas,i=>{const c=document.createElement('canvas');c.width=n;c.height=m;const g=c.getContext('2d');g.drawImage(i,0,0,n,m);if(terang>1){g.globalCompositeOperation='lighter';g.globalAlpha=terang-1;g.drawImage(i,0,0,n,m)}tex.image=c;tex.needsUpdate=true});
KA.gantiGambar(T.kayu,'kayu.jpg',1.32);KA.gantiGambar(T.batu,'batu.jpg',1.2);/* motif anyaman bidai dari masterplan hal. 31 */KA.gantiGambar(T.anyam,'bidai.jpg',1.16);
KA.muat('tanaman.webp',i=>{const t=new THREE.Texture(i);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;Object.assign(KA.MAT.tanaman,{map:t,visible:true,needsUpdate:true})});
const bayangDaun=k=>new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:T[k],alphaTest:.45,side:THREE.DoubleSide});

/* ---------- penyusun ---------- */
let buf={};KA.halangan=[];
/* tanda = nomor gedung x 10 + lantai. Bagian bertanda disembunyikan saat pengunjung berada di lantai itu, lalu diganti interior */
KA.tanda=0;KA.teduh=null;
/* kumpulkan bidang ke wadah sementara: dipakai interior */
KA.wadah=f=>{const b=buf,t=KA.tanda;buf={};KA.tanda=0;try{f();return buf}finally{buf=b;KA.tanda=t}};
KA.geo=b=>{const g=new THREE.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));f('position',b.p,3);f('normal',b.n,3);f('color',b.c,3);f('uv',b.t,2);g.setIndex(b.i);return g};
/* poligon datar, titik berlawanan arah jarum jam dilihat dari luar */
KA.poli=(P,k,col,uv,dua)=>{const b=buf[k]||(buf[k]={p:[],n:[],c:[],t:[],i:[],g:[]}),v=P.map(p=>V(...p)),n=V(0,0,0);
 for(let i=1;i<v.length-1&&n.lengthSq()<1e-10;i++)n.copy(v[i]).sub(v[0]).cross(v[i+1].clone().sub(v[0]));if(k==='daun'||k==='tajuk')n.set(0,1,0);n.normalize();
 const u=UK[k],ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z),n0=b.p.length/3,c=lin(col===undefined?0xffffff:col),i0=b.i.length;if(KA.teduh)c.multiplyScalar(KA.teduh(n));
 v.forEach((p,i)=>{b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.c.push(c.r,c.g,c.b);
  if(uv)b.t.push(...uv[i]);else if(!u)b.t.push(0,0);else if(ay>.75)b.t.push(p.x/u[0],p.z/u[1]);else if(ax>az)b.t.push(p.z/u[0],p.y/u[1]);else b.t.push(p.x/u[0],p.y/u[1])});
 for(let i=1;i<P.length-1;i++)b.i.push(n0,n0+i,n0+i+1);
 if(KA.tanda){const a=b.g[b.g.length-1];if(a&&a[0]===KA.tanda&&a[2]===i0)a[2]=b.i.length;else b.g.push([KA.tanda,i0,b.i.length])}
 if(dua)KA.poli(P.slice().reverse(),k,col,uv&&uv.slice().reverse())};
/* kotak; lewat = muka yang tidak perlu digambar, misalnya 'b' (bawah), 'a' (atas), 'u' 's' 'l' 't' (utara, selatan, barat, timur) */
KA.kotak=(x0,x1,y0,y1,z0,z1,k,col,lewat='')=>{if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];const q=(s,...P)=>{if(!lewat.includes(s))KA.poli(P,k,col)};
 q('s',[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);q('u',[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);q('t',[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);q('l',[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);q('a',[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);q('b',[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1])};
/* benda bertepi tumpul dengan bayangan halus: 44 segitiga. miring = geseran sisi atas [x, z] */
const sudut=(H,r)=>{const P=[],N=[];for(let i=0;i<8;i++){const t=[i&1,i>>1&1,i>>2&1].map(v=>v*2-1);for(let a=0;a<3;a++){P.push(t.map((s,b)=>s*(H[b]-(b===a?0:r))));N.push(V(...t.map((s,b)=>s*(b===a?1:.3))).normalize())}}return[P,N]};
const SEGI=(()=>{const[P]=sudut([1,1,1],.2),I=[],id=(i,a)=>i*3+a,tri=(a,b,c)=>{const A=V(...P[a]),B=V(...P[b]),C=V(...P[c]);B.clone().sub(A).cross(C.clone().sub(A)).dot(A.clone().add(B).add(C))>0?I.push(a,b,c):I.push(a,c,b)},quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
 for(let a=0;a<3;a++){const b=(a+1)%3,c=(a+2)%3;for(const u of[0,1]){const f=(i,j)=>id(u<<a|i<<b|j<<c,a);quad(f(0,0),f(1,0),f(1,1),f(0,1));for(const v of[0,1]){const e=i=>u<<b|v<<c|i<<a;quad(id(e(0),b),id(e(1),b),id(e(1),c),id(e(0),c))}}}for(let i=0;i<8;i++)tri(id(i,0),id(i,1),id(i,2));return I})();
KA.empuk=(x0,x1,y0,y1,z0,z1,k,col,r=.03,miring)=>{if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];const b=buf[k]||(buf[k]={p:[],n:[],c:[],t:[],i:[],g:[]}),H=[(x1-x0)/2,(y1-y0)/2,(z1-z0)/2],[P,N]=sudut(H,Math.min(r,...H.map(v=>v*.95))),w=lin(col),n0=b.p.length/3,i0=b.i.length;
 P.forEach((p,i)=>{const n=N[i],s=KA.teduh?KA.teduh(n,1):1,h=(p[1]/H[1]+1)/2;b.p.push((x0+x1)/2+p[0]+(miring?miring[0]*h:0),(y0+y1)/2+p[1],(z0+z1)/2+p[2]+(miring?miring[1]*h:0));b.n.push(n.x,n.y,n.z);b.c.push(w.r*s,w.g*s,w.b*s);b.t.push(0,0)});for(const i of SEGI)b.i.push(n0+i);(b.s||(b.s=[])).push([i0,b.i.length,n0]);if(KA.tanda)b.g.push([KA.tanda,i0,b.i.length])};
/* versi sederhana untuk dilihat dari jauh: benda bertepi tumpul menjadi balok 12 segitiga dari titik yang sama */
const BALOK=(()=>{const I=[];for(const[a,b,c,d]of[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])I.push(a,c,b,a,d,c);return I.map(i=>i*3+1)})();
KA.kasar=b=>{const o=[];let p=0;for(const[i0,i1,n0]of b.s){for(;p<i0;p++)o.push(b.i[p]);if(n0>=0)for(const i of BALOK)o.push(n0+i);p=i1}for(;p<b.i.length;p++)o.push(b.i[p]);return o};
/* kartu tanaman bersilang; n = jumlah kartu */
const TANAMAN={keladi:[2,426,440,222],pakis:[510,410,512,240],puring:[14,704,310,308],bunga:[334,806,348,214],rumput:[690,736,332,284]};
KA.kartu=(x,y,z,w,h,jenis,a=0,n=2,c=0xffffff)=>{const r=TANAMAN[jenis],u0=r[0]/1024,u1=(r[0]+r[2])/1024,v0=1-(r[1]+r[3])/1024,v1=1-r[1]/1024;for(let i=0;i<n;i++){const t=a+i*Math.PI/n,p=Math.cos(t)*w/2,q=Math.sin(t)*w/2;KA.poli([[x-p,y,z-q],[x+p,y,z+q],[x+p,y+h,z+q],[x-p,y+h,z-q]],'tanaman',c,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]])}};
/* plafon kayu di bawah kanopi dengan deret lampu tanam */
KA.plafonKayu=(x0,x1,z0,z1,y,nx=3,nz=2,c=0x96745c)=>{KA.poli([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],'kayu',c);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=x0+(x1-x0)*(i+.5)/nx,z=z0+(z1-z0)*(j+.5)/nz;KA.poli([[x-.16,y-.015,z-.16],[x+.16,y-.015,z-.16],[x+.16,y-.015,z+.16],[x-.16,y-.015,z+.16]],'lampu',0xfff3d6)}};
/* gabungkan wadah b ke a */
KA.gabung=(a,b)=>{for(const k in b){const q=b[k],o=a[k]||(a[k]={p:[],n:[],c:[],t:[],i:[],g:[]}),n0=o.p.length/3,i0=o.i.length;if(q.s)(o.s||(o.s=[])).push(...q.s.map(r=>[r[0]+i0,r[1]+i0,r[2]<0?-1:r[2]+n0]));for(const f of['p','n','c','t'])for(const v of q[f])o[f].push(v);for(const v of q.i)o.i.push(v+n0)}};
/* batang miring dari a ke b, penampang persegi w */
KA.batang=(a,b,w,k,col)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A).normalize(),s=(Math.abs(d.y)>.95?V(1,0,0):V(0,1,0)).cross(d).normalize().multiplyScalar(w/2),t=d.clone().cross(s).normalize().multiplyScalar(w/2),R=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>s.clone().multiplyScalar(i).addScaledVector(t,j));
 for(let i=0;i<4;i++){const p=R[i],q=R[(i+1)%4],f=(o,r)=>o.clone().add(r).toArray();KA.poli([f(A,p),f(A,q),f(B,q),f(B,p)],k,col)}};
/* silinder atau elips tegak: sisi, tutup atas, tutup bawah */
KA.tabung=(x,z,rx,rz,y0,y1,k,col,o={})=>{const s=o.seg||24,r2=o.r2===undefined?1:o.r2,P=(i,y,f)=>{const a=i/s*Math.PI*2;return[x+Math.sin(a)*rx*f,y,z+Math.cos(a)*rz*f]},b0=buf[k],i0=b0?b0.i.length:0,u=UK[k]||[1,1],kel=2*Math.PI*Math.sqrt((rx*rx+rz*rz)/2);
 if(o.sisi!==false)for(let i=0;i<s;i++){const a=i/s*kel/u[0],b=(i+1)/s*kel/u[0];KA.poli([P(i,y0,1),P(i+1,y0,1),P(i+1,y1,r2),P(i,y1,r2)],k,col,[[a,y0/u[1]],[b,y0/u[1]],[b,y1/u[1]],[a,y1/u[1]]],o.dua)}
 if(o.atas!==false&&r2)KA.poli([...Array(s).keys()].map(i=>P(i,y1,r2)),o.ka||k,o.ca===undefined?col:o.ca);if(o.bawah)KA.poli([...Array(s).keys()].reverse().map(i=>P(i,y0,1)),k,col);
 /* botol dan leher alat yang sangat kecil tidak digambar dari jauh */
 if(rx<.05&&s<8&&KA.teduh){const b=buf[k];(b.s||(b.s=[])).push([i0,b.i.length,-1])}};
/* cincin datar */
KA.cincin=(x,z,r0,r1,y,k,col,s=32,a0=0,a1=Math.PI*2)=>{for(let i=0;i<s;i++){const a=a0+(a1-a0)*i/s,b=a0+(a1-a0)*(i+1)/s,p=(r,t)=>[x+Math.sin(t)*r,y,z+Math.cos(t)*r];KA.poli([p(r1,a),p(r1,b),p(r0,b),p(r0,a)],k,col)}};
/* bingkai sebuah sisi gedung. sisi: S, U, T, B; garis = letak bidang; u berjalan ke kanan dilihat dari luar */
KA.sisi=(arah,garis,awal)=>{const f={S:(u,d)=>[awal+u,garis+d],U:(u,d)=>[awal-u,garis-d],T:(u,d)=>[garis+d,awal-u],B:(u,d)=>[garis-d,awal+u]}[arah],dalam={S:'u',U:'s',T:'l',B:'t'}[arah];
 return{f,k(u0,u1,y0,y1,d0,d1,k,c,lewat=''){const a=f(u0,d0),b=f(u1,d1);KA.kotak(a[0],b[0],y0,y1,a[1],b[1],k,c,lewat+(d0<=0?dalam:''))},
  /* bidang bertekstur yang diulang tiap n bentang */
  q(u0,u1,y0,y1,d,k,c,n){const a=f(u0,d),b=f(u1,d);KA.poli([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],k,c,n?[[0,0],[n,0],[n,1],[0,1]]:0)},
  p(P,k,c,dua){KA.poli(P.map(([u,y,d])=>{const a=f(u,d);return[a[0],y,a[1]]}),k,c,0,dua)}}};
KA.halang=(x0,x1,z0,z1)=>KA.halangan.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1)]);
/* tulisan pada bidang: P = pusat, lebar meter, putar terhadap sumbu Y */
KA.tulisan=[];
KA.tulis=(baris,x,y,z,lebar,putar,o={})=>{const w=1024,h=o.h||256,t=kanvas(w,h,g=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';baris.forEach(([s,c,px,yy])=>{g.fillStyle=c;g.font=`700 ${px}px ${o.font||'Inter,Arial,sans-serif'}`;g.fillText(s,w/2,yy,w-20)})},{ulang:false});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(lebar,lebar*h/w),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,y,z);m.rotation.y=putar||0;KA.tulisan.push(m)};
/* logo resmi dari berkas pengguna, dipasang apa adanya (650 x 150, latar tembus pandang) */
KA.logo=(x,y,z,lebar,putar)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(lebar,lebar*150/650),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,visible:false}));KA.muat('logo-poltekkes.png',i=>{const t=new THREE.Texture(i);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;Object.assign(m.material,{map:t,visible:true,needsUpdate:true})});m.position.set(x,y,z);m.rotation.y=putar||0;KA.tulisan.push(m)};
/* bahan yang banyak segitiganya dibagi sembilan petak supaya yang di luar pandangan tidak digambar. Titiknya tetap dipakai bersama */
function petak(b){const g=KA.geo(b);if(b.i.length<9000)return[[g,b.g]];const C=Array.from({length:9},()=>({i:[],g:[],k:new THREE.Box3()})),v=V(0,0,0),t=new Int32Array(b.i.length/3);for(const[n,a,e]of b.g)for(let j=a;j<e;j+=3)t[j/3]=n;
 for(let j=0;j<b.i.length;j+=3){const q=b.i[j]*3,f=a=>a<-32?0:a<32?1:2,c=C[f(b.p[q])*3+f(b.p[q+2])],n=t[j/3];if(n){const a=c.g[c.g.length-1];if(a&&a[0]===n&&a[2]===c.i.length)a[2]+=3;else c.g.push([n,c.i.length,c.i.length+3])}for(let k=0;k<3;k++){const o=b.i[j+k];c.i.push(o);c.k.expandByPoint(v.set(b.p[o*3],b.p[o*3+1],b.p[o*3+2]))}}
 return C.filter(c=>c.i.length).map(c=>{const o=new THREE.BufferGeometry();for(const n in g.attributes)o.setAttribute(n,g.attributes[n]);o.setIndex(c.i);o.boundingBox=c.k;o.boundingSphere=c.k.getBoundingSphere(new THREE.Sphere());return[o,c.g]})}
/* satukan menjadi satu mesh per bahan */
KA.rakit=S=>{const G=new THREE.Group();G.name='kampus-a';for(const k in buf){const b=buf[k];for(const[g,tanda]of petak(b)){
  const m=new THREE.Mesh(g,KA.MAT[k]);m.name=k;m.userData.tanda=tanda;m.userData.utuh=g.index;m.matrixAutoUpdate=false;m.receiveShadow=!/^(daun|tajuk|bening|tanaman|lampu|semai)$/.test(k);m.castShadow=!/^(aspal|rumput|blok|paving|air|bening|tanaman|lampu|semai)$/.test(k);if(k==='daun'||k==='tajuk'||k==='jaring')m.customDepthMaterial=bayangDaun(k);m.renderOrder=/^(aspal|rumput|blok|paving|dek)$/.test(k)?2:k==='daun'||k==='tajuk'?3:k==='bening'?6:1;G.add(m)}delete buf[k]}
 for(const m of KA.tulisan)G.add(m);S.add(G);
 /* t = tanda yang disembunyikan, 0 = tampilkan semua */
 const simpan={};KA.sembunyi=t=>{/* perpustakaan tampil utuh tiga lantai karena tangganya terbuka */if(t>70&&t<74)t=70;for(const m of G.children){const u=m.userData;if(!u.tanda||!u.tanda.length)continue;const R=u.tanda.filter(r=>t===70?r[0]>70&&r[0]<74:r[0]===t);if(!R.length){m.geometry.setIndex(u.utuh);continue}const key=m.id+'_'+t;if(!simpan[key]){const a=u.utuh.array,o=new a.constructor(a.length-R.reduce((s,r)=>s+r[2]-r[1],0));let p=0,q=0;for(const r of R){o.set(a.subarray(p,r[1]),q);q+=r[1]-p;p=r[2]}o.set(a.subarray(p),q);simpan[key]=new THREE.BufferAttribute(o,1)}m.geometry.setIndex(simpan[key])}};return G};
})();
