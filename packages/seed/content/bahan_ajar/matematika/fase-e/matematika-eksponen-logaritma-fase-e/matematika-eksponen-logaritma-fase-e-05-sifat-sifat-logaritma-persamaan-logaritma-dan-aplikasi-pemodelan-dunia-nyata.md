---
source_slug: matematika-eksponen-logaritma-fase-e
part: 5
part_title: Sifat-sifat Logaritma, Persamaan Logaritma, dan Aplikasi Pemodelan Dunia Nyata
label: "Matematika - Eksponen dan Logaritma (Fase E) — Bahan Ajar · Bag. 5: Sifat-sifat Logaritma, Persamaan Logaritma, dan Aplikasi Pemodelan Dunia Nyata"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Eksponen dan Logaritma
difficulty: Sedang
---
# Sifat-sifat Logaritma, Persamaan Logaritma, dan Aplikasi Pemodelan Dunia Nyata

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Menurunkan setiap sifat logaritma dari definisi eksponen dan memahami **mengapa** mereka bekerja.
- Menerapkan sifat-sifat logaritma secara strategis untuk menyelesaikan soal kompleks.
- Menyelesaikan persamaan logaritma dengan mengidentifikasi syarat domain dan menghindari solusi "palsu".
- Menggunakan logaritma untuk pemodelan eksponensial: pertumbuhan majemuk, peluruhan, dan mencari waktu/laju.

## Konsep Mendalam: Asal-usul Sifat-sifat Logaritma

Kenapa logaritma punya sifat-sifatnya? Semuanya datang dari **sifat eksponen**. Mari turunkan!

### Sifat 1: Logaritma Perkalian (ᵃlog(xy) = ᵃlog x + ᵃlog y)

Misalkan ᵃlog x = p dan ᵃlog y = q. Dari definisi:
- x = aᵖ
- y = aᵍ

Kalau kalikan:
xy = aᵖ · aᵍ = aᵖ⁺ᵍ (sifat eksponen!)

Kembali ke logaritma:
ᵃlog(xy) = p + q = ᵃlog x + ᵃlog y ✓

### Sifat 2: Logaritma Pembagian (ᵃlog(x/y) = ᵃlog x − ᵃlog y)

Gunakan pembagian alih-alih perkalian:
x/y = aᵖ / aᵍ = aᵖ⁻ᵍ

Maka:
ᵃlog(x/y) = p − q = ᵃlog x − ᵃlog y ✓

### Sifat 3: Logaritma Pangkat (ᵃlog xⁿ = n · ᵃlog x)

Jika ᵃlog x = p, maka x = aᵖ. Pangkatkan:
xⁿ = (aᵖ)ⁿ = aᵖⁿ

Maka:
ᵃlog xⁿ = n · p = n · ᵃlog x ✓

### Sifat 4: Pengubahan Basis (ᵃlog b = ᶜlog b / ᶜlog a)

Setapkan x = ᵃlog b. Dari definisi: aˣ = b.

Ambil logaritma basis c:
ᶜlog(aˣ) = ᶜlog b
x · ᶜlog a = ᶜlog b (sifat 3!)
x = ᶜlog b / ᶜlog a

Substitusi kembali:
ᵃlog b = ᶜlog b / ᶜlog a ✓

### Sifat Istimewa: ᵃlog a = 1 dan ᵃlog 1 = 0

- ᵃlog a: "a pangkat berapa agar hasilnya a?" Jawab: 1.
- ᵃlog 1: "a pangkat berapa agar hasilnya 1?" Jawab: 0 (a⁰ = 1).

## Contoh Bertingkat

### Contoh Mudah: Terapkan Satu Sifat

**Soal:** Sederhanakan ²log 16 + ²log 8 − ²log 4.

*Pembahasan:*
²log(16 · 8 / 4) = ²log 32 = ²log 2⁵ = **5**

### Contoh Menengah: Solusi Persamaan Logaritma Sederhana

**Soal:** Selesaikan ³log x = 2.

*Pembahasan:*
³log x = 2 ⟺ 3² = x ⟺ **x = 9**
Cek syarat: x > 0 ✓

### Contoh Menantang (HOTS): Aplikasi Pertumbuhan Eksponensial

