---
source_slug: matematika-barisan-deret-fase-e
part: 7
part_title: Aplikasi Barisan dan Deret dalam Kehidupan — Keuangan, Pertumbuhan, dan Anuitas
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 7: Aplikasi Barisan dan Deret dalam Kehidupan — Keuangan, Pertumbuhan, dan Anuitas"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Aplikasi Barisan dan Deret dalam Kehidupan — Keuangan, Pertumbuhan, dan Anuitas

## Tujuan Bagian

Setelah mempelajari ini, kamu akan:
- Menerapkan konsep barisan aritmetika untuk bunga tunggal dan cicilan flat.
- Menerapkan konsep barisan geometri untuk bunga majemuk dan pertumbuhan populasi.
- Memahami perbedaan mendasar antara bunga tunggal (linear) dan bunga majemuk (eksponensial).
- Menghitung total cicilan dengan anuitas dan sisa pinjaman.

## Konsep Mendalam: Matematika di Balik Uang dan Pertumbuhan

### Bunga Tunggal — Model Aritmetika Sederhana

**Bunga tunggal** adalah bunga yang dihitung setiap periode hanya dari modal awal. Bunga periode 1 = bunga periode 2 = … = tetap semua.

Misal: modal M₀ = Rp1.000.000, suku bunga i = 10% per tahun.

- Tahun 1: bunga = 10% × 1.000.000 = 100.000. Saldo = 1.100.000.
- Tahun 2: bunga = 10% × 1.000.000 = 100.000 lagi. Saldo = 1.200.000.
- Tahun 3: bunga = 10% × 1.000.000 = 100.000 lagi. Saldo = 1.300.000.

Pola saldo: 1.000.000, 1.100.000, 1.200.000, 1.300.000, …

Ini **barisan aritmetika**! a = M₀, b = M₀ · i. Rumus saldo setelah t tahun:
Mₜ = M₀ + M₀ · i · t = M₀(1 + i · t).

### Bunga Majemuk — Model Geometri yang Kuat

**Bunga majemuk** berbeda — bunga periode sebelumnya ikut berbunga di periode berikutnya. Inilah yang disebut "bunga berbunga".

Contoh yang sama: modal M₀ = Rp1.000.000, i = 10% per tahun.

- Tahun 1: bunga = 10% × 1.000.000 = 100.000. Saldo = 1.100.000.
- Tahun 2: bunga = 10% × 1.100.000 = 110.000. Saldo = 1.210.000.
- Tahun 3: bunga = 10% × 1.210.000 = 121.000. Saldo = 1.331.000.

Pola saldo: 1.000.000, 1.100.000, 1.210.000, 1.331.000, …

Ini **barisan geometri**! a = M₀, r = (1 + i). Rumus:
Mₜ = M₀ · (1 + i)ᵗ.

### Bunga Tunggal vs Majemuk — Perbandingan Nyata

Perhatikan perbedaan setelah 20 tahun:

| Tahun | Tunggal (M₀ = 1jt, i = 10%) | Majemuk (M₀ = 1jt, i = 10%) |
| --- | --- | --- |
| 1 | Rp1.100.000 | Rp1.100.000 |
| 5 | Rp1.500.000 | Rp1.610.510 |
| 10 | Rp2.000.000 | Rp2.593.742 |
| 20 | Rp3.000.000 | Rp6.727.500 |

Sama-sama 10% per tahun. Tapi setelah 20 tahun, bunga majemuk menghasilkan lebih dari **dua kali lipat** bunga tunggal. Semakin lama, perbedaannya semakin dramatis. Inilah kekuatan pertumbuhan eksponensial — dan kenapa investor selalu memilih bunga majemuk.

### Aturan 72: Trik Cepat Berapa Lama Investasi Berlipat Ganda

Ada trik praktis: untuk memperkirakan waktu yang dibutuhkan agar investasi berlipat ganda, bagi 72 dengan suku bunga (dalam persen).

72 / i ≈ t (tahun untuk menggandakan uang).

