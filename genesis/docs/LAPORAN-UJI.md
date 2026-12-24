# AVATAR GENESIS — Laporan uji G01–G08 (19 Desember 2026)

Lingkungan: Playwright + Google Chrome headless, WebGL via SwiftShader (perangkat lunak), server statis lokal. **Bukan Meta Quest 2.**

## Alur penuh tiap journey × 4 mode — 32/32 lulus, 0 error JavaScript
| Journey | Guided | Practice (2 salah disengaja) | Assessment (1 salah disengaja) | Explore |
|---|---|---|---|---|
| G01 The Beginning | 25/25 (100) | 23/25 (92) | 24/25 (96) | tanpa nilai |
| G02 The Implantation | 19/19 (100) | 17/19 (89) | 18/19 (95) | tanpa nilai |
| G03 The Embryonic World | 22/22 (100) | 20/22 (91) | 21/22 (95) | tanpa nilai |
| G04 The Growing Life | 15/15 (100) | 13/15 (87) | 14/15 (93) | tanpa nilai |
| G05 The Lifeline | 19/19 (100) | 17/19 (89) | 18/19 (95) | tanpa nilai |
| G06 The Fetal Circulation | 16/16 (100) | 14/16 (88) | 15/16 (94) | tanpa nilai |
| G07 The Birth Journey | 18/18 (100) | 16/18 (89) | 17/18 (94) | tanpa nilai |
| G08 The First Breath | 21/21 (100) | 19/21 (90) | 20/21 (95) | tanpa nilai |
Setiap laporan tersimpan dengan `modul=kb1-genesis/GNN`; topik ulang sesuai soal yang salah.

## Uji ulang setelah peringanan (24 Desember 2026)
- G01 Scene 03: ±117 rb → ±74 rb segitiga. G08 Scene 05: 156 → 102 draw call (partikel aliran tiap sirkuit dan alveolus digabung menjadi satu objek; dinding alveolus & bronkiolus digabung). G06 Scene 04: 103 → 71 draw call.
- Alur penuh 8 journey × 4 mode: 32/32 selesai, 0 error JavaScript. Memori stabil 74/22.
- Alat uji ketuk menandai beberapa target G01 (fimbria, korona, silia, granula korteks, akrosom) "tidak terjangkau"; hasil yang sama muncul pada versi sebelum perubahan, jadi itu keterbatasan alat uji untuk mesh instanced/titik, bukan regresi. Tetap perlu dicoba dengan sinar kontroler di Quest.

## Uji ulang setelah model HRA dipasang (23 Desember 2026)
- Model Human Reference Atlas (CC BY 4.0): panggul G07, plasenta G05, ruang jantung G06/G08 (lihat ASSET-LICENSES.md).
- Alur penuh 8 journey × 4 mode: 32/32 selesai, 0 error JavaScript; nilai Practice/Assessment sesuai jumlah salah yang disengaja.
- Target ketuk G05–G08: semua jawaban tetap dapat dikenai.
- Pembuangan sumber daya: 3 putaran 54 scene, geometri/tekstur stabil 74/22 (naik dari 64 karena geometri GLB disimpan di cache).
- Tabel performa di bawah sudah memakai angka terbaru. Tertinggi: `g08-cmp` ±78 rb segitiga & 156 draw call.

## Uji ulang setelah tahap realisme (19 Desember 2026)
- Alur penuh 8 journey × 4 mode (Guided, Practice, Assessment, Explore): 32/32 selesai, 0 error JavaScript.
- Keterjangkauan target ketuk G03, G04, G05, G07, G08: semua jawaban tetap dapat dikenai sinar (fontanela G07 paling kecil: perlu dicek di Quest).
- Pembuangan sumber daya: 3 putaran 54 scene, geometri/tekstur stabil 64/22.

