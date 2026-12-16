# Dasar penilaian (Assessment Engine KL1)

Skor latihan 0–100. **Bukan sertifikasi kompetensi dan bukan hasil inspeksi sanitasi resmi.** Bobot adalah usulan pengembang dan perlu disetujui dosen (ubah di `KL.WEIGHTS`, `kl-engine.js`).

| Komponen | Bobot | Cara hitung |
|---|---|---|
| Ketepatan identifikasi risiko | 35 | Per objek (13): objek normal dicatat "memenuhi syarat" = 1; objek bermasalah dicatat "temuan" = 0,5 + jenis risiko tepat = 0,5. Jumlah ÷ 13 × 35. |
| Pemilihan instrumen | 15 | Objek yang memerlukan instrumen (8) diperiksa dengan instrumen yang tepat **sebelum** statusnya dicatat ÷ 8, dikurangi 0,05 per penggunaan instrumen yang tidak sesuai (minimal 0). |
| Ketepatan pencatatan hasil | 10 | Objek berinstrumen yang hasil ukurnya **disimpan ke tablet** dan statusnya konsisten dengan hasil (mis. 35 lux < 60 lux → temuan) ÷ 8. |
| Ketepatan rekomendasi | 25 | Temuan (8) yang dicatat temuan dengan rekomendasi tepat ÷ 8. |
| Penyelesaian misi | 15 | 10 × (objek diperiksa ÷ 13) + 5 × (intervensi diselesaikan ÷ 7). |

Dilaporkan terpisah (sudah menurunkan skor di atas): **temuan terlewat** (objek bermasalah tidak dicatat temuan, termasuk yang tidak diperiksa), **kesalahan identifikasi** (objek normal dicatat temuan), **instrumen tidak sesuai** (jumlah kali).

- Guided & Practice memakai jawaban **percobaan pertama**; Guided memberi kesempatan mencoba ulang tetapi tidak mengubah nilai.
- Explore tidak dinilai dan tidak dikirim.
- Rekaman ke rekap dosen: `modul = kl1-sanitation-explorer/kl1-rumah`, `jawaban` per objek (B/S/-). Rincian komponen, objek terlewat, dan salah identifikasi tersimpan di `localStorage.kl_reports`.
