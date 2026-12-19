/* AVATAR GENESIS · G06 The Fetal Circulation — fisiologi konseptual. Wajib ditinjau dosen sebelum dipakai resmi.
   Merah/biru/ungu = konvensi kadar oksigen relatif (bukan nilai saturasi). Proporsi aliran digambarkan kualitatif. */
(function(){
const R=HJ.GN_REFS;
const BRIEF=[
 {title:'G06 · The Fetal Circulation',body:['Janin tidak bernapas dengan paru: oksigen datang dari plasenta. Tiga jalan pintas (shunt) mengarahkan darah agar sebagian besar melewati hati dan paru, dan darah paling kaya oksigen mencapai jantung dan otak.',
   '§Rute','• 02 Peta sirkulasi janin & pilih jalur','• 03 Jantung janin: foramen ovale & duktus arteriosus','• 04 Janin vs setelah lahir','• 05 Knowledge checkpoint & laporan']},
 {title:'Tiga shunt',body:['• Duktus venosus: sebagian darah vena umbilikalis memintas hati ke vena kava inferior.','• Foramen ovale: darah dari atrium kanan ke atrium kiri.','• Duktus arteriosus: darah dari trunkus pulmonalis ke aorta desendens.',
   '·Sumber: '+R.R2+'; '+R.R24]},
 {title:'Konvensi warna',body:['Merah = paling kaya oksigen, ungu = campuran, biru = paling rendah oksigen. Warna menunjukkan perbandingan relatif, bukan angka saturasi.','Tebal-tipis aliran partikel menggambarkan perbandingan kualitatif, bukan persentase tepat; proporsinya berubah sepanjang kehamilan.']},
 {title:'Batasan',body:['Perjalanan ini menjelaskan fisiologi konseptual untuk pendidikan. Bukan alat diagnosis kelainan jantung janin.','Model jantung dan pembuluh adalah skema prosedural, bukan anatomi hasil pemindaian.']}];

HJ.gnAddInfo('sirkulasi janin',{
 dv:{nm:'Duktus venosus',lat:'Ductus venosus',fn:'Pembuluh pintas di hati yang mengalirkan sebagian darah vena umbilikalis langsung ke vena kava inferior, sehingga darah kaya oksigen cepat mencapai jantung.',dev:'Sisanya melewati sinusoid hati. Proporsi pintasan bervariasi dan berubah sepanjang kehamilan.',rel:'Setelah lahir menutup secara fungsional dalam beberapa hari dan menjadi ligamentum venosum.',keb:'Aliran duktus venosus dinilai dengan Doppler pada kondisi tertentu (oleh tenaga ahli).',ref:R.R2+'; '+R.R24},
 hati:{nm:'Hati janin',lat:'Hepar fetale',fn:'Menerima sebagian besar darah vena umbilikalis (melalui sinus porta) dan berperan dalam metabolisme serta pembentukan darah janin.',dev:'—',rel:'Darah dari hati masuk vena kava inferior melalui vena hepatika.',keb:'—',ref:R.R2+'; '+R.R24},
 vci:{nm:'Vena kava inferior (janin)',lat:'Vena cava inferior',fn:'Membawa darah dari tubuh bagian bawah dan darah kaya oksigen dari duktus venosus ke atrium kanan. Aliran dari duktus venosus cenderung diarahkan ke foramen ovale.',dev:'—',rel:'Krista dividens (tepi septum sekundum) membagi aliran.',keb:'—',ref:R.R24},
 vcs:{nm:'Vena kava superior',lat:'Vena cava superior',fn:'Membawa darah rendah oksigen dari kepala dan lengan ke atrium kanan; sebagian besar diteruskan ke ventrikel kanan.',dev:'—',rel:'—',keb:'—',ref:R.R2+'; '+R.R24},
 atrium_kanan:{nm:'Atrium kanan',lat:'Atrium dextrum',fn:'Menerima darah dari vena kava inferior dan superior. Pada janin, tekanannya lebih tinggi daripada atrium kiri sehingga darah mengalir melalui foramen ovale.',dev:'Setelah lahir tekanan atrium kanan turun di bawah atrium kiri.',rel:'—',keb:'—',ref:R.R2+'; '+R.R24},
 foramen_ovale:{nm:'Foramen ovale',lat:'Foramen ovale',fn:'Lubang di septum interatrial yang ditutupi katup (septum primum) yang membuka ke arah atrium kiri. Darah kaya oksigen dari VCI melintas ke atrium kiri.',dev:'Setelah lahir: penutupan fungsional dalam menit–jam ketika tekanan atrium kiri melebihi atrium kanan; fusi anatomis berbulan-bulan → fossa ovalis.',rel:'Pada sebagian orang dewasa (±seperempat) tetap paten secara "probe patent".',keb:'Dasar memahami sebagian kelainan jantung bawaan.',ref:R.R2+'; '+R.R24},
 atrium_kiri:{nm:'Atrium kiri',lat:'Atrium sinistrum',fn:'Pada janin menerima darah terutama dari foramen ovale dan sedikit dari vena pulmonalis.',dev:'Setelah lahir menerima banyak darah dari paru sehingga tekanannya naik.',rel:'—',keb:'—',ref:R.R24},
 ventrikel_kiri:{nm:'Ventrikel kiri',lat:'Ventriculus sinister',fn:'Memompa darah relatif kaya oksigen ke aorta asendens: arteri koroner, kepala, dan lengan.',dev:'—',rel:'—',keb:'—',ref:R.R2+'; '+R.R24},
 ventrikel_kanan:{nm:'Ventrikel kanan',lat:'Ventriculus dexter',fn:'Memompa darah ke trunkus pulmonalis. Pada janin ventrikel kanan mengeluarkan bagian curah jantung yang besar.',dev:'—',rel:'—',keb:'—',ref:R.R24},
 trunkus:{nm:'Trunkus pulmonalis & arteri pulmonalis',lat:'Truncus pulmonalis',fn:'Karena resistensi pembuluh paru janin tinggi, hanya sebagian kecil darah ke paru; sebagian besar melewati duktus arteriosus.',dev:'Setelah napas pertama resistensi paru turun tajam.',rel:'—',keb:'—',ref:R.R24+'; '+R.R25},
 da:{nm:'Duktus arteriosus',lat:'Ductus arteriosus',fn:'Pembuluh pintas dari trunkus pulmonalis ke aorta desendens.',dev:'Pada bayi cukup bulan umumnya menutup secara fungsional dalam beberapa hari pertama (oksigen naik, prostaglandin turun), lalu menjadi ligamentum arteriosum dalam beberapa minggu.',rel:'—',keb:'Duktus arteriosus paten lebih sering pada bayi prematur. Obat tertentu (mis. OAINS pada kehamilan lanjut) dapat memengaruhi duktus janin.',ref:R.R2+'; '+R.R24+'; '+R.R25},
 aorta:{nm:'Aorta',lat:'Aorta',fn:'Aorta asendens membawa darah dari ventrikel kiri ke koroner, kepala, dan lengan. Aorta desendens menerima juga darah dari duktus arteriosus dan mengalir ke tubuh bawah serta arteri umbilikalis.',dev:'—',rel:'—',keb:'—',ref:R.R2+'; '+R.R24},
 paru_janin:{nm:'Paru janin',lat:'Pulmones',fn:'Berisi cairan, belum untuk pertukaran gas; resistensi pembuluhnya tinggi sehingga menerima sebagian kecil curah jantung.',dev:'Cairan paru dibersihkan dan resistensi turun saat lahir (G08).',rel:'—',keb:'—',ref:R.R24+'; '+R.R25},
 otak_janin:{nm:'Kepala & otak',lat:'Caput',fn:'Menerima darah dari aorta asendens yang relatif kaya oksigen.',dev:'—',rel:'—',keb:'—',ref:R.R24},
 tubuh_bawah:{nm:'Tubuh bagian bawah',lat:'—',fn:'Menerima darah dari aorta desendens (campuran).',dev:'—',rel:'Arteri iliaka interna mencabangkan arteri umbilikalis.',keb:'—',ref:R.R2},
 lig_sisa:{nm:'Sisa struktur janin setelah lahir',lat:'—',fn:'Vena umbilikalis → ligamentum teres hepatis; duktus venosus → ligamentum venosum; foramen ovale → fossa ovalis; duktus arteriosus → ligamentum arteriosum; arteri umbilikalis distal → ligamentum umbilikale mediale.',dev:'—',rel:'—',keb:'—',ref:R.R2}});

HJ.GN_INFO.fo=HJ.GN_INFO.foramen_ovale; /* segmen 'fo' pada sirkuit = foramen ovale */
HJ.G06_STEPS={
 map:[
  {t:'Vena umbilikalis',x:'Darah paling kaya oksigen dari plasenta masuk tubuh janin melalui vena umbilikalis menuju hati.',ref:R.R2+'; '+R.R24},
  {t:'Duktus venosus & hati',x:'Sebagian darah memintas hati melalui duktus venosus; sisanya melewati hati. Keduanya masuk vena kava inferior.',ref:R.R24},
  {t:'Atrium kanan → foramen ovale',x:'Aliran kaya oksigen dari VCI cenderung diarahkan melewati foramen ovale ke atrium kiri.',ref:R.R24},
  {t:'Ventrikel kiri → jantung & otak',x:'Darah dari atrium kiri masuk ventrikel kiri lalu ke aorta asendens: koroner, kepala, lengan.',ref:R.R2+'; '+R.R24},
  {t:'VCS → ventrikel kanan → duktus arteriosus',x:'Darah rendah oksigen dari VCS masuk ventrikel kanan → trunkus pulmonalis. Sebagian besar melewati duktus arteriosus ke aorta desendens; paru menerima sebagian kecil.',ref:R.R24},
  {t:'Kembali ke plasenta',x:'Aorta desendens → tubuh bawah dan arteri iliaka interna → dua arteri umbilikalis → plasenta.',ref:R.R2}],
 heart:[
  {t:'Empat ruang jantung',x:'Atrium kanan & kiri, ventrikel kanan & kiri. Pada janin kedua sisi bekerja paralel.',ref:R.R24},
  {t:'Aliran dari VCI',x:'Krista dividens membagi aliran VCI: aliran kaya oksigen cenderung ke foramen ovale.',ref:R.R24},
  {t:'Katup foramen ovale',x:'Tekanan atrium kanan > kiri sehingga katup (septum primum) terbuka ke arah atrium kiri.',ref:R.R2+'; '+R.R24},
  {t:'VCS → ventrikel kanan',x:'Darah dari VCS cenderung masuk ventrikel kanan.',ref:R.R24},
  {t:'Duktus arteriosus',x:'Resistensi paru tinggi → sebagian besar darah trunkus pulmonalis lewat duktus arteriosus ke aorta desendens.',ref:R.R24+'; '+R.R25}],
 cmp:[
  {t:'Sirkulasi janin',x:'Plasenta sebagai organ pertukaran gas; tiga shunt terbuka; paru menerima sedikit darah.',ref:R.R24},
  {t:'Tali pusat dijepit',x:'Plasenta lepas dari sirkulasi: resistensi pembuluh sistemik naik; vena & arteri umbilikalis tidak lagi dialiri.',ref:R.R25},
  {t:'Napas pertama',x:'Paru mengembang, oksigen naik → resistensi pembuluh paru turun tajam, aliran ke paru meningkat besar.',ref:R.R25},
  {t:'Foramen ovale menutup (fungsional)',x:'Darah balik dari paru menaikkan tekanan atrium kiri di atas kanan → katup menempel ke septum (menit–jam). Fusi anatomis berbulan-bulan.',ref:R.R2+'; '+R.R25},
  {t:'Duktus arteriosus & venosus menutup',x:'Duktus arteriosus menyempit (oksigen naik, prostaglandin turun), umumnya menutup fungsional dalam beberapa hari; duktus venosus menutup fungsional dalam beberapa hari.',ref:R.R2+'; '+R.R25},
  {t:'Sisa struktur',x:'Lig. teres hepatis, lig. venosum, fossa ovalis, lig. arteriosum, lig. umbilikale mediale.',ref:R.R2}]};

const T={};
T['g06-brief']=[
 {id:'b1',type:'mcq',q:'Pada janin, organ pertukaran gas adalah…',opts:['Plasenta','Paru','Hati','Ginjal'],why:'Paru janin berisi cairan; pertukaran gas terjadi di plasenta.',topic:'Prinsip sirkulasi janin',ref:R.R24}];
T['g06-map']=[
 {id:'m0',type:'info',title:'Pilih jalur',text:'Ikuti satu "paket" darah dari plasenta. Di setiap percabangan, pilih jalur yang paling sesuai fisiologi janin.'},
 {id:'m1',type:'mcq',q:'Darah dari vena umbilikalis tiba di hati. Jalur pintas yang membawanya langsung ke vena kava inferior adalah…',opts:['Duktus venosus','Duktus arteriosus','Foramen ovale','Arteri umbilikalis'],why:'Duktus venosus memintas sebagian darah melewati hati.',topic:'Duktus venosus',ref:R.R24},
 {id:'m2',type:'mcq',q:'Di atrium kanan, aliran kaya oksigen dari VCI cenderung menuju…',opts:['Foramen ovale → atrium kiri','Ventrikel kanan → paru','Vena kava superior','Duktus venosus'],why:'Krista dividens mengarahkan aliran kaya oksigen ke foramen ovale (via sinistra).',topic:'Foramen ovale',ref:R.R24},
 {id:'m3',type:'mcq',q:'Dari ventrikel kiri, darah relatif kaya oksigen terutama menuju…',opts:['Aorta asendens: arteri koroner, kepala, dan lengan','Paru','Plasenta secara langsung','Hati'],why:'Pengaturan ini membuat jantung dan otak menerima darah dengan kadar oksigen lebih tinggi.',topic:'Distribusi darah kaya oksigen',ref:R.R24},
 {id:'m4',type:'mcq',q:'Darah di trunkus pulmonalis janin sebagian besar mengalir ke…',opts:['Duktus arteriosus → aorta desendens','Paru, karena paru janin aktif bernapas','Foramen ovale','Vena umbilikalis'],why:'Resistensi pembuluh paru janin tinggi; sebagian besar darah lewat duktus arteriosus.',topic:'Duktus arteriosus',ref:R.R24},
 {id:'m5',type:'pick',q:'Ketuk pembuluh yang membawa darah dari janin kembali ke plasenta.',answer:'f6:arteri_umb',answerText:'Arteri umbilikalis',hint:'Pembuluh biru dari tubuh bawah ke plasenta.',why:'Dua arteri umbilikalis (cabang arteri iliaka interna) membawa darah rendah oksigen ke plasenta.',topic:'Arteri umbilikalis',ref:R.R2}];
T['g06-heart']=[
 {id:'h0',type:'info',title:'Jantung janin',text:'Amati katup foramen ovale dan duktus arteriosus.'},
 {id:'h1',type:'pick',q:'Ketuk foramen ovale.',answer:'h:foramen_ovale',answerText:'Foramen ovale',hint:'Lubang berkatup di sekat antara kedua atrium.',why:'Foramen ovale menghubungkan atrium kanan ke atrium kiri.',topic:'Foramen ovale',ref:R.R2},
 {id:'h2',type:'pick',q:'Ketuk duktus arteriosus.',answer:'h:da',answerText:'Duktus arteriosus',hint:'Pembuluh pendek antara trunkus pulmonalis dan aorta.',why:'Duktus arteriosus menghubungkan trunkus pulmonalis ke aorta desendens.',topic:'Duktus arteriosus',ref:R.R2},
 {id:'h3',type:'mcq',q:'Mengapa katup foramen ovale terbuka pada janin?',opts:['Tekanan atrium kanan lebih tinggi daripada atrium kiri','Tekanan atrium kiri lebih tinggi','Karena paru menerima banyak darah','Karena duktus arteriosus tertutup'],why:'Aliran balik paru sedikit sehingga tekanan atrium kiri rendah.',topic:'Foramen ovale',ref:R.R24}];
T['g06-compare']=[
 {id:'p0',type:'info',title:'Bandingkan',text:'Ikuti perubahan dari sirkulasi janin ke sirkulasi setelah lahir.'},
 {id:'p1',type:'mcq',q:'Pemicu utama penutupan fungsional foramen ovale setelah lahir adalah…',opts:['Tekanan atrium kiri naik melebihi atrium kanan setelah aliran paru meningkat','Pemberian ASI pertama','Penjepitan tali pusat menurunkan tekanan atrium kiri','Penutupan duktus venosus saja'],why:'Napas pertama → resistensi paru turun → darah balik ke atrium kiri meningkat → tekanan atrium kiri > kanan.',topic:'Transisi sirkulasi',ref:R.R25},
 {id:'p2',type:'mcq',q:'Perbedaan penutupan fungsional dan anatomis adalah…',opts:['Fungsional: aliran berhenti (menit–hari); anatomis: struktur menutup permanen oleh jaringan (minggu–bulan)','Keduanya terjadi bersamaan dalam hitungan detik','Anatomis selalu lebih dulu','Tidak ada bedanya'],why:'Contoh: foramen ovale menutup fungsional dalam menit–jam, fusi anatomis berbulan-bulan.',topic:'Penutupan shunt',ref:R.R2+'; '+R.R25},
 {id:'p3',type:'mcq',q:'Sisa duktus arteriosus pada orang dewasa adalah…',opts:['Ligamentum arteriosum','Ligamentum venosum','Fossa ovalis','Ligamentum teres hepatis'],why:'Duktus arteriosus → lig. arteriosum; duktus venosus → lig. venosum; foramen ovale → fossa ovalis; vena umbilikalis → lig. teres hepatis.',topic:'Sisa struktur janin',ref:R.R2}];
T['g06-check']=[
 {id:'k1',type:'seq',q:'Susun jalur utama darah kaya oksigen dari plasenta ke otak janin.',items:['Plasenta','Vena umbilikalis','Duktus venosus','Vena kava inferior','Atrium kanan','Foramen ovale','Atrium kiri','Ventrikel kiri','Aorta asendens'],why:'Jalur "via sinistra" membawa darah paling kaya oksigen ke jantung dan otak.',topic:'Jalur sirkulasi janin',ref:R.R24},
 {id:'k2',type:'pick',q:'Pada model, ketuk duktus venosus.',answer:'k:dv',answerText:'Duktus venosus',hint:'Pintasan di hati.',why:'Duktus venosus menghubungkan vena umbilikalis ke VCI.',topic:'Duktus venosus',ref:R.R2},
 {id:'k3',type:'mcq',q:'Mengapa paru janin menerima sedikit darah?',opts:['Resistensi pembuluh paru tinggi karena paru berisi cairan dan oksigen rendah','Karena paru janin belum memiliki pembuluh','Karena duktus venosus menutup','Karena tekanan aorta lebih tinggi dari trunkus pulmonalis'],why:'Resistensi paru tinggi mengalihkan darah ke duktus arteriosus.',topic:'Sirkulasi paru janin',ref:R.R24+'; '+R.R25},
 {id:'k4',type:'mcq',q:'Pada konvensi warna di perjalanan ini, merah pada vena umbilikalis menunjukkan…',opts:['Darah paling kaya oksigen relatif dibanding pembuluh janin lain','Darah vena selalu merah','Darah arteri','Nilai saturasi 100%'],why:'Warna adalah konvensi kadar oksigen relatif, bukan jenis pembuluh atau angka saturasi.',topic:'Konvensi warna',ref:R.R24}];

HJ.gnJourney('G06',{brief:BRIEF,tasks:T,steps:HJ.G06_STEPS,dur:'15–20 menit',first:'g06-map',firstText:['Scene 02 · Peta sirkulasi janin','merah = kaya O₂ · ungu = campuran · biru = rendah O₂']});
Object.assign(HJ.journeyOf('G06'),{route:'Plasenta → VU → DV → VCI → AK → FO → AKi → VKi → aorta → … → arteri umbilikalis',
  desc:'Vena umbilikalis, duktus venosus, foramen ovale, duktus arteriosus, arteri umbilikalis; pilih jalur di setiap percabangan; bandingkan sirkulasi janin dan setelah lahir.',
  goals:['Menelusuri jalur sirkulasi janin','Menjelaskan fungsi tiga shunt','Menjelaskan mengapa jantung & otak menerima darah lebih kaya oksigen','Membandingkan sirkulasi janin dan setelah lahir','Membedakan penutupan fungsional dan anatomis serta sisa strukturnya'],
  scenes:[{id:'g06-brief',n:'01',name:'Mission Briefing'},{id:'g06-map',n:'02',name:'Peta sirkulasi & pilih jalur'},{id:'g06-heart',n:'03',name:'Jantung janin'},{id:'g06-compare',n:'04',name:'Janin vs setelah lahir'},{id:'g06-check',n:'05',name:'Knowledge checkpoint & laporan'}]});
})();
