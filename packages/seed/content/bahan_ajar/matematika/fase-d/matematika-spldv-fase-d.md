---
source_slug: "matematika-spldv-fase-d"
label: "Matematika - SPLDV (Fase D) — Bahan Ajar"
mata_pelajaran: "Matematika"
fase: "Fase D"
tingkat: "8"
bab_title: "Sistem Persamaan Linear Dua Variabel (SPLDV)"
difficulty: "Sedang"
---

# BAHAN AJAR: SISTEM PERSAMAAN LINEAR DUA VARIABEL (SPLDV)

Halo, kelas 8! Pernah nggak kamu bingung gini: "Aku beli 2 pensil dan 3 buku seharga Rp 12.000. Tapi berapa sih harga satu pensil dan satu buku?"

Nah, pertanyaan kayak gitu bisa dijawab pakai **SPLDV** — Sistem Persamaan Linear Dua Variabel. Seru, kan?

## A. PERSAMAAN LINEAR DUA VARIABEL (PL2V)

Sebelum masuk ke SPLDV, kita kenalan dulu sama **Persamaan Linear Dua Variabel**.

**Bentuk umum:** ax + by = c

Di mana:
- a, b, c = bilangan real
- a dan b nggak boleh sama-sama 0
- x dan y = variabel

**Contoh PL2V:**
- 2x + y = 5
- x + 3y = 12
- 3x - 2y = 6
- 4x + y = 11.000

**Bukan PL2V:**
- x² + y = 5 (ada pangkat 2 ❌)
- x + 2y + z = 10 (tiga variabel ❌)
- 2x + 1/y = 3 (y di penyebut ❌)

### Solusi PL2V — Banyak Banget!

PL2V punya **tak terhingga solusi**. Kok bisa? Coba lihat:

x + y = 5

Coba cari pasangan (x, y) yang memenuhi:
- (0, 5) → 0 + 5 = 5 ✓
- (1, 4) → 1 + 4 = 5 ✓
- (2, 3) → 2 + 3 = 5 ✓
- (3, 2) → 3 + 2 = 5 ✓
- (4, 1) → 4 + 1 = 5 ✓

Ada berapa? Tak terhingga! Karena kalau digambar, semua titik ini ada di satu garis lurus.

### Cara Cari Solusi PL2V — Pakai Tabel

**Contoh:** 2x + y = 4

Pilih nilai x sembarang, lalu hitung y:

| x | y = 4 - 2x | (x, y) |
|---|------------|--------|
| 0 | 4 - 0 = 4 | (0, 4) |
| 1 | 4 - 2 = 2 | (1, 2) |
| 2 | 4 - 4 = 0 | (2, 0) |
| 3 | 4 - 6 = -2 | (3, -2) |

## B. GRAFIK PL2V

Setiap PL2V kalau digambar hasilnya **garis lurus**. Cuma perlu 2 titik buat menggambarnya.

**Langkah:**
1. Cari titik potong sumbu X (y = 0)
2. Cari titik potong sumbu Y (x = 0)
3. Plot 2 titik itu, tarik garis lurus

**Contoh:** Gambar 2x + y = 4
- Titik potong sumbu X: y = 0 → 2x = 4 → x = 2 → (2, 0)
- Titik potong sumbu Y: x = 0 → y = 4 → (0, 4)
- Plot (2, 0) dan (0, 4), tarik garis.

**Cek:** Titik (1, 2) ada di garis? 2(1) + 2 = 4 ✓ (berarti benar).

### ❌ Kesalahan Umum — Grafik PL2V

❌ **Salah:** Cuma gambar 1 titik lalu ditarik garis.
✅ **Benar:** Butuh minimal 2 titik buat memastikan garis lurus.

❌ **Salah:** Skala sumbu X dan Y beda jauh.
✅ **Benar:** Pakai skala yang konsisten.

## C. SPLDV — SISTEM PERSAMAAN LINEAR DUA VARIABEL

