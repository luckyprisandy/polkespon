# AVATAR Sanitation Explorer (KL1) — Arsitektur

Versi 0.1.0 vertical slice · dibangun di atas `main` 7256652 · three.js r128 + `vrkit.js` (**tidak diubah**).

## Berkas
| Berkas | Isi |
|---|---|
| `sanitasi.html` | Halaman modul. `?mode=guided&start=1` langsung memulai mode; `?spot=N` membuka titik teleport ke-N (untuk uji/dosen). |
| `sanitasi/kl-engine.js` | **Inspection Engine** yang bisa dipakai ulang skenario KL1–KL8: Inspection Tablet (panel vrkit), 4 mode belajar, alur catat status → risiko → rekomendasi, instrumen virtual (hasil dari data skenario), Assessment Engine, intervensi sebelum–sesudah, Invisible Hazard Mode, kenyamanan VR (stasioner/duduk, teleport + fade, snap turn, reset arah, jeda B/Y/Esc), pengukur FPS, pengiriman nilai (`VRKit.submit`). |
| `sanitasi/kl1-rumah/kl1-data.js` | Data skenario KL1: rujukan resmi, standar, instrumen, 6 zona (2 aktif), 13 objek inspeksi, 5 lapisan hazard. Tidak ada kode 3D. |
| `sanitasi/kl1-rumah/kl1-world.js` | Dunia 3D: rumah sederhana permukiman (atap genteng, dinding plester, dapur keramik), halaman, tetangga, objek inspeksi + proksi klik, titik teleport, lapisan hazard, model instrumen, efek intervensi. |
| `sanitasi/aset/model/*.glb` | 20 model Poly Haven (CC0), meshopt, tekstur ≤1024 px. |
| `sanitasi/aset/tekstur/*.jpg` | 10 tekstur Poly Haven (CC0), diffuse + normal 512 px. |
| `img/m-sanitasi.png` | Gambar kartu beranda (render scene). |
| `index.html` | Bagian baru "Kesehatan Lingkungan" (id `kesling`) dengan kartu KL1, sebelum "Ruang Bersama". Kartu lain tidak diubah. |

## Cara kerja
- `KL.init(id)` → `VRKit.create({world:true, env:false, ...})` dengan satu mode vrkit `kl`. Panel vrkit = Inspection Tablet.
- Skenario = `KL.registerScenario(data)` + `KL.registerWorld(id, builder)`. Builder mengembalikan `{spots, objects:{id:{anchor,proxy}}, walkable(x,z), hazards:{layerId:Group}, tools:{lux,kaca}, toolDisplay, applyFix(id,on), reset(), update(dt,t), viewOf(id), blip}`.
- Objek inspeksi diklik lewat proksi tak terlihat (`o:<id>`), sehingga model yang dimuat async tidak memengaruhi interaksi; label nama muncul saat disorot (sama untuk objek normal & bermasalah).
- Instrumen: `reading[tool]` di data objek. Instrumen tanpa data untuk objek tersebut = "tidak sesuai" (dihitung). Setelah intervensi, `readingAfter` dipakai; objek `linked` (titik lux kompor ↔ jendela) ikut berubah.
- Mode: Explore (status & materi langsung terbuka, tanpa nilai) · Guided (penanda objek belum diperiksa, petunjuk instrumen, coba ulang, hazard kapan saja) · Practice (tanpa penanda; umpan balik per objek; hazard setelah inspeksi) · Assessment (tanpa penanda/umpan balik/hazard sampai inspeksi selesai; catatan bisa diubah; wajib identitas).
- Fase sesi: `inspect` → `eval` (skor sementara, pembahasan, hazard terbuka) → `interv` → `final` (skor 100, kirim ke rekap dosen, salinan di `localStorage.kl_reports`).

## Menambah skenario/zona (KL2–KL8 atau zona 3–6)
1. Tambah objek di `kl1-data.js` (atau buat `sanitasi/klX-.../klX-data.js`): `zone`, `cond`, `normal`, `needs`, `reading`, `risk.opts`/`action.opts` (opsi [0] = tepat), `refs`, `hazard`, `interv`.
2. Bangun geometrinya di world builder lalu panggil `inspect(id, x,y,z, w,h,d)`; tambahkan efek di `applyFix`.
3. Ubah `available:true` pada zona/instrumen. Instrumen baru butuh: entri `INSTRUMENTS`, standar bersumber resmi di `STANDARDS`, model di `tools`, dan `measText` di engine bila angkanya perlu satuan khusus.
4. Wajib: rujukan resmi untuk setiap standar, uji 4 mode, uji memori, uji Quest fisik.