## Uji lain
| Uji | Hasil |
|---|---|
| Keterjangkauan target ketuk (sinar dari titik pandang awal ke setiap jawaban "ketuk") | Semua jawaban dapat dikenai. Diperbaiki: arteri spiralis G02, vili G05, permukaan maternal G05 (kotiledon juga diterima), foramen ovale G06, tali pusat & plasenta G04, garis primitif G03 |
| Integritas Assessment | Label disembunyikan saat misi identifikasi (Practice/Assessment); sorotan target hanya di Guided; penanda "paket darah" G06 tidak menunjuk jawaban |
| Transisi & pembuangan sumber daya | 3 putaran melewati 54 scene GENESIS: geometri/tekstur stabil 64/22, objek pilih stabil 141 |
| Regresi Human Journey (`hj-core.js` dipakai bersama) | 10 scene termuat; nilai tetap `m12-human-journey/J01` |
| Regresi 23 halaman situs | Desktop & ponsel 412×915: semua termuat tanpa error |
| Control Center | Berfungsi (jeda, kecepatan, skala, transparansi, label) |
| Kartu beranda | 21 kartu; kartu lama tidak berubah; kartu KB1 → genesis.html |

## Performa per scene G02–G08 (SwiftShader desktop — BUKAN angka Quest)
| Scene | Draw call | Segitiga |
|---|---|---|
| g02-cleave / blast / implant / check | 18 / 42 / 39 / 124 | 6,8 / 12,8 / 21,3 / 29,4 rb |
| g03-disc / gastr / neur / organ / check | 70 / 11 / 17 / 22 / 91 | 8,9 / 2,7 / 3,0 / 7,8 / 33,5 rb |
| g04-tm / layers / compare / check | 53 / 23 / 14 / 23 | 21,1 / 33,0 / 44,9 / 38,6 rb |
| g05-placenta / villi / exchange / cord / check | 34 / 84 / 33 / 18 / 61 | 26,0 / 8,2 / 4,6 / 2,6 / 47,6 rb |
| g06-map / heart / compare / check | 50 / 44 / 71 / 44 | 29,5 / 29,1 / 57,0 / 32,7 rb |
| g07-pelvis / terms / mech / cervix / check | 16 / 10 / 21 / 20 / 30 | 27,3 / 29,2 / 59,8 / 16,1 / 43,6 rb |
| g08-lung / pulm / thermo / cmp / check | 28 / 44 / 10 / 102 / 39 | 13,4 / 29,5 / 24,6 / 77,6 / 38,6 rb |
G01: Center ±16 rb; Scene 03 ±74 rb (sebelumnya ±117 rb; silia 10 per berkas, sel korona 20 segitiga dengan normal bulat, proksi silia lebih ringan).

Setelah tahap realisme (kulit SDF menyatu untuk janin, bayi, embrio, tulang panggul; plasenta berkotiledon): segitiga naik, tertinggi `g05-check` ±75 rb dan `g07-mech` ±66 rb; draw call justru turun di banyak scene karena bagian-bagian digabung jadi satu mesh. Angka FPS Quest 2 belum diukur. Paling banyak draw call: `g08-cmp` (152) dan `g02-check` (124). Bila FPS Quest < 72, tampilkan satu sisi perbandingan bergantian.

## Belum diuji (wajib sebelum dinyatakan siap pakai)
- Meta Quest 2 fisik: 72 FPS per scene, sinar kontroler pada target kecil (fontanela G07, foramen ovale G06/G08), keterbacaan panel & papan grafik, kenyamanan, Keluar VR.
- Validasi dosen Kebidanan (checklist di AKADEMIK.md).

## Daftar uji Quest 2 yang diusulkan
1. Masuk VR dari genesis.html; cek panel terbaca pada jarak bawaan.
2. Jalankan tiap journey mode Practice; catat FPS per scene dari halaman Performa laporan.
3. Uji target kecil dengan sinar: fontanela (G07), katup foramen ovale (G06, G08), lemak coklat (G08).
4. G08 Scene 04: tombol rantai hangat (Keringkan, Kulit-ke-kulit, Topi & selimut, Ruang hangat).
5. Keluar VR dari tiap scene; jeda dengan B/Y.
