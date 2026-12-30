/* AVATAR · Modul K3-1 Penggunaan APAR: isi pembelajaran (skenario, soal, panduan).
   Pada setiap daftar pilihan, jawaban tepat selalu di urutan pertama; urutan diacak saat ditampilkan.
   Acuan: Permenakertrans PER.04/MEN/1980 (golongan kebakaran, pemasangan, pemeriksaan APAR),
   Permenkes 66/2016 (K3 rumah sakit, kode merah, simulasi kebakaran), OSHA Portable Fire Extinguishers (PASS, kapan evakuasi). */
window.APAR={};
/* jarak: rentang jarak semprot yang dilatih (meter) · detik: lama semprotan dalam simulasi · cocok: daya padam per golongan */
APAR.JENIS={
 serbuk:{nama:'Serbuk kering ABC',pendek:'SERBUK ABC',gol:['A','B','C'],jarak:[2,4],detik:15,cocok:{A:1,B:1,C:.9},laju:8,
  ciri:'Punya jarum tekanan. Untuk golongan A, B, dan C. Serbuknya mengotori ruangan dan bisa merusak alat elektronik.'},
 co2:{nama:'Karbon dioksida (CO₂)',pendek:'CO₂',gol:['B','C'],jarak:[1.2,2.4],detik:12,cocok:{A:.4,B:.9,C:1},laju:5,
  ciri:'Corong hitam lebar, tanpa jarum tekanan. Untuk golongan B dan C. Tidak meninggalkan sisa, tetapi jangkauannya pendek.'},
 air:{nama:'Air bertekanan',pendek:'AIR',gol:['A'],jarak:[2,4],detik:40,cocok:{A:1,B:0,C:0},laju:9,
  ciri:'Punya jarum tekanan. Hanya untuk golongan A. Dilarang untuk cairan terbakar dan listrik.'}};

const KEPUTUSAN={id:'putus',q:'Alarm sudah berbunyi. Kapan Anda boleh mencoba memadamkan sendiri?',
 o:['Api masih kecil, jalan keluar ada di belakang saya, dan ada APAR yang sesuai','Selalu, berapa pun besar apinya','Bila sudah direkam dan dikirim ke grup','Bila asap sudah memenuhi ruangan'],
 why:'APAR hanya untuk api tahap awal. Bila ragu, api membesar, atau jalan keluar terancam, tinggalkan ruangan.',done:'Api masih kecil dan pintu keluar ada di belakang Anda. Ambil APAR yang sesuai.'};
const ALARM={id:'alarm',q:'Orang sudah aman. Langkah berikutnya?',
 o:['Bunyikan alarm dan laporkan kode merah beserta lokasinya','Buka semua jendela lebar-lebar','Cari penyebab kebakaran lebih dulu','Tunggu sampai api membesar baru melapor'],
 why:'A pada RACE adalah Alarm. Bunyikan alarm sebelum memadamkan, supaya bantuan datang walaupun Anda gagal. Kode merah berarti bahaya kebakaran.',done:'Tekan titik panggil alarm merah di dinding.',aksi:'alarm'};
const SELESAI={id:'lapor',q:'Api sudah padam. Apa yang dilakukan dengan ruangan dan APAR bekas pakai?',
 o:['Laporkan, awasi lokasi sampai petugas datang, dan kirim APAR untuk diisi ulang','Gantung lagi APAR di tempatnya karena isinya masih ada','Langsung nyalakan kembali semua peralatan','Tinggalkan ruangan tanpa melapor'],
 why:'APAR yang sudah dipakai, walaupun sebentar, harus diisi ulang karena tekanannya bisa hilang. Lokasi tetap diawasi karena api bisa menyala lagi.',done:'Petugas K3 datang, memeriksa lokasi, dan mengganti APAR.'};
const TUTUP=(q,why)=>({id:'tutup',q,o:['Tutup pintu gudang linen dan jauhkan tabung oksigen dari api','Buka pintu gudang supaya asap keluar','Siram lantai di sekitar api dengan air','Pindahkan benda yang terbakar ke ruangan lain'],why,done:'Tutup pintu gudang linen di dinding kiri.',aksi:'pintu'});

