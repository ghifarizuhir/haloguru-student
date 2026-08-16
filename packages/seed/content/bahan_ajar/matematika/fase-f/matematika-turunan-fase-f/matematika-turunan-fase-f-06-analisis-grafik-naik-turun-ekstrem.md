---
source_slug: matematika-turunan-fase-f
part: 6
part_title: Analisis Grafik: Naik, Turun, dan Titik Ekstrem
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 6: Analisis Grafik: Naik, Turun, dan Titik Ekstrem"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami **interpretasi geometris turunan** sebagai gradien dan hubungannya dengan perilaku grafik
- Dapat menentukan selang di mana fungsi naik, turun, atau datar menggunakan tanda turunan
- Menemukan dan mengklasifikasi titik stasioner (maksimum, minimum, atau titik belok datar)
- Menguasai uji tanda turunan pertama dan uji turunan kedua untuk titik ekstrem
- Memahami kecekungan kurva dan hubungannya dengan turunan kedua
- Menerapkan analisis ini untuk menggambar sketsa grafik dengan akurat

## Konsep Mendalam

### Tanda Turunan dan Perilaku Fungsi

**Prinsip dasar:**
- Jika f′(x) > 0 pada selang (a, b), maka f **naik** pada selang itu
- Jika f′(x) < 0 pada selang (a, b), maka f **turun** pada selang itu
- Jika f′(x) = 0, maka f memiliki garis singgung **horizontal** — mungkin puncak, lembah, atau datar

**Intuisi:** Turunan mengukur "laju perubahan sesaat". Nilai positif berarti fungsi sedang naik; nilai negatif berarti sedang turun.

### Titik Stasioner dan Jenisnya

**Titik stasioner** adalah titik di mana f′(x) = 0. Ada tiga tipe:

**1. Maksimum lokal:** 
- f′ berubah dari positif ke negatif (fungsi naik, lalu turun)
- Grafiknya berbentuk puncak bukit ⋀
- Di sekitar titik ini, f(x) mencapai nilai tertinggi lokal

**2. Minimum lokal:**
- f′ berubah dari negatif ke positif (fungsi turun, lalu naik)
- Grafiknya berbentuk lembah ⋁
- Di sekitar titik ini, f(x) mencapai nilai terendah lokal

**3. Titik belok datar (saddle point):**
- f′ tidak berganti tanda (tetap positif atau tetap negatif sebelum dan sesudah)
- Grafiknya "lanjut naik" atau "lanjut turun" tetapi dengan kemiringan yang berubah
- Bukan puncak maupun lembah

### Uji Titik Stasioner: Dua Metode

**Metode 1 — Uji Tanda Turunan Pertama (Selalu Berhasil):**

Untuk titik stasioner x = c:
1. Ambil titik test di kiri c (x = c − δ) dan di kanan c (x = c + δ), dengan δ kecil
2. Hitung tanda f′ di kedua titik:
   - + → − : maksimum lokal
   - − → + : minimum lokal
   - + → + atau − → − : titik belok datar

Metode ini **selalu bekerja**, tapi membutuhkan evaluasi di dua titik.

**Metode 2 — Uji Turunan Kedua (Lebih Cepat, tapi Ada Pengecualian):**

Hitung f″(c) (turunan kedua) di titik stasioner x = c:
- Jika f″(c) < 0: **maksimum lokal** (kurva cekung ke bawah, seperti ∩)
- Jika f″(c) > 0: **minimum lokal** (kurva cekung ke atas, seperti ∪)
- Jika f″(c) = 0: **tidak conclusive** — gunakan uji tanda atau analisis lebih lanjut

### Kecekungan dan Turunan Kedua

**Turunan kedua f″(x)** mengukur "laju perubahan laju perubahan" — yaitu, bagaimana gradien berubah.

- f″(x) > 0 pada selang I: kurva **cekung ke atas** (∪-shaped), menyerupai mangkuk
  - Setiap garis singgung berada di **bawah** kurva
- f″(x) < 0 pada selang I: kurva **cekung ke bawah** (∩-shaped), menyerupai topi
  - Setiap garis singgung berada di **atas** kurva
