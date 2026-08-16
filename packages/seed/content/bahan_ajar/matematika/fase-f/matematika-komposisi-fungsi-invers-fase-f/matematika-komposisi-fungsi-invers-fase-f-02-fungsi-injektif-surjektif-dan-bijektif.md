---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 2
part_title: Fungsi Injektif, Surjektif, dan Bijektif
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 2: Fungsi Injektif, Surjektif, dan Bijektif"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Fungsi Injektif, Surjektif, dan Bijektif

## Tujuan Bagian

Bagian ini bertujuan agar kamu:
- Memahami **mengapa** injektif, surjektif, dan bijektif itu penting — bukan sekedar tahu definisi, tapi tahu konsekuensinya.
- Bisa membedakan ketiga jenis fungsi itu melalui grafik, rumus, dan himpunan pasangan nilai.
- Menyadari bahwa **hanya fungsi bijektif yang bisa dibalik menjadi invers**.
- Mampu membuktikan injektivitas dan surjektivitas dengan logika formal maupun grafik.

## Konsep Mendalam: Tiga Kriteria Kualitas Fungsi

Ketika kita mengatakan sebuah fungsi "baik", sebenarnya ada tiga kriteria yang bisa kita ukur. Bayangkan fungsi sebagai sistem pemesanan makanan:

1. **Injektif (satu-satu):** Setiap pesanan hanya punya satu pembeli. Tidak ada dua pembeli berbeda memesan hal yang sama. Formal: **jika f(a) = f(b), maka harus a = b**.

2. **Surjektif (onto):** Setiap item menu habis terjual (atau setidaknya memiliki pembeli). Tidak ada item yang terlewat. Formal: **untuk setiap y di kodomain, pasti ada x di domain sehingga f(x) = y**. Artinya: range = kodomain.

3. **Bijektif:** Gabungan keduanya — setiap pesanan unik, setiap item terjual habis. Inilah sistem yang "sempurna" karena tidak ada ambiguitas saat kita ingin membalik prosesnya.

Kenapa bijektif adalah syarat invers? Pikirkan: kalau kita punya f(2) = 4 dan f(−2) = 4 (tidak injektif), lalu kita tanya "apa pre-image dari 4?", jawaban bisa "2" atau "−2" — dua kemungkinan, **tidak unik**. Invers menjadi ambigu dan melanggar definisi fungsi (harus single-valued). Begitu pula kalau ada y di kodomain yang tidak punya pre-image (tidak surjektif) — invers tidak bisa didefinisikan di situ.

## Contoh Bertingkat

### Mudah: Fungsi Linear pada Himpunan Terbatas

**Soal:** Tentukan apakah f : {1, 2, 3} → {2, 4, 6} dengan f(x) = 2x adalah injektif, surjektif, atau bijektif.

*Pembahasan:*
- Hitung: f(1) = 2, f(2) = 4, f(3) = 6.
- **Injektif?** Setiap output unik dari input yang berbeda → ✅ ya.
- **Surjektif?** Range = {2, 4, 6}, kodomain = {2, 4, 6} → range = kodomain → ✅ ya.
- **Bijektif?** Injektif AND surjektif → ✅ ya.

Kesimpulan: f adalah bijektif. Fungsi ini punya invers: f⁻¹(2) = 1, f⁻¹(4) = 2, f⁻¹(6) = 3.

### Menengah: Fungsi Kuadrat pada Bilangan Real

**Soal:** Apakah f : ℝ → ℝ dengan f(x) = x² injektif? Surjektif? Bijektif?

*Pembahasan:*
- **Injektif?** Ambil dua input berbeda: f(2) = 4, f(−2) = 4. Meskipun 2 ≠ −2, hasilnya sama → ❌ tidak injektif.
- **Surjektif?** Range adalah {y | y ≥ 0} (semua hasil kuadrat non-negatif), tapi kodomain adalah ℝ (termasuk negatif). Range ≠ kodomain → ❌ tidak surjektif.
- **Bijektif?** ❌ tidak (bukan injektif dan bukan surjektif).