APAR.SKENARIO={
 s1:{no:1,gol:'A',judul:'Tempat sampah kertas',tempat:[-.35,0,-2.7],lebar:.5,sel:3,k:.75,orang:'Female_Adult_06',orangDi:[.75,-2.5],bara:true,terbaik:['serbuk','air'],
  cerita:'Pukul 13.20. Kertas di tempat sampah ruang jaga perawat terbakar. Ibu Sari, seorang pengunjung, berdiri di sebelahnya.',
  langkah:[{id:'tolong',q:'Kertas di tempat sampah terbakar dan Ibu Sari berdiri di dekatnya. Apa yang pertama Anda lakukan?',
    o:['Jauhkan Ibu Sari dari api menuju pintu keluar','Ambil foto sebagai bukti','Minta Ibu Sari meniup apinya','Langsung menyemprot tanpa memberi tahu siapa pun'],
    why:'R pada RACE adalah Rescue: selamatkan dulu orang yang terancam, selama Anda sendiri tetap aman.',done:'"Bu, mari ke pintu keluar." Ibu Sari sudah aman.',aksi:'orang'},ALARM,
   TUTUP('Bagaimana cara membatasi api supaya tidak meluas?','C pada RACE adalah Confine: batasi api. Pintu yang tertutup menahan api dan asap. Oksigen membuat api jauh lebih hebat.'),KEPUTUSAN],
  pilih:'Kertas adalah bahan padat, golongan A. Pilih APAR yang sesuai.',
  alasan:{serbuk:'Tepat. Serbuk ABC memadamkan bahan padat, golongan A.',air:'Tepat. Air mendinginkan bahan padat sehingga bara tidak mudah menyala lagi.',
   co2:'Kurang tepat. CO₂ tidak mendinginkan bara kertas, jadi api golongan A mudah menyala lagi. Pilih serbuk ABC atau air.'}},
 s2:{no:2,gol:'C',judul:'Komputer korsleting',tempat:[1.75,.8,-3.25],lebar:.6,sel:3,k:.6,orang:'Male_Adult_06',orangDi:[.7,-2.9],terbaik:['co2'],boleh:['serbuk'],
  cerita:'Pukul 21.05. Komputer di meja administrasi korsleting. Percikan dan api muncul di belakang monitor. Pak Andi masih mencoba menyelamatkan berkas.',
  langkah:[{id:'tolong',q:'Komputer terbakar dan Pak Andi masih meraih berkas di meja. Apa yang pertama Anda lakukan?',
    o:['Minta Pak Andi menjauh dan mengantarnya ke pintu keluar','Bantu Pak Andi mengambil berkas','Cabut kabel yang terbakar dengan tangan','Siram komputer dengan air minum'],
    why:'Nyawa lebih penting daripada berkas. Jangan menyentuh kabel atau alat yang terbakar karena mungkin masih bertegangan.',done:'"Pak, tinggalkan berkasnya." Pak Andi sudah aman.',aksi:'orang'},ALARM,
   {id:'listrik',q:'Ini kebakaran listrik. Apa yang dilakukan sebelum menyemprot, bila bisa dilakukan dengan aman?',
    o:['Putuskan aliran listrik dari panel (MCB)','Pegang komputer untuk memastikan masih bertegangan','Biarkan listrik menyala supaya ruangan terang','Semprot stopkontak dengan air'],
    why:'Memutus listrik menghilangkan sumber panas dan bahaya sengatan. Bila panel sulit dicapai, anggap alat masih bertegangan.',done:'Turunkan MCB di panel dinding kanan.',aksi:'mcb'},KEPUTUSAN],
  pilih:'Peralatan listrik bertegangan, golongan C. Pilih APAR yang sesuai.',
  alasan:{co2:'Tepat. CO₂ tidak menghantarkan listrik dan tidak meninggalkan sisa pada alat elektronik.',
   serbuk:'Boleh. Serbuk ABC aman untuk golongan C, tetapi sisanya bisa merusak alat elektronik. CO₂ lebih baik.',
   air:'BERBAHAYA. Air menghantarkan listrik. Alat atau UPS bisa masih bertegangan, dan Anda bisa tersengat.'}},
 s3:{no:3,gol:'B',judul:'Tumpahan alkohol',tempat:[.15,.01,-2.6],lebar:1.15,sel:5,k:.7,orang:'Male_Adult_16',orangDi:[1.45,-2.3],terbaik:['serbuk'],boleh:['co2'],
  cerita:'Pukul 09.40. Sebotol alkohol 70% tumpah dari troli tindakan dan tersambar percikan api. Pak Bayu berdiri di dekat genangan.',
  langkah:[{id:'tolong',q:'Genangan alkohol terbakar di dekat Pak Bayu. Apa yang pertama Anda lakukan?',
    o:['Minta Pak Bayu menjauh ke pintu keluar tanpa menginjak cairan','Minta Pak Bayu mengepel genangannya','Injak-injak api sampai padam','Pindahkan troli melewati genangan'],
    why:'Jauhkan orang dari bahaya. Cairan yang terinjak bisa menyebar dan membakar alas kaki.',done:'Pak Bayu sudah aman di dekat pintu keluar.',aksi:'orang'},ALARM,
   TUTUP('Bagaimana mencegah api merambat ke ruangan lain?','Batasi api: tutup pintu, jauhkan oksigen dan bahan mudah terbakar. Jangan menyiram air, karena cairan yang terbakar akan ikut menyebar.'),KEPUTUSAN],
  pilih:'Alkohol adalah cairan mudah terbakar, golongan B. Pilih APAR yang sesuai.',
  alasan:{serbuk:'Tepat. Serbuk memutus reaksi api pada cairan. Semprot dari jarak cukup supaya cairan tidak terpercik.',
   co2:'Boleh. CO₂ sesuai untuk golongan B, tetapi jangkauannya pendek dan api lebih mudah kembali.',
   air:'BERBAHAYA. Air menyebarkan cairan yang terbakar sehingga api meluas.'}},
 s4:{no:4,gol:'A',judul:'Api sudah besar',tempat:[-4.75,.1,-2.4],lebar:.9,sel:5,k:2,besar:true,
  cerita:'Pukul 02.15. Gudang linen sudah terbakar hebat. Api menyentuh plafon dan asap mulai keluar ke ruang jaga. Tidak ada orang di gudang.',
  langkah:[{id:'nilai',q:'Api setinggi plafon dan asap mulai memenuhi ruangan. APAR ada di dekat Anda. Apa keputusan Anda?',
    o:['Tidak melawan api: batasi, bunyikan alarm, lalu evakuasi','Mengambil dua APAR sekaligus lalu masuk ke gudang','Mencoba dulu dengan satu APAR','Membuka pintu lebih lebar supaya asap keluar'],
    why:'Satu APAR hanya cukup untuk api tahap awal. Api setinggi plafon tidak bisa dipadamkan dengan APAR, dan asapnya mematikan.',done:'Anda memutuskan untuk evakuasi.'},
   {id:'tutup',q:'Pintu gudang masih bisa dicapai dengan aman. Apa yang dilakukan?',
    o:['Tutup pintunya tanpa dikunci','Kunci pintunya dan bawa kuncinya','Ganjal pintunya supaya tetap terbuka','Masuk untuk menyelamatkan linen'],
    why:'Pintu tertutup menahan asap dan api. Jangan dikunci supaya petugas pemadam bisa masuk.',done:'Tutup pintu gudang.',aksi:'pintu'},
   {...ALARM,q:'Pintu gudang sudah tertutup. Langkah berikutnya?',why:'Alarm memulai evakuasi dan memanggil bantuan. Sebutkan kode merah, lokasi, dan apa yang terbakar. Dinas pemadam kebakaran dihubungi lewat 113.'},
   {id:'asap',q:'Asap menggantung di bagian atas ruangan. Bagaimana cara Anda bergerak?',
    o:['Merunduk rendah menuju pintu keluar terdekat','Berlari tegak menembus asap','Berlindung di toilet dan menunggu','Kembali mengambil tas di loker'],
    why:'Udara yang lebih bersih dan sejuk ada di dekat lantai. Jangan kembali untuk mengambil barang.',done:'Merunduk dan berjalan ke pintu keluar.',aksi:'keluar'},
   {id:'turun',q:'Anda sudah di koridor. Jalan mana yang dipakai untuk turun?',
    o:['Tangga darurat','Lift, karena lebih cepat','Eskalator atau lift barang','Menunggu di depan lift'],
    why:'Lift bisa berhenti atau membuka di lantai yang terbakar. Gunakan tangga darurat.',done:'Anda turun lewat tangga darurat ke titik kumpul.'},
   {id:'kumpul',q:'Anda tiba di titik kumpul. Apa yang dilakukan?',
    o:['Laporkan diri, bantu mendata orang, dan jangan masuk lagi sebelum dinyatakan aman','Langsung pulang','Masuk kembali untuk memeriksa api','Berkumpul di depan pintu masuk gedung'],
    why:'Pendataan di titik kumpul memberi tahu petugas apakah masih ada orang di dalam.',done:'Semua orang terdata dan pemadam kebakaran mengambil alih.'}]}};
