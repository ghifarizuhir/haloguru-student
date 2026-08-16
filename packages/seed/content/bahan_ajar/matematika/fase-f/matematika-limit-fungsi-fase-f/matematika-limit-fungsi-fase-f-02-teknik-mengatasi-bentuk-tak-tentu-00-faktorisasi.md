---
source_slug: matematika-limit-fungsi-fase-f
part: 2
part_title: Teknik Mengatasi Bentuk Tak Tentu 0/0: Faktorisasi
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 2: Teknik Mengatasi Bentuk Tak Tentu 0/0: Faktorisasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Teknik Mengatasi Bentuk Tak Tentu 0/0: Faktorisasi

## Tujuan Bagian

Setelah bagian ini, kamu bakal bisa:
- Memahami **kenapa** substitusi langsung sering gagal pada fungsi rasional dan **apa** yang bisa kita lakukan untuk mengatasi "kegagalan" itu
- Menguasai teknik **faktorisasi** sebagai solusi utama untuk bentuk tak tentu 0/0
- Menjelaskan **mengapa boleh** mencoret faktor yang sama antara pembilang dan penyebut dalam limit (padahal biasanya tidak boleh coret di pembagian biasa)
- Mengenal berbagai strategi faktorisasi: selisih kuadrat, selisih kubik, trinomial, dan faktor bersama
- Menerapkan teknik ini dengan percaya diri pada soal-soal kompleks

## Konsep Mendalam

Kita mulai dari pertanyaan: **Mengapa substitusi langsung tidak selalu berhasil?**

Jika fungsi f kontinu di x = a, substitusi langsung pasti aman: lim(x→a) f(x) = f(a). Tapi pada fungsi rasional (pecahan dengan pembilang dan penyebut polinomial), seringkali saat x = a, **baik pembilang maupun penyebut menjadi nol**. Hasilnya: 0/0 — bentuk tak tentu.

Kenapa disebut "tak tentu"? Karena hasilnya bisa apa saja! Perhatikan:
- 0/0 bisa dianggap seperti 2/2 = 1
- atau seperti 0/0 (riil-riil) = 0
- atau seperti 3/0 (tidak terdefinisi)

Bentuk 0/0 tidak memberitahu apa limitnya sebelum kita analisis lebih lanjut.

Di sinilah faktorisasi masuk. Ide dasarnya sangat elegan:

**Jika pembilang = f(x) = (x − a) · p(x) dan penyebut = g(x) = (x − a) · q(x), maka untuk x ≠ a:**

**f(x)/g(x) = [(x−a)·p(x)] / [(x−a)·q(x)] = p(x) / q(x)**

Kita boleh mencoret (x − a) karena **dalam limit, x mendekati a, bukan sama dengan a**. Jadi (x − a) ≠ 0, dan pembagian boleh dilakukan.

Setelah coret, fungsi yang tersisa sering kali kontinu — kita bisa substitusi langsung.

**Mengapa strategi ini bekerja:**
Limit hanya peduli **nilai yang didekati** — tidak peduli apa yang terjadi **tepat di** titik a. Jadi, meski f(a) = 0/0, kita bisa menghapus faktor pembuat nol itu, asalkan faktor itu ada di pembilang **dan** penyebut sekaligus. Setelah dihapus, kita lihat apa yang tersisa.

Bayangkan: faktor (x − a) adalah "pembuat masalah". Kalau ada di pembilang dan penyebut, keduanya saling membatalkan — "masalah" hilang, dan kita bisa lihat "wajah asli" fungsi dari perspektif limit.

## Contoh Bertingkat

### Contoh 1: Mudah — Selisih Kuadrat

Hitung lim(x→2) (x² − 4)/(x − 2).

**Pembahasan:**
Substitusi langsung: (4 − 4)/(2 − 2) = 0/0. Bentuk tak tentu.

Faktorkan pembilang menggunakan a² − b² = (a−b)(a+b):
x² − 4 = (x − 2)(x + 2)

Maka:
lim(x→2) (x − 2)(x + 2)/(x − 2)

Untuk x ≠ 2 (yang penting dalam limit), coret (x − 2):
= lim(x→2) (x + 2)

Sekarang substitusi: = 2 + 2 = **4**

**Intuisi**: Faktor (x − 2) adalah "pembuat nol". Ada di pembilang dan penyebut, jadi saling batal. Yang tersisa: (x + 2), yang kontinu di x = 2.

### Contoh 2: Menengah — Trinomial dan Faktor Bersama

Hitung lim(x→−1) (x² + 3x + 2)/(x² − 1).

**Pembahasan:**
Substitusi langsung: (1 − 3 + 2)/(1 − 1) = 0/0. Bentuk tak tentu.

Faktorkan pembilang: x² + 3x + 2 = (x + 1)(x + 2) [cari dua bilangan yang kali = 2, jumlah = 3: 1 dan 2]

Faktorkan penyebut: x² − 1 = (x − 1)(x + 1)

Maka:
lim(x→−1) (x + 1)(x + 2) / [(x − 1)(x + 1)]

Coret (x + 1) untuk x ≠ −1:
= lim(x→−1) (x + 2)/(x − 1)

Substitusi: = (−1 + 2)/(−1 − 1) = 1/(−2) = **−1/2**

**Catatan penting**: Penyebut x − 1 ≠ 0 saat x = −1, jadi tidak ada masalah di penyebut setelah coret. Cek dengan tabel atau grafik untuk memverifikasi.

### Contoh 3: Menantang (HOTS) — Faktor Kubik dan Pengaturan Ulang

Hitung lim(x→3) (x³ − 27)/(x² − 9).