Kesimpulan: f tidak bijektif, **jadi tidak ada invers** dari f : ℝ → ℝ.

**Tapi tunggu!** Bagaimana kalau kita batasi domain dan kodomain?
- Misalkan f : [0, ∞) → [0, ∞) dengan f(x) = x². Sekarang injektif (setiap y ≥ 0 punya pre-image unik x ≥ 0), surjektif (range = [0, ∞) = kodomain), dan bijektif! Invers-nya adalah f⁻¹(x) = √x.

**Kunci:** bijektivitas bergantung pada domain dan kodomain yang kita pilih. Fungsi yang sama bisa bijektif pada domain/kodomain tertentu, tapi tidak pada yang lain.

### Menantang (HOTS): Fungsi Rasional dan Pembuktian Formal

**Soal:** Buktikan bahwa f : ℝ \ {1} → ℝ \ {2} dengan f(x) = (2x + 1)/(x − 1) adalah bijektif.

*Pembahasan:*

**Buktikan injektif:** Asumsikan f(a) = f(b).
```
(2a + 1)/(a − 1) = (2b + 1)/(b − 1)
```
Kalikan silang:
```
(2a + 1)(b − 1) = (2b + 1)(a − 1)
2ab − 2a + b − 1 = 2ab − 2b + a − 1
−2a + b = −2b + a
−2a − a = −2b − b
−3a = −3b
a = b
```
Terbukti: f(a) = f(b) ⟹ a = b, jadi **injektif**. ✅

**Buktikan surjektif:** Untuk setiap y ∈ ℝ \ {2}, tunjukkan ada x ∈ ℝ \ {1} sehingga f(x) = y.
```
y = (2x + 1)/(x − 1)
y(x − 1) = 2x + 1
yx − y = 2x + 1
yx − 2x = y + 1
x(y − 2) = y + 1
x = (y + 1)/(y − 2)
```
Selama y ≠ 2, kita bisa hitung x. Dan apakah x = 1? Kalau x = 1: 1 = (y + 1)/(y − 2) → y − 2 = y + 1 → −2 = 1 (kontradiksi). Jadi x ≠ 1. Berarti untuk setiap y ∈ ℝ \ {2}, ada x ∈ ℝ \ {1}, jadi **surjektif**. ✅

**Bijektif!** ✅ Invers-nya adalah f⁻¹(x) = (x + 1)/(x − 2).

## Miskonsepsi Umum

- ❌ "Kalau grafik fungsi adalah garis lurus, pasti injektif." → ✅ Hanya jika gradien ≠ 0. Fungsi konstan f(x) = 5 berbentuk garis horizontal, tapi tidak injektif (semua input menghasilkan output sama).

- ❌ "Injektif dan surjektif itu konsep yang tidak terkait." → ✅ Keduanya saling melengkapi. Bijektif butuh keduanya bersamaan. Banyak fungsi bisa injektif tapi tidak surjektif, atau sebaliknya.

- ❌ "Fungsi f(x) = x² tidak punya invers sama sekali." → ✅ Benar kalau domain ℝ. Tapi kalau domain dibatasi menjadi [0, ∞), maka bijektif dan punya invers √x. Bijektivitas bergantung pada pemilihan domain/kodomain.

- ❌ "Semua fungsi dari ℝ ke ℝ yang kontinu pasti bijektif." → ✅ Tidak. Fungsi kontinu f(x) = x² (ℝ → ℝ) tidak bijektif. Bijektivitas adalah sifat yang lebih spesifik.

## Koneksi & Aplikasi

- **Ke invers fungsi:** bagian berikutnya akan membahas invers. Ingat: **hanya bijektif yang punya invers**. Jika soal minta cari invers tapi fungsinya bukan bijektif, jawab "tidak punya invers" dengan penjelasan kenapa.
- **Ke komposisi:** saat menggabung dua fungsi bijektif, hasil komposisinya juga bijektif. Ini berguna saat merancang algoritma multi-tahap.
- **Aplikasi dunia nyata:** 
  - Sistem keamanan: enkripsi harus bijektif (jika tidak, ada pesan yang tidak bisa dienkripsi atau ada dua pesan berbeda yang terenkripsi sama → keamanan rusak).
  - Database: relasi satu-satu antara user dan email harus bijektif agar tidak ada email yang kosong atau email ganda.

