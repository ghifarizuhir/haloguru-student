---
source_slug: matematika-lingkaran-fase-f
part: 3
part_title: Bentuk Umum Persamaan Lingkaran dan Teknik Melengkapkan Kuadrat
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 3: Bentuk Umum Persamaan Lingkaran dan Teknik Melengkapkan Kuadrat"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Bentuk Umum Persamaan Lingkaran dan Teknik Melengkapkan Kuadrat

## Tujuan Bagian

Setelah selesai, kamu bakal bisa:
- Memahami **mengapa bentuk umum** x² + y² + Ax + By + C = 0 muncul — bukan cuma hafal.
- Menguasai **teknik melengkapkan kuadrat** secara mendalam — alasan di balik setiap langkah.
- Mengubah bentuk umum → bentuk baku dengan aman dan akurat.
- Mendeteksi kapan persamaan **bukan lingkaran** (misalnya hanya satu titik, atau tidak ada solusi).

## Konsep Mendalam

### Dari Bentuk Baku ke Bentuk Umum

Bentuk baku (x − a)² + (y − b)² = r² adalah rapi dan informatif, tapi tidak selalu persediaan dalam bentuk itu. Kadang persamaan datang dalam bentuk:

**x² + y² + Ax + By + C = 0**

Ini disebut **bentuk umum** (general form). Apa hubungannya dengan bentuk baku?

Mari kita jabarkan bentuk baku:
(x − a)² + (y − b)² = r²
x² − 2ax + a² + y² − 2by + b² = r²
x² + y² − 2ax − 2by + (a² + b² − r²) = 0

Jika kita sebut:
- A = −2a
- B = −2b
- C = a² + b² − r²

Maka bentuk baku menjadi **x² + y² + Ax + By + C = 0** — inilah bentuk umum.

**Sebaliknya**, jika kita punya bentuk umum, kita bisa kembalikan ke bentuk baku dengan:
- a = −A/2
- b = −B/2
- r = √((A/2)² + (B/2)² − C)

**Penting:** r hanya real (nyata) jika (A/2)² + (B/2)² − C ≥ 0. Jika negatif, persamaan itu **tidak ada solusi nyata** — artinya bukan lingkaran dalam real.

### Teknik Melengkapkan Kuadrat — Logika Mendalam

"Melengkapkan kuadrat" adalah teknik aljabar untuk mengubah ekspresi kuadrat menjadi bentuk yang rapi. Konsepnya:

Ekspresi x² + px tidak bisa ditulis sebagai bentuk kuadrat sempurna (x + q)² langsung. Tapi jika kita tambahkan sesuatu:

x² + px + (p/2)² = (x + p/2)²

**Bilangan ajaib yang ditambahkan adalah (p/2)² — kuadrat dari setengah koefisien x**.

Contoh konkret: x² − 6x
- Koefisien x adalah −6.
- Setengahnya: −6/2 = −3.
- Kuadrat setengahnya: (−3)² = 9.
- Tambahkan 9: x² − 6x + 9 = (x − 3)².

**Aturan emas:** Apa yang ditambahkan ke ruas kiri **harus ditambahkan juga ke ruas kanan**. Jangan lupa!

Mari kita lihat mengapa ini bekerja. Kita tahu:
(x + p/2)² = x² + 2 · (p/2) · x + (p/2)² = x² + px + (p/2)²

Jadi (p/2)² adalah **"potongan yang hilang"** untuk membuat kuadrat sempurna. Dengan menambahkannya, kita "melengkapi" kuadrat.

### Algoritma Melengkapkan Kuadrat (Langkah Demi Langkah)

Diberikan: x² + y² + Ax + By + C = 0

1. **Pisahkan suku-suku x dan suku-suku y**:
   (x² + Ax) + (y² + By) + C = 0

2. **Pindahkan konstanta C ke ruas kanan**:
   (x² + Ax) + (y² + By) = −C

3. **Lengkapi kuadrat untuk x**:
   - Koefisien x adalah A.
   - Setengahnya: A/2.
   - Kuadrat setengahnya: (A/2)².
   - Tambahkan ke kedua ruas: (x² + Ax + (A/2)²) + (y² + By) = −C + (A/2)²

4. **Lengkapi kuadrat untuk y**:
   - Koefisien y adalah B.
   - Setengahnya: B/2.
   - Kuadrat setengahnya: (B/2)².
   - Tambahkan ke kedua ruas: (x² + Ax + (A/2)²) + (y² + By + (B/2)²) = −C + (A/2)² + (B/2)²

5. **Tulis bentuk kuadrat sempurna**:
   (x + A/2)² + (y + B/2)² = −C + (A/2)² + (B/2)²