SPLDV adalah **gabungan 2 PL2V** yang harus dipenuhi BERSAMAAN.

**Bentuk umum:**
a₁x + b₁y = c₁ ... (1)
a₂x + b₂y = c₂ ... (2)

**Solusi SPLDV:** Pasangan (x, y) yang memenuhi **kedua persamaan**.

**Contoh:**
x + y = 5 ... (1)
2x - y = 4 ... (2)

Coba cek (3, 2):
- Pers. 1: 3 + 2 = 5 ✓
- Pers. 2: 2(3) - 2 = 4 ✓

Karena dua-duanya cocok, (3, 2) adalah solusi SPLDV.

➡️ **Beda dengan PL2V:** PL2V solusinya tak terhingga. SPLDV biasanya cuma punya satu solusi.

## D. METODE SUBSTITUSI

**Langkah-langkah:**
1. Pilih persamaan yang paling sederhana
2. Nyatakan salah satu variabel dalam bentuk variabel lain
3. Masukkan (substitusi) ke persamaan lainnya
4. Selesaikan — dapat nilai satu variabel
5. Substitusi balik — dapat nilai variabel lainnya
6. Verifikasi

### Contoh Soal Substitusi

Selesaikan SPLDV:
x + 2y = 7 ... (1)
2x - y = 4 ... (2)

**Step 1:** Dari persamaan (1), nyatakan x dalam y.
x = 7 - 2y

**Step 2:** Substitusi x = 7 - 2y ke persamaan (2).
2(7 - 2y) - y = 4

**Step 3:** Selesaikan.
14 - 4y - y = 4
14 - 5y = 4
-5y = 4 - 14
-5y = -10
y = 2

**Step 4:** Substitusi balik y = 2 ke x = 7 - 2y.
x = 7 - 2(2)
x = 7 - 4
x = 3

**Step 5:** Verifikasi.
Pers. (1): 3 + 2(2) = 3 + 4 = 7 ✓
Pers. (2): 2(3) - 2 = 6 - 2 = 4 ✓

**Jawaban:** (x, y) = (3, 2)

### Contoh Soal 2: Substitusi

Selesaikan:
3x + y = 10 ... (1)
x - y = 2 ... (2)

**Step 1:** Dari (2), nyatakan y. y = x - 2

**Step 2:** Substitusi ke (1).
3x + (x - 2) = 10
4x - 2 = 10
4x = 12
x = 3

**Step 3:** y = 3 - 2 = 1

**Verifikasi:** 3(3) + 1 = 10 ✓, 3 - 1 = 2 ✓

**Jawaban:** (3, 1)

### ❌ Kesalahan Umum — Substitusi

❌ **Salah:** Lupa ganti semua variabel, cuma setengah yang disubstitusi.
✅ **Benar:** Setelah substitusi, pastikan tinggal satu jenis variabel.

❌ **Salah:** Salah tanda saat pindah ruas.
✅ **Benar:** Hati-hati: kalau pindah ruas, tandanya berubah. 14 - 5y = 4 → -5y = 4 - 14 = -10.

## E. METODE ELIMINASI

**Langkah-langkah:**
1. Samakan koefisien salah satu variabel (kalau perlu, kalikan)
2. Jumlahkan atau kurangkan untuk menghilangkan variabel itu
3. Selesaikan — dapat nilai satu variabel
4. Substitusi ke salah satu persamaan — dapat nilai lainnya
5. Verifikasi

### Contoh Soal Eliminasi

Selesaikan:
2x + 3y = 8 ... (1)
3x - 2y = 1 ... (2)

**Step 1 — Samakan koefisien x:**
Kalikan (1) dengan 3: 6x + 9y = 24
Kalikan (2) dengan 2: 6x - 4y = 2

**Step 2 — Kurangkan untuk eliminasi x:**
6x + 9y = 24
6x - 4y = 2
------------ (-)
0x + 13y = 22

