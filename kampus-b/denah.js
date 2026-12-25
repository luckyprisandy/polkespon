/* AVATAR · Kampus B — denah: ruang, pintu, lantai yang bisa diinjak, tangga, dan dinding penghalang.
   Dibaca dari denah lantai 1-5 masterplan 27.10.2026 (hal. 33-37). Ketinggian lantai +5,00 dan +9,00 tertulis di denah;
   lantai di atasnya meneruskan jarak 4 m. Tinggi lantai asrama tidak tertulis, jadi diperkirakan.
   Berkas ini hanya data dan aturan gerak. Gambar luar ada di gedung.js, isi ruang di isi.js. */
(function(){
const{X,Z}=KB,LANTAI=KB.LANTAI=[],TEMBOK=KB.TEMBOK=[],PINTU=KB.PINTU=[],RUANG=KB.RUANG=[],GARIS=[],LUBANG=[];
KB.H=[0,5,9,13,17];KB.ATAP=21;KB.HA=n=>n===1?0:4.2+(n-2)*3.6;
const M=p=>2551-p;KB.M=M;                       /* cermin kiri-kanan, sumbu di x = 1275,5 */
/* ---------- pencatat ---------- */
const datar=KB.datar=(a,b,c,d,y)=>LANTAI.push({r:[X(a),X(b),Z(c),Z(d)],y});
const tembok=KB.tembok=(x0,x1,z0,z1,y0,y1)=>TEMBOK.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1),y0,y1]);
const padat=(a,b,c,d,y0,y1)=>tembok(X(a),X(b),Z(c),Z(d),y0,y1);
/* sumbu 'x' = dinding memanjang ke arah x pada z = garis. jenis 'lubang' = bukaan tanpa daun pintu */
const pintu=(sumbu,garis,u,y,w=1,h=2.2,jenis='kayu')=>PINTU.push(sumbu==='x'?{sumbu,garis:Z(garis),u:X(u),y,w,h,jenis}:{sumbu,garis:X(garis),u:Z(u),y,w,h,jenis});
/* bukaan selebar a..b setinggi ruang */
const lubang=(sumbu,garis,a,b,y,h=3.5)=>{const f=sumbu==='x'?X:Z,g=sumbu==='x'?Z:X;PINTU.push({sumbu,garis:g(garis),u:(f(a)+f(b))/2,y,w:f(b)-f(a),h,jenis:'lubang'})};
const ruang=(nama,gd,zona,lt,y,a,b,c,d,jenis,o={})=>{const r={nama,gd,zona,lt,y,x0:X(a),x1:X(b),z0:Z(c),z1:Z(d),jenis,h:o.h||3.5,jendela:o.j||'',kaca:o.k||'',buka:o.buka||'',o};RUANG.push(r);
 for(const[s,sb,g,p,q]of[['U','x',r.z0,r.x0,r.x1],['S','x',r.z1,r.x0,r.x1],['B','z',r.x0,r.z0,r.z1],['T','z',r.x1,r.z0,r.z1]])if(!r.buka.includes(s))GARIS.push([sb,g,p,q,y,y+r.h]);return r};
KB.lubangPada=(sumbu,garis,a,b,y0,y1,t=.42)=>PINTU.filter(d=>d.sumbu===sumbu&&Math.abs(d.garis-garis)<t&&d.u+d.w/2>a+.02&&d.u-d.w/2<b-.02&&d.y<y1-.3&&d.y+d.h>y0+.05);

/* ---------- tangga dua lajur dengan bordes ----------
   ujung = sisi tempat pintu dan bordes lantai: 1 di sisi besar sumbu, -1 di sisi kecil */