6. **Sederhanakan ruas kanan** — itu adalah r²:
   (x − (−A/2))² + (y − (−B/2))² = (A/2)² + (B/2)² − C

   Pusat: (−A/2, −B/2), Jari-jari: r = √((A/2)² + (B/2)² − C)

## Contoh Bertingkat

**Contoh 1 (Mudah): Melengkapkan Kuadrat Sederhana**

Ubah x² + y² − 4x − 6y + 4 = 0 ke bentuk baku dan tentukan pusat & jari-jarinya.

*Pembahasan:*
- Langkah 1: Pisahkan x dan y:
  (x² − 4x) + (y² − 6y) + 4 = 0

- Langkah 2: Pindahkan konstanta:
  (x² − 4x) + (y² − 6y) = −4

- Langkah 3: Lengkapi kuadrat x. Koefisien x adalah −4, setengahnya −2, kuadratnya 4:
  (x² − 4x + 4) + (y² − 6y) = −4 + 4

- Langkah 4: Lengkapi kuadrat y. Koefisien y adalah −6, setengahnya −3, kuadratnya 9:
  (x² − 4x + 4) + (y² − 6y + 9) = −4 + 4 + 9

- Langkah 5: Tulis kuadrat sempurna:
  (x − 2)² + (y − 3)² = 9

- **Pusat: (2, 3), Jari-jari: 3**.

**Contoh 2 (Menengah): Menangani Koefisien Pecahan**

Ubah x² + y² + 2x − 5y − 5/4 = 0 ke bentuk baku.

*Pembahasan:*
- Langkah 1: Pisahkan:
  (x² + 2x) + (y² − 5y) − 5/4 = 0

- Langkah 2: Pindahkan konstanta:
  (x² + 2x) + (y² − 5y) = 5/4

- Langkah 3: Lengkapi x. Koefisien 2, setengahnya 1, kuadratnya 1:
  (x² + 2x + 1) + (y² − 5y) = 5/4 + 1

- Langkah 4: Lengkapi y. Koefisien −5, setengahnya −5/2, kuadratnya 25/4:
  (x² + 2x + 1) + (y² − 5y + 25/4) = 5/4 + 1 + 25/4 = 5/4 + 4/4 + 25/4 = 34/4 = 17/2

- Langkah 5: Tulis bentuk baku:
  (x + 1)² + (y − 5/2)² = 17/2

- **Pusat: (−1, 5/2), Jari-jari: √(17/2) = √34/2**.

**Contoh 3 (Menantang — HOTS): Deteksi Persamaan Bukan Lingkaran**

Untuk setiap persamaan, tentukan apakah itu persamaan lingkaran nyata, satu titik saja, atau tidak ada solusi nyata:
(a) x² + y² − 2x + 4y + 5 = 0
(b) x² + y² − 2x + 4y + 4 = 0
(c) x² + y² − 2x + 4y + 3 = 0

*Pembahasan:*

(a) x² + y² − 2x + 4y + 5 = 0
- Lengkapi kuadrat:
  (x² − 2x + 1) + (y² + 4y + 4) + 5 = 1 + 4
  (x − 1)² + (y + 2)² = 5 − 5 = 0

- r² = 0 → r = 0. Ini adalah **satu titik saja**, titik (1, −2). Bukan lingkaran dalam arti geometri.

(b) x² + y² − 2x + 4y + 4 = 0
- Lengkapi kuadrat:
  (x − 1)² + (y + 2)² = 1 + 4 − 4 = 1

- r² = 1 → r = 1. Ini adalah **lingkaran nyata** dengan pusat (1, −2) dan r = 1.

(c) x² + y² − 2x + 4y + 3 = 0
- Lengkapi kuadrat:
  (x − 1)² + (y + 2)² = 1 + 4 − 3 = 2

- r² = 2 → r = √2. Ini adalah **lingkaran nyata** dengan pusat (1, −2) dan r = √2.

**Kesimpulan:** Dari ketiga persamaan, (a) adalah satu titik, (b) dan (c) adalah lingkaran nyata.

## Miskonsepsi Umum

- ❌ "Melengkapkan kuadrat berarti menambahkan nilai yang sama ke kedua ruas, tapi tidak perlu ingat-ingat berapa yang ditambahkan." → ✅ **Harus diingat dengan persis!** Karena bilangan yang ditambahkan menentukan bentuk akhir. Jika lupa atau salah hitung, seluruh jawaban meleset.

- ❌ "Untuk x² − 4x, yang perlu ditambahkan adalah (−4)² = 16." → ✅ Tidak! Yang ditambahkan adalah (setengah koefisien)², yaitu ((−4)/2)² = (−2)² = 4, bukan 16.