APAR.SELESAI=SELESAI;

/* Pemeriksaan kelayakan APAR: ok = layak */
APAR.UNIT=[
 {t:'serbuk',ok:true,jarum:0,bulan:2,why:'Jarum di zona hijau, pin dan segel utuh, selang baik, dan kartu pemeriksaan masih berlaku.'},
 {t:'co2',ok:true,bulan:3,why:'APAR CO₂ memang tidak punya jarum tekanan. Isinya diperiksa dengan ditimbang. Pin, segel, corong, dan kartunya baik.'},
 {t:'serbuk',ok:false,jarum:-1,bulan:1,why:'Jarum di zona merah kiri. Tekanan kurang, jadi isinya bisa tidak keluar.'},
 {t:'air',ok:false,jarum:0,bulan:2,tanpaPin:true,why:'Pin pengaman dan segelnya hilang. APAR bisa pernah dipakai atau menyemprot tanpa sengaja.'},
 {t:'serbuk',ok:false,jarum:0,bulan:3,selang:true,why:'Selangnya retak. Isi bisa bocor sebelum sampai ke mulut pancar.'},
 {t:'co2',ok:false,bulan:14,why:'Pemeriksaan terakhir sudah 14 bulan lalu. APAR wajib diperiksa dua kali setahun.'},
 {t:'serbuk',ok:false,jarum:1,bulan:4,why:'Jarum di zona merah kanan. Tekanan berlebih, jadi harus diperiksa petugas.'},
 {t:'air',ok:true,jarum:0,bulan:5,why:'Jarum hijau, pin dan segel utuh, dan pemeriksaan terakhir masih dalam 6 bulan.'}];