KB.TANGGA=[];
function tangga(id,gd,a,b,c,d,sumbu,ujung,ys,o={}){const x0=X(a),x1=X(b),z0=Z(c),z1=Z(d),bd=o.bordes||1.35,r=[x0,x1,z0,z1],pj=sumbu==='x'?[x0,x1]:[z0,z1],lb=sumbu==='x'?[z0,z1]:[x0,x1],tg=(lb[0]+lb[1])/2;
 LUBANG.push([...r,ys[0]-1,ys[ys.length-1]+1]);
 /* t = 0 di pintu, 1 di bordes jauh */const p0=ujung>0?pj[1]-bd:pj[0]+bd,p1=ujung>0?pj[0]+bd:pj[1]-bd,kot=(u0,u1,v0,v1)=>sumbu==='x'?[Math.min(u0,u1),Math.max(u0,u1),v0,v1]:[v0,v1,Math.min(u0,u1),Math.max(u0,u1)],pint=ujung>0?pj[1]:pj[0],jauh=ujung>0?pj[0]:pj[1];
 const T={id,gd,r,sumbu,ujung,ys,p0,p1,tg,lb,pint,jauh,bd,zona:'tg-'+id};KB.TANGGA.push(T);
 ys.forEach((y,i)=>{LANTAI.push({r:kot(p0,pint,lb[0],lb[1]),y,tangga:1});const g=i<ys.length-1;
  if(g){const m=(y+ys[i+1])/2,ramp=(v0,v1,ya,yb)=>LANTAI.push({r:kot(p0,p1,v0,v1),tangga:1,f:(x,z)=>{const u=((sumbu==='x'?x:z)-p0)/(p1-p0);return ya+(yb-ya)*Math.max(0,Math.min(1,u))}});
   ramp(lb[0],tg,y,m);ramp(tg,lb[1],ys[i+1],m);LANTAI.push({r:kot(p1,jauh,lb[0],lb[1]),y:m,tangga:1});
   const s=kot(p0,p1,tg-.05,tg+.05);TEMBOK.push([...s,y,ys[i+1]+.9]);
   for(const[sb,gr,e,f]of[['x',z0,x0,x1],['x',z1,x0,x1],['z',x0,z0,z1],['z',x1,z0,z1]])GARIS.push([sb,gr,e,f,y,ys[i+1]])}
  else for(const[sb,gr,e,f]of[['x',z0,x0,x1],['x',z1,x0,x1],['z',x0,z0,z1],['z',x1,z0,z1]])GARIS.push([sb,gr,e,f,y,y+3.4]);
  const q=(o.pintu&&o.pintu[i])||null;if(q)pintu(...q);else PINTU.push({sumbu:sumbu==='x'?'z':'x',garis:pint,u:tg,y,w:1.1,h:2.2,jenis:'kayu'})});return T}

/* ---------- lift ----------
   a..d = ruang luncur (kotak bersilang di denah), s = sisi tempat pintunya. u = sepanjang pintu, v = ke dalam dari bidang pintu.
   Kabin dan pintunya digambar dan digerakkan di lift.js */
KB.LIFT=[];const KBN=KB.KABIN={lb:1.3,t:2.15,u1:1,v0:.2,v1:2.3};
function lift(id,gd,a,b,c,d,s,ys,top){const r=[X(a),X(b),Z(c),Z(d)],sx=s==='T'||s==='B',g={T:r[1],B:r[0],S:r[3],U:r[2]}[s],n=s==='T'||s==='S'?-1:1,u=sx?(r[2]+r[3])/2:(r[0]+r[1])/2,L=sx?(r[3]-r[2])/2:(r[1]-r[0])/2,dl=sx?r[1]-r[0]:r[3]-r[2];
 const k=(p,q,v,w)=>sx?[g+n*v,g+n*w,u+p,u+q]:[u+p,u+q,g+n*v,g+n*w],T=(...q)=>{const m=k(...q);tembok(...m,0,top)};
 T(-L,-KBN.u1,0,dl);T(KBN.u1,L,0,dl);T(-KBN.u1,KBN.u1,KBN.v1,dl);T(-KBN.u1,-KBN.lb/2,0,KBN.v0);T(KBN.lb/2,KBN.u1,0,KBN.v0);
 const rapi=q=>[Math.min(q[0],q[1]),Math.max(q[0],q[1]),Math.min(q[2],q[3]),Math.max(q[2],q[3])];
 for(const y of ys){LANTAI.push({r:rapi(k(-KBN.u1,KBN.u1,-.3,KBN.v1)),y});PINTU.push({sumbu:sx?'z':'x',garis:g,u,y,w:KBN.lb,h:KBN.t,jenis:'lift'})}
 KB.LIFT.push({id,gd,r,s,g,u,ys,depan:rapi(k(-1.1,1.1,-1.5,0))})}

