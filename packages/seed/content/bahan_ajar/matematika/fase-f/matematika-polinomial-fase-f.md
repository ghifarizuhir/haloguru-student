---
source_slug: matematika-polinomial-fase-f
label: "Matematika - Polinomial (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Polinomial (Suku Banyak)
difficulty: Menantang (HOTS)
---
# Polinomial (Suku Banyak)

Hei! Pernahkah kamu bertanya-tanya, bagaimana insinyur menghitung volume kotak yang terbuat dari selembar karton? Atau bagaimana desainer jembatan menggambarkan lengkungan indah itu dalam sebuah persamaan? Jawabannya ada pada **polinomial** — suku banyak yang ternyata ada di mana-mana di sekitar kita.

Bab ini memang punya reputasi menantang, tapi jangan khawatir. Kita akan membangunnya selangkah demi selangkah: dari mengenal bentuknya, mengoperasikannya, hingga membongkar "rahasia tersembunyi"-nya berupa faktor-faktor dan akar-akar. Dengan satu trik cerdas bernama **skema Horner**, yang bahkan dipakai komputer modern, kamu akan melihat bahwa matematika bisa sangat efisien — dan elegan. Ayo mulai!

## Apa yang Akan Kamu Pelajari

- Apa itu polinomial, derajat, dan koefisien — serta cara membacanya dengan benar
- Cara menjumlahkan, mengurangkan, dan mengalikan polinomial
- Dua cara menghitung nilai polinomial: substitusi langsung dan skema Horner yang efisien
- Cara membagi polinomial secara bersusun maupun dengan skema Horner
- Teorema Sisa: jalan pintas untuk menentukan sisa tanpa membagi penuh
- Teorema Faktor: kunci untuk menemukan faktor-faktor polinomial
- Cara mencari semua akar polinomial dan hubungan akar dengan koefisien

---

## 1. Mengenal Polinomial: Definisi, Derajat, dan Koefisien

**Polinomial** (atau suku banyak) dalam variabel x adalah bentuk aljabar yang ditulis seperti ini:

**P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₂x² + a₁x + a₀**

Terlihat rumit? Mari kita bedah satu per satu:

- **aₙ, aₙ₋₁, …, a₀** adalah **koefisien** — angka-angka yang mengali setiap suku. Boleh negatif, boleh pecahan, asal bilangan real.
- **n** adalah bilangan cacah (0, 1, 2, 3, …) — pangkat tertinggi variabel x.
- **aₙ ≠ 0** — koefisien paling depan tidak boleh nol.
- **n** disebut **derajat** polinomial.
- **aₙ** disebut **koefisien utama** (koefisien suku berderajat tertinggi).
- **a₀** disebut **suku konstanta** (suku yang tidak mengandung x).

**Contoh konkret:** P(x) = 2x³ − 5x² + 4x − 7

- Derajat: **3** (kubik), karena pangkat tertinggi adalah 3
- Koefisien utama: **2**
- Suku konstanta: **−7**
- Koefisien x²: **−5**, koefisien x: **4**

> **Tahukah kamu?** Kata "polinomial" berasal dari bahasa Latin *poly* (banyak) dan *nomen* (nama/suku). Jadi polinomial benar-benar berarti "banyak suku"! Suku tunggal (misal 3x²) disebut monomial, dua suku (misal x + 2) disebut binomial, dan tiga suku (misal x² − x + 1) disebut trinomial.

**Yang BUKAN polinomial:**
- 3x⁻² (pangkat negatif — tidak diizinkan)
- √x = x^(1/2) (pangkat pecahan — tidak diizinkan)
- 5/x = 5x⁻¹ (pangkat negatif — tidak diizinkan)

Ingat: semua pangkat variabel dalam polinomial harus **bilangan cacah** (0, 1, 2, 3, ...).

**Kesamaan polinomial:** Dua polinomial dikatakan **sama** jika dan hanya jika koefisien dari suku-suku berderajat sama bernilai sama. Misalnya jika ax² + bx + c = 3x² − 2x + 5, maka pasti a = 3, b = −2, dan c = 5. Sifat ini sering dipakai untuk mencari nilai koefisien yang belum diketahui.

---

## 2. Operasi pada Polinomial

Seperti bilangan biasa, polinomial bisa dijumlahkan, dikurangkan, dan dikalikan. Kuncinya satu: **kumpulkan suku-suku sejenis** (suku yang pangkat variabelnya sama).

