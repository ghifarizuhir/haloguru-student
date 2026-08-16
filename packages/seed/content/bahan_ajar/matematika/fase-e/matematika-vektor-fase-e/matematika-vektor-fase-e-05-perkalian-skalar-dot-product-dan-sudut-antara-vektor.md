---
source_slug: matematika-vektor-fase-e
part: 5
part_title: Perkalian Skalar (Dot Product) dan Sudut Antara Vektor
label: "Matematika - Vektor (Fase E) — Bahan Ajar · Bag. 5: Perkalian Skalar (Dot Product) dan Sudut Antara Vektor"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Perkalian Skalar (Dot Product) dan Sudut Antara Vektor

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Menghitung dot product dua vektor melalui komponen dan memahami **mengapa** hasilnya adalah bilangan, bukan vektor.
- Menggunakan dot product untuk menentukan apakah dua vektor tegak lurus, sejajar, atau di antaranya.
- Menghitung sudut antara dua vektor menggunakan hubungan dot product dengan panjang vektor.
- Menerapkan dot product dalam konteks fisika dan geometri — seperti menghitung usaha dan proyeksi.

## Konsep Mendalam

### Apa Itu Dot Product?

Sejauh ini kita sudah belajar menjumlahkan, mengurangkan, dan mengalikan vektor dengan skalar. Sekarang pertanyaan besarnya: **bagaimana cara mengalikan dua vektor?**

Dot product (perkalian titik) adalah salah satu jawabannya. Disebut "skalar" karena **hasilnya bukan vektor, melainkan bilangan biasa** (skalar). Nama lainnya: **perkalian skalar** atau *scalar product*.

**Definisi aljabar (komponen):**

Jika **a** = (a₁, a₂) dan **b** = (b₁, b₂), maka:

**a** · **b** = a₁b₁ + a₂b₂

Kalikan komponen-komponen yang seposisi, lalu jumlahkan. Selesai.

**Definisi geometris:**

**a** · **b** = |**a**| · |**b**| · cos θ

di mana θ adalah sudut antara **a** dan **b** (0° ≤ θ ≤ 180°).

Kedua definisi ini setara. Definisi komponen berguna untuk perhitungan, definisi geometris berguna untuk memahami **makna** dari dot product.

### Apa Makna Dot Product?

Dot product mengukur **seberapa sejajar** dua vektor.

Bayangkan dua anak panah. Jika keduanya menunjuk ke arah yang sama persis (θ = 0°), cos θ = 1, maka dot product = |**a**|·|**b**| — maksimum. Jika keduanya tegak lurus (θ = 90°), cos 90° = 0, maka dot product = 0. Jika berlawanan arah (θ = 180°), cos 180° = −1, dot product = −|**a**|·|**b**| — minimum (negatif).

Jadi dot product adalah indikator **kesearahan** dua vektor, dengan rentang dari negatif (berlawanan) hingga positif (searah).

### Sifat-sifat Dot Product

| Sifat | Rumus |
| --- | --- |
| Komutatif | **a** · **b** = **b** · **a** |
| Distributif | **a** · (**b** + **c**) = **a**·**b** + **a**·**c** |
| Perkalian skalar | (k**a**) · **b** = k(**a**·**b**) |
| Dot dengan diri sendiri | **a**·**a** = |**a**|² |
| Vektor tegak lurus | **a**·**b** = 0 jika dan hanya jika **a** ⟂ **b** |

**Sifat istimewa:** **a**·**a** = |**a**|² sangat berguna. Jika kamu lupa rumus panjang vektor, ingat saja: panjang vektor adalah akar dot product-nya dengan dirinya sendiri!

### Menentukan Sudut Antara Dua Vektor

Gabungkan kedua definisi dot product untuk mendapatkan rumus sudut:

cos θ = (**a**·**b**) / (|**a**|·|**b**|)

