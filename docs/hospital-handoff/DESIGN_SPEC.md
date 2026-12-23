# Design specification — A01 Hospital Exterior

## 1. Identitas dan visual
- Nama: AVATAR Virtual Hospital — Academy of Virtual and Augmented Training for Applied Reality.
- Fungsi: lingkungan simulasi rumah sakit pendidikan untuk enam jurusan, bukan rumah sakit nyata.
- Gaya: Modern Tropical Nusantara, terinspirasi prinsip arsitektur tropis RS Nusantara IKN, tanpa menyalin bangunannya secara literal.
- Ikuti gambar 01: dua sayap, atrium tengah berkaca, fasad trapesium, kisi vertikal warna kayu ulin, atap lebar bertingkat, kanopi drop-off dan taman tropis. Jaga siluet, proporsi, dan ritme fasad. Jangan mengganti menjadi gedung kaca generik.
- Material: batu alam terang, kayu hangat, kaca teal, atap charcoal, tanaman hijau; warna identitas #006B68, #1CA69C, #C6DC1D. Warna lain dapat diambil dari referensi utama.
- Logo: gunakan aset resmi AVATAR yang telah disetujui jika tersedia; jangan menggambar ulang logo Kemenkes dari gambar generatif. Jika tidak tersedia, gunakan teks sementara dan laporkan.
- Akses utama di tengah; IGD di kiri dari perspektif pengunjung menghadap fasad; akses servis di belakang; jalur pejalan kaki, jalan ambulans, drop-off dan lanskap. Tidak perlu NPC, kendaraan bergerak, air dinamis, atau helipad pada A01.

## 2. Baseline geometri (usulan, perlu validasi)
- 1 unit Three.js = 1 meter, Y sebagai sumbu vertikal jika konsisten dengan proyek.
- H-shaped footprint konseptual; dua sayap terhubung oleh central hub. Pertahankan courtyard di belakang penghubung dan fasad depan sesuai referensi 01. Detail bentuk H belum merupakan denah yang dikunci.
- 5 lantai di atas tanah + 1 basement (basement hanya reservasi pada A01).
- Envelope awal 80 x 60 m; tiap sayap sekitar 24 m lebar; kawasan 150 x 150 m; 4,5 m antarlantai; 22,5 m tinggi nominal lantai ke lantai total di atas tanah, tidak termasuk atap/parapet. Hindari menafsirkan ukuran ini sebagai standar konstruksi.
- Angka berbeda pada gambar 02 tidak menjadi persyaratan. Jika baseline tidak cocok dengan geometri atau scene lama, usulkan perubahan sebelum implementasi.
- Dimensi pintu, kanopi, dan sirkulasi harus masuk akal secara visual dan mendukung skala pengguna VR. Rancang aksesibilitas visual, tanpa mengklaim kepatuhan standar fisik.

## 3. Reservasi fungsi lantai (interior di luar A01)
- B1: support, CSSD, laundry, logistik, instalasi gizi.
- L1: lobi, IGD, poliklinik, laboratorium, radiologi, farmasi, hemodialisis.
- L2: critical & surgical care, OK, PACU, ICU/HCU, NICU/PICU, persalinan.
- L3: maternal & child care.
- L4: adult care.
- L5: academic & simulation center.
- Tempatkan anchor/pintu untuk lobi, IGD, akses servis, dan lift/hub jika diperlukan. Akses instalasi yang belum dibangun harus diberi status jelas, bukan pintu ke ruang kosong yang tidak aman.

## 4. Implementasi bertahap
### A01.0 Audit & plan (wajib persetujuan)
Periksa struktur repo, versi Three.js, vrkit.js atau padanannya, WebXR entrypoint, scene manager, collision, locomotion, deployment GitHub Pages, modul D1 START dan D11 Disaster Simulation, testing dan aset logo. Jangan mengasumsikan semuanya sesuai catatan lama. Identifikasi jalur integrasi paling kecil, risiko, file yang akan berubah, dan kriteria pengujian. Jangan edit kode dulu.

### A01.1 Blockout
Setelah persetujuan, buat branch baru; bangun massa, atap, atrium, kanopi, jalan, courtyard dan akses. Pastikan lima lantai terbaca dan skala konsisten. Buat mode desktop dengan kamera perspektif dan tampak depan, kanan, kiri, belakang, atas sebagai alat review. Gunakan scene modular, bukan mengganti aplikasi lama.

### A01.2 Visual & interaksi minimum
Setelah blockout disetujui, tambahkan fasad, material, signage dan vegetasi low-poly, spawn aman dekat entrance, collision dan jalur pengguna. Integrasikan mekanisme masuk/keluar yang cocok dengan navigasi AVATAR. Interior lengkap, lift aktif, pasien dan skenario baru bukan lingkup A01.

### A01.3 Optimasi & validasi
Gunakan instancing/merged geometry untuk elemen repetitif bila didukung versi runtime; kurangi material/draw calls, gunakan tekstur ringan, pencahayaan sederhana, LOD bila perlu; hindari shadow real-time berat, transparansi berlapis dan postprocessing mahal. Kelola lifecycle scene/aset dan tangani WebGL/WebXR fallback. Jangan menambah CDN eksternal atau upgrade framework tanpa alasan dan persetujuan. GitHub Pages harus mendukung path relatif/base path yang benar.

## 5. Acceptance criteria
- Visual mengikuti gambar utama; seluruh tampak berasal dari satu geometri 3D yang sama.
- Desktop: scene dapat dibuka, navigasi dan keluar kembali bekerja; tidak ada error baru di konsol.
- VR: mode immersive dan kontrol kompatibel dengan perangkat target; spawn, teleport/gerak, collision dan keluar scene diuji. Uji headset fisik oleh pengguna wajib sebelum mengklaim kompatibilitas/performa.
- Target engineering sementara: 72 fps pada Quest 2 jika sesi/headset mendukung refresh 72 Hz (frame budget ~13,9 ms). Ukur frame time, draw calls dan triangle count; jangan mengklaim target tercapai tanpa pengukuran. Tampilkan hasil pengukuran nyata dan batas pengujian.
- Modul lama tidak rusak: jalankan test/build/regresi yang tersedia dan laporkan hasil faktual. Jangan deploy produksi otomatis.
- Hasil review: screenshot 5 tampak + perspektif depan, daftar file, langkah menjalankan, hasil pengujian, masalah terbuka, perbedaan referensi dan rekomendasi.