### Penjumlahan dan Pengurangan

Tambahkan atau kurangkan koefisien dari suku-suku yang berderajat sama:

(2x² + 3x − 1) + (x² − 5x + 4)
= (2 + 1)x² + (3 − 5)x + (−1 + 4)
= **3x² − 2x + 3**

Mudah, bukan? Bayangkan seperti menjumlahkan "apel dengan apel" dan "jeruk dengan jeruk" — suku x² hanya bisa digabung dengan suku x².

### Perkalian

Kalikan setiap suku dari polinomial pertama dengan setiap suku dari polinomial kedua (sifat distributif), lalu gabungkan suku sejenis.

### Contoh Soal 1

Tentukan hasil kali (x + 2)(x² − 3x + 1).

**Penyelesaian:**

Kalikan setiap suku:
- x dikalikan (x² − 3x + 1): x³ − 3x² + x
- 2 dikalikan (x² − 3x + 1): 2x² − 6x + 2

Gabungkan dan kumpulkan suku sejenis:
x³ + (−3 + 2)x² + (1 − 6)x + 2 = **x³ − x² − 5x + 2**

> **Tips:** Selalu tulis polinomial dalam urutan menurun (derajat tertinggi di depan) sebelum beroperasi. Ini mencegah kesalahan suku yang terlewat.

---

## 3. Nilai Polinomial: Substitusi Langsung dan Skema Horner

Setelah kita punya polinomial, kita sering perlu **menghitung nilainya** pada suatu titik — misalnya menghitung volume kotak ketika panjang sisinya 5 cm, atau menghitung tinggi jembatan pada posisi tertentu.

### Cara 1: Substitusi Langsung

Ganti variabel x dengan nilai yang diinginkan, lalu hitung.

Contoh: P(x) = x³ − 2x² + x − 5, berapa P(3)?
P(3) = 3³ − 2(3²) + 3 − 5 = 27 − 18 + 3 − 5 = **7**

Cara ini mudah dipahami, tetapi untuk polinomial berderajat tinggi dengan banyak suku, rawan salah hitung.

### Cara 2: Skema Horner (Cara Efisien)

Skema Horner adalah metode sistematis yang menyusun perhitungan agar **lebih cepat dan lebih sedikit kesalahan**. Idenya: tulis koefisien dari derajat tertinggi ke konstanta, lalu hitung kolom demi kolom menggunakan aturan:

**nilai baru = koefisien + (k × nilai kolom sebelumnya)**

di mana k adalah nilai x yang disubstitusikan.

> **Tahukah kamu?** Skema Horner dinamai dari matematikawan Inggris William George Horner (1786–1837). Metode ini digunakan oleh komputer modern untuk menghitung nilai polinomial karena meminimalkan jumlah operasi perkalian yang diperlukan — lebih hemat waktu komputasi!

### Contoh Soal 2

Hitung nilai P(x) = 2x³ − 6x² + 2x − 1 untuk x = 3 dengan skema Horner.

**Penyelesaian:**

Koefisien dari derajat tertinggi: **2, −6, 2, −1** (derajat 3, 2, 1, 0)
Nilai k = 3.

Susun tabel Horner:

|        | 2 | −6 | 2 | −1 |
| ------ | - | -- | - | -- |
| k = 3  | ↓ |  6 | 0 |  6 |
| hasil  | 2 |  0 | 2 | **5** |

Langkah demi langkah:
1. Turunkan 2 (koefisien pertama langsung ke baris hasil)
2. 3 × 2 = 6 → (−6) + 6 = 0
3. 3 × 0 = 0 → 2 + 0 = 2
4. 3 × 2 = 6 → (−1) + 6 = 5

Angka terakhir adalah nilai polinomial: **P(3) = 5**

---

## 4. Pembagian Polinomial

Selain empat operasi dasar, polinomial juga bisa **dibagi**. Ini adalah keterampilan krusial karena menjadi pintu masuk ke teorema sisa, teorema faktor, dan pencarian akar.

Hubungan dasar pembagian polinomial:

**P(x) = d(x) · H(x) + S(x)**

- **P(x)**: yang dibagi (dividend)
- **d(x)**: pembagi (divisor)
- **H(x)**: hasil bagi (quotient)
- **S(x)**: sisa (remainder), dengan derajat sisa < derajat pembagi