/* ---------- 4 dan 5. Akademik dan Fasilitas Penunjang: bentuk U, lantai 2-5 di atas parkir ---------- */
const H=KB.H,ZR=[533,583,632,681,730,779];
for(const s of[0,1]){const m=s?M:p=>p,rg=(n,z,lt,y,a,b,c,d,j,o={})=>{if(s){[a,b]=[M(b),M(a)];o=Object.assign({},o,{j:(o.j||'').replace(/[TB]/g,q=>q==='T'?'B':'T')})}return ruang(n,s?'Gedung Akademik B':'Gedung Akademik A',z,lt,y,a,b,c,d,j,o)},sy=s?'T':'B',jur=s?'Kebidanan':'Keperawatan';
 for(let l=2;l<=5;l++){const y=H[l-1],z='ak-'+l+sy;datar(s?1374:1081,s?1470:1177,530,875,y);
  const kamar=l===2?ZR.slice(0,5).map((q,i)=>[`Lab ${jur} ${i+1}`,q,ZR[i+1],s?'maternal':'labrawat']):l===5?ZR.slice(0,5).map((q,i)=>[`Ruang Kelas Reguler ${i+1}`,q,ZR[i+1],'kelas']):[['Ruang Kelas Besar',533,632,'kelas'],...[632,681,730].map((q,i)=>[`Ruang Kelas Reguler ${i+1}`,q,q+49,'kelas'])];
  for(const[n,a,b,j]of kamar){rg(n,z,l,y,1082,1159,a,b,j,{j:'BT'});pintu('z',m(1159),a+9,y);if(b-a>60)pintu('z',m(1159),b-9,y)}
  /* tepi teras dan selasar */const rel=(a,b,c,d)=>padat(m(a),m(b),c,d,y,y+1.1);rel(1176.4,1177.4,530,875);rel(1081,1082,779,823);if(l>3)rel(1121,1177,874,875);else{rel(1121,1133,874,875);rel(1150,1177,874,875)}
  if(s&&l>1)rg('Gudang alat',z,l,y,1082,1136,849,874,'gudang'),pintu('z',m(1136),861,y);
  /* selasar menuju gedung administrasi, lantai 2 dan 3 */if(l<4){datar(m(1133),m(1150),875,949,y);if(s)datar(1401,1418,875,1069,y),padat(1400.4,1401.4,875,1069,y,y+1.1),padat(1417.5,1418.5,875,900,y,y+1.1);else padat(1132,1133,875,900,y,y+1.1),padat(1150,1151,875,949,y,y+1.1)}}
 const ka=s?1430:1082,kb=s?1469:1121;tangga(s?'2':'1',s?'Gedung Akademik B':'Gedung Akademik A',ka,kb,485,505,'x',s?-1:1,H);lift(s?2:1,s?'Gedung Akademik B':'Gedung Akademik A',ka,kb,505,532,s?'B':'T',H,23);
 tangga(s?'4':'3',s?'Gedung Akademik B':'Gedung Akademik A',ka,kb,823,848,'x',s?-1:1,H);if(!s)lift(3,'Gedung Akademik A',ka,kb,848,875,'T',H,23)}
