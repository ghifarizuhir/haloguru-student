---
source_slug: matematika-distribusi-peluang-fase-f
part: 5
part_title: Z-Score: Kekuatan Pembakuan
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar · Bag. 5: Z-Score: Kekuatan Pembakuan"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Z-Score: Kekuatan Pembakuan

## Tujuan Bagian

Z-score adalah salah satu alat paling powerful dalam statistik, tapi sering diajarkan sebagai "rumus untuk dihafalkan" tanpa pemahaman. Bagian ini membongkar ide di balik standardisasi. Setelah selesai, kamu akan:
- Memahami *mengapa* kita butuh z-score — masalah yang diselesaikannya.
- Mengerti z-score sebagai "jarak dalam satuan simpangan baku", bukan sekadar angka.
- Membaca tabel Z dengan percaya diri dan menghitung berbagai jenis peluang.
- Membandingkan nilai dari dua distribusi normal yang berbeda menggunakan z-score.

---

## Konsep Mendalam: Masalah yang Diselesaikan Z-Score

**Masalah 1: Banyaknya Tabel**

Distribusi normal didefinisikan oleh μ dan σ. Ada *tak terhingga* kombinasi (μ, σ) — hampir setiap konteks dunia nyata punya pasangan yang berbeda. Jika setiap kombinasi butuh tabelnya sendiri, statistikawan butuh jutaan tabel! Tidak praktis.

**Solusi: Standardisasi Menjadi Satu "Normal Baku"**

Ide jenius adalah mengubah *setiap* distribusi normal menjadi satu distribusi standar yang sama: **distribusi normal baku** dengan μ = 0 dan σ = 1. Transformasi ini namanya:

**Z = (X − μ) / σ**

Rumus ini membaca: "Ambil nilai X, kurangi mean, bagi dengan simpangan baku." Hasilnya adalah **z-score** — sebuah angka yang menyatakan "berapa simpangan baku X berada dari rata-rata?"

**Contoh Konkret:**

Siswa A mendapat nilai 85 di ujian dengan μ = 75, σ = 5. Z-scorenya:
Z = (85 − 75) / 5 = 10 / 5 = 2

Artinya: nilai 85 berada **2 simpangan baku di atas rata-rata**. Persis di posisi yang sama di kurva normal baku.

Siswa B mendapat nilai 82 di ujian lain dengan μ = 80, σ = 1. Z-scorenya:
Z = (82 − 80) / 1 = 2 / 1 = 2

Sama! Kedua siswa berada di posisi yang identik dalam distribusi mereka masing-masing — keduanya "2σ di atas rata-rata". Sekarang kita bisa membandingkan performa relatif dengan objektif, meski ujiannya berbeda.

**Masalah 2: Kurva Lonceng Yang Tidak Simetris Dengan Sumbu**

Jika X ~ N(100, 15), kurva dimulai di sekitar x = 85 (kira-kira), tidak di 0. Membaca luas di bawah kurva dari x = 85 ke x = 115 secara langsung sulit tanpa tabel yang spesifik untuk N(100, 15).

Tapi kalau diubah ke z: z₁ = (85 − 100)/15 = −1, z₂ = (115 − 100)/15 = 1. Sekarang kita mau luas antara z = −1 dan z = 1 di kurva normal baku — itu sudah baku, ada tabelnya!

---

## Contoh Bertingkat

**Contoh 1 (Mudah): Menghitung Z-Score dan Interpretasi Langsung**

"Berat badan siswa kelas 12 berdistribusi normal dengan μ = 65 kg dan σ = 5 kg. Siswa Andi berat 70 kg. Hitung z-score Andi dan jelaskan."

*Pembahasan:*

Z = (70 − 65) / 5 = 5 / 5 = **1**

Interpretasi: Berat Andi adalah **1 simpangan baku di atas rata-rata**. Dari aturan 68–95–99,7, orang dengan z = 1 berada di persentil sekitar 84% (50% di bawah mean + 34% antara mean dan z=1). Jadi Andi lebih berat dari 84% teman-temannya.

---

