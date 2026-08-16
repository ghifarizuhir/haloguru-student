---
source_slug: matematika-barisan-deret-fase-e
part: 2
part_title: Barisan Aritmetika — Definisi, Ciri, dan Rumus Suku ke-n
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 2: Barisan Aritmetika — Definisi, Ciri, dan Rumus Suku ke-n"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Barisan Aritmetika — Definisi, Ciri, dan Rumus Suku ke-n

## Tujuan Bagian

Di bagian ini kita akan kupas barisan aritmetika sampai ke akarnya:
- Memahami definisi dan ciri khas barisan aritmetika — terutama konsep **beda** (b).
- Menentukan apakah suatu barisan termasuk aritmetika hanya dengan melihat selisih sukunya.
- Menemukan dan menggunakan rumus Uₙ = a + (n − 1)b untuk mencari suku mana pun tanpa harus menghitung satu per satu.
- Menyelesaikan soal-soal yang melibatkan suku pertama, beda, suku ke-n, dan banyak suku.

## Konsep Mendalam: Barisan Aritmetika dan Bedanya

### Definisi dan Ciri Khas

**Barisan aritmetika** adalah barisan yang selisih antara dua suku yang berurutan selalu tetap. Selisih tetap ini disebut **beda** dan dilambangkan dengan **b**.

Rumus beda: b = Uₙ − Uₙ₋₁

Ciri paling khas dari barisan aritmetika: setiap suku diperoleh dari suku sebelumnya dengan **menambahkan bilangan yang sama** (b). Bilangan ini bisa positif (barisan naik), negatif (barisan turun), atau nol (barisan konstan, semua suku sama).

### Cara Cepat Mengecek Barisan Aritmetika

Cukup ambil 3 suku berurutan, lalu hitung:
- U₂ − U₁ = ?
- U₃ − U₂ = ?

Kalau hasilnya sama — itu barisan aritmetika.

Contoh: 8, 5, 2, −1, −4, …
- 5 − 8 = −3
- 2 − 5 = −3
- (−1) − 2 = −3
- (−4) − (−1) = −3

b = −3. Barisan ini tetap aritmetika meskipun suku-sukunya mengecil — yang penting selisihnya konsisten.

### Dari Mana Asal Rumus Uₙ = a + (n − 1)b?

Rumus ini tidak jatuh dari langit — dia lahir dari pola yang bisa kamu lihat sendiri.

Tulis barisan aritmetika dengan suku pertama a dan beda b:
- U₁ = a
- U₂ = a + b → a + 1b
- U₃ = a + b + b = a + 2b
- U₄ = a + 2b + b = a + 3b
- U₅ = a + 3b + b = a + 4b
- …
- Uₙ = a + (n − 1)b

Perhatikan polanya: angka di depan b selalu (n − 1). Untuk U₂, n = 2 → (2 − 1) = 1 → a + 1b. Untuk U₅, n = 5 → (5 − 1) = 4 → a + 4b. Jadi memang Uₙ = a + (n − 1)b.

### Kasus Khusus yang Sering Muncul

**Barisan aritmetika dengan b = 0.** Semua suku sama. Contoh: 7, 7, 7, 7, … Ini tetap barisan aritmetika (selisihnya 0) — meskipun terlihat "tidak menarik". Soal dengan b = 0 biasanya muncul di konteks pembayaran tetap atau tabungan tanpa bunga.

**Barisan aritmetika dengan suku negatif.** Contoh: 10, 7, 4, 1, −2, −5, … Barisan ini turun terus dan bisa melewati nol. Kamu wajib paham bahwa suku bisa negatif — jangan kaget kalau menemukan Uₙ negatif.

**Mencari n jika Uₙ diketahui.** Kadang kamu tahu Uₙ dan diminta mencari n. Cukup substitusi ke rumus dan selesaikan persamaan linear.

### Hubungan Barisan Aritmetika dengan Fungsi Linear

