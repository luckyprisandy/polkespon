/* The Blood Odyssey — konten akademik (teks hotspot, misi, checkpoint, rujukan).
   SEMUA materi wajib ditinjau dosen sebelum dipakai resmi. Kode rujukan [R1]… dijelaskan di HJ.REFS dan journey/docs/AKADEMIK.md */
(function(){
const R={
 R1:'OpenStax Anatomy & Physiology 2e (Betts dkk., 2022), Bab 18 Darah',
 R2:'OpenStax Anatomy & Physiology 2e, Bab 19 Jantung',
 R3:'OpenStax Anatomy & Physiology 2e, Bab 20 Pembuluh darah & sirkulasi',
 R4:'OpenStax Anatomy & Physiology 2e, Bab 22 Sistem pernapasan (22.4–22.5)',
 R5:'Hall JE, Hall ME. Guyton and Hall Textbook of Medical Physiology, ed. 14, 2021',
 R6:'West JB, Luks AM. West’s Respiratory Physiology: The Essentials, ed. 11, 2020',
 R7:'Evans E, Fung YC. Improved measurements of the erythrocyte geometry. Microvasc Res. 1972;4:335-347',
 R8:'BodyParts3D © DBCLS (Mitsuhashi N dkk., Nucleic Acids Res. 2009;37:D782-5), CC BY 4.0'};
HJ.REFS=R;

HJ.BO_BRIEF=[
 {title:'The Blood Odyssey',body:['Anda akan mengikuti perjalanan sebuah sel darah merah (eritrosit) melalui sirkulasi pulmonal dan sistemik.',
   '§Rute vertical slice ini','• 02 Pembuluh vena kecil: mengenal komponen darah','• 03 Jantung kanan: vena kava → atrium kanan → katup trikuspid → ventrikel kanan → katup pulmonal → arteri pulmonalis','• 04 Kapiler paru: difusi O₂ dan CO₂, pengikatan O₂ oleh hemoglobin',
   '·Scene 05–08 (jantung kiri, sirkulasi sistemik, kapiler jaringan, kembali) dibangun setelah vertical slice disetujui.']},
 {title:'Eritrosit: pengangkut oksigen',body:['Eritrosit berbentuk cakram bikonkaf berdiameter sekitar 7–8 µm. Eritrosit matang tidak memiliki inti dan mitokondria, dan sebagian besar isinya hemoglobin.',
   'Satu molekul hemoglobin dapat mengikat hingga 4 molekul O₂. Bentuk bikonkaf memperluas permukaan untuk difusi gas dan membuat sel lentur saat melewati kapiler yang sempit. Umur eritrosit sekitar 120 hari.',
   '·Sumber: '+R.R1]},
 {title:'Dua sirkuit, satu jantung',body:['§Sirkulasi pulmonal','Ventrikel kanan → arteri pulmonalis → kapiler paru (darah melepas CO₂ dan mengambil O₂) → vena pulmonalis → atrium kiri.',
   '§Sirkulasi sistemik','Ventrikel kiri → aorta → arteri → arteriol → kapiler jaringan → venula → vena → vena kava → atrium kanan.',
   '·Warna: darah miskin O₂ tetap merah gelap. Bila diagram memakai biru, itu hanya konvensi visual pembelajaran. Sumber: '+R.R3]},
 {title:'Keselamatan & kenyamanan VR',body:['• Gunakan di area kosong; aktifkan batas Guardian Quest. Mode duduk disarankan.','• Kamera tidak pernah bergerak sendiri. Perpindahan antar-lokasi memakai layar memudar (fade).',
   '• Bila pusing, mual, atau mata lelah: berhenti, lepas headset, dan istirahat.','• Tombol B/Y = jeda dan Pusat Kendali. Tombol merah "Keluar VR" selalu ada di bawah panel.',
   '·Ukuran sel, molekul, dan struktur diperbesar untuk visualisasi. Kepadatan sel dikurangi agar mudah diamati. Modul ini media belajar, bukan alat diagnosis.']}];

/* ---------- teks hotspot: [nama, fungsi/penjelasan, info klinis dasar, rujukan] ---------- */
HJ.BO_INFO={
 rbc:['Eritrosit (sel darah merah)','Cakram bikonkaf ±7–8 µm tanpa inti, berisi hemoglobin. Mengangkut O₂ dari paru ke jaringan dan sebagian CO₂ dari jaringan ke paru. Di vena kecil ini darah relatif miskin O₂, sehingga warnanya merah gelap.','Klinis dasar: jumlah atau kadar Hb yang rendah (anemia) menurunkan kemampuan darah mengangkut O₂.',R.R1+'; bentuk: '+R.R7],
 wbc:['Leukosit (neutrofil)','Sel darah putih berinti, ±10–12 µm. Neutrofil adalah leukosit terbanyak (sekitar 50–70%). Leukosit dapat menggelinding di endotel lalu keluar dari pembuluh (emigrasi/diapedesis) menuju jaringan yang meradang.','Warna ungu pada inti mengikuti tampilan pewarnaan mikroskop (konvensi); sel aslinya hampir tidak berwarna. Klinis dasar: jumlah neutrofil sering meningkat pada infeksi bakteri.',R.R1],
 plt:['Trombosit (keping darah)','Fragmen sitoplasma megakariosit berukuran ±2–4 µm, tanpa inti. Berperan dalam hemostasis: membentuk sumbat trombosit dan mendukung pembekuan.','Klinis dasar: jumlah trombosit yang sangat rendah meningkatkan risiko perdarahan.',R.R1],
 plasma:['Plasma darah','Bagian cair darah (sekitar 55% volume), berwarna kuning jerami: air, protein plasma (albumin, globulin, fibrinogen), elektrolit, nutrien, hormon, dan sisa metabolisme. Sebagian kecil O₂ (±1,5%) larut di plasma.','Titik-titik kecil di scene ini mewakili protein plasma secara simbolik.',R.R1+'; '+R.R4],
 wall:['Dinding venula / vena kecil','Lapisan terdalam adalah endotel (sel pipih yang licin). Venula berdiameter sekitar 8–100 µm; dindingnya tipis dan bertekanan rendah, mengalirkan darah dari kapiler menuju vena yang lebih besar dan akhirnya ke jantung.','Endotel yang utuh mencegah pembekuan yang tidak perlu.',R.R3],
 /* jantung kanan */
 atrium_kanan:['Atrium kanan','Menerima darah miskin O₂ dari vena kava superior, vena kava inferior, dan sinus koronarius. Darah mengalir ke ventrikel kanan melalui katup trikuspid; kontraksi atrium menambah pengisian di akhir diastol.','Klinis dasar: fibrilasi atrium menghilangkan kontraksi atrium yang terkoordinasi.',R.R2],
 katup_trikuspid:['Katup trikuspid','Katup atrioventrikular kanan dengan tiga daun. Terbuka saat diastol ventrikel (darah masuk ventrikel), menutup saat ventrikel mulai berkontraksi sehingga darah tidak kembali ke atrium. Penutupannya ikut membentuk bunyi jantung S1.','Klinis dasar: regurgitasi trikuspid = katup tidak menutup rapat sehingga darah bocor balik ke atrium.',R.R2],
 ventrikel_kanan:['Ventrikel kanan','Memompa darah ke arteri pulmonalis menuju paru. Dindingnya lebih tipis daripada ventrikel kiri karena tekanan sirkulasi paru rendah (sistolik sekitar 25 mmHg dibanding sekitar 120 mmHg di ventrikel kiri).','Model ini berupa cetakan rongga (volume darah), bukan dinding otot.',R.R2+'; '+R.R5],
 katup_pulmonal:['Katup pulmonal (semilunar)','Tiga daun berbentuk bulan sabit di pangkal trunkus pulmonalis. Terbuka saat ejeksi ventrikel kanan; menutup ketika ventrikel berelaksasi sehingga darah tidak kembali ke ventrikel. Penutupannya ikut membentuk bunyi S2.','Klinis dasar: stenosis pulmonal = katup menyempit sehingga ventrikel kanan bekerja lebih berat.',R.R2],
 trunkus_pulmonalis:['Trunkus & arteri pulmonalis','Membawa darah miskin O₂ dari ventrikel kanan ke paru-paru, lalu bercabang menjadi arteri pulmonalis kanan dan kiri. Arteri ini disebut arteri karena menjauhi jantung, bukan karena kadar O₂-nya.','',R.R2+'; '+R.R3],
 vena_kava_superior:['Vena kava superior','Mengalirkan darah miskin O₂ dari kepala, leher, lengan, dan dada ke atrium kanan.','',R.R2],
 vci:['Vena kava inferior (skematis)','Mengalirkan darah dari tubuh bagian bawah ke atrium kanan. Tidak termasuk dalam model BodyParts3D yang dipakai, sehingga ditampilkan sebagai tabung skematis.','',R.R2],
 otot_papilaris:['Otot papilaris','Menonjol dari dinding ventrikel dan terhubung ke daun katup trikuspid/mitral melalui korda tendinea. Berkontraksi saat sistol untuk mencegah daun katup terbalik ke atrium.','',R.R2],
 sisi_kiri:['Jantung kiri (dipudarkan)','Atrium kiri, ventrikel kiri, aorta, dan vena pulmonalis dipelajari di Scene 05 (belum dibangun).','',R.R2],
 /* paru */
 membran:['Membran respirasi (alveolus–kapiler)','Terdiri atas epitel alveolus (sel tipe I), membran basal yang menyatu, dan endotel kapiler. Tebalnya hanya sekitar 0,5 µm sehingga O₂ dan CO₂ berdifusi dengan cepat menuruni gradien tekanan parsial.','Klinis dasar: penebalan membran atau cairan di alveolus (edema) memperlambat difusi.',R.R4],
 alveolus:['Alveolus','Kantung udara berdinding sangat tipis. Sel alveolus tipe I (pipih) menutupi sekitar 97% permukaan; sel tipe II menghasilkan surfaktan yang menurunkan tegangan permukaan. PO₂ alveolus sekitar 104 mmHg dan PCO₂ sekitar 40 mmHg.','Diameter alveolus jauh lebih besar dari kapiler; pada scene ini ruang udara hanya ditampilkan sebagian.',R.R4],
 kapiler:['Kapiler paru','Diameter sekitar 5–10 µm sehingga eritrosit lewat satu per satu. Darah masuk dengan PO₂ ±40 mmHg dan PCO₂ ±45 mmHg; waktu lintas saat istirahat sekitar 0,75 detik, dan PO₂ biasanya sudah setara alveolus dalam sekitar sepertiga pertama waktu tersebut.','',R.R4+'; '+R.R6],
 eritrosit_paru:['Eritrosit di kapiler paru','Warna berubah dari merah gelap ke merah terang saat hemoglobin terikat O₂ (oksihemoglobin). Saturasi naik dari sekitar 75% (darah vena campuran) menjadi sekitar 97–98%.','',R.R4+'; '+R.R5],
 o2:['Molekul O₂ (diperbesar)','Berdifusi dari alveolus (PO₂ ±104 mmHg) ke darah (PO₂ ±40 mmHg). Sekitar 98,5% O₂ dalam darah diangkut terikat hemoglobin; sisanya larut di plasma. Warna bola mengikuti konvensi kimia (O = merah).','Ukuran molekul diperbesar jutaan kali untuk visualisasi.',R.R4],
 co2:['Molekul CO₂ (diperbesar)','Berdifusi dari darah (PCO₂ ±45 mmHg) ke alveolus (PCO₂ ±40 mmHg). Di darah, CO₂ diangkut sekitar 70% sebagai bikarbonat, ±20% terikat hemoglobin (karbaminohemoglobin), dan ±7–10% larut.','Konvensi warna: C = abu-abu, O = merah.',R.R4],
 hb:['Hemoglobin','Protein tetramer (2 rantai α, 2 rantai β), masing-masing dengan satu gugus heme berisi besi yang mengikat satu O₂, sehingga maksimal 4 O₂ per molekul. Pengikatan bersifat kooperatif: setelah satu O₂ terikat, afinitas subunit lain meningkat (kurva disosiasi berbentuk sigmoid).','Model ini skematis; ukuran asli hemoglobin hanya beberapa nanometer.',R.R4+'; '+R.R5]};

/* ---------- misi & checkpoint per scene ----------
   mcq: opts[0] selalu jawaban benar (diacak saat tampil). Semua penjelasan mengacu ke rujukan. */
HJ.BO_TASKS={
 'bo-mini':[
  {type:'info',title:'Amati sekeliling',text:'Anda berada di dalam vena kecil, diperbesar sekitar 100.000 kali. Sel-sel mengalir menuju jantung. Ketuk sel atau dinding untuk membuka penjelasan kapan saja.'},
  {id:'mini-rbc',type:'pick',q:'Misi: identifikasi sebuah eritrosit.',answer:'rbc',answerText:'Eritrosit (cakram bikonkaf merah gelap)',hint:'Cari sel berbentuk cakram cekung di kedua sisi, paling banyak jumlahnya.',topic:'Komponen darah: eritrosit',why:'Eritrosit adalah sel darah terbanyak, berbentuk cakram bikonkaf tanpa inti.',ref:R.R1},
  {id:'mini-dir',type:'dir',q:'Misi: tentukan arah aliran darah. Ketuk panah yang searah aliran sel.',answer:'dir:+',answerText:'Panah searah gerak sel (menuju jantung)',hint:'Perhatikan ke mana eritrosit bergerak, lalu pilih panah yang searah.',topic:'Arah aliran darah vena',why:'Darah vena mengalir dari kapiler dan venula menuju vena yang lebih besar, lalu ke atrium kanan.',ref:R.R3},
  {id:'mini-shape',type:'mcq',q:'Mengapa bentuk bikonkaf menguntungkan bagi eritrosit?',opts:['Memperluas permukaan untuk difusi gas dan membuat sel lentur melewati kapiler','Menyimpan inti sel dengan lebih aman','Membuat eritrosit dapat membelah diri','Memperbanyak mitokondria untuk menghasilkan energi'],
   topic:'Struktur & fungsi eritrosit',why:'Bentuk bikonkaf memberi rasio luas permukaan/volume yang besar untuk difusi O₂ dan kelenturan saat melewati kapiler. Eritrosit matang tidak berinti dan tidak bermitokondria.',ref:R.R1},
  {id:'mini-plt',type:'pick',q:'Misi: ketuk komponen darah yang berperan dalam pembekuan (hemostasis).',answer:'plt',answerText:'Trombosit',hint:'Komponen terkecil, berupa keping kecil pucat.',topic:'Komponen darah: trombosit',why:'Trombosit (fragmen megakariosit) membentuk sumbat dan mendukung pembekuan darah.',ref:R.R1}],
 'bo-rheart':[
  {type:'info',title:'Siklus jantung',text:'Perhatikan papan fase di HUD. Saat diastol, katup trikuspid terbuka dan ventrikel kanan terisi. Saat sistol, katup trikuspid menutup dan katup pulmonal membuka. Gunakan tombol Lambat untuk mengamati.'},
  {id:'rh-tri',type:'pick',q:'Misi: identifikasi katup trikuspid.',answer:'katup_trikuspid',answerText:'Katup trikuspid (antara atrium dan ventrikel kanan)',hint:'Katup ini berada di antara atrium kanan dan ventrikel kanan.',topic:'Anatomi katup jantung kanan',why:'Katup trikuspid adalah katup atrioventrikular kanan dengan tiga daun.',ref:R.R2},
  {id:'rh-sys',type:'mcq',q:'Saat fase ejeksi ventrikel kanan, bagaimana status katup?',opts:['Trikuspid menutup, pulmonal membuka','Trikuspid membuka, pulmonal menutup','Keduanya membuka','Keduanya menutup'],topic:'Katup & siklus jantung',why:'Saat ejeksi, tekanan ventrikel melebihi atrium (trikuspid tertutup) dan melebihi arteri pulmonalis (katup pulmonal terbuka).',ref:R.R2},
  {id:'rh-seq',type:'seq',q:'Susun urutan aliran darah di jantung kanan.',items:['Vena kava','Atrium kanan','Katup trikuspid','Ventrikel kanan','Katup pulmonal','Arteri pulmonalis'],hint:'Darah masuk dari vena besar dan keluar ke paru.',topic:'Jalur darah jantung kanan',why:'Vena kava → atrium kanan → katup trikuspid → ventrikel kanan → katup pulmonal → trunkus/arteri pulmonalis.',ref:R.R2},
  {id:'rh-s1',type:'mcq',q:'Bunyi jantung S1 ("lub") terutama berasal dari…',opts:['Penutupan katup atrioventrikular (trikuspid & mitral)','Penutupan katup semilunar (pulmonal & aorta)','Pembukaan katup trikuspid','Kontraksi atrium'],topic:'Bunyi jantung',why:'S1 terjadi di awal sistol ventrikel saat katup AV menutup; S2 saat katup semilunar menutup.',ref:R.R2}],
 'bo-lung':[
  {type:'info',title:'Di dalam alveolus',text:'Anda berdiri di dalam alveolus. Di depan, dinding alveolus dipotong untuk memperlihatkan kapiler paru dan membran respirasi. Tekan "Tarik napas" untuk memperbarui udara alveolus.'},
  {id:'lu-site',type:'pick',q:'Misi: ketuk lokasi pertukaran gas antara udara dan darah.',answer:'membran',answerText:'Membran respirasi (alveolus–kapiler)',hint:'Lapisan tipis yang memisahkan ruang udara dan kapiler.',topic:'Lokasi pertukaran gas',why:'Pertukaran gas terjadi melalui membran respirasi setebal ±0,5 µm.',ref:R.R4},
  {id:'lu-dir',type:'dir',q:'Misi: ketuk panah yang menunjukkan arah difusi O₂.',answer:'dir:o2in',answerText:'Dari alveolus ke darah kapiler',hint:'O₂ bergerak dari tekanan parsial tinggi ke rendah.',topic:'Arah difusi O₂ dan CO₂',why:'PO₂ alveolus (±104 mmHg) lebih tinggi daripada darah yang datang (±40 mmHg), sehingga O₂ berdifusi ke darah; CO₂ sebaliknya (45 → 40 mmHg).',ref:R.R4},
  {id:'lu-grad',type:'mcq',q:'Apa yang mendorong O₂ masuk ke darah kapiler paru?',opts:['Selisih tekanan parsial O₂ antara alveolus dan darah','Transpor aktif oleh pompa ATP di membran','Kontraksi otot polos kapiler','Tekanan darah sistemik dari ventrikel kiri'],topic:'Difusi menuruni gradien tekanan parsial',why:'Pertukaran gas berlangsung secara difusi pasif menuruni gradien tekanan parsial.',ref:R.R4},
  {id:'lu-hb',type:'mcq',q:'Berapa jumlah maksimal molekul O₂ yang dapat diikat satu molekul hemoglobin?',opts:['4','1','2','8'],topic:'Hemoglobin',why:'Hemoglobin memiliki 4 gugus heme; masing-masing mengikat satu O₂.',ref:R.R4},
  {id:'lu-cao2',type:'mcq',q:'Hb 15 g/dL dan SaO₂ 98%. Berapa perkiraan O₂ yang terikat Hb (CaO₂-bound = 1,34 × Hb × SaO₂)?',opts:['±19,7 mL O₂/dL darah','±1,97 mL O₂/dL darah','±197 mL O₂/dL darah','±14,7 mL O₂/dL darah'],topic:'Kandungan O₂ arteri (CaO₂)',why:'1,34 × 15 × 0,98 ≈ 19,7 mL O₂ per dL darah. O₂ terlarut di plasma tidak termasuk dalam rumus ini.',ref:R.R5}]};

/* ---------- halaman "Tentang & sumber" ---------- */
HJ.aboutView=(s,redraw,back)=>{const P=[
  {title:'Tentang Human Journey',body:['AVATAR Human Journey (Modul 12) adalah pengalaman VR untuk menjelajahi tubuh dari perspektif mikroskopis. Versi ini adalah vertical slice Journey 01 untuk ditinjau.',
    'Seluruh materi perlu divalidasi dosen sebelum dipakai resmi. AVATAR adalah media pembelajaran, bukan perangkat diagnosis atau pengambilan keputusan klinis.']},
  {title:'Rujukan ilmiah',body:Object.entries(R).map(([k,v])=>`• [${k}] ${v}`)},
  {title:'Aset & lisensi',body:['• Model anatomi: Bank Data Model 3D AVATAR dari BodyParts3D © DBCLS, CC BY 4.0 (jantung, sirkulasi, respirasi, digesti, endokrin, urogenital).',
    '• Sel darah, pembuluh, alveolus, molekul, hemoglobin, tekstur, dan suara: dibuat secara prosedural oleh kode modul ini (tanpa aset pihak ketiga).',
    '• three.js r128 (MIT) dan vrkit.js AVATAR.']},
  {title:'Penyederhanaan & keterbatasan',body:['• Ukuran sel, molekul, dan membran diperbesar; jumlah sel jauh lebih sedikit daripada hematokrit asli.','• Model jantung adalah cetakan rongga (bukan dinding otot); gerak katup dan kontraksi bersifat skematis tetapi urutan fasenya mengikuti siklus jantung.',
    '• Waktu fase pada denyut selain 75 kali/menit diperkirakan (diastol memendek lebih banyak daripada sistol).','• Kecepatan animasi hanyalah tampilan, bukan aliran darah klinis. CaO₂ hanya O₂ terikat Hb.']}];
  const i=s.about,p=P[i];return{tag:`Tentang & sumber · ${i+1}/${P.length}`,title:p.title,body:p.body,opts:[HJ.K.row({t:'‹',fn:i>0?()=>{s.about--;redraw()}:null},{t:'›',fn:i<P.length-1?()=>{s.about++;redraw()}:null}),back]}};
})();
