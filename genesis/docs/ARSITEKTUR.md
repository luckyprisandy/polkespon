# AVATAR GENESIS (Modul KB1) — Arsitektur

Versi 0.2.0 (G01–G08) · cabang `genesis` dari `main` ff799dc · three.js r128 + WebXR + `vrkit.js` (tidak diubah) + inti Human Journey.

## Keputusan utama
- **Tidak ada mesin VR kedua.** GENESIS memakai `journey/hj-core.js` (scene manager, fade, teleport, kenyamanan, belok patah, audio, narasi, misi/penilaian 4 mode, laporan, FPS) dan `journey/hj-bio.js` (tekstur, panel teks, hologram, portal) apa adanya.
- Satu-satunya perubahan pada berkas lama: `hj-core.js` kini menerima konfigurasi `HJ.init(cfg)` (id modul, judul, nama pusat, awalan kode nilai, judul laporan, kunci penyimpanan laporan). Nilai bawaan = Human Journey, sehingga `journey.html` tetap memanggil `HJ.init()` tanpa perubahan. Diuji ulang: semua scene Human Journey termuat, nilai tetap tercatat sebagai `m12-human-journey/J01`.
- Panel kendali GENESIS menggantikan panel fisiologi Human Journey lewat kait `HJ.pageViews.control` yang memang sudah ada di inti.

## Berkas
| Berkas | Isi |
|---|---|
| `genesis.html` | Halaman modul; memuat three, GLTFLoader, meshopt, config, vrkit, hj-bio, hj-core, lalu berkas GENESIS. `?scene=<id>` membuka scene langsung (uji/dosen). |
| `genesis/gn-bio.js` | Geometri prosedural: saluran reproduksi wanita skematis (penuh & penampang), oosit sekunder (penuh & penampang), spermatozoa (bagian terpisah & instanced), material flagel (gelombang di shader), tahap awal (oosit → blastokista). |
| `genesis/gn-catalog.js` | Daftar rujukan `HJ.GN_REFS` (R1–R28), katalog dasar 8 journey, smart hotspot anatomi reproduksi, data rak tahap awal. |
| `genesis/gn-kit.js` | Kit scene bersama G02–G08: pabrik `HJ.gnScene`, `HJ.gnJourney`, `HJ.gnAddInfo`, `HJ.gnStepper` (tween per tahap mengikuti Jeda & kecepatan), `HJ.gnFlow` (partikel di sepanjang kurva), `HJ.gnVessel`, `HJ.gnBoard` (panel kanvas), `HJ.gnMat/gnGlass`. |
| `genesis/gn-center.js` | GENESIS Center (lab, hologram reproduksi interaktif, rak perkembangan, konsol Pregnancy Time Machine, 8 kartu, portal), Scene 01 Mission Briefing, layar Laporan, GENESIS Control Center, `HJ.gnSceneUI` (UI scene bersama), `HJ.gnHighlighter`, `HJ.gnMarkers`. |
| `genesis/journey-01-beginning/g01-content.js` | Konten akademik G01: briefing, 25 hotspot, 18 tahap animasi, 25 checkpoint. |
| `genesis/journey-01-beginning/g01-scenes.js` | Scene 02 ovulasi, 03 ampula mikroskopis, 04 interaksi spermatozoa–oosit, 05 pembentukan zigot, 06 knowledge checkpoint. |
| `genesis/journey-02-implantation/` … `journey-08-breath/` | Per journey: `gNN-content.js` (briefing, smart hotspot, tahapan, misi) dan `gNN-scenes.js` (model prosedural + scene). Model yang dipakai ulang diekspor ke `GNBio`: `blastocyst`, `zonaCut`, `embryo(cs)`, `fetus(w)`, `pregnancy(w)`, `placenta`, `circuit`, `pelvis`, `fetalHead`, `alveoli`. |
| `img/m-genesis.png` | Thumbnail kartu beranda. |
| `index.html` | Bagian baru "Kebidanan" berisi kartu Modul KB1. Dibuat dari `index.html` lokal (sudah berisi perubahan hero & kredit yang belum diunggah). |

## Pola scene
`HJ.registerScene(id,{journey:'G01',title,build(ctx)})`. `build` mengembalikan `{spawn, ambient, place, status(), view(), onPick(), update(dt,simDt,t), highlight(), viewpoints}`. Objek yang didaftarkan lewat `ctx.add/ctx.pick/ctx.label` otomatis dibuang (geometry/material/texture) saat pindah scene.
`HJ.gnSceneUI(ctx,{steps,tasks,onStep,onMission,next,extra})` memberi panel standar: tahap animasi (‹ Tahap / ↺ Ulang tahap / Tahap ›), misi terbuka setelah semua tahap dilihat, titik pandang, lanjut scene.

## Pola scene G02–G08 (`HJ.gnScene`)
```
HJ.gnScene({id, journey, n, title, place, ambient, lab?, stage?, intro, steps:'kunci', next, build(ctx, A){
  // A.pk(mesh,'prefiks:kunci_info',prio) · A.L(label) · A.D(label dinamis, kondisi) · A.add(obj)
  return {targets(i), rate, vps, missionStep, onStep(i), extra(), update(c,dt,sdt,t)} }})
```
Panggung → model prosedural → tahapan animasi (stepper) → misi 4 mode → smart hotspot → titik pandang teleport. Pengguna selalu stasioner; semua gerak pada objek. Label disembunyikan otomatis saat misi identifikasi di Practice/Assessment.

## Menambah atau mengubah journey
1. Konten di `gNN-content.js`; panggil `HJ.gnJourney('GNN',{brief,tasks,steps,...})` — status, entry, briefing & laporan terdaftar otomatis.
2. Scene di `gNN-scenes.js` memakai `HJ.gnScene`.
3. Tambah dua `<script>` di `genesis.html` (setelah `gn-kit.js`). Inti tidak disalin.
4. Wajib: rujukan untuk setiap klaim, uji 4 mode, uji keterjangkauan target ketuk, uji kebocoran memori, uji Quest 2 fisik.

## Kode modul & nilai
- Kode **KB1** (Kebidanan 1). Kode yang sudah dipakai di situs: 1–10, 12, D1, G1 (Gigi), GD1, KL1, P, T. "G01–G08" hanya nama journey di dalam GENESIS.
- Nilai dikirim lewat `VRKit.submit` dengan `modul:"kb1-genesis/GNN"` (G01–G08), judul `GENESIS · GNN <nama>`, dan disalin ke `localStorage.gn_reports`. Tidak ada data pribadi baru atau analitik eksternal.
