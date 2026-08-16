---
source_slug: matematika-integral-fase-f
part: 1
part_title: Integral Tak Tentu dan Konstanta Integrasi
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 1: Integral Tak Tentu dan Konstanta Integrasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Integral Tak Tentu dan Konstanta Integrasi

## Tujuan Bagian

Setelah menyelesaikan bagian ini, kamu bakal bisa:
- Menjelaskan **kenapa** konstanta integrasi C harus ada di setiap integral tak tentu — dari pemahaman mendalam, bukan sekadar aturan.
- Memahami hubungan intuitif antara turunan dan antiturunan — mengapa integral adalah "pembalikan" turunan.
- Membedakan integral tak tentu (hasil: fungsi keluarga) dari integral tentu (hasil: bilangan satu).
- Memverifikasi hasil integral dengan menggunakan turunan sebagai ujian kebenaran.
- Menghindari kesalahan klasik: lupa "+C", menulis C dengan nilai tertentu, atau bingung antara C di integral tak tentu vs integral tentu.

## Konsep Mendalam: Kenapa Integral Adalah Kebalikan Turunan

Coba bayangkan ini: Kamu punya tiga fungsi berbeda: F₁(x) = x² + 5, F₂(x) = x² − 10, dan F₃(x) = x² + 99. Sekarang turunkan ketiganya. Apa hasilnya? Semuanya 2x! Persis sama.

Ini adalah wawasan inti: **turunan membuat banyak fungsi "runtuh" menjadi satu**. Saat kamu turunkan, informasi tentang konstanta hilang selamanya — karena turunan dari konstanta apapun adalah nol.

Nah, integral tak tentu adalah proses membalik ini. Diberikan turunan (katakanlah 2x), kita ditanya: "Fungsi apa yang punya turunan 2x?" Jawaban sebenarnya bukan satu fungsi, melainkan **keluarga fungsi tak terhingga**: semua fungsi bentuk x² + C, di mana C bisa berapa saja.

Itulah kenapa ∫ 2x dx = x² + C. Huruf C mewakili semua kemungkinan konstanta — bisa +5, −10, +99, atau 3,14159, atau 0 (dalam kasus ini C = 0 juga sah). Tanpa C, jawaban kita tidak lengkap dan tidak akurat.

**Simbol integral ∫ berasal dari kata Latin "summa" (penjumlahan).** Awalnya, matematikawan Leibniz menggunakan simbol memanjang ini untuk melambangkan "penjumlahan laju perubahan kecil-kecilan" — ide yang sama kayak menghitung jarak dari kecepatan sesaat. Seiring waktu, simbol ini menjadi cara baku untuk menulis integral, dan dx menunjukkan "variabel yang kita integralkan."

Singkat kata: **Integral tak tentu = mencari semua fungsi F(x) sedemikian sehingga F'(x) = f(x).**

## Contoh Bertingkat

### Mudah: Integral Polinom Sederhana

**Soal:** Tentukan ∫ 5 dx.

*Pembahasan:*
Tanyakan diri: "Fungsi apa yang kalau diturunkan hasilnya 5 (konstanta)?"

Jawabannya: F(x) = 5x (karena turunan 5x adalah 5).

Tapi tunggu — F(x) = 5x + 10 juga punya turunan 5. Begitu juga 5x − 3, 5x + 100, dsb. Semua berbentuk 5x + C.

Jadi: **∫ 5 dx = 5x + C**

Verifikasi: d/dx(5x + C) = 5 ✓

---

### Menengah: Integral Polinom Bertingkat

**Soal:** Tentukan ∫ (3x² − 4x + 2) dx, kemudian verifikasi hasilnya.

*Pembahasan:*
Integralkan tiap suku satu per satu:
- ∫ 3x² dx → Fungsi apa yang turunannya 3x²? Coba F(x) = x³. Turunannya 3x². Cocok! Tapi kita punya koefisien 3 di depan, jadi F(x) = x³.
- ∫ −4x dx → Fungsi apa yang turunannya −4x? Coba 2x² diturunkan jadi 4x, tapi kita mau −4x. Jadi F(x) = −2x².
- ∫ 2 dx → F(x) = 2x.

Gabungkan:
**∫ (3x² − 4x + 2) dx = x³ − 2x² + 2x + C**

Verifikasi dengan turunkan: d/dx(x³ − 2x² + 2x + C) = 3x² − 4x + 2 ✓

Perhatian: konstanta C tetap ada di akhir, meski kita integralkan polinom berderajat 3. **Jangan lupa!**

---

### Menantang (HOTS): Integral dengan Pangkat Pecahan dan Negatif

**Soal:** Tentukan ∫ (√x + 1/x²) dx, kemudian jelaskan syarat apa yang berlaku pada hasil akhir.

*Pembahasan:*
Langkah 1: Ubah ke bentuk pangkat.
- √x = x^(1/2)
- 1/x² = x^(−2)

Jadi: ∫ (x^(1/2) + x^(−2)) dx

Langkah 2: Integralkan tiap suku pakai aturan pangkat ∫ xⁿ dx = x^(n+1)/(n+1) + C.
- ∫ x^(1/2) dx = x^(3/2) / (3/2) = (2/3)x^(3/2)
- ∫ x^(−2) dx = x^(−1) / (−1) = −1/x = −x^(−1)

Hasilnya:
**∫ (√x + 1/x²) dx = (2/3)x^(3/2) − 1/x + C**