Langkah-langkah:
1. Hitung dot product **a**·**b**
2. Hitung |**a**| dan |**b**|
3. Bagi dot product dengan hasil kali panjang
4. Gunakan arccos (cos⁻¹) untuk mendapatkan θ

### Kasus Khusus: Vektor Tegak Lurus dan Sejajar

**Tegak lurus (ortogonal):** Jika **a**·**b** = 0 dan keduanya bukan vektor nol, maka cos θ = 0 → θ = 90°. Dua vektor tegak lurus.

**Sejajar:** Jika **a**·**b** = |**a**|·|**b**|, maka cos θ = 1 → θ = 0°. Vektor sejajar dan searah.

**Berlawanan:** Jika **a**·**b** = −|**a**|·|**b**|, maka cos θ = −1 → θ = 180°. Vektor sejajar tapi berlawanan arah.

### Dot Product dan Proyeksi

Satu aplikasi penting: **proyeksi skalar** dari **a** pada **b** adalah:

a_∥ = |**a**| cos θ = (**a**·**b**) / |**b**|

Ini adalah "bayangan" vektor **a** jika diproyeksikan ke arah **b**. Bayangkan lampu menyorot dari atas — seberapa panjang bayangan **a** di tanah (arah **b**)?

## Contoh Bertingkat

### Contoh 1 (Mudah): Dot Product Dasar

**Soal:** Diketahui **a** = (4, 3) dan **b** = (2, 5). Hitung:
a) **a**·**b**
b) **b**·**a**
c) **a**·**a**
d) (**a** + **b**)·**a**

*Pembahasan:*

a) **a**·**b** = 4×2 + 3×5 = 8 + 15 = **23**

b) **b**·**a** = 2×4 + 5×3 = 8 + 15 = **23** = **a**·**b** (sifat komutatif ✓)

c) **a**·**a** = 4×4 + 3×3 = 16 + 9 = **25** = |**a**|² = 5² = 25 ✓

d) (**a** + **b**)·**a** = (6, 8)·(4, 3) = 6×4 + 8×3 = 24 + 24 = **48**. Atau: (**a**+**b**)·**a** = **a**·**a** + **b**·**a** = 25 + 23 = 48 ✓ (sifat distributif)

### Contoh 2 (Menengah): Uji Ketegaklurusan

**Soal:** Periksa apakah pasangan vektor berikut tegak lurus:
a) **a** = (2, 3), **b** = (−6, 4)
b) **p** = (5, 1), **q** = (2, −10)
c) **u** = (4, 7), **v** = (7, 4)

*Pembahasan:*

a) **a**·**b** = 2×(−6) + 3×4 = −12 + 12 = **0** → ✓ **Tegak lurus** (θ = 90°).

b) **p**·**q** = 5×2 + 1×(−10) = 10 − 10 = **0** → ✓ **Tegak lurus** (θ = 90°).

c) **u**·**v** = 4×7 + 7×4 = 28 + 28 = **56** ≠ 0 → ✗ **Tidak tegak lurus**.

Coba hitung: |**u**| = √65, |**v**| = √65. cos θ = 56/65 ≈ 0,86. θ = arccos(0,86) ≈ 30,5°. Jadi **u** dan **v** membentuk sudut sekitar 30,5°.

### Contoh 3 (Menantang / HOTS): Menentukan Sudut

**Soal:** Diketahui **a** = (4, 3) dan **b** = (−1, 2). Tentukan:
a) **a**·**b**
b) |**a**| dan |**b**|
c) cos θ dan θ (sudut antara **a** dan **b**)
d) Proyeksi skalar **a** pada **b**

*Pembahasan:*

a) **a**·**b** = 4×(−1) + 3×2 = −4 + 6 = **2**

b) |**a**| = √(4² + 3²) = √25 = **5**
   |**b**| = √((−1)² + 2²) = √(1 + 4) = **√5**

