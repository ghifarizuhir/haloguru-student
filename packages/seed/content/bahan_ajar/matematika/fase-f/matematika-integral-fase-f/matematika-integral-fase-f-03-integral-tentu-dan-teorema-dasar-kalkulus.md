---
source_slug: matematika-integral-fase-f
part: 3
part_title: Integral Tentu dan Teorema Dasar Kalkulus
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 3: Integral Tentu dan Teorema Dasar Kalkulus"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Integral Tentu dan Teorema Dasar Kalkulus

## Tujuan Bagian

Bagian ini membedah secara mendalam perbedaan antara integral tak tentu dan integral tentu, serta mengungkap **mengapa Teorema Dasar Kalkulus bekerja**. Setelah selesai, kamu bakal:
- Menjelaskan secara intuitif: apa makna geometris integral tentu (luas daerah di bawah kurva).
- Memahami konsep limit dari penjumlahan Riemann yang mendasari integral tentu.
- Menerapkan **Teorema Dasar Kalkulus** dengan percaya diri: ∫(a..b) f(x) dx = F(b) − F(a).
- Menyelesaikan integral tentu dengan akurat — tahu kapan C hilang dan kenapa.
- Menggunakan sifat-sifat integral tentu (interval penjumlahan, pembalikan batas, integral nol) dalam strategi pemecahan soal.

## Konsep Mendalam: Dari Luas Sampai ke Teorema Dasar Kalkulus

Mari kita mulai dengan pertanyaan klasik: **Bagaimana cara menghitung luas daerah di bawah kurva y = x² dari x = 1 sampai x = 3?**

Jika fungsinya adalah garis lurus atau bentuk sederhana, kita bisa pakai rumus luas segitiga atau trapesium. Tapi kurva y = x² melengkung — formula biasa tidak berlaku.

**Ide dasar: Pendekatan dengan persegi panjang**

Bayangkan kita mengiris daerah itu menjadi n persegi panjang tipis (sempit) yang berderet dari x = 1 ke x = 3. Setiap persegi panjang punya:
- Lebar: Δx = (3 − 1) / n (lebar masing-masing selang)
- Tinggi: f(xᵢ) untuk beberapa titik xᵢ dalam setiap selang

Jumlah luas semua persegi panjang: Σ f(xᵢ) · Δx (i dari 1 sampai n).

Kalau n makin besar (persegi panjang makin banyak dan makin tipis), jumlah itu makin mendekati **luas sebenarnya di bawah kurva**.

Limit saat n → ∞ adalah definisi formal dari integral tentu:

∫(a..b) f(x) dx := lim(n→∞) Σ f(xᵢ) · Δx

Ini dinamakan **Penjumlahan Riemann**, dan integral tentu adalah limitnya.

**Mengapa hasilnya berupa bilangan, bukan fungsi?**

Integral tak tentu ∫ f(x) dx = F(x) + C adalah **keluarga fungsi**. Tapi integral tentu memiliki **batas tertentu** (a dan b), jadi kita hitung luas di antara dua titik spesifik — hasilnya adalah satu bilangan konkrit.

**Teorema Dasar Kalkulus — The Grand Connection**

Sekarang datang bagian yang "wow": Bagaimana menghitung integral tentu dengan cepat tanpa menjumlahkan tak terhingga persegi panjang?

