# Session checkpoint — Human Journey vertical slice

## Status
Fase 1 (fondasi) dan Fase 2 (vertical slice) selesai di kode; **berhenti untuk persetujuan** sebelum Scene 05–08.
Belum dideploy. Dasar: `main` 602a470. Titik balik Git: tag lokal `checkpoint-sebelum-human-journey` (6d6fa95) + cabang `hj-human-journey`.

## Sudah ada
Journey Center (lab, hologram 7 sistem, 8 kartu, portal), Scene 01–04, 4 mode, misi & 13 checkpoint, smart hotspot, inspeksi spesimen (putar, penampang), Physiology Control Center, peta, laporan + kirim ke rekap dosen, kenyamanan (berdiri/duduk, belok patah 30/45/mati, reset arah, kurangi gerak, fade, teleport titik pandang), kualitas 3 tingkat, FPS.

## Belum (sengaja)
Scene 05–08, mode perjalanan kontinu, kualitas Auto, Pathology Mode (Fase 5), Journey 02–08 (Fase 6), suara narasi rekaman.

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
3. Fase 3: Scene 05 jantung kiri, 06 sirkulasi sistemik, 07 pertukaran di kapiler jaringan (mitokondria), 08 kembali + laporan penuh.
