---
source_slug: matematika-integral-fase-f
part: 2
part_title: Aturan Integral Pangkat
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 2: Aturan Integral Pangkat"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Aturan Integral Pangkat

## Tujuan Bagian

Di bagian ini kita menggali tuntas aturan integral pangkat — bukan sekadar hafal rumus, tapi **kenapa rumusnya begitu dan kapan berlaku**. Setelah selesai, kamu bisa:
- Menurunkan (memahami asal) aturan integral pangkat dari aturan turunan pangkat.
- Mengintegralkan polinom, pangkat pecahan, dan pangkat negatif dengan akurat.
- Mengetahui **kapan aturan pangkat gagal** — khususnya saat n = −1, dan kenapa perlu penanganan khusus.
- Menerapkan sifat-sifat integral (kelipatan konstanta, penjumlahan/pengurangan) dalam kombinasi yang rumit.
- Mengidentifikasi dan menghindari kesalahan umum saat bekerja dengan eksponen.

## Konsep Mendalam: Dari Turunan Pangkat ke Integral Pangkat

Mari kita mulai dari yang sudah kamu kenal: **aturan turunan pangkat**.

Kalau f(x) = xⁿ, maka f'(x) = n · x^(n−1).

Contoh konkret:
- f(x) = x³ → f'(x) = 3x²
- f(x) = x⁵ → f'(x) = 5x⁴
- f(x) = x^(1/2) = √x → f'(x) = (1/2)x^(−1/2)

Sekarang tanya balik: jika kita punya f'(x) = x^(n−1), bisakah kita cari balik f(x)?

Proses pembalikan (reversing) itu adalah integral. Kita ingin ∫ x^(n−1) dx = apa?

Dari pola atas, kalau f(x) = xⁿ, maka f'(x) = n · x^(n−1). Artinya:
∫ n · x^(n−1) dx = xⁿ + C

Bagi dua ruas dengan n:
∫ x^(n−1) dx = xⁿ / n + C

Sekarang ubah notasi: ganti "n−1" dengan "m" (agar lebih jelas). Maka m + 1 = n, dan:
**∫ xᵐ dx = x^(m+1) / (m + 1) + C** (untuk m ≠ −1)

Atau kalau pakai notasi asli:
**∫ xⁿ dx = x^(n+1) / (n + 1) + C** (untuk n ≠ −1)

Artinya: **pangkat ditambah satu, kemudian dibagi dengan pangkat yang sudah baru itu.**

Contoh: ∫ x² dx = x³ / 3 + C. Cek: d/dx(x³/3) = (1/3) · 3x² = x² ✓

Sekarang, mengapa **n ≠ −1** sangat penting? Kalau n = −1, berarti kita integralkan x^(−1) = 1/x. Rumus aturan pangkat akan memberikan:
x^(−1+1) / (−1+1) = x⁰ / 0 = 1 / 0 = undefined!

Pembagian dengan nol tidak didefinisikan dalam matematika. Ini berarti **aturan pangkat tidak berlaku untuk n = −1**, dan 1/x butuh penanganan khusus (integral logaritma natural, ∫ 1/x dx = ln|x| + C). Kita pelajari itu nanti.

## Contoh Bertingkat

### Mudah: Integral Pangkat Bilangan Bulat Positif

**Soal:** Tentukan ∫ (x⁴ + 3x²) dx.

*Pembahasan:*
Integralkan tiap suku pakai aturan pangkat:

- ∫ x⁴ dx: pangkat 4 + 1 = 5, bagi dengan 5 → x⁵ / 5
- ∫ 3x² dx: keluarkan konstanta 3, kemudian x² + 1 = 3, bagi dengan 3 → 3 · (x³/3) = x³

Hasil:
**∫ (x⁴ + 3x²) dx = x⁵/5 + x³ + C**

Verifikasi: d/dx(x⁵/5 + x³ + C) = x⁴ + 3x² ✓

---

### Menengah: Integral Pangkat Pecahan dan Negatif

**Soal:** Tentukan ∫ (∛x + 2/x³) dx. (Hint: ubah akar dan pecahan ke bentuk pangkat dulu.)

