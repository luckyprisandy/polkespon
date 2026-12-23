# AVATAR GENESIS — Aset & lisensi

## Ringkasan
Sebagian besar model 3D GENESIS G01–G08 **dibuat dari kode (prosedural)** di `genesis/gn-bio.js`, `genesis/gn-sdf.js`, dan `genesis/journey-0N-*/gNN-scenes.js`.
Sejak 23 Desember 2026 ada tiga model eksternal berlisensi terbuka (tabel di bawah). Tidak ada pembelian.

## Aset eksternal (CC BY 4.0)
Sumber: **Human Reference Atlas — HuBMAP CCF 3D Reference Object Library** (github.com/hubmapconsortium/ccf-3d-reference-object-library), lisensi **Creative Commons Attribution 4.0 International** (berkas LICENSE di repositori tersebut). Diunduh dari GitHub pada 23 Des 2026.
Perubahan oleh AVATAR: disederhanakan dengan gltf-transform + meshoptimizer (simplify), bagian tertentu dibuang, diubah ke satuan cm, diputar/digeser ke kerangka scene. Kredit ditampilkan di teks pembuka scene.

| Berkas di situs | Asal | Isi yang dipakai | Segitiga (asli → dipakai) | Dipakai di |
|---|---|---|---|---|
| `hra-panggul-wanita.glb` | `VH_Female/v1.2/VH_F_Pelvis.glb` (Visible Human Female) | sakrum, koksigis, os coxae (ilium, iskium, pubis) — tulang kompakta saja | ±87 rb → ±20 rb | G07 Scene 02, 04, 06 |
| `hra-plasenta.glb` | `VH_Female/v1.2/VH_F_Placenta.glb` | lempeng korion, lempeng basal, pembuluh korion (amnion dibuang; tali pusat tetap skematis) | ±188 rb → ±26 rb | G05 Scene 02, 06 |
| `hra-jantung.glb` | `VH_Female/v1.2/VH_F_Heart.glb` (jantung **dewasa**) | 4 ruang jantung, septum interventrikular, katup (otot papilaris dibuang) | ±86 rb → ±19 rb | G06 & G08 (skema sirkulasi) |

Catatan akademik:
- Panggul berasal dari satu individu (Visible Human Female); bidang panggul, spina iskiadika, dan sumbu Carus di G07 diukur ulang pada model ini. Ukuran: konjugata vera ±11,6 cm, jarak interspina ±10 cm.
- Jantung adalah bentuk **dewasa**; dipakai hanya sebagai ruang jantung pada skema sirkulasi janin. Foramen ovale, duktus arteriosus, dan pembuluh besar tetap skematis. Perlu disebut saat validasi dosen.
- Bila GLB gagal dimuat, model prosedural tampil sebagai cadangan.

| Aset | Sumber | Lisensi | Catatan |
|---|---|---|---|
| Saluran reproduksi wanita (ovarium, fimbria, tuba, uterus, endometrium, serviks, vagina, lig. ovarii) | Prosedural (lathe, tabung variabel) | Bagian dari kode AVATAR | **Skematis**, ukuran rujukan; bukan hasil pemindaian. Ditulis di layar. |
| Ovarium rinci, folikel, korpus luteum (Scene 02) | Prosedural | idem | Skematis. |
| Oosit sekunder, zona pellucida, korona radiata, badan polar, gelendong, granula korteks, pronukleus | Prosedural | idem | Ukuran relatif mengikuti rujukan (lihat AKADEMIK.md). |
| Spermatozoa | Prosedural | idem | Proporsi kepala/akrosom/bagian tengah/ekor mengikuti WHO 2021. |
| Epitel tuba & silia | Prosedural + tekstur kanvas | idem | |
| Tekstur, panel, suara ambient | Kanvas & WebAudio (sintetis) | idem | Suara ambient = representasi, bukan rekaman. |
| Zigot→blastokista, endometrium & trofoblas (G02) | Prosedural | idem | Skematis; jumlah sel dikurangi. |
| Diskus embrionik, gastrulasi, neurulasi, embrio CS10–CS23 (G03) | Prosedural | idem | **Skematis, bukan hasil pemindaian**; CRL mengikuti tabel Carnegie. |
| Janin 8–40 minggu, uterus hamil penampang, lapisan dinding (G04) | Prosedural (satu model diubah proporsi per minggu) | idem | Ukuran dari rentang INTERGROWTH-21st/WHO; bentuk skematis. |
| Plasenta, vili, tali pusat (G05) | Prosedural | idem | Skematis. |
| Sirkuit sirkulasi janin (G06, G08) | Prosedural (tabung + partikel) | idem | Skema sirkuit, bukan anatomi jantung. |
| Panggul wanita, kepala janin aterm, serviks (G07) | Prosedural | idem | Skematis; diameter mengikuti rujukan Williams. |
| Alveoli, bayi baru lahir, ruang bersalin (G08) | Prosedural | idem | Skematis. |
| Kulit menyatu janin, bayi baru lahir, kepala & badan janin aterm, embrio CS10–CS23, tulang panggul (sakrum, os coxae) | Prosedural: signed distance field + surface nets (`genesis/gn-sdf.js`) | idem | Tahap realisme 19 Des 2026. Bentuk organik buatan sendiri, **bukan hasil pemindaian**; tetap skematis. |
| Plasenta aterm (permukaan fetal berpembuluh bercabang, permukaan maternal berkotiledon pola Voronoi) | Prosedural (`g05-scenes.js`) | idem | Bentuk & jumlah kotiledon perkiraan (±18). |
| Thumbnail `img/m-genesis.png` | Tangkapan layar Scene 03 | idem | |

## Audit Bank Data Model 3D (BodyParts3D © DBCLS, CC BY 4.0 menurut situs)
- `bp3d-urogenital.glb` berasal dari tubuh **pria** (prostat, pembuluh testikularis). Tidak ada organ reproduksi wanita.
- Tulang panggul ada, tetapi panggul pria; **tidak dipakai** untuk GENESIS karena bentuk panggul wanita berbeda (penting untuk G07).
- Tidak ada model embrio, janin, uterus hamil, plasenta, tali pusat, jantung janin, atau bayi baru lahir.
- Catatan lama tetap terbuka: situs menulis BodyParts3D CC BY 4.0, dokumen lain menulis CC BY-SA; perlu satu sumber resmi.

## Kebutuhan aset berikutnya (opsional, belum diperoleh)
Panggul, plasenta, dan ruang jantung sudah memakai model HRA (lihat atas). Yang masih prosedural:
| Kebutuhan | Journey | Opsi |
|---|---|---|
| Embrio bertahap hasil rekonstruksi | G03 | 3D Atlas of Human Embryology (de Bakker dkk. 2016) — cek lisensi, situs tidak terjangkau dari sesi ini |
| Janin per usia hasil pemindaian | G04, G07 | Belum ditemukan sumber berlisensi terbuka |
| Jantung janin (dengan foramen ovale & duktus) | G06 | Belum ditemukan sumber berlisensi terbuka |
| Ovarium, tuba, uterus | G01 | HRA punya VH_F_Ovary/Fallopian_Tube/Uterus (CC BY 4.0); belum dipakai karena G01 memakai potongan penampang & animasi fimbria pada model prosedural |
NIH 3D dan Sketchfab tidak terjangkau dari sesi ini; laptop pemilik proyek diizinkan untuk unduhan, tetapi sedang tidak aktif. Tidak ada aset berbayar yang dibeli.
