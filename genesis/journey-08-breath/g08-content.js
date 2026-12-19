/* AVATAR GENESIS · G08 The First Breath — adaptasi fisiologis neonatus (konseptual). Wajib ditinjau dosen sebelum dipakai resmi.
   Bukan panduan resusitasi atau tata laksana klinis. Angka hanya yang tercantum di rujukan (mis. suhu normal WHO 36,5–37,5 °C). */
(function(){
const R=HJ.GN_REFS;
const BRIEF=[
 {title:'G08 · The First Breath',body:['Dalam beberapa menit setelah lahir, bayi berpindah dari hidup dalam cairan dengan plasenta sebagai "paru" menjadi bernapas sendiri, mengatur sirkulasi sendiri, dan menjaga suhu tubuh sendiri.',
   '§Rute','• 02 Paru: dari cairan ke udara','• 03 Aliran darah paru & penutupan shunt','• 04 Termoregulasi bayi baru lahir','• 05 Sebelum vs sesudah lahir','• 06 Knowledge checkpoint & laporan']},
 {title:'Tiga perubahan besar',body:['• Paru: cairan paru dibersihkan, udara mengisi alveoli, kapasitas residu fungsional terbentuk.','• Sirkulasi: resistensi pembuluh paru turun, aliran paru naik, shunt janin menutup (fungsional dulu, anatomis kemudian).','• Suhu: bayi kehilangan panas lewat evaporasi, konduksi, konveksi, radiasi; menghasilkan panas terutama dari lemak coklat.',
   '·Sumber: '+R.R25+'; '+R.R28+'; '+R.R26]},
 {title:'Konvensi',body:['Merah = relatif kaya oksigen, biru = rendah oksigen, abu-abu = tidak dialiri. Titik biru muda = cairan paru, titik putih = udara, panah jingga = aliran panas keluar.','Batang grafik menunjukkan arah perubahan (naik/turun), bukan nilai terukur.']},
 {title:'Batasan',body:['Perjalanan ini menjelaskan fisiologi untuk pendidikan. Bukan panduan resusitasi neonatus atau tata laksana klinis; ikuti pedoman resmi dan supervisi klinis.','Model paru, jantung, dan bayi adalah skema prosedural, bukan hasil pemindaian.']}];

HJ.gnAddInfo('adaptasi neonatus',{
 alveolus:{nm:'Alveolus',lat:'Alveolus pulmonis',fn:'Kantong udara terkecil tempat pertukaran gas dengan kapiler. Pada janin terisi cairan paru; setelah lahir terisi udara.',dev:'Alveoli terus bertambah jumlahnya setelah lahir hingga masa kanak-kanak.',rel:'Dilapisi sel alveolar tipe I (pertukaran gas) dan tipe II (surfaktan).',keb:'Dasar memahami napas pertama dan gangguan napas neonatus.',ref:R.R2+'; '+R.R25},
 cairan_paru:{nm:'Cairan paru janin',lat:'Liquor pulmonalis fetalis',fn:'Disekresikan epitel paru janin (transpor klorida) dan menjaga paru tetap mengembang sehingga paru tumbuh.',dev:'Menjelang dan selama persalinan sekresi berkurang dan reabsorpsi natrium (kanal ENaC) meningkat, dipicu katekolamin dan hormon lain.',rel:'Napas pertama mendorong sisa cairan ke jaringan interstisial, lalu diserap ke pembuluh darah dan limfe.',keb:'Pembersihan yang lambat berkaitan dengan takipnea transien bayi baru lahir, lebih sering setelah seksio sesarea elektif tanpa persalinan.',ref:R.R25+'; '+R.R28},
 udara:{nm:'Udara di saluran napas',lat:'—',fn:'Napas pertama menghasilkan tekanan transpulmonal negatif yang besar sehingga udara masuk dan menggantikan cairan.',dev:'Setelah beberapa napas terbentuk kapasitas residu fungsional (udara yang tetap tinggal di paru setelah ekspirasi).',rel:'—',keb:'—',ref:R.R25+'; '+R.R28},
 surfaktan:{nm:'Surfaktan',lat:'Surfactant pulmonale',fn:'Campuran fosfolipid dan protein dari sel alveolar tipe II yang menurunkan tegangan permukaan sehingga alveoli tidak kolaps saat ekspirasi.',dev:'Produksi meningkat pada akhir kehamilan; kortikosteroid antenatal mempercepat pematangan paru.',rel:'—',keb:'Kekurangan surfaktan pada bayi prematur menyebabkan sindrom gawat napas (RDS).',ref:R.R2+'; '+R.R25},
 kapiler_paru:{nm:'Kapiler paru',lat:'Vasa capillaria pulmonis',fn:'Mengelilingi alveoli; setelah lahir menerima aliran darah yang jauh lebih besar dan mengambil oksigen.',dev:'Juga menyerap sebagian cairan paru dari jaringan interstisial.',rel:'—',keb:'—',ref:R.R25},
 limfe_paru:{nm:'Pembuluh limfe paru',lat:'Vasa lymphatica pulmonis',fn:'Ikut mengalirkan cairan paru yang telah berpindah ke jaringan interstisial.',dev:'—',rel:'—',keb:'—',ref:R.R25+'; '+R.R28},
 bronkiolus:{nm:'Bronkiolus',lat:'Bronchiolus',fn:'Saluran napas kecil yang mengalirkan udara ke alveoli.',dev:'—',rel:'—',keb:'—',ref:R.R2},
 pvr:{nm:'Resistensi pembuluh paru (PVR)',lat:'—',fn:'Pada janin tinggi (paru berisi cairan, oksigen rendah, pembuluh menyempit). Setelah paru mengembang dan oksigen naik, PVR turun tajam sehingga aliran darah paru meningkat berlipat.',dev:'Penurunan berlanjut selama beberapa minggu.',rel:'—',keb:'Jika PVR tetap tinggi terjadi hipertensi pulmonal persisten pada bayi baru lahir (PPHN).',ref:R.R25+'; '+R.R24},
 svr:{nm:'Resistensi pembuluh sistemik (SVR)',lat:'—',fn:'Pada janin rendah karena plasenta beresistensi rendah. Saat tali pusat dijepit, plasenta lepas dari sirkulasi sehingga SVR naik.',dev:'—',rel:'—',keb:'—',ref:R.R25},
 foramen_ovale8:{nm:'Foramen ovale (transisi)',lat:'Foramen ovale',fn:'Darah balik dari paru menaikkan tekanan atrium kiri di atas atrium kanan sehingga katup menempel ke septum: penutupan fungsional dalam menit–jam.',dev:'Fusi anatomis berlangsung berbulan-bulan → fossa ovalis.',rel:'—',keb:'—',ref:R.R2+'; '+R.R25},
 da8:{nm:'Duktus arteriosus (transisi)',lat:'Ductus arteriosus',fn:'Setelah lahir aliran melalui duktus berbalik lalu duktus menyempit karena oksigen naik dan prostaglandin turun; pada bayi cukup bulan umumnya menutup fungsional dalam beberapa hari.',dev:'Penutupan anatomis dalam beberapa minggu → ligamentum arteriosum.',rel:'—',keb:'Lebih sering tetap terbuka pada bayi prematur.',ref:R.R2+'; '+R.R25},
 dv8:{nm:'Duktus venosus (transisi)',lat:'Ductus venosus',fn:'Tidak lagi dialiri darah umbilikalis setelah tali pusat dijepit; menutup fungsional dalam beberapa hari.',dev:'Menjadi ligamentum venosum.',rel:'—',keb:'—',ref:R.R2+'; '+R.R25},
 tali_pusat8:{nm:'Tali pusat (dijepit)',lat:'Funiculus umbilicalis',fn:'Penjepitan memutus aliran plasenta: SVR naik, vena dan arteri umbilikalis tidak lagi dialiri.',dev:'Vena umbilikalis → lig. teres hepatis; arteri umbilikalis distal → lig. umbilikale mediale.',rel:'—',keb:'Waktu penjepitan mengikuti pedoman yang berlaku (di luar cakupan simulasi ini).',ref:R.R2+'; '+R.R25},
 evaporasi:{nm:'Evaporasi',lat:'—',fn:'Panas hilang ketika cairan ketuban di kulit menguap. Paling besar segera setelah lahir saat bayi masih basah, dan saat dimandikan.',dev:'—',rel:'Dicegah dengan segera mengeringkan bayi dan menunda memandikan.',keb:'Langkah rantai hangat: keringkan segera, ganti kain basah.',ref:R.R26},
 konduksi:{nm:'Konduksi',lat:'—',fn:'Panas berpindah ke permukaan dingin yang bersentuhan langsung dengan bayi (meja, timbangan, kain dingin).',dev:'—',rel:'Dicegah dengan alas hangat dan kontak kulit-ke-kulit.',keb:'Hangatkan alas sebelum meletakkan bayi.',ref:R.R26},
 konveksi:{nm:'Konveksi',lat:'—',fn:'Panas terbawa aliran udara dingin di sekitar bayi (kipas, AC, jendela atau pintu terbuka).',dev:'—',rel:'Dicegah dengan ruang hangat bebas angin dan menyelimuti bayi.',keb:'—',ref:R.R26},
 radiasi:{nm:'Radiasi',lat:'—',fn:'Panas dipancarkan ke benda lebih dingin di sekitar yang tidak bersentuhan (dinding atau jendela dingin).',dev:'—',rel:'Dicegah dengan menjauhkan bayi dari dinding/jendela dingin dan menjaga ruangan hangat.',keb:'—',ref:R.R26},
 lemak_coklat:{nm:'Lemak coklat',lat:'Textus adiposus fuscus',fn:'Jaringan lemak kaya mitokondria (protein UCP1/termogenin) yang menghasilkan panas tanpa menggigil bila dirangsang norepinefrin. Lokasi utama: antara skapula, sekitar leher dan aksila, mediastinum, sekitar ginjal.',dev:'Terbentuk terutama pada trimester ketiga; cadangan bayi prematur lebih sedikit.',rel:'Termogenesis memakai oksigen dan glukosa.',keb:'Hipotermia dapat memicu hipoglikemia dan gangguan napas; bayi prematur dan berat lahir rendah lebih rentan.',ref:R.R5+'; '+R.R26},
 kulit_bayi:{nm:'Kulit & permukaan tubuh bayi',lat:'—',fn:'Luas permukaan tubuh relatif besar terhadap berat badan, lapisan lemak subkutan tipis, dan kemampuan menggigil sangat terbatas membuat bayi cepat kehilangan panas.',dev:'—',rel:'—',keb:'Suhu normal bayi baru lahir menurut WHO 36,5–37,5 °C.',ref:R.R26},
 kepala_bayi:{nm:'Kepala bayi',lat:'Caput',fn:'Kepala adalah bagian permukaan tubuh yang relatif besar; menutupinya dengan topi mengurangi kehilangan panas.',dev:'—',rel:'—',keb:'—',ref:R.R26},
 ibu_kk:{nm:'Kontak kulit-ke-kulit',lat:'—',fn:'Bayi yang telah dikeringkan diletakkan telungkup di dada ibu dan diselimuti bersama; panas berpindah dari ibu ke bayi (konduksi yang menguntungkan).',dev:'—',rel:'Juga mendukung menyusui dini.',keb:'Bagian dari rantai hangat WHO.',ref:R.R26}});

HJ.G08_STEPS={
 lung:[
  {t:'Paru janin berisi cairan',x:'Epitel paru janin menyekresi cairan yang menjaga paru tetap mengembang sehingga paru dapat tumbuh. Paru janin tidak dipakai untuk pertukaran gas.',ref:R.R25+'; '+R.R28},
  {t:'Persalinan: reabsorpsi dimulai',x:'Menjelang dan selama persalinan sekresi cairan berkurang dan reabsorpsi natrium lewat kanal ENaC meningkat (dipicu katekolamin dan hormon lain); cairan mulai diserap.',ref:R.R25},
  {t:'Napas pertama',x:'Tekanan transpulmonal negatif yang besar menarik udara masuk; udara mendorong cairan dari saluran napas melewati alveoli ke jaringan interstisial.',ref:R.R28},
  {t:'Cairan diserap',x:'Cairan di jaringan interstisial diserap ke kapiler darah dan pembuluh limfe dalam beberapa jam. Udara yang tertinggal setelah ekspirasi membentuk kapasitas residu fungsional.',ref:R.R25+'; '+R.R28},
  {t:'Surfaktan menjaga alveoli',x:'Surfaktan dari sel alveolar tipe II menurunkan tegangan permukaan sehingga alveoli tidak kolaps saat ekspirasi. Kekurangan surfaktan (prematur) → sindrom gawat napas.',ref:R.R2+'; '+R.R25}],
 pulm:[
  {t:'Sebelum lahir',x:'PVR tinggi, SVR rendah karena plasenta; aliran darah paru kecil dan shunt janin terbuka.',ref:R.R24+'; '+R.R25},
  {t:'Tali pusat dijepit',x:'Plasenta lepas dari sirkulasi: SVR naik; vena dan arteri umbilikalis tidak lagi dialiri.',ref:R.R25},
  {t:'Paru mengembang, oksigen naik',x:'PVR turun tajam sehingga aliran darah paru meningkat berlipat; darah balik ke atrium kiri bertambah.',ref:R.R25+'; '+R.R28},
  {t:'Foramen ovale menutup fungsional',x:'Tekanan atrium kiri melebihi atrium kanan → katup menempel ke septum dalam menit–jam.',ref:R.R2+'; '+R.R25},
  {t:'Duktus arteriosus & venosus menutup fungsional',x:'Duktus arteriosus menyempit karena oksigen naik dan prostaglandin turun (umumnya dalam beberapa hari pada bayi cukup bulan); duktus venosus tidak lagi dialiri dan menutup.',ref:R.R2+'; '+R.R25},
  {t:'Fungsional vs anatomis',x:'Penutupan fungsional = aliran berhenti (menit–hari). Penutupan anatomis = struktur menutup permanen oleh jaringan (minggu–bulan) dan menjadi ligamen atau fossa.',ref:R.R2}],
 thermo:[
  {t:'Bayi baru lahir & suhu',x:'Bayi basah di ruang yang lebih dingin dari rahim. Permukaan tubuh relatif luas, lemak subkutan tipis, dan menggigil sangat terbatas. Suhu normal (WHO): 36,5–37,5 °C.',ref:R.R26},
  {t:'Evaporasi',x:'Cairan ketuban di kulit menguap dan membawa panas. Paling besar segera setelah lahir.',ref:R.R26},
  {t:'Konduksi',x:'Panas berpindah ke permukaan dingin yang bersentuhan dengan bayi.',ref:R.R26},
  {t:'Konveksi',x:'Aliran udara dingin di sekitar bayi membawa panas.',ref:R.R26},
  {t:'Radiasi',x:'Panas dipancarkan ke dinding atau jendela dingin di sekitar bayi tanpa bersentuhan.',ref:R.R26},
  {t:'Lemak coklat',x:'Termogenesis tanpa menggigil: norepinefrin merangsang lemak coklat (UCP1) menghasilkan panas. Proses ini memakai oksigen dan glukosa.',ref:R.R5+'; '+R.R26},
  {t:'Rantai hangat',x:'Coba tombol: keringkan, kulit-ke-kulit, topi & selimut, jauhkan dari angin dan dinding dingin. Amati panah kehilangan panas mengecil.',ref:R.R26}],
 cmp:[
  {t:'Pertukaran gas',x:'Sebelum: plasenta. Sesudah: paru.',ref:R.R25},
  {t:'Isi paru',x:'Sebelum: cairan paru. Sesudah: udara, kapasitas residu fungsional terbentuk.',ref:R.R28},
  {t:'Resistensi & aliran',x:'Sebelum: PVR tinggi, SVR rendah, aliran paru kecil. Sesudah: PVR rendah, SVR tinggi, aliran paru besar.',ref:R.R25},
  {t:'Shunt',x:'Sebelum: duktus venosus, foramen ovale, duktus arteriosus terbuka. Sesudah: menutup fungsional lalu anatomis.',ref:R.R2+'; '+R.R25},
  {t:'Suhu',x:'Sebelum: suhu dijaga tubuh ibu. Sesudah: bayi harus menjaga suhu sendiri; dibantu rantai hangat.',ref:R.R26}]};

const T={};
T['g08-brief']=[
 {id:'b1',type:'mcq',q:'Organ pertukaran gas bayi berpindah dari … ke …',opts:['Plasenta ke paru','Paru ke plasenta','Hati ke paru','Plasenta ke hati'],why:'Saat lahir plasenta lepas dan paru mengambil alih pertukaran gas.',topic:'Prinsip transisi',ref:R.R25}];
T['g08-lung']=[
 {id:'l0',type:'info',title:'Dari cairan ke udara',text:'Amati alveoli berubah dari berisi cairan menjadi berisi udara.'},
 {id:'l1',type:'pick',q:'Ketuk alveolus.',answer:'l:alveolus',answerText:'Alveolus',hint:'Kantong kecil di ujung saluran napas.',why:'Alveoli adalah tempat pertukaran gas.',topic:'Alveolus',ref:R.R2},
 {id:'l2',type:'mcq',q:'Reabsorpsi cairan paru menjelang dan selama persalinan terutama melalui…',opts:['Transpor natrium lewat kanal ENaC di epitel paru','Batuk bayi','Penguapan dari alveoli','Aliran ke lambung'],why:'Katekolamin dan hormon lain meningkatkan reabsorpsi natrium (ENaC); air mengikuti.',topic:'Pembersihan cairan paru',ref:R.R25},
 {id:'l3',type:'mcq',q:'Ke mana cairan paru berpindah setelah didorong udara napas pertama?',opts:['Ke jaringan interstisial, lalu diserap kapiler darah dan limfe','Keluar seluruhnya lewat mulut','Tetap di alveoli','Ke rongga pleura secara permanen'],why:'Hooper dkk.: udara mendorong cairan ke interstisial; penyerapan berlangsung beberapa jam.',topic:'Pembersihan cairan paru',ref:R.R28},
 {id:'l4',type:'mcq',q:'Fungsi surfaktan adalah…',opts:['Menurunkan tegangan permukaan agar alveoli tidak kolaps saat ekspirasi','Membawa oksigen dalam darah','Menyekresi cairan paru','Menutup foramen ovale'],why:'Surfaktan dihasilkan sel alveolar tipe II.',topic:'Surfaktan',ref:R.R2+'; '+R.R25}];
T['g08-pulm']=[
 {id:'p0',type:'info',title:'Sirkulasi transisi',text:'Perhatikan grafik arah perubahan dan sirkuit.'},
 {id:'p1',type:'mcq',q:'Saat tali pusat dijepit, resistensi pembuluh sistemik (SVR)…',opts:['Naik','Turun','Tidak berubah','Menjadi nol'],why:'Plasenta beresistensi rendah lepas dari sirkulasi.',topic:'SVR',ref:R.R25},
 {id:'p2',type:'mcq',q:'Setelah paru mengembang dan oksigen naik, resistensi pembuluh paru (PVR)…',opts:['Turun tajam sehingga aliran darah paru meningkat','Naik','Tetap tinggi seperti janin','Turun tetapi aliran paru berkurang'],why:'Pengembangan paru dan oksigen melebarkan pembuluh paru.',topic:'PVR',ref:R.R25},
 {id:'p3',type:'pick',q:'Ketuk struktur yang menutup secara fungsional karena tekanan atrium kiri melebihi atrium kanan.',answer:['p:foramen_ovale8','p:foramen_ovale'],answerText:'Foramen ovale',hint:'Katup di sekat antar-atrium.',why:'Peningkatan aliran balik paru menaikkan tekanan atrium kiri.',topic:'Foramen ovale',ref:R.R25},
 {id:'p4',type:'mcq',q:'Penyempitan duktus arteriosus setelah lahir dipicu oleh…',opts:['Oksigen naik dan prostaglandin turun','Oksigen turun dan prostaglandin naik','Penutupan foramen ovale saja','Suhu tubuh naik'],why:'Oksigen tinggi dan penurunan prostaglandin (plasenta sumber utama) menyempitkan duktus.',topic:'Duktus arteriosus',ref:R.R2+'; '+R.R25}];
T['g08-thermo']=[
 {id:'t0',type:'info',title:'Kehilangan panas',text:'Empat jalur kehilangan panas dan cara bayi menghasilkan panas.'},
 {id:'t1',type:'mcq',q:'Bayi baru lahir yang masih basah terutama kehilangan panas melalui…',opts:['Evaporasi','Konduksi','Radiasi','Menggigil'],why:'Penguapan cairan ketuban dari kulit membawa banyak panas.',topic:'Evaporasi',ref:R.R26},
 {id:'t2',type:'mcq',q:'Bayi diletakkan di timbangan logam yang dingin. Jalur kehilangan panasnya adalah…',opts:['Konduksi','Konveksi','Evaporasi','Radiasi'],why:'Kontak langsung dengan permukaan dingin.',topic:'Konduksi',ref:R.R26},
 {id:'t3',type:'mcq',q:'Bayi di dekat jendela dingin tanpa bersentuhan kehilangan panas melalui…',opts:['Radiasi','Konduksi','Evaporasi','Konveksi'],why:'Panas dipancarkan ke benda lebih dingin di sekitar.',topic:'Radiasi',ref:R.R26},
 {id:'t4',type:'pick',q:'Ketuk salah satu lokasi lemak coklat.',answer:'t:lemak_coklat',answerText:'Lemak coklat',hint:'Antara skapula, leher–aksila, mediastinum, sekitar ginjal.',why:'Lemak coklat menghasilkan panas tanpa menggigil.',topic:'Lemak coklat',ref:R.R5+'; '+R.R26},
 {id:'t5',type:'mcq',q:'Mengapa hipotermia berbahaya bagi bayi baru lahir?',opts:['Termogenesis memakai oksigen dan glukosa sehingga dapat memicu hipoglikemia dan gangguan napas','Karena bayi akan menggigil kuat','Karena lemak coklat berubah menjadi lemak putih','Karena suhu rendah selalu menurunkan kebutuhan oksigen'],why:'Bayi mengandalkan termogenesis tanpa menggigil yang boros oksigen dan glukosa.',topic:'Dampak hipotermia',ref:R.R26}];
T['g08-cmp']=[
 {id:'c0',type:'info',title:'Sebelum vs sesudah',text:'Bandingkan kedua sisi pada setiap tahap.'},
 {id:'c1',type:'mcq',q:'Mana pasangan "sebelum → sesudah lahir" yang benar?',opts:['PVR tinggi → PVR rendah','SVR tinggi → SVR rendah','Paru berisi udara → berisi cairan','Aliran paru besar → aliran paru kecil'],why:'PVR turun dan SVR naik saat transisi.',topic:'Perbandingan sirkulasi',ref:R.R25},
 {id:'c2',type:'mcq',q:'Penutupan anatomis duktus arteriosus menghasilkan…',opts:['Ligamentum arteriosum','Fossa ovalis','Ligamentum venosum','Ligamentum teres hepatis'],why:'Duktus arteriosus → lig. arteriosum.',topic:'Sisa struktur',ref:R.R2}];
T['g08-check']=[
 {id:'k1',type:'seq',q:'Susun urutan peristiwa transisi napas & sirkulasi (disederhanakan).',items:['Reabsorpsi cairan paru dimulai saat persalinan','Napas pertama: udara masuk','PVR turun, aliran paru naik','Tekanan atrium kiri > kanan','Foramen ovale menutup fungsional','Duktus arteriosus menutup fungsional (hari)','Penutupan anatomis (minggu–bulan)'],why:'Sebagian peristiwa tumpang tindih; urutan ini menekankan sebab-akibat.',topic:'Urutan transisi',ref:R.R25+'; '+R.R28},
 {id:'k2',type:'pick',q:'Pada model bayi, ketuk lokasi lemak coklat.',answer:'k:lemak_coklat',answerText:'Lemak coklat',hint:'Antara skapula, leher, aksila, sekitar ginjal.',why:'Lokasi utama termogenesis tanpa menggigil.',topic:'Lemak coklat',ref:R.R26},
 {id:'k3',type:'pick',q:'Pada model paru, ketuk surfaktan.',answer:'k:surfaktan',answerText:'Surfaktan',hint:'Lapisan tipis kuning pada permukaan dalam alveolus.',why:'Surfaktan menjaga alveoli tetap terbuka.',topic:'Surfaktan',ref:R.R25},
 {id:'k4',type:'mcq',q:'Langkah rantai hangat yang paling segera setelah bayi lahir adalah…',opts:['Mengeringkan bayi segera dan mengganti kain basah','Memandikan bayi segera','Menimbang bayi di timbangan tanpa alas','Membuka jendela agar udara segar'],why:'Mengeringkan mengurangi evaporasi; memandikan ditunda.',topic:'Rantai hangat',ref:R.R26},
 {id:'k5',type:'mcq',q:'Suhu aksila normal bayi baru lahir menurut WHO adalah…',opts:['36,5–37,5 °C','35,0–36,0 °C','37,5–38,5 °C','34,0–35,5 °C'],why:'WHO 1997: 36,5–37,5 °C.',topic:'Suhu normal',ref:R.R26}];

HJ.gnJourney('G08',{brief:BRIEF,tasks:T,steps:HJ.G08_STEPS,dur:'15–20 menit',first:'g08-lung',firstText:['Scene 02 · Paru: dari cairan ke udara','alveoli diperbesar ±400×']});
Object.assign(HJ.journeyOf('G08'),{route:'Paru → aliran paru & shunt → termoregulasi → sebelum vs sesudah',
  desc:'Pembersihan cairan paru dan napas pertama, penurunan resistensi paru dan penutupan shunt (fungsional vs anatomis), kehilangan panas dan lemak coklat, rantai hangat WHO.',
  goals:['Menjelaskan pembersihan cairan paru dan napas pertama','Menjelaskan peran surfaktan','Menjelaskan perubahan PVR, SVR, dan aliran paru setelah lahir','Membedakan penutupan fungsional dan anatomis shunt janin','Menjelaskan empat jalur kehilangan panas dan termogenesis lemak coklat','Menyebutkan langkah rantai hangat'],
  scenes:[{id:'g08-brief',n:'01',name:'Mission Briefing'},{id:'g08-lung',n:'02',name:'Paru: dari cairan ke udara'},{id:'g08-pulm',n:'03',name:'Aliran paru & penutupan shunt'},{id:'g08-thermo',n:'04',name:'Termoregulasi'},{id:'g08-cmp',n:'05',name:'Sebelum vs sesudah lahir'},{id:'g08-check',n:'06',name:'Knowledge checkpoint & laporan'}]});
})();