Contoh: i = 6% → 72/6 = 12 tahun. Cek: 1,06¹² ≈ 2,012. Akurat!
i = 9% → 72/9 = 8 tahun. Cek: 1,09⁸ ≈ 1,993. Mendekati!

Aturan ini berguna untuk perkiraan cepat tanpa kalkulator.

### Anuitas: Cicilan Tetap, Bunga Menurun

**Anuitas** adalah sistem pembayaran pinjaman dengan jumlah tetap setiap periode. Dalam setiap cicilan, sebagian untuk membayar bunga dan sebagian untuk melunasi pokok pinjaman. Proporsinya berubah: awal-awal lebih banyak bayar bunga, lama-lama lebih banyak bayar pokok.

Rumus besar cicilan tetap (anuitas):
Anuitas = M₀ · i · (1 + i)ⁿ / ((1 + i)ⁿ − 1)

dengan M₀ = jumlah pinjaman, i = suku bunga per periode, n = jumlah periode.

Meskipun rumusnya kelihatan rumit, intinya sederhana: anuitas adalah aplikasi langsung dari deret geometri — nilai sekarang dari semua cicilan di masa depan harus sama dengan jumlah pinjaman hari ini.

### Pertumbuhan Populasi

Pertumbuhan populasi (manusia, hewan, bakteri) sering mengikuti model geometri — asalkan laju pertumbuhan tetap.

Pₜ = P₀ · rᵗ, dengan r = 1 + (laju pertumbuhan).

Jika laju pertumbuhan 2% per tahun, r = 1,02. Populasi 1 juta akan menjadi:
- Tahun 10: 1 · (1,02)¹⁰ ≈ 1,219 juta.
- Tahun 50: 1 · (1,02)⁵⁰ ≈ 2,692 juta.
- Tahun 100: 1 · (1,02)¹⁰⁰ ≈ 7,245 juta.

Ini model ideal — kenyataannya, sumber daya terbatas akan memperlambat pertumbuhan. Tapi untuk jangka pendek hingga menengah, model geometri cukup akurat.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Andi menabung Rp2.000.000 di bank dengan bunga tunggal 8% per tahun. Berapa saldo Andi setelah 5 tahun?

*Pembahasan:*
M₀ = 2.000.000, i = 0,08, t = 5.
Bunga per tahun = 2.000.000 × 0,08 = 160.000.
Saldo setelah 5 tahun = M₀ + M₀ · i · t = 2.000.000 + 2.000.000 × 0,08 × 5 = 2.000.000 + 800.000 = **Rp2.800.000**.

**Contoh 2 — Menengah.** Sinta menabung Rp5.000.000 di bank dengan bunga majemuk 6% per tahun. Berapa saldo Sinta setelah 3 tahun?

*Pembahasan:*
M₀ = 5.000.000, i = 0,06, t = 3.
M₃ = M₀ · (1 + i)³ = 5.000.000 × (1,06)³ = 5.000.000 × 1,191016 = **Rp5.955.080**.

Bandingkan jika bunga tunggal: 5.000.000 × (1 + 0,06 × 3) = 5.000.000 × 1,18 = Rp5.900.000. Selisih Rp55.080 — sudah kelihatan meskipun baru 3 tahun.

**Contoh 3 — Menantang (HOTS).** Budi meminjam Rp20.000.000 di bank dengan suku bunga majemuk 12% per tahun, akan dilunasi dalam 4 tahun dengan sistem anuitas tahunan. (a) Hitung besar anuitas tahunan. (b) Buat tabel amortisasi (rincian cicilan) untuk 4 tahun tersebut.

*Pembahasan:*
(a) M₀ = 20.000.000, i = 0,12, n = 4.
Anuitas = M₀ · i · (1 + i)ⁿ / ((1 + i)ⁿ − 1)
= 20.000.000 × 0,12 × (1,12)⁴ / ((1,12)⁴ − 1)
Hitung (1,12)⁴ = 1,12² × 1,12² = 1,2544 × 1,2544 = 1,57351936.
Anuitas = 20.000.000 × 0,12 × 1,57351936 / 0,57351936
= 3.776.446,46 / 0,57351936 ≈ **Rp6.585.200** (dibulatkan).

