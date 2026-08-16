---
source_slug: matematika-barisan-deret-fase-e
part: 4
part_title: Barisan Geometri — Rasio Tetap dan Pertumbuhan Eksponensial
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 4: Barisan Geometri — Rasio Tetap dan Pertumbuhan Eksponensial"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Barisan Geometri — Rasio Tetap dan Pertumbuhan Eksponensial

## Tujuan Bagian

Setelah bagian ini, kamu akan:
- Memahami definisi barisan geometri dan konsep **rasio** (r) — bedanya dengan "beda" pada aritmetika.
- Mengecek apakah suatu barisan adalah geometri dengan membandingkan rasio antar suku berurutan.
- Menggunakan rumus Uₙ = a · r^(n−1) untuk mencari suku ke-n.
- Membedakan **pertumbuhan linear** (aritmetika) vs **pertumbuhan eksponensial** (geometri).

## Konsep Mendalam: Ketika Perkalian Berulang Menjadi Pola

### Apa Itu Barisan Geometri?

**Barisan geometri** adalah barisan yang perbandingan (rasio) antara dua suku yang berurutan selalu tetap. Rasio ini dilambangkan **r**.

Rumus rasio: r = Uₙ / Uₙ₋₁

Ciri paling khas: setiap suku diperoleh dari suku sebelumnya dengan **mengalikan bilangan yang sama** (r). Bilangan ini:
- Jika r > 1: barisan naik cepat (pertumbuhan eksponensial).
- Jika 0 < r < 1: barisan turun (peluruhan, penyusutan).
- Jika r = 1: barisan konstan.
- Jika r < 0: barisan **bolak-balik** (positif-negatif-positif-negatif dst).
- Jika r = 0: barisan hanya punya suku pertama lalu nol semua.

### Perbedaan Fundamental: Aritmetika vs Geometri

Banyak siswa bingung membedakan keduanya. Simak tabel ini:

| Aspek | Aritmetika | Geometri |
| --- | --- | --- |
| Operasi | Tambah/kurang tetap (+b) | Kali/bagi tetap (×r) |
| Rumus Uₙ | a + (n − 1)b | a · r^(n−1) |
| Pertumbuhan | Linear (grafik garis lurus) | Eksponensial (grafik melengkung) |
| Cek pola | Hitung selisih U₂ − U₁ = U₃ − U₂ | Hitung rasio U₂/U₁ = U₃/U₂ |

Cara cepat: cek dulu selisihnya. Kalau selisih berubah, cek rasionya. Kalau rasio tetap → geometri. Kalau keduanya tidak tetap → barisan lain (seperti n², n³, dll).

### Dari Mana Rumus Uₙ = a · r^(n−1)?

Seperti biasa, kita lihat polanya. Barisan geometri dengan suku pertama a dan rasio r:
- U₁ = a = a · r⁰ (ingat: r⁰ = 1 untuk r ≠ 0)
- U₂ = a · r = a · r¹
- U₃ = a · r · r = a · r²
- U₄ = a · r · r · r = a · r³
- U₅ = a · r · r · r · r = a · r⁴
- …
- Uₙ = a · r^(n−1)

Pangkat r selalu (n − 1), bukan n. Kenapa? Karena suku pertama belum dikali r sama sekali (pangkat 0). Suku kedua dikali r sekali (pangkat 1). Pola ini konsisten.

### Sifat Unik: Barisan Geometri Bolak-Balik

Ini ciri khas yang tidak dimiliki barisan aritmetika. Jika rasio r negatif, suku-suku barisan akan bergantian tanda.

Contoh: a = 2, r = −3.
U₁ = 2
U₂ = 2(−3) = −6
U₃ = −6(−3) = 18
U₄ = 18(−3) = −54
U₅ = −54(−3) = 162

Barisan: 2, −6, 18, −54, 162, … Suku genap selalu negatif, suku ganjil selalu positif. Soal macam ini sering muncul di ujian dan biasanya menjebak siswa yang tidak siap.

### Barisan Geometri dengan Pecahan