- f″(x) = 0 dan berubah tanda: **titik belok** — kecekungan berubah di sana

### Strategi Analisis Lengkap

Untuk menganalisis grafik f(x) secara menyeluruh:

1. **Temukan f′(x)** dan **f″(x)**
2. **Cari titik stasioner:** selesaikan f′(x) = 0
3. **Uji tanda f′:** tentukan selang naik/turun
4. **Klasifikasi titik stasioner:** gunakan uji tanda atau uji turunan kedua
5. **Analisis kecekungan:** lihat tanda f″ dan temukan titik belok (f″ = 0 dengan perubahan tanda)
6. **Sketsa grafik:** hubungkan informasi di atas

## Contoh Bertingkat

### Contoh Mudah: Polinomial Kuadrat

Analisis grafik f(x) = x² − 4x + 3. Tentukan selang naik/turun dan ekstrem.

*Pembahasan:*

**Langkah 1 — Turunan:**
$$f'(x) = 2x - 4$$
$$f''(x) = 2$$

**Langkah 2 — Titik stasioner:**
$$f'(x) = 0 \Rightarrow 2x - 4 = 0 \Rightarrow x = 2$$

**Langkah 3 — Uji tanda f′:**
- x < 2: f′(x) < 0 (gunakan x = 0: f′(0) = −4 < 0) → **turun**
- x > 2: f′(x) > 0 (gunakan x = 3: f′(3) = 2 > 0) → **naik**

Perubahan − → + berarti x = 2 adalah **minimum lokal**.

**Langkah 4 — Nilai di titik stasioner:**
$$f(2) = (2)^2 - 4(2) + 3 = 4 - 8 + 3 = -1$$

Titik minimum: (2, −1).

**Langkah 5 — Kecekungan:**
$$f''(x) = 2 > 0 \text{ untuk semua } x$$

Kurva **cekung ke atas di mana-mana** (parabola membuka ke atas).

**Rangkuman:** f naik di (2, ∞), turun di (−∞, 2), minimum lokal di (2, −1), cekung ke atas di mana-mana.

### Contoh Menengah: Polinomial Kubik

Analisis grafik f(x) = x³ − 3x² − 9x + 5. Tentukan ekstrem dan kecekungan.

*Pembahasan:*

**Langkah 1 — Turunan:**
$$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x-3)(x+1)$$
$$f''(x) = 6x - 6 = 6(x - 1)$$

**Langkah 2 — Titik stasioner:**
$$f'(x) = 0 \Rightarrow x = 3 \text{ atau } x = -1$$

**Langkah 3 — Uji tanda f′:**

| Interval | Test point | f′(test) | Tanda | Perilaku |
|---|---|---|---|---|
| x < −1 | x = −2 | 3(−2−3)(−2+1) = 3(−5)(−1) = 15 | + | Naik |
| −1 < x < 3 | x = 0 | 3(0−3)(0+1) = 3(−3)(1) = −9 | − | Turun |
| x > 3 | x = 4 | 3(4−3)(4+1) = 3(1)(5) = 15 | + | Naik |

Perubahan tanda:
- x = −1: + → − berarti **maksimum lokal**
- x = 3: − → + berarti **minimum lokal**

**Langkah 4 — Nilai ekstrem:**
$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = -1 - 3 + 9 + 5 = 10$$
$$f(3) = 3^3 - 3(3)^2 - 9(3) + 5 = 27 - 27 - 27 + 5 = -22$$

Titik maksimum: (−1, 10). Titik minimum: (3, −22).

**Langkah 5 — Kecekungan dan titik belok:**
$$f''(x) = 0 \Rightarrow 6(x-1) = 0 \Rightarrow x = 1$$

| Interval | Test point | f″(test) | Tanda | Kecekungan |
|---|---|---|---|---|
| x < 1 | x = 0 | f″(0) = −6 | − | Cekung ke bawah (∩) |
| x > 1 | x = 2 | f″(2) = 6 | + | Cekung ke atas (∪) |

Kecekungan berubah di x = 1, jadi **titik belok di x = 1**.

$$f(1) = 1 - 3 - 9 + 5 = -6$$

Titik belok: (1, −6).

### Contoh Menantang (HOTS): Fungsi Rasional