/* sayap belakang: Fasilitas Penunjang */
{const P='Fasilitas Penunjang';for(let l=2;l<=5;l++){const y=H[l-1],z='ak-'+l+'U',r=(n,a,b,c,d,j,o)=>ruang(n,P,z,l,y,a,b,c,d,j,o),pS=x=>pintu('x',484,x,y),pD=x=>pintu('x',511,x,y,1.8,2.3,'kaca');datar(1081,1470,433,530,y);
  for(const q of[0,1]){const m=q?M:p=>p;r('Toilet',...(q?[M(1176),M(1152)]:[1152,1176]),484,511,'toilet');pintu('x',511,m(1164),y,.95)}
  const teras=(n,a,b,j)=>{r(n,a,b,433,484,j,{j:'U'});r(n,1176,1375,484,511,j,{j:'S',sambung:1});lubang('x',484,1176.5,1374.5,y)};
  if(l===2){r('Ruang Ganti dan Loker',1082,1152,433,484,'loker',{j:'U'});r('Ruang Ganti dan Loker',1399,1469,433,484,'loker',{j:'U'});teras('Perpustakaan',1152,1399,'pustaka');pS(1137);pS(1414);pD(1275.5)}
  if(l===3){r('Lab Anatomi dan Biomedis',1082,1156,433,484,'anatomi',{j:'U'});r('CSSD: Sterilisasi dan Pembersihan Alat Medis',1395,1469,433,484,'cssd',{j:'U'});teras('OSCE Bersama Keperawatan-Kebidanan',1156,1395,'osce');pS(1137);pS(1414);pD(1202);pD(1349)}
  if(l===4){r('Ruang Kelas Reguler 4',1082,1176,433,484,'kelas',{j:'U'});r('Ruang Kelas Reguler 5',1375,1469,433,484,'kelas',{j:'U'});r('OSCE Bersama Keperawatan-Kebidanan',1176,1375,433,511,'osce',{j:'US'});pS(1137);pS(1414);pD(1202);pD(1349)}
  if(l===5){r('Clinical Skills Bersama',1082,1275.5,433,484,'labrawat',{j:'U'});r('Clinical Skills Bersama',1176,1275.5,484,511,'labrawat',{j:'S',sambung:1});r('Maternal-Neonatal Bersama',1275.5,1469,433,484,'maternal',{j:'U'});r('Maternal-Neonatal Bersama',1275.5,1375,484,511,'maternal',{j:'S',sambung:1});lubang('x',484,1176.5,1274.5,y);lubang('x',484,1276.5,1374.5,y);pS(1137);pS(1414);pD(1230);pD(1321)}
  /* tepi selasar ke halaman; di lantai 2 terbuka ke dek tempat duduk bertangga */
  if(l===2){padat(1177,1201,529.4,530.4,y,y+1.1);padat(1349,1374,529.4,530.4,y,y+1.1)}else padat(1177,1374,529.4,530.4,y,y+1.1)}
 /* lantai 1: kantin dan toilet, sisanya parkir */
 ruang('Kantin',P,'ak-1U',1,0,1176,1375,484,528,'kantin',{h:4.3,k:'S'});for(const g of[1176,1375])pintu('z',g,520,0,1.8,2.4,'kaca');lubang('x',528,1206,1345,0,4.3);for(const q of[0,1]){ruang('Toilet',P,'ak-1U',1,0,...(q?[M(1176),M(1152)]:[1152,1176]),484,511,'toilet',{h:4.3});pintu('x',511,q?M(1164):1164,0,.95)}}
/* dek dan tempat duduk bertangga dari lantai 2 turun ke halaman */
const AM=KB.AMFI={x0:1201,x1:1349,z0:548,z1:640,n:10,ta:1264,tb:1287,z2:675};datar(1201,1349,530,548,5);
{const L=(AM.z1-AM.z0)/AM.n;for(let i=0;i<AM.n;i++){const y=5-(i+1)*.47;for(const[a,b]of[[AM.x0,AM.ta],[AM.tb,AM.x1]])datar(a,b,AM.z0+i*L,AM.z0+(i+1)*L,y)}
 LANTAI.push({r:[X(AM.ta),X(AM.tb),Z(AM.z0),Z(AM.z2)],f:(x,z)=>5*(1-(z-Z(AM.z0))/(Z(AM.z2)-Z(AM.z0)))});
 /* kolong tertutup di bawah undakan yang rendah */padat(AM.x0,AM.x1,612,641,0,1.4);for(const x of[AM.x0,AM.x1])padat(x-.4,x+.4,530,640,.3,5.8);for(const x of[AM.ta,AM.tb])TEMBOK.push([X(x)-.05,X(x)+.05,Z(640),Z(675),0,1.6])}

