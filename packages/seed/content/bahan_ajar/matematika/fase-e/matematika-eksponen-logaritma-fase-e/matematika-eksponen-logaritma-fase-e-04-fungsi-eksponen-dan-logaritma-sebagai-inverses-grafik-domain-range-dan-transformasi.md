---
source_slug: matematika-eksponen-logaritma-fase-e
part: 4
part_title: Fungsi Eksponen dan Logaritma sebagai Inverses: Grafik, Domain, Range, dan Transformasi
label: "Matematika - Eksponen dan Logaritma (Fase E) — Bahan Ajar · Bag. 4: Fungsi Eksponen dan Logaritma sebagai Inverses: Grafik, Domain, Range, dan Transformasi"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Eksponen dan Logaritma
difficulty: Sedang
---
# Fungsi Eksponen dan Logaritma sebagai Inverses: Grafik, Domain, Range, dan Transformasi

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Memahami **hubungan invers** antara fungsi eksponen f(x) = aˣ dan fungsi logaritma f⁻¹(x) = ᵃlog x secara mendalam.
- Menganalisis grafik kedua fungsi: domain, range, asimtot, dan simetrinya terhadap garis y = x.
- Menerapkan transformasi grafik (translasi, refleksi, stretch) pada fungsi eksponen dan logaritma.
- Menjelaskan **mengapa** ada syarat a > 0, a ≠ 1 pada definisi.

## Konsep Mendalam: Eksponen & Logaritma Sebagai Inverses

### Apa Itu Invers Fungsi?

Jika f(x) mengubah x menjadi y, maka invers f⁻¹(y) mengubah y kembali menjadi x:

f(x) = y  →  f⁻¹(y) = x

Contoh: f(x) = 2x + 3 dan inversnya f⁻¹(x) = (x − 3)/2.

Cek: f(5) = 13 dan f⁻¹(13) = 5. ✓

### Eksponen Sebagai Fungsi

f(x) = 2ˣ:
- **Domain:** semua bilangan real
- **Range:** hanya bilangan positif (2ˣ > 0 selalu)
- **Grafik:** kurva naik dari kiri bawah, melalui (0, 1), asimtot horizontal y = 0

### Logaritma Sebagai Invers Eksponen

Jika y = 2ˣ, berapa x dalam bentuk y? Jawab: **x = ²log y**

Jadi invers dari f(x) = 2ˣ adalah f⁻¹(x) = ²log x.

Cek: f(3) = 8, maka f⁻¹(8) = ²log 8 = 3. ✓

| Fungsi | f(x) = aˣ | f⁻¹(x) = ᵃlog x |
|--------|-----------|----------|
| Domain | semua real | x > 0 |
| Range | y > 0 | semua real |
| Titik | (0, 1) | (1, 0) |
| Asimtot | y = 0 (horizontal) | x = 0 (vertikal) |

### Grafik & Simetri: Refleksi terhadap y = x

Jika kamu plot aˣ dan ᵃlog x di grafik sama, mereka **simetris terhadap garis y = x**.

Mengapa? Invers "menukar" koordinat. Titik (a, b) di f bersesuaian dengan (b, a) di f⁻¹. Itu refleksi!

Coba: (2, 4) di y = 2ˣ → (4, 2) di y = ²log x. Cek: ²log 4 = 2. ✓

### Mengapa a > 0 dan a ≠ 1?

**a > 0:** Jika a < 0, aˣ bisa negatif (tergantung x genap/ganjil), dan grafik berantakan.

**a ≠ 1:** Jika a = 1, maka 1ˣ = 1 untuk semua x. Grafiknya garis datar — bukan satu-ke-satu, jadi tidak punya invers!

## Contoh Bertingkat

### Contoh Mudah: Mengenali Invers dan Cek Nilai

**Soal:** Jika f(x) = 3ˣ, tentukan f⁻¹(x) dan hitung f⁻¹(27).

*Pembahasan:*
f⁻¹(x) = ³log x
f⁻¹(27) = ³log 27 = ³log 3³ = **3**
Verifikasi: f(3) = 27. ✓

### Contoh Menengah: Analisis Grafik & Transformasi

**Soal:** Gambar grafik f(x) = 2^(x−1) − 3. Identifikasi domain, range, dan asimtotnya.