**Teorema Dasar Kalkulus menjawab:** Jika F adalah antiturunan dari f (artinya F'(x) = f(x)), maka:

∫(a..b) f(x) dx = F(b) − F(a)

**Mengapa ini bekerja?**

Coba pikirkan: laju perubahan dari F adalah f(x). Perubahan total dalam F dari x = a ke x = b adalah F(b) − F(a). Itulah tepatnya apa yang dihitung integral tentu — **akumulasi perubahan laju**.

Analogi: Jika speedometer mobil menunjukkan kecepatan (laju perubahan posisi), maka total jarak yang ditempuh = kecepatan "terakumulasi" = perubahan posisi akhir − posisi awal.

Termasuk yang paling elegan: **Konstanta C tidak perlu ditulis** di integral tentu, karena:

∫(a..b) f(x) dx = [F(x) + C](a..b) = [F(b) + C] − [F(a) + C] = F(b) − F(a)

C saling menghilangkan! Itulah mengapa integral tentu menghasilkan bilangan pasti.

## Contoh Bertingkat

### Mudah: Integral Tentu Polinom Sederhana

**Soal:** Hitung ∫(1..4) 3x dx.

*Pembahasan:*
Langkah 1: Cari antiturunan F(x).
∫ 3x dx = (3/2)x² + C

Langkah 2: Terapkan Teorema Dasar Kalkulus. Hitung F(batas atas) − F(batas bawah):
∫(1..4) 3x dx = [(3/2)x²] dari 1 sampai 4 = (3/2)(4)² − (3/2)(1)²
= (3/2)(16) − (3/2)(1) = 24 − 3/2 = 48/2 − 3/2 = **45/2 = 22,5**

Geometri: Ini adalah luas trapesium di bawah garis y = 3x dari x = 1 ke x = 4 (karena y = 3x adalah garis lurus). Verifikasi: luas trapesium = (1/2)(y₁ + y₂)(x₂ − x₁) = (1/2)(3 + 12)(3) = (1/2)(15)(3) = 22,5 ✓

---

### Menengah: Integral Tentu Polinom Bertingkat, dengan Analisis Makna

**Soal:** Hitung ∫(0..3) (x² + 2x) dx. Jelaskan apa yang dihitung secara geometris.

*Pembahasan:*
Langkah 1: Cari antiturunan.
∫ (x² + 2x) dx = x³/3 + x² + C

Langkah 2: Terapkan Teorema Dasar Kalkulus.
∫(0..3) (x² + 2x) dx = [x³/3 + x²] dari 0 sampai 3
= (3³/3 + 3²) − (0³/3 + 0²)
= (27/3 + 9) − 0
= 9 + 9 = **18**

Makna geometris: Daerah di bawah kurva y = x² + 2x dari x = 0 sampai x = 3 memiliki luas 18 satuan luas. Kurva ini parabola yang terbuka ke atas, mulai dari titik (0, 0), dan berakhir di (3, 15) — areanya melengkung naik, dan integral mengukur "seberapa banyak area" yang dibentuk.

---

### Menantang (HOTS): Integral Tentu dengan Sifat-Sifat, Pembagian Interval, dan Analisis Tanda

**Soal:** Diketahui f(x) = 2x − 3. Hitung:
a) ∫(1..5) f(x) dx
b) ∫(3..1) f(x) dx (batas dibalik!)
c) ∫(1..3) f(x) dx + ∫(3..5) f(x) dx
Bandingkan hasil (b) dan (c) dengan (a), dan jelaskan sifat integral yang bekerja.

*Pembahasan:*

**a) ∫(1..5) f(x) dx:**
Antiturunan: F(x) = x² − 3x
F(5) − F(1) = (25 − 15) − (1 − 3) = 10 − (−2) = 10 + 2 = **12**

**b) ∫(3..1) f(x) dx (batas dibalik):**
Pakai sifat integral: ∫(b..a) f(x) dx = −∫(a..b) f(x) dx
Jadi ∫(3..1) f(x) dx = −∫(1..3) f(x) dx

Hitung ∫(1..3):
F(3) − F(1) = (9 − 9) − (1 − 3) = 0 − (−2) = 2

Maka ∫(3..1) f(x) dx = **−2**

Makna: Membalik batas integral membalik tanda hasilnya. Ini karena geometris, saat batas dibalik, kita "menghitung luas dari kanan ke kiri" — arah berlawanan.

**c) ∫(1..3) f(x) dx + ∫(3..5) f(x) dx:**
Pakai sifat additivity (penjumlahan interval): ∫(a..b) + ∫(b..c) = ∫(a..c)

Dari (b) tadi, ∫(1..3) = 2
Hitung ∫(3..5): F(5) − F(3) = 10 − 0 = 10
Jadi ∫(1..3) + ∫(3..5) = 2 + 10 = **12**

Bandingkan: 
- (a) ∫(1..5) = 12 ✓
- (b) ∫(3..1) = −2 (kebalikan dari ∫(1..3) = 2)
- (c) ∫(1..3) + ∫(3..5) = 12 (sama dengan (a), membuktikan sifat penjumlahan interval)

**Analisis sifat:**
- Sifat 1 (Batas terbalik): ∫(b..a) f(x) dx = −∫(a..b) f(x) dx
- Sifat 2 (Penjumlahan interval): ∫(a..c) f(x) dx = ∫(a..b) f(x) dx + ∫(b..c) f(x) dx (untuk a < b < c)
- Sifat 3 (Batas sama): ∫(a..a) f(x) dx = 0 (tidak ada luas kalau tidak ada selang)

## Miskonsepsi Umum

❌ **"Integral tentu selalu positif karena luas tidak pernah negatif."**
✅ **Benar:** Integral tentu **bisa negatif** jika kurva di bawah sumbu-x (f(x) < 0). Misalnya, ∫(0..2) (−x) dx = [−x²/2] dari 0 sampai 2 = −2. Nilai −2 berarti "luas signed" — tanda negatif menunjukkan daerah berada di bawah sumbu-x.

---

❌ **"Dalam integral tentu, kita tidak perlu menulis +C, jadi C seolah-olah hilang. Tapi sebenarnya C masih ada, cuma diabaikan."**
✅ **Benar konsepnya:** C memang ada di antiturunan F(x), tapi saat menghitung F(b) − F(a), dua C itu saling batal (C − C = 0). Jadi C benar-benar hilang, bukan "diabaikan." Ini adalah alasan mengapa integral tentu punya jawaban tunggal (bilangan), sedangkan integral tak tentu punya keluarga jawaban (fungsi + C).

---

