---
source_slug: matematika-barisan-deret-fase-e
part: 3
part_title: Deret Aritmetika — Penjumlahan Suku dan Rumus Efisien
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 3: Deret Aritmetika — Penjumlahan Suku dan Rumus Efisien"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Deret Aritmetika — Penjumlahan Suku dan Rumus Efisien

## Tujuan Bagian

Setelah mempelajari ini, kamu akan:
- Memahami bahwa **deret aritmetika** adalah penjumlahan suku-suku barisan aritmetika.
- Menemukan rumus Sₙ dari pola sederhana dan logika Gauss.
- Menggunakan dua bentuk rumus Sₙ = n/2 (2a + (n − 1)b) dan Sₙ = n/2 (a + Uₙ) secara tepat.
- Memilih rumus yang paling efisien tergantung informasi yang tersedia dalam soal.

## Konsep Mendalam: Menjumlah Tanpa Menghitung Satu per Satu

### Masalah Besar: Menjumlah 100 Suku

Bayangkan kamu diminta menjumlah 100 suku pertama barisan 1, 2, 3, 4, …, 100. Kalau dijumlah satu per satu, butuh waktu lama dan rawan salah. Tapi seorang anak SD bernama Carl Friedrich Gauss (tahun 1780-an) menemukan cara cerdas.

Gauss memperhatikan:
1 + 100 = 101
2 + 99 = 101
3 + 98 = 101
…
50 + 51 = 101

Ada **50 pasang**, masing-masing berjumlah 101. Jadi jumlah total = 50 × 101 = 5.050. Dalam satu menit, soal selesai.

Apa yang Gauss lakukan secara tidak sadar adalah **rumus deret aritmetika**:
Sₙ = n/2 (a + Uₙ)

Filosofinya: jumlahkan suku pertama dan suku terakhir → dapatkan rata-rata satu pasangan → kalikan dengan banyaknya suku (dibagi 2 karena setiap pasangan mencakup 2 suku).

### Dua Rumus, Satu Esensi

**Rumus I: Sₙ = n/2 (2a + (n − 1)b)**

Gunakan ketika kamu tahu a (suku pertama), b (beda), dan n (banyak suku), tapi **tidak tahu** Uₙ.

Penurunan:
Sₙ = a + (a + b) + (a + 2b) + … + (a + (n − 1)b)
Tulis mundur:
Sₙ = (a + (n − 1)b) + (a + (n − 2)b) + … + (a + b) + a

Jumlahkan kedua baris:
2Sₙ = (2a + (n − 1)b) + (2a + (n − 1)b) + … + (2a + (n − 1)b) — sebanyak n suku
2Sₙ = n · (2a + (n − 1)b)
Sₙ = n/2 (2a + (n − 1)b)

**Rumus II: Sₙ = n/2 (a + Uₙ)**

Gunakan ketika kamu tahu a, Uₙ, dan n. Ini bentuk yang lebih ringkas.

Penurunan: substitusi Uₙ = a + (n − 1)b ke rumus I:
Sₙ = n/2 (a + a + (n − 1)b) = n/2 (a + Uₙ).

Kapan pakai yang mana? Rumus I lebih aman karena semua variabel umum diketahui. Rumus II lebih cepat kalau Uₙ sudah diberikan atau gampang dihitung.

### Kapan Sₙ Bisa Negatif?

Sₙ bisa negatif kalau deret aritmetikanya turun (b negatif) dan kamu menjumlah sampai suku-suku yang sudah negatif. Misalnya deret: 20, 15, 10, 5, 0, −5, −10, … Jumlah 7 suku pertama: 20 + 15 + 10 + 5 + 0 + (−5) + (−10) = 35. Masih positif. Tapi S₉ akan lebih kecil karena suku-suku negatif mulai dominan. Pada titik tertentu, Sₙ bisa menjadi negatif — itu wajar.

### Mencari n dari Sₙ

