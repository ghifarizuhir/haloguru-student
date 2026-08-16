---
source_slug: matematika-polinomial-fase-f
part: 2
part_title: Skema Horner: Intuisi dan Efisiensi Perhitungan Nilai Polinomial
label: "Matematika - Polinomial (Fase F) — Bahan Ajar · Bag. 2: Skema Horner: Intuisi dan Efisiensi Perhitungan Nilai Polinomial"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Polinomial (Suku Banyak)
difficulty: Menantang (HOTS)
---
# Skema Horner: Intuisi dan Efisiensi Perhitungan Nilai Polinomial

## Tujuan Bagian

Menghitung nilai polinomial bisa dilakukan dengan cara langsung (substitusi), tapi ada jalan yang jauh lebih efisien dan rawan kesalahan lebih sedikit — skema Horner. Di bagian ini kamu akan:
- Memahami **mengapa** skema Horner lebih efisien daripada substitusi langsung — dari sisi jumlah operasi
- Memahami **mekanisme** skema Horner: bagaimana diagram tabel bekerja dan kenapa hasilnya selalu tepat
- Membandingkan dua metode secara langsung dengan contoh yang sama, lihat perbedaan usaha dan risiko
- Menguasai skema Horner untuk polinomial berderajat tinggi, termasuk kasus dengan koefisien nol
- Mengerti kapan memilih substitusi dan kapan memilih Horner

## Konsep Mendalam

### Substitusi Langsung: Sederhana tapi Rawan Kesalahan

Cara paling "jujur" untuk menghitung P(x) adalah mengganti x dengan nilai tertentu, lalu hitung setiap suku pangkat demi pangkat.

**Contoh:** P(x) = 2x⁴ + 3x³ − 5x² + x − 7, hitung P(2).

**Cara substitusi langsung:**
P(2) = 2(2)⁴ + 3(2)³ − 5(2)² + (2) − 7
     = 2(16) + 3(8) − 5(4) + 2 − 7
     = 32 + 24 − 20 + 2 − 7
     = **31**

Terlihat mudah, tapi mari kita hitung berapa operasi yang dilakukan:
- (2)⁴ = 1 perkalian (sebenarnya 3 perkalian: 2×2×2×2, tapi kita tulis 1)
- (2)³ = 1 perkalian
- (2)² = 1 perkalian
- Perkalian dengan koefisien: 4 perkalian lagi
- Penjumlahan/pengurangan: 5 operasi
- **Total: ~ 12–13 operasi**

Untuk polinomial berderajat tinggi (derajat 100!), hitungan ini menjadi **sangat banyak**, dan setiap operasi adalah kesempatan untuk salah.

### Skema Horner: Restrukturisasi Cerdas

Alih-alih menghitung setiap pangkat secara terpisah, skema Horner "memfaktorkan" polinomial agar lebih efisien. Mari lihat trik magisnya.

**Ide dasar:** Daripada P(x) = 2x⁴ + 3x³ − 5x² + x − 7, kita ubah bentuk menjadi:

P(x) = ((((2x + 3)x − 5)x + 1)x − 7)

Bentuk ini disebut **nested form** (bentuk bersarang). Perhatikan:
- Kita tidak lagi menghitung pangkat eksplisit
- Kita hanya perlu **perkalian dengan x** dan **penjumlahan** secara berulang
- Operasi berkurang drastis!

**Buktikan bentuk nested ini sama dengan asli:**
Mulai dari paling dalam:
- 2x
- (2x + 3)x = 2x² + 3x
- (2x² + 3x − 5)x = 2x³ + 3x² − 5x
- (2x³ + 3x² − 5x + 1)x = 2x⁴ + 3x³ − 5x² + x
- 2x⁴ + 3x³ − 5x² + x − 7 ✓

Sama persis!

**Jumlah operasi dengan Horner:**
- Untuk P(x) berderajat n, kita hanya butuh n perkalian dan n penjumlahan
- Total: **2n operasi** (jauh lebih sedikit!)

Untuk contoh kita (derajat 4): **8 operasi** vs ~13 dengan substitusi. Semakin tinggi derajat, semakin menguntungkan Horner.

### Mekanisme Tabel Horner: Langkah Demi Langkah

Daripada visualisasi nested form yang abstrak, kita gunakan **tabel Horner** — cara praktis dan sistematis.

**Cara kerja:**
1. Tulis koefisien dari derajat tertinggi ke terendah di baris atas. Jika ada suku yang "hilang", tulis 0.
2. Baris kedua (baris k atau baris pengali): tulis nilai x yang disubstitusikan, diulang untuk setiap kolom.
3. Isi baris ketiga (baris hasil) dengan aturan:
   - Kolom pertama: turunkan koefisien pertama
   - Kolom berikutnya: (nilai kolom sebelumnya × k) + koefisien kolom saat ini
4. Angka terakhir di baris hasil adalah nilai polinomial P(k).

