# Dokumentasi akademik & lisensi — The Blood Odyssey (vertical slice)

> Semua materi wajib ditinjau dan divalidasi dosen sebelum dipakai resmi. AVATAR adalah media pembelajaran, bukan alat diagnosis atau pengambilan keputusan klinis.

## Rujukan (kode di aplikasi)
- R1 OpenStax Anatomy & Physiology 2e (Betts dkk., 2022), Bab 18 Darah — eritrosit bikonkaf 7–8 µm, tanpa inti/mitokondria, umur ±120 hari, 4 O₂ per Hb, plasma ±55%, neutrofil 50–70%, trombosit fragmen megakariosit.
- R2 OpenStax A&P 2e, Bab 19 Jantung — katup, siklus jantung, S1/S2, durasi fase pada 75/menit.
- R3 OpenStax A&P 2e, Bab 20 Pembuluh darah — venula ±8–100 µm, kapiler 5–10 µm, sirkulasi pulmonal/sistemik.
- R4 OpenStax A&P 2e, Bab 22 (22.1, 22.4, 22.5) — membran respirasi ±0,5 µm, sel tipe I ±97% permukaan, PO₂/PCO₂ (104/40 alveolus; 40/45 darah datang), 98,5% O₂ terikat Hb, transport CO₂ (70/20/7–10%).
- R5 Hall JE, Hall ME. Guyton and Hall Textbook of Medical Physiology, ed. 14 (2021) — 1,34 mL O₂/g Hb; tekanan sistolik VKa ±25 vs VKi ±120 mmHg; SvO₂ ±75%.
- R6 West JB, Luks AM. West's Respiratory Physiology: The Essentials, ed. 11 (2020) — waktu lintas kapiler ±0,75 s, PO₂ setara alveolus dalam ±1/3 pertama.
- R7 Evans E, Fung YC. Improved measurements of the erythrocyte geometry. Microvasc Res. 1972;4:335-347 — persamaan bentuk eritrosit.
- R8 BodyParts3D © DBCLS (Mitsuhashi N dkk., Nucleic Acids Res. 2009;37:D782-5).

Nomor halaman/subbab belum dicocokkan satu per satu: **mohon dosen memverifikasi angka terhadap edisi yang dipakai di kampus.**

## Persamaan
CaO₂-bound (mL O₂/dL) = 1,34 × Hb (g/dL) × SaO₂ (fraksi). Tidak memasukkan O₂ terlarut (0,003 × PaO₂). Sebagian buku memakai 1,36–1,39; 1,34 dipilih mengikuti R5.

## Asumsi & penyederhanaan
- Skala: 1 m virtual ≈ 10 µm (×100.000) di scene 02 dan 04; jantung ±19×.
- Jumlah sel/molekul jauh lebih sedikit dari kenyataan; kecepatan aliran sangat diperlambat; profil kecepatan parabola (laminar) hanya kualitatif.
- Model jantung = cetakan rongga (volume darah), bukan dinding otot. Vena kava inferior tidak ada di model → tabung skematis. Kontraksi = skala rongga; katup terbuka = daun mengecil (skematis).
- Siklus jantung: pada 75/menit sistol atrium 0,10 s, kontraksi isovolumetrik 0,05 s, ejeksi 0,22 s, relaksasi isovolumetrik 0,06 s, sisanya pengisian. Pada HR lain, interval sistolik diskalakan √(T/0,8) (perkiraan; diastol memendek lebih banyak).
- Saturasi sepanjang kapiler paru: SvO₂ + (SaO₂ − SvO₂)(1 − e^(−x/λ)), mencapai ±95% kenaikan di sepertiga pertama (kualitatif, sesuai R6).
- Warna: darah miskin O₂ merah gelap (default). "Warna konvensi" biru tersedia sebagai opsi dan diberi keterangan. Inti leukosit ungu = konvensi pewarnaan. Molekul memakai warna CPK.
- Bunyi S1/S2 disintesis (bukan rekaman auskultasi).

## Aset & lisensi
| Aset | Sumber | Lisensi |
|---|---|---|
| Model jantung, sirkulasi, respirasi, digesti, endokrin, urogenital (`bp3d-*.glb`) | Bank Data Model 3D AVATAR ← BodyParts3D, DBCLS | CC BY 4.0 menurut situs; **dokumen konteks proyek menulis CC BY-SA — perlu dipastikan** |
| Sel darah, pembuluh, alveolus, molekul, hemoglobin, tekstur, hologram, portal | Dibuat prosedural oleh kode modul ini | Milik proyek |
| Audio (ambient, S1/S2, bunyi umpan balik) | Disintesis WebAudio | Milik proyek |
| `img/m-journey.png` | Tangkapan layar Scene 02 | Milik proyek |
| three.js r128 | mrdoob/three.js | MIT |
Tidak ada aset berbayar atau unduhan pihak ketiga baru.