Kalau kamu perhatikan, Uₙ = a + (n − 1)b bisa ditulis ulang sebagai Uₙ = bn + (a − b). Ini persis bentuk fungsi linear f(x) = mx + c, dengan:
- m (gradien) = b
- c (konstanta) = a − b
- x = n (bilangan asli)

Ini artinya: jika kamu plot titik-titik (n, Uₙ) pada bidang koordinat, semua titik akan terletak pada **satu garis lurus**. Keren, kan? Barisan aritmetika sebenarnya adalah fungsi linear yang domainnya hanya bilangan asli.

Hubungan ini berguna banget: jika kamu tahu dua titik (misal U₃ dan U₇), kamu bisa mencari beda b dengan rumus gradien, lalu mencari a dengan substitusi.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Tentukan suku ke-15 dari barisan aritmetika 3, 7, 11, 15, …

*Pembahasan:*
a = 3. b = 7 − 3 = 4. n = 15.
U₁₅ = a + (n − 1)b = 3 + (15 − 1) × 4 = 3 + 14 × 4 = 3 + 56 = **59**.

**Contoh 2 — Menengah.** Suku ke-5 suatu barisan aritmetika adalah 20, dan suku ke-10 adalah 40. Tentukan suku pertama dan bedanya, lalu hitung U₂₀.

*Pembahasan:*
Diketahui:
U₅ = 20 → a + 4b = 20 … (1)
U₁₀ = 40 → a + 9b = 40 … (2)

Kurangkan (1) dari (2):
(a + 9b) − (a + 4b) = 40 − 20
5b = 20 → b = 4.

Substitusi b = 4 ke (1):
a + 4(4) = 20 → a + 16 = 20 → a = 4.

U₂₀ = a + 19b = 4 + 19(4) = 4 + 76 = **80**.

**Contoh 3 — Menantang (HOTS).** Dalam suatu barisan aritmetika, U₃ + U₇ = 40 dan U₄ × U₆ = 171. Tentukan suku pertama dan beda barisan tersebut.

*Pembahasan:*
Misal Uₙ = a + (n − 1)b.
U₃ = a + 2b, U₇ = a + 6b.
U₃ + U₇ = 40 → (a + 2b) + (a + 6b) = 40 → 2a + 8b = 40 → a + 4b = 20 … (1)

U₄ = a + 3b, U₆ = a + 5b.
U₄ × U₆ = 171 → (a + 3b)(a + 5b) = 171 … (2)

Dari (1): a = 20 − 4b. Substitusi ke (2):
(20 − 4b + 3b)(20 − 4b + 5b) = 171
(20 − b)(20 + b) = 171
400 − b² = 171
b² = 229

Hmm, b² = 229 → b = ±√229. Ini bukan bilangan bulat — tetapi tetap sah sebagai barisan aritmetika. Ambil b = √229 (positif, barisan naik).

a = 20 − 4√229. Jadi barisannya memiliki a = 20 − 4√229 dan b = √229.
Soal ini mengajarkan: tidak semua barisan aritmetika punya suku-suku bulat. Jangan terpaku pada bilangan cantik.

## Miskonsepsi Umum

- ❌ "Barisan aritmetika selalu naik (semakin besar)." → ✅ Bisa juga turun kalau bedanya negatif. 20, 15, 10, 5, 0, … adalah aritmetika dengan b = −5.
- ❌ "Kalau selisih dua suku pertama ketemu angka yang sama, pasti aritmetika." → ✅ Harus cek minimal 3 suku (dua selisih). Kadang dua suku pertama cocok tapi suku ketiga tidak. Contoh: 1, 3, 6 → 3 − 1 = 2, tapi 6 − 3 = 3 — bukan aritmetika.
- ❌ "Rumus Uₙ = a + (n − 1)b itu cuma untuk barisan naik." → ✅ Berlaku untuk barisan apa pun yang selisihnya tetap, baik positif, negatif, maupun nol.
- ❌ "Suku ke-n pasti bilangan bulat." → ✅ Suku bisa berupa pecahan atau bentuk akar, tergantung a dan b-nya.

## Koneksi & Aplikasi

