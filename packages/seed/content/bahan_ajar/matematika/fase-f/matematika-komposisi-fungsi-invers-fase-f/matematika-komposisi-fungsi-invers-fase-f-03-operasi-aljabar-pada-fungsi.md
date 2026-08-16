---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 3
part_title: Operasi Aljabar pada Fungsi
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 3: Operasi Aljabar pada Fungsi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Operasi Aljabar pada Fungsi

## Tujuan Bagian

Setelah bagian ini, kamu akan:
- Memahami bahwa **fungsi bisa dijumlah, dikurangi, dikali, dibagi** seperti bilangan biasa — menghasilkan fungsi baru, bukan angka.
- Bisa menghitung operasi aljabar fungsi dan menentukan domain fungsi hasil operasi.
- Menyadari bahwa **domain hasil operasi bergantung pada domain-domain fungsi asalnya** — ini adalah konsep penting yang sering terlewat.
- Menerapkan operasi fungsi dalam konteks dunia nyata yang melibatkan kombinasi proses.

## Konsep Mendalam: Fungsi Sebagai Objek Aljabar

Di awal pelajaran fungsi, kita tahu bahwa fungsi adalah aturan yang memetakan nilai. Tapi fungsi juga bisa diperlakukan seperti **bilangan** — mereka bisa dijumlah, dikurangi, dikali, dibagi.

Bayangkan kamu punya dua proses produksi:
- Proses A mengubah bahan baku dengan rumus f(t) → hasilnya 50t unit per hari.
- Proses B juga mengubah bahan baku dengan rumus g(t) → hasilnya 30t unit per hari.

Kalau kedua proses berjalan **bersamaan** (bukan berantai), output totalnya adalah:
```
(f + g)(t) = f(t) + g(t) = 50t + 30t = 80t
```

Ini adalah **fungsi baru** yang hasilnya bisa dievaluasi di nilai t apapun. Artinya: kami tidak hanya menghitung dua bilangan, tapi membuat aturan/fungsi baru.

Operasi yang dimungkinkan:
- **(f + g)(x) = f(x) + g(x)** — jumlah
- **(f − g)(x) = f(x) − g(x)** — selisih
- **(f · g)(x) = f(x) · g(x)** — hasil kali
- **(f / g)(x) = f(x) / g(x)** — hasil bagi, dengan syarat g(x) ≠ 0

**Domain hasil operasi:** inilah kunci yang sering terlewat. Domain dari (f + g) adalah **irisan domain f dan domain g** — titik-titik di mana **kedua f dan g terdefinisi**.

Contoh: f(x) = √x (domain [0, ∞)) dan g(x) = 1/(x − 2) (domain ℝ \ {2}). Maka (f + g) terdefinisi hanya di x yang memenuhi **kedua** syarat:
- x ≥ 0 (dari f)
- x ≠ 2 (dari g)

Domain (f + g) = [0, 2) ∪ (2, ∞).

## Contoh Bertingkat

### Mudah: Operasi Aljabar dengan Fungsi Linear Sederhana

**Soal:** Diketahui f(x) = 2x dan g(x) = x + 3. Tentukan (f + g)(x), (f − g)(x), (f · g)(x), dan (f / g)(x), serta domain masing-masing.

*Pembahasan:*
- **(f + g)(x)** = f(x) + g(x) = 2x + (x + 3) = **3x + 3**
  - Domain: domain f ∩ domain g = ℝ ∩ ℝ = **ℝ**

- **(f − g)(x)** = f(x) − g(x) = 2x − (x + 3) = **x − 3**
  - Domain: **ℝ**

- **(f · g)(x)** = f(x) · g(x) = 2x · (x + 3) = **2x² + 6x**
  - Domain: **ℝ**

- **(f / g)(x)** = f(x) / g(x) = 2x / (x + 3)
  - Domain: ℝ \ {−3} (karena g(−3) = 0)
  - Hasil: **2x / (x + 3)**

**Kunci:** karena kedua fungsi asli domain ℝ, operasi penjumlahan/pengurangan/perkalian juga domain ℝ. Hanya pembagian yang perlu mengecualikan pembuat nol penyebut.

### Menengah: Operasi dengan Fungsi Rasional

**Soal:** Diketahui f(x) = 1/(x − 1) dan g(x) = 1/(x − 2). Tentukan (f + g)(x) dan domainnya.

*Pembahasan:*
- Domain f = ℝ \ {1}
- Domain g = ℝ \ {2}
- Domain (f + g) = domain f ∩ domain g = ℝ \ {1, 2}

Sekarang hitung (f + g)(x):
```
(f + g)(x) = 1/(x − 1) + 1/(x − 2)
           = (x − 2) / [(x − 1)(x − 2)] + (x − 1) / [(x − 1)(x − 2)]
           = [(x − 2) + (x − 1)] / [(x − 1)(x − 2)]
           = (2x − 3) / [(x − 1)(x − 2)]
           = (2x − 3) / (x² − 3x + 2)
```

**Hasil: (f + g)(x) = (2x − 3) / (x² − 3x + 2), domain = ℝ \ {1, 2}**

Perhatian: penyebut x² − 3x + 2 = (x − 1)(x − 2), jadi pembuat nol adalah x = 1 dan x = 2, yang sudah terprediksi dari domain f dan g.

### Menantang (HOTS): Operasi dengan Fungsi Komposit

**Soal:** Diketahui f(x) = √(x − 2) dan g(x) = √(6 − x). Tentukan (f · g)(x), domainnya, dan tentukan nilai maksimum (f · g)(x).

*Pembahasan:*
- Domain f: x − 2 ≥ 0 → x ≥ 2, jadi domain f = [2, ∞)
- Domain g: 6 − x ≥ 0 → x ≤ 6, jadi domain g = (−∞, 6]
- Domain (f · g) = [2, ∞) ∩ (−∞, 6] = **[2, 6]**