Rasio bisa berupa pecahan. Contoh: a = 16, r = ½.
Barisan: 16, 8, 4, 2, 1, ½, ¼, … Suku-suku makin mengecil dan mendekati nol. Inilah cikal bakal deret geometri tak hingga yang akan kamu pelajari di bagian 6.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Tentukan suku ke-8 dari barisan geometri: 2, 6, 18, 54, …

*Pembahasan:*
a = 2. r = 6/2 = 3. n = 8.
U₈ = a · r^(8−1) = 2 · 3⁷ = 2 × 2.187 = **4.374**.

**Contoh 2 — Menengah.** Suku ke-3 suatu barisan geometri adalah 12, dan suku ke-6 adalah 96. Tentukan suku pertama dan rasio, lalu hitung U₉.

*Pembahasan:*
U₃ = a · r² = 12 … (1)
U₆ = a · r⁵ = 96 … (2)

Bagi (2) dengan (1): (a · r⁵) / (a · r²) = 96 / 12 → r³ = 8 → r = 2.

Substitusi r = 2 ke (1): a · 2² = 12 → 4a = 12 → a = 3.

U₉ = a · r⁸ = 3 · 2⁸ = 3 × 256 = **768**.

Soal ini mengajarkan teknik "membagi dua persamaan" untuk mengeliminasi a dan mencari r — trik wajib untuk soal barisan geometri dengan dua data.

**Contoh 3 — Menantang (HOTS).** Tiga bilangan membentuk barisan geometri. Jumlah ketiganya adalah 26, dan hasil kalinya adalah 216. Tentukan bilangan-bilangan tersebut.

*Pembahasan:*
Misal tiga suku barisan geometri: a/r, a, ar. (Pemformatan ini memudahkan karena simetris — hasil kali a/r · a · ar = a³.)

Hasil kali: a³ = 216 → a = 6.

Jumlah: a/r + a + ar = 26 → 6/r + 6 + 6r = 26 → 6/r + 6r = 20.

Kalikan kedua ruas dengan r: 6 + 6r² = 20r → 6r² − 20r + 6 = 0.
Bagi 2: 3r² − 10r + 3 = 0 → (3r − 1)(r − 3) = 0.

r = 3 atau r = ⅓.

Untuk r = 3: bilangan = 6/3 = 2, 6, 6·3 = 18 → 2, 6, 18. Jumlah = 26 ✓, hasil kali = 216 ✓.
Untuk r = ⅓: bilangan = 6/(⅓) = 18, 6, 6·⅓ = 2 → 18, 6, 2. Sama, hanya urutan terbalik.

Jadi ketiga bilangan itu adalah **2, 6, 18**. Trik pemformatan a/r, a, ar sangat berguna untuk barisan geometri 3 suku — ingat teknik ini!

## Miskonsepsi Umum

- ❌ "Barisan geometri selalu tumbuh cepat dan membesar." → ✅ Jika 0 < r < 1, barisan geometri mengecil. Contoh: 100, 50, 25, 12½, 6¼, … dengan r = ½.
- ❌ "Rumus Uₙ = a · r^(n−1) pakai pangkat n, bukan n−1." → ✅ Hitung: U₁ = a · r⁰ = a (benar). U₂ = a · r¹ = ar (benar). Pangkatnya selalu n − 1.
- ❌ "Kalau r = 2, U₁ = 3, maka U₂ = 3 + 2 = 5." → ✅ Bukan! Geometri pakai **kali**, bukan **tambah**. U₂ = 3 × 2 = 6. Campur aduk aritmetika dan geometri adalah kesalahan paling umum.
- ❌ "Barisan geometri tidak mungkin punya suku negatif." → ✅ Kalau a negatif, semua suku negatif (untuk r > 0). Kalau r negatif, suku-suku bergantian tanda.
## Koneksi & Aplikasi