## Latihan Mandiri

1. Tentukan apakah f(x) = 3x − 7 dengan f : ℝ → ℝ injektif, surjektif, atau bijektif. Jelaskan.

2. Tentukan apakah g(x) = sin(x) dengan g : ℝ → ℝ adalah bijektif. Jika tidak, dapatkah kita batasi domain/kodomain sehingga menjadi bijektif?

3. Tunjukkan bahwa h(x) = (x + 2)/(x − 3) dengan h : ℝ \ {3} → ℝ \ {1} adalah bijektif.

4. Fungsi f : {a, b, c} → {1, 2, 3} didefinisikan sebagai f(a) = 1, f(b) = 2, f(c) = 1. Apakah f injektif? Surjektif? Bijektif?

## Kunci Jawaban

1. **f(x) = 3x − 7, f : ℝ → ℝ**
   - **Injektif?** Asumsikan f(a) = f(b) → 3a − 7 = 3b − 7 → a = b. ✅ Injektif.
   - **Surjektif?** Untuk setiap y ∈ ℝ, ada x = (y + 7)/3 sehingga f(x) = y. ✅ Surjektif.
   - **Bijektif?** ✅ Ya.
   - Invers: f⁻¹(x) = (x + 7)/3.

2. **g(x) = sin(x), g : ℝ → ℝ**
   - **Injektif?** ❌ Tidak (sin(0) = sin(π) = 0).
   - **Surjektif?** ❌ Tidak (range = [−1, 1] ≠ ℝ).
   - Tapi kalau kita batasi: g : [−π/2, π/2] → [−1, 1] menjadi bijektif, invers = arcsin(x).

3. **h(x) = (x + 2)/(x − 3), h : ℝ \ {3} → ℝ \ {1}**
   - Injektif: h(a) = h(b) → (a + 2)/(a − 3) = (b + 2)/(b − 3) → (a + 2)(b − 3) = (b + 2)(a − 3) → ab − 3a + 2b − 6 = ab − 3b + 2a − 6 → −3a + 2b = −3b + 2a → 5b = 5a → a = b. ✅
   - Surjektif: y = (x + 2)/(x − 3) → x = (3y + 2)/(y − 1). Untuk y ≠ 1, x terdefinisi dan x ≠ 3 (verifikasi: 3 = (3y + 2)/(y − 1) → 3(y − 1) = 3y + 2 → −3 = 2, kontradiksi). ✅
   - **Bijektif.** ✅ Invers: h⁻¹(x) = (3x + 2)/(x − 1).

4. **f : {a, b, c} → {1, 2, 3}, f(a) = 1, f(b) = 2, f(c) = 1**
   - **Injektif?** ❌ Tidak (f(a) = f(c) = 1 tapi a ≠ c).
   - **Surjektif?** ❌ Tidak (3 tidak punya pre-image).
   - **Bijektif?** ❌ Tidak.

## Rangkuman

- **Injektif** (satu-satu): setiap output berasal dari input unik. Formal: f(a) = f(b) ⟹ a = b.
- **Surjektif** (onto): setiap anggota kodomain punya pre-image. Range = kodomain.
- **Bijektif**: sekaligus injektif dan surjektif — pasangan yang sempurna antara domain dan kodomain.
- **Hanya fungsi bijektif yang punya invers.** Jika fungsi tidak bijektif pada domain/kodomain yang diberikan, invers tidak terdefinisi (atau perlu batasi domain/kodomain lebih dulu).
- Injektivitas dan surjektivitas sangat bergantung pada pilihan domain dan kodomain — fungsi yang sama bisa bijektif pada satu pilihan, tapi tidak pada pilihan lain.
