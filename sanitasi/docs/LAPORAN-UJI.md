# Laporan pengujian KL1 — 16/17 Desember 2026

Lingkungan: Playwright + Chromium headless (SwiftShader, tanpa GPU). **Angka FPS di sini bukan angka Meta Quest 2.**

| Uji | Hasil |
|---|---|
| Fungsional: alur Assessment lengkap (12/13 objek, 1 salah identifikasi kulkas, 1 rekomendasi salah ban, 1 instrumen salah, pot tidak diperiksa) → evaluasi → 7 intervensi → ukur ulang lux → evaluasi akhir → kirim | Lulus. Skor sementara 73/85, akhir 87/100; komponen sesuai perhitungan manual (identifikasi 30, instrumen 12, pencatatan 9, rekomendasi 22, misi 14). Pot tercatat "belum diperiksa", kulkas "kesalahan identifikasi". Lux kompor sesudah intervensi 148. |
| Guided: penanda 13 objek, petunjuk instrumen, salah → pesan & coba ulang, umpan balik "Tepat" + tombol hazard terkait | Lulus |
| Practice: tanpa penanda, hazard terkunci sampai inspeksi selesai, umpan balik per objek (✓/✗ status, risiko, rekomendasi), lux tanpa vonis | Lulus |
| Explore: status & materi akademik langsung tampil | Lulus |
| Assessment tanpa identitas → halaman "Isi identitas dulu" | Lulus |
| Jeda / kenyamanan (duduk, belok mati), pengaturan tersimpan | Lulus |
| Integrasi: kartu KL1 di bagian baru "Kesehatan Lingkungan"; jumlah kartu 18 → 19; tidak ada kartu lama yang hilang; penomoran modul lain tidak diubah; dibangun di atas commit terbaru `7256652` (Human Journey Fase 5) | Lulus |
| Regresi: index, jantung, sirkulasi, tekanan, respirasi, napas, digesti, hepar, absorpsi, ginjal, endokrin, journey, keperawatan, bankdata, triase (+bus, motor, mobil), gigi, dosen, sanitasi — tanpa error JavaScript | 21/21 lulus |
| Ponsel (emulasi Pixel 7, potret): halaman termuat, panel tablet terbaca, tanpa error | Lulus |
| Kebocoran memori: 5× ulang skenario + nyala/matikan semua lapisan hazard | Stabil 197 geometri / 93 tekstur |
| `vrkit.js` | Tidak diubah |
| Kesiapan WebXR (statis) | Memakai tombol "Masuk VR" vrkit, `local-floor`, kontroler & tombol Keluar VR bawaan; posisi ulang saat sessionstart/sessionend; instrumen menempel di kontroler terakhir yang menekan trigger; stik kanan belok patah; B/Y jeda. **Belum diuji pada headset.** |

## Performa (SwiftShader, per titik teleport)
| Titik | Draw call | Segitiga |
|---|---|---|
| Halaman tengah | 199 | ±201 rb |
| Tempayan/drum | 130 | ±84 rb |
| Dapur pintu | 104 | ±162 rb |
| Dapur kompor | 51 | ±114 rb |
| Lemari/kulkas | 82 | ±30 rb |

Arsitektur statis digabung per material (batching). Target 72 FPS Quest 2 **belum terverifikasi**; titik "halaman tengah" paling berisiko (199 draw call).

## Belum diuji
Quest 2 fisik (FPS, keterbacaan panel, kontroler, kenyamanan, skala benda), Safari iOS, rekap dosen via Google Apps Script (sheetUrl kosong di repo).