**Intuisi:** Setiap langkah, kita "menumpuk" hasil sebelumnya dengan mengalikan k, lalu menambah koefisien berikutnya. Ini persis dengan nested form!

### Kasus Khusus: Koefisien Nol (Suku Hilang)

Kadang polinomial tidak lengkap. Misalnya P(x) = x⁴ − 2x² + 3x − 1 (tidak punya suku x³).

**Kunci:** Tulis 0 untuk koefisien yang hilang!

Koefisien lengkap: **1, 0, −2, 3, −1** (derajat 4, 3, 2, 1, 0)

Tabel Horner tetap berjalan normal dengan 0 sebagai koefisien. Jangan abaikan atau "lompati" — itu akan membuat hasil salah!

## Contoh Bertingkat

### Mudah: Polinomial Berderajat Dua, Substitusi Langsung vs Horner

Hitung P(x) = 2x² − 3x + 5 untuk x = 3 menggunakan **kedua metode**.

*Pembahasan:*

**Substitusi Langsung:**
P(3) = 2(3)² − 3(3) + 5
     = 2(9) − 9 + 5
     = 18 − 9 + 5
     = **14**

**Skema Horner:**
Koefisien: 2, −3, 5
Nilai k = 3

| | 2 | −3 | 5 |
|---|---|----|----||
| k=3 | ↓ | 6 | 9 |
| hasil | 2 | 3 | **14** |

Langkah:
- Turunkan 2
- 3 × 2 = 6, lalu −3 + 6 = 3
- 3 × 3 = 9, lalu 5 + 9 = 14

Hasil sama: **14**. Untuk derajat 2, bedanya tidak terasa, tapi struktur Horner sudah terlihat!

### Menengah: Polinomial Berderajat Empat dengan Suku Hilang

Sebenarnya, mari kita gunakan P(x) = x⁴ − 2x² + 3 untuk x = 2 supaya lebih jelas.

Koefisien: **1, 0, −2, 0, 3**
Nilai k = 2

| | 1 | 0 | −2 | 0 | 3 |
|-------|---|---|----|----|-----|
| k = 2 | ↓ | 2 | 4 | 4 | 8 |
| hasil | 1 | 2 | 2 | 4 | **11** |

Langkah:
1. Turunkan 1
2. 2 × 1 = 2, lalu 0 + 2 = 2
3. 2 × 2 = 4, lalu −2 + 4 = 2
4. 2 × 2 = 4, lalu 0 + 4 = 4
5. 2 × 4 = 8, lalu 3 + 8 = 11

Jadi **P(2) = 11**

Verifikasi: P(2) = 2⁴ − 2(2)² + 3 = 16 − 8 + 3 = **11** ✓

### Menantang (HOTS): Perbandingan Efisiensi dan Aplikasi Error-Checking

Diberikan P(x) = 3x⁵ − 2x⁴ + 4x³ − 6x² + 5x − 7. Hitung P(3) dengan skema Horner. Lalu jelaskan mengapa Horner lebih tahan terhadap kesalahan perkalian besar.

*Pembahasan:*

**Skema Horner:**
Koefisien: 3, −2, 4, −6, 5, −7
Nilai k = 3

| | 3 | −2 | 4 | −6 | 5 | −7 |
|-------|---|----|----|-----|----|----||
| k = 3 | ↓ | 9 | 21 | 75 | 207 | 636 |
| hasil | 3 | 7 | 25 | 69 | 212 | **629** |

Langkah singkat:
1. Turunkan 3
2. 3 × 3 − 2 = 7
3. 3 × 7 + 4 = 25
4. 3 × 25 − 6 = 69
5. 3 × 69 + 5 = 212
6. 3 × 212 − 7 = 629

Jadi **P(3) = 629**

**Mengapa Horner lebih tahan kesalahan?**
- Setiap hasil intermediate tetap "terkendali" (tidak terlalu besar)
- Kalau melakukan kesalahan di satu langkah, bisa cek dengan kalkulasi manual ringan
- Dalam substitusi langsung, kita hitung 3⁵ = 243, 3⁴ = 81, dst — angka besar, dan jika salah, seluruh hasil berantakan
- Horner menggunakan hasil sebelumnya (212) bukan 3⁵ langsung, jadi magnitude lebih terjaga

Bayangkan komputer yang bekerja dengan presisi terbatas — rounding error kecil di Horner tidak terakumulasi seperti di substitusi langsung!

## Miskonsepsi Umum

- ❌ "Kalau ada koefisien 0 (suku hilang), saya bisa lompat kolom itu di tabel Horner" → ✅ TIDAK! Tulis 0 sebagai koefisien dan ikuti proses normal. Melompat akan menggeser semua perhitungan berikutnya dan hasilnya salah.

- ❌ "Horner hanya untuk polinomial dengan derajat genap" → ✅ TIDAK! Horner bekerja untuk **derajat berapa pun** (ganjil atau genap, tidak ada batasan).