APAR.SOAL=[
 ['Kebakaran kertas, kain, dan kayu termasuk golongan…',['A','B','C','D'],'Golongan A adalah bahan padat kecuali logam.'],
 ['Menurut PER.04/MEN/1980, kebakaran instalasi listrik bertegangan termasuk golongan…',['C','A','B','D'],'Golongan C adalah instalasi listrik bertegangan.'],
 ['Kebakaran alkohol atau bensin termasuk golongan…',['B','A','C','D'],'Golongan B adalah bahan cair atau gas yang mudah terbakar.'],
 ['Urutan PASS yang benar adalah…',['Tarik pin, arahkan ke pangkal api, tekan tuas, sapukan','Tekan tuas, tarik pin, arahkan, sapukan','Arahkan ke lidah api, tekan tuas, tarik pin, sapukan','Sapukan, tekan tuas, arahkan, tarik pin'],'Pull, Aim, Squeeze, Sweep.'],
 ['Mulut pancar APAR diarahkan ke…',['Pangkal api','Puncak lidah api','Asap di atas api','Dinding di belakang api'],'Yang harus dipadamkan adalah bahan yang terbakar di pangkal api, bukan lidah apinya.'],
 ['APAR berisi air tidak boleh dipakai pada…',['Peralatan listrik dan cairan yang terbakar','Tumpukan kertas','Kain','Kayu'],'Air menghantarkan listrik dan menyebarkan cairan yang terbakar.'],
 ['APAR yang paling sesuai untuk komputer yang terbakar adalah…',['CO₂','Air','Busa','Karung basah'],'CO₂ tidak menghantarkan listrik dan tidak meninggalkan sisa.'],
 ['Saat memakai APAR CO₂, tangan tidak boleh memegang corongnya karena…',['Corong menjadi sangat dingin dan dapat melukai kulit','Corong menjadi sangat panas','Corong bermuatan listrik','Corong mudah lepas'],'CO₂ yang mengembang sangat dingin. CO₂ juga berbahaya di ruang sempit karena mendesak oksigen.'],
 ['Bagian paling atas APAR dipasang setinggi…',['Tidak lebih dari 1,2 m dari lantai','2 m dari lantai','1,8 m dari lantai','Tepat di bawah plafon'],'PER.04/MEN/1980 Pasal 8. Jenis CO₂ dan serbuk boleh lebih rendah asalkan dasarnya minimal 15 cm dari lantai.'],
 ['Jarak antar-APAR atau antarkelompok APAR tidak boleh melebihi…',['15 meter','30 meter','50 meter','100 meter'],'PER.04/MEN/1980 Pasal 4, kecuali ditetapkan lain oleh pengawas atau ahli K3.'],
 ['Menurut PER.04/MEN/1980, APAR diperiksa…',['Dua kali dalam setahun','Sekali dalam dua tahun','Hanya setelah dipakai','Setiap lima tahun'],'Pemeriksaan dilakukan dalam jangka 6 bulan dan 12 bulan. Uji tekan dilakukan paling lama setiap 5 tahun.'],
 ['Urutan RACE adalah…',['Selamatkan orang, bunyikan alarm, batasi api, padamkan atau evakuasi','Padamkan, bunyikan alarm, selamatkan orang, batasi api','Bunyikan alarm, foto, padamkan, lapor','Batasi api, padamkan, evakuasi, alarm'],'Rescue, Alarm, Confine, Extinguish atau Evacuate.'],
 ['Di rumah sakit, kode merah berarti…',['Bahaya kebakaran','Henti jantung','Penculikan bayi','Ancaman bom'],'Contoh kode darurat dalam Permenkes 66 Tahun 2016.'],
 ['Isi APAR habis tetapi api belum padam. Anda harus…',['Segera meninggalkan ruangan dan menutup pintu','Mencari APAR lain sambil tetap di dekat api','Memukul api dengan tabung kosong','Menunggu api padam sendiri'],'APAR habis atau api membesar berarti waktunya evakuasi.'],
 ['Setelah api padam, Anda sebaiknya…',['Mundur sambil tetap menghadap lokasi api','Langsung berbalik dan pergi','Mengaduk sisa bakaran','Mematikan alarm lalu pulang'],'Api bisa menyala lagi. Jangan membelakanginya.'],
 ['Simulasi kebakaran di rumah sakit dilakukan paling sedikit…',['Satu kali setahun','Satu kali dalam tiga tahun','Satu kali dalam lima tahun','Hanya saat akreditasi'],'Permenkes 66 Tahun 2016 Pasal 16.']];

