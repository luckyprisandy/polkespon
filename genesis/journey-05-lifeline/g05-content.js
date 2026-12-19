/* AVATAR GENESIS · G05 The Lifeline — plasenta & tali pusat. Wajib ditinjau dosen sebelum dipakai resmi. */
(function(){
const R=HJ.GN_REFS;
const BRIEF=[
 {title:'G05 · The Lifeline',body:['Plasenta dan tali pusat adalah jalur kehidupan janin: oksigen, nutrien, antibodi, dan sisa metabolisme dipertukarkan di sini, tanpa darah ibu dan darah janin bercampur.',
   '§Rute','• 02 Plasenta: permukaan fetal & maternal','• 03 Vili korionik & ruang intervili (mikroskopis)','• 04 Simulator pertukaran: mekanisme yang berbeda-beda','• 05 Penampang tali pusat: dua arteri, satu vena, jeli Wharton','• 06 Knowledge checkpoint & laporan']},
 {title:'Dua sirkulasi terpisah',body:['Darah ibu mengalir di ruang intervili dan membasahi permukaan vili. Darah janin mengalir di kapiler di dalam vili.',
   'Di antara keduanya ada membran plasenta (sawar plasenta). Zat berpindah melewati membran ini; darah tidak bercampur dalam keadaan normal.','·Sumber: '+R.R2+'; '+R.R22]},
 {title:'Konvensi warna',body:['Merah = darah kaya oksigen, biru = darah lebih rendah oksigen. Ini konvensi ilustrasi.','Perhatikan: pada tali pusat, VENA membawa darah paling kaya oksigen ke janin, sedangkan kedua ARTERI membawa darah lebih rendah oksigen dari janin ke plasenta.']},
 {title:'Model di perjalanan ini',body:['Plasenta, vili, dan tali pusat dibuat secara prosedural dan skematis. Jumlah vili dan molekul jauh dikurangi; laju pertukaran tidak sesuai skala waktu sebenarnya.']}];

HJ.gnAddInfo('plasenta & tali pusat',{
 permukaan_fetal:{nm:'Permukaan fetal plasenta',lat:'Facies fetalis placentae',fn:'Permukaan yang menghadap janin: licin dan mengilap karena dilapisi amnion. Pembuluh korion menyebar dari tempat insersi tali pusat.',dev:'Terbentuk dari lempeng korion.',rel:'Tali pusat biasanya berinsersi di dekat tengah (eksentrik).',keb:'Saat memeriksa plasenta setelah lahir, permukaan fetal dinilai: insersi tali pusat, selaput, dan pembuluh.',ref:R.R2+'; '+R.R4},
 permukaan_maternal:{nm:'Permukaan maternal plasenta',lat:'Facies maternalis placentae',fn:'Permukaan yang melekat ke dinding uterus: merah tua, kasar, terbagi menjadi ±15–20 lobus (kotiledon) oleh alur.',dev:'Berasal dari desidua basalis yang ikut terlepas.',rel:'Berhadapan dengan miometrium.',keb:'Kelengkapan kotiledon diperiksa setelah plasenta lahir; sisa jaringan plasenta dapat menyebabkan perdarahan pascapersalinan.',ref:R.R2+'; '+R.R4},
 kotiledon:{nm:'Kotiledon',lat:'Cotyledones',fn:'Lobus pada permukaan maternal, masing-masing berisi beberapa batang vili utama beserta cabangnya.',dev:'Dipisahkan oleh septa desidua.',rel:'Tampak sebagai bantalan merah tua.',keb:'Kotiledon yang hilang/robek menandakan kemungkinan sisa plasenta.',ref:R.R2},
 pembuluh_korion:{nm:'Pembuluh korion',lat:'Vasa chorionica',fn:'Cabang arteri dan vena umbilikalis yang menyebar di lempeng korion, lalu masuk ke batang vili.',dev:'—',rel:'Arteri korion umumnya melintas di atas vena.',keb:'Pada insersi velamentosa, pembuluh berjalan di selaput tanpa perlindungan jeli Wharton (vasa previa bila melintasi ostium).',ref:R.R2+'; '+R.R4},
 vili:{nm:'Vili korionik',lat:'Villi chorionici',fn:'Tonjolan bercabang seperti pohon dari lempeng korion. Di dalamnya ada kapiler janin; permukaannya dilapisi sinsitiotrofoblas yang dibasahi darah ibu.',dev:'Vili primer → sekunder → tersier (berisi pembuluh) pada minggu ke-3; luas permukaan terus bertambah.',rel:'Vili penambat (anchoring) melekat ke lempeng basal.',keb:'Gangguan perkembangan vili berkaitan dengan gangguan pertumbuhan janin.',ref:R.R2+'; '+R.R22},
 intervili:{nm:'Ruang intervili',lat:'Spatium intervillosum',fn:'Ruang berisi darah ibu di antara vili. Pada aterm berisi ±150 mL darah yang diganti beberapa kali per menit.',dev:'Berasal dari lakuna sinsitiotrofoblas (G02).',rel:'Diisi oleh arteri spiralis dan dikosongkan oleh vena endometrium.',keb:'Aliran uteroplasenta dipengaruhi tekanan darah ibu, kontraksi uterus, dan posisi tidur terlentang pada kehamilan lanjut.',ref:R.R2+'; '+R.R22},
 arteri_spiral_p:{nm:'Arteri spiralis (bermuara ke ruang intervili)',lat:'Arteriae spirales',fn:'Darah ibu masuk ke ruang intervili sebagai semburan bertekanan rendah setelah dindingnya diremodeling trofoblas.',dev:'—',rel:'Menembus lempeng basal.',keb:'Remodeling yang tidak adekuat dikaitkan dengan preeklamsia.',ref:R.R4+'; '+R.R22},
 sawar:{nm:'Membran (sawar) plasenta',lat:'Membrana placentaris',fn:'Lapisan pemisah darah ibu dan janin: sinsitiotrofoblas, sitotrofoblas (makin tipis/terputus setelah ±20 minggu), jaringan ikat vili, dan endotel kapiler janin.',dev:'Menipis seiring usia kehamilan sehingga pertukaran makin efisien.',rel:'Bukan sawar mutlak: banyak obat, alkohol, dan beberapa mikroorganisme dapat melewatinya.',keb:'Dasar edukasi ibu tentang obat, alkohol, rokok, dan pencegahan infeksi.',ref:R.R2+'; '+R.R22},
 arteri_umb:{nm:'Arteri umbilikalis (dua)',lat:'Arteriae umbilicales',fn:'Membawa darah dari janin (lebih rendah oksigen, membawa CO₂ dan sisa metabolisme) ke plasenta.',dev:'Berasal dari arteri iliaka interna janin. Setelah lahir bagian distal menjadi ligamentum umbilikale mediale.',rel:'Dinding otot tebal, lumen lebih kecil daripada vena.',keb:'Tali pusat dengan satu arteri (±0,5–1% kelahiran) dikaitkan dengan peningkatan risiko kelainan lain; jumlah pembuluh diperiksa saat lahir.',ref:R.R2+'; '+R.R4},
 vena_umb:{nm:'Vena umbilikalis (satu)',lat:'Vena umbilicalis',fn:'Membawa darah paling kaya oksigen dan nutrien dari plasenta ke janin.',dev:'Vena umbilikalis kanan menghilang pada awal perkembangan; yang kiri menetap. Setelah lahir menjadi ligamentum teres hepatis.',rel:'Lumen lebih besar, dinding lebih tipis.',keb:'Akses vena umbilikalis dipakai pada resusitasi neonatus oleh tenaga terlatih.',ref:R.R2+'; '+R.R24},
 wharton:{nm:'Jeli Wharton',lat:'Substantia gelatinea funiculi umbilicalis',fn:'Jaringan ikat mukoid kaya asam hialuronat yang membungkus pembuluh umbilikalis, melindunginya dari tekanan dan tekukan.',dev:'—',rel:'Dilapisi amnion di bagian luar.',keb:'Tali pusat yang tipis (sedikit jeli) lebih rentan tertekan.',ref:R.R2},
 amnion_tp:{nm:'Amnion (pembungkus tali pusat)',lat:'Amnion',fn:'Lapisan epitel tipis yang membungkus tali pusat dan permukaan fetal plasenta.',dev:'—',rel:'Bersambung dengan selaput amnion.',keb:'—',ref:R.R2}});

HJ.G05_STEPS={
 pl:[
  {t:'Permukaan fetal',x:'Licin, dilapisi amnion. Pembuluh korion menyebar dari insersi tali pusat.',ref:R.R2+'; '+R.R4},
  {t:'Tali pusat & insersi',x:'Tali pusat biasanya berinsersi dekat tengah (eksentrik). Variasi: insersi marginal (battledore) atau velamentosa.',ref:R.R2+'; '+R.R4},
  {t:'Permukaan maternal',x:'Plasenta dibalik: permukaan merah tua dengan ±15–20 kotiledon yang dipisahkan alur.',ref:R.R2},
  {t:'Ukuran plasenta aterm',x:'Diameter ±15–25 cm, tebal ±2–3 cm, berat ±500 g (±⅙ berat bayi). Angka bervariasi.',ref:R.R2+'; '+R.R4}],
 villi:[
  {t:'Potongan satu kotiledon',x:'Lempeng korion (atas, sisi janin), lempeng basal (bawah, sisi ibu), dan pohon vili di antaranya.',ref:R.R2},
  {t:'Darah ibu masuk',x:'Arteri spiralis menyemburkan darah ibu ke ruang intervili.',ref:R.R2+'; '+R.R22},
  {t:'Darah ibu membasahi vili',x:'Darah ibu mengalir di sekitar vili lalu kembali melalui vena endometrium di lempeng basal.',ref:R.R2},
  {t:'Darah janin di dalam vili',x:'Darah janin masuk lewat cabang arteri umbilikalis, mengalir di kapiler vili, lalu kembali lewat cabang vena umbilikalis.',ref:R.R2+'; '+R.R24},
  {t:'Sawar plasenta',x:'Darah ibu dan janin dipisahkan membran plasenta; setelah ±20 minggu membran sangat tipis (terutama sinsitiotrofoblas dan endotel kapiler).',ref:R.R2+'; '+R.R22}],
 ex:[
  {t:'Difusi sederhana: O₂ & CO₂',x:'Gas berpindah mengikuti perbedaan tekanan parsial: O₂ ke janin, CO₂ ke ibu.',ref:R.R2+'; '+R.R5},
  {t:'Difusi terfasilitasi: glukosa',x:'Glukosa melewati membran melalui protein pengangkut (GLUT1) mengikuti gradien konsentrasi.',ref:R.R22+'; '+R.R5},
  {t:'Transpor aktif: asam amino',x:'Asam amino dipompa melawan gradien sehingga kadarnya di darah janin lebih tinggi daripada ibu.',ref:R.R22+'; '+R.R2},
  {t:'Transitosis: IgG',x:'IgG ibu diikat reseptor FcRn dan diangkut dalam vesikel; transfer meningkat tajam pada trimester ketiga → imunitas pasif bayi. IgM tidak melewati plasenta.',ref:R.R23+'; '+R.R2},
  {t:'Yang umumnya tertahan',x:'Sel darah ibu dan protein besar umumnya tidak melintas (dapat terjadi perdarahan fetomaternal dalam jumlah kecil).',ref:R.R2+'; '+R.R4},
  {t:'Bukan sawar mutlak',x:'Alkohol, nikotin/CO, banyak obat, dan beberapa mikroorganisme (mis. rubela, CMV, toksoplasma, sifilis) dapat melewati plasenta.',ref:R.R2+'; '+R.R4}],
 cord:[
  {t:'Penampang tali pusat',x:'Tiga pembuluh terbungkus jeli Wharton dan amnion. Diameter ±1–2 cm; panjang ±50–60 cm (bervariasi).',ref:R.R2+'; '+R.R4},
  {t:'Dua arteri',x:'Membawa darah lebih rendah oksigen dari janin ke plasenta. Dinding otot tebal, lumen kecil.',ref:R.R2},
  {t:'Satu vena',x:'Membawa darah paling kaya oksigen dari plasenta ke janin. Lumen lebih besar, dinding lebih tipis.',ref:R.R2+'; '+R.R24},
  {t:'Jeli Wharton & pilinan',x:'Jeli Wharton dan pilinan heliks melindungi pembuluh dari tekanan dan tekukan.',ref:R.R2},
  {t:'Relevansi saat lahir',x:'Jumlah pembuluh tali pusat diperiksa setelah lahir; satu arteri umbilikalis (±0,5–1%) memerlukan perhatian lebih lanjut.',ref:R.R2+'; '+R.R4}]};

const T={};
T['g05-brief']=[
 {id:'b1',type:'mcq',q:'Dalam keadaan normal, apakah darah ibu dan darah janin bercampur di plasenta?',opts:['Tidak; keduanya dipisahkan membran plasenta','Ya, bercampur di ruang intervili','Ya, bercampur di tali pusat','Hanya bercampur pada trimester pertama'],why:'Darah ibu di ruang intervili, darah janin di kapiler vili; pertukaran terjadi lewat membran plasenta.',topic:'Dua sirkulasi terpisah',ref:R.R2+'; '+R.R22}];
T['g05-placenta']=[
 {id:'p0',type:'info',title:'Periksa plasenta',text:'Amati kedua permukaan plasenta dan tali pusat.'},
 {id:'p1',type:'pick',q:'Ketuk salah satu kotiledon pada permukaan maternal.',answer:'p:kotiledon',answerText:'Kotiledon',hint:'Bantalan merah tua di permukaan yang melekat ke uterus.',why:'Permukaan maternal terbagi ±15–20 kotiledon; kelengkapannya diperiksa setelah plasenta lahir.',topic:'Permukaan maternal',ref:R.R2},
 {id:'p2',type:'mcq',q:'Mengapa kelengkapan kotiledon diperiksa setelah plasenta lahir?',opts:['Sisa jaringan plasenta di uterus dapat menyebabkan perdarahan pascapersalinan dan infeksi','Untuk menentukan jenis kelamin bayi','Untuk menghitung usia kehamilan','Karena kotiledon menghasilkan ASI'],why:'Sisa plasenta mengganggu kontraksi uterus dan dapat menyebabkan perdarahan.',topic:'Pemeriksaan plasenta',ref:R.R4},
 {id:'p3',type:'pick',q:'Balik plasenta bila perlu, lalu ketuk pembuluh korion pada permukaan fetal.',answer:'p:pembuluh_korion',answerText:'Pembuluh korion',hint:'Pembuluh yang menyebar dari insersi tali pusat.',why:'Pembuluh korion adalah cabang pembuluh umbilikalis di lempeng korion.',topic:'Permukaan fetal',ref:R.R2}];
T['g05-villi']=[
 {id:'v0',type:'info',title:'Amati aliran',text:'Ikuti aliran darah ibu (ruang intervili) dan darah janin (di dalam vili).'},
 {id:'v1',type:'pick',q:'Ketuk ruang tempat darah ibu mengalir.',answer:'v:intervili',answerText:'Ruang intervili',hint:'Ruang di antara cabang-cabang vili.',why:'Darah ibu mengalir di ruang intervili; darah janin di dalam kapiler vili.',topic:'Ruang intervili',ref:R.R2},
 {id:'v2',type:'pick',q:'Ketuk pembuluh ibu yang mengalirkan darah ke ruang intervili.',answer:'v:arteri_spiral_p',answerText:'Arteri spiralis',hint:'Pembuluh yang menembus lempeng basal dari bawah.',why:'Arteri spiralis menyemburkan darah ibu ke ruang intervili.',topic:'Sirkulasi uteroplasenta',ref:R.R2},
 {id:'v3',type:'pick',q:'Ketuk vili korionik.',answer:'v:vili',answerText:'Vili korionik',hint:'Struktur bercabang seperti pohon dari lempeng korion.',why:'Vili berisi kapiler janin dan dibasahi darah ibu.',topic:'Vili korionik',ref:R.R2},
 {id:'v4',type:'mcq',q:'Lapisan sawar plasenta yang berhadapan langsung dengan darah ibu adalah…',opts:['Sinsitiotrofoblas','Endotel kapiler janin','Miometrium','Amnion'],why:'Sinsitiotrofoblas menutupi permukaan vili dan dibasahi darah ibu.',topic:'Sawar plasenta',ref:R.R2+'; '+R.R22}];
T['g05-exchange']=[
 {id:'e0',type:'info',title:'Simulator',text:'Setiap tahap menampilkan satu mekanisme. Perhatikan arah dan cara zat melintas.'},
 {id:'e1',type:'mcq',q:'Oksigen berpindah dari darah ibu ke darah janin terutama melalui…',opts:['Difusi sederhana mengikuti perbedaan tekanan parsial','Transpor aktif dengan ATP','Transitosis vesikel','Aliran darah ibu yang masuk ke kapiler janin'],why:'O₂ dan CO₂ berdifusi; darah tidak bercampur.',topic:'Mekanisme pertukaran',ref:R.R2+'; '+R.R5},
 {id:'e2',type:'mcq',q:'Antibodi ibu yang dapat melewati plasenta dan memberi imunitas pasif adalah…',opts:['IgG, melalui transitosis dengan reseptor FcRn','IgM, melalui difusi sederhana','IgA, melalui difusi terfasilitasi','Semua antibodi melintas bebas'],why:'IgG diangkut aktif lewat FcRn terutama pada trimester ketiga; IgM terlalu besar.',topic:'Transfer IgG',ref:R.R23},
 {id:'e3',type:'mcq',q:'Pernyataan yang tepat tentang plasenta sebagai "sawar" adalah…',opts:['Banyak obat, alkohol, dan beberapa mikroorganisme dapat melewatinya','Plasenta menahan semua zat berbahaya','Hanya gas yang dapat melewati plasenta','Plasenta menyaring semua virus'],why:'Plasenta bukan sawar mutlak; dasar edukasi ibu tentang obat, alkohol, rokok, dan infeksi.',topic:'Keterbatasan sawar plasenta',ref:R.R2+'; '+R.R4},
 {id:'e4',type:'mcq',q:'Glukosa melewati plasenta terutama melalui…',opts:['Difusi terfasilitasi oleh protein pengangkut (GLUT1)','Transitosis IgG','Difusi sederhana tanpa protein','Tidak dapat melewati plasenta'],why:'Glukosa memakai pengangkut GLUT1 mengikuti gradien konsentrasi.',topic:'Mekanisme pertukaran',ref:R.R22}];
T['g05-cord']=[
 {id:'c0',type:'info',title:'Penampang tali pusat',text:'Identifikasi ketiga pembuluh dan jeli Wharton.'},
 {id:'c1',type:'pick',q:'Ketuk pembuluh yang membawa darah paling kaya oksigen ke janin.',answer:'c:vena_umb',answerText:'Vena umbilikalis',hint:'Pembuluh tunggal dengan lumen terbesar.',why:'Satu vena umbilikalis membawa darah kaya oksigen ke janin; dua arteri membawa darah dari janin.',topic:'Pembuluh tali pusat',ref:R.R2},
 {id:'c2',type:'pick',q:'Ketuk salah satu arteri umbilikalis.',answer:'c:arteri_umb',answerText:'Arteri umbilikalis',hint:'Dua pembuluh berdinding tebal dengan lumen kecil.',why:'Dua arteri membawa darah lebih rendah oksigen dari janin ke plasenta.',topic:'Pembuluh tali pusat',ref:R.R2},
 {id:'c3',type:'pick',q:'Ketuk jaringan pelindung pembuluh tali pusat.',answer:'c:wharton',answerText:'Jeli Wharton',hint:'Jaringan bening di antara pembuluh.',why:'Jeli Wharton melindungi pembuluh dari tekanan dan tekukan.',topic:'Jeli Wharton',ref:R.R2}];
T['g05-check']=[
 {id:'k1',type:'seq',q:'Urutkan jalur oksigen dari ibu ke janin.',items:['Arteri spiralis ibu','Ruang intervili','Sinsitiotrofoblas (sawar plasenta)','Kapiler vili janin','Vena umbilikalis','Janin'],why:'O₂ dibawa darah ibu ke ruang intervili, berdifusi melewati membran plasenta ke kapiler janin, lalu ke janin lewat vena umbilikalis.',topic:'Jalur pertukaran',ref:R.R2},
 {id:'k2',type:'mcq',q:'Tali pusat normal berisi…',opts:['Dua arteri dan satu vena dalam jeli Wharton','Satu arteri dan dua vena','Dua arteri dan dua vena','Satu arteri dan satu vena'],why:'Dua arteri, satu vena; satu arteri umbilikalis tunggal memerlukan perhatian lebih lanjut.',topic:'Pembuluh tali pusat',ref:R.R2},
 {id:'k3',type:'pick',q:'Pada spesimen, ketuk permukaan maternal plasenta.',answer:['k:permukaan_maternal','k:kotiledon'],answerText:'Permukaan maternal',hint:'Sisi merah tua berlobus.',why:'Permukaan maternal berlobus (kotiledon); permukaan fetal licin dilapisi amnion.',topic:'Permukaan plasenta',ref:R.R2},
 {id:'k4',type:'mcq',q:'Hormon yang dihasilkan plasenta antara lain…',opts:['hCG, progesteron, estrogen, dan hPL','Oksitosin dan prolaktin saja','Insulin janin','FSH dan LH'],why:'Plasenta adalah organ endokrin: hCG, progesteron, estrogen, human placental lactogen.',topic:'Fungsi endokrin plasenta',ref:R.R2+'; '+R.R22}];

HJ.gnJourney('G05',{brief:BRIEF,tasks:T,steps:HJ.G05_STEPS,dur:'20 menit',first:'g05-placenta',firstText:['Scene 02 · Plasenta','spesimen aterm · 1 m ≈ 30 cm']});
Object.assign(HJ.journeyOf('G05'),{route:'Plasenta → vili → membran plasenta → tali pusat',
  desc:'Permukaan maternal & fetal plasenta, vili korionik, ruang intervili, simulator pertukaran zat, dan penampang tali pusat (dua arteri, satu vena, jeli Wharton).',
  goals:['Membedakan permukaan fetal dan maternal plasenta','Menjelaskan sirkulasi ibu dan janin yang terpisah di plasenta','Membedakan mekanisme pertukaran (difusi, difusi terfasilitasi, transpor aktif, transitosis)','Mengidentifikasi dua arteri, satu vena, dan jeli Wharton','Mengaitkan plasenta dengan pemeriksaan kebidanan dan edukasi ibu'],
  scenes:[{id:'g05-brief',n:'01',name:'Mission Briefing'},{id:'g05-placenta',n:'02',name:'Plasenta'},{id:'g05-villi',n:'03',name:'Vili & ruang intervili'},{id:'g05-exchange',n:'04',name:'Simulator pertukaran'},{id:'g05-cord',n:'05',name:'Penampang tali pusat'},{id:'g05-check',n:'06',name:'Knowledge checkpoint & laporan'}]});
})();
