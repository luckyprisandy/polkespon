/* AVATAR GENESIS · G07 The Birth Journey — mekanisme persalinan (edukatif). Wajib ditinjau dosen sebelum dipakai resmi.
   BUKAN panduan tindakan klinis; tidak ada prediksi waktu persalinan. Ukuran = perkiraan rujukan buku ajar. */
(function(){
const R=HJ.GN_REFS;
const BRIEF=[
 {title:'G07 · The Birth Journey',body:['Ikuti perjalanan janin melewati jalan lahir: panggul ibu, terminologi letak–presentasi–posisi–sikap, gerakan kardinal persalinan, dan perubahan serviks.',
   '§Rute','• 02 Panggul wanita: pintu atas, bidang tengah, pintu bawah','• 03 Letak, presentasi, sikap, dan posisi','• 04 Gerakan kardinal persalinan (berbagai sudut pandang)','• 05 Perubahan serviks & stasion (edukatif)','• 06 Knowledge checkpoint & laporan']},
 {title:'Batasan penting',body:['• Media pendidikan, bukan panduan tindakan atau pengambilan keputusan klinis.','• Tidak ada prediksi lama persalinan; kemajuan persalinan sangat bervariasi dan dinilai tenaga kesehatan dengan pedoman yang berlaku.','• Gerakan kardinal saling tumpang tindih; pemisahan menjadi tahap hanya untuk belajar.',
   '·Sumber: '+R.R27+'; '+R.R4]},
 {title:'Model di perjalanan ini',body:['Panggul, kepala, dan tubuh janin dibuat secara prosedural dan skematis dengan ukuran rujukan buku ajar (bukan hasil pemindaian). Proporsi tulang panggul disederhanakan.','Skala: 1 m di ruang ini ≈ 25 cm (panggul) kecuali disebut lain.']}];

HJ.gnAddInfo('persalinan · jalan lahir & janin',{
 panggul:{nm:'Panggul wanita (ginekoid)',lat:'Pelvis',fn:'Terdiri atas dua tulang koksa (ilium, iskium, pubis), sakrum, dan koksigis. Bentuk ginekoid (pintu atas bulat-lonjong) paling menguntungkan untuk persalinan.',dev:'Klasifikasi Caldwell–Moloy: ginekoid, android, antropoid, platipeloid; banyak panggul berbentuk campuran.',rel:'Panggul palsu (di atas linea terminalis) dan panggul sejati (di bawahnya).',keb:'Penilaian panggul klinis adalah bagian pemeriksaan kebidanan; keputusan klinis tidak didasarkan pada satu ukuran saja.',ref:R.R27+'; '+R.R1},
 pap:{nm:'Pintu atas panggul',lat:'Apertura pelvis superior',fn:'Dibatasi promontorium sakrum, linea terminalis, dan tepi atas simfisis. Konjugata vera ±11 cm; konjugata obstetrik (diameter AP terpendek) normalnya ≥10 cm; diameter transversa ±13 cm.',dev:'Konjugata diagonalis (diukur klinis) ±11,5 cm; konjugata obstetrik ≈ diagonalis dikurangi 1,5–2 cm.',rel:'Kepala janin "masuk" (engagement) bila diameter biparietal melewati bidang ini.',keb:'Dasar pemahaman disproporsi kepala–panggul.',ref:R.R27},
 spina:{nm:'Spina iskiadika & bidang tengah panggul',lat:'Spina ischiadica',fn:'Diameter interspinosum (±10 cm) biasanya diameter terkecil panggul.',dev:'Tinggi bagian terendah janin terhadap spina disebut stasion (0 = setinggi spina; −/+ dalam cm di atas/bawah).',rel:'Terletak di bidang tengah panggul.',keb:'Stasion dipakai untuk menggambarkan penurunan kepala dalam pemeriksaan dalam.',ref:R.R27},
 pbp:{nm:'Pintu bawah panggul',lat:'Apertura pelvis inferior',fn:'Dua segitiga dengan alas bersama antara kedua tuber iskiadikum (diameter intertuberosum ±10–11 cm). Diameter AP ±9,5–11,5 cm (koksigis dapat bergerak ke belakang).',dev:'—',rel:'Arkus pubis yang lebar menguntungkan.',keb:'—',ref:R.R27},
 simfisis:{nm:'Simfisis pubis',lat:'Symphysis pubica',fn:'Sendi fibrokartilago antara kedua tulang pubis di depan panggul.',dev:'Melonggar akibat hormon kehamilan.',rel:'Kepala berputar di bawahnya saat ekstensi.',keb:'Titik acuan pengukuran TFU dan konjugata.',ref:R.R1+'; '+R.R27},
 sakrum:{nm:'Sakrum & koksigis',lat:'Os sacrum · os coccygis',fn:'Dinding belakang panggul; promontorium adalah tepi atas-depan sakrum.',dev:'Lengkung sakrum membentuk sumbu panggul yang melengkung (kurva Carus).',rel:'—',keb:'—',ref:R.R27},
 ubun_besar:{nm:'Ubun-ubun besar (fontanela anterior)',lat:'Fonticulus anterior (bregma)',fn:'Berbentuk belah ketupat di pertemuan sutura sagitalis, koronalis, dan frontalis.',dev:'Menutup pada usia ±18 bulan (bervariasi).',rel:'Pada presentasi belakang kepala yang fleksi, ubun-ubun kecil lebih mudah teraba.',keb:'Dipakai untuk menentukan posisi dan sikap kepala janin.',ref:R.R27+'; '+R.R2},
 ubun_kecil:{nm:'Ubun-ubun kecil (fontanela posterior)',lat:'Fonticulus posterior (lambda)',fn:'Berbentuk segitiga di pertemuan sutura sagitalis dan lambdoidea; menandai oksiput.',dev:'Menutup dalam beberapa bulan pertama.',rel:'Oksiput adalah denominator pada presentasi belakang kepala.',keb:'Letak ubun-ubun kecil terhadap panggul ibu menentukan posisi (mis. LOA, ROA, OP).',ref:R.R27},
 sutura:{nm:'Sutura sagitalis',lat:'Sutura sagittalis',fn:'Sutura di antara kedua tulang parietal, dari ubun-ubun besar ke ubun-ubun kecil.',dev:'Sutura dan fontanela memungkinkan molase (tumpang tindih tulang tengkorak) saat persalinan.',rel:'Arah sutura sagitalis di panggul menunjukkan rotasi kepala.',keb:'Diraba pada pemeriksaan dalam untuk menilai posisi.',ref:R.R27},
 kepala_j7:{nm:'Kepala janin aterm',lat:'Caput fetale',fn:'Diameter biparietal ±9,5 cm; suboksipitobregmatika ±9,5 cm (fleksi penuh); oksipitofrontal ±11,5 cm; mentovertikal ±13,5 cm (dahi, terbesar); submentobregmatika ±9,5 cm (muka).',dev:'Fleksi membuat diameter terkecil memasuki panggul.',rel:'—',keb:'Sikap kepala memengaruhi diameter yang harus melewati panggul.',ref:R.R27},
 badan_j7:{nm:'Tubuh janin',lat:'Truncus',fn:'Bahu (diameter biakromial ±11 cm) lahir setelah kepala, biasanya bahu depan dahulu.',dev:'—',rel:'—',keb:'Distosia bahu adalah kegawatdaruratan yang memerlukan penanganan terlatih.',ref:R.R27},
 serviks_p:{nm:'Serviks saat persalinan',lat:'Cervix uteri',fn:'Penipisan (effacement): kanal serviks memendek dari ±3 cm hingga setipis kertas. Pembukaan (dilatasi): ostium membuka dari 0 hingga lengkap ±10 cm.',dev:'Pada primigravida penipisan biasanya mendahului pembukaan; pada multipara sering bersamaan.',rel:'Ostium internum dan eksternum.',keb:'Penilaian serviks dilakukan tenaga terlatih; batas fase dan laju kemajuan mengikuti pedoman yang berlaku. GENESIS tidak memprediksi waktu.',ref:R.R27+'; '+R.R4}});

HJ.G07_STEPS={
 pelvis:[
  {t:'Panggul ginekoid',x:'Dua tulang koksa, sakrum, dan koksigis membentuk jalan lahir tulang. Bentuk ginekoid paling menguntungkan.',ref:R.R27},
  {t:'Pintu atas panggul',x:'Konjugata obstetrik (AP terpendek) normal ≥10 cm; diameter transversa ±13 cm.',ref:R.R27},
  {t:'Bidang tengah & spina iskiadika',x:'Diameter interspinosum ±10 cm, biasanya terkecil. Spina adalah acuan stasion 0.',ref:R.R27},
  {t:'Pintu bawah panggul',x:'Diameter intertuberosum ±10–11 cm; diameter AP ±9,5–11,5 cm.',ref:R.R27},
  {t:'Sumbu panggul',x:'Jalan lahir melengkung ke depan (kurva Carus): janin turun lalu berbelok di bawah simfisis.',ref:R.R27}],
 terms:[
  {t:'Letak memanjang',x:'Letak = hubungan sumbu panjang janin dengan sumbu panjang ibu. Pada aterm lebih dari 99% memanjang.',ref:R.R27},
  {t:'Letak lintang',x:'Sumbu janin tegak lurus sumbu ibu; bagian terendah biasanya bahu. Tidak dapat lahir spontan per vaginam pada janin aterm hidup.',ref:R.R27},
  {t:'Presentasi bokong',x:'Presentasi = bagian janin yang terendah di jalan lahir. Presentasi bokong ±3–4% pada aterm.',ref:R.R27},
  {t:'Presentasi kepala, sikap fleksi',x:'Sikap = hubungan bagian-bagian janin. Fleksi penuh: dagu menempel dada, diameter suboksipitobregmatika (±9,5 cm) memasuki panggul.',ref:R.R27},
  {t:'Sikap defleksi (muka)',x:'Kepala menengadah penuh: presentasi muka. Defleksi sebagian: presentasi dahi dengan diameter terbesar (mentovertikal ±13,5 cm).',ref:R.R27},
  {t:'Posisi',x:'Posisi = hubungan denominator (oksiput pada presentasi belakang kepala) dengan sisi kiri/kanan dan depan/belakang panggul ibu, mis. LOA, ROA, LOT, OP.',ref:R.R27}],
 mech:[
  {t:'Engagement',x:'Diameter biparietal melewati pintu atas panggul, sering dengan sutura sagitalis melintang (oksiput transversal).',ref:R.R27},
  {t:'Penurunan',x:'Kepala turun sepanjang sumbu panggul; berlangsung terus selama seluruh mekanisme.',ref:R.R27},
  {t:'Fleksi',x:'Tahanan jalan lahir membuat dagu mendekati dada sehingga diameter terkecil memimpin.',ref:R.R27},
  {t:'Putar paksi dalam',x:'Oksiput berputar ke depan menuju simfisis (umumnya menjadi oksiput anterior).',ref:R.R27},
  {t:'Ekstensi',x:'Di bawah simfisis kepala menengadah; oksiput, dahi, muka, lalu dagu lahir melewati perineum.',ref:R.R27},
  {t:'Restitusi & putar paksi luar',x:'Kepala yang lahir berputar kembali sesuai arah punggung (restitusi), lalu berputar lagi saat bahu berputar ke diameter AP.',ref:R.R27},
  {t:'Ekspulsi',x:'Bahu depan lahir di bawah simfisis, disusul bahu belakang dan seluruh tubuh.',ref:R.R27}],
 cervix:[0,2,4,6,8,10].map((d,i)=>({t:`Pembukaan ${d} cm`,x:['Serviks panjang ±3 cm, tertutup. Sebelum persalinan serviks melunak (pematangan).','Penipisan berlangsung; ostium mulai membuka.','Serviks makin tipis; pembukaan bertambah.','Kepala turun mendekati spina iskiadika (stasion 0).','Serviks tipis; pembukaan hampir lengkap.','Pembukaan lengkap (±10 cm): serviks tidak lagi teraba di sekeliling kepala.'][i]+' Tidak ada prediksi waktu: laju kemajuan bervariasi dan dinilai tenaga kesehatan.',ref:R.R27+'; '+R.R4}))};

const T={};
T['g07-brief']=[
 {id:'b1',type:'mcq',q:'Perjalanan G07 adalah media pendidikan. Pernyataan yang tepat adalah…',opts:['Tidak dipakai untuk memprediksi lama persalinan atau sebagai panduan tindakan klinis','Dapat menggantikan partograf','Menentukan kapan persalinan selesai','Menentukan perlu tidaknya tindakan operatif'],why:'Penilaian dan keputusan klinis dilakukan tenaga kesehatan berdasarkan pedoman yang berlaku.',topic:'Batasan simulasi',ref:R.R27}];
T['g07-pelvis']=[
 {id:'p0',type:'info',title:'Panggul',text:'Ikuti bidang-bidang panggul dan diameternya.'},
 {id:'p1',type:'pick',q:'Ketuk spina iskiadika (acuan stasion 0).',answer:'p:spina',answerText:'Spina iskiadika',hint:'Tonjolan runcing di dinding samping bidang tengah panggul.',why:'Spina iskiadika adalah acuan stasion; diameter interspinosum biasanya diameter terkecil panggul.',topic:'Bidang tengah panggul',ref:R.R27},
 {id:'p2',type:'mcq',q:'Diameter AP terpendek pintu atas panggul yang harus dilewati kepala adalah…',opts:['Konjugata obstetrik (normal ≥10 cm)','Konjugata diagonalis','Diameter transversa','Diameter intertuberosum'],why:'Konjugata obstetrik adalah jarak terpendek promontorium ke simfisis; diagonalis yang diukur klinis lebih panjang ±1,5–2 cm.',topic:'Pintu atas panggul',ref:R.R27},
 {id:'p3',type:'pick',q:'Ketuk simfisis pubis.',answer:'p:simfisis',answerText:'Simfisis pubis',hint:'Sendi di bagian depan panggul.',why:'Simfisis pubis adalah sendi antara kedua tulang pubis.',topic:'Panggul',ref:R.R1}];
T['g07-terms']=[
 {id:'t0',type:'info',title:'Terminologi',text:'Bedakan letak, presentasi, sikap, dan posisi.'},
 {id:'t1',type:'mcq',q:'"Letak" janin menyatakan…',opts:['Hubungan sumbu panjang janin dengan sumbu panjang ibu','Bagian janin yang terendah','Hubungan bagian-bagian tubuh janin satu sama lain','Hubungan denominator dengan panggul ibu'],why:'Letak = sumbu; presentasi = bagian terendah; sikap = postur; posisi = denominator terhadap panggul.',topic:'Terminologi obstetri',ref:R.R27},
 {id:'t2',type:'mcq',q:'Pada presentasi belakang kepala, denominator untuk menentukan posisi adalah…',opts:['Oksiput (ubun-ubun kecil)','Dagu (mentum)','Sakrum janin','Akromion'],why:'Oksiput untuk belakang kepala; mentum untuk muka; sakrum untuk bokong; akromion untuk bahu.',topic:'Posisi janin',ref:R.R27},
 {id:'t3',type:'pick',q:'Pada model kepala (tampak dari bawah), ketuk ubun-ubun kecil.',answer:'t:ubun_kecil',answerText:'Ubun-ubun kecil',hint:'Fontanela berbentuk segitiga di ujung belakang sutura sagitalis.',why:'Ubun-ubun kecil menandai oksiput; ubun-ubun besar berbentuk belah ketupat.',topic:'Fontanela',ref:R.R27},
 {id:'t4',type:'mcq',q:'Sikap kepala dengan diameter terbesar yang melewati panggul adalah…',opts:['Defleksi sebagian (presentasi dahi, mentovertikal ±13,5 cm)','Fleksi penuh (suboksipitobregmatika ±9,5 cm)','Defleksi penuh (muka, submentobregmatika ±9,5 cm)','Fleksi sebagian (oksipitofrontal ±11,5 cm)'],why:'Presentasi dahi memakai diameter mentovertikal, diameter terbesar kepala janin.',topic:'Sikap kepala',ref:R.R27}];
T['g07-mech']=[
 {id:'m0',type:'info',title:'Gerakan kardinal',text:'Amati setiap gerakan dari beberapa sudut pandang. Gerakan saling tumpang tindih.'},
 {id:'m1',type:'seq',q:'Susun gerakan kardinal persalinan presentasi belakang kepala.',items:['Engagement','Penurunan','Fleksi','Putar paksi dalam','Ekstensi','Restitusi & putar paksi luar','Ekspulsi'],why:'Urutan klasik; dalam kenyataan penurunan berlangsung terus dan gerakan tumpang tindih.',topic:'Gerakan kardinal',ref:R.R27},
 {id:'m2',type:'mcq',q:'Pada putar paksi dalam, oksiput umumnya berputar…',opts:['Ke depan menuju simfisis pubis','Ke belakang menuju sakrum','Tidak berputar','Ke arah lateral dan menetap'],why:'Oksiput umumnya berputar ke anterior; oksiput posterior persisten adalah variasi yang memerlukan perhatian.',topic:'Putar paksi dalam',ref:R.R27},
 {id:'m3',type:'mcq',q:'Kepala lahir dengan gerakan ekstensi karena…',opts:['Sumbu jalan lahir melengkung ke depan di bawah simfisis','Ibu berbaring telentang','Bahu lahir lebih dulu','Kepala selalu dalam sikap defleksi sejak awal'],why:'Kurva jalan lahir membuat kepala yang fleksi harus menengadah untuk keluar di bawah simfisis.',topic:'Ekstensi',ref:R.R27}];
T['g07-cervix']=[
 {id:'c0',type:'info',title:'Serviks',text:'Amati penipisan dan pembukaan. Tidak ada waktu yang ditampilkan.'},
 {id:'c1',type:'mcq',q:'Pembukaan serviks lengkap adalah sekitar…',opts:['10 cm','4 cm','6 cm','15 cm'],why:'Pembukaan lengkap ±10 cm.',topic:'Pembukaan serviks',ref:R.R27},
 {id:'c2',type:'mcq',q:'Stasion 0 berarti…',opts:['Bagian terendah janin setinggi spina iskiadika','Kepala belum masuk pintu atas panggul','Kepala sudah tampak di vulva','Pembukaan 0 cm'],why:'Stasion diukur dalam cm di atas (−) atau di bawah (+) spina iskiadika.',topic:'Stasion',ref:R.R27},
 {id:'c3',type:'mcq',q:'Pada primigravida, umumnya…',opts:['Penipisan serviks mendahului pembukaan','Pembukaan selalu mendahului penipisan','Serviks tidak menipis','Pembukaan lengkap terjadi tanpa penipisan'],why:'Pada primigravida penipisan biasanya lebih dulu; pada multipara sering bersamaan.',topic:'Penipisan & pembukaan',ref:R.R27}];
T['g07-check']=[
 {id:'k1',type:'pick',q:'Pada model kepala, ketuk ubun-ubun besar.',answer:'k:ubun_besar',answerText:'Ubun-ubun besar',hint:'Fontanela berbentuk belah ketupat.',why:'Ubun-ubun besar (bregma) berbentuk belah ketupat; ubun-ubun kecil segitiga.',topic:'Fontanela',ref:R.R27},
 {id:'k2',type:'pick',q:'Pada model panggul, ketuk pintu atas panggul.',answer:'k:pap',answerText:'Pintu atas panggul',hint:'Cincin yang dibatasi promontorium, linea terminalis, dan tepi atas simfisis.',why:'Pintu atas panggul adalah batas panggul sejati.',topic:'Pintu atas panggul',ref:R.R27},
 {id:'k3',type:'mcq',q:'Posisi "LOA" berarti…',opts:['Oksiput berada di kiri depan panggul ibu','Oksiput di kanan belakang','Dagu di kiri depan','Sakrum janin di kiri depan'],why:'L = kiri ibu, O = oksiput, A = anterior.',topic:'Posisi janin',ref:R.R27},
 {id:'k4',type:'mcq',q:'Diameter kepala yang memasuki panggul pada presentasi belakang kepala fleksi penuh adalah…',opts:['Suboksipitobregmatika ±9,5 cm','Mentovertikal ±13,5 cm','Oksipitofrontal ±11,5 cm','Biakromial ±11 cm'],why:'Fleksi penuh membuat diameter terkecil (suboksipitobregmatika) memimpin.',topic:'Diameter kepala janin',ref:R.R27}];

HJ.gnJourney('G07',{brief:BRIEF,tasks:T,steps:HJ.G07_STEPS,dur:'20 menit',first:'g07-pelvis',firstText:['Scene 02 · Panggul wanita','1 m di sini ≈ 25 cm']});
Object.assign(HJ.journeyOf('G07'),{route:'Panggul → letak & presentasi → gerakan kardinal → serviks',
  desc:'Panggul wanita, letak–presentasi–posisi–sikap janin, gerakan kardinal persalinan dari berbagai sudut pandang, dan perubahan serviks tanpa prediksi waktu.',
  goals:['Mengidentifikasi bidang dan diameter utama panggul','Membedakan letak, presentasi, sikap, dan posisi','Mengurutkan dan menjelaskan gerakan kardinal persalinan','Menjelaskan penipisan, pembukaan serviks, dan stasion','Memahami batasan simulasi (bukan panduan klinis)'],
  scenes:[{id:'g07-brief',n:'01',name:'Mission Briefing'},{id:'g07-pelvis',n:'02',name:'Panggul wanita'},{id:'g07-terms',n:'03',name:'Letak, presentasi, sikap, posisi'},{id:'g07-mech',n:'04',name:'Gerakan kardinal'},{id:'g07-cervix',n:'05',name:'Serviks & stasion'},{id:'g07-check',n:'06',name:'Knowledge checkpoint & laporan'}]});
})();