- ❌ "Bentuk umum x² + y² + Ax + By + C = 0 **selalu** persamaan lingkaran." → ✅ Tidak selalu! Jika (A/2)² + (B/2)² − C < 0, persamaan itu tidak ada solusi nyata. Jika = 0, itu satu titik, bukan lingkaran.

- ❌ "Setelah melengkapkan kuadrat, ruas kanan harus positif." → ✅ Tidak wajib positif. Bisa nol (satu titik), bahkan bisa negatif (tidak ada solusi nyata). Tanda ruas kanan menentukan tipe kurva.

## Koneksi & Aplikasi

- **Ke aljabar:** Melengkapkan kuadrat adalah teknik fundamental — dipakai untuk menyelesaikan persamaan kuadrat, faktoring, dan lainnya.

- **Ke conic sections:** Semua kurva kerucut (lingkaran, elips, parabola, hiperbola) bisa ditulis dalam bentuk umum Ax² + Bxy + Cy² + Dx + Ey + F = 0. Lingkaran adalah **kasus spesial** di mana A = C dan B = 0.

- **Aplikasi dunia nyata:**
  - Data fitting: ketika mengumpulkan data yang mengikuti pola melingkar, sering dapat bentuk umum dari perhitungan statistik. Melengkapkan kuadrat membantu mengidentifikasi pusat dan jari-jari.

## Latihan Mandiri

1. Ubah x² + y² + 6x − 8y − 11 = 0 ke bentuk baku dan tentukan pusat serta jari-jarinya.

2. Apakah persamaan x² + y² − 4x + 6y + 13 = 0 adalah lingkaran nyata, satu titik, atau tidak ada solusi? Jelaskan.

3. Ubah x² + y² − 10x − 12y + 60 = 0 ke bentuk baku.

4. (Sedang) Diketahui bentuk umum x² + y² + Ax + By + C = 0 dengan pusat (−2, 1) dan jari-jari 5. Tentukan A, B, dan C.

5. (HOTS) Persamaan x² + y² − 2px − 2qy + p² = 0 merepresentasikan lingkaran. Tentukan hubungan antara p dan q, serta jari-jari lingkaran dalam bentuk p dan q.

## Kunci Jawaban

1. Lengkapi:
   (x + 3)² + (y − 4)² = 9 + 16 + 11 = 36
   **Pusat: (−3, 4), Jari-jari: 6**.

2. Lengkapi:
   (x − 2)² + (y + 3)² = 4 + 9 − 13 = 0
   r² = 0 → **Satu titik saja, titik (2, −3). Bukan lingkaran nyata**.

3. Lengkapi:
   (x − 5)² + (y − 6)² = 25 + 36 − 60 = 1
   **Pusat: (5, 6), Jari-jari: 1**.

4. Bentuk umum: x² + y² + Ax + By + C = 0.
   Dari pusat (−A/2, −B/2) = (−2, 1):
   −A/2 = −2 → A = 4
   −B/2 = 1 → B = −2
   
   Dari r = √((A/2)² + (B/2)² − C) = 5:
   (2)² + (−1)² − C = 25
   4 + 1 − C = 25
   C = −20
   
   **A = 4, B = −2, C = −20**. Persamaan: x² + y² + 4x − 2y − 20 = 0.

5. Lengkapi:
   (x − p)² + (y − q)² = p² + q² − p² = q²
   r² = q² → **r = |q|** (atau r = q jika q > 0).
   
   **Hubungan:** Tidak ada batasan khusus antara p dan q (p bisa berapa saja, q ≠ 0). **Jari-jari: |q|**.

## Rangkuman

- **Bentuk umum** x² + y² + Ax + By + C = 0 adalah bentuk yang "dikembangkan" dari bentuk baku. Kedua bentuk setara, hanya representasi berbeda.
- **Melengkapkan kuadrat** adalah teknik mengubah bentuk umum → bentuk baku. Kunci: tambahkan (koef/2)² ke kedua ruas.
- **Prasyarat melengkapkan kuadrat:** Koefisien x² dan y² **harus 1**. Jika ada konstanta lain (misalnya 2x² + 2y²), bagi seluruh persamaan terlebih dahulu.
- **Analisis ruas kanan** setelah melengkapkan kuadrat menentukan jenis kurva: r² > 0 → lingkaran nyata, r² = 0 → satu titik, r² < 0 → tidak ada solusi.
- Teknik melengkapkan kuadrat adalah **fundamental di aljabar** — penting kuasai dengan mendalam, bukan cuma hafal langkahnya.
