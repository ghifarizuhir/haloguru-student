---
source_slug: matematika-peluang-fase-e
part: 5
part_title: Komplemen & Aplikasinya — "Bukan" dan "Minimal Satu"
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 5: Komplemen & Aplikasinya — \"Bukan\" dan \"Minimal Satu\""
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Komplemen & Aplikasinya — "Bukan" dan "Minimal Satu"

## Tujuan Bagian

Bagian ini mengajarkan teknik "balik soal" dengan komplemen — cara jenius untuk soal-soal yang terasa rumit. Setelah selesai, kamu bakal bisa:
- Menerapkan rumus P(A') = 1 − P(A) dengan benar dan percaya diri.
- Mengenali kapan komplemen membuat soal **jauh lebih mudah**.
- Menangani soal "minimal satu", "tidak semua", "paling sedikit" dengan strategi komplemen.
- Memahami **intuisi** di balik komplemen dari perspektif himpunan.

## Konsep Mendalam

**Definisi Komplemen**

Komplemen dari kejadian A (dilambangkan A' atau Aᶜ) adalah kejadian "**A tidak terjadi**". Artinya, A' mencakup semua hasil dalam S yang **bukan** anggota A.

Secara formal: **A' = S − A** (S dikurangi A).

Contoh: Jika S = {1, 2, 3, 4, 5, 6} (dadu) dan A = {2, 4, 6} (genap), maka **A' = {1, 3, 5}** (ganjil).

**Rumus Dasar Komplemen**

Karena A dan A' bersama-sama membentuk **seluruh ruang sampel S** (mereka saling lepas dan union-nya adalah S), berlaku:

**P(A) + P(A') = 1**

Jadi:

**P(A') = 1 − P(A)**

Ini adalah rumus paling sederhana dan paling powerful di bab peluang.

**Kapan Komplemen Membuat Hidup Lebih Mudah?**

Soal langsung sering rumit. Contoh: "Peluang minimal satu siswa dari 30 siswa **lulus ujian**?"

Menghitung langsung: kamu perlu hitung peluang (tepat 1 lulus + tepat 2 lulus + … + semua lulus). Itu 30 kasus!

Tapi dengan komplemen: "Peluang minimal satu lulus" = "bukan (semua gagal)" = **1 − P(semua gagal)**. Cuma 1 kasus!

Ini adalah **strategi kunci**: jika soal berbunyi "minimal", "paling sedikit", "setidaknya", atau "tidak semua" — coba balik ke komplemen.

**Interpretasi Grafis (Diagram Venn)**

Bayangkan diagram Venn dengan S sebagai persegi besar, A sebagai lingkaran di dalam.

```
    S (seluruh ruang sampel)
   ┌─────────────────────┐
   │  ┌─────────────┐    │
   │  │     A       │    │
   │  │             │    │
   │  └─────────────┘    │
   │    ↑ A'             │
   │   (bagian di luar A) │
   └─────────────────────┘
```

A + A' mengisi seluruh S tanpa tumpang tindih. Jadi P(A) + P(A') = 1.

**Soal Berlapis: Komplemen + Aturan Perkalian**

Sering soal menggabungkan komplemen dengan percobaan multi-tahap. Strategi:

1. Identifikasi kejadian yang ditanya (misalnya "minimal 1 dari 3 percobaan berhasil").
2. Balik ke komplemen ("tidak ada yang berhasil dari 3 percobaan").
3. Gunakan aturan perkalian untuk hitung P(A').
4. Hitung P(A) = 1 − P(A').

Contoh simple: "Peluang minimal 1 dari 2 lemparan koin adalah Angka?"

P(minimal 1 Angka) = 1 − P(kedua Gambar) = 1 − (1/2 × 1/2) = 1 − 1/4 = **3/4** ✓

Verifikasi: hasil yang mungkin adalah {(A,A), (A,G), (G,A), (G,G)} — 3 dari 4 punya minimal 1 Angka. P(A) = 3/4 ✓

## Contoh Bertingkat

**Contoh 1: Mudah — Komplemen Langsung**

Seorang pemanah punya peluang tepat sasaran 0,8. Berapa peluang dia **gagal** (tidak tepat sasaran)?

*Pembahasan:*

Kejadian "gagal" adalah komplemen dari "tepat sasaran".

P(gagal) = 1 − P(tepat sasaran) = 1 − 0,8 = **0,2 (20%)**.

**Contoh 2: Menengah — Komplemen pada Percobaan Multi-Tahap**

Kamu membeli 3 tiket lotere dengan peluang menang setiap tiket adalah 1/10. Berapa peluang **setidaknya 1 tiket** menang?

*Pembahasan:*

Strategi langsung: hitung P(tepat 1 menang) + P(tepat 2 menang) + P(ketiga menang). Ribet!

Strategi komplemen: P(setidaknya 1 menang) = 1 − P(tidak ada yang menang)

P(tidak ada yang menang) = P(tiket 1 kalah AND tiket 2 kalah AND tiket 3 kalah)

Karena independent: P(kalah setiap tiket) = 1 − 1/10 = 9/10

P(ketiga kalah) = (9/10) × (9/10) × (9/10) = (9/10)³ = 729/1.000 = 0,729

P(setidaknya 1 menang) = 1 − 0,729 = **0,271 ≈ 27,1%**

Jauh lebih cepat daripada menghitung 3 kasus terpisah!

**Contoh 3: Menantang (HOTS) — Kombinasi Komplemen + Kombinasi**

Dalam sebuah kelas ada 30 siswa. Guru ingin memilih 5 siswa secara acak untuk presentasi. Berapa peluang **setidaknya satu siswa perempuan** terpilih, jika ada 12 siswa perempuan?

*Pembahasan:*

Strategi langsung: P(1 perempuan) + P(2 perempuan) + P(3 perempuan) + P(4 perempuan) + P(5 perempuan). Lima kasus!

Strategi komplemen: P(setidaknya 1 perempuan) = 1 − P(tidak ada perempuan) = 1 − P(semua laki-laki)

Jumlah cara memilih 5 dari 30: C(30, 5)

Jumlah cara memilih 5 laki-laki (dari 18 laki-laki, karena 30 − 12 = 18): C(18, 5)

P(semua laki-laki) = C(18, 5) / C(30, 5)

Mari hitung:
- C(30, 5) = 30! / (5! × 25!) = (30 × 29 × 28 × 27 × 26) / (5 × 4 × 3 × 2 × 1) = 142.506
- C(18, 5) = 18! / (5! × 13!) = (18 × 17 × 16 × 15 × 14) / 120 = 8.568

P(semua laki-laki) = 8.568 / 142.506 ≈ 0,0601

P(setidaknya 1 perempuan) = 1 − 0,0601 ≈ **0,9399 ≈ 93,99%**

Interpretasi: sangat besar kemungkinan setidaknya satu perempuan terpilih — hampir pasti!

## Miskonsepsi Umum

- ❌ "P(A') selalu lebih kecil dari P(A)." → ✅ Tidak. Tergantung P(A). Kalau P(A) = 0,2, maka P(A') = 0,8 (lebih besar). Kalau P(A) = 0,7, maka P(A') = 0,3 (lebih kecil).

- ❌ "Komplemen hanya berguna untuk soal sederhana." → ✅ Sebenarnya, komplemen paling berguna untuk soal **kompleks** (minimal satu, tidak semua) yang langsung jauh lebih ribet.

- ❌ "Jika A dan B adalah kejadian berbeda, maka B adalah komplemen dari A." → ✅ Tidak. Komplemen dari A adalah **satu-satunya** kejadian yang mencakup semua hasil di S selain A. Jika B tidak mencakup semuanya, B bukan komplemen A (mungkin bagian dari A', atau overlap dengan A').

- ❌ "P(A) + P(A') = 1 hanya saat A dan A' adalah saling lepas." → ✅ A dan A' **selalu** saling lepas (by definisi) — itu sebabnya P(A) + P(A') = 1 selalu berlaku.

## Koneksi & Aplikasi

Komplemen adalah **alat strategis** untuk menyederhanakan soal peluang rumit. Kombinasikan dengan aturan perkalian (untuk percobaan multi-tahap) dan rumus kombinasi (untuk pemilihan), dan kamu bisa menangani soal yang terasa mustahil.

**Aplikasi Dunia Nyata:**

- **Quality Control:** Pabrik memproduksi 1.000 barang per hari. Rata-rata 99% lolos QC. Berapa peluang **setidaknya 1 barang cacat** dalam sampel 10? Gunakan komplemen: 1 − (0,99)¹⁰ ≈ 0,095 ≈ 9,5%. (Sangat mungkin ada cacat, meski tingkat cacat rendah!)

- **Keandalan Sistem:** Sistem komputer punya 3 server independen. Masing-masing punya uptime 99%. Berapa peluang **sistem tetap online** (setidaknya 1 server hidup)? 1 − (0,01)³ ≈ 99,9999%. (Redundansi meningkatkan keandalan!)

- **Asuransi:** Asuransi kesehatan menghitung "peluang paling sedikit 1 klaim per tahun dari 10.000 tertanggung" — angka itu membantu mereka menetapkan cadangan finansial.

## Latihan Mandiri

1. Seorang siswa yakin 60% bisa mengerjakan soal matematika dengan benar. Berapa peluang dia **salah**?

2. Kamu melempar koin 2 kali. Berapa peluang **minimal 1 Angka** muncul?

3. Sebuah dadu tidak seimbang: P(1) = P(2) = P(3) = P(5) = P(6) = 1/6, tetapi P(4) = 1/3 (dua kali lipat). Berapa peluang **bukan angka 4**?

4. (HOTS) Dalam ruang gelas, ada 5 gelas air murni dan 3 gelas air gula. Kamu mengambil 2 gelas secara acak. Berapa peluang **setidaknya 1 gelas** berisi air gula?

## Kunci Jawaban

1. P(salah) = 1 − 0,6 = **0,4 (40%)**.

2. P(minimal 1 Angka) = 1 − P(kedua Gambar) = 1 − (1/2 × 1/2) = 1 − 1/4 = **3/4 = 0,75 (75%)**.

3. P(bukan 4) = 1 − P(4) = 1 − 1/3 = **2/3 ≈ 0,667 (66,7%)**.

4. P(setidaknya 1 gula) = 1 − P(kedua murni). 
   Cara ambil 2 gelas dari 8: C(8,2) = 28.
   Cara ambil 2 murni dari 5: C(5,2) = 10.
   P(kedua murni) = 10/28 = 5/14.
   P(setidaknya 1 gula) = 1 − 5/14 = **9/14 ≈ 0,643 (64,3%)**.

## Rangkuman

- **Komplemen A'** adalah kejadian "A tidak terjadi" — mencakup semua hasil di S selain A.
- **P(A') = 1 − P(A)** — rumus paling sederhana untuk komplemen.
- Gunakan komplemen saat soal berbunyi "minimal", "setidaknya", "paling sedikit", "tidak semua" — soal-soal ini sering jauh lebih mudah dengan strategi balik.
- Komplemen + aturan perkalian sangat kuat untuk percobaan multi-tahap (n percobaan, berapa peluang setidaknya 1 berhasil?).
- A dan A' selalu saling lepas dan bersama-sama membentuk S — itu kenapa P(A) + P(A') = 1 selalu berlaku tanpa kondisi khusus.
