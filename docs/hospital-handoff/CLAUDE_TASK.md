# Prompt untuk Claude Code

Anda bertindak sebagai Senior 3D Environment Developer dan WebXR Architect pada proyek AVATAR yang sudah berjalan. Tugas kita menambahkan AVATAR Virtual Hospital dengan gaya Modern Tropical Nusantara, berdasarkan ilustrasi yang telah saya setujui. Jangan membangun ulang AVATAR dari nol.

Baca README.md, DESIGN_SPEC.md, references/01-approved-hero.png dan references/02-exterior-study.png dalam folder handoff ini. Jika gambar tidak dapat Anda inspeksi, laporkan dan minta saya melampirkannya; jangan mengaku sudah melihatnya. Gambar 01 adalah acuan visual utama; gambar 02 hanya tambahan. Abaikan perbedaan dimensi, logo generatif dan helipad pada gambar 02 sebagaimana dijelaskan pada spesifikasi. Gunakan aset logo resmi yang sudah tersedia di proyek bila ada.

Mulai hanya dari A01.0: audit repositori AVATAR yang sedang aktif dan buat rencana integrasi. Cari tahu implementasi scene 3D, Three.js/WebXR, VRKit, navigasi, collision, loader dan deployment yang benar-benar digunakan saat ini. Periksa bagaimana modul START dan Disaster Simulation dapat dipertahankan tanpa regresi. Jangan melakukan perubahan kode, instalasi dependency, upgrade, commit atau deployment pada tahap audit.

Berikan saya: (1) ringkasan kondisi aktual repo dan file relevan; (2) rencana teknis blockout dan scene modular A01; (3) hierarki/massing 3D dan koordinat/ukuran awal; (4) strategi performa Quest 2; (5) daftar perubahan file dan risiko; (6) acceptance criteria dan langkah uji desktop/headset; (7) asumsi, keputusan yang perlu persetujuan, dan perbedaan kedua gambar.

Setelah saya menyetujui rencana, lanjut hanya ke A01.1 (blockout) di branch baru. Setelah blockout disetujui, lanjut A01.2 dan A01.3. Jangan langsung membangun semua interior rumah sakit. Jangan mengganti modul lama atau mengubah arsitektur aplikasi tanpa persetujuan. Gunakan aset reusable dan prosedural bila sesuai, dan jangan mengambil aset tanpa izin/lisensi yang jelas.

Selalu berikan hasil nyata, file yang berubah, perintah uji, hasil pengujian, serta batas validasi yang belum dilakukan. Jangan menyatakan VR Quest 2 telah lulus uji bila belum diuji pada perangkat fisik. Jangan deploy ke produksi sampai ada perintah eksplisit.