y = 22/13

**Step 3 — Substitusi y = 22/13 ke (1):**
2x + 3(22/13) = 8
2x + 66/13 = 8
2x = 8 - 66/13
2x = 104/13 - 66/13
2x = 38/13
x = 19/13

**Verifikasi:**
(1): 2(19/13) + 3(22/13) = 38/13 + 66/13 = 104/13 = 8 ✓
(2): 3(19/13) - 2(22/13) = 57/13 - 44/13 = 13/13 = 1 ✓

**Jawaban:** (x, y) = (19/13, 22/13)

### Contoh Soal 2: Eliminasi dengan Koefisien Sama

Selesaikan:
x + y = 5 ... (1)
2x - y = 4 ... (2)

**Step 1:** Koefisien y udah sama-sama 1 (dengan tanda beda).
Jumlahkan: (x + y) + (2x - y) = 5 + 4
3x = 9
x = 3

**Step 2:** Substitusi x = 3 ke (1): 3 + y = 5 → y = 2

**Verifikasi:** (2): 2(3) - 2 = 4 ✓

**Jawaban:** (3, 2)

### ❌ Kesalahan Umum — Eliminasi

❌ **Salah:** Salah mengalikan (cuma sebagian yang dikali).
✅ **Benar:** Kalau kalikan persamaan dengan 3, SEMUA suku dikali 3. 2x + 3y = 8 → 6x + 9y = 24.

❌ **Salah:** Bingung kapan jumlah, kapan kurang.
✅ **Benar:** Kalau koefisien tandanya sama → kurangkan. Kalau beda tanda → jumlahkan.

## F. METODE GRAFIK

**Langkah:**
1. Gambar garis persamaan (1)
2. Gambar garis persamaan (2) di bidang yang sama
3. Cari titik potong kedua garis
4. Titik potong = solusi

**Contoh:** Selesaikan x + y = 5 dan 2x - y = 4

Garis 1 (x + y = 5): lewat (5, 0) dan (0, 5)
Garis 2 (2x - y = 4): lewat (2, 0) dan (0, -4)

Titik potong: (3, 2) → solusi SPLDV.

**Kelebihan metode grafik:** Kamu bisa langsung lihat apakah ada solusi atau enggak.

**Kekurangan:** Kurang akurat kalau gambarnya nggak presisi. Cocok buat estimasi.

## G. JENIS-JENIS SOLUSI SPLDV

### 1. Solusi Tunggal — Garis Berpotongan

Terjadi kalau **gradien kedua garis berbeda**.
Ciri aljabar: a₁/a₂ ≠ b₁/b₂

Contoh: x + y = 5 dan 2x - y = 4 → solusi (3, 2)
Garisnya berpotongan di satu titik.

### 2. Tidak Ada Solusi — Garis Sejajar

Terjadi kalau **gradien sama** tapi **perpotongan Y berbeda**.
Ciri aljabar: a₁/a₂ = b₁/b₂ ≠ c₁/c₂

Contoh: x + y = 5 dan x + y = 3
Kalau dikurang: (x + y) - (x + y) = 5 - 3 → 0 = 2 ❌ (Salah!)
Berarti nggak ada (x, y) yang memenuhi keduanya.

### 3. Infinit Solusi — Garis Berimpit

Terjadi kalau **kedua persamaan sebenarnya sama** (salah satu adalah kelipatan yang lain).
Ciri aljabar: a₁/a₂ = b₁/b₂ = c₁/c₂

Contoh: x + y = 5 dan 2x + 2y = 10
Persamaan (2) = 2 × persamaan (1). Setiap titik di garis itu adalah solusi.

### ❌ Kesalahan Umum — Jenis Solusi

❌ **Salah:** Pikir setiap SPLDV pasti punya solusi.
✅ **Benar:** Ada SPLDV yang nggak punya solusi (garis sejajar).

