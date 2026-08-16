---
source_slug: matematika-turunan-fase-f
part: 3
part_title: Aturan Perkalian dan Pembagian
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 3: Aturan Perkalian dan Pembagian"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami **kenapa aturan perkalian bukan sekadar "kalikan turunan-turunannya"** — berikut intuisinya
- Menguasai aturan perkalian dan pembagian dengan pemahaman mendalam
- Dapat mendeteksi kapan harus memakai masing-masing aturan vs aturan gabungan lainnya
- Menghindari kesalahan umum seperti melupakan suku kedua di aturan perkalian
- Menerapkan kedua aturan pada fungsi kompleks dengan efisien

## Konsep Mendalam

### Mengapa Aturan Perkalian BUKAN Sekadar Kalikan?

Bayangkan sebuah persegi panjang dengan panjang u dan lebar v. Luasnya adalah A = u · v. Sekarang, baik panjang maupun lebar berubah — u berubah menjadi u + du, dan v berubah menjadi v + dv. Luas baru adalah:

$$A_{\text{baru}} = (u + du) \cdot (v + dv) = uv + u \cdot dv + v \cdot du + du \cdot dv$$

Perubahan luas adalah:
$$dA = A_{\text{baru}} - A = u \cdot dv + v \cdot du + du \cdot dv$$

Suku du · dv itu sangat kecil (perkalian dua besaran kecil), jadi kita abaikan:
$$dA \approx u \cdot dv + v \cdot du$$

Bagilah dengan dt (atau dx, atau h dalam bahasa limit):
$$\frac{dA}{dt} = u \frac{dv}{dt} + v \frac{du}{dt}$$

Nah! Ini bukan (du/dt) · (dv/dt) — ada **dua suku**, bukan satu!

**Intuisi:** Saat dua besaran berubah sekaligus, perubahan hasil kalinya berasal dari dua kontribusi:
1. u berubah sedikit, v tetap → tambahan luas v · du
2. v berubah sedikit, u tetap → tambahan luas u · dv

Keduanya terjadi bersamaan, jadi keduanya ditambahkan.

### Aturan Perkalian (Formal)

Jika f(x) = u(x) · v(x), maka:

$$f'(x) = u'(x) \cdot v(x) + u(x) \cdot v'(x)$$

**Cara mengingatnya:** "Turunan yang pertama kali yang kedua, tambah yang pertama kali turunan yang kedua."

Atau dalam notasi diferensial: $(uv)' = u'v + uv'$.

### Aturan Pembagian

Jika f(x) = u(x) / v(x), maka:

$$f'(x) = \frac{u'(x) \cdot v(x) - u(x) \cdot v'(x)}{[v(x)]^2}$$

**Cara mengingatnya:** "Atas-bawah dikurangi atas-bawah, dibagi bawah kuadrat."

Maksudnya:
- Pembilang = (turunan atas) · (bawah) − (atas) · (turunan bawah)
- Penyebut = (bawah)²

**Penting!** Tanda **minus** (−) di pembilang, bukan plus. Ini sering jadi sumber kesalahan.

### Mengapa Aturan Pembagian Bekerja?

Kamu bisa menurunkan aturan pembagian dari aturan perkalian. Misalkan f = u/v, artinya u = f · v. Diferensiasi:

$$u' = f' \cdot v + f \cdot v'$$