- **Ke barisan geometri:** Konsep "beda tetap" pada aritmetika adalah analog dari "rasio tetap" pada geometri. Pola pikir yang sama — cari yang tetap — tapi operasinya berbeda (tambah vs kali).
- **Biaya produksi:** Jika biaya produksi suatu barang naik Rp1.000 per unit setiap tahunnya, biaya tahun ke-n membentuk barisan aritmetika. Produsen bisa memprediksi biaya di tahun ke-10.
- **Sewa gedung:** Kenaikan sewa yang tetap setiap tahun (misal naik Rp500.000/tahun) mengikuti barisan aritmetika. Ini membantu penyewa merencanakan anggaran jangka panjang.
- **Kursi bioskop:** Jumlah kursi di setiap baris bioskop yang bertambah tetap dari depan ke belakang membentuk barisan aritmetika — arsitek memakainya saat mendesain kapasitas gedung.

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Tentukan U₁₀ dari barisan aritmetika: 7, 10, 13, 16, …
2. Suatu barisan aritmetika memiliki a = 50 dan b = −4. Tentukan suku ke berapa yang nilainya 26?
3. Diketahui U₄ = 14 dan U₉ = 29. Tentukan a, b, dan U₁₂.
4. Sebuah barisan aritmetika: 5, 8, 11, 14, … Tentukan rumus Uₙ dan hitung U₂₅.
5. (HOTS) Dalam suatu barisan aritmetika, U₂ + U₆ = 28 dan U₃ × U₅ = 115. Hitung a dan b. Apakah mungkin barisan ini memiliki suku yang bernilai 0? Jika ya, pada suku ke berapa?

## Kunci Jawaban

1. a = 7, b = 3, U₁₀ = 7 + 9(3) = 7 + 27 = **34**.
2. Uₙ = 50 + (n − 1)(−4) = 54 − 4n. 54 − 4n = 26 → 4n = 28 → n = **7**.
3. U₄ = a + 3b = 14 … (1); U₉ = a + 8b = 29 … (2). (2) − (1): 5b = 15 → b = 3. a + 9 = 14 → a = 5. U₁₂ = 5 + 11(3) = **38**.
4. a = 5, b = 3. Uₙ = 5 + (n − 1) · 3 = 5 + 3n − 3 = **3n + 2**. U₂₅ = 3(25) + 2 = 75 + 2 = **77**.
5. U₂ + U₆ = (a + b) + (a + 5b) = 2a + 6b = 28 → a + 3b = 14 … (1). U₃ × U₅ = (a + 2b)(a + 4b) = 115 … (2). Dari (1): a = 14 − 3b. Substitusi: (14 − 3b + 2b)(14 − 3b + 4b) = (14 − b)(14 + b) = 196 − b² = 115 → b² = 81 → b = ±9. Untuk b = 9: a = 14 − 27 = −13. Untuk b = −9: a = 14 + 27 = 41. Suku 0: Uₙ = −13 + (n − 1)9 = 0 → 9n − 22 = 0 → n = 22/9 ≈ 2,44 (bukan bilangan asli). Jadi tidak ada suku yang tepat 0. (Atau untuk b = −9: Uₙ = 41 − 9(n − 1) = 0 → 50 − 9n = 0 → n = 50/9 ≈ 5,56 — juga bukan bilangan asli.) Jadi tidak ada.

## Rangkuman

- **Barisan aritmetika** memiliki selisih tetap (beda b) antara suku berurutan. Rumus beda: b = Uₙ − Uₙ₋₁.
- **Rumus suku ke-n**: Uₙ = a + (n − 1)b — berasal dari pola penambahan berulang. Berlaku untuk semua barisan aritmetika, baik naik, turun, maupun konstan.
- Barisan aritmetika identik dengan **fungsi linear** — titik-titik (n, Uₙ) terletak pada satu garis lurus.
- Untuk menyelesaikan soal dua suku (misal Uₚ dan U_q), buat sistem persamaan linear lalu selesaikan untuk a dan b.
- Cek aritmetika minimal dari 3 suku berurutan — dua suku saja belum cukup untuk memastikan pola.