c) cos θ = **a**·**b** / (|**a**|·|**b**|) = 2 / (5 × √5) = 2/(5√5) = 2√5/25 ≈ **0,179**

   θ = arccos(0,179) ≈ **79,7°**

   Jadi kedua vektor membentuk sudut sekitar 80° — tidak tegak lurus, tidak sejajar. Di antaranya.

d) Proyeksi skalar **a** pada **b** = (**a**·**b**) / |**b**| = 2/√5 = (2√5)/5 ≈ **0,894**

   Artinya: jika kamu memproyeksikan **a** ke arah **b**, panjang bayangannya hanya sekitar 0,894 — padahal panjang **a** sebenarnya 5. Ini karena **a** hampir tegak lurus dengan **b** (sudut ≈ 80°), jadi bayangannya pendek.

## Miskonsepsi Umum

❌ **"Dot product menghasilkan vektor."**
✅ **Salah besar!** Namanya saja perkalian **skalar** — hasilnya bilangan, bukan vektor. Jangan tertukar dengan perkalian vektor lain (*cross product*) yang akan kamu pelajari nanti di kelas yang lebih tinggi.

---

❌ **"Jika dot product dua vektor = 0, maka salah satu vektor pasti vektor nol."**
✅ **Tidak harus.** Dot product = 0 bisa berarti dua vektor **tegak lurus**. Vektor nol juga menghasilkan 0, tapi jika keduanya bukan nol dan dot = 0, pasti tegak lurus.

---

❌ **"Sudut antara dua vektor bisa lebih dari 180°."**
✅ **Tidak.** Sudut antara dua vektor didefinisikan dalam rentang 0° ≤ θ ≤ 180°. Ini adalah sudut **terkecil** antara kedua arah. Jika kamu berpikir sudut 270°, itu sebenarnya 90° dari arah sebaliknya.

---

❌ **"Dot product selalu positif."**
✅ **Tidak.** Dot product bisa negatif jika sudut antara dua vektor > 90° (cos θ negatif). Coba **a** = (1, 0) dan **b** = (−1, 0) — dot product = −1.

## Koneksi & Aplikasi

**Nyambung ke bagian lain:**
- Dot product membutuhkan **panjang vektor** (bagian 4) — tanpanya kamu tidak bisa menghitung sudut.
- Dot product adalah alat utama untuk **aplikasi vektor** (bagian 6) — menghitung usaha, proyeksi, dan analisis gaya.

**Dunia nyata:**

1. **Fisika — Usaha (Work):** Dalam fisika, usaha W = **F**·**s**, di mana **F** adalah gaya dan **s** adalah perpindahan. Jika kamu mendorong lemari dengan gaya 50 N horizontal sejauh 3 m, usaha = 50 × 3 = 150 J. Tapi jika kamu mendorong miring dengan sudut 60° dari horizontal, usaha = 50 × 3 × cos 60° = 75 J — lebih kecil, karena sebagian gaya "terbuang" ke arah vertikal.

2. **Grafika komputer — Pencahayaan:** Dot product digunakan untuk menghitung seberapa terang suatu permukaan terkena cahaya. Jika permukaan menghadap langsung ke sumber cahaya (θ kecil), dot product besar → permukaan terang. Jika permukaan miring (θ besar), dot product kecil → permukaan gelap. Teknik ini disebut *Lambertian shading*.

3. **Machine learning — Kemiripan (Similarity):** Dalam AI, dokumen teks diubah menjadi vektor. Dot product (atau *cosine similarity*) mengukur seberapa mirip dua dokumen. Dokumen serupa memiliki sudut kecil, dot product besar. Inilah yang dipakai mesin pencari dan sistem rekomendasi.

## Latihan Mandiri

1. **Soal Mudah:** Hitung dot product dari:
   - **a** = (3, 4) dan **b** = (5, 2)
   - **p** = (−2, 7) dan **q** = (3, −1)
   - **u** = (6, 8) dan **v** = (0, 5)
   - (**a** + **b**)·**a** (gunakan hasil pertama)