Kadang kamu tahu Sₙ dan diminta mencari n. Substitusi ke rumus I, lalu selesaikan persamaan kuadrat. Karena n adalah bilangan asli, ambil akar yang bulat positif.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Hitung jumlah 12 suku pertama dari deret 5 + 8 + 11 + 14 + …

*Pembahasan:*
a = 5, b = 3, n = 12.
S₁₂ = 12/2 (2·5 + (12 − 1)·3) = 6 (10 + 33) = 6 × 43 = **258**.
Atau pakai rumus II: cari dulu U₁₂ = 5 + 11·3 = 38. S₁₂ = 12/2 (5 + 38) = 6 × 43 = 258. Sama hasilnya.

**Contoh 2 — Menengah.** Seorang siswa menabung Rp50.000 di bulan pertama, Rp55.000 di bulan kedua, Rp60.000 di bulan ketiga, dan seterusnya (naik Rp5.000 per bulan). Berapa total tabungan setelah 24 bulan?

*Pembahasan:*
a = 50.000, b = 5.000, n = 24.
U₂₄ = 50.000 + 23(5.000) = 50.000 + 115.000 = 165.000.
S₂₄ = 24/2 (50.000 + 165.000) = 12 × 215.000 = **Rp2.580.000**.

Jadi total tabungan setelah 2 tahun adalah Rp2.580.000.

**Contoh 3 — Menantang (HOTS).** Jumlah n suku pertama suatu deret aritmetika dinyatakan oleh Sₙ = 3n² + 2n.
(a) Tentukan rumus Uₙ.
(b) Tentukan suku pertama dan beda barisan ini.

*Pembahasan:*
(a) Ingat: Sₙ − Sₙ₋₁ = Uₙ (jumlah sampai n dikurangi jumlah sampai n−1 = suku ke-n).
Sₙ = 3n² + 2n.
Sₙ₋₁ = 3(n − 1)² + 2(n − 1) = 3(n² − 2n + 1) + 2n − 2 = 3n² − 6n + 3 + 2n − 2 = 3n² − 4n + 1.

Uₙ = Sₙ − Sₙ₋₁ = (3n² + 2n) − (3n² − 4n + 1) = 6n − 1.
Jadi rumus Uₙ = 6n − 1.

(b) a = U₁ = 6(1) − 1 = **5**. U₂ = 6(2) − 1 = 11. b = 11 − 5 = **6**.
Coba cek S₁ = a = 5, dan pakai rumus Sₙ: S₁ = 3(1)² + 2(1) = 5 ✓.

Soal ini mengajarkan teknik penting: jika Sₙ diketahui dalam bentuk n, Uₙ bisa ditemukan dengan Sₙ − Sₙ₋₁. Ini sering muncul di ujian.

## Miskonsepsi Umum

- ❌ "Sₙ artinya suku ke-n." → ✅ Sₙ adalah **jumlah** n suku pertama. S₃ = U₁ + U₂ + U₃, bukan U₃. Hafalkan bedanya: Uₙ = suku, Sₙ = jumlah.
- ❌ "Rumus Sₙ = n/2 (a + Uₙ) selalu menghasilkan bilangan bulat." → ✅ Kalau a + Uₙ ganjil dan n ganjil, hasilnya bisa pecahan. Contoh: 1, 3, 5 → S₃ = 3/2 (1 + 5) = 3/2 × 6 = 9 (bulat). Tapi ini kebetulan. Yang penting rumusnya tetap berlaku.
- ❌ "Deret aritmetika selalu menghasilkan jumlah yang makin besar seiring n." → ✅ Kalau bedanya negatif, Sₙ bisa turun atau bahkan negatif setelah n tertentu.
- ❌ "Sₙ − Sₙ₋₁ = Uₙ itu hanya rumus, tidak perlu dipahami." → ✅ Ini adalah **definisi** Sₙ — sangat penting. Uₙ adalah selisih jumlah sampai suku ke-n dan jumlah sampai suku ke-(n−1). Pahami ini, bukan hafal.