/* ---------- 1. Auditorium ---------- */
{const G='Auditorium',z='aud-1',r=(n,a,b,c,d,j,o={})=>ruang(n,G,o.z||z,1,0,a,b,c,d,j,Object.assign({h:4.4},o));
 r('Aula Auditorium',1214,1337,838,1067,'aula',{h:13.2,z:'aula'});r('Ruang Persiapan Panggung',1200,1351,825,838,'lobi',{h:4.4,polos:1});pintu('x',838,1222,0,.95);pintu('x',838,1329,0,.95);
 r('Lobi Auditorium',1237,1314,1067,1104,'lobi',{polos:1});r('Lobi Auditorium',1201,1350,1104,1152,'lobi',{k:'S'});lubang('x',1104,1238,1313,0,4.4);
 for(const x of[1262,1289])pintu('x',1067,x,0,1.8,2.4,'kaca');for(const x of[1254,1275.5,1297])pintu('x',1152,x,0,1.8,2.5,'kaca');
 r('Ruang EO dan Marketing',1190,1237,1067,1104,'kantor');pintu('z',1237,1095,0);r('VIP Lounge',1314,1362,1067,1104,'lobi');pintu('z',1314,1095,0);
 for(const q of[0,1]){const m=(a,b)=>q?[M(b),M(a)]:[a,b],p=x=>q?M(x):x;
  r('Toilet Auditorium',...m(1190,1214),993,1067,'toilet');pintu('z',p(1190),1030,0,.95);
  r('Koridor',...m(q?1175:1180,1190),993,1104,'koridor');r('Koridor',...m(q?1175:1180,1201),1104,1117,'koridor');lubang('x',1104,...m(q?1175.5:1180.5,1189.5),0,4.4);lubang('z',p(1201),1104.5,1116.5,0,4.4);
  r('Koridor',...m(1132,1214),970,993,'koridor');lubang('x',993,...m(q?1175.5:1180.5,1189.5),0,4.4);pintu('z',p(1132),981,0,1.8,2.4,'kaca');pintu('z',p(1214),981,0,1.8,2.4,'kaca');
  r(q?'Gudang Umum':'Gudang Furnitur',...m(q?1175:1180,1214),895,960,'gudang');pintu('z',p(1214),905,0);
  /* tribun: tangga dari koridor ke lorong tengah +7,4 */tangga(q?'12':'11',G,...m(1181,1200.5),1117,1168,'z',-1,[0,7.4],{bordes:1.2});
  ruang('Toilet Tribun',G,'aula',2,5,...m(1152,1201),876,925,'toilet');pintu('z',p(1201),917,5,.95)}
 /* tribun: undakan mengelilingi aula. t = 0 di tepi dalam (+5,0), 1 di lorong atas (+7,4) */
 const T=KB.TRIBUN={x0:1152,xa:1158,xb:1201,xi:1214,z0:925,zi:1058,za:1067,zb:1108,zc:1117,zd:1174,n:8,m:10,y0:5,y1:7.4,y2:10.4},W=X(T.xb)-X(T.xa),D=Z(T.zb)-Z(T.za),cx=X(1275.5),lx=cx-X(T.xb);
 const naik=(x,z)=>{const u=Math.max((Math.abs(x-cx)-lx)/W,(z-Z(T.za))/D);return T.y0+(T.y1-T.y0)*Math.max(0,Math.min(1,u))};KB.naikTribun=naik;
 for(const[a,b]of[[T.x0,T.xi],[M(T.xi),M(T.x0)]])LANTAI.push({r:[X(a),X(b),Z(T.z0),Z(T.zc)],f:naik});LANTAI.push({r:[X(T.xi),X(M(T.xi)),Z(T.zi),Z(T.zc)],f:naik});
 for(const[a,b]of[[T.xb,T.xi],[M(T.xi),M(T.xb)]])datar(a,b,876,925,5);
 for(const[a,b]of[[1152,1201],[1350,1399]])datar(a,b,876,925,5);
 LANTAI.push({r:[X(1201),X(1350),Z(T.zc),Z(T.zd)],f:(x,z)=>T.y1+(T.y2-T.y1)*Math.max(0,(z-Z(T.zc))/(Z(T.zd)-Z(T.zc)))});
 /* dinding dan pagar tribun */const B=(a,b,c,d,y0,y1)=>padat(a,b,c,d,y0,y1);for(const q of[0,1]){const p=x=>q?M(x):x;B(p(1213.4),p(1214.4),874,1058,5,6.1);B(p(1151),p(1152),874,1118,5,13);B(p(1152),p(1201),924.5,925.5,5,7.5);B(p(1200),p(1201),1118,1175,7,13);GARIS.push(['x',Z(1117),X(q?1351:1152),X(q?1399:1200),7,12]);B(p(1201),p(1214),874.5,875.5,5,8)}B(1214,1337,1057.4,1058.4,5,6.1);B(1200,1351,1174,1175,7,13);
 /* panggung, dengan jalan samping di kiri dan kanan */datar(1232,1319,839,869,1);padat(1232,1319,839,869,0,.95);for(const[a,b]of[[1236,1246],[1305,1315]])LANTAI.push({r:[X(a),X(b),Z(868.5),Z(877)],f:(x,z)=>1-Math.max(0,(z-Z(869)))/(Z(877)-Z(869))})}