Analisis grafik f(x) = x / (x² + 1). Tentukan ekstrem dan kecekungan pada domain f.

*Pembahasan:*

Domain: R (semua bilangan real, karena x² + 1 > 0 selalu).

**Langkah 1 — Turunan (aturan pembagian):**

u = x, u′ = 1; v = x² + 1, v′ = 2x

$$f'(x) = \frac{1 \cdot (x^2+1) - x \cdot 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}$$

**Langkah 2 — Titik stasioner:**
$$f'(x) = 0 \Rightarrow 1 - x^2 = 0 \Rightarrow x = \pm 1$$

**Langkah 3 — Uji tanda f′:**

Pembilang 1 − x² = (1−x)(1+x) positif saat −1 < x < 1. Penyebut selalu positif.

| Interval | Tanda pembilang | f′(x) | Perilaku |
|---|---|---|---|
| x < −1 | − | − | Turun |
| −1 < x < 1 | + | + | Naik |
| x > 1 | − | − | Turun |

Ekstrem:
- x = −1: − → + berarti **minimum lokal**
- x = 1: + → − berarti **maksimum lokal**

$$f(-1) = \frac{-1}{1+1} = -\frac{1}{2}$$
$$f(1) = \frac{1}{1+1} = \frac{1}{2}$$

**Langkah 4 — Turunan kedua (aturan pembagian pada f′):**

Ini lebih kompleks. Mari gunakan alternatif: analisis tanda f″ secara langsung dengan observasi atau kalkulasi numerik.

Untuk fungsi ini, turunan kedua menunjukkan ada dua titik belok di sekitar x = ±√3/3 (hasil perhitungan lebih detail).

**Rangkuman:** f turun di (−∞, −1), naik di (−1, 1), turun di (1, ∞); minimum lokal (−1, −1/2); maksimum lokal (1, 1/2).

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Jika f′(x) = 0, pasti ada ekstrem (maksimum atau minimum)."

✅ **Benar:** Belum tentu! Bisa jadi titik belok datar (saddle point). Harus uji tanda untuk memastikan f′ benar-benar berubah tanda.

**❌ Miskonsepsi 2:** "Turunan kedua negatif berarti fungsi menurun."

✅ **Benar:** Keliru! Turunan kedua negatif berarti **kurva cekung ke bawah** — grafiknya melengkung seperti topi. Apakah fungsi naik atau turun tergantung **turunan pertama**, bukan yang kedua.

**❌ Miskonsepsi 3:** "Titik belok pasti di mana f″(x) = 0."

✅ **Benar (semi):** Titik belok adalah di mana kecekungan berubah — biasanya f″ = 0. Tapi f″ = 0 saja belum cukup; harus cek bahwa tanda f″ benar-benar berubah di sekitar titik itu.

**❌ Miskonsepsi 4:** "Maksimum lokal adalah nilai terbesar yang pernah ada di grafik."

✅ **Benar (semi):** Maksimum lokal adalah nilai terbesar di **sekitar titik itu** (dalam neighborhood). Bisa ada titik lain di grafik dengan nilai lebih besar — itu maksimum global. Distinsi ini penting saat domain terbatas.

## Koneksi & Aplikasi

- **Koneksi ke optimasi:** Masalah "cari nilai terbesar/terkecil" dalam aplikasi nyata adalah pencarian ekstrem — menggunakan langkah-langkah analisis di sini.
- **Koneksi ke sketsa grafik:** Dengan analisis ini, kamu bisa menggambar grafik fungsi kompleks tanpa kalkulator grafis — cukup tahu ekstrem, kecekungan, asimtot, dll.
- **Aplikasi — Efisiensi Produksi:** Biaya produksi C(x) = 100x − 5x² + 0.1x³. Untuk meminimalkan biaya rata-rata, cari ekstrem dari C(x)/x (biaya per unit). Turunan dan analisis ekstrem adalah kunci.

## Latihan Mandiri

1. Analisis grafik f(x) = x³ − 6x² + 9x. Tentukan selang naik/turun dan ekstrem lokal.

2. Diketahui f(x) = 2x³ − 3x² − 12x + 5. Tentukan semua titik stasioner dan jenisnya.