2. **Soal Menengah:** Diketahui **u** = (2, 5) dan **v** = (−3, 1).
   - Hitung **u**·**v**
   - Hitung |**u**| dan |**v**|
   - Tentukan cos θ dan θ
   - Apakah **u** dan **v** tegak lurus?

3. **Soal HOTS:** Diberikan **a** = (3, 4) dan **b** = (x, 6).
   - Jika **a** dan **b** tegak lurus, tentukan x.
   - Jika **a** dan **b** sejajar (searah), tentukan x.
   - Jika sudut antara **a** dan **b** adalah 45°, tentukan x.

4. **Soal Aplikasi:** Sebuah gaya **F** = (10, 5) N bekerja pada benda yang berpindah sejauh **s** = (4, 2) m. Hitung:
   - Usaha yang dilakukan (W = **F**·**s**)
   - Sudut antara gaya dan perpindahan
   - Proyeksi skalar gaya pada arah perpindahan

## Kunci Jawaban

1. **a**·**b** = 3×5+4×2 = 15+8 = **23**. **p**·**q** = (−2)×3+7×(−1) = −6−7 = **−13**. **u**·**v** = 6×0+8×5 = **40**. (**a**+**b**)·**a** = **a**·**a**+**b**·**a** = 25+23 = **48**.

2. **u**·**v** = 2×(−3)+5×1 = −6+5 = **−1**. |**u**| = √(4+25) = √29 ≈ 5,39. |**v**| = √(9+1) = √10 ≈ 3,16. cos θ = −1/(√29×√10) ≈ −1/17,03 ≈ −0,0587. θ = arccos(−0,0587) ≈ **93,4°**. Tidak tegak lurus (tidak tepat 90°).

3. Tegak lurus → **a**·**b** = 0. (3)(x) + (4)(6) = 3x + 24 = 0 → x = **−8**. Sejajar → **b** = k·**a** untuk k > 0. (x, 6) = k(3, 4) → 6 = 4k → k = 1,5 → x = 3×1,5 = **4,5**. θ = 45° → cos 45° = √2/2. **a**·**b** = 3x+24. |**a**| = 5, |**b**| = √(x²+36). (3x+24)/(5√(x²+36)) = √2/2 → selesaikan: kuadratkan kedua sisi → (3x+24)²/(25(x²+36)) = 1/2 → 2(9x²+144x+576) = 25x²+900 → 18x²+288x+1152 = 25x²+900 → 0 = 7x²−288x−252 → x = (288 ± √(82944+7056))/14 = (288 ± √90000)/14 = (288 ± 300)/14 → x = 588/14 = **42** atau x = −12/14 = **−6/7**. Keduanya valid.

4. **Usaha** = **F**·**s** = 10×4+5×2 = 40+10 = **50 Joule**. |**F**| = √(100+25) = √125 ≈ 11,18 N. |**s**| = √(16+4) = √20 ≈ 4,47 m. cos θ = 50/(11,18×4,47) ≈ 50/50 = 1 → θ = **0°** (gaya searah perpindahan). Proyeksi skalar **F** pada **s** = (**F**·**s**)/|**s**| = 50/√20 = 50/(2√5) = 25/√5 = 5√5 ≈ **11,18 N** — sama dengan besar **F**, karena gaya searah perpindahan.

## Rangkuman

- **Dot product** dua vektor: **a**·**b** = a₁b₁ + a₂b₂. Hasilnya **bilangan (skalar)**, bukan vektor.
- **Definisi geometris:** **a**·**b** = |**a**|·|**b**|·cos θ — mengukur "seberapa sejajar" dua vektor.
- **Tegak lurus:** **a**·**b** = 0 dan keduanya bukan vektor nol → θ = 90°.
- **Sudut antara dua vektor:** cos θ = (**a**·**b**) / (|**a**|·|**b**|).
- **Proyeksi skalar:** panjang "bayangan" **a** pada **b** = (**a**·**b**)/|**b**|.
