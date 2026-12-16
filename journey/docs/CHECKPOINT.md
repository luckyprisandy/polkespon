# Session checkpoint — Human Journey

## Status
Fase 1–2 (vertical slice) dideploy di main e1df47f. Fase 3 (Scene 05–08) dideploy di main fce3e0e. **Fase 5 (Pathology Mode: anemia defisiensi besi, hipoksemia, sel sabit) selesai di cabang `hj-quest`, belum dideploy — menunggu persetujuan.** Quest 2 masih belum diuji.
Vertical slice: Dasar: `main` 602a470. Titik balik Git: tag lokal `checkpoint-sebelum-human-journey` (6d6fa95) + cabang `hj-human-journey`.

## Sudah ada
Fase 3: Scene 05 jantung kiri (mitral, aorta, penampang dinding VKi vs VKa), 06 sirkulasi sistemik (pohon pembuluh, grafik tekanan, penampang pembuluh), 07 kapiler jaringan (O₂ ke mitokondria, CO₂ ke darah, sel diperbesar), 08 vena tungkai (katup vena, pompa otot betis) → laporan. Total 31 checkpoint.
Journey Center (lab, hologram 7 sistem, 8 kartu, portal), Scene 01–04, 4 mode, misi & 13 checkpoint, smart hotspot, inspeksi spesimen (putar, penampang), Physiology Control Center, peta, laporan + kirim ke rekap dosen, kenyamanan (berdiri/duduk, belok patah 30/45/mati, reset arah, kurangi gerak, fade, teleport titik pandang), kualitas 3 tingkat, FPS.

## Belum (sengaja)
Mode perjalanan kontinu, kualitas Auto, Journey 02–08 (Fase 6), suara narasi rekaman.

## Temuan & selisih spesifikasi
- Penomoran: situs punya Modul 1–10 + D1 (bencana) + G1 (gigi); **tidak ada "Modul 11"**. Spesifikasi menyebut Modul 11 = Disaster Simulation (di situs = D1). Kartu baru diberi label Modul 12 sesuai spesifikasi.
- Kartu beranda berupa satu tautan (desain AVATAR). Tombol "Masuk VR" ada di kepala halaman modul (bawaan vrkit), bukan di kartu, karena sesi WebXR harus dimulai dari halaman modul.
- Lisensi BodyParts3D: situs menulis CC BY 4.0, dokumen konteks menulis CC BY-SA. Perlu satu sumber resmi.
- Sistem saraf & imun belum punya model di Bank Data; hologram hanya siluet dan menyatakannya.
- Model jantung tidak memuat vena kava inferior (dibuat skematis).

## Risiko
- Performa Quest 2 belum terukur; scene 02 (sel di sekitar kepala) paling berisiko untuk FPS dan kenyamanan.
- Gerak sel di sekeliling pengguna dapat memicu vection pada sebagian orang → opsi "Kurangi gerak" tersedia; perlu uji.
- Teks panel kanvas mungkin kecil di Quest; perlu dicek.
- Konten akademik belum divalidasi dosen; nomor subbab rujukan belum diverifikasi.

## Langkah berikut setelah disetujui
1. Uji Quest 2 bersama pemilik (daftar di LAPORAN-UJI.md), perbaiki temuan.
2. Validasi dosen atas teks hotspot dan 13 checkpoint.
3. Setelah Fase 3 disetujui dan diuji di Quest: Fase 5 (Pathology Mode) atau Fase 6 (Journey 02–08) hanya dengan persetujuan.