Syarat: x > 0 (sebab √x hanya terdefinisi untuk x ≥ 0, dan 1/x memerlukan x ≠ 0).

Verifikasi:
d/dx[(2/3)x^(3/2) − 1/x + C] = (2/3) · (3/2)x^(1/2) − (−1)x^(−2) = x^(1/2) + x^(−2) ✓

## Miskonsepsi Umum

❌ **"Konstanta C adalah suatu nilai tertentu yang bisa kita cari dengan informasi tambahan."**
✅ **Benar:** C adalah **placeholder untuk tak terhingga banyaknya kemungkinan konstanta**. Ia hanya bisa ditentukan jika ada **kondisi awal** — misalnya, "cari F(x) sehingga F'(x) = 3x dan F(2) = 10". Tanpa kondisi awal, C tetap sebagai "±" tanda bahwa ada keluarga fungsi.

---

❌ **"Integral ∫ f(x) dx harus selalu menghasilkan fungsi sederhana yang mudah ditulis."**
✅ **Benar:** Beberapa fungsi tidak punya antiturunan yang bisa ditulis bentuk "tutup" (closed form). Contoh: ∫ e^(−x²) dx tidak punya hasil bentuk fungsi dasar — hasilnya melibatkan fungsi khusus yang tidak familiar. Dalam kasus ini, kita menyatakan integralnya dengan simbol atau aproksimasi numerik.

---

❌ **"∫ 1 dx = 1 + C."**
✅ **Benar:** ∫ 1 dx = **x + C**. Pikirkan: fungsi apa yang turunannya 1? Jawabnya x (karena d/dx(x) = 1). Jangan bingung antara integran "1" dengan hasil "1".

---

❌ **"Integral tak tentu dan integral tentu adalah hal sama, cuma beda penulisan."**
✅ **Benar:** Integral **tak tentu** menghasilkan **fungsi keluarga** (dengan C), sementara integral **tentu** memiliki batas dan menghasilkan **bilangan satu**. Akan kita lihat di bagian berikutnya bahwa integral tentu ternyata menggunakan integral tak tentu sebagai alat, tapi konsepnya berbeda.

## Koneksi & Aplikasi

**Ke topik berikutnya (Aturan Integral Pangkat):** Integral tak tentu adalah "wadah universal". Begitu kita tahu aturan untuk integral pangkat, sinus, kosinus, dsb., semuanya akan mengikuti pola yang sama: cari fungsi, tambahkan +C.

**Ke dunia nyata:**
- **Fisika:** Jika percepatan a(t) = 10 m/s², maka kecepatan adalah v(t) = 10t + C. Konstanta C adalah kecepatan awal (kondisi saat t = 0). Tanpa C, kita tidak bisa menghubungkan data fisik ke model kita.
- **Biologi:** Jika laju pertumbuhan bakteri adalah r(t) = 5e^t (per jam), jumlah bakteri setelah t jam adalah N(t) = 5e^t + C. Konstanta C adalah jumlah bakteri awal (N₀).

Tanpa C, model tidak valid untuk situasi umum.

## Latihan Mandiri

1. Tentukan ∫ 7x⁴ dx. Kemudian verifikasi jawaban dengan menurunkannya.

2. Cari antiturunan dari f(x) = cos x − 2x. (Hint: ingat turunan cos x dan 2x.)

3. Jika F'(x) = 4x³ + 1 dan F(1) = 5, tentukan F(x) secara lengkap (cari nilai C).

4. Tentukan ∫ (2/√x + 3x⁻²) dx. Ubah ke bentuk pangkat dulu.

5. Fungsi mana saja yang punya turunan −sin x? Tulis dalam bentuk antiturunan umum dengan +C.

## Kunci Jawaban

1. ∫ 7x⁴ dx = (7/5)x⁵ + C. Verifikasi: d/dx[(7/5)x⁵ + C] = (7/5) · 5x⁴ = 7x⁴ ✓

2. ∫ (cos x − 2x) dx = sin x − x² + C. (d/dx(sin x) = cos x, d/dx(−x²) = −2x ✓)

3. F(x) = x⁴ + x + C. Dari F(1) = 5: 1 + 1 + C = 5 → C = 3. Jadi **F(x) = x⁴ + x + 3**.

4. ∫ (2/√x + 3x⁻²) dx = ∫ (2x^(−1/2) + 3x^(−2)) dx = 4x^(1/2) − 3/x + C = **4√x − 3/x + C**.

5. Semua fungsi bentuk **−cos x + C**. (Karena d/dx(−cos x) = sin x · 1 = −(−sin x) = −sin x. Hmm, perlu hati-hati tanda. Benar: d/dx(cos x) = −sin x, jadi d/dx(−cos x) = −(−sin x) = sin x. Kita mau turunan −sin x, jadi jawabnya **cos x + C**.)

## Rangkuman

- Integral tak tentu mencari antiturunan — keluarga fungsi F(x) yang memenuhi F'(x) = f(x).
- Konstanta integrasi C mewakili semua kemungkinan, karena turunan dari konstanta adalah nol.
- Integral tak tentu hasilnya selalu **fungsi + C**; integral tentu (punya batas) hasilnya bilangan (C tidak muncul).
- Verifikasi integral: turunkan hasilnya — kalau sama dengan integran semula, berarti benar.
- Syarat berlaku: pastikan variabel dalam domain yang sah (misalnya √x memerlukan x ≥ 0, dan 1/x memerlukan x ≠ 0).