/* ---------- 2 dan 3. Administrasi, bisnis, dan komersial ---------- */
{const A='Gedung Administrasi',B='Bisnis dan Komersial',r=(n,g,z,lt,a,b,c,d,j,o={})=>ruang(n,g,z,lt,H[lt-1],a,b,c,d,j,Object.assign(lt===1?{h:4.3}:{},o));
 for(const[n,c,d,j]of[['Pantry Auditorium',871,920,'pantry'],['Ruang UKM/HMJ',920,970,'kantor'],['Lab Kegawatdaruratan Persalinan',993,1023,'maternal'],['Lab Kegawatdaruratan Keperawatan Kritis',1023,1072,'labrawat'],['Lab Kegawatdaruratan Keperawatan',1072,1160,'labrawat']]){r(n,A,'adb-1',1,1132,1180,c,d,j,{j:'B'});pintu('z',1132,c+8,0)}
 r('Pusat Tumbuh Kembang dan Daycare',B,'adt-1',1,1376,1424,823,970,'daycare',{k:'T'});pintu('z',1424,900,0,1.8,2.4,'kaca');
 r('Musala',B,'adt-1',1,1376,1424,993,1044,'musala',{k:'T'});pintu('z',1424,1003,0,1.8,2.4,'kaca');
 r('Lobi Lift',B,'adt-1',1,1376,1446,1046,1067,'koridor');pintu('z',1376,1056,0,1.8,2.4,'kaca');r('Ruang Kontrol, CCTV, dan ICT',B,'adt-1',1,1376,1437,1067,1083,'kontrol');pintu('x',1067,1390,0);r('Fire Command Center (FCC)',B,'adt-1',1,1437,1469,1067,1083,'kontrol',{j:'T'});pintu('z',1469,1075,0);
 r('Mini Market',B,'adt-1',1,1376,1468,1083,1160,'minimarket',{k:'ST'});pintu('x',1160,1425,0,1.8,2.4,'kaca');
 tangga('5',B,1424,1469,1023,1046,'x',-1,[0,5,9],{pintu:[['x',1023,1428.5,0,1,2.2]]});lift(4,B,1446,1469,1046,1067,'B',[0,5,9],13);
 for(let l=2;l<=3;l++){const y=H[l-1],zb='adb-'+l,zt='adt-'+l;datar(1077,1151,900,1172,y);datar(1400,1474,900,1172,y);
  if(l===2){r('Ruang Administrasi',A,zb,l,1084,1133,900,925,'kantor',{j:'BU'});pintu('z',1133,908,y);r('Ruang Bisnis dan Komersial',B,zt,l,1418,1470,900,925,'kantor',{j:'TU'});pintu('z',1418,908,y)}
  else{for(const[a,b]of[[1083,1084],[1470,1471]])padat(a,b,900,925,y,y+1.1);for(const[a,b]of[[1084,1133],[1418,1470]])padat(a,b,899.5,900.5,y,y+1.1)}
  r('Toilet',A,zb,l,1084,1133,925,949,'toilet');pintu('z',1133,940,y,.95);r('Toilet',l===2?B:A,zt,l,1418,1470,925,949,'toilet');pintu('z',1418,940,y,.95);
  r('Administrasi Keperawatan dan Kebidanan',A,zb,l,1084,1150,949,1170,'kantor',{j:'BS'});pintu('x',949,1141,y,1.8,2.3,'kaca');pintu('x',1170,1119,y,1.8,2.3,'kaca');
  if(l===2){r('Ruang Bisnis dan Komersial',B,zt,l,1418,1470,949,1023,'daycare',{j:'T'});r('Baby Spa dan Studio Senam Hamil',B,zt,l,1401,1470,1069,1170,'spa',{j:'TS'})}
  else{r('Administrasi Keperawatan dan Kebidanan',A,zt,l,1418,1470,949,1023,'kantor',{j:'T'});r('Administrasi Keperawatan dan Kebidanan',A,zt,l,1401,1470,1069,1170,'kantor',{j:'TS'})}
  pintu('z',1418,960,y);pintu('x',1069,1410,y,1.8,2.3,'kaca');
  if(l>1){r('Lobi Lift',B,zt,l,1424,1446,1046,1067,'koridor');pintu('z',1424,1056,y,1.8,2.3,'kaca')}
  /* jembatan ke rektorat */datar(1106,1133,1170,1224,y);for(const x of[1106,1133])padat(x-.4,x+.4,1171,1222,y,y+1.1)}
 /* 2. Rektorat */const R='Gedung Rektorat';for(let l=1;l<=3;l++){const y=H[l-1];if(l>1){datar(1077,1179,1216,1377,y);pintu('x',1222,1119,y,1.8,2.3,'kaca')}r(l===1?'Lobi Direktorat':'Kantor Rektorat',R,'rek-'+l,l,1084,1174,l===1?1228:1222,l===1?1364:1372,l===1?'lobi':'kantor',l===1?{k:'ST',inti:1}:{j:'STBU',inti:1})}
 pintu('z',1174,1300,0,2.2,2.5,'kaca');tangga('6',R,1082,1121,1273,1298,'x',1,[0,5,9]);lift(5,R,1082,1121,1298,1322,'T',[0,5,9],13)}

