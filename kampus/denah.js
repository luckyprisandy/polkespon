/* AVATAR · Kampus A — denah ruang tiap lantai, dibaca dari masterplan 23.10.2026 hal. 48-54.
   Ukuran dalam piksel site plan (x ke timur, y ke selatan), diubah ke meter oleh KA.X dan KA.Z.
   Tulisan pada denah kabur, jadi sebagian nama ruang disimpulkan dari tabel kebutuhan ruang hal. 10.
   Satu ruang: [x0, x1, y0, y1, jenis, nama, {p:[[x,y],...] letak pintu, r:[[x0,x1,y0,y1],...] bagian tambahan, ujung:'s' sisi masuk tangga}] */
(function(){
const KA=window.KA,D=KA.DENAH={};
const n2=n=>String(n).padStart(2,'0'),jalur=(a,b,m)=>Array.from({length:m+1},(_,i)=>Math.round(a+(b-a)*i/m));
/* deret ruang di sepanjang x atau y */
const baris=(gx,y0,y1,jenis,nama,o)=>gx.slice(1).map((x,i)=>[gx[i],x,y0,y1,jenis,typeof nama==='function'?nama(i):nama,o]);
const kolom=(gy,x0,x1,jenis,nama,o)=>gy.slice(1).map((y,i)=>[x0,x1,gy[i],y,jenis,typeof nama==='function'?nama(i):nama,o]);

/* ---------- 8. Asrama Putri ---------- */
D[8]=l=>{let k=0;const nama=()=>`Kamar ${l}${n2(++k)}`,s=l===1,R=[
 [400,424,374,440,'tangga','Tangga barat laut',{ujung:'s',p:[[424,431]]}],[424,463,374,402,'lift','Lift barang',{hadap:'s'}],[424,463,402,440,'lorong',''],
 [692,727,374,440,'tangga','Tangga timur',{ujung:'s',p:[[709,440]]}],[463,727,440,453,'lorong','Koridor'],[463,479,453,806,'lorong','Koridor'],
 [409,463,440,518,'bersama','Ruang bersama'],[409,463,518,540,'lorong',''],[409,412,540,560,'poros',''],[412,430,540,560,'lift','Lift',{hadap:'u'}],[430,449,540,560,'lift','Lift',{hadap:'u'}],[449,463,540,560,'poros',''],
 [409,412,752,772,'poros',''],[412,430,752,772,'lift','Lift',{hadap:'u'}],[430,449,752,772,'lift','Lift',{hadap:'u'}],[449,463,752,772,'poros',''],[409,463,772,806,'tangga','Tangga barat daya',{ujung:'t',p:[[463,780]]}]];
 if(s)R.push([463,540,383,440,'lobi','Lobi utara',{r:[]}],[479,540,453,518,'tamu','Ruang tamu'],[692,727,453,518,'lobi','Lobi timur'],...baris([540,570,601,632,662,692],383,440,'kamar',nama),...baris([540,570,601,632,662,692],453,518,'kamar',nama),
  ...kolom([560,591,621,652,682],409,463,'kamar',nama),...kolom([518,560,591,621,652,682],479,543,'kamar',nama),[409,463,682,752,'lobi','Lobi barat'],[479,543,682,743,'lobi','Lobi selatan'],[479,543,743,806,'serba','Ruang serbaguna']);
 else R.push([463,479,383,440,'lorong',''],...baris([479,509,540,570,601,631,662,692],383,440,'kamar',nama),...baris([479,509,540,570,601,631,662,692,727],453,518,'kamar',nama),...kolom([560,591,621,652,682],409,463,'kamar',nama),...kolom([518,560,591,621,652,682,713,743,774,806],479,543,'kamar',nama),[409,463,682,713,'cuci','Ruang cuci'],[409,463,713,752,'lounge','Ruang santai']);
 return R};
/* ---------- 9. Asrama Putra ---------- */
D[9]=l=>{let k=0;const nama=()=>`Kamar ${l}${n2(++k)}`,g=[448,479,509,540,570,601,631,662];
 return[[416,448,875,940,'tangga','Tangga barat',{ujung:'s',p:[[432,940]]}],...baris(g,882,940,'kamar',nama),[662,696,877,902,'lift','Lift barang',{hadap:'s'}],[662,696,902,940,'lorong',''],[696,726,875,940,'tangga','Tangga timur',{ujung:'s',p:[[711,940]]}],
 [416,726,940,953,'lorong','Koridor'],[416,448,953,1018,l===1?'kantor':'cuci',l===1?'Ruang pengelola':'Ruang cuci'],...baris(g,953,1018,'kamar',nama),[662,683,953,968,'poros',''],[662,683,968,987,'lift','Lift',{hadap:'t'}],[662,683,987,1006,'lift','Lift',{hadap:'t'}],[662,683,1006,1018,'poros',''],
 [683,726,953,1018,l===1?'lobi':'lounge',l===1?'Lobi':'Ruang santai']]};

/* ---------- 6. OSCE dan laboratorium ---------- */
D[6]=l=>{const inti=[[809,838,366,420,'tangga','Tangga barat',{ujung:'s',p:[[823,420]]}],[1152,1180,366,420,'tangga','Tangga timur',{ujung:'s',p:[[1166,420]]}],[809,838,420,497,'lorong','Selasar barat'],
  [1117,1139,438,448,'poros',''],[1117,1139,448,466,'lift','Lift',{hadap:'t'}],[1117,1139,466,485,'lift','Lift',{hadap:'t'}],[1117,1139,485,497,'poros',''],[1139,1180,438,497,'lorong','Lobi lift'],[1152,1180,420,438,'lorong','']];
 const atas=[[809,1180,497,518,'selasar','Selasar'],[838,873,438,468,'toilet','Toilet putra'],[838,873,468,497,'toilet','Toilet putri']];
 if(l===1)return[...inti,[838,873,376,420,'gudang','Gudang kantin'],[873,952,376,420,'dapur','Dapur kantin 1'],[952,996,376,420,'toilet','Toilet putra'],[996,1040,376,420,'toilet','Toilet putri'],[1040,1117,376,420,'dapur','Dapur kantin 2'],[1117,1152,376,420,'gudang','Ruang simpan'],
  [838,1152,420,438,'lorong','Koridor'],[838,873,438,497,'kantor','Ruang karyawan'],[873,1117,438,497,'kantin','Kantin',{p:[[900,438],[995,438],[1090,438]]}]];
 if(l===2)return[...inti,...atas,...baris([838,861,884,907,930,952,975,998],366,393,'osce',i=>`Station OSCE ${i+1}`),[998,1055,366,393,'rapat','Ruang briefing'],[838,1024,393,408,'lorong','Koridor OSCE'],...baris([838,861,884,907,930,952,975,998],408,438,'osce',i=>`Station OSCE ${i+8}`),
  [998,1024,408,497,'lorong',''],[1024,1055,393,420,'kontrol','Ruang kontrol'],[1055,1086,366,420,'siap','Ruang persiapan'],[1086,1117,366,420,'kantor','Ruang kepala lab'],[1117,1152,366,420,'gudang','Storage OSCE'],[1024,1152,420,438,'lorong','Koridor'],
  [873,918,438,469,'gudang','Storage OSCE TLM',{p:[[910,469]]}],[918,964,438,469,'gudang','Storage OSCE Gizi',{p:[[926,469]]}],[873,903,469,497,'gudang','Storage OSCE Kesling'],[903,933,469,497,'lorong',''],[933,964,469,497,'kantor','Ruang administrasi'],[964,998,438,497,'loker','Ruang loker'],
  [1024,1055,438,467,'kantor','Ruang dosen'],[1024,1055,467,497,'kantor','Ruang operator'],[1055,1117,438,497,'rapat','Ruang penguji',{p:[[1065,438]]}]];
 if(l===3)return[...inti,...atas,[838,861,366,400,'kantor','Ruang penguji 1'],[838,861,400,438,'kontrol','Ruang kontrol OSCE',{p:[[861,425]]}],[861,873,366,438,'lorong',''],...baris([873,903,933,964,995,1025,1055],366,410,'oscegigi',i=>`Station OSCE Gigi ${i+1}`),[873,1055,410,447,'lorong','Ruang tunggu peserta',{r:[]}],...baris([873,903,933,964,995,1025,1055],447,497,'oscegigi',i=>`Station OSCE Gigi ${i+7}`),
  [1055,1086,366,420,'siap','Storage OSCE Gigi'],[1086,1152,366,420,'rapat','Ruang karantina'],[1055,1152,420,438,'lorong','Koridor'],[1055,1086,438,497,'lorong',''],[1086,1117,438,497,'kantor','Ruang penguji 2']];
 if(l===4)return[...inti,...atas,[838,873,366,438,'steril','Ruang sterilisasi',{p:[[838,429],[873,400]]}],[873,1117,366,497,'klinikgigi','Laboratorium Klinik Gigi',{p:[[900,497],[995,497],[1090,497]]}],[1117,1152,366,438,'siap','Ruang peminjaman alat',{p:[[1117,400],[1152,429]]}],[1139,1152,438,497,'lorong','']].filter(r=>r[5]!==''||r[0]!==1139);
 if(l===5)return[...inti,...atas,[838,873,366,438,'gudang','Ruang kompresor',{p:[[838,429]]}],[873,934,366,497,'labgigi','Lab Kedokteran Gigi'],[934,995,366,497,'labgigi','Lab Konservasi Gigi'],[995,1055,366,497,'labgigi','Lab Media dan Promosi'],[1055,1117,366,438,'kantor','Ruang dosen',{p:[[1117,429]]}],[1117,1152,366,420,'gudang','Penyimpanan instrumen'],[1117,1152,420,438,'lorong',''],
  [1055,1086,438,497,'lab','Dental Lab'],[1086,1117,438,497,'periksa','Lab Radiologi Gigi']];
 return[...inti,...atas,[838,934,366,420,'dapurlab','Lab Kuliner'],[934,1025,366,420,'dapurlab','Lab Teknologi Pangan'],[1025,1055,366,420,'siap','Ruang persiapan'],[1055,1094,366,420,'kantor','Simulasi konseling gizi'],[1094,1117,366,420,'gudang','Gudang bahan kering'],[1117,1152,366,420,'gudang','Penyimpanan alat'],[838,1152,420,438,'lorong','Koridor'],
  [873,934,438,497,'dapurlab','Lab Dietetik'],[934,995,438,497,'lab','Lab Penilaian Status Gizi'],[995,1055,438,497,'lab','Lab Organoleptik'],[1055,1117,438,497,'dapurlab','Lab MSPM']]};

/* ---------- 5. Laboratorium dan kelas ---------- */
D[5]=l=>{const lift=[[1551,1581,743,758,'lift','Lift',{hadap:'b'}],[1551,1581,758,773,'lift','Lift',{hadap:'b'}],[1581,1608,743,773,'poros',''],[1551,1614,773,806,'tangga','Tangga selatan',{ujung:'b',p:[[1551,781]]}]],tl=[1580,1614,374,438,'tangga','Tangga utara',{ujung:'s',p:[[1597,438]]}];
 if(l===1)return[...lift,tl,[1580,1614,438,455,'lorong','Pintu tangga utara'],[1436,1493,524,560,'rapat','Ruang BEM'],[1436,1493,560,682,'serba','Ruang HIMA'],[1436,1493,682,797,'serba','Ruang HIMA 2'],[1493,1516,524,682,'lorong','Koridor'],[1516,1582,524,560,'gudang','Ruang simpan'],[1516,1582,560,621,'lab','Lab Fisika Lingkungan'],[1516,1582,621,682,'bengkel','Bengkel Kerja Kesling'],
  [1493,1551,682,806,'lobi','Lobi'],[1551,1582,682,712,'toilet','Toilet putra'],[1551,1582,712,743,'toilet','Toilet putri']];
 let k=0;const kelas=()=>`Ruang kelas ${l}${n2(++k)}`,tengah=l===5,R=[...lift,tl,[1180,1244,438,466,'jembatan','Jembatan ke gedung 6'],[1244,1268,438,497,'lorong',''],[1268,1306,382,497,'kelas',kelas,{r:[[1244,1268,382,438]],p:[[1298,497]]}],
  ...(tengah?[[1306,1367,382,497,'lab','Lab Mikrobiologi 1'],[1367,1428,382,497,'lab','Lab Mikrobiologi 2'],[1428,1489,382,497,'lab','Lab Kimia Klinik']]:baris([1306,1367,1428,1489],382,497,'kelas',()=>kelas)),[1489,1550,382,497,'kelas',kelas],
  [1550,1580,382,410,'toilet','Toilet putra',{p:[[1550,400]]}],[1550,1580,410,438,'toilet','Toilet putri'],[1550,1608,438,518,'lorong','Lobi tangga'],[1244,1425,497,518,'selasar','Selasar'],[1425,1550,497,518,'lorong','Koridor'],[1493,1516,518,743,'lorong','Koridor'],[1493,1551,743,806,'lorong','Lobi lift']];
 const W=(g,L)=>R.push(...kolom(g,1425,1493,'x','').map((r,i)=>(r[4]=L[i][0],r[5]=L[i][1],r))),E=(g,L)=>R.push(...kolom(g,1516,1608,'x','').map((r,i)=>(r[4]=L[i][0],r[5]=L[i][1],r)));
 const tiga=(y0,y1,L)=>L.map((n,i)=>[[1516,1550,1580,1608][i],[1516,1550,1580,1608][i+1],y0,y1,n[0],n[1]]);
 if(l===2){W([518,560,602,621,682,743,806],[['kantor','Ruang dosen Kesling'],['lab','Lab Kualitas Udara'],['gudang','Ruang alat'],['lab','Lab Keselamatan Kerja'],['lab','Lab Kesehatan Kerja'],['rapat','Simulasi K3 dan tanggap darurat']]);E([518,560,621,682,743],[['siap','Persiapan praktikum'],['lab','Lab Entomologi dan Vektor'],['lab','Lab Pengelolaan Limbah'],['lab','Lab Promosi Kesling']])}
 if(l===3||l===4){const t=l===3;R.push([1516,1608,560,575,'lorong','']);
  t?W([518,560,682,806],[['kantor','Ruang dosen TLM'],['lab','Lab Hematologi'],['lab','Lab Histopatologi']]):W([518,560,621,682,806],[['loker','Ruang ganti dan loker'],['lab','Lab Imunologi dan Serologi'],['lab','Lab Histologi dan Sitologi'],['lab','Lab Pengujian']]);
  R.push(...tiga(518,560,t?[['siap','Persiapan praktikum'],['gudang','Penyimpanan reagen'],['gudang','Penyimpanan alat']]:[['siap','Penerimaan sampel'],['loker','Ruang APD'],['steril','Ruang sterilisasi']]),...tiga(575,621,t?[['kantor','Ruang kepala lab'],['loker','Ruang ganti'],['kantor','Ruang administrasi']]:[['lab','Ekstraksi DNA/RNA'],['lab','Pre-PCR'],['lab','Amplifikasi PCR']]));
  t?R.push([1516,1608,621,682,'lab','Lab Bakteriologi'],[1516,1608,682,743,'lab','Lab Parasitologi']):R.push([1516,1608,621,743,'lab','Lab Biologi Molekuler'])}
 if(l===5){W([518,560,682,806],[['siap','Ruang persiapan'],['lab','Lab Kimia 1'],['lab','Lab Kimia 2']]);E([518,560,682,743],[['kantor','Pengelola lab terpadu'],['lab','Lab Mikrobiologi 3'],['kelas',kelas]])}
 if(l===6){W([518,682,806],[['kelas',kelas],['kelas',kelas]]);E([518,621,743],[['kelas',kelas],['kelas',kelas]])}
 return R.map(r=>(typeof r[5]==='function'&&(r[5]=r[5]()),r))};

/* ---------- 1. Dosen dan administrasi ---------- */
D[1]=l=>{const R=[[1268,1298,1161,1223,'tangga','Tangga barat',{ujung:'s',p:[[1283,1223]]}],[1557,1590,1161,1223,'tangga','Tangga timur',{ujung:'s',p:[[1573,1223]]}],[1268,1590,1223,1242,'lorong','Koridor'],[1298,1338,1161,1186,'pantri','Pantri',{p:[[1338,1173]]}],[1298,1307,1186,1223,'poros',''],[1307,1338,1186,1204,'lift','Lift',{hadap:'t'}],[1307,1338,1204,1223,'lift','Lift',{hadap:'t'}],[1518,1557,1161,1192,'toilet','Toilet putra',{p:[[1518,1177]]}],[1518,1557,1192,1223,'toilet','Toilet putri']];
 if(l===1)R[7]=[1518,1557,1161,1192,'toilet','Toilet putra',{p:[[1518,1185]]}];
 return l===1?[...R,[1338,1367,1161,1223,'lobi','Lobi belakang'],[1367,1398,1161,1223,'kantor','Ruang layanan'],[1398,1458,1161,1193,'arsip','Ruang arsip',{p:[[1406,1193]]}],[1398,1458,1193,1223,'resepsionis','Resepsionis'],[1458,1505,1161,1223,'rapat','Ruang rapat 1'],[1505,1518,1161,1223,'lorong',''],[1268,1337,1242,1304,'rapat','Ruang rapat 2'],[1337,1520,1242,1304,'lobi','Lobi utama'],[1520,1590,1242,1304,'pimpinan','Ruang pimpinan']]
  :[...R,[1338,1518,1161,1223,'terbuka',l===2?'Ruang dosen':'Ruang administrasi'],[1268,1337,1242,1304,'rapat',l===2?'Ruang rapat':'Ruang senat'],[1337,1520,1242,1304,'terbuka',l===2?'Ruang kerja dosen':'Ruang kerja staf'],[1520,1590,1242,1304,'pimpinan',l===2?'Ruang ketua jurusan':'Ruang direktur']]};
/* ---------- 2. Layanan sehat terpadu ---------- */
D[2]=()=>[[412,454,1161,1200,'toilet','Toilet pria',{p:[[454,1180]]}],[412,454,1200,1242,'toilet','Toilet wanita'],[454,479,1161,1204,'lorong',''],[454,687,1204,1242,'lorong','Koridor klinik'],[662,687,1161,1204,'lorong',''],
 [479,524,1161,1204,'tindakan','Ruang tindakan'],[524,547,1161,1204,'periksa','Ruang periksa 1'],[547,570,1161,1204,'periksa','Ruang periksa 2'],[570,593,1161,1204,'periksa','Ruang periksa 3'],[593,616,1161,1204,'periksa','Ruang periksa 4'],[616,662,1161,1204,'lab','Laboratorium klinik'],
 [687,729,1161,1204,'steril','Ruang sterilisasi'],[687,729,1204,1223,'loker','Loker staf'],[687,729,1223,1242,'gudang','Gudang obat'],[412,454,1242,1304,'kantor','Ruang administrasi',{p:[[454,1260]]}],[454,479,1242,1304,'gudang','Rekam medis'],[479,524,1242,1304,'tunggu','Ruang tunggu'],[524,616,1242,1304,'lobi','Lobi klinik',{meja:1}],[616,662,1242,1304,'tunggu','Ruang tunggu'],[662,729,1242,1304,'gigi','Klinik gigi']];
/* ---------- 3. Serbaguna ---------- */
D[3]=()=>[[1268,1305,870,914,'toilet','Toilet putra'],[1268,1305,914,927,'lorong',''],[1268,1305,927,964,'kontrol','Ruang kontrol',{p:[[1290,927]]}],[1268,1305,964,977,'lorong',''],[1268,1305,977,1017,'toilet','Toilet putri'],[1305,1550,870,884,'lorong','Selasar utara'],[1305,1550,1003,1017,'lorong','Selasar selatan'],
 [1305,1550,884,1003,'aula','Aula serbaguna',{t:7,p:[[1330,884],[1428,884],[1330,1003],[1428,1003],[1305,920],[1305,970]]}],[1550,1596,870,1017,'gudang','Belakang panggung',{p:[[1550,877],[1550,1010]]}]];
/* ---------- 4. Masjid, 7. Perpustakaan (dibuat khusus), 14. ME ---------- */
D[4]=()=>[[926,1065,1044.5,1112,'masjid','Ruang salat',{t:4.05}]];
D[7]=l=>l===1?[]:[[1070,1105,518,546,'jembatan','Penghubung ke gedung 6']];
D[14]=()=>[[405,543,207,283,'genset','Ruang genset dan panel'],[543,580,207,246,'panel','Ruang trafo',{p:[[543,230]]}]];

/* pintu ke luar di lantai 1: g gedung, x y letak pada denah, s arah keluar, e = jarak muka dinding luar dari garis denah (meter), w lebar */
KA.PINTU=[{g:8,x:543,y:712,s:'t',e:-1.35,w:2.4},{g:8,x:510,y:383,s:'u',e:.05,w:2.4},{g:8,x:727,y:476,s:'t',e:-.95,w:2.4},{g:9,x:726,y:975,s:'t',e:-.95,w:2.4},{g:6,x:940,y:497,s:'s',e:-.2,w:2.4},{g:6,x:1055,y:497,s:'s',e:-.2,w:2.4},{g:6,x:823,y:497,s:'s',e:0,w:0},{g:6,x:1160,y:497,s:'s',e:0,w:0},
 {g:5,x:1524,y:806,s:'s',e:-1.1,w:2.4},{g:5,x:1436,y:740,s:'b',e:.05,w:2},{g:5,x:1597,y:455,s:'s',e:-1.9,w:1.6},{g:1,x:1430,y:1304,s:'s',e:-.25,w:3},{g:1,x:1352,y:1161,s:'u',e:-.45,w:2},{g:2,x:570,y:1304,s:'s',e:.09,w:2.6},{g:2,x:466,y:1161,s:'u',e:.09,w:1.8},{g:2,x:674,y:1161,s:'u',e:.18,w:1.8},
 {g:3,x:1428,y:1017,s:'s',e:-.06,w:3},{g:3,x:1428,y:870,s:'u',e:-.06,w:3},{g:4,x:995,y:1112,s:'s',e:.3,w:2.6},{g:4,x:1065,y:1078,s:'t',e:.3,w:2},{g:14,x:450,y:283,s:'s',e:.12,w:2},{g:7,x:1087.5,y:640,s:'s',e:-.3,w:2}];
})();