- ❌ "Hasil kolom pertama di Horner harus setiap saat positif" → ✅ TIDAK! Hasil bisa positif, negatif, nol, atau pecahan — semua tergantung nilai k dan koefisien. Tidak ada batasan tanda.

- ❌ "Kalau saya gunakan Horner dan substitusi langsung pada soal yang sama, hasilnya pasti berbeda karena metode berbeda" → ✅ TIDAK! Kedua metode adalah cara berbeda untuk menghitung hal yang sama. Hasil harus selalu identik. Kalau berbeda, ada perhitungan yang salah.

## Koneksi & Aplikasi

**Nyambung ke pembagian polinomial:** Skema Horner bukan hanya untuk menghitung nilai. Ketika kita membagi P(x) oleh (x − k), baris "hasil" di tabel Horner adalah **koefisien hasil bagi**, dan angka terakhir adalah **sisa**. Jadi Horner adalah alat ganda: hitung nilai dan sekaligus bagi polinomial!

**Aplikasi dunia nyata:**
- **Komputer dan algoritma:** Setiap kalkulator atau komputer yang menghitung nilai polinomial menggunakan Horner (atau varian) karena efisien dan stabil secara numerik.
- **Analisis data polinomial:** Jika data real-world dimodelkan sebagai kurva polinomial (misalnya biaya produksi vs jumlah barang), evaluasi model dengan Horner mempercepat prediksi.
- **Error-checking di digital signal processing:** Transmisi data sering menggunakan polinomial (kode koreksi error); Horner membantu verifikasi cepat.

## Latihan Mandiri

1. Hitung P(x) = x³ + 2x² − x + 3 untuk x = 2 dengan substitusi langsung **dan** skema Horner. Verifikasi hasilnya sama.

2. Gunakan Horner untuk menghitung P(x) = 2x⁴ − 5x² + 3x − 2 di x = −1. (Perhatian: ada suku hilang!)

3. Diberikan P(x) = x⁵ − 1. Hitung P(−2) dengan Horner. [Petunjuk: hanya dua koefisien non-nol!]

4. **HOTS:** Jika P(x) = ax³ + bx² + cx + d dan Anda tahu P(1), P(2), P(3), P(4) (empat nilai), bagaimana skema Horner bisa membantu Anda memverifikasi perhitungan keempat nilai itu lebih cepat daripada substitusi?

5. Hitung P(x) = 3x⁴ − 12x³ + 18x² − 9x + 2 untuk x = 2 dengan Horner.

## Kunci Jawaban

1. Substitusi: P(2) = 8 + 8 − 2 + 3 = **17**
   Horner tabel: (1, 2, −1, 3) dengan k=2 → hasil 1, 4, 7, **17** ✓

2. Koefisien: 2, 0, −5, 3, −2; k = −1
   Tabel:
   | | 2 | 0 | −5 | 3 | −2 |
   | k=−1 | ↓ | −2 | 2 | 3 | −6 |
   | hasil | 2 | −2 | −3 | 6 | **−8** |
   Jadi P(−1) = **−8**

3. P(x) = x⁵ − 1 dengan x = −2
   Koefisien: 1, 0, 0, 0, 0, −1; k = −2
   Tabel hasil: 1, −2, 4, −8, 16, −32, **−33**
   Jadi P(−2) = **−33** (Verifikasi: (−2)⁵ − 1 = −32 − 1 = −33 ✓)

4. Dengan empat nilai P(1), P(2), P(3), P(4), Anda bisa masukkan ke Horner secara paralel (empat tabel sekaligus), masing-masing dengan k berbeda. Jika ada kesalahan di salah satu, Anda bisa detect lebih cepat karena intermediate results kecil dan mudah dicek manual. Substitusi memerlukan perhitungan pangkat besar untuk setiap nilai, risiko error lebih tinggi.

5. Koefisien: 3, −12, 18, −9, 2; k = 2
   Tabel:
   | | 3 | −12 | 18 | −9 | 2 |
   | k=2 | ↓ | 6 | −12 | 12 | 6 |
   | hasil | 3 | −6 | 6 | 3 | **8** |
   Jadi P(2) = **8**

## Rangkuman

- **Substitusi langsung** mudah dipahami tapi rawan kesalahan karena banyaknya operasi, terutama untuk polinomial berderajat tinggi.
- **Skema Horner** adalah restrukturisasi cerdas yang mengurangi operasi dari O(n²) menjadi O(n) — jauh lebih efisien dan stabil numerik.
- **Mekanisme Horner:** tulis tabel dengan koefisien baris atas, baris k adalah pengali, baris hasil dihitung kolom demi kolom dengan aturan (hasil sebelumnya × k) + koefisien sekarang.
- **Suku hilang:** jangan dilompat — tulis 0 sebagai koefisien agar struktur tabel tetap benar.
- Kedua metode harusnya menghasilkan nilai yang sama. Perbedaan berarti ada kesalahan perhitungan.
- Horner tidak hanya menghitung nilai — hasil tabel juga memberikan koefisien hasil bagi saat polinomial dibagi (x − k).
