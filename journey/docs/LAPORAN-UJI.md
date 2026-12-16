# Laporan pengujian — Journey 01 lengkap (16 Des 2026)

Jenis pengujian dibedakan tegas:
- **Otomatis** = Playwright + Chrome headless, GPU perangkat lunak (SwiftShader), di workspace Claude.
- **Simulasi browser** = tidak ada emulator WebXR yang dijalankan.
- **Perangkat fisik (Meta Quest 2)** = **BELUM dilakukan.** Harus dilakukan bersama pemilik proyek.

## Fase 5 (Pathology Mode), otomatis
| Uji | Hasil |
|---|---|
| Alur penuh mode Assessment dengan kondisi anemia / hipoksemia / sel sabit | Lulus: checkpoint patologi muncul di scene yang tepat (4/3/3 soal), total 35/34/34, judul & kondisi tercatat di laporan |
| Alur normal (Practice) setelah perubahan | Lulus: 31 checkpoint, tanpa soal patologi |
| Ganti kondisi di tengah perjalanan | Lulus: scene dimuat ulang, tombol "Checkpoint patologi" muncul pada scene yang misinya sudah selesai |
| Memori 6 putaran 8 scene setelah kondisi patologi | Stabil (geometri 49, tekstur 19) |
| Error JS | 0 |
| Scene 06 setelah penggabungan geometri | 71 → 34 draw call, tampilan sama |

## Fase 3 (Scene 05–08), otomatis
| Uji | Hasil |
|---|---|
| Alur penuh Center → Briefing → Scene 02–08 → Laporan, mode Guided, Practice, Assessment | Lulus. 31 checkpoint; 5 dijawab salah sengaja → 26/31 (84) dan 5 topik ulang yang tepat |
| Mode Explore 02–08 | Lulus, tanpa penilaian |
| Memori: 6 putaran 8 scene | Stabil (geometri 49, tekstur 19, objek sentuh 37) |
| Error JS desktop & Pixel 7 | 0 |
| Regresi index, jantung, sirkulasi, journey | Lulus (file di luar journey tidak diubah) |

| Scene | Draw call | Segitiga |
|---|---|---|
| 05 Jantung kiri | 29 | ±158 rb |
| 06 Sirkulasi sistemik | 71 | ±78 rb |
| 07 Kapiler jaringan | 54 | ±46 rb |
| 08 Vena tungkai | 20 | ±20 rb |
Scene 06 punya draw call terbanyak (banyak tabung & cincin otot polos); kandidat penggabungan geometri jika FPS Quest kurang.

## Hasil otomatis vertical slice
| Uji | Hasil |
|---|---|
| Functional: alur Center → Briefing → Scene 02 → 03 → 04 → Laporan, mode Guided, Practice, Assessment | Lulus. 13 checkpoint; 3 dijawab salah dengan sengaja → laporan 10/13 (77) dan 3 topik ulang yang benar di ketiga mode |
| Mode Explore | Lulus: tanpa misi, tombol lanjut langsung tersedia |
| Klik mouse sungguhan pada tombol panel | Lulus |
| Physiology Control Center: Hb 10, SaO₂ 0,90 → CaO₂-bound 12,1 mL/dL | Lulus (1,34×10×0,90 = 12,06) |
| Scene transition + memory leak: 6 putaran semua scene | Lulus: geometri 49, tekstur 19, objek sentuh 37 stabil setiap putaran |
| Error JavaScript (semua scene, desktop & ponsel) | 0 |
| Integrasi: kartu Modul 12 di beranda | Lulus, kartu modul gigi & triase baru tetap ada |
| Regresi: index, Modul 1–10, keperawatan, bankdata, triase (D1 + bus/motor/mobil), gigi, dosen | Semua dimuat tanpa error JS (dibandingkan baseline main) |
| Ponsel (emulasi Pixel 7, sentuh) | Dimuat tanpa error; panel ditata di tengah untuk layar tegak |

## Performa (SwiftShader, desktop 1280×760; BUKAN angka Quest)
| Scene | Draw call | Segitiga |
|---|---|---|
| Journey Center | 47 | ±227 rb |
| 02 Vena kecil | 10 | ±162 rb (240 eritrosit instanced) |
| 03 Jantung kanan | 28 | ±157 rb |
| 04 Kapiler paru | 30 | ±42 rb |
Teknik: instancing (sel, molekul), pooling (sel didaur ulang), dispose per scene, lazy-load model per scene, 3 lampu, tanpa bayangan, fog. Kualitas Rendah/Sedang/Tinggi mengatur resolusi, skala framebuffer VR, dan jumlah sel/molekul. **Auto tidak dibuat** (belum bisa diuji benar).
FPS nyata di headset dapat dibaca langsung: Kenyamanan → FPS (tampil di HUD) dan halaman Laporan → Performa (rata-rata & minimum per scene).

## Belum diuji / wajib di Quest 2
WebXR immersive-vr, kontroler (pemicu, stik kanan belok, B/Y jeda), tombol Keluar VR, mode duduk, teleport, kenyamanan gerak sel di sekitar kepala, bunyi posisional, narasi, target 72 FPS, ketajaman teks panel.
