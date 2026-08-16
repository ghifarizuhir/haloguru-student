---
source_slug: matematika-matriks-transformasi-fase-f
part: 2
part_title: Operasi Matriks — Penjumlahan, Pengurangan, dan Perkalian Skalar
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 2: Operasi Matriks — Penjumlahan, Pengurangan, dan Perkalian Skalar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Operasi Matriks — Penjumlahan, Pengurangan, dan Perkalian Skalar

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Melakukan penjumlahan dan pengurangan matriks dengan aturan yang tepat.
- Menjelaskan **kenapa** penjumlahan matriks hanya bisa dilakukan pada ordo yang sama.
- Melakukan perkalian skalar pada matriks dan memahami maknanya secara geometrik.
- Menguasai sifat-sifat operasi matriks (asosiatif, komutatif, distributif).
- Lolos dari jebakan: mengalikan matriks dengan ordo yang tidak sesuai.

## Konsep Mendalam

### Penjumlahan dan Pengurangan Matriks: Syarat Ordo Sama

Untuk menjumlahkan atau mengurangkan dua matriks, **ordonya harus sama persis**. Kenapa? Karena kita hanya bisa jumlahkan elemen-elemen yang posisinya sama (seletak).

**Penjumlahan**: (A + B)ᵢⱼ = Aᵢⱼ + Bᵢⱼ
**Pengurangan**: (A − B)ᵢⱼ = Aᵢⱼ − Bᵢⱼ

### Sifat-Sifat Penjumlahan Matriks

1. **Komutatif**: A + B = B + A
2. **Asosiatif**: (A + B) + C = A + (B + C)
3. **Elemen Identitas**: A + O = O + A = A (matriks nol O adalah identitas penjumlahan)
4. **Elemen Invers Penjumlahan**: A + (−A) = O

### Perkalian Skalar: Mengalikan Matriks dengan Bilangan Tunggal

**Perkalian skalar** adalah operasi mengalikan setiap elemen matriks dengan sebuah bilangan tunggal (disebut **skalar**).

(kA)ᵢⱼ = k · Aᵢⱼ

Contoh: Jika k = 3 dan A = ⎡2  −1⎤, maka:
                            ⎣4   5⎦
3A = ⎡6  −3⎤
     ⎣12  15⎦

### Makna Geometrik Perkalian Skalar

Bayangkan matriks A mewakili titik-titik dalam ruang 2D. Ketika kita kalikan dengan skalar k > 1, semua titik bergerak **lebih jauh dari titik asal**, "diperbesar" sesuai faktor k. Kalau 0 < k < 1, titik-titik "diperkecil". Kalau k = −1, titik-titik **dicerminkan melewati titik asal**. Kalau k = 0, semua titik menjadi titik asal (matriks nol).

### Sifat-Sifat Perkalian Skalar

1. **Distributif terhadap penjumlahan matriks**: k(A + B) = kA + kB
2. **Distributif terhadap penjumlahan skalar**: (k + l)A = kA + lA
3. **Asosiatif terhadap perkalian skalar**: k(lA) = (kl)A = l(kA)
4. **Perkalian dengan 1**: 1 · A = A
5. **Perkalian dengan 0**: 0 · A = O (matriks nol)
6. **Perkalian dengan −1**: (−1) · A = −A (invers penjumlahan)

## Contoh Bertingkat

### Contoh 1 (Mudah): Penjumlahan Matriks Sederhana

A = ⎡2  3⎤, B = ⎡1  −1⎤
    ⎣4  1⎦      ⎣2   5⎦

A + B = ⎡3   2⎤
        ⎣6   6⎦

### Contoh 2 (Menengah): Pengurangan dan Perkalian Skalar Bersama

P = ⎡5   −2⎤, Q = ⎡1  3⎤
    ⎣3    4⎦      ⎣2  1⎦

2P − Q = ⎡9   −7⎤
         ⎣4    7⎦

### Contoh 3 (Menantang/HOTS): Kombinasi Linear

Tentukan skalar x dan y sehingga xA + yB = C (kombinasi linear).

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Kalau matriks A berukuran 2×3 dan B berukuran 2×2, maka A dan B tidak bisa dijumlahkan, tapi kurang lebih hasilnya tetap bisa didapat dengan cara 'asal-asalan'."
**✅ Benar**: **Tidak ada operasi 'asal-asalan'** dalam matematika. Jika ordo tidak sama, penjumlahan/pengurangan tidak terdefinisi sama sekali.

**❌ Miskonsepsi 2**: "Pengurangan matriks A − B sama dengan penjumlahan A + (−B), jadi urutan tidak penting."
**✅ Benar**: Pengurangan A − B **tidak sama dengan** B − A. Urutan sangat penting! A − B = A + (−B), tapi B − A = −(A − B).

**❌ Miskonsepsi 3**: "Kalau k · A = O, maka pasti k = 0 atau A = O."
**✅ Benar**: Dalam matriks, ini **benar**. Jika k · A = O, maka **k = 0 atau A = O**.

**❌ Miskonsepsi 4**: "Perkalian skalar k · A mengubah nilai-nilai dalam matriks saja, tidak mengubah 'makna' data."
**✅ Benar**: Perkalian skalar **mengubah makna data secara fundamental**. Kalau A mewakili posisi titik dalam ruang, kA mewakili posisi yang sudah ditransformasi.

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Vektor Linear**: Matriks kolom adalah vektor. Penjumlahan matriks kolom adalah penjumlahan vektor.
2. **Kombinasi Linear dan Span**: Kombinasi linear xA + yB + zC + ... adalah cara mengekspresikan matriks tertentu.
3. **Persamaan Matriks**: Persamaan AX = B diselesaikan dengan operasi penjumlahan/pengurangan matriks.

### Aplikasi Dunia Nyata

**Manajemen Inventori**: Stok pagi dan sore → jumlah barang terjual = Pagi − Sore.
**Analisis Pertumbuhan**: Populasi tahun lalu dan tahun ini → pertumbuhan absolut = Tahun ini − Tahun lalu.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Penjumlahan/pengurangan matriks** hanya berlaku untuk matriks dengan ordo sama persis — ini bukan arbitrer, melainkan keharusan.
- Jumlahkan atau kurangkan elemen-elemen seletak saja; tidak ada persilangan atau pergeseran posisi.
- **Perkalian skalar** mengalikan setiap elemen dengan bilangan tunggal k. Sifat-sifatnya mirip dengan bilangan real (komutatif, asosiatif, distributif).
- **Kombinasi linear** xA + yB + zC + ... adalah cara mengekspresikan satu matriks sebagai "campuran" dari matriks-matriks lain.
- Matriks nol O dan negatif −A memiliki peran khusus: O adalah identitas penjumlahan, −A adalah invers penjumlahan dari A.
- Operasi penjumlahan/pengurangan dan perkalian skalar adalah fondasi untuk operasi matriks yang lebih kompleks.
