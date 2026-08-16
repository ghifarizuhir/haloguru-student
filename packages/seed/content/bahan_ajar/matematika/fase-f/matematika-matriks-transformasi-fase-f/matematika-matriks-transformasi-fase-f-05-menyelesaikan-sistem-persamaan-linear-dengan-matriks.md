---
source_slug: matematika-matriks-transformasi-fase-f
part: 5
part_title: Menyelesaikan Sistem Persamaan Linear dengan Matriks
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 5: Menyelesaikan Sistem Persamaan Linear dengan Matriks"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Menyelesaikan Sistem Persamaan Linear dengan Matriks

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Menuliskan sistem persamaan linear dalam bentuk persamaan matriks AX = B.
- Menyelesaikan SPL 2×2 menggunakan invers matriks.
- Memahami kapan SPL memiliki solusi unik, tidak ada solusi, atau infinitely many solutions.
- Membandingkan metode penyelesaian SPL (substitusi/eliminasi vs matriks).
- Menganalisis SPL dengan parameter dan menentukan kondisi keberadaan solusi.

## Konsep Mendalam

### Bentuk Matriks dari Sistem Persamaan Linear

Sistem persamaan linear dua variabel:
```
ax + by = p
cx + dy = q
```

dapat ditulis ulang sebagai persamaan matriks:

**A · X = B**

di mana:
- **A** = ⎡a  b⎤ (matriks koefisien)
         ⎣c  d⎦

- **X** = ⎡x⎤ (matriks variabel)
         ⎣y⎦

- **B** = ⎡p⎤ (matriks konstanta / ruas kanan)
         ⎣q⎦

### Menyelesaikan Persamaan Matriks AX = B

Kalau kita punya A · X = B dan A invertible (det A ≠ 0), kita bisa "membatalkan" A dengan mengalikan kedua ruas dengan A⁻¹ dari sebelah kiri:

**A⁻¹ · A · X = A⁻¹ · B**

Karena A⁻¹ · A = I (matriks identitas):

**I · X = A⁻¹ · B**

**X = A⁻¹ · B**

Ini adalah **solusi unik** dari SPL.

### Kapan SPL Punya Solusi?

**Kasus 1: det A ≠ 0 (A invertible)**
- SPL punya **solusi unik**: X = A⁻¹ · B
- Geometri: dua garis berpotongan di satu titik.

**Kasus 2: det A = 0 (A singular)**
- Persamaan matriks AX = B **tidak bisa diselesaikan dengan invers**.
- Butuh analisis lebih lanjut:
  - Jika rank(A) = rank([A|B]), SPL punya **infinitely many solutions**.
  - Jika rank(A) ≠ rank([A|B]), SPL **tidak punya solusi**.

### Perbandingan Metode: Substitusi/Eliminasi vs Matriks

**Metode Tradisional (Substitusi/Eliminasi)**:
- Pro: Cepat untuk SPL 2×2 dengan bilangan sederhana.
- Kontra: Membosankan untuk SPL besar; mudah lupa langkah.

**Metode Matriks**:
- Pro: Sistematis, mudah diprogram di komputer, efisien untuk SPL besar.
- Kontra: Komputasi invers matriks bisa rumit kalau det A sangat kecil.

Untuk SPL 2×2 dengan bilangan sederhana, kedua metode setara. Untuk aplikasi nyata, metode matriks lebih umum digunakan.

### SPL Homogen: AX = O

Kasus khusus di mana B = O (matriks nol). Persamaan menjadi AX = O.

**Solusi trivial**: X = ⎡0⎤ (selalu merupakan solusi)
                   ⎣0⎦

**Solusi non-trivial**: Jika det A = 0, ada solusi X ≠ O juga. Jika det A ≠ 0, solusi hanya X = O (trivial saja).

## Contoh Bertingkat

### Contoh 1 (Mudah): SPL Sederhana dengan Solusi Unik