- **Ke deret geometri:** Sama seperti aritmetika, barisan geometri bisa dijumlah menjadi deret geometri. Bedanya, jumlah barisan geometri tumbuh jauh lebih cepat — yang berguna untuk model tabungan/investasi.
- **Bunga majemuk:** Tabungan dengan bunga majemuk menghasilkan saldo yang mengikuti barisan geometri. Ini alasan kenapa investasi jangka panjang lebih menguntungkan daripada tabungan biasa.
- **Penyebaran informasi:** Setiap orang yang tahu berita menyebarkan ke 3 orang lain — dalam 5 tahap sudah 3⁵ = 243 orang tahu. Ini pertumbuhan geometri.
- **Peluruhan radioaktif:** Zat radioaktif meluruh dengan rasio tetap setiap periode waktu — ini barisan geometri dengan 0 < r < 1 (peluruhan).
- **Teknologi:** Pertumbuhan pengguna aplikasi viral, penyebaran meme, atau doubling rate kemampuan komputer (Hukum Moore) — semuanya model geometri.

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Tentukan U₇ dari barisan geometri: 3, 6, 12, 24, …
2. Suatu barisan geometri memiliki a = 64 dan r = ½. Tentukan suku ke berapa yang nilainya 1?
3. Diketahui U₂ = 6 dan U₅ = 162. Tentukan a, r, dan U₈.
4. Tiga bilangan membentuk barisan geometri dengan jumlah 28 dan hasil kali 512. Tentukan bilangan-bilangan tersebut.
5. (HOTS) Sebuah barisan geometri memiliki U₁ + U₃ = 30 dan U₂ − U₁ = 6. Tentukan a dan r. (Petunjuk: ubah semua ke a dan r, lalu selesaikan sistem.)

## Kunci Jawaban

1. a = 3, r = 2, U₇ = 3 · 2⁶ = 3 × 64 = **192**.
2. Uₙ = 64 · (½)^(n−1) = 1 → 64 · 2^(1−n) = 1 → 2⁶ · 2^(1−n) = 2⁰ → 6 + 1 − n = 0 → 7 − n = 0 → n = **7**.
3. U₂ = a · r = 6 … (1); U₅ = a · r⁴ = 162 … (2). (2) ÷ (1): r³ = 27 → r = 3. a · 3 = 6 → a = 2. U₈ = 2 · 3⁷ = 2 × 2.187 = **4.374**.
4. Misal: a/r, a, ar. Hasil kali: a³ = 512 → a = 8. Jumlah: 8/r + 8 + 8r = 28 → 8/r + 8r = 20. Kali r: 8 + 8r² = 20r → 8r² − 20r + 8 = 0 → bagi 4: 2r² − 5r + 2 = 0 → (2r − 1)(r − 2) = 0 → r = 2 atau r = ½. Untuk r = 2: 4, 8, 16. Untuk r = ½: 16, 8, 4. Jadi bilangannya **4, 8, 16**.
5. U₁ + U₃ = a + a · r² = a(1 + r²) = 30 … (1). U₂ − U₁ = a · r − a = a(r − 1) = 6 … (2). Dari (2): a = 6/(r − 1). Substitusi ke (1): 6(1 + r²)/(r − 1) = 30 → 6(1 + r²) = 30(r − 1) → 6 + 6r² = 30r − 30 → 6r² − 30r + 36 = 0 → bagi 6: r² − 5r + 6 = 0 → (r − 2)(r − 3) = 0. r = 2 → a = 6/(2 − 1) = 6. r = 3 → a = 6/(3 − 1) = 3. Kedua solusi valid: (a, r) = (6, 2) atau (3, 3).

## Rangkuman

- **Barisan geometri** memiliki rasio tetap (r) = Uₙ / Uₙ₋₁. Setiap suku = suku sebelumnya × r.
- **Rumus suku ke-n**: Uₙ = a · r^(n−1) — pangkat (n − 1) karena suku pertama belum dikali r.
- Barisan geometri naik jika r > 1, turun jika 0 < r < 1, konstan jika r = 1, dan bolak-balik jika r < 0.
- Barisan geometri = model pertumbuhan eksponensial: tabungan, penyebaran info, peluruhan — semuanya pakai pola ×r tetap.