Mirip pembagian bilangan biasa! Kalau kamu membagi 17 ÷ 5, hasilnya 3 sisa 2, ditulis 17 = 5 × 3 + 2. Polinomial bekerja dengan cara yang sama.

Ada dua cara membagi polinomial:

**Cara bersusun (long division):** Mirip pembagian bersusun bilangan bulat. Cocok untuk pembagi berderajat dua ke atas.

**Skema Horner:** Cara lebih singkat, tetapi **hanya berlaku bila pembaginya berbentuk (x − k)**. Baris hasil dari skema Horner memberikan **koefisien hasil bagi**, dan **angka terakhir adalah sisa**.

### Contoh Soal 3

Bagilah P(x) = x³ − 6x² + 11x − 6 oleh (x − 1) dengan skema Horner.

**Penyelesaian:**

Pembagi (x − 1) berarti k = 1.
Koefisien P(x): **1, −6, 11, −6**

|       | 1 | −6 | 11 | −6 |
| ----- | - | -- | -- | -- |
| k = 1 | ↓ |  1 | −5 |  6 |
| hasil | 1 | −5 |  6 | **0** |

Langkah:
1. Turunkan 1
2. 1 × 1 = 1 → (−6) + 1 = −5
3. 1 × (−5) = −5 → 11 + (−5) = 6
4. 1 × 6 = 6 → (−6) + 6 = 0

Hasil bagi: koefisien 1, −5, 6 → **H(x) = x² − 5x + 6**
Sisa: **0**

Jadi P(x) = (x − 1)(x² − 5x + 6). Karena sisanya nol, berarti (x − 1) adalah faktor dari P(x)!

> **Penting!** Pastikan polinomial yang dibagi ditulis lengkap dalam urutan menurun. Jika ada suku yang "hilang" (misal tidak ada suku x²), koefisiennya ditulis **0** agar skema Horner tetap benar. Contoh: x³ + 2 ditulis dengan koefisien 1, **0**, **0**, 2.

---

## 5. Teorema Sisa: Jalan Pintas yang Cerdas

Bayangkan kamu diminta menentukan sisa pembagian sebuah polinomial berderajat 5 oleh (x − 3). Melakukan pembagian penuh panjang sekali! Untungnya ada teorema yang menghemat semua itu.

**Teorema Sisa** menyatakan:

> Jika polinomial P(x) dibagi oleh **(x − k)**, maka **sisanya sama dengan P(k)**.

Secara rumus: **S = P(k)**

Untuk pembagi berbentuk **(ax − b)**, sisanya adalah **P(b/a)**.

Mengapa ini benar? Dari persamaan pembagian P(x) = (x − k) · H(x) + S, kalau kita substitusi x = k:
P(k) = (k − k) · H(k) + S = 0 · H(k) + S = S

Jadi sisa selalu sama dengan nilai polinomial di titik x = k. Brilian!

### Contoh Soal 4

Tentukan sisa pembagian P(x) = 2x³ − 3x² + x + 4 oleh (x − 2), tanpa melakukan pembagian penuh.

**Penyelesaian:**

Menurut Teorema Sisa, sisa = P(2):

P(2) = 2(2)³ − 3(2)² + (2) + 4
     = 2(8) − 3(4) + 2 + 4
     = 16 − 12 + 2 + 4
     = **10**

Jadi sisa pembagian P(x) oleh (x − 2) adalah **10** — tanpa perlu repot membagi!

> **Tahukah kamu?** Teorema Sisa ternyata juga berguna dalam kriptografi (ilmu keamanan data) dan komputasi modular. Saat komputer menghitung sisa pembagian bilangan besar, ide yang digunakan secara konseptual sama dengan Teorema Sisa!

---

## 6. Teorema Faktor: Menemukan Faktor Polinomial

Teorema Faktor adalah "adik" dari Teorema Sisa — dan justru ini yang paling sering dipakai untuk memfaktorkan polinomial berderajat tinggi.

**Teorema Faktor** menyatakan:

> **(x − k)** adalah faktor dari P(x) **jika dan hanya jika P(k) = 0**

Ditulis singkat: **(x − k) faktor P(x) ⟺ P(k) = 0**

Hubungannya dengan Teorema Sisa sangat jelas: kalau sisa pembagian adalah 0, berarti tidak ada sisa, dan pembagi itulah faktornya.

