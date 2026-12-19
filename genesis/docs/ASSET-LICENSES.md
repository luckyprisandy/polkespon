# AVATAR GENESIS — Aset & lisensi

## Ringkasan
Semua model 3D GENESIS G01–G08 **dibuat dari kode (prosedural)** di `genesis/gn-bio.js` dan `genesis/journey-0N-*/gNN-scenes.js`. Tidak ada aset eksternal baru, tidak ada pembelian, tidak ada unduhan.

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
Seluruh journey kini memakai model prosedural yang dinyatakan skematis di layar. Bila ingin meningkatkan realisme, kandidat berikut perlu dicek lisensinya dulu (tidak ada yang dibeli atau diunduh):
| Kebutuhan | Journey | Opsi |
|---|---|---|
| Embrio bertahap hasil rekonstruksi | G03 | 3D Atlas of Human Embryology (de Bakker dkk. 2016) — cek lisensi |
| Janin per usia hasil pemindaian | G04 | Repositori akademik berlisensi terbuka |
| Panggul wanita anatomis | G07 | Turunan BodyParts3D/Z-Anatomy versi wanita — cek lisensi |
Akses jaringan sesi ini dibatasi (Sketchfab, NIH 3D, dsb. tidak dapat diakses langsung). Pengunduhan model berlisensi terbuka lewat laptop pemilik proyek menunggu persetujuan. Tidak ada aset berbayar yang dibeli.