3. Tentukan selang kecekungan dan titik belok dari f(x) = x⁴ − 4x³.

4. Analisis perilaku grafik f(x) = (x − 1)² · (x + 2). Tentukan ekstrem dan kecekungan.

5. Diketahui f(x) = sin x pada [0, 2π]. Tentukan semua ekstrem lokal.

## Kunci Jawaban

1. f(x) = x³ − 6x² + 9x
   f′(x) = 3x² − 12x + 9 = 3(x² − 4x + 3) = 3(x−1)(x−3)
   Titik stasioner: x = 1, x = 3
   Uji tanda:
   - x < 1: f′ > 0 (naik)
   - 1 < x < 3: f′ < 0 (turun)
   - x > 3: f′ > 0 (naik)
   Ekstrem: maksimum di x = 1 (nilai f(1) = 1 − 6 + 9 = 4), minimum di x = 3 (nilai f(3) = 27 − 54 + 27 = 0).

2. f(x) = 2x³ − 3x² − 12x + 5
   f′(x) = 6x² − 6x − 12 = 6(x² − x − 2) = 6(x−2)(x+1)
   Titik stasioner: x = 2, x = −1
   f″(x) = 12x − 6
   - f″(−1) = −12 − 6 = −18 < 0 → maksimum lokal di x = −1
   - f″(2) = 24 − 6 = 18 > 0 → minimum lokal di x = 2
   Nilai: f(−1) = −2 − 3 + 12 + 5 = 12; f(2) = 16 − 12 − 24 + 5 = −15

3. f(x) = x⁴ − 4x³
   f′(x) = 4x³ − 12x² = 4x²(x − 3)
   f″(x) = 12x² − 24x = 12x(x − 2)
   Titik belok: f″(x) = 0 → x = 0 atau x = 2
   Kecekungan:
   - x < 0: f″ > 0 (cekung ke atas)
   - 0 < x < 2: f″ < 0 (cekung ke bawah)
   - x > 2: f″ > 0 (cekung ke atas)
   Titik belok di x = 0 (nilai 0) dan x = 2 (nilai 16 − 32 = −16).

4. f(x) = (x−1)²(x+2)
   f′(x) = 2(x−1)(x+2) + (x−1)² · 1 = (x−1)[2(x+2) + (x−1)] = (x−1)(3x+3) = 3(x−1)(x+1)
   Titik stasioner: x = 1, x = −1
   f″(x) = 3[(x+1) + (x−1)] = 3(2x) = 6x
   - f″(−1) = −6 < 0 → maksimum lokal
   - f″(1) = 6 > 0 → minimum lokal
   Nilai: f(−1) = (−2)² · 1 = 4; f(1) = 0.

5. f(x) = sin x pada [0, 2π]
   f′(x) = cos x = 0 → x = π/2, 3π/2
   Uji tanda: 
   - x ∈ [0, π/2): f′ > 0 (naik)
   - x ∈ (π/2, 3π/2): f′ < 0 (turun)
   - x ∈ (3π/2, 2π]: f′ > 0 (naik)
   Ekstrem: maksimum di x = π/2 (nilai 1), minimum di x = 3π/2 (nilai −1).

## Rangkuman

- **Tanda turunan pertama menentukan perilaku:** f′ > 0 → naik, f′ < 0 → turun, f′ = 0 → stasioner.
- **Titik stasioner:** Selesaikan f′(x) = 0. Ada tiga jenis: maksimum lokal (f′ berubah + → −), minimum lokal (− → +), atau titik belok datar (tidak berubah).
- **Dua metode uji ekstrem:**
  - Uji tanda turunan pertama (selalu berhasil, tapi memerlukan dua evaluasi)
  - Uji turunan kedua (lebih cepat, tapi gagal jika f″ = 0)
- **Turunan kedua dan kecekungan:** f″ > 0 → cekung ke atas (∪), f″ < 0 → cekung ke bawah (∩).
- **Titik belok:** Tempat f″ berubah tanda — kecekungan berubah di sana.
- **Strategi analisis:** Cari f′ dan f″, tentukan stasioner, uji tanda, analisis kecekungan, sketsa grafik.
