# AVATAR Virtual Hospital — Handoff A01

Paket referensi konseptual untuk Claude Code, bukan model 3D atau gambar konstruksi.

1. Salin folder ini ke repositori AVATAR yang sudah ada, misalnya `docs/hospital-handoff/`. Jangan masukkan gambar referensi ke folder aset runtime atau precache.
2. Buka terminal pada root repositori AVATAR, jalankan `claude` seperti biasa.
3. Tempel isi `CLAUDE_TASK.md` atau minta Claude membaca berkas tersebut serta `DESIGN_SPEC.md` dan kedua gambar. Jika sesi tidak dapat melihat gambar lokal, lampirkan kedua PNG melalui antarmuka Claude yang mendukung gambar; jangan mengasumsikan gambar sudah terbaca.
4. Minta Claude mengerjakan tahap audit dan rencana terlebih dahulu. Tinjau hasil sebelum mengizinkan perubahan kode. Gunakan Git branch baru untuk implementasi setelah persetujuan.

## Hierarki referensi
- `references/01-approved-hero.png`: ilustrasi visual utama yang disetujui pengguna (sumber utama bentuk, komposisi dan material).
- `references/02-exterior-study.png`: studi multiview tambahan, bukan acuan dimensi atau geometri yang presisi. Bila bertentangan dengan referensi utama, ikuti referensi utama dan laporkan perbedaannya.
- `DESIGN_SPEC.md`: batas lingkup dan parameter pemodelan yang diusulkan; bukan spesifikasi bangunan fisik.
- `CLAUDE_TASK.md`: prompt audit dan instruksi pelaksanaan bertahap.

Catatan: logo pada ilustrasi bersifat konseptual. Pakai aset logo resmi AVATAR yang sudah ada di proyek, setelah diverifikasi. Angka 120 x 70 m, 180 x 180 m, dan tinggi 27 m pada studi multiview tidak disahkan; gunakan baseline awal di DESIGN_SPEC.md hanya sebagai usulan kerja. Helipad dan panel surya tidak termasuk lingkup awal.