**Bagaimana mencari kandidat k?** Untuk polinomial dengan koefisien bilangan bulat, teorema akar rasional menyatakan bahwa kandidat akar rasional adalah:

**k = ±(faktor suku konstanta) / (faktor koefisien utama)**

Jadi kalau P(x) = x³ − 6x² + 11x − 6, kandidat akar adalah ±1, ±2, ±3, ±6 (faktor dari 6, karena koefisien utama = 1). Cukup uji satu per satu!

### Contoh Soal 5

Tunjukkan bahwa (x + 2) adalah faktor dari P(x) = x³ + 2x² − x − 2, lalu faktorkan P(x) selengkapnya.

**Penyelesaian:**

Pembagi (x + 2) berarti k = −2. Uji apakah P(−2) = 0:

P(−2) = (−2)³ + 2(−2)² − (−2) − 2
       = −8 + 2(4) + 2 − 2
       = −8 + 8 + 2 − 2
       = **0** ✓

Karena P(−2) = 0, maka (x + 2) adalah faktor dari P(x).

Sekarang bagi P(x) oleh (x + 2) dengan Horner (k = −2), koefisien: 1, 2, −1, −2:

|        |  1 |  2 | −1 | −2 |
| ------ | -- | -- | -- | -- |
| k = −2 |  ↓ | −2 |  0 |  2 |
| hasil  |  1 |  0 | −1 | **0** |

Hasil bagi: **x² − 1**

Faktorkan x² − 1 lebih lanjut: x² − 1 = (x − 1)(x + 1)

Jadi: **P(x) = (x + 2)(x − 1)(x + 1)**

Pemfaktoran lengkap selesai! Tiga faktor linear yang rapi.

> **Penting!** Setelah menemukan satu faktor dengan Horner dan mendapatkan hasil bagi berderajat dua, selalu coba faktorkan lagi hasilnya dengan metode biasa (faktorkan trinomial kuadrat). Proses ini disebut "menurunkan derajat" (degree reduction).

---

## 7. Akar-akar Polinomial dan Hubungan dengan Koefisien

### Mencari Akar-akar

**Akar polinomial** adalah nilai x yang membuat P(x) = 0. Strategi umum untuk mencari semua akar:

1. **Uji kandidat** akar rasional (dari faktor konstanta dibagi faktor koefisien utama)
2. **Verifikasi** dengan menghitung P(k) — bila nol, k adalah akar
3. **Bagi** P(x) oleh (x − k) dengan Horner untuk mendapat polinomial berderajat lebih rendah
4. **Ulangi** langkah 1–3 pada polinomial baru sampai berderajat dua
5. **Faktorkan** atau gunakan rumus kuadrat untuk polinomial sisa

Proses ini kadang disebut "mengupas" faktor satu per satu, seperti mengupas lapisan bawang.

### Hubungan Akar dan Koefisien (Rumus Vieta)

Ini trik yang sangat berguna: kamu bisa mengetahui jumlah dan hasil kali akar **tanpa mencarinya satu per satu**, langsung dari koefisien!

**Untuk polinomial kubik ax³ + bx² + cx + d = 0** dengan akar-akar x₁, x₂, x₃:

| Relasi | Rumus |
| ------ | ----- |
| Jumlah akar | x₁ + x₂ + x₃ = **−b/a** |
| Jumlah hasil kali dua akar | x₁x₂ + x₁x₃ + x₂x₃ = **c/a** |
| Hasil kali semua akar | x₁ · x₂ · x₃ = **−d/a** |

**Untuk persamaan kuadrat ax² + bx + c = 0** dengan akar-akar x₁, x₂:

| Relasi | Rumus |
| ------ | ----- |
| Jumlah akar | x₁ + x₂ = **−b/a** |
| Hasil kali akar | x₁ · x₂ = **c/a** |

Rumus ini disebut **relasi Vieta**, dinamai dari matematikawan Prancis François Viète yang hidup pada abad ke-16.

> **Tahukah kamu?** Relasi Vieta bukan hanya untuk soal teori. Dalam fisika dan teknik, akar-akar polinomial sering kali mewakili frekuensi getaran alami, kecepatan kritis, atau nilai kesetimbangan sistem. Mengetahui jumlah dan hasil kali akar tanpa mencarinya satu per satu sangat menghemat waktu analisis!

### Contoh Soal 6