/* ---------- 6. Asrama ---------- */
KB.PUTRA={N:[1066,1094,1118,1143,1167,1192,1216],S:[1094,1118,1143,1167,1192,1216]};KB.PUTRI={B:[153,177.5,202,226.5,251,275.5,300,324.5],T:[124,151,177.5,202,226.5,251,275.5,300]};
{const G='Asrama Putra';tangga('7',G,1217,1240,160,200,'z',1,[1,2,3,4].map(KB.HA));tangga('8',G,1069,1093.5,225,277,'z',-1,[1,2,3,4].map(KB.HA),{pintu:[['z',1093.5,230,0,1,2.2]]});lift(6,G,1240,1262,160,183,'S',[1,2,3,4].map(KB.HA),15);
 ruang('Ruang Berkumpul Mahasiswa',G,'pa-1',1,0,1066,1268,160,277,'kumpul',{h:3.7,k:'ST',j:'U',inti:1});pintu('x',277,1242,0,2.2,2.4,'kaca');
 for(let l=2;l<=4;l++){const y=KB.HA(l),z='pa-'+l,r=(n,a,b,c,d,j,o={})=>ruang(n,G,z,l,y,a,b,c,d,j,Object.assign({h:3.15},o));datar(1066,1268,160,277,y);let n=0;
  for(const[P,c,d,j,g]of[[KB.PUTRA.N,160,212,'U',212],[KB.PUTRA.S,225,277,'S',225]])for(let i=0;i<P.length-1;i++){r(`Kamar ${l}${String(++n).padStart(2,'0')}`,P[i],P[i+1],c,d,'kamar',{j,arah:j});pintu('x',g,P[i]+18,y,.95)}
  r('Koridor',1066,1216,212,225,'koridor');r('Ruang Bersama',1216,1268,200,277,'bersama',{j:'TS'});r('Ruang Bersama',1240,1268,183,200,'koridor',{j:'T'});lubang('z',1216,212.5,224.5,y,3.15);lubang('x',200,1240.5,1267.5,y,3.15)}}
{const G='Asrama Putri';const ys=[1,2,3,4,5,6,7].map(KB.HA);tangga('9',G,1414,1468,101,124,'x',-1,ys);tangga('10',G,1414,1468,300.5,324,'x',-1,ys);lift(7,G,1446,1468,324.5,349,'B',ys,26);
 for(let l=1;l<=7;l++){const y=KB.HA(l),z='pi-'+l,r=(n,a,b,c,d,j,o={})=>ruang(n,G,z,l,y,a,b,c,d,j,Object.assign({h:l===1?3.7:3.15},o));if(l>1)datar(1350,1468,100,349,y);let n=0;
  for(const[P,a,b,j,g]of[[KB.PUTRI.B,1350,1400,'B',1400],[KB.PUTRI.T,1414,1468,'T',1414]])for(let i=0;i<7;i++){r(`Kamar ${l}${String(++n).padStart(2,'0')}`,a,b,P[i],P[i+1],'kamar',{j,arah:j});pintu('z',g,P[i]+(j==='T'&&!i?21:18),y,.95)}
  r('Koridor',1400,1414,100,324.5,'koridor',{j:'U'});r('Cuci dan Jemur',1350,1379,100,127,'cuci',{j:'BU'});r('Pantry',1379,1400,100,127,'pantry',{j:'U'});r('Ruang Setrika',1350,1400,127,153,'cuci',{j:'B'});pintu('x',127,1365,y,.95);pintu('z',1400,114,y,.95);pintu('z',1400,146,y,.95);
  r(l===1?'Lobi Asrama Putri':'Ruang Bersama',1350,1446,324.5,349,'bersama',l===1?{k:'S',j:'B'}:{j:'SB'});lubang('x',324.5,1400.5,1413.5,y,l===1?3.7:3.15)}
 pintu('x',349,1386,0,2.2,2.4,'kaca')}

