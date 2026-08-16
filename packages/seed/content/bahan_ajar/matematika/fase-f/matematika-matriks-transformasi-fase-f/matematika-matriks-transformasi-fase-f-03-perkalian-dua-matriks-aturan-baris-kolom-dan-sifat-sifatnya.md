---
source_slug: matematika-matriks-transformasi-fase-f
part: 3
part_title: Perkalian Dua Matriks — Aturan Baris-Kolom dan Sifat-Sifatnya
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 3: Perkalian Dua Matriks — Aturan Baris-Kolom dan Sifat-Sifatnya"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Perkalian Dua Matriks — Aturan Baris-Kolom dan Sifat-Sifatnya

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Menentukan apakah dua matriks bisa dikalikan dan mencari ordo hasil perkalian.
- Melakukan perkalian matriks dengan aturan baris-kolom secara akurat.
- Menjelaskan **kenapa** perkalian matriks mengikuti aturan baris-kolom (intuisi di balik formula).
- Memahami bahwa perkalian matriks **tidak komutatif** dan implikasinya.
- Menguasai sifat-sifat perkalian matriks (asosiatif, distributif, matriks identitas).

## Konsep Mendalam

### Syarat Perkalian Matriks: Jumlah Kolom = Jumlah Baris

Perkalian dua matriks A · B hanya bisa dilakukan jika:
- **Jumlah kolom A = Jumlah baris B**

Jika A berordo m × n dan B berordo n × p, maka A · B terdefinisi dan menghasilkan matriks berordo **m × p**.

### Intuisi: Mengapa Aturan Baris-Kolom?

Bayangkan A adalah **matriks input** (mewakili transformasi dari n dimensi ke m dimensi) dan B adalah **matriks koordinat** (n titik atau n vektor). Ketika kita kalikan A · B, kita ingin menerapkan transformasi A pada setiap vektor di B.

Untuk mentransformasi satu vektor (kolom dari B) dengan matriks A, vektor itu harus memiliki panjang yang sama dengan jumlah kolom A. Itulah mengapa jumlah kolom A harus sama dengan jumlah baris B.

### Aturan Baris-Kolom Secara Formal

Jika A = [aᵢₖ] (m × n) dan B = [bₖⱼ] (n × p), maka C = A · B = [cᵢⱼ] (m × p) dengan:

**cᵢⱼ = Σₖ₌₁ⁿ aᵢₖ · bₖⱼ = aᵢ₁·b₁ⱼ + aᵢ₂·b₂ⱼ + ... + aᵢₙ·bₙⱼ**

Dalam kata lain:
- Elemen (i, j) dari C adalah **hasil dot product** (perkalian titik) antara **baris ke-i dari A** dan **kolom ke-j dari B**.

### Sifat-Sifat Perkalian Matriks

1. **Asosiatif**: (AB)C = A(BC) — urutan pengelompokan tidak penting.
2. **Distributif terhadap penjumlahan**:
   - A(B + C) = AB + AC (distributif kanan)
   - (A + B)C = AC + BC (distributif kiri)
3. **Perkalian dengan matriks identitas**:
   - A_{m×n} · I_n = A_{m×n}
   - I_m · A_{m×n} = A_{m×n}
4. **Perkalian dengan skalar**: k(AB) = (kA)B = A(kB)
5. **TIDAK komutatif**: AB ≠ BA (secara umum)
6. **Pangkat matriks**: A² = A · A, A³ = A · A · A, dst. (hanya untuk matriks persegi)

### Mengapa Tidak Komutatif?

Perkalian matriks adalah **transformasi berurutan**. Jika A adalah "putar 90°" dan B adalah "cerminkan ke sumbu-y", maka:
- A · B = "putar dulu, baru cerminkan"
- B · A = "cerminkan dulu, baru putar"

Hasil akhirnya **berbeda**! Urutan transformasi sangat penting.

## Contoh Bertingkat

### Contoh 1 (Mudah): Perkalian Matriks 2×2