(b) Tabel amortisasi:
| Tahun | Saldo Awal | Bunga (12%) | Cicilan | Angsuran Pokok | Saldo Akhir |
| --- | --- | --- | --- | --- | --- |
| 1 | 20.000.000 | 2.400.000 | 6.585.200 | 4.185.200 | 15.814.800 |
| 2 | 15.814.800 | 1.897.776 | 6.585.200 | 4.687.424 | 11.127.376 |
| 3 | 11.127.376 | 1.335.285 | 6.585.200 | 5.249.915 | 5.877.461 |
| 4 | 5.877.461 | 705.295 | 6.585.200 | 5.879.905 | −2.444 (≈ 0) |

(Ada selisih kecil karena pembulatan — dalam praktik, cicilan disesuaikan di tahun terakhir agar saldo tepat 0.)

Perhatikan: bunga **menurun** setiap tahun (karena saldo sisa pinjaman menurun), sementara cicilan **tetap**. Porsi pelunasan pokok justru **meningkat** — kebalikan dari bunga.

## Miskonsepsi Umum

- ❌ "Bunga tunggal dan bunga majemuk hasilnya sama untuk jangka pendek." → ✅ Bahkan untuk t = 1 tahun hasilnya sama persis, tapi untuk t = 2 tahun sudah mulai beda. Semakin lama, perbedaannya semakin besar. Jangan sepelekan efek waktu.
- ❌ "Pinjaman dengan anuitas, total bunganya = anuitas × n − pinjaman." → ✅ Betul. Tapi jangan kaget kalau total bunga yang dibayar ternyata besar — misal pinjaman Rp20 juta, total bayar Rp26,3 juta, berarti bunga Rp6,3 juta (≈31% dari pokok). Ini wajar karena bunga dihitung secara majemuk.
- ❌ "Anuitas itu sama dengan bunga flat." → ✅ Anuitas berbeda dengan bunga flat. Bunga flat: bunga tetap dari pokok awal setiap bulan (sederhana, model aritmetika). Anuitas: bunga menurun setiap bulan karena dihitung dari sisa pinjaman. Anuitas lebih umum dipakai di KPR dan pinjaman bank resmi.

## Koneksi & Aplikasi

- **KPR (Kredit Pemilikan Rumah):** Sistem KPR di Indonesia pada umumnya menggunakan anuitas — cicilan tetap setiap bulan, tapi proporsi bunga dan pokok berubah. Setelah 5-10 tahun membayar KPR, banyak yang kaget bahwa pokok pinjaman masih besar — itu karena di tahun-tahun awal, sebagian besar cicilan "habis" untuk bunga.
- **Investasi saham/reksadana:** Return investasi umumnya dihitung secara majemuk (setiap tahun, return tahun sebelumnya ikut diinvestasikan). Inilah kenapa investasi jangka panjang (10-20 tahun) menghasilkan keuntungan yang sulit dipercaya — kekuatan deret geometri.
- **Inflasi:** Kenaikan harga barang setiap tahun (misal 3% per tahun) mengikuti model geometri. Harga barang yang Rp10.000 sekarang akan menjadi Rp10.000 × (1,03)¹⁰ ≈ Rp13.439 dalam 10 tahun. Ini menjelaskan kenapa uang "makin tidak berharga" seiring waktu.
- **Peluruhan obat dalam tubuh:** Obat yang diminum setiap hari meluruh dengan laju tetap (misal 25% per jam) — konsentrasi obat dalam darah mengikuti barisan geometri. Dokter menghitung dosis dan interval agar konsentrasi tetap dalam rentang terapi.
- **Pinjaman online (pinjol):** Banyak pinjol menggunakan bunga harian yang dihitung majemuk — mungkin kelihatan kecil per hari (misal 0,3%), tapi dalam sebulan: (1,003)³⁰ − 1 ≈ 9,4% per bulan. Hati-hati dengan jebakan bunga majemuk jangka pendek!

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Rina menabung Rp3.000.000 dengan bunga tunggal 9% per tahun. Berapa saldo setelah 4 tahun?
2. Dani menginvestasikan Rp10.000.000 dengan bunga majemuk 8% per tahun. Berapa nilai investasi setelah 5 tahun?
3. Berapa tahun yang diperlukan agar investasi Rp5.000.000 menjadi Rp7.500.000 dengan bunga majemuk 10% per tahun? (Gunakan kalkulator atau aproksimasi.)
4. Populasi suatu kota adalah 500.000 jiwa dan tumbuh 3% per tahun. Berapa populasi setelah 10 tahun?
5. (HOTS) Seorang karyawan meminjam Rp30.000.000 dengan bunga majemuk 15% per tahun, akan dilunasi dalam 3 tahun dengan anuitas tahunan. (a) Hitung besar anuitas. (b) Jika setelah membayar 2 tahun, ia ingin melunasi sisa pinjaman sekaligus, berapa yang harus dibayar? (Petunjuk: hitung saldo sisa setelah tahun ke-2.)