Selesaikan untuk f′:
$$f' = \frac{u' - f \cdot v'}{v} = \frac{u'}{v} - \frac{f \cdot v'}{v}$$

Ganti f = u/v di suku kedua:
$$f' = \frac{u'}{v} - \frac{(u/v) \cdot v'}{v} = \frac{u'}{v} - \frac{u \cdot v'}{v^2}$$

Samakan penyebut:
$$f' = \frac{u' \cdot v}{v^2} - \frac{u \cdot v'}{v^2} = \frac{u'v - uv'}{v^2}$$

Selesai! Ini derivasi aturan pembagian dari aturan perkalian.

## Contoh Bertingkat

### Contoh Mudah: Perkalian Polinomial Sederhana

Tentukan turunan f(x) = (2x + 1)(x² − 3).

*Pembahasan:*

Misalkan u = 2x + 1 dan v = x² − 3.
- u′ = 2
- v′ = 2x

Terapkan aturan perkalian:
$$f'(x) = u' \cdot v + u \cdot v' = 2 \cdot (x^2 - 3) + (2x + 1) \cdot 2x$$

$$= 2x^2 - 6 + 4x^2 + 2x$$

$$= 6x^2 + 2x - 6$$

**Verifikasi (ekspansi dulu, baru turunkan):** f(x) = (2x + 1)(x² − 3) = 2x³ + x² − 6x − 3.
Turunan: f′(x) = 6x² + 2x − 6. ✓ Cocok!

### Contoh Menengah: Pembagian Fungsi

Tentukan turunan g(x) = (3x² + 2) / (x − 1).

*Pembahasan:*

Misalkan u = 3x² + 2 dan v = x − 1.
- u′ = 6x
- v′ = 1

Terapkan aturan pembagian:
$$g'(x) = \frac{u' \cdot v - u \cdot v'}{v^2} = \frac{6x \cdot (x-1) - (3x^2 + 2) \cdot 1}{(x-1)^2}$$

Ekspansi pembilang:
$$= \frac{6x^2 - 6x - 3x^2 - 2}{(x-1)^2}$$

$$= \frac{3x^2 - 6x - 2}{(x-1)^2}$$

### Contoh Menantang (HOTS): Kombinasi Perkalian dan Pembagian

Tentukan turunan h(x) = [(x² + 1)(2x − 3)] / (x + 2) dan evaluasi di x = 0.

*Pembahasan:*

Ini adalah pembagian, jadi aturan pembagian. Tapi pembilangnya adalah perkalian, jadi kita perlu aturan perkalian untuk menghitung turunan pembilang terlebih dahulu.

**Langkah 1 — Hitung turunan pembilang** u(x) = (x² + 1)(2x − 3):

Gunakan aturan perkalian dengan p = x² + 1 dan q = 2x − 3:
- p′ = 2x
- q′ = 2

$$u' = p' \cdot q + p \cdot q' = 2x(2x - 3) + (x^2 + 1) \cdot 2$$

$$= 4x^2 - 6x + 2x^2 + 2 = 6x^2 - 6x + 2$$

**Langkah 2 — Hitung turunan penyebut** v(x) = x + 2:

$$v' = 1$$

**Langkah 3 — Terapkan aturan pembagian:**

$$h'(x) = \frac{u' \cdot v - u \cdot v'}{v^2}$$

$$= \frac{(6x^2 - 6x + 2)(x + 2) - (x^2 + 1)(2x - 3) \cdot 1}{(x+2)^2}$$

Ekspansi pembilang:
- $(6x^2 - 6x + 2)(x + 2) = 6x^3 + 12x^2 - 6x^2 - 12x + 2x + 4 = 6x^3 + 6x^2 - 10x + 4$
- $(x^2 + 1)(2x - 3) = 2x^3 - 3x^2 + 2x - 3$

$$\text{Pembilang} = (6x^3 + 6x^2 - 10x + 4) - (2x^3 - 3x^2 + 2x - 3)$$

$$= 6x^3 + 6x^2 - 10x + 4 - 2x^3 + 3x^2 - 2x + 3$$

$$= 4x^3 + 9x^2 - 12x + 7$$

$$h'(x) = \frac{4x^3 + 9x^2 - 12x + 7}{(x+2)^2}$$

**Evaluasi di x = 0:**

$$h'(0) = \frac{4(0) + 9(0) - 12(0) + 7}{(0+2)^2} = \frac{7}{4}$$

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Turunan perkalian adalah (turunan u) · (turunan v)."

✅ **Benar:** Itu keliru! Aturan perkalian ada **dua suku**: u′v + uv′. Jika hanya (u′)(v′), kamu melewatkan kontribusi dari perubahan u sementara v tetap, dan sebaliknya.

**❌ Miskonsepsi 2:** "Aturan pembagian adalah (turunan atas) / (turunan bawah)."

✅ **Benar:** Keliru total! Rumusnya adalah (u′v − uv′) / v² — lebih kompleks, dengan tanda minus, dan penyebut kuadrat.

**❌ Miskonsepsi 3:** "Kalau pembilangnya konstanta, aturan pembagian tidak berlaku."

✅ **Benar:** Aturan pembagian tetap berlaku! Contoh: f(x) = 5 / (x − 1). Meski u = 5 itu konstanta (u′ = 0), tetap gunakan pembagian:
$$f'(x) = \frac{0 \cdot (x-1) - 5 \cdot 1}{(x-1)^2} = \frac{-5}{(x-1)^2}$$

**❌ Miskonsepsi 4:** "Aturan perkalian dan pembagian hanya untuk 2 fungsi, tidak bisa lebih."

✅ **Benar:** Kamu bisa rantai aturan perkalian untuk 3 atau lebih fungsi. Contoh: (uvw)′ = u′vw + uv′w + uvw′. Atau gunakan aturan perkalian berulang: [(uv)w]′ = (uv)′w + (uv)w′ = (u′v + uv′)w + uv·w′.

## Koneksi & Aplikasi

- **Koneksi ke aturan rantai:** Saat pembilang atau penyebut adalah fungsi komposisi, gabungkan aturan pembagian dengan aturan rantai.
- **Koneksi ke analisis elastisitas:** Dalam ekonomi, elastisitas permintaan adalah E = (p/q) · (dq/dp), di mana p adalah harga dan q adalah kuantitas. Turunan ini melibatkan aturan perkalian dan pembagian bersamaan.
- **Aplikasi — Kecepatan Perubahan Rasio:** Jika A dan B adalah dua besaran yang berubah terhadap waktu, laju perubahan rasio A/B digunakan di bidang demografi (rasio kelahiran/kematian), keuangan (rasio hutang/aset), biologi (rasio populasi predator/mangsa). Aturan pembagian adalah alat untuk menghitung ini.

## Latihan Mandiri

1. Tentukan f′(x) jika f(x) = (x³ + 2)(x² − 5x).

2. Hitung g′(x) untuk g(x) = (x + 1) / (x² + 4).

3. Diketahui h(x) = x / (2x + 1). Tentukan h′(1).

4. Turunkan f(x) = [(2x − 1)(x² + 3)] / (x − 2).

5. Jika posisi benda adalah s(t) = [(t² + 1) / (t + 2)] meter dan waktu t dalam detik, berapa kecepatan pada t = 1 detik?

## Kunci Jawaban

1. f(x) = (x³ + 2)(x² − 5x)
   u = x³ + 2, u′ = 3x²; v = x² − 5x, v′ = 2x − 5
   f′(x) = 3x²(x² − 5x) + (x³ + 2)(2x − 5)
   = 3x⁴ − 15x³ + 2x⁴ − 5x³ + 4x − 10
   = 5x⁴ − 20x³ + 4x − 10

2. g(x) = (x + 1) / (x² + 4)
   u = x + 1, u′ = 1; v = x² + 4, v′ = 2x
   g′(x) = [1 · (x² + 4) − (x + 1) · 2x] / (x² + 4)²
   = [x² + 4 − 2x² − 2x] / (x² + 4)²
   = (−x² − 2x + 4) / (x² + 4)²

3. h(x) = x / (2x + 1)
   u = x, u′ = 1; v = 2x + 1, v′ = 2
   h′(x) = [1 · (2x + 1) − x · 2] / (2x + 1)²
   = (2x + 1 − 2x) / (2x + 1)²
   = 1 / (2x + 1)²
   h′(1) = 1 / (3)² = 1/9

4. f(x) = [(2x − 1)(x² + 3)] / (x − 2)
   Pembilang u = (2x − 1)(x² + 3)
   u′ = 2(x² + 3) + (2x − 1)(2x) = 2x² + 6 + 4x² − 2x = 6x² − 2x + 6
   Penyebut v = x − 2, v′ = 1
   f′(x) = [(6x² − 2x + 6)(x − 2) − (2x − 1)(x² + 3) · 1] / (x − 2)²
   Pembilang: (6x³ − 12x² − 2x² + 4x + 6x − 12) − (2x³ + 6x − x² − 3)
   = (6x³ − 14x² + 10x − 12) − (2x³ − x² + 6x − 3)
   = 4x³ − 13x² + 4x − 9
   f′(x) = (4x³ − 13x² + 4x − 9) / (x − 2)²

5. s(t) = (t² + 1) / (t + 2)
   u = t² + 1, u′ = 2t; v = t + 2, v′ = 1
   s′(t) = [2t(t + 2) − (t² + 1) · 1] / (t + 2)²
   = [2t² + 4t − t² − 1] / (t + 2)²
   = (t² + 4t − 1) / (t + 2)²
   s′(1) = (1 + 4 − 1) / (3)² = 4/9 m/s

## Rangkuman

- **Aturan Perkalian:** (uv)′ = u′v + uv′ — dua suku, bukan satu. Intuisinya adalah dua kontribusi: u berubah sementara v tetap, plus v berubah sementara u tetap.
- **Aturan Pembagian:** (u/v)′ = (u′v − uv′) / v² — perhatian pada minus di pembilang dan v² di penyebut.
- Kedua aturan ini **berlaku untuk semua fungsi**, tidak peduli berapa banyak atau jenis fungsinya (polinomial, trigonometri, eksponensial, dll).
- Untuk kombinasi (perkalian di pembilang, misalnya), turunkan pembilang dengan aturan perkalian terlebih dahulu, baru aplikasikan aturan pembagian.
- Hati-hati pada tanda minus di aturan pembagian — kesalahan tanda akan membuat jawaban keliru.