❌ **Salah:** Pikir "infinit solusi" berarti semua nilai x dan y mungkin.
✅ **Benar:** "Infinit" berarti tak terhingga titik di garis itu, bukan semua titik di bidang Kartesius.

## H. APLIKASI SPLDV — MASALAH NYATA

Ini bagian paling seru! SPLDV bisa dipakai buat nyelesain masalah sehari-hari.

### Contoh 1: Masalah Harga Barang

Siti membeli 2 pensil dan 3 buku seharga Rp 12.000. Budi membeli 4 pensil dan 1 buku seharga Rp 11.000. Berapa harga satu pensil dan satu buku?

**Step 1 — Tentukan variabel:**
x = harga 1 pensil
y = harga 1 buku

**Step 2 — Buat model matematika:**
2x + 3y = 12.000 ... (1)
4x + y = 11.000 ... (2)

**Step 3 — Selesaikan (pakai eliminasi):**
(1) × 1: 2x + 3y = 12.000
(2) × 3: 12x + 3y = 33.000
------------------------ (-)
-10x = -21.000
x = 2.100

(1): 2(2.100) + 3y = 12.000
4.200 + 3y = 12.000
3y = 7.800
y = 2.600

**Verifikasi:** 4(2.100) + 2.600 = 8.400 + 2.600 = 11.000 ✓

**Jawaban:** Harga 1 pensil = Rp 2.100, 1 buku = Rp 2.600.

### Contoh 2: Masalah Umur

Jumlah umur Ayah dan Ibu adalah 70 tahun. Selisih umur mereka adalah 4 tahun (Ayah lebih tua). Berapa umur masing-masing?

**Step 1:** x = umur Ayah, y = umur Ibu

**Step 2:**
x + y = 70 ... (1)
x - y = 4 ... (2)

**Step 3:** Jumlahkan (1) dan (2):
(x + y) + (x - y) = 70 + 4
2x = 74
x = 37

Substitusi: 37 + y = 70 → y = 33

**Jawaban:** Ayah 37 tahun, Ibu 33 tahun.

### Contoh 3: Masalah Perjalanan

Dua mobil dari kota A ke kota B (jarak 180 km). Mobil A kecepatan 60 km/jam berangkat pukul 08.00. Mobil B kecepatan 90 km/jam berangkat pukul 08.30. Kapan mobil B menyusul mobil A?

**Step 1:** Misal t = waktu tempuh mobil A (dalam jam sejak 08.00)

Jarak mobil A: d = 60t
Jarak mobil B: d = 90(t - 0,5)

**Step 2:** Saat tersusul, jarak mereka sama.
60t = 90(t - 0,5)
60t = 90t - 45
-30t = -45
t = 1,5 jam

**Step 3:** Waktu: 08.00 + 1,5 jam = 09.30.

**Jawaban:** Mobil B menyusul mobil A pukul 09.30.

## I. LATIHAN SOAL

### Level Dasar

1. Mana yang termasuk PL2V?
   a. 2x + y = 7
   b. x² + y = 5
   c. 3x - 2y = 10
   d. x + y + z = 8

2. Tentukan 4 pasangan (x, y) untuk x + 2y = 8.

3. Gambar grafik dari 2x - y = 6 (tentukan titik potong sumbu X dan Y).

### Level Menengah

4. Selesaikan dengan substitusi:
   x + y = 7
   2x - y = 5

5. Selesaikan dengan eliminasi:
   3x + 2y = 12
   2x - y = 1

6. Tentukan jenis solusi SPLDV berikut tanpa menggambar:
   a. x + y = 4 dan 2x + 2y = 8
   b. x + y = 4 dan x + y = 6
   c. x + y = 4 dan x - y = 2

### Level Sulit

7. Harga 2 kg apel dan 3 kg jeruk = Rp 47.000. Harga 3 kg apel dan 2 kg jeruk = Rp 53.000. Tentukan harga 1 kg apel dan 1 kg jeruk.