**Soal:** Modal Rp 1.000.000 dengan bunga 6% per tahun. Berapa tahun agar menjadi Rp 2.000.000?

*Pembahasan:*
A = P(1 + r)ᵗ
2.000.000 = 1.000.000(1,06)ᵗ
2 = (1,06)ᵗ
log 2 = t · log 1,06 (ambil logaritma)
t = log 2 / log 1,06 = 0,301 / 0,0253 ≈ **11,9 tahun** ≈ **12 tahun**

## Miskonsepsi Umum

**❌ Kesalahan 1:** "ᵃlog(x + y) = ᵃlog x + ᵃlog y"
✅ **Benar:** ᵃlog(x · y) = ᵃlog x + ᵃlog y (perkalian, bukan penjumlahan).

**❌ Kesalahan 2:** "(ᵃlog x)ⁿ = ᵃlog xⁿ"
✅ **Benar:** ᵃlog xⁿ = n · ᵃlog x. Tapi (ᵃlog x)ⁿ adalah logaritma x, dipangkatkan dengan n — berbeda!

**❌ Kesalahan 3:** "ᵃlog 0 atau ᵃlog(−5) terdefinisi"
✅ **Benar:** Logaritma hanya untuk numerus > 0. **Selalu cek syarat domain!**

**❌ Kesalahan 4:** "ᵃlog x − ᵇlog x bisa dikurangi"
✅ **Benar:** Sifat berlaku hanya basis SAMA. Gunakan pengubahan basis kalau perlu.

## Koneksi & Aplikasi

### Aplikasi 1: Pertumbuhan Majemuk (Bunga Deposito, Populasi)

Rumus: A = P(1 + r)ᵗ

Kapan uang dobel? Jawab: 2P = P(1 + r)ᵗ → **t = log 2 / log(1 + r)**

Contoh: bunga 10% → t ≈ 7,3 tahun.

### Aplikasi 2: Peluruhan Eksponensial (Zat Radioaktif, Obat)

Rumus: N = N₀ · e^(−λt)

Kapan sisa 10%? Jawab: **t = −ln 0,1 / λ**

### Aplikasi 3: Skala Logaritmik (pH, Desibel, Richter)

- **pH = −log[H⁺]:** Kompresi rentang besar ke skala kecil.
- **Desibel = 10 log(I/I₀):** Suara 80 dB adalah 10¹⁰⁰⁰× lebih kuat dari 0 dB!
- **Richter:** Gempa 7 sepuluh kali lebih kuat dari 6, bukan satu tingkat.

## Latihan Mandiri

1. Sederhanakan ⁵log 25 − ⁵log 5 + ⁵log 125.
2. Selesaikan log x + log 5 = 2 (basis 10).
3. Hitung ⁸log 32 menggunakan pengubahan basis.
4. Selesaikan 2^(3x) = 50. Tuliskan jawaban dalam logaritma.
5. **HOTS:** Tabungan Rp 500.000 dengan bunga 4% per tahun. Setelah berapa tahun menjadi Rp 1.000.000?

## Kunci Jawaban

1. ⁵log(25 · 125 / 5) = ⁵log 625 = **4**
2. log(5x) = 2 → 5x = 100 → **x = 20**
3. ⁸log 32 = log 32 / log 8 = **5/3**
4. 3x = ²log 50 → **x = (log 50) / (3 log 2)**
5. 1.000.000 = 500.000(1,04)ᵗ → 2 = (1,04)ᵗ → t = ln 2 / ln 1,04 ≈ **17,7 tahun** ≈ **18 tahun**

## Rangkuman

- **Semua sifat logaritma datang dari sifat eksponen:** perkalian dari Sifat 1, pembagian dari Sifat 2, pangkat dari Sifat 3.
- **Enam sifat utama:** perkalian, pembagian, pangkat, basis sendiri (=1), dari 1 (=0), pengubahan basis.
- **Strategi menyelesaikan soal:** identifikasi yang dicari, gunakan sifat-sifat untuk sederhanakan, **selalu cek domain**.
- **Aplikasi pertumbuhan & peluruhan:** logaritma untuk **mencari waktu t** dalam aˣ = b. Formula: **t = log b / log a**.
- **Skala logaritmik di alam:** pH, desibel, Richter — semua menggunakan logaritma untuk mengompresi rentang nilai ekstrem.