## Kunci Jawaban

1. M₄ = 3.000.000(1 + 0,09 × 4) = 3.000.000 × 1,36 = **Rp4.080.000**.
2. M₅ = 10.000.000(1,08)⁵. Hitung 1,08⁵: 1,08² = 1,1664; 1,08⁴ = 1,36048896; 1,08⁵ = 1,4693280768. M₅ = 10.000.000 × 1,4693280768 = **Rp14.693.281**.
3. 5.000.000(1,1)ᵗ = 7.500.000 → (1,1)ᵗ = 1,5. log(1,1ᵗ) = log(1,5) → t · log(1,1) = log(1,5). t = log(1,5)/log(1,1) ≈ 0,1761/0,0414 ≈ **4,25 tahun**. Atau pakai aturan 72: bunga 10% → butuh ~7,2 tahun untuk 2× lipat. Tapi kita cari 1,5× lipat → kira-kira setengah dari 7,2 ≈ 3,6 tahun. (Aproksimasi, hasil eksak 4,25 tahun.)
4. P₁₀ = 500.000(1,03)¹⁰. 1,03¹⁰ ≈ 1,343916. P₁₀ = 500.000 × 1,343916 = **671.958 jiwa**.
5. (a) M₀ = 30.000.000, i = 0,15, n = 3. Anuitas = 30.000.000 × 0,15 × (1,15)³ / ((1,15)³ − 1). (1,15)³ = 1,520875. Anuitas = 30.000.000 × 0,15 × 1,520875 / 0,520875 = 6.843.937,5 / 0,520875 ≈ **Rp13.140.000**. (b) Sisa setelah tahun ke-2: tabel amortisasi. Tahun 1: bunga = 30jt × 0,15 = 4,5jt, angsuran pokok = 13,14jt − 4,5jt = 8,64jt, sisa = 21,36jt. Tahun 2: bunga = 21,36jt × 0,15 = 3,204jt, angsuran pokok = 13,14jt − 3,204jt = 9,936jt, sisa = 21,36jt − 9,936jt = **Rp11.424.000**. Jadi pelunasan sisa = Rp11.424.000. (Angka dibulatkan.)

## Rangkuman

- **Bunga tunggal** → model **aritmetika**: Mₜ = M₀(1 + i · t). Bunga tetap setiap periode.
- **Bunga majemuk** → model **geometri**: Mₜ = M₀(1 + i)ᵗ. Bunga periode sebelumnya ikut berbunga.
- **Anuitas** = cicilan tetap setiap periode. Proporsi bunga menurun, proporsi pokok meningkat. Rumus: anuitas = M₀ · i · (1 + i)ⁿ / ((1 + i)ⁿ − 1).
- Semua konsep ini adalah penerapan nyata dari barisan dan deret — matematika kelas 10 yang langsung berguna di dunia perbankan, investasi, kependudukan, dan kehidupan sehari-hari.
