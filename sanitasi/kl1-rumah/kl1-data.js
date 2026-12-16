/* AVATAR Sanitation Explorer — KL1 Virtual Healthy House Inspection: DATA SKENARIO
   Semua angka pengukuran di berkas ini adalah DATA SIMULASI untuk latihan, bukan hasil pengukuran nyata.
   Standar hanya dikutip dari sumber resmi di daftar REFS. Lihat sanitasi/docs/AKADEMIK.md. */
(function(){
const REFS={
  R1:{short:'Permenkes 2/2023, Lampiran Tabel 13',
      full:'Peraturan Menteri Kesehatan RI Nomor 2 Tahun 2023 tentang Peraturan Pelaksanaan PP Nomor 66 Tahun 2014 tentang Kesehatan Lingkungan. Lampiran, Tabel 13 "SBMKL Udara Dalam Ruang (Indoor) di Permukiman, Tempat Rekreasi, serta Tempat dan Fasilitas Umum", A. Parameter Fisik: pencahayaan minimal 60 lux (tergantung penggunaan ruang); suhu 18–30 °C; kelembapan 40–60 %Rh.',
      url:'https://jdih.kemkes.go.id/common/dokumen/2023permenkes002.pdf',
      status:'PP 66/2014 dicabut oleh PP 28/2024. Permenkes 3/2026 (Penanggulangan Penyakit) Pasal 98 menyatakan peraturan pelaksanaan Permenkes 2/2023 tetap berlaku sepanjang tidak bertentangan. Status pasal demi pasal wajib dicek dosen pada JDIH Kemenkes sebelum dipakai di kelas.'},
  R2:{short:'SE Menkes PM.01.11/MENKES/591/2016 (PSN 3M Plus)',
      full:'Surat Edaran Menteri Kesehatan RI Nomor PM.01.11/MENKES/591/2016 tanggal 8 November 2016 tentang Pelaksanaan Pemberantasan Sarang Nyamuk 3M Plus dengan Gerakan 1 Rumah 1 Jumantik: menguras tempat penampungan air, menutup rapat tempat penampungan air, memanfaatkan kembali/mendaur ulang barang bekas; Plus: larvasida pada penampungan yang sulit dibersihkan, ikan pemakan jentik, kelambu, pengaturan cahaya dan ventilasi, tidak menggantung pakaian, dll.',
      url:'https://kemkes.go.id/eng/kemenkes-keluarkan-surat-edaran-pemberantasan-sarang-nyamuk-3m-plus-dan-gerakan-1-rumah-1-jumantik'},
  R3:{short:'WHO Five Keys to Safer Food (2006)',
      full:'World Health Organization. Five Keys to Safer Food Manual. Geneva: WHO; 2006. ISBN 978 92 4 159463 9. Kunci: keep clean (lindungi dapur & pangan dari serangga, hama, hewan); separate raw and cooked (talenan/pisau terpisah, wadah tertutup); keep food at safe temperatures (pangan matang jangan dibiarkan di suhu ruang lebih dari 2 jam; simpan dingin sebaiknya di bawah 5 °C).',
      url:'https://who.int/publications/i/item/9789241594639'},
  R4:{short:'Permenkes 2/2023 (vektor & binatang pembawa penyakit)',
      full:'Permenkes RI Nomor 2 Tahun 2023: SBMKL vektor dan binatang pembawa penyakit meliputi jenis, kepadatan, dan habitat perkembangbiakan; persyaratan kesehatannya berupa kondisi lingkungan yang tidak memungkinkan berkembangnya vektor dan binatang pembawa penyakit.',
      url:'https://jdih.kemkes.go.id/common/dokumen/2023permenkes002.pdf',
      status:'Lihat catatan status pada R1.'},
  R5:{short:'Permenkes 2/2023, persyaratan udara dalam ruang (ventilasi)',
      full:'Permenkes RI Nomor 2 Tahun 2023, Lampiran bagian udara dalam ruang: ventilasi alami dengan luas ventilasi minimal 10–20% dari luas lantai, atau ventilasi buatan. Laju ventilasi 0,15–0,25 m/detik.',
      url:'https://jdih.kemkes.go.id/common/dokumen/2023permenkes002.pdf',
      status:'Kutipan diambil dari teks PDF resmi melalui pembacaan mesin; dosen wajib mencocokkan bunyi persis dan nomor halaman.'}
};

/* Standar yang dipakai instrumen (hanya yang bersumber resmi) */
const STANDARDS={
  lux:{param:'Pencahayaan ruang dalam rumah (permukiman)',rule:'minimal 60 lux (tergantung penggunaan ruang)',min:60,ref:'R1'}
};

/* Instrumen virtual. available:false = tampil di tablet sebagai "belum aktif di vertical slice". */
const INSTRUMENTS=[
  {id:'inspeksi',name:'Inspeksi visual',short:'Inspeksi',available:true,desc:'Amati kondisi objek, lalu catat status, risiko, dan rekomendasi di tablet.'},
  {id:'lux',name:'Lux Meter',short:'Lux meter',available:true,unit:'lux',desc:'Mengukur tingkat pencahayaan pada titik ukur (sensor menghadap ke atas, setinggi bidang kerja). Angka yang muncul adalah data simulasi.'},
  {id:'kaca',name:'Magnifier (kaca pembesar & senter)',short:'Magnifier',available:true,desc:'Memeriksa jentik di penampungan air dan tanda keberadaan tikus/kecoa (kotoran, bekas gigitan). Temuan adalah data simulasi.'},
  {id:'thermo',name:'Thermohygrometer',short:'Thermohygro',available:false,desc:'Suhu dan kelembapan ruang. Aktif pada tahap pengembangan berikutnya.'},
  {id:'ph',name:'pH Meter',short:'pH meter',available:false,desc:'pH air. Aktif bersama zona kamar mandi dan sanitasi air.'},
  {id:'anemo',name:'Anemometer',short:'Anemometer',available:false,desc:'Laju aliran udara. Aktif pada tahap berikutnya.'}
];

const ZONES=[
  {id:'halaman',n:1,name:'Halaman & pengendalian vektor',available:true},
  {id:'dapur',n:2,name:'Dapur & higiene sanitasi pangan',available:true},
  {id:'kamarmandi',n:3,name:'Kamar mandi & sanitasi air',available:false},
  {id:'ruang',n:4,name:'Ruang keluarga & kamar tidur',available:false},
  {id:'sampah',n:5,name:'Area pengelolaan sampah',available:false},
  {id:'drainase',n:6,name:'Saluran drainase lingkungan',available:false}
];

/* Pilihan risiko & rekomendasi: opts[0] SELALU jawaban yang tepat (diacak saat ditampilkan). */
const OBJECTS=[
  /* ---------------- ZONA 1: HALAMAN ---------------- */
  {id:'tempayan',zone:'halaman',name:'Tempayan tanah liat',kind:'Tempat penampungan air (TPA)',
    cond:'Tempayan berisi air bersih untuk mencuci, tidak bertutup. Air tampak jernih dan tenang, dinding dalam berlumut tipis.',
    normal:false,needs:'kaca',
    reading:{kaca:'Terlihat jentik nyamuk bergerak naik-turun di permukaan air (± belasan ekor). Data simulasi.'},
    readingAfter:{kaca:'Tidak ditemukan jentik setelah tempayan dikuras, disikat, dan ditutup rapat. Data simulasi.'},
    risk:{opts:['Tempat perkembangbiakan nyamuk (jentik positif): risiko penularan penyakit tular nyamuk seperti DBD','Air tempayan pasti tercemar bakteri tinja','Risiko kecelakaan anak jatuh ke tempayan sebagai temuan utama'],ref:'R2'},
    action:{opts:['Kuras dan sikat dinding tempayan secara berkala, lalu tutup rapat (PSN 3M Plus)','Semprot halaman dengan fogging setiap minggu tanpa mengubah tempayan','Tambahkan garam dapur ke air tempayan'],ref:'R2'},
    info:'Penampungan air terbuka dan jarang dikuras adalah habitat perkembangbiakan nyamuk. PSN 3M Plus menekankan menguras dan menutup rapat tempat penampungan air; fogging membunuh nyamuk dewasa tetapi tidak menghilangkan jentik di penampungan.',
    refs:['R2','R4'],hazard:['vektor','air'],
    interv:{label:'Kuras, sikat, dan tutup rapat tempayan',alt:['Taburkan sabun cuci ke air tempayan','Pindahkan tempayan ke tempat teduh tanpa ditutup']}},
  {id:'drum',zone:'halaman',name:'Drum air plastik bertutup',kind:'Tempat penampungan air (TPA)',
    cond:'Drum biru berisi air hujan, tutup terpasang rapat dan diikat. Ada catatan tanggal pengurasan di dinding: dikuras 4 hari lalu.',
    normal:true,needs:'kaca',
    reading:{kaca:'Tutup dibuka sebentar untuk diperiksa dengan senter: tidak ditemukan jentik. Data simulasi.'},
    info:'Penampungan yang tertutup rapat dan dikuras berkala sesuai prinsip PSN 3M Plus. Pemeriksaan jentik tetap perlu dilakukan karena tutup yang longgar dapat dimasuki nyamuk.',
    refs:['R2']},
  {id:'ban',zone:'halaman',name:'Ban bekas di sudut halaman',kind:'Barang bekas',
    cond:'Dua ban bekas bertumpuk di bawah pohon pisang, bagian dalamnya menampung air hujan yang keruh.',
    normal:false,needs:'kaca',
    reading:{kaca:'Air di lekukan ban berisi jentik dan pupa nyamuk. Data simulasi.'},
    readingAfter:{kaca:'Ban sudah disingkirkan, tidak ada lagi air tertampung. Data simulasi.'},
    risk:{opts:['Barang bekas menampung air hujan menjadi habitat perkembangbiakan nyamuk','Ban bekas mencemari udara rumah','Ban bekas menjadi sumber kebisingan'],ref:'R2'},
    action:{opts:['Singkirkan atau manfaatkan kembali/daur ulang barang bekas agar tidak menampung air (PSN 3M Plus)','Biarkan, karena air hujan akan menguap sendiri','Pindahkan ban ke dalam rumah'],ref:'R2'},
    info:'Barang bekas seperti ban, kaleng, dan botol dapat menampung air hujan dan menjadi tempat jentik. Salah satu komponen 3M adalah memanfaatkan kembali atau mendaur ulang barang bekas.',
    refs:['R2','R4'],hazard:['vektor'],
    interv:{label:'Singkirkan dan serahkan ban bekas untuk didaur ulang',alt:['Tutupi ban dengan daun pisang','Semprot ban dengan air sabun lalu biarkan']}},
  {id:'genangan',zone:'halaman',name:'Genangan air di cekungan halaman',kind:'Genangan',
    cond:'Cekungan tanah bekas roda gerobak tergenang air hujan sejak beberapa hari. Permukaan air tenang.',
    normal:false,needs:'kaca',
    reading:{kaca:'Ditemukan jentik di tepi genangan. Data simulasi.'},
    readingAfter:{kaca:'Cekungan sudah ditimbun dan diratakan; tidak ada air tergenang. Data simulasi.'},
    risk:{opts:['Genangan yang bertahan beberapa hari dapat menjadi habitat perkembangbiakan nyamuk','Genangan menaikkan suhu ruang dapur','Genangan merupakan sumber pencahayaan berlebih'],ref:'R4'},
    action:{opts:['Timbun dan ratakan cekungan, atau alirkan air ke saluran, agar tidak ada air tergenang','Taburkan pasir sedikit tanpa meratakan','Tunggu sampai musim kemarau'],ref:'R4'},
    info:'Persyaratan kesehatan vektor menuntut kondisi lingkungan yang tidak memungkinkan vektor berkembang biak. Menghilangkan genangan menghapus habitat perkembangbiakan.',
    refs:['R4'],hazard:['vektor','air'],
    interv:{label:'Timbun dan ratakan cekungan halaman',alt:['Tutup genangan dengan terpal','Siram genangan dengan minyak goreng bekas']}},
  {id:'pot',zone:'halaman',name:'Pot tanaman dengan tatakan',kind:'Tanaman hias',
    cond:'Pot tanaman lidah mertua di dekat dinding. Tatakan pot kering, tanah pot lembap wajar.',
    normal:true,needs:'kaca',
    reading:{kaca:'Tatakan kering, tidak ada air tertampung dan tidak ada jentik. Data simulasi.'},
    info:'Tatakan pot bisa menjadi tempat jentik bila sering berisi air. Pada kondisi ini tatakan kering sehingga bukan temuan; tetap perlu dicek saat musim hujan.',
    refs:['R2']},

  /* ---------------- ZONA 2: DAPUR ---------------- */
  {id:'lauk',zone:'dapur',name:'Lauk matang di meja makan',kind:'Pangan matang',
    cond:'Sepiring ikan goreng dan sayur di meja makan tanpa penutup. Menurut penghuni dimasak tadi pagi (± 5 jam lalu). Beberapa lalat hinggap.',
    normal:false,needs:null,
    risk:{opts:['Pangan matang terbuka dihinggapi lalat dan dibiarkan di suhu ruang lebih dari 2 jam: risiko kontaminasi dan pertumbuhan mikroorganisme','Lauk akan kehilangan rasa, tetapi aman dimakan','Risikonya hanya bau yang mengundang kucing'],ref:'R3'},
    action:{opts:['Lindungi pangan dari serangga (tudung saji/wadah tertutup) dan simpan dingin bila tidak segera dimakan; pangan matang jangan dibiarkan di suhu ruang lebih dari 2 jam','Cukup usir lalat dengan kipas','Panaskan sebentar tanpa ditutup lalu biarkan lagi di meja'],ref:'R3'},
    info:'WHO Five Keys: lindungi area dapur dan pangan dari serangga, hama, dan hewan; jangan biarkan pangan matang di suhu ruang lebih dari 2 jam; simpan dingin pangan matang dan mudah rusak (sebaiknya di bawah 5 °C).',
    refs:['R3'],hazard:['mikro'],
    interv:{label:'Tutup dengan tudung saji, lalu pindahkan sisa lauk ke kulkas dalam wadah tertutup',alt:['Taruh lauk di dekat jendela agar cepat dingin','Semprot obat nyamuk ke arah lauk']}},
  {id:'talenan',zone:'dapur',name:'Talenan di meja kerja',kind:'Peralatan pengolahan pangan',
    cond:'Satu talenan kayu dipakai untuk memotong ayam mentah. Di talenan yang sama ada irisan mentimun untuk lalapan, pisau yang sama tergeletak di atasnya.',
    normal:false,needs:null,
    risk:{opts:['Kontaminasi silang dari pangan mentah (ayam) ke pangan siap santap (lalapan) melalui talenan dan pisau yang sama','Talenan kayu menurunkan kandungan gizi mentimun','Tidak berisiko karena mentimun akan dicuci setelahnya'],ref:'R3'},
    action:{opts:['Pisahkan talenan dan pisau untuk pangan mentah dan pangan siap santap; cuci dan sanitasi peralatan setelah dipakai','Cukup lap talenan dengan kain kering','Potong lalapan lebih dulu, ayam setelahnya, tanpa mencuci talenan'],ref:'R3'},
    info:'WHO Five Keys "separate raw and cooked": gunakan peralatan terpisah (pisau, talenan) untuk pangan mentah, dan simpan pangan dalam wadah agar pangan mentah tidak bersentuhan dengan pangan siap santap.',
    refs:['R3'],hazard:['silang','mikro'],
    interv:{label:'Pisahkan talenan & pisau mentah dan siap santap, cuci peralatan',alt:['Balik talenan lalu pakai sisi sebaliknya','Siram talenan dengan air dingin']}},
  {id:'kulkas',zone:'dapur',name:'Kulkas',kind:'Penyimpanan pangan',
    cond:'Pintu kulkas dibuka sebentar: pangan matang dalam wadah tertutup di rak atas, ayam mentah dalam wadah tertutup di rak bawah. Kulkas bersih.',
    normal:true,needs:null,
    info:'Penyimpanan dalam wadah tertutup dan pemisahan mentah–matang sesuai WHO Five Keys. Suhu kulkas tidak diukur pada vertical slice ini (thermometer belum aktif).',
    refs:['R3']},
  {id:'jendela',zone:'dapur',name:'Jendela samping dekat kompor',kind:'Ventilasi alami',
    cond:'Jendela samping tertutup rapat dan terhalang tumpukan kardus di rak. Area kompor terasa pengap dan redup; dinding di atas kompor menghitam.',
    normal:false,needs:null,
    risk:{opts:['Ventilasi alami terhalang: pertukaran udara dan masuknya cahaya alami di area masak berkurang','Jendela tertutup mencegah semua debu sehingga lebih sehat','Kardus di dekat jendela menambah pencahayaan'],ref:'R5'},
    action:{opts:['Singkirkan kardus dan buka jendela agar ventilasi alami berfungsi (luas ventilasi mengacu ke persyaratan udara dalam ruang)','Tutup jendela permanen dan pasang lampu','Tambahkan pengharum ruangan'],ref:'R5'},
    info:'Persyaratan udara dalam ruang menuntut ventilasi alami yang memadai (luas ventilasi minimal 10–20% luas lantai) atau ventilasi buatan. Jendela yang terhalang mengurangi pertukaran udara dan cahaya alami di area kompor.',
    refs:['R5'],hazard:['udara'],
    interv:{label:'Pindahkan kardus dan buka jendela samping',alt:['Tempel stiker cermin pada kardus','Nyalakan kipas angin menghadap dinding']}},
  {id:'luxkompor',zone:'dapur',name:'Titik ukur pencahayaan: meja kompor',kind:'Titik ukur pencahayaan',
    cond:'Titik ukur ditandai selotip kuning di meja kompor. Area ini terlihat redup karena jendela samping terhalang.',
    normal:false,needs:'lux',
    reading:{lux:35},readingAfter:{lux:148},
    risk:{opts:['Pencahayaan di bawah nilai minimal 60 lux: penghuni sulit melihat kebersihan pangan dan peralatan, risiko kecelakaan saat memasak','Pencahayaan berlebih menyebabkan silau','Pencahayaan sudah sesuai standar'],ref:'R1'},
    action:{opts:['Tingkatkan pencahayaan: buka jendela/ventilasi yang terhalang dan tambah pencahayaan bila perlu, lalu ukur ulang','Pakai lampu warna merah agar terasa hangat','Tidak perlu tindakan; dapur cukup dipakai siang hari'],ref:'R1'},
    info:'SBMKL udara dalam ruang permukiman (Permenkes 2/2023, Tabel 13): pencahayaan minimal 60 lux, tergantung penggunaan ruang. Pengukuran pada titik ini dibandingkan dengan nilai tersebut.',
    refs:['R1'],linked:'jendela'},
  {id:'luxmeja',zone:'dapur',name:'Titik ukur pencahayaan: meja kerja dekat jendela',kind:'Titik ukur pencahayaan',
    cond:'Titik ukur ditandai selotip kuning di meja kerja bawah jendela belakang. Jendela terbuka dan bersih.',
    normal:true,needs:'lux',reading:{lux:212},
    info:'Hasil ukur di atas nilai minimal 60 lux pada SBMKL udara dalam ruang permukiman (Permenkes 2/2023, Tabel 13).',
    refs:['R1']},
  {id:'lemari',zone:'dapur',name:'Sudut di bawah lemari dapur',kind:'Tanda binatang pembawa penyakit',
    cond:'Lemari kayu tempat menyimpan beras dan bumbu. Di sudut bawah lemari tampak butiran kecil berwarna gelap dan karung beras yang ujungnya robek.',
    normal:false,needs:'kaca',
    reading:{kaca:'Butiran adalah kotoran tikus; ujung karung beras berbekas gigitan. Data simulasi.'},
    readingAfter:{kaca:'Sudut sudah dibersihkan, celah dinding ditutup, beras dipindah ke wadah tertutup. Data simulasi.'},
    risk:{opts:['Tanda keberadaan tikus (binatang pembawa penyakit) di area penyimpanan pangan','Butiran adalah ampas kopi yang tidak berbahaya','Risiko utama adalah kerusakan cat lemari'],ref:'R4'},
    action:{opts:['Bersihkan kotoran dengan aman, tutup celah masuk, dan simpan pangan dalam wadah tertutup yang kuat','Biarkan karena tikus akan pergi sendiri','Taruh sisa makanan di lantai agar tikus tidak naik ke lemari'],ref:'R4'},
    info:'Persyaratan kesehatan vektor dan binatang pembawa penyakit: kondisi lingkungan tidak memungkinkan binatang pembawa penyakit berkembang. WHO Five Keys juga meminta pangan dilindungi dari hama dan hewan.',
    refs:['R4','R3'],hazard:['vektor','mikro'],
    interv:{label:'Bersihkan sudut, tutup celah, simpan beras dalam wadah tertutup',alt:['Taburkan beras di lantai sebagai umpan','Tutup sudut dengan karpet']}},
  {id:'wastafel',zone:'dapur',name:'Bak cuci piring',kind:'Fasilitas sanitasi dapur',
    cond:'Bak cuci piring dengan kran air mengalir, sabun cuci, dan rak piring. Tidak ada piring kotor menumpuk, saluran pembuangan lancar.',
    normal:true,needs:null,
    info:'Tersedia air dan sabun untuk mencuci tangan dan peralatan, sesuai kunci "keep clean" WHO Five Keys.',
    refs:['R3']}
];

/* Lapisan Invisible Hazard: teks keterbatasan wajib tampil bersama visualisasi */
const HAZARDS=[
  {id:'vektor',name:'Tempat perkembangbiakan vektor',limit:'Lingkaran oranye dan titik nyamuk adalah penanda ilustratif lokasi temuan skenario, bukan peta kepadatan atau survei jentik nyata.'},
  {id:'mikro',name:'Potensi kontaminasi mikroorganisme',limit:'Bintik hijau hanya menandai permukaan yang berpotensi tercemar menurut skenario. Mikroorganisme tidak terlihat mata dan jumlahnya tidak bisa diperkirakan dari gambar ini.'},
  {id:'udara',name:'Pola pergerakan udara (ilustratif)',limit:'Panah aliran udara adalah ilustrasi kualitatif, bukan hasil simulasi aliran udara atau pengukuran anemometer.'},
  {id:'air',name:'Jalur potensial pencemaran air',limit:'Garis biru menunjukkan jalur yang mungkin (limpasan atap dan halaman ke penampungan terbuka). Tidak menggambarkan hasil uji kualitas air.'},
  {id:'silang',name:'Potensi kontaminasi silang',limit:'Garis merah menunjukkan rute perpindahan yang mungkin (mentah → talenan/pisau → siap santap), bukan bukti kontaminasi terukur.'}
];

KL.registerScenario({
  id:'kl1-rumah',code:'KL1',module:'kl1-sanitation-explorer',
  title:'Virtual Healthy House Inspection',
  house:'Rumah keluarga Bapak Hasan, permukiman padat, musim hujan',
  brief:['Anda berperan sebagai petugas kesehatan lingkungan yang menerima laporan kasus DBD di RT ini. Lakukan inspeksi rumah sehat pada halaman dan dapur.',
    'Amati setiap objek, gunakan instrumen yang sesuai, catat status (memenuhi syarat atau temuan), risiko, dan rekomendasi. Tidak semua objek bermasalah.',
    'Setelah inspeksi selesai, lakukan intervensi perbaikan dan lihat perbandingan sebelum–sesudah.'],
  disclaimer:'Semua angka dan temuan adalah data simulasi untuk latihan. Skor bukan sertifikasi kompetensi dan bukan hasil inspeksi sanitasi resmi.',
  refs:REFS,standards:STANDARDS,instruments:INSTRUMENTS,zones:ZONES,objects:OBJECTS,hazards:HAZARDS
});
})();