**Contoh 2 (Menengah): Membaca Tabel Z untuk Peluang Interval**

"Nilai matematika berdistribusi N(70, 8). Hitung P(60 < X < 78)."

*Pembahasan:*

Langkah 1 — Bakukan batas:
Z₁ = (60 − 70) / 8 = −10 / 8 = −1,25
Z₂ = (78 − 70) / 8 = 8 / 8 = 1

Langkah 2 — Baca tabel Z (atau interpolasi):
P(Z < −1,25) ≈ 0,1056 (dari tabel Z, nilai untuk 1,25 adalah 0,8944, jadi P(Z < −1,25) = 1 − 0,8944 = 0,1056)
P(Z < 1) = 0,8413 (dari tabel standar)

Langkah 3 — Hitung peluang interval:
P(60 < X < 78) = P(−1,25 < Z < 1) = P(Z < 1) − P(Z < −1,25) = 0,8413 − 0,1056 = **0,7357** atau **73,57%**

---

**Contoh 3 (Menantang/HOTS): Membandingkan Performa di Dua Ujian Berbeda**

"Rina dapat nilai 88 di ujian A (μ = 75, σ = 10) dan nilai 92 di ujian B (μ = 85, σ = 5). Ujian mana yang Rina lakukan lebih baik secara relatif?"

*Pembahasan:*

Jangan bandingkan 88 vs 92 langsung — ujian berbeda, scale berbeda. Gunakan z-score:

Z_A = (88 − 75) / 10 = 13 / 10 = **1,3**
Z_B = (92 − 85) / 5 = 7 / 5 = **1,4**

Z_B > Z_A, jadi Rina lebih baik di ujian B secara relatif — nilainya lebih jauh di atas rata-rata teman sekelas (1,4σ vs 1,3σ). Meski angka 92 < 88, performa relatifnya lebih bagus di ujian B.

---

## Miskonsepsi Umum

❌ **"Z-score adalah nilai X yang sudah diubah ke skala lain — setelah terhitung Z, X hilang."**
✅ Tidak. Z dan X adalah dua cara melihat data yang sama. X = 88 dan Z = 1,3 adalah info yang sama dalam dua representasi — X dalam skala asli, Z dalam skala "berapa σ dari μ". Kamu bisa ubah balik: X = μ + Z·σ = 75 + 1,3·10 = 88.

❌ **"Z-score hanya bisa positif — nilai negatif tidak ada."**
✅ Salah. Z bisa negatif (ketika X < μ), nol (ketika X = μ), atau positif (ketika X > μ). Z negatif tidak "aneh" — hanya berarti nilai di bawah rata-rata.

❌ **"Tabel Z memberikan peluang untuk z spesifik saja — kalau z bukan nilai di tabel, tidak bisa dibaca."**
✅ Tabel Z memberikan nilai untuk z ≈ 0,00; 0,01; 0,02; ...; 3,99. Jika z tepat di tabel, langsung baca. Kalau z di antara dua nilai (contoh: 1,257), interpolasi linear atau gunakan kalkulator. Dalam praktik, interpolasi linear sudah cukup akurat.

❌ **"Distribusi normal baku adalah jenis distribusi tersendiri yang berbeda dari distribusi normal biasa."**
✅ Tidak. Normal baku adalah normal dengan μ = 0 dan σ = 1 — itu saja. Ini pilihan parameter, bukan jenis baru. Setiap distribusi normal bisa ditransformasi jadi normal baku melalui z-score.

---

## Koneksi & Aplikasi

- **Ke aturan 68–95–99,7:** Aturan ini dalam bahasa z-score menjadi: P(−1 < Z < 1) ≈ 0,68, P(−2 < Z < 2) ≈ 0,95, P(−3 < Z < 3) ≈ 0,997. Tabel Z memverifikasi angka-angka ini.
- **Ke inferensi statistik:** Ketika melakukan hypothesis testing, kita menghitung z-score dari data sampel dan membandingkan dengan tabel Z. "Apakah hasil sampel ini konsisten dengan hipotesis?" dijawab melalui z-score.
- **Dunia nyata:** Skor IQ (distandarkan mean 100, SD 15), skor SAT/ACT, skor TOEFL — semuanya adalah z-score yang di-rescale dengan rumus X = 15·Z + 100 (untuk IQ) atau formula serupa. Ini memudahkan membandingkan orang di tes berbeda.