8. Jumlah dua bilangan adalah 25. Tiga kali bilangan pertama dikurangi bilangan kedua = 15. Tentukan kedua bilangan tersebut.

9. Dua tahun lalu, umur Ayah 6 kali umur anak. Delapan belas tahun lagi, umur Ayah 2 kali umur anak. Berapa umur Ayah dan anak sekarang?

### Kunci Jawaban

**Soal 1:** a dan c.

**Soal 2:** x + 2y = 8.
| x | y | (x, y) |
|---|--------|
| 0 | 4 | (0, 4) |
| 2 | 3 | (2, 3) |
| 4 | 2 | (4, 2) |
| 6 | 1 | (6, 1) |

**Soal 3:** 2x - y = 6.
Titik potong X: y = 0 → 2x = 6 → x = 3 → (3, 0)
Titik potong Y: x = 0 → -y = 6 → y = -6 → (0, -6)

**Soal 4:** Substitusi
x + y = 7 → x = 7 - y
2(7 - y) - y = 5 → 14 - 2y - y = 5 → 14 - 3y = 5 → -3y = -9 → y = 3
x = 7 - 3 = 4
Jawaban: (4, 3)

**Soal 5:** Eliminasi
3x + 2y = 12 ... (1)
2x - y = 1 ... (2)
(2) × 2: 4x - 2y = 2 ... (3)
(1) + (3): 7x = 14 → x = 2
(1): 3(2) + 2y = 12 → 6 + 2y = 12 → 2y = 6 → y = 3
Jawaban: (2, 3)

**Soal 6:**
a. 2x + 2y = 8 = 2(x + y = 4) → garis berimpit → infinit solusi
b. x + y = 4 dan x + y = 6 → sejajar → tidak ada solusi
c. x + y = 4 dan x - y = 2 → gradien beda → solusi tunggal

**Soal 7:** x = apel, y = jeruk
2x + 3y = 47.000 ... (1)
3x + 2y = 53.000 ... (2)
(1) × 3: 6x + 9y = 141.000
(2) × 2: 6x + 4y = 106.000
(-): 5y = 35.000 → y = 7.000
(1): 2x + 21.000 = 47.000 → 2x = 26.000 → x = 13.000
Harga: apel Rp 13.000/kg, jeruk Rp 7.000/kg.

**Soal 8:** x = bilangan pertama, y = bilangan kedua
x + y = 25
3x - y = 15
Jumlahkan: 4x = 40 → x = 10
10 + y = 25 → y = 15
Bilangan: 10 dan 15.

**Soal 9:** x = umur Ayah, y = umur anak
x - 2 = 6(y - 2) → x = 6y - 10 ... (1)
x + 18 = 2(y + 18) → x = 2y + 18 ... (2)
6y - 10 = 2y + 18
4y = 28 → y = 7
x = 6(7) - 10 = 32
Ayah 32 tahun, anak 7 tahun.

## J. RINGKASAN — CARA MEMILIH METODE

| Situasi | Metode Terbaik |
|---------|---------------|
| Salah satu variabel udah sendiri (x = ... atau y = ...) | Substitusi |
| Koefisien variabel udah sama | Eliminasi (langsung jumlah/kurang) |
| Koefisien nggak sama tapi kelipatan sederhana | Eliminasi (kalikan dulu) |
| Ingin lihat visualisasi | Grafik |
| Koefisien angka rumit atau pecahan | Eliminasi |
| Soal cerita dengan angka kecil | Substitusi |

**Tips sukses SPLDV:**
1. Pahami soal cerita dulu, baru tentuin variabel
2. Selalu verifikasi jawaban
3. Latihan pilih metode yang paling efisien
4. Hati-hati sama tanda negatif

Selamat latihan! SPLDV itu kayak detektif — kamu punya dua petunjuk (persamaan) buat nemuin dua hal yang belum diketahui. Makin sering latihan, makin jago!
