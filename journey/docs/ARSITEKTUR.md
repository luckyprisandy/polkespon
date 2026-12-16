# AVATAR Human Journey (Modul 12) — Arsitektur

Versi: 0.1.0 vertical slice · berbasis `main` 602a470 · three.js r128 + `vrkit.js` (tidak diubah)

## Berkas
| Berkas | Isi |
|---|---|
| `journey.html` | Halaman modul. Memuat three.js, GLTFLoader, meshopt, config, vrkit, lalu skrip Human Journey. `?scene=<id>` membuka scene langsung (untuk uji/dosen). |
| `journey/hj-bio.js` | Geometri & material biologis prosedural: eritrosit (profil Evans & Fung 1972), leukosit, trombosit, molekul O₂/CO₂, tekstur endotel/jaringan, shader hologram & portal, panel teks. |
| `journey/hj-core.js` | Inti: scene manager (fade, build/dispose), penempatan stasioner + teleport, kenyamanan, kualitas, audio WebAudio (ambient, S1/S2 posisional HRTF), narasi (speechSynthesis id-ID bila ada), mesin misi/checkpoint, empat mode belajar, Physiology Control Center, peta, laporan, pengukur FPS. |
| `journey/hj-journeys.js` | Katalog 8 journey + daftar sistem tubuh hologram. |
| `journey/hj-center.js` | Human Journey Center (hub), Scene 01 Mission Briefing, layar Laporan. |
| `journey/j01-blood/bo-content.js` | Konten akademik J01: teks hotspot, misi & checkpoint, rujukan. |
| `journey/j01-blood/bo-scenes.js` | Scene 02 vena kecil, 03 jantung kanan, 04 kapiler paru. |

## Cara kerja
- `HJ.init()` memanggil `VRKit.create({world:true, env:false, ...})` dengan satu mode vrkit `hj`. Semua panel, VR, kontroler, tombol Keluar VR, identitas, dan pengiriman nilai (`VRKit.submit`) memakai vrkit apa adanya.
- Scene = objek `{journey,title,build(ctx)}` yang didaftarkan lewat `HJ.registerScene(id, def)`. `build` mengembalikan `{spawn, ambient, place, status(), view(), onPick(), update(dt, simDt, t), highlight(), viewpoints, dispose?}`.
- `ctx.pick(mesh,key)`, `ctx.label(...)`, `ctx.add(...)` mendaftarkan objek agar otomatis dibuang (geometry/material/texture `dispose()`, pick dilepas) saat pindah scene.
- Waktu simulasi `simDt = dt × kecepatan animasi` (parameter visual) dan berhenti saat Jeda. Parameter fisiologi (`HJ.phys`) terpisah dari parameter visual (`HJ.vis`).
- Misi: tipe `info | mcq | pick | dir | seq`. `opts[0]` MCQ selalu jawaban benar (diacak saat tampil). Skor = benar pada percobaan pertama ÷ total. Explore tanpa misi; Guided dengan petunjuk, sorotan target, label, dan coba ulang; Practice umpan balik per soal; Assessment tanpa umpan balik & label disembunyikan, pembahasan di laporan.
- Laporan dikirim lewat `VRKit.submit` (modul `m12-human-journey/J01`) dan disalin ke `localStorage.hj_reports`.

## Panduan membangun Journey 02–08
1. Buat folder `journey/j0X-nama/` berisi `content.js` (teks, misi, rujukan) dan `scenes.js` (`HJ.registerScene('j0X-...', {journey:'J0X', ...})`).
2. Di `hj-journeys.js` ubah `status:'available'`, isi `entry` dan `scenes[]`.
3. Tambahkan dua `<script>` di `journey.html`. Inti tidak perlu disalin atau diubah.
4. Pakai ulang `HJBio` (sel, molekul, tekstur), `HJ.startTasks`, `HJ.audio`, `HJ.setLights`.
5. Wajib: rujukan untuk setiap klaim, uji alur 4 mode, uji kebocoran (putar scene berkali-kali, `renderer.info.memory` harus stabil), uji di Quest fisik.
