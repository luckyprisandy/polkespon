# Session checkpoint — AVATAR GENESIS

## Status (19 Desember 2026)
G01–G08 **selesai dibangun di cabang `genesis`** dan diuji otomatis di desktop (SwiftShader). Belum diuji di Meta Quest 2 fisik dan belum divalidasi dosen Kebidanan. Titik balik: tag `checkpoint-sebelum-genesis` (= `main` ff799dc).

## Sudah ada
- GENESIS Center, Control Center, kenyamanan VR (stasioner, duduk, belok patah, fade, teleport titik pandang, kurangi gerak, jeda B/Y).
- 8 journey, 45 scene, ±157 tahap animasi, 145 smart hotspot, 155 soal; 4 mode (Explore, Guided, Practice, Assessment); laporan & kirim ke rekap dosen (`kb1-genesis/G01` … `G08`).
  - G01 The Beginning — ovulasi, ampula, interaksi spermatozoa–oosit, zigot.
  - G02 The Implantation — pembelahan, morula, blastokista, hatching, implantasi.
  - G03 The Embryonic World — diskus, gastrulasi, neurulasi, embrio per tahap Carnegie.
  - G04 The Growing Life — Pregnancy Time Machine 8–40 minggu, lapisan, perbandingan.
  - G05 The Lifeline — plasenta, vili, simulator pertukaran, tali pusat.
  - G06 The Fetal Circulation — peta & "pilih jalur", jantung janin, janin vs setelah lahir.
  - G07 The Birth Journey — panggul, letak/presentasi/posisi, gerakan kardinal, serviks (tanpa prediksi waktu).
  - G08 The First Breath — cairan paru & surfaktan, PVR/SVR & penutupan shunt, termoregulasi & rantai hangat, sebelum vs sesudah.

## Keterbatasan
- Model 3D sebagian besar prosedural & skematis (ditulis di layar). Sejak 23 Des 2026: panggul wanita (G07), plasenta (G05), dan ruang jantung (G06/G08) memakai model Human Reference Atlas (CC BY 4.0). Embrio, janin, bayi tetap buatan sendiri (tidak ada sumber terbuka yang sesuai).
- Tahap realisme (19 Des 2026): janin, bayi baru lahir, kepala/badan janin G07, embrio G03, dan tulang panggul kini berkulit organik menyatu (SDF, `genesis/gn-sdf.js`); plasenta punya pembuluh bercabang dan kotiledon tak beraturan. Tetap buatan sendiri, bukan pemindaian.
- Rujukan R17–R28: volume, halaman, DOI/PMID dilengkapi 24 Des 2026; yang belum terkonfirmasi hanya DOI R24 dan nomor bab/halaman R27 (lihat AKADEMIK.md).
- Quest 2 belum diuji. Setelah peringanan 24 Des 2026: G01 Scene 03 ±74 rb segitiga (dari ±117 rb), G08 Scene 05 102 draw call (dari 156); tertinggi lain G08 Scene 05 ±78 rb, G07 Scene 04 ±60 rb.

## Langkah berikutnya
1. Uji Quest 2 fisik per journey (FPS, keterbacaan, kenyamanan) — daftar di LAPORAN-UJI.md.
2. Review dosen: teks hotspot, tahapan, soal, tabel ukuran (checklist di AKADEMIK.md).
3. Bila perlu: kurangi draw call G08 Scene 05 dan segitiga G01 Scene 03; ganti model skematis dengan aset berlisensi.
