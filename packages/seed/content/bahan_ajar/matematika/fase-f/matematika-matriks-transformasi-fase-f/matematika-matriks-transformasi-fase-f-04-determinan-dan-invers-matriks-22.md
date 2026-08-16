---
source_slug: matematika-matriks-transformasi-fase-f
part: 4
part_title: Determinan dan Invers Matriks 2×2
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 4: Determinan dan Invers Matriks 2×2"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Determinan dan Invers Matriks 2×2

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Menghitung determinan matriks 2×2 dengan akurat dan memahami maknanya secara geometrik.
- Menjelaskan hubungan antara determinan dan invertibilitas matriks.
- Menghitung invers matriks 2×2 dengan benar.
- Memahami sifat-sifat determinan dan invers dalam operasi matriks.
- Menggunakan determinan untuk menentukan ada-tidaknya solusi unik pada sistem persamaan linear.

## Konsep Mendalam

### Determinan: Dari Mana Asalnya?

Determinan adalah sebuah **bilangan** yang dihitung dari elemen-elemen matriks persegi. Bilangan ini mengkodekan informasi penting tentang matriks — khususnya, apakah matriks itu "reversibel" atau tidak.

Bayangkan matriks A = ⎡a  b⎤ sebagai **transformasi geometri**. Matriks ini mengalihkan vektor basis standar:
                      ⎣c  d⎦

- Vektor e₁ = ⎡1⎤ ditransformasi menjadi ⎡a⎤ (kolom pertama dari A)
             ⎣0⎦                       ⎣c⎦

- Vektor e₂ = ⎡0⎤ ditransformasi menjadi ⎡b⎤ (kolom kedua dari A)
             ⎣1⎦                       ⎣d⎦

**Luas jajargenjang** yang dibentuk oleh kedua vektor kolom A adalah **|det A|** (nilai absolut determinan). Kalau det A = 0, berarti kedua kolom A **paralel** atau salah satunya adalah nol — transformasi "meratakan" semua titik ke garis atau titik tunggal.

### Rumus Determinan Matriks 2×2

Untuk matriks A = ⎡a  b⎤, determinan didefinisikan sebagai:
                  ⎣c  d⎦

**det A = ad − bc**

Cara menghafalnya: kalikan **diagonal utama** (a dan d) dikurangi perkalian **diagonal lain** (b dan c).

### Makna Determinan: Singular vs Nonsingular

**Jika det A ≠ 0**:
- Matriks disebut **nonsingular** atau **invertible**.
- Transformasi geometri yang diwakili A adalah "reversibel" — kita bisa "membatalkan" aksinya dengan mengalikan invers A⁻¹.
- Tidak ada informasi yang hilang dalam transformasi; setiap titik unik memetakan ke titik unik yang berbeda.

**Jika det A = 0**:
- Matriks disebut **singular**.
- Transformasi "meratakan" bidang 2D menjadi garis atau titik. Banyak titik berbeda memetakan ke titik output yang sama — informasi hilang.
- Matriks **tidak memiliki invers**. Tidak ada cara untuk "membatalkan" transformasi karena informasi sudah hilang.

### Sifat-Sifat Determinan

1. **det(AB) = det(A) · det(B)** — determinan dari perkalian adalah hasil kali determinan.
2. **det(A^T) = det(A)** — determinan matriks transpose sama dengan determinan matriks asli.
3. **det(kA) = k² · det(A)** untuk matriks 2×2
4. **det(I) = 1** — determinan matriks identitas adalah 1.
5. **det(A⁻¹) = 1/det(A)** — jika A invertible, determinan dari inversnya adalah kebalikan determinan A.

### Invers Matriks 2×2: Formula dan Syarat

Jika A = ⎡a  b⎤ dan det A ≠ 0, maka invers dari A adalah:
          ⎣c  d⎦

**A⁻¹ = (1/det A) · ⎡ d  −b⎤ = 1/(ad − bc) · ⎡ d  −b⎤**
**                  ⎣−c   a⎦**              **⎣−c   a⎦**

Pola untuk menghafalnya:
1. Tukar posisi elemen diagonal utama: a ↔ d
2. Negasikan elemen diagonal lain: b → −b, c → −c
3. Kalikan seluruh matriks dengan 1/det A

## Contoh Bertingkat

### Contoh 1 (Mudah): Menghitung Determinan