Hitung (f · g)(x):
```
(f · g)(x) = √(x − 2) · √(6 − x) = √[(x − 2)(6 − x)]
```

Untuk menemukan maksimum, biarkan u = (x − 2)(6 − x):
```
u = (x − 2)(6 − x)
  = 6x − x² − 12 + 2x
  = −x² + 8x − 12
```

Ini adalah parabola terbuka ke bawah dengan vertex di x = −b/(2a) = −8/(2·(−1)) = 4.

Verifikasi: x = 4 ada dalam [2, 6]. ✅

u(4) = (4 − 2)(6 − 4) = 2 · 2 = 4

**(f · g)(4)** = √4 = **2**

**Hasil: (f · g)(x) = √[(x − 2)(6 − x)], domain = [2, 6], nilai maksimum = 2 (dicapai saat x = 4).**

## Miskonsepsi Umum

- ❌ "Domain (f + g) adalah gabungan domain f dan domain g." → ✅ Salah! Domain (f + g) adalah **irisan** (intersection), bukan gabungan. Kamu butuh titik yang **kedua-duanya terdefinisi**.

- ❌ "Kalau f dan g keduanya fungsi kontinu, maka (f · g) juga kontinu di semua titik." → ✅ Benar untuk perkalian, tapi belum tentu untuk pembagian. (f / g) bisa terputus di mana g(x) = 0.

- ❌ "(f / g)(x) domain-nya adalah domain f saja." → ✅ Tidak. Domain (f / g) adalah titik di domain f **dan** domain g **dan** g(x) ≠ 0. Ada tiga syarat.

- ❌ "Operasi aljabar fungsi menghasilkan bilangan, bukan fungsi baru." → ✅ Salah. (f + g)(x) adalah **fungsi baru** yang bisa dievaluasi di berbagai x, bukan bilangan tunggal.

## Koneksi & Aplikasi

- **Ke komposisi:** operasi aljabar dan komposisi keduanya menggabungkan dua fungsi, tapi cara berbeda. Operasi aljabar bekerja "per nilai x" (operasikan output), komposisi bekerja "bertahap" (output pertama menjadi input kedua).
- **Ke dunia nyata:**
  - Ekonomi: penerimaan total = penerimaan f(x) + penerimaan g(x). Keuntungan = penerimaan − biaya = (f − g)(x).
  - Fisika: kecepatan resultan dalam dua arah (f + g)(x). Gaya efektif = gaya 1 − gaya gesek = (f − g)(x).
  - Biologi: populasi total = populasi spesies A + populasi spesies B = (f + g)(t).

## Latihan Mandiri

1. Diketahui f(x) = x² dan g(x) = 2x + 1. Tentukan (f · g)(x) dan domainnya.

2. Diketahui f(x) = 1/(x + 1) dan g(x) = 3/(x − 2). Tentukan (f + g)(x) dan domainnya, lalu sederhanakan.

3. Diketahui f(x) = √x dan g(x) = √(9 − x²). Tentukan domain (f · g)(x).

4. Diketahui f(x) = x − 1 dan g(x) = x² − 1. Tentukan (g / f)(x) dan domainnya.

## Kunci Jawaban

1. **f(x) = x², g(x) = 2x + 1**
   - (f · g)(x) = x² · (2x + 1) = **2x³ + x²**
   - Domain: ℝ ∩ ℝ = **ℝ**

2. **f(x) = 1/(x + 1), g(x) = 3/(x − 2)**
   - Domain f = ℝ \ {−1}, domain g = ℝ \ {2}
   - Domain (f + g) = ℝ \ {−1, 2}
   - (f + g)(x) = 1/(x + 1) + 3/(x − 2) = [(x − 2) + 3(x + 1)] / [(x + 1)(x − 2)] = (x − 2 + 3x + 3) / [(x + 1)(x − 2)] = **(4x + 1) / [(x + 1)(x − 2)]**
   - Atau: **(4x + 1) / (x² − x − 2)**

3. **f(x) = √x, g(x) = √(9 − x²)**
   - Domain f: x ≥ 0
   - Domain g: 9 − x² ≥ 0 → x² ≤ 9 → −3 ≤ x ≤ 3
   - Domain (f · g) = [0, ∞) ∩ [−3, 3] = **[0, 3]**

4. **f(x) = x − 1, g(x) = x² − 1**
   - g(x) = x² − 1 = (x − 1)(x + 1)
   - (g / f)(x) = (x² − 1) / (x − 1) = (x − 1)(x + 1) / (x − 1) = **x + 1** (untuk x ≠ 1)
   - Domain: ℝ \ {1}
   - Perhatian: meskipun setelah penyederhanaan hasilnya linear, domain tetap mengecualikan x = 1 (di titik itu g/f undefined karena pembagi nol).

## Rangkuman

- **Operasi aljabar fungsi** (penjumlahan, pengurangan, perkalian, pembagian) menghasilkan fungsi baru, bukan bilangan.
- **Domain hasil operasi** adalah irisan domain fungsi-fungsi yang dioperasikan. Untuk pembagian, tambahkan syarat bahwa penyebut tidak nol.
- Penyederhanaan aljabar (seperti pembatalan faktor) harus dilakukan dengan hati-hati — domain hasil tetap mempertahankan pembatasan dari fungsi asal, bahkan setelah penyederhanaan.
- Operasi aljabar fungsi berbeda dari komposisi fungsi: operasi aljabar bekerja "per nilai", sementara komposisi bekerja "bertahap".
- Banyak situasi dunia nyata melibatkan kombinasi proses yang bisa dimodelkan dengan operasi aljabar fungsi.