---

## Latihan Mandiri

1. Tinggi badan siswa kelas 12 berdistribusi N(170, 8) cm. Sekar tinggi 182 cm, Bobi 158 cm. Hitung z-score keduanya dan bandingkan posisi mereka di distribusi.

2. Waktu menyelesaikan ujian berdistribusi N(60, 15) menit. Hitung:
   (a) Peluang siswa menyelesaikan dalam waktu kurang dari 45 menit.
   (b) Peluang menyelesaikan antara 50 dan 75 menit.

3. Seorang atlet berlari 100m dengan waktu 11,5 detik di turnamen A (μ = 12, σ = 0,8). Di turnamen B, dia berlari 11,2 detik (μ = 11, σ = 0,5). Mana performa yang lebih baik secara relatif?

4. Jelaskan mengapa P(Z = 1) = 0 (peluang pada satu titik) meski tabel Z memberikan P(Z < 1) = 0,8413 (bukan 0).

---

## Kunci Jawaban

1. Sekar: Z = (182 − 170) / 8 = 12 / 8 = **1,5** (1,5σ di atas mean, persentil ~93%)
   Bobi: Z = (158 − 170) / 8 = −12 / 8 = **−1,5** (1,5σ di bawah mean, persentil ~7%)
   Sekar dan Bobi simetris di sekitar mean, tapi di sisi berlawanan. Keduanya sama-sama ekstrem relatif, hanya berlawanan arah.

2. (a) Z = (45 − 60) / 15 = −1. P(X < 45) = P(Z < −1) = 1 − P(Z < 1) = 1 − 0,8413 = **0,1587** atau **15,87%**
   (b) Z₁ = (50 − 60) / 15 = −0,67; Z₂ = (75 − 60) / 15 = 1. P(50 < X < 75) = P(Z < 1) − P(Z < −0,67) ≈ 0,8413 − 0,2514 = **0,5899** atau **58,99%**

3. Turnamen A: Z = (11,5 − 12) / 0,8 = −0,5 / 0,8 = **−0,625** (sedikit di bawah rata-rata)
   Turnamen B: Z = (11,2 − 11) / 0,5 = 0,2 / 0,5 = **0,4** (sedikit di atas rata-rata)
   Di turnamen B lebih baik secara relatif (z positif vs negatif), meski waktu absolutnya 11,2 > 11,5.

4. Untuk variabel kontinu, peluang satu titik tunggal = 0 karena ada tak terhingga kemungkinan nilai. P(Z < 1) = 0,8413 adalah peluang interval dari −∞ hingga 1, bukan peluang pada z = 1 itu sendiri. Z = 1 adalah batas interval, dengan "lebar 0", jadi berkontribusi 0 pada total peluang.

---

## Rangkuman

- **Z-score Z = (X − μ) / σ** mengubah nilai X menjadi "berapa simpangan baku dari mean" — memecahkan masalah jutaan tabel.
- **Distribusi normal baku N(0, 1)** adalah standar universal — setiap distribusi normal bisa ditransformasi jadi ini.
- **Interpretasi z-score:** z = 0 (di rata-rata), z = 1 (1σ di atas), z = −1,5 (1,5σ di bawah), dst.
- **Tabel Z memberikan P(Z < z):** luas di bawah kurva normal baku dari −∞ hingga z. Dari sini, hitung P(Z > z) = 1 − P(Z < z) atau P(z₁ < Z < z₂) = P(Z < z₂) − P(Z < z₁).
- **Membandingkan performa:** gunakan z-score kalau skalanya berbeda. Z yang lebih besar = performa lebih baik relatif terhadap rata-rata kelompok.
- **Fundamental untuk statistik:** z-score adalah dasar hypothesis testing, confidence interval, dan statistical inference lainnya.