A = ⎡3  4⎤ → det A = 3·2 − 4·1 = 6 − 4 = **2**
    ⎣1  2⎦

B = ⎡−1  2⎤ → det B = (−1)·1 − 2·3 = −1 − 6 = **−7**
    ⎣3   1⎦

C = ⎡5   0⎤ → det C = 5·0 − 0·(−2) = 0 − 0 = **0** (singular)
    ⎣−2  0⎦

### Contoh 2 (Menengah): Menghitung Invers dan Verifikasi

M = ⎡2  1⎤
    ⎣1  1⎦

det M = 2·1 − 1·1 = 1 ≠ 0 → invers ada ✓

M⁻¹ = (1/1) · ⎡1  −1⎤ = **⎡1  −1⎤**
             ⎣−1  2⎦   **⎣−1  2⎦**

Verifikasi: M · M⁻¹ = I ✓

### Contoh 3 (Menantang/HOTS): Analisis Determinan dan Interpretasi Geometri

Transformasi T = ⎡2  0⎤ (dilatasi 2× di sumbu-x, identitas di sumbu-y)
                 ⎣0  1⎦

a) det T = 2 → transformasi **menggandakan luas setiap area**.
b) T⁻¹ = **⎡1/2  0⎤** (penskalaan 1/2× di sumbu-x)
           **⎣0    1⎦**
c) Transformasi saling membatalkan: T · T⁻¹ = I

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Determinan adalah produk diagonal utama, det A = a · d saja."
**✅ Benar**: **Tidak**. Determinan adalah det A = ad − bc. Jangan lupakan pengurangan bc-nya!

**❌ Miskonsepsi 2**: "Jika det A = 0, berarti tidak ada persamaan yang cocok."
**✅ Benar**: Jika det A = 0, matriks singular, tapi sistem Ax = 0 **selalu punya solusi trivial** x = 0. Kalau det A = 0, sistem punya solusi **non-trivial** juga.

**❌ Miskonsepsi 3**: "Invers matriks A adalah matriks yang setiap elemennya dibalik, [[a,b],[c,d]]⁻¹ = [[1/a, 1/b], [1/c, 1/d]]."
**✅ Benar**: **Sangat salah**. Invers matriks bukan sekadar membalik elemen. Formula yang benar melibatkan determinan, pertukaran diagonal, dan negasi elemen tertentu.

**❌ Miskonsepsi 4**: "Karena det(AB) = det(A) · det(B), maka det(A+B) = det(A) + det(B)."
**✅ Benar**: **Tidak**. Determinan **tidak** distributif terhadap penjumlahan. Ini hanya berlaku untuk perkalian.

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Sistem Persamaan Linear**: Teorema Cramer menggunakan determinan untuk menyelesaikan SPL.
2. **Nilai Eigen dan Vektor Eigen**: Determinan dari (A − λI) digunakan untuk menemukan nilai eigen.
3. **Transformasi Linear**: Determinan mengukur "faktor perubahan volume" dari transformasi.

### Aplikasi Dunia Nyata

**Grafika Komputer**: Deteksi inversi orientasi dan perubahan volume transformasi.
**Teknik**: Sistem persamaan menentukan apakah ada solusi unik berdasarkan det A ≠ 0.
**Ekonomi**: Analisis keseimbangan pasar menggunakan determinan untuk solusi unik.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Determinan** adalah bilangan yang dihitung dari matriks persegu menggunakan formula det A = ad − bc untuk matriks 2×2.
- **Makna geometrik**: determinan mengukur faktor perubahan luas (dalam 2D) atau volume dari transformasi yang diwakili matriks.
- **Nonsingular vs Singular**: Jika det A ≠ 0, matriks invertible. Jika det A = 0, matriks singular (tidak invertible).
- **Invers matriks**: A⁻¹ = (1/det A) · ⎡d  −b⎤ — syarat det A ≠ 0, dan rumus melibatkan pertukaran diagonal utama serta negasi diagonal lain.
                             ⎣−c  a⎦
- **Sifat determinan**: det(AB) = det(A)·det(B), det(A^T) = det(A), det(A⁻¹) = 1/det(A).
- **Aplikasi**: determinan menentukan keberadaan solusi unik pada sistem persamaan linear, menganalisis transformasi geometri, dan aplikasi teknik/sains lainnya.