Selesaikan:
```
2x + y = 5
x + 3y = 7
```

Bentuk matriks: ⎡2  1⎤ · ⎡x⎤ = ⎡5⎤
               ⎣1  3⎦   ⎣y⎦   ⎣7⎦

det A = 2·3 − 1·1 = 5 ≠ 0 → solusi unik ada ✓

X = A⁻¹ · B → **x = 8/5 = 1.6, y = 9/5 = 1.8**

### Contoh 2 (Menengah): SPL dengan Koefisien Negatif dan Pecahan

Selesaikan:
```
3x − 2y = 8
−x + 4y = 6
```

det A = 3·4 − (−2)·(−1) = 10 ≠ 0

**x = 22/5 = 4.4, y = 13/5 = 2.6**

### Contoh 3 (Menantang/HOTS): Analisis SPL dengan Parameter

Diberikan sistem dengan parameter k:
```
(k − 1)x + 2y = 3
x + ky = 4
```

a) Solusi unik ada jika det A = (k−2)(k+1) ≠ 0 → **k ≠ 2 dan k ≠ −1**
b) Untuk k = 1, ada **solusi unik**
c) Untuk k = −1, det A = 0 → **SPL tidak punya solusi** (garis paralel)

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Kalau det A = 0, SPL pasti tidak punya solusi."
**✅ Benar**: **Tidak**. Kalau det A = 0, bisa jadi infinitely many solutions atau tidak ada solusi. Butuh analisis lebih lanjut.

**❌ Miskonsepsi 2**: "Metode matriks X = A⁻¹B hanya bisa dipakai kalau SPL 2×2."
**✅ Benar**: **Tidak**. Rumus X = A⁻¹B berlaku untuk SPL berapa pun asalkan A persegi dan invertible.

**❌ Miskonsepsi 3**: "SPL homogen AX = O tidak pernah punya solusi non-trivial."
**✅ Benar**: **Salah**. SPL homogen **selalu punya solusi trivial** X = O. Jika det A = 0, SPL punya **solusi non-trivial juga**.

**❌ Miskonsepsi 4**: "Kalau kita punya persamaan AX = B dan hasil X = [1, 2], maka solusi SPL pasti x = 1, y = 2."
**✅ Benar**: **Ya**, asalkan X didefinisikan sebagai ⎡x⎤. Tapi perlu hati-hati dengan urutan!

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Regresi Linear**: Mencocokkan kurva linear ke data melibatkan menyelesaikan sistem normal equations.
2. **Analisis Arus Listrik**: Hukum Kirchhoff menghasilkan SPL yang diselesaikan dengan matriks.
3. **Optimasi Linear**: Programming linear menyelesaikan masalah dengan constraint yang membentuk SPL.

### Aplikasi Dunia Nyata

**Analisis Aliran Air**: Aliran masuk = aliran keluar menghasilkan SPL 3×3 atau lebih besar.
**Ekonomi — Keseimbangan Pasar**: Harga dan kuantitas keseimbangan ditemukan dengan menyelesaikan SPL 4×4.
**Analisis Jaringan**: Keseimbangan aliran di setiap node menghasilkan SPL besar yang diselesaikan dengan software.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Bentuk matriks SPL**: Sistem ax + by = p, cx + dy = q ditulis sebagai AX = B.
- **Solusi dengan invers**: Jika det A ≠ 0, solusi unik adalah X = A⁻¹B.
- **Analisis det A = 0**: Jika determinan nol, matriks singular; butuh analisis rank untuk menentukan ada/tidaknya solusi.
- **Metode matriks vs tradisional**: Metode matriks sistematis dan efisien untuk SPL besar.
- **SPL homogen**: AX = O selalu punya solusi trivial X = O. Solusi non-trivial ada jika det A = 0.
- **Aplikasi nyata**: SPL muncul di engineering, ekonomi, optimasi, statistik, dan banyak bidang lainnya.
