/* AVATAR GENESIS — katalog 8 perjalanan, daftar rujukan, dan smart hotspot bersama (anatomi reproduksi wanita, tahap awal).
   SEMUA teks akademik wajib ditinjau dosen Kebidanan sebelum dipakai resmi (lihat genesis/docs/AKADEMIK.md).
   G01–G08 kini "available": katalog ini memuat data dasar; berkas konten tiap journey (genesis/journey-0N-nama/gNN-content.js) menimpa status, briefing, misi, dan tahapan lewat HJ.gnJourney. */
(function(){
/* ---------- rujukan (kode [Rx] dipakai di seluruh konten GENESIS) ---------- */
const R=HJ.GN_REFS={
 R1:'OpenStax Anatomy & Physiology 2e (Betts dkk., 2022), Bab 27 Sistem reproduksi (27.2) & Bab 28 Perkembangan dan pewarisan (28.1–28.2)',
 R2:'Moore KL, Persaud TVN, Torchia MG. The Developing Human: Clinically Oriented Embryology, ed. 11, Elsevier, 2020 — Bab 2 (minggu pertama perkembangan)',
 R3:'Sadler TW. Langman’s Medical Embryology, ed. 15, Wolters Kluwer, 2023 — Bab 2–3 (gametogenesis; ovulasi hingga implantasi)',
 R4:'Cunningham FG dkk. Williams Obstetrics, ed. 26, McGraw Hill, 2022 — bab anatomi maternal & fisiologi ovarium-endometrium',
 R5:'Hall JE, Hall ME. Guyton and Hall Textbook of Medical Physiology, ed. 14, Elsevier, 2021 — bab fisiologi wanita & kehamilan',
 R6:'WHO laboratory manual for the examination and processing of human semen, ed. 6, WHO, 2021 (morfologi spermatozoa)',
 R7:'Inoue N dkk. Izumo is required for sperm to fuse with eggs. Nature 2005;434:234–238. doi:10.1038/nature03362',
 R8:'Bianchi E dkk. Juno is the egg Izumo receptor and is essential for mammalian fertilization. Nature 2014;508:483–487. doi:10.1038/nature13203',
 R9:'Burkart AD dkk. Ovastacin, a cortical granule protease, cleaves ZP2 in the zona pellucida to prevent polyspermy. J Cell Biol 2012;197:37–44. doi:10.1083/jcb.201112094',
 R10:'Avella MA, Baibakov B, Dean J. A single domain of the ZP2 zona pellucida protein mediates gamete recognition in mice and humans. J Cell Biol 2014;205:801–809. doi:10.1083/jcb.201404025',
 R11:'Jin M dkk. Most fertilizing mouse spermatozoa begin their acrosome reaction before contact with the zona pellucida. PNAS 2011;108:4892–4896. doi:10.1073/pnas.1018202108',
 R12:'Saunders CM dkk. PLCζ: a sperm-specific trigger of Ca²⁺ oscillations in eggs and embryo development. Development 2002;129:3533–3544',
 R13:'Sathananthan AH dkk. Centrioles in the beginning of human development. PNAS 1991;88:4806–4810. doi:10.1073/pnas.88.11.4806',
 R17:'Aplin JD, Ruane PT. Embryo–epithelium interactions during implantation at a glance. J Cell Sci 2017;130:15–22. doi:10.1242/jcs.175943',
 R18:'O’Rahilly R, Müller F. Developmental Stages in Human Embryos. Washington: Carnegie Institution of Washington, Publ. 637; 1987',
 R19:'Papageorghiou AT, et al. International standards for fetal growth based on serial ultrasound measurements: INTERGROWTH-21st. Lancet 2014;384:869–879',
 R20:'Kiserud T, et al. The World Health Organization fetal growth charts. PLoS Med 2017;14:e1002220',
 R21:'ACOG Committee Opinion No. 700: Methods for estimating the due date. Obstet Gynecol 2017;129:e150–e154',
 R22:'Burton GJ, Fowden AL. The placenta: a multifaceted, transient organ. Philos Trans R Soc B 2015;370:20140066',
 R23:'Palmeira P, et al. IgG placental transfer in healthy and pathological pregnancies. Clin Dev Immunol 2012;2012:985646',
 R24:'Kiserud T. Physiology of the fetal circulation. Semin Fetal Neonatal Med 2005;10:493–503',
 R25:'Hillman NH, Kallapur SG, Jobe AH. Physiology of transition from intrauterine to extrauterine life. Clin Perinatol 2012;39:769–783',
 R26:'World Health Organization. Thermal protection of the newborn: a practical guide. WHO/RHT/MSM/97.2. Geneva: WHO; 1997',
 R27:'Cunningham FG, et al. Williams Obstetrics, 26th ed. — bab Normal Labor (mekanisme persalinan) & Maternal Anatomy (panggul)',
 R28:'Hooper SB, te Pas AB, Kitchen MJ. Respiratory transition in the newborn: a three-phase process. Arch Dis Child Fetal Neonatal Ed 2016;101:F266–F271',
 R14:'Suarez SS, Pacey AA. Sperm transport in the female reproductive tract. Hum Reprod Update 2006;12:23–37. doi:10.1093/humupd/dmi047',
 R15:'Alpha Scientists in Reproductive Medicine & ESHRE SIG Embryology. The Istanbul consensus workshop on embryo assessment. Hum Reprod 2011;26:1270–1283. doi:10.1093/humrep/der037',
 R16:'Wilcox AJ, Weinberg CR, Baird DD. Timing of sexual intercourse in relation to ovulation. N Engl J Med 1995;333:1517–1521'};

/* ---------- 8 perjalanan ---------- */
const J=o=>HJ.registerJourney(o);
J({id:'G01',n:'01',name:'The Beginning',materi:'Fertilisasi',status:'available',dur:'15–20 menit',color:'#c98bd8',entry:'g01-brief',
  route:'Ovarium → fimbria → ampula tuba → korona radiata → zona pellucida → oolema → zigot',
  desc:'Ikuti oosit sekunder dari ovulasi hingga fertilisasi di ampula tuba uterina, lalu saksikan terbentuknya zigot.',
  goals:['Menunjukkan struktur sistem reproduksi wanita dan lokasi fertilisasi yang lazim','Menjelaskan ovulasi dan penangkapan oosit oleh fimbria','Mengidentifikasi struktur oosit sekunder dan spermatozoa','Menjelaskan tahapan fertilisasi: kapasitasi, korona, reaksi akrosom, zona pellucida, fusi','Menjelaskan mekanisme pencegahan polispermia dan pembentukan zigot'],
  scenes:[{id:'g01-brief',n:'01',name:'Mission Briefing (GENESIS Center)'},{id:'g01-ovul',n:'02',name:'Ovulasi'},{id:'g01-micro',n:'03',name:'Dunia mikroskopis: ampula tuba'},
    {id:'g01-meet',n:'04',name:'Interaksi spermatozoa–oosit'},{id:'g01-zygote',n:'05',name:'Pembentukan zigot'},{id:'g01-check',n:'06',name:'Knowledge checkpoint & laporan'}]});
const soon=(id,n,name,materi,dur,color,desc,goals,note)=>J({id,n,name,materi,status:'soon',dur,color,desc,goals,note});
soon('G02','02','The Implantation','Pembelahan sel & implantasi','±15 menit (rencana)','#e3a37a','Pembelahan, morula, blastokista, lepas dari zona pellucida, dan implantasi ke endometrium.',['Tahap pembelahan & kompaksi','Inner cell mass vs trofoblas','Aposisi, adhesi, invasi trofoblas'],'Dibangun setelah G01 stabil dan disetujui (Fase 3).');
soon('G03','03','The Embryonic World','Embriologi & organogenesis','±20 menit (rencana)','#8fd0a0','Diskus embrionik, gastrulasi, tiga lapisan germinal, neurulasi, jantung awal, dan organogenesis dengan sistem Carnegie stages.',['Gastrulasi & lapisan germinal','Neurulasi','Awal organogenesis'],'Butuh model embrio bertahap yang terverifikasi (Carnegie stages).');
soon('G04','04','The Growing Life','Pertumbuhan janin · Pregnancy Time Machine','±20 menit (rencana)','#f0c96a','Pregnancy Time Machine: bandingkan usia gestasional dan usia perkembangan, lapisan anatomi uterus hamil, dan mode perbandingan.',['Usia gestasional vs usia perkembangan','Perkembangan struktur utama per periode','Variasi ukuran janin'],'Butuh model janin per usia yang tervalidasi (bukan satu model yang diperbesar).');
soon('G05','05','The Lifeline','Plasenta & tali pusat','±15 menit (rencana)','#d77a8f','Permukaan maternal & fetal plasenta, vili korionik, ruang intervili, dua arteri dan satu vena umbilikalis, Wharton’s jelly, dan simulator pertukaran.',['Dua sirkulasi terpisah','Mekanisme pertukaran yang berbeda-beda','Struktur tali pusat'],'Butuh model plasenta & tali pusat.');
soon('G06','06','The Fetal Circulation','Sirkulasi darah janin','±15 menit (rencana)','#e06a6a','Vena umbilikalis, duktus venosus, foramen ovale, duktus arteriosus, dan percabangan aliran yang fisiologis.',['Struktur shunt fetal','Arah & percabangan aliran','Perbandingan dengan sirkulasi setelah lahir'],'Memakai ulang teknik aliran Human Journey; butuh model jantung janin.');
soon('G07','07','The Birth Journey','Mekanisme persalinan','±20 menit (rencana)','#7fa8e0','Panggul maternal, letak–presentasi–posisi–sikap janin, dan gerakan kardinal persalinan dari berbagai sudut pandang.',['Terminologi letak, presentasi, posisi, sikap','Gerakan kardinal persalinan','Perubahan serviks (edukatif)'],'Butuh model panggul wanita & kepala janin; bukan panduan tindakan klinis.');
soon('G08','08','The First Breath','Adaptasi fisiologis neonatus','±15 menit (rencana)','#7fd6cf','Ekspansi paru, perubahan cairan paru dan aliran pulmonal, serta penutupan fungsional vs anatomis shunt fetal.',['Sebelum vs sesudah lahir','Penutupan fungsional vs anatomis','Termoregulasi dasar'],'Dibangun setelah G06.');

/* ---------- smart hotspot bersama: {nm, lat, fn, dev, rel, keb, ref} ---------- */
HJ.GN_INFO={
 ovarium:{nm:'Ovarium',lat:'Ovarium',fn:'Gonad wanita (±3 × 1,5 × 1 cm). Korteks berisi folikel pada berbagai tahap; medula berisi pembuluh darah dan saraf. Menghasilkan oosit dan hormon (estrogen, progesteron, inhibin).',dev:'Setiap siklus, satu folikel dominan biasanya menjadi folikel matang (de Graaf) dan berovulasi; sisa folikel menjadi korpus luteum.',rel:'Dihubungkan ke uterus oleh ligamentum ovarii proprium; tidak menyatu langsung dengan tuba (oosit ditangkap fimbria).',keb:'Dasar memahami siklus menstruasi, masa subur, dan kehamilan ektopik ovarium (jarang).',ref:R.R1+'; '+R.R2},
 fimbria:{nm:'Fimbria',lat:'Fimbriae tubae uterinae',fn:'Tonjolan seperti jari di tepi infundibulum. Saat ovulasi, fimbria mendekat dan menyapu permukaan ovarium; silia epitelnya menggerakkan kompleks oosit–kumulus ke dalam tuba.',dev:'Aktif pada sekitar ovulasi.',rel:'Salah satu fimbria (fimbria ovarika) melekat ke arah ovarium.',keb:'Gangguan fimbria (mis. perlekatan pascainfeksi) dapat mengganggu penangkapan oosit dan kesuburan.',ref:R.R1+'; '+R.R2},
 tuba_infundibulum:{nm:'Infundibulum tuba',lat:'Infundibulum tubae uterinae',fn:'Ujung tuba berbentuk corong yang terbuka ke rongga peritoneum, dikelilingi fimbria.',dev:'Menerima oosit setelah ovulasi.',rel:'Berlanjut ke ampula.',keb:'Muara tuba ke rongga peritoneum menjelaskan mengapa infeksi panggul dapat menyebar ke peritoneum.',ref:R.R1},
 tuba_ampulla:{nm:'Ampula tuba uterina',lat:'Ampulla tubae uterinae',fn:'Bagian tuba terpanjang dan terlebar (±5–8 cm) dengan lipatan mukosa yang sangat banyak. Tempat fertilisasi yang paling lazim.',dev:'Oosit dan spermatozoa bertemu di sini; zigot kemudian bergerak ke uterus dalam beberapa hari.',rel:'Antara infundibulum (lateral) dan isthmus (medial).',keb:'Lokasi kehamilan ektopik tuba yang paling sering.',ref:R.R1+'; '+R.R2+'; '+R.R3},
 tuba_isthmus:{nm:'Isthmus tuba uterina',lat:'Isthmus tubae uterinae',fn:'Bagian tuba yang sempit dan berdinding otot lebih tebal, dekat uterus. Pada banyak mamalia, spermatozoa ditahan sementara di epitel isthmus (reservoir) sebelum dilepas ke ampula.',dev:'Dilalui zigot/konseptus menuju uterus.',rel:'Berlanjut ke bagian intramural di dinding uterus.',keb:'Tempat tindakan sterilisasi tuba (tubektomi) sering dilakukan.',ref:R.R1+'; '+R.R14},
 uterus:{nm:'Uterus (miometrium & perimetrium)',lat:'Uterus · myometrium · perimetrium',fn:'Organ berotot berbentuk buah pir (±7,5 × 5 × 2,5 cm pada nulipara). Dinding: perimetrium (serosa), miometrium (otot polos tebal), endometrium (mukosa). Bagian: fundus, korpus, isthmus, serviks.',dev:'Tempat implantasi dan pertumbuhan janin; miometrium berkontraksi saat persalinan.',rel:'Tuba bermuara di kornu (sudut atas) uterus.',keb:'Ukuran, posisi, dan kontraksi uterus adalah dasar pemeriksaan kebidanan.',ref:R.R1+'; '+R.R4},
 endometrium:{nm:'Endometrium',lat:'Endometrium',fn:'Lapisan mukosa uterus: lapisan fungsional (berubah dan luruh tiap siklus) dan lapisan basal (regenerasi).',dev:'Pada fase sekresi, endometrium siap menerima implantasi blastokista (dibahas di G02).',rel:'Melapisi rongga uterus yang berbentuk segitiga pada potongan frontal.',keb:'Dasar memahami menstruasi, implantasi, dan desidua.',ref:R.R1+'; '+R.R3+'; '+R.R4},
 serviks:{nm:'Serviks',lat:'Cervix uteri',fn:'Bagian bawah uterus (±2,5–3 cm) dengan kanal serviks antara ostium internum dan eksternum. Lendir serviks berubah sepanjang siklus; di sekitar ovulasi lebih encer dan mudah dilalui spermatozoa.',dev:'Menutup rapat selama kehamilan; membuka saat persalinan (G07).',rel:'Bagian bawahnya (porsio) menonjol ke puncak vagina.',keb:'Pemeriksaan serviks penting dalam kebidanan (dibahas di G07, tanpa prediksi waktu persalinan).',ref:R.R1+'; '+R.R4},
 vagina:{nm:'Vagina',lat:'Vagina',fn:'Saluran fibromuskular (±7–9 cm) dari serviks ke vestibulum; bagian dari jalan lahir.',dev:'Spermatozoa yang diendapkan di vagina harus melewati serviks, uterus, dan tuba.',rel:'Puncaknya (forniks) mengelilingi porsio serviks.',keb:'Bagian dari jalan lahir (G07).',ref:R.R1},
 lig_ovarii:{nm:'Ligamentum ovarii proprium',lat:'Ligamentum ovarii proprium',fn:'Pita jaringan ikat yang menghubungkan ovarium ke uterus, di bawah muara tuba.',dev:'—',rel:'Ligamentum latum dan ligamentum suspensorium ovarii tidak ditampilkan pada model skematis ini.',keb:'Orientasi anatomi panggul.',ref:R.R1}};
HJ.GN_STAGES=[
 {k:'oosit',nm:'Oosit sekunder',t:'Saat ovulasi',info:'Terhenti pada metafase meiosis II, dikelilingi zona pellucida dan korona radiata. Diameter ±120 µm.',ref:R.R2},
 {k:'zigot',nm:'Zigot (tahap pronukleus)',t:'±16–18 jam setelah inseminasi (IVF)',info:'Tampak dua pronukleus (maternal dan paternal) dan dua badan polar.',ref:R.R2+'; '+R.R15},
 {k:'2sel',nm:'Tahap 2 sel',t:'±hari ke-1–2',info:'Pembelahan pertama. Ukuran keseluruhan konseptus tidak bertambah; blastomer makin kecil.',ref:R.R2+'; '+R.R15},
 {k:'4sel',nm:'Tahap 4 sel',t:'±hari ke-2',info:'Pembelahan berlanjut di dalam zona pellucida.',ref:R.R2+'; '+R.R15},
 {k:'8sel',nm:'Tahap 8 sel',t:'±hari ke-3',info:'Menjelang kompaksi.',ref:R.R2+'; '+R.R15},
 {k:'morula',nm:'Morula',t:'±hari ke-3–4',info:'Bola padat ±12–32 blastomer setelah kompaksi; memasuki uterus.',ref:R.R2+'; '+R.R3},
 {k:'blastokista',nm:'Blastokista',t:'±hari ke-5',info:'Rongga (blastokel), inner cell mass, dan trofoblas; lepas dari zona pellucida sebelum implantasi (G02).',ref:R.R2+'; '+R.R3}];
})();
