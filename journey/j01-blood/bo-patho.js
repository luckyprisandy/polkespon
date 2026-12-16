/* The Blood Odyssey — Pathology Mode (Fase 5).
   Tiga kondisi edukatif. Angka = contoh kasus khas (perkiraan), bukan nilai diagnostik.
   Rujukan: R1 (OpenStax A&P 2e Bab 18.3 gangguan eritrosit), R4/R6 (pertukaran gas), R5 (Guyton & Hall). */
(function(){
const R=HJ.REFS,K=()=>HJ.K;
const NORMAL={hr:75,hb:15,sao2:.98,svo2:.75,pao2:95};

HJ.PATHO={
 anemia:{id:'anemia',name:'Anemia defisiensi besi',short:'Anemia Fe',
  phys:{hr:100,hb:8,sao2:.98,svo2:.62,pao2:95},
  vis:{count:.55,scale:.85,pale:.35,sickle:0},
  body:['Besi diperlukan untuk membentuk heme. Bila besi kurang, sumsum tulang membuat eritrosit yang lebih kecil (mikrositik) dan lebih pucat (hipokromik), dan kadar hemoglobin turun.',
   '• Contoh kasus: Hb 8 g/dL, SaO₂ 98%. Paru bekerja normal sehingga saturasi tetap normal, tetapi CaO₂ terikat Hb hanya 1,34 × 8 × 0,98 ≈ 10,5 mL/dL (normal ±19,7).',
   '• Kompensasi: denyut jantung dan curah jantung naik; jaringan mengambil fraksi O₂ lebih besar sehingga SvO₂ lebih rendah (±62%, perkiraan).',
   '·Pelajaran penting: oksimeter nadi (SpO₂) dapat normal pada anemia, karena yang diukur saturasi, bukan jumlah Hb.'],
  ref:()=>R.R1+'; '+R.R5},
 hipoks:{id:'hipoks',name:'Hipoksemia (mis. pneumonia)',short:'Hipoksemia',
  phys:{hr:95,hb:15,sao2:.88,svo2:.63,pao2:55},
  vis:{count:1,scale:1,pale:0,sickle:0},
  body:['Hipoksemia = PO₂ darah arteri rendah. Pada pneumonia, alveolus terisi cairan/eksudat sehingga sebagian darah melewati paru tanpa teroksigenasi penuh (gangguan ventilasi–perfusi dan difusi).',
   '• Contoh kasus: PaO₂ ±55 mmHg → SaO₂ ±88% (kurva disosiasi O₂–Hb). Hb normal 15 g/dL → CaO₂ terikat Hb 1,34 × 15 × 0,88 ≈ 17,7 mL/dL.',
   '• Darah arteri tampak sedikit lebih gelap; darah vena (SvO₂ ±63%) lebih gelap lagi. Darah tetap merah, tidak biru.',
   '·Penyederhanaan: alveolus pada scene 04 tidak digambar berisi cairan; hanya nilai saturasi yang diubah.'],
  ref:()=>R.R4+'; '+R.R5+'; '+R.R6},
 sabit:{id:'sabit',name:'Anemia sel sabit (HbS)',short:'Sel sabit',
  phys:{hr:100,hb:8,sao2:.95,svo2:.6,pao2:90},
  vis:{count:.6,scale:1,pale:.15,sickle:.35},
  body:['Penyakit sel sabit disebabkan hemoglobin abnormal (HbS) akibat mutasi gen β-globin. Saat kadar O₂ rendah, HbS berpolimerisasi sehingga eritrosit menjadi kaku dan berbentuk bulan sabit.',
   '• Sel sabit sulit melewati kapiler dan dapat menyumbatnya (vaso-oklusi) → iskemia dan nyeri. Sel sabit juga cepat dihancurkan (hemolisis) sehingga terjadi anemia.',
   '• Contoh kasus: Hb 8 g/dL, SaO₂ ±95%. Di vena kecil (kadar O₂ rendah) sebagian sel tampak sabit; di kapiler jaringan terlihat sumbatan.',
   '·Proporsi sel sabit dan nilai fisiologi adalah perkiraan untuk pembelajaran.'],
  ref:()=>R.R1+'; '+R.R5}};

HJ.patho=null;
HJ.pathoDef=()=>HJ.patho?HJ.PATHO[HJ.patho]:null;
HJ.pathoVis=()=>{const p=HJ.pathoDef();return p?p.vis:{count:1,scale:1,pale:0,sickle:0}};
HJ.setPatho=(id,{rebuild=true}={})=>{HJ.patho=id&&HJ.PATHO[id]?id:null;Object.assign(HJ.phys,HJ.patho?HJ.PATHO[HJ.patho].phys:NORMAL);
  if(HJ.run)HJ.run.patho=HJ.patho;
  if(rebuild&&HJ.cur&&HJ.cur.def.id.startsWith('bo-')&&!['bo-brief','bo-report'].includes(HJ.cur.def.id)){HJ.close();HJ.paused=false;HJ.go(HJ.cur.def.id,{text:['Kondisi: '+(HJ.patho?HJ.PATHO[HJ.patho].name:'Normal'),'']})}else K().draw()};
HJ.pathoName=()=>HJ.patho?HJ.PATHO[HJ.patho].name:'Normal (fisiologis)';

/* geometri eritrosit sabit (skematis): busur torus meruncing di ujung, pipih */
HJ.sickleGeometry=()=>{const arc=2.3,g=new THREE.TorusGeometry(.42,.12,8,24,arc),p=g.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=Math.atan2(v.y,v.x),u=Math.max(0,Math.min(1,a/arc));const cx=Math.cos(a)*.42,cy=Math.sin(a)*.42,k=.3+.7*Math.sin(Math.PI*u);
    p.setXYZ(i,cx+(v.x-cx)*k,cy+(v.y-cy)*k,v.z*k*.6)}
  g.rotateZ(-arc/2);g.rotateX(Math.PI/2);g.center();g.computeVertexNormals();return g};

/* misi patologi: ditambahkan ke checkpoint scene saat kondisi aktif */
const T={
 anemia:{
  'bo-mini':[{id:'pa-an-look',type:'mcq',q:'Kondisi: anemia defisiensi besi. Bagaimana tampilan eritrosit dibanding normal?',opts:['Lebih kecil dan lebih pucat (mikrositik hipokromik), jumlahnya lebih sedikit','Lebih besar dan lebih gelap','Berbentuk bulan sabit','Memiliki inti sel'],why:'Kekurangan besi menghambat pembentukan heme sehingga sel lebih kecil dengan Hb lebih sedikit.'}],
  'bo-lung':[{id:'pa-an-sat',type:'mcq',q:'Hb 8 g/dL dan SaO₂ 98%. Pernyataan yang tepat?',opts:['Saturasi normal, tetapi CaO₂ turun karena hemoglobin sedikit','CaO₂ normal karena SaO₂ normal','SaO₂ pasti turun pada setiap anemia','Difusi O₂ di membran respirasi terganggu'],why:'Saturasi adalah persentase Hb yang terikat O₂. Jumlah O₂ total bergantung juga pada jumlah Hb: 1,34 × 8 × 0,98 ≈ 10,5 mL/dL.'}],
  'bo-lheart':[{id:'pa-an-hr',type:'mcq',q:'Kompensasi kardiovaskular utama pada anemia adalah…',opts:['Denyut jantung dan curah jantung meningkat','Denyut jantung melambat','Katup mitral menutup lebih lama','Ventrikel kiri berhenti berkontraksi saat istirahat'],why:'Untuk mengantarkan O₂ yang cukup dengan CaO₂ rendah, jantung memompa lebih banyak darah per menit.'}],
  'bo-cell':[{id:'pa-an-sv',type:'mcq',q:'Mengapa SvO₂ lebih rendah dari normal pada anemia?',opts:['Jaringan mengambil fraksi O₂ yang lebih besar dari darah yang membawa O₂ lebih sedikit','Paru gagal mengoksigenasi darah','Mitokondria berhenti memakai O₂','Hemoglobin mengikat O₂ terlalu kuat'],why:'Kebutuhan O₂ jaringan relatif tetap; bila CaO₂ rendah, ekstraksi naik sehingga darah vena lebih tidak jenuh.'}]},
 hipoks:{
  'bo-mini':[{id:'pa-hx-col',type:'mcq',q:'Kondisi: hipoksemia. Warna darah vena di sini…',opts:['Merah lebih gelap karena saturasi lebih rendah (tetap merah, bukan biru)','Biru karena tidak mengandung O₂','Merah lebih terang dari normal','Kuning karena plasma'],why:'Hb yang kurang terikat O₂ berwarna merah gelap. Warna biru hanya konvensi gambar.'}],
  'bo-lung':[{id:'pa-hx-why',type:'mcq',q:'Pada pneumonia, mengapa SaO₂ hanya mencapai ±88%?',opts:['Alveolus berisi cairan sehingga oksigenasi tidak sempurna dan PaO₂ turun (±55 mmHg)','Hemoglobin terlalu sedikit','Jantung memompa terlalu cepat','Kadar CO₂ darah terlalu rendah'],why:'Ventilasi alveolus yang berisi eksudat terganggu, sehingga sebagian darah tidak teroksigenasi penuh.'}],
  'bo-cell':[{id:'pa-hx-cao',type:'mcq',q:'Hb 15 g/dL, SaO₂ 88%. CaO₂ terikat Hb ≈ …',opts:['17,7 mL O₂/dL','19,7 mL O₂/dL','10,5 mL O₂/dL','13,2 mL O₂/dL'],why:'1,34 × 15 × 0,88 = 17,7 mL/dL (O₂ terlarut tidak dihitung).'}]},
 sabit:{
  'bo-mini':[{id:'pa-sc-why',type:'mcq',q:'Kondisi: sel sabit. Mengapa sebagian eritrosit di vena kecil ini berbentuk sabit?',opts:['HbS berpolimerisasi saat kadar O₂ rendah sehingga sel kaku dan melengkung','Kekurangan zat besi','Infeksi bakteri pada darah','Sel sudah berumur lebih dari 120 hari'],why:'Di vena kadar O₂ rendah; HbS yang tidak terikat O₂ membentuk polimer yang mengubah bentuk sel.'}],
  'bo-cell':[{id:'pa-sc-occ',type:'mcq',q:'Apa akibat sel sabit di kapiler jaringan?',opts:['Sel kaku menyumbat kapiler (vaso-oklusi) sehingga jaringan kekurangan O₂ dan nyeri','Kapiler melebar dan aliran lebih cepat','O₂ berdifusi lebih cepat ke sel','Tidak ada pengaruh'],why:'Sel sabit tidak lentur seperti eritrosit normal sehingga dapat menyumbat pembuluh kecil.'}],
  'bo-return':[{id:'pa-sc-hem',type:'mcq',q:'Mengapa penderita penyakit sel sabit mengalami anemia?',opts:['Sel sabit cepat dihancurkan (hemolisis) sehingga umurnya jauh lebih pendek dari 120 hari','Sumsum tulang berhenti bekerja','Kekurangan vitamin C','Eritrosit keluar melalui katup vena'],why:'Sel sabit rapuh dan dikeluarkan dari sirkulasi lebih cepat (hemolisis).'}]}};
HJ.pathoTasks=sceneId=>{const p=HJ.pathoDef();if(!p)return[];return(T[p.id][sceneId]||[]).map(t=>Object.assign({topic:'Patologi: '+p.name,ref:p.ref()},t))};

/* halaman pilihan kondisi */
HJ.pageViews=HJ.pageViews||{};
HJ.pageViews.patho=pg=>{const k=K(),sel=pg.sel||HJ.patho;const d=sel?HJ.PATHO[sel]:null;
  const list=K().row({t:(!HJ.patho?'● ':'')+'Normal',fn:()=>{pg.sel=null;k.draw()}},...Object.values(HJ.PATHO).map(p=>({t:(HJ.patho===p.id?'● ':'')+p.short,fn:()=>{pg.sel=p.id;k.draw()}})));
  return{tag:'Pathology Mode · The Blood Odyssey',title:d?d.name:'Normal (fisiologis)',flag:d?'#ffab97':undefined,
   body:d?[...d.body,`• Nilai yang dipakai: HR ${d.phys.hr}/menit · Hb ${d.phys.hb} g/dL · SaO₂ ${Math.round(d.phys.sao2*100)}% · SvO₂ ${Math.round(d.phys.svo2*100)}%`,'·Simulasi edukatif, bukan alat diagnosis. Sumber: '+d.ref()]
     :['Pilih kondisi untuk melihat perubahan fisiologi dan tampilan sel darah di sepanjang perjalanan. Scene yang sedang dibuka akan dimuat ulang dengan kondisi baru.','• Normal: HR 75 · Hb 15 g/dL · SaO₂ 98% · SvO₂ 75%','·Saat kondisi aktif, setiap scene menambah satu checkpoint patologi (mode Guided, Practice, Assessment).'],
   opts:[list,{t:sel===HJ.patho?(HJ.patho?'✓ Kondisi ini sedang aktif':'✓ Normal sedang aktif'):'▶ Terapkan: '+(d?d.name:'Normal'),fn:sel===HJ.patho?null:()=>HJ.setPatho(sel)},
     K().row({t:'‹ Kendali fisiologi',fn:()=>HJ.open('control')},{t:'Tutup panel',fn:()=>{HJ.paused=false;HJ.close()}})]}};
})();
HJ.BO_INFO=HJ.BO_INFO||{};
HJ.BO_INFO.rbc_sabit=['Eritrosit sabit (HbS)','Eritrosit berisi hemoglobin S yang berpolimerisasi saat kadar O₂ rendah, sehingga sel kaku, memanjang dan melengkung seperti bulan sabit. Sel ini sulit melewati kapiler dan cepat dihancurkan.','Bentuk skematis; proporsi sel sabit adalah perkiraan.',HJ.REFS.R1];