*Pembahasan:*
Transformasi dari g(x) = 2ˣ:
- Geser kanan 1 satuan (x − 1)
- Geser bawah 3 satuan (−3)

Hasil:
- Domain: semua real (tidak berubah)
- Range: y > −3 (geser y = 0 bawah 3)
- Asimtot: y = −3 (horizontal)
- Titik khusus: f(1) = 2⁰ − 3 = −2 → (1, −2)

### Contoh Menantang (HOTS): Kombinasi Eksponen, Logaritma & Transformasi

**Soal:** Tunjukkan bahwa g(x) = ²log(x + 2) adalah invers dari f(x) = 2ˣ − 2 (untuk x > −2).

*Pembahasan:*
Jika y = f(x) = 2ˣ − 2, maka:
y + 2 = 2ˣ
x = ²log(y + 2)

Tukar x dan y:
y = ²log(x + 2) = g(x) ✓

Analisis:
- Domain f = Range g = (−2, ∞) ✓
- f: geser bawah 2 dari 2ˣ
- g: geser kiri 2 dari ²log x
- Garis simetri: **y = x**

Cek titik: f(0) = −1 → (0, −1) dan g(−1) = 0 → (−1, 0). Simetris terhadap y = x. ✓

## Miskonsepsi Umum

**❌ Kesalahan 1:** "ᵃlog x dan 1/aˣ itu invers"
✅ **Benar:** Invers aˣ adalah ᵃlog x, bukan 1/aˣ. (a⁻ˣ = 1/aˣ adalah fungsi lain.)

**❌ Kesalahan 2:** "Grafik aˣ dan ᵃlog x saling tegak lurus"
✅ **Benar:** Simetris terhadap y = x (refleksi), bukan tegak lurus.

**❌ Kesalahan 3:** "Domain ᵃlog x adalah semua bilangan real"
✅ **Benar:** Domain hanya x > 0. Logaritma negatif tidak terdefinisi.

**❌ Kesalahan 4:** "f(a) = b ↔ f⁻¹(b) = a hanya kalau a bulat"
✅ **Benar:** Berlaku untuk SEMUA a di domain f. Contoh: f(0,5) = √2, maka f⁻¹(√2) = 0,5.

## Koneksi & Aplikasi

Hubungan eksponen-logaritma invers muncul di:
- **Menyelesaikan persamaan:** aˣ = b → x = ᵃlog b
- **Sistem logaritmik:** pH, desibel, skala Richter — menggunakan logaritma karena rentang nilai besar
- **Transformasi data:** logaritma mentransformasi data eksponensial jadi linear

**Contoh dunia nyata:** Model bakteri y = 1000 · 2^t. Kapan populasi mencapai 32.000? Jawab: 32.000 = 1000 · 2^t → 32 = 2^t → t = ²log 32 = **5 jam**

## Latihan Mandiri

1. Tentukan invers dari f(x) = 5ˣ dan hitung f⁻¹(125).
2. Jika g(x) = ³log(2x), tentukan domain, range, dan inversnya.
3. Sketsa grafik h(x) = −2^(x+1) + 1. Identifikasi domain, range, dan asimtot.
4. Buktikan bahwa f(x) = 10ˣ dan g(x) = log x adalah invers satu sama lain.
5. **HOTS:** Jika f(x) = 3^(2x−1) − 2, tentukan f⁻¹(x) dan domain f⁻¹.

## Kunci Jawaban

1. f⁻¹(x) = ⁵log x; f⁻¹(125) = **3**
2. Domain x > 0; Range semua real; Invers: g⁻¹(x) = **3ˣ/2**
3. Domain: semua real; Range: y < 1; Asimtot: y = 1
4. y = 10ˣ → x = log y → g(x) = log x ✓
5. f⁻¹(x) = **(log₃(x+2)+1)/2**; Domain: **x > −2**

## Rangkuman

- **Eksponen aˣ dan logaritma ᵃlog x adalah pasangan invers:** y = aˣ ↔ x = ᵃlog y.
- **Domain dan range saling tukar:** aˣ (domain ℝ, range y > 0) ↔ ᵃlog x (domain x > 0, range ℝ).
- **Grafik simetris terhadap y = x** (refleksi).
- **Transformasi:** jika aˣ berubah, ᵃlog x pun berubah sesuai inversnya.
- **Syarat a > 0, a ≠ 1** memastikan fungsi one-to-one dan terdefinisi.
