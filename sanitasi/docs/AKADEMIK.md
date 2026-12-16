# Dokumentasi akademik KL1 — Virtual Healthy House Inspection

**Perlu divalidasi dosen Kesehatan Lingkungan sebelum dipakai di kelas.** Semua angka pengukuran adalah data simulasi.

## Prinsip
- Tidak ada standar, ambang batas, atau ketentuan yang dikarang. Satu-satunya nilai numerik yang dipakai untuk menilai adalah pencahayaan minimal 60 lux (R1). Objek lain dinilai kualitatif berdasarkan persyaratan/prinsip resmi (R2–R5).
- Thermohygrometer, pH meter, dan anemometer sengaja belum diaktifkan; standar suhu/kelembapan (R1) dan laju ventilasi (R5) dicatat di sini untuk tahap berikutnya.

## Rujukan
| Kode | Sumber | Dipakai untuk | Status |
|---|---|---|---|
| R1 | Permenkes RI No. 2/2023 (Peraturan Pelaksanaan PP 66/2014 tentang Kesehatan Lingkungan), Lampiran **Tabel 13** "SBMKL Udara Dalam Ruang (Indoor) di Permukiman, Tempat Rekreasi, serta TFU", A. Parameter Fisik: suhu 18–30 °C; **pencahayaan minimal 60 lux** (tergantung penggunaan ruang); kelembapan 40–60 %Rh; PM2,5 25 µg/m³ (24 jam). https://jdih.kemkes.go.id/common/dokumen/2023permenkes002.pdf | Lux meter: titik ukur meja kompor (35 → 148 lux simulasi) dan meja kerja (212 lux). | PP 66/2014 dicabut oleh PP 28/2024. Permenkes 3/2026 (Penanggulangan Penyakit) Pasal 98 huruf dd menyatakan Permenkes 2/2023 tetap berlaku sepanjang tidak bertentangan; sumber sekunder menyebut sebagian pasal dicabut kecuali Pasal 12, 21, 23, 29, 32, 39, 45 beserta lampiran. **Dosen perlu mencocokkan status pasal di JDIH Kemenkes.** |
| R2 | Surat Edaran Menkes No. PM.01.11/MENKES/591/2016 (8 Nov 2016) tentang PSN 3M Plus & Gerakan 1 Rumah 1 Jumantik: menguras, menutup rapat TPA, mendaur ulang barang bekas; Plus: larvasida, ikan pemakan jentik, kelambu, pengaturan cahaya & ventilasi, dll. https://kemkes.go.id/eng/kemenkes-keluarkan-surat-edaran-pemberantasan-sarang-nyamuk-3m-plus-dan-gerakan-1-rumah-1-jumantik | Tempayan, drum, ban bekas, pot. | Berlaku (belum ditemukan pencabutan). |
| R3 | WHO. *Five Keys to Safer Food Manual*. 2006. ISBN 978 92 4 159463 9. https://who.int/publications/i/item/9789241594639 — keep clean; separate raw and cooked; keep food at safe temperatures (≤2 jam di suhu ruang, simpan dingin sebaiknya <5 °C). | Lauk terbuka, talenan, kulkas, bak cuci, lemari. | Pedoman internasional, bukan regulasi nasional. |
| R4 | Permenkes 2/2023: SBMKL vektor & binatang pembawa penyakit = jenis, kepadatan, habitat perkembangbiakan; persyaratan = kondisi lingkungan yang tidak memungkinkan berkembangnya vektor & binatang pembawa penyakit. | Genangan, ban, kotoran tikus. | Lihat R1. Angka Bebas Jentik/indeks larva **tidak** dipakai karena tabelnya belum terverifikasi dari teks resmi. |
| R5 | Permenkes 2/2023, Lampiran udara dalam ruang: ventilasi alami luas minimal 10–20% luas lantai atau ventilasi buatan; laju ventilasi 0,15–0,25 m/detik. | Jendela samping terhalang (kualitatif). | Kutipan dari pembacaan mesin PDF resmi; dosen wajib mencocokkan bunyi & halaman. |

## Objek skenario (13: 5 normal, 8 temuan)
| Zona | Objek | Status | Instrumen | Dasar |
|---|---|---|---|---|
| Halaman | Tempayan tanah liat terbuka, jentik positif | Temuan | Magnifier | R2, R4 |
| Halaman | Drum plastik bertutup, dikuras 4 hari lalu | Normal | Magnifier | R2 |
| Halaman | Ban bekas berisi air hujan, jentik & pupa | Temuan | Magnifier | R2, R4 |
| Halaman | Genangan di cekungan tanah, jentik | Temuan | Magnifier | R4 |
| Halaman | Pot tanaman, tatakan kering | Normal | Magnifier | R2 |
| Dapur | Lauk matang terbuka ± 5 jam, dihinggapi lalat | Temuan | – | R3 |
| Dapur | Talenan & pisau sama untuk ayam mentah dan lalapan | Temuan | – | R3 |
| Dapur | Kulkas: wadah tertutup, mentah di rak bawah | Normal | – | R3 |
| Dapur | Jendela samping terhalang kardus | Temuan | – | R5 |
| Dapur | Titik ukur meja kompor: 35 lux (simulasi) | Temuan | Lux meter | R1 |
| Dapur | Titik ukur meja kerja: 212 lux (simulasi) | Normal | Lux meter | R1 |
| Dapur | Kotoran tikus & karung beras tergigit di bawah lemari | Temuan | Magnifier | R4, R3 |
| Dapur | Bak cuci: air mengalir, sabun, bersih | Normal | – | R3 |

## Penyederhanaan & keterbatasan
- Angka lux adalah data skenario, tidak dihitung dari pencahayaan 3D. Pengukuran nyata memakai metode titik ukur yang ditetapkan; di sini satu titik per area.
- Jentik digambarkan sebagai titik bergerak; spesies tidak ditentukan.
- Invisible Hazard adalah ilustrasi kualitatif (lihat teks keterbatasan di setiap lapisan): bukan peta kepadatan vektor, bukan simulasi CFD aliran udara, bukan uji kualitas air, bukan hitungan mikroba.
- Rumah, kondisi, dan penghuni fiktif.