/* ---------- aturan gerak ---------- */
/* dinding: potong tiap garis di tempat pintu, buang yang sama persis */
const ada=new Set();for(const[sb,g,a,b,y0,y1]of GARIS){let u=a;const P=KB.lubangPada(sb,g,a,b,y0,y1).filter(d=>Math.abs(d.y-y0)<1.2||d.jenis==='lubang').sort((p,q)=>p.u-q.u),simpan=(p,q)=>{if(q-p<.05)return;const k=[sb,g.toFixed(1),p.toFixed(1),q.toFixed(1),y0].join();if(ada.has(k))return;ada.add(k);TEMBOK.push(sb==='x'?[p,q,g-.1,g+.1,y0,y1]:[g-.1,g+.1,p,q,y0,y1])};for(const d of P){simpan(u,d.u-d.w/2);u=Math.max(u,d.u+d.w/2)}simpan(u,b);}
const SEL=5,peta=()=>new Map(),pL=peta(),pT=peta(),isi=(m,r,v)=>{for(let i=Math.floor((r[0]-.5)/SEL);i<=Math.floor((r[1]+.5)/SEL);i++)for(let j=Math.floor((r[2]-.5)/SEL);j<=Math.floor((r[3]+.5)/SEL);j++){const k=i*1000+j;m.has(k)?m.get(k).push(v):m.set(k,[v])}},ambil=(m,x,z)=>m.get(Math.floor(x/SEL)*1000+Math.floor(z/SEL))||[];
let siap=false;KB.siapkanGerak=()=>{for(const l of LANTAI)isi(pL,l.r,l);for(const t of TEMBOK)isi(pT,t,t);siap=true};
KB.tambahTembok=t=>{TEMBOK.push(t);if(siap)isi(pT,t,t)};
const dalam=(r,x,z)=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3];
/* tinggi pijakan di (x,z) bagi orang yang sedang berada di ketinggian y; null bila tidak ada */
KB.pijakan=(x,z,y,luar)=>{let h=luar?0:null;const sela=LUBANG.some(r=>dalam(r,x,z)&&y>r[4]&&y<r[5]);if(h!==null&&(Math.abs(y)>.62||sela))h=null;for(const l of ambil(pL,x,z)){if(!dalam(l.r,x,z)||sela&&!l.tangga)continue;const t=l.f?l.f(x,z):l.y;if(Math.abs(t-y)<=.62&&(h===null||t>h))h=t}return h};
KB.terhalang=(x,z,y,r=.24)=>ambil(pT,x,z).some(t=>x>t[0]-r&&x<t[1]+r&&z>t[2]-r&&z<t[3]+r&&t[4]<y+1.5&&t[5]>y+.35);
})();