APAR.PANDUAN=[
 {title:'Sebelum memadamkan: RACE',body:['• Rescue: selamatkan orang yang terancam.','• Alarm: bunyikan alarm, laporkan kode merah dan lokasinya.','• Confine: batasi api, tutup pintu, jauhkan oksigen.','• Extinguish atau Evacuate: padamkan bila api kecil, selain itu tinggalkan ruangan.','§Jangan melawan api bila','✗ Api membesar atau asap memenuhi ruangan.','✗ Jalan keluar bisa tertutup api.','✗ APAR tidak sesuai atau isinya habis.','✗ Anda ragu.']},
 {title:'Memakai APAR: PASS',body:['• Pull: tarik pin pengaman sampai segelnya putus.','• Aim: arahkan mulut pancar ke pangkal api.','• Squeeze: tekan tuas.','• Sweep: sapukan ke kiri dan kanan sampai padam.','§Jarak dalam latihan ini','• Serbuk dan air: 2 sampai 4 meter.','• CO₂: 1,2 sampai 2,4 meter karena jangkauannya pendek.','·Jarak dan lama semprotan berbeda antarproduk. Ikuti label pada tabung.','>Jangan memegang corong CO₂. Suhunya sangat dingin.']},
 {title:'Golongan kebakaran dan APAR',body:['• A, bahan padat kecuali logam: air, serbuk ABC.','• B, cairan atau gas mudah terbakar: serbuk, CO₂, busa.','• C, instalasi listrik bertegangan: CO₂, serbuk.','• D, logam: serbuk khusus logam.','>Air dilarang untuk golongan B dan C.','§Pemasangan dan pemeriksaan','• Puncak APAR paling tinggi 1,2 m dari lantai, tandanya 125 cm.','• Jarak antar-APAR paling jauh 15 m.','• Diperiksa dua kali setahun.']},
 {title:'Kontrol dan sumber',body:['§Kontrol','·Quest: ambil APAR dengan sinar dan pelatuk. Tangan pertama membawa tabung, tangan lain mencabut pin lalu memegang selang. Tekan pelatuk tangan pembawa tabung untuk menyemprot. Stik kiri berjalan, stik kanan berbelok.','·Laptop: P mencabut pin, mouse mengarahkan, tahan klik kiri atau Spasi untuk menyemprot, W A S D berjalan.','·HP: tahan SEMPROT lalu geser jari untuk menyapu.','§Sumber','·Permenakertrans PER.04/MEN/1980','·Permenkes 66 Tahun 2016 tentang K3 rumah sakit','·OSHA, Portable Fire Extinguishers','·Karakter: Microsoft Rocketbox (MIT)']}];