A = ⎡2  1⎤, B = ⎡3   0⎤
    ⎣4  3⎦      ⎣−1  2⎦

A · B = ⎡5  2⎤
        ⎣9  6⎦

### Contoh 2 (Menengah): Perkalian Matriks Berbeda Ordo

P = ⎡1  2  −1⎤, Q = ⎡2   0⎤
    ⎣3  0   2⎦       ⎢1  −1⎥
                     ⎣4   3⎦

P · Q = ⎡0   −5⎤
        ⎣14   6⎦

### Contoh 3 (Menantang/HOTS): Perkalian Tidak Komutatif dan Perkalian Matriks Berulang

M = ⎡0  −1⎤ (matriks rotasi 90°)
    ⎣1   0⎦

a) M² = ⎡−1  0⎤ (rotasi 180°)
        ⎣0  −1⎦
   
   M³ = ⎡0   1⎤ (rotasi 270°)
        ⎣−1  0⎦
   
   M⁴ = ⎡1  0⎤ = I (rotasi 360° = identitas)
        ⎣0  1⎦

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Perkalian matriks AB bisa dilakukan kapan saja asalkan A dan B adalah matriks, seperti bilangan biasa."
**✅ Benar**: **Tidak semua matriks bisa dikalikan**. Harus dipenuhi syarat: jumlah kolom A = jumlah baris B.

**❌ Miskonsepsi 2**: "Kalau AB dapat dilakukan, maka BA juga dapat dilakukan dan hasilnya pasti sama."
**✅ Benar**: AB dan BA adalah dua operasi berbeda, bahkan jika keduanya dapat dilakukan. Ordo hasil bisa berbeda, dan nilainya pasti berbeda (kecuali kasus khusus).

**❌ Miskonsepsi 3**: "Jika AB = O (matriks nol), maka pasti A = O atau B = O."
**✅ Benar**: **Tidak selalu**. Ada matriks non-nol A dan B di mana AB = O. Ini disebut "pembagi nol" dalam aljabar matriks.

**❌ Miskonsepsi 4**: "Ordo hasil perkalian AB adalah hasil kali ordo A dan B."
**✅ Benar**: **Tidak**. Jika A (m × n) dan B (n × p), hasil AB berordo m × p, bukan m × n × n × p. Rumus ordo adalah: **(m × n) · (n × p) = (m × p)** — n-nya "hilang".

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Sistem Persamaan Linear**: Sistem AX = B diselesaikan dengan perkalian matriks.
2. **Transformasi Geometri**: Komposisi transformasi (putar lalu cerminkan) dinyatakan sebagai perkalian matriks.
3. **Eigenvalue dan Eigenvector**: Jika Av = λv, maka v adalah eigenvector dari A.

### Aplikasi Dunia Nyata

**Rantai Markov (Probabilitas Transisi)**: Distribusi negara setelah n periode = Transisi^n · p₀
**Transformasi 3D dalam Grafika Komputer**: Titik-titik Baru = Matriks Rotasi · Titik-titik Lama
**Rekomendasi Produk (Kolaboratif Filtering)**: User × Product preference matrix dikalikan dengan Product × Feature matrix.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Syarat perkalian**: A (m × n) · B (n × p) terdefinisi hanya jika jumlah kolom A = jumlah baris B. Hasil berordo (m × p).
- **Aturan baris-kolom**: elemen (i,j) dari AB adalah dot product antara baris ke-i A dan kolom ke-j B.
- **Tidak komutatif**: AB ≠ BA secara umum. Urutan perkalian sangat penting.
- **Sifat perkalian**: asosiatif, distributif (kanan dan kiri), memiliki elemen identitas (I).
- **Matriks pangkat**: A², A³, A^n terdefinisi untuk matriks persegi dan dihitung dengan perkalian berulang.
- **Pembagi nol**: Ada kasus AB = O meskipun A ≠ O dan B ≠ O.
- **Aplikasi nyata**: perkalian matriks adalah inti transformasi geometri 3D, machine learning, dan banyak model matematis lainnya.