**Pembahasan:**
Substitusi langsung: (27 − 27)/(9 − 9) = 0/0. Bentuk tak tentu.

Faktorkan pembilang menggunakan a³ − b³ = (a−b)(a²+ab+b²):
x³ − 27 = (x − 3)(x² + 3x + 9)

Faktorkan penyebut:
x² − 9 = (x − 3)(x + 3)

Maka:
lim(x→3) (x − 3)(x² + 3x + 9) / [(x − 3)(x + 3)]

Coret (x − 3):
= lim(x→3) (x² + 3x + 9)/(x + 3)

Substitusi: = (9 + 9 + 9)/(3 + 3) = 27/6 = **9/2**

**Poin HOTS**: Kita harus tahu identitas selisih kubik. Ini bukan salah pembilang/penyebut, tapi kesalahan **memilih strategi faktorisasi**. Jika lupa rumus, kita bisa pakai pembagian polinomial: (x³ − 27) ÷ (x − 3).

## Miskonsepsi Umum

- ❌ "Kalau hasil substitusi 0/0, berarti limit tidak ada." → ✅ 0/0 hanya sinyal bahwa substitusi langsung gagal. Limit **mungkin saja ada** — kita perlu teknik lain seperti faktorisasi.

- ❌ "Boleh mencoret (x − a) karena memang nol dan nol dibagi nol." → ✅ Salah alasannya! Boleh coret karena **dalam limit, x ≠ a**, jadi (x − a) ≠ 0. Pembagian dengan nol tidak berlaku.

- ❌ "Faktorisasi hanya untuk selisih kuadrat. Kasus lain harus cara lain." → ✅ Salah! Faktorisasi bekerja untuk **semua trinomial, kubik, dan polinomial** yang bisa difaktorkan. Trik adalah menemukan strategi faktor yang tepat.

- ❌ "Setelah coret, nilai limitnya sudah pasti ada." → ✅ Belum tentu! Harus cek penyebut setelah coret. Jika penyebut masih nol di x = a, mungkin ada faktor tersembunyi yang belum terasah.

## Koneksi & Aplikasi

Faktorisasi bukan sekadar teknik menghitung limit. Ini adalah **kemampuan fundamental** dalam kalkulus:
- **Turunan**: Ketika kita hitung turunan, kita akan temui bentuk [f(x+h) − f(x)]/h saat h → 0. Ini selalu 0/0 dulu — harus faktorisasi/sederhanakan.
- **Asimtot vertikal**: Penyebut nol (vertikal) terjadi saat kedua pembilang dan penyebut nol di titik yang sama — bisa disederhanakan atau tidak, tergantung faktorisasi.
- **Analisis grafik**: Memahami "lubang" di grafik memerlukan faktorisasi untuk menemukan faktor bersama.

Contoh nyata: Jika model ekonomi berbentuk (revenue − cost) / (quantity − target), dan saat quantity = target, baik revenue = cost **dan** quantity = target (bentuk 0/0), kita pakai faktorisasi untuk tahu "efisiensi asimtotik" saat menutup target.

## Latihan Mandiri

1. Hitung lim(x→1) (x² − 1)/(x² − 3x + 2).

2. Hitung lim(x→−2) (x² − 4)/(x² + 5x + 6).

3. Hitung lim(x→0) (x³ + x²) / (x² − x).

4. Hitung lim(x→4) (√x − 2)/(x − 4) menggunakan faktorisasi pada **penyebut** (x − 4) = (√x − 2)(√x + 2). [Ini combo dengan perkalian sekawan!]

5. Buktikan bahwa lim(x→a) (x^n − a^n)/(x − a) = n·a^(n−1) untuk bilangan asli n. [Hint: gunakan identitas pembagian polinomial atau faktorisasi berulang.]

## Kunci Jawaban

1. Pembilang: x² − 1 = (x−1)(x+1). Penyebut: x² − 3x + 2 = (x−1)(x−2). Coret (x−1): lim(x→1) (x+1)/(x−2) = 2/(−1) = **−2**.

2. Pembilang: x² − 4 = (x−2)(x+2). Penyebut: x² + 5x + 6 = (x+2)(x+3). Coret (x+2): lim(x→−2) (x−2)/(x+3) = (−4)/(1) = **−4**.

3. Pembilang: x³ + x² = x²(x+1). Penyebut: x² − x = x(x−1). Coret x: lim(x→0) x(x+1)/(x−1) = 0·1/(−1) = **0**.

4. Penyebut: x − 4 = (√x − 2)(√x + 2). Jadi lim(x→4) (√x−2) / [(√x−2)(√x+2)] = lim(x→4) 1/(√x+2) = 1/4. **1/4**

5. Gunakan x^n − a^n = (x−a)(x^(n−1) + x^(n−2)·a + ... + a^(n−1)). Coret (x−a), substitusi x=a: hasil adalah n·a^(n−1).

## Rangkuman

- **Bentuk 0/0** adalah sinyal bahwa substitusi langsung gagal, bukan bahwa limit tidak ada.
- **Faktorisasi** mencari faktor bersama (pembuat nol) di pembilang dan penyebut, lalu mencoretnya.
- **Boleh coret** karena dalam limit, x ≠ a, jadi faktor (x − a) ≠ 0.
- **Strategi faktorisasi**: selisih kuadrat, trinomial, identitas kubik, faktor bersama, pembagian polinomial.
- **Setelah coret**, cek penyebut apakah masih nol di x = a. Jika tidak, substitusi langsung bisa dilakukan.
- Faktorisasi adalah **fondasi turunan** — bentuk [f(x+h)−f(x)]/h selalu 0/0 di awal.