❌ **"∫(a..b) f(x) dx = ∫ f(x) dx dievaluasi di x = b dikurangi dievaluasi di x = a."**
✅ **Benar:** Itulah cara kerjanya. Tapi pernyataan yang lebih presisi: ∫(a..b) f(x) dx = [F(x) + C] dari x = a sampai x = b, di mana [F(x)](a..b) artinya F(b) − F(a). Penulisan standar: [F(x)](a..b) atau F(x)|ₐᵇ.

---

❌ **"Sifat pembalikan batas tidak masuk akal — luas daerah sama saja dari mana kita mulai."**
✅ **Benar:** Luas *unsigned* memang sama, tapi integral tentu adalah luas *signed* (dengan tanda arah). Kalau kita berjalan dari x = a ke x = b, itu arah "maju" (+). Kalau dari b ke a, itu arah "mundur" (−). Integral tentu menghitung "perjalanan" dengan tanda arah.

## Koneksi & Aplikasi

**Ke Teknik Substitusi (Part 4) dan Aplikasi Nyata:** Integral tentu dengan Teorema Dasar Kalkulus adalah alat praktis untuk menghitung luas, volume, dan akumulasi di dunia nyata. Teknik substitusi akan membantu kita menangani integral tentu yang lebih kompleks.

**Ke dunia nyata:**
- **Fisika:** Jika v(t) = 3t² + 2 (kecepatan dalam m/s), jarak tempuh dari t = 1 sampai t = 3 adalah ∫(1..3) (3t² + 2) dt = [t³ + 2t] dari 1 sampai 3 = (27 + 6) − (1 + 2) = 33 − 3 = 30 meter.
- **Ekonomi:** Total profit dari menjual x unit adalah P(x) = 100x − x². Keuntungan total dari menjual 10 sampai 20 unit adalah ∫(10..20) (100x − x²) dx = [50x² − x³/3] dari 10 sampai 20 = (20,000 − 8,000/3) − (5,000 − 1,000/3) = 15,000 − 7,000/3 ≈ 12,667 rupiah.

## Latihan Mandiri

1. Hitung ∫(2..5) (3x² − 1) dx.

2. Jika f(x) = 2x + 1, hitunglah ∫(1..4) f(x) dx. Verifikasi dengan menghitung luas trapesium secara langsung.

3. Gunakan sifat additivity: ∫(0..5) g(x) dx = ∫(0..2) g(x) dx + ∫(2..5) g(x) dx. Jika ∫(0..2) g(x) dx = 8 dan ∫(0..5) g(x) dx = 20, cari ∫(2..5) g(x) dx.

4. Hitung ∫(−1..1) (x³ + 2x) dx. (Hint: periksalah apakah integran itu fungsi ganjil atau genap.)

5. Jika ∫(a..b) f(x) dx = 10, hitunglah ∫(b..a) f(x) dx.

## Kunci Jawaban

1. ∫(2..5) (3x² − 1) dx = [x³ − x] dari 2 sampai 5 = (125 − 5) − (8 − 2) = 120 − 6 = **114**.

2. ∫(1..4) (2x + 1) dx = [x² + x] dari 1 sampai 4 = (16 + 4) − (1 + 1) = 20 − 2 = **18**.
   Verifikasi trapesium: y₁ = 2(1) + 1 = 3, y₂ = 2(4) + 1 = 9, luas = (1/2)(3 + 9)(4 − 1) = (1/2)(12)(3) = 18 ✓

3. ∫(0..5) = ∫(0..2) + ∫(2..5) → 20 = 8 + ∫(2..5) → ∫(2..5) = **12**.

4. f(x) = x³ + 2x adalah fungsi ganjil (f(−x) = −f(x)). Integral fungsi ganjil pada selang simetris [−a, a] selalu nol. Jadi ∫(−1..1) (x³ + 2x) dx = **0**.
   Verifikasi: [x⁴/4 + x²] dari −1 sampai 1 = (1/4 + 1) − (1/4 + 1) = 0 ✓

5. ∫(b..a) f(x) dx = −∫(a..b) f(x) dx = **−10**.

## Rangkuman

- **Integral tentu** memiliki batas atas dan batas bawah, menghasilkan bilangan (luas daerah, akumulasi).
- **Makna geometris:** ∫(a..b) f(x) dx = luas signed di bawah kurva y = f(x) dari x = a ke x = b.
- **Teorema Dasar Kalkulus:** ∫(a..b) f(x) dx = F(b) − F(a), di mana F adalah antiturunan f. Ini menghubungkan integral tentu dengan integral tak tentu.
- **Konstanta C hilang:** Karena F(b) + C − (F(a) + C) = F(b) − F(a), maka C otomatis batal saat menghitung integral tentu.
- **Sifat integral tentu:**
  - ∫(a..a) f(x) dx = 0 (batas sama)
  - ∫(a..b) f(x) dx = −∫(b..a) f(x) dx (batas terbalik)
  - ∫(a..c) f(x) dx = ∫(a..b) f(x) dx + ∫(b..c) f(x) dx (penjumlahan interval)
- Integral tentu bisa negatif — menunjukkan daerah di bawah sumbu-x atau "akumulasi mundur."