*Pembahasan:*
Langkah 1: Ubah ke bentuk pangkat.
- ∛x = x^(1/3)
- 2/x³ = 2x^(−3)

Langkah 2: Integralkan pakai aturan pangkat.
- ∫ x^(1/3) dx: pangkat (1/3) + 1 = 4/3, bagi dengan 4/3 → x^(4/3) / (4/3) = (3/4)x^(4/3)
- ∫ 2x^(−3) dx: keluarkan 2, kemudian (−3) + 1 = −2, bagi dengan −2 → 2 · (x^(−2) / (−2)) = −x^(−2) = −1/x²

Hasil:
**∫ (∛x + 2/x³) dx = (3/4)x^(4/3) − 1/x² + C**

Syarat: x > 0 (karena akar pangkat tiga dari x dan 1/x³).

Verifikasi:
d/dx[(3/4)x^(4/3) − 1/x² + C] = (3/4) · (4/3)x^(1/3) − (−2)x^(−3) = x^(1/3) + 2x^(−3) ✓

---

### Menantang (HOTS): Kombinasi Pangkat dan Konstanta, Plus Analisis Syarat

**Soal:** Tentukan ∫ (5/x² − 3√x + 7x^(−4/3)) dx. Analisis domain (syarat berlaku) dan bandingkan hasilnya dengan rumus umum.

*Pembahasan:*
Langkah 1: Ubah semua ke bentuk pangkat.
- 5/x² = 5x^(−2)
- −3√x = −3x^(1/2)
- 7x^(−4/3) = 7x^(−4/3)

Integral menjadi: ∫ (5x^(−2) − 3x^(1/2) + 7x^(−4/3)) dx

Langkah 2: Integralkan tiap suku.
- ∫ 5x^(−2) dx: (−2) + 1 = −1, bagi dengan −1 → 5 · (x^(−1) / (−1)) = −5/x = −5x^(−1)
- ∫ −3x^(1/2) dx: (1/2) + 1 = 3/2, bagi dengan 3/2 → −3 · (x^(3/2) / (3/2)) = −2x^(3/2)
- ∫ 7x^(−4/3) dx: (−4/3) + 1 = −1/3, bagi dengan −1/3 → 7 · (x^(−1/3) / (−1/3)) = −21x^(−1/3)

Hasil:
**∫ (5/x² − 3√x + 7x^(−4/3)) dx = −5/x − 2x^(3/2) − 21/∛x + C**

Atau dalam bentuk pangkat:
**= −5x^(−1) − 2x^(3/2) − 21x^(−1/3) + C**

Domain: x > 0 (karena ada 1/x, √x, dan ∛x).

Analisis kesalahan: Jika siswa lupa mengubah ke bentuk pangkat terlebih dahulu, atau lupa membagi dengan pangkat baru, hasilnya akan keliru. Misalnya, ∫ 5/x² sering dikerjakan sebagai 5/x (salah!) padahal harusnya −5/x.

Verifikasi (spot-check suku pertama):
d/dx(−5/x + ...) = d/dx(−5x^(−1) + ...) = −5 · (−1)x^(−2) = 5x^(−2) = 5/x² ✓

## Miskonsepsi Umum

❌ **"∫ xⁿ dx = n · x^(n−1) + C."** (Ini turunan, bukan integral!)
✅ **Benar:** Itu adalah **rumus turunan**. Integral justru kebalikannya: ∫ xⁿ dx = x^(n+1) / (n+1) + C. Pangkat **ditambah** satu, bukan dikurangi.

---

❌ **"∫ 1/x dx = −1 + C" atau "∫ 1/x dx = −x + C."**
✅ **Benar:** Aturan pangkat **gagal** di sini (karena n = −1 membuat penyebut nol). Jawabannya adalah **∫ 1/x dx = ln|x| + C** (logaritma natural). Ini akan kita pelajari di bagian fungsi logaritma.

---

❌ **"Ketika mengintegralkan pecahan seperti ∫ 3/x⁴ dx, saya langsung bagi 3 dengan 4 untuk dapat 3/4."**
✅ **Benar:** Ubah ke bentuk pangkat dulu: 3/x⁴ = 3x^(−4). Kemudian ∫ 3x^(−4) dx = 3 · (x^(−3) / (−3)) = −x^(−3) = −1/x³ + C. Jangan lupa pangkat bertambah satu dan bagi dengan pangkat baru.