Persamaan x³ − 6x² + 11x − 6 = 0 memiliki akar-akar x₁, x₂, x₃. Tentukan (a) jumlah akar, (b) hasil kali akar, kemudian (c) tentukan semua akar-akarnya.

**Penyelesaian:**

Identifikasi koefisien: a = 1, b = −6, c = 11, d = −6.

**(a) Jumlah akar:**
x₁ + x₂ + x₃ = −b/a = −(−6)/1 = **6**

**(b) Hasil kali akar:**
x₁ · x₂ · x₃ = −d/a = −(−6)/1 = **6**

**(c) Mencari akar-akar:**
Kandidat akar: ±1, ±2, ±3, ±6

Uji x = 1: P(1) = 1 − 6 + 11 − 6 = 0 ✓ → x = 1 adalah akar.

Bagi dengan Horner (k = 1), koefisien: 1, −6, 11, −6:

|       | 1 | −6 | 11 | −6 |
| ----- | - | -- | -- | -- |
| k = 1 | ↓ |  1 | −5 |  6 |
| hasil | 1 | −5 |  6 | **0** |

Hasil bagi: x² − 5x + 6

Faktorkan: x² − 5x + 6 = (x − 2)(x − 3)

Jadi: P(x) = (x − 1)(x − 2)(x − 3)

**Akar-akarnya: x₁ = 1, x₂ = 2, x₃ = 3**

Verifikasi dengan relasi Vieta:
- Jumlah: 1 + 2 + 3 = **6** ✓
- Hasil kali: 1 × 2 × 3 = **6** ✓

Cocok sempurna!

---

## 8. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| ------ | ----- |
| Bentuk umum polinomial | P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀, aₙ ≠ 0 |
| Derajat polinomial | Pangkat tertinggi variabel x |
| Algoritma pembagian | P(x) = d(x) · H(x) + S(x) |
| Skema Horner (aturan kolom) | nilai baru = koefisien + (k × nilai kolom sebelumnya) |
| Teorema Sisa | Sisa P(x) ÷ (x − k) = P(k) |
| Teorema Sisa untuk (ax − b) | Sisa = P(b/a) |
| Teorema Faktor | (x − k) faktor P(x) ⟺ P(k) = 0 |
| Jumlah akar kubik (Vieta) | x₁ + x₂ + x₃ = −b/a |
| Jumlah hasil kali dua akar kubik | x₁x₂ + x₁x₃ + x₂x₃ = c/a |
| Hasil kali akar kubik (Vieta) | x₁ · x₂ · x₃ = −d/a |
| Jumlah akar kuadrat (Vieta) | x₁ + x₂ = −b/a |
| Hasil kali akar kuadrat (Vieta) | x₁ · x₂ = c/a |

---

## Rangkuman Singkat

- **Polinomial** P(x) = aₙxⁿ + … + a₀ adalah bentuk aljabar dengan pangkat variabel bilangan cacah. Derajat = pangkat tertinggi; koefisien utama = aₙ; suku konstanta = a₀.
- **Operasi polinomial** (penjumlahan, pengurangan, perkalian) dilakukan dengan menggabungkan suku-suku berderajat sama. Perkalian menggunakan sifat distributif.
- **Nilai polinomial** bisa dihitung dua cara: substitusi langsung (ganti x dengan nilai tertentu) atau **skema Horner** (lebih efisien, rawan lebih sedikit kesalahan).
- **Pembagian polinomial**: P(x) = d(x) · H(x) + S(x). Untuk pembagi (x − k), gunakan skema Horner — koefisien hasil bagi ada di baris hasil, angka terakhir adalah sisa.
- **Teorema Sisa**: sisa P(x) ÷ (x − k) = P(k). Cukup substitusi x = k tanpa membagi penuh!
- **Teorema Faktor**: (x − k) faktor P(x) ⟺ P(k) = 0. Untuk menemukan faktor, uji kandidat akar rasional satu per satu.
- **Mencari akar**: uji kandidat → bagi dengan Horner → turunkan derajat → ulangi hingga derajat dua → faktorkan.
- **Relasi Vieta**: jumlah dan hasil kali akar bisa diketahui langsung dari koefisien — tanpa harus menghitung akar satu per satu.

Selamat belajar! Setiap kali kamu melihat kotak karton, lengkungan jembatan, atau grafik kurva yang mulus — ingatlah bahwa di baliknya ada polinomial yang sedang bekerja. Dan sekarang, kamu sudah tahu cara membongkarnya.