## Koneksi & Aplikasi

- **Ke deret geometri:** Pola pikir Sₙ pada deret aritmetika (menjumlahkan suku dengan pola tetap) akan dipakai lagi di deret geometri — bedanya di geometri rasionya tetap, bukan bedanya.
- **Tabungan rutin:** Jika kamu menabung dengan jumlah bertambah tetap setiap bulan, total tabunganmu membentuk deret aritmetika. Contoh 2 di atas adalah kasus nyata.
- **Produksi kumulatif:** Pabrik yang menambah kapasitas produksi dengan jumlah tetap setiap bulan — total produksi kumulatif mengikuti deret aritmetika.
- **Cicilan flat:** Pinjaman dengan cicilan tetap setiap bulan (sistem flat) membentuk deret aritmetika dengan b = 0 — total yang dibayar = n × cicilan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Hitung S₁₅ dari deret: 2 + 6 + 10 + 14 + …
2. Diketahui a = 100 dan b = −5. Hitung jumlah 20 suku pertama deret ini.
3. Jumlah deret aritmetika: 8 + 12 + 16 + … + 48 adalah? (Petunjuk: cari dulu n-nya.)
4. Diketahui Sₙ = 2n² + 5n. Tentukan Uₙ dan suku pertamanya.
5. (HOTS) Sebuah deret aritmetika memiliki S₁₀ = 300 dan U₁₀ = 50. Tentukan a, b, dan S₂₀.

## Kunci Jawaban

1. a = 2, b = 4, n = 15. S₁₅ = 15/2 (2·2 + 14·4) = 7,5(4 + 56) = 7,5 × 60 = **450**.
2. a = 100, b = −5, n = 20. S₂₀ = 20/2 (2·100 + 19·(−5)) = 10(200 − 95) = 10 × 105 = **1.050**.
3. a = 8, b = 4, Uₙ = 48. Cari n: 8 + (n − 1)4 = 48 → 4n + 4 = 48 → 4n = 44 → n = 11. S₁₁ = 11/2 (8 + 48) = 11/2 × 56 = 11 × 28 = **308**.
4. Sₙ = 2n² + 5n. Sₙ₋₁ = 2(n − 1)² + 5(n − 1) = 2(n² − 2n + 1) + 5n − 5 = 2n² − 4n + 2 + 5n − 5 = 2n² + n − 3. Uₙ = Sₙ − Sₙ₋₁ = (2n² + 5n) − (2n² + n − 3) = **4n + 3**. a = U₁ = 4(1) + 3 = **7**.
5. S₁₀ = 10/2 (a + U₁₀) = 5(a + 50) = 300 → a + 50 = 60 → a = **10**. U₁₀ = a + 9b = 10 + 9b = 50 → 9b = 40 → b = 40/9. S₂₀ = 20/2 (2·10 + 19·40/9) = 10(20 + 760/9) = 10(180/9 + 760/9) = 10(940/9) = 9.400/9 ≈ **1.044,44**.

## Rangkuman

- **Deret aritmetika** = penjumlahan suku-suku barisan aritmetika. Sₙ menyatakan jumlah n suku pertama.
- **Rumus I**: Sₙ = n/2 (2a + (n − 1)b) — pakai saat tahu a, b, n.
- **Rumus II**: Sₙ = n/2 (a + Uₙ) — lebih ringkas, pakai saat Uₙ sudah diketahui.
- **Sₙ − Sₙ₋₁ = Uₙ** — ini hubungan fundamental antara deret dan barisan. Kamu bisa mencari Uₙ jika Sₙ diketahui dalam bentuk n.
- Dua rumus Sₙ itu ekuivalen — pilih yang lebih praktis tergantung data yang ada. Keduanya berasal dari trik Gauss (pasangan jumlah tetap).