---

❌ **"Saat menghitung ∫ √x dx, hasilnya adalah √(x²) + C atau √(x³) + C tanpa perhatian pada pangkat pecahan."**
✅ **Benar:** √x = x^(1/2). Integralkan: ∫ x^(1/2) dx = x^(3/2) / (3/2) = (2/3)x^(3/2) + C. Bukan akar dari x², melainkan x pangkat 3/2 dibagi 3/2.

## Koneksi & Aplikasi

**Ke Teknik Substitusi (Part 4):** Aturan pangkat adalah fondasi. Begitu kita menguasainya, teknik substitusi akan membantu kita mengintegralkan fungsi komposisi yang lebih rumit (seperti ∫ (3x + 1)⁵ dx).

**Ke dunia nyata:**
- **Fisika/Kinematika:** Percepatan adalah fungsi waktu, a(t) = 10t (m/s²). Kecepatan adalah integral dari percepatan: v(t) = ∫ 10t dt = 5t² + C. Jarak adalah integral dari kecepatan: s(t) = ∫ (5t² + C) dt = (5/3)t³ + Ct + D. Tiap integral menambah satu pangkat dan membagi dengan pangkat baru — persis aturan pangkat.
- **Ekonomi:** Jika biaya marginal MC(x) = 10 + 2x (rupiah per unit), total biaya adalah ∫ (10 + 2x) dx = 10x + x² + C. Konstanta C adalah biaya tetap (overhead).

## Latihan Mandiri

1. Tentukan ∫ (6x⁵ − 4x³ + 2) dx.

2. Cari antiturunan dari f(x) = 2√x − 3/x².

3. Tentukan ∫ (x^(2/3) + 5x^(−1/2)) dx.

4. Jika F'(x) = 8x³ + 6x dan F(0) = 2, cari F(x) secara lengkap (termasuk nilai C).

5. Sederhanakan: ∫ (x⁴/2 − 3x + 7) dx.

## Kunci Jawaban

1. ∫ (6x⁵ − 4x³ + 2) dx = x⁶ − x⁴ + 2x + C.
   (Detail: 6 · x⁶/6 = x⁶, −4 · x⁴/4 = −x⁴, 2x.)

2. ∫ (2√x − 3/x²) dx = ∫ (2x^(1/2) − 3x^(−2)) dx = 2 · x^(3/2)/(3/2) − 3 · x^(−1)/(−1) + C = **(4/3)x^(3/2) + 3/x + C**.

3. ∫ (x^(2/3) + 5x^(−1/2)) dx = x^(5/3)/(5/3) + 5x^(1/2)/(1/2) + C = **(3/5)x^(5/3) + 10√x + C**.

4. F(x) = ∫ (8x³ + 6x) dx = 2x⁴ + 3x² + C. Dari F(0) = 2: 0 + 0 + C = 2 → C = 2. Jadi **F(x) = 2x⁴ + 3x² + 2**.

5. ∫ (x⁴/2 − 3x + 7) dx = (1/2) · x⁵/5 − 3x²/2 + 7x + C = **(1/10)x⁵ − (3/2)x² + 7x + C**.

## Rangkuman

- Aturan integral pangkat adalah pembalikan aturan turunan: **∫ xⁿ dx = x^(n+1)/(n+1) + C** (untuk n ≠ −1).
- Pangkat **ditambah satu**, kemudian dibagi dengan pangkat baru — kebalikan dari turunan.
- Selalu ubah akar dan pecahan ke bentuk pangkat (x^a) sebelum mengintegralkan.
- **Syarat n ≠ −1:** Untuk n = −1, aturan pangkat gagal; ∫ 1/x dx memerlukan rumus khusus (logaritma natural).
- Sifat integral: ∫ a·f(x) dx = a·∫ f(x) dx dan ∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx memudahkan perhitungan.
- Verifikasi: turunkan hasil integral — hasilnya harus sama dengan integran semula.
