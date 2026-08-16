---
source_slug: matematika-distribusi-peluang-fase-f
part: 6
part_title: Dari Binomial ke Normal: Pendekatan dan Limit Pusat
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar · Bag. 6: Dari Binomial ke Normal: Pendekatan dan Limit Pusat"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Dari Binomial ke Normal: Pendekatan dan Limit Pusat

## Tujuan Bagian

Di awal, kita pelajari distribusi binomial — diskrit, rumus kombinasi, susah dihitung kalau n besar. Lalu kita pelajari distribusi normal — kontinu, smooth, mudah dengan tabel. Sekarang kita menghubungkan keduanya. Setelah selesai, kamu akan:
- Memahami *mengapa* binomial bisa didekati dengan normal ketika n besar — dari intuisi sampai bukti visual.
- Mengerti syarat kapan aproksimasi boleh digunakan (np ≥ 5 dan n(1−p) ≥ 5).
- Menghitung peluang binomial jauh lebih cepat menggunakan normal.
- Mengenali jebakan: continuous correction dan kapan aproksimasi mulai break down.

---

## Konsep Mendalam: Dari Diskrit ke Kontinu — Transisi Tidak Terputus

**Visualisasi Intuitif: Histogram Binomial Semakin Halus**

Bayangkan kamu plot histogram distribusi binomial untuk berbagai n, dengan p tetap (katakanlah p = 0,5).

- **n = 5:** histogram punya 6 bar (k = 0, 1, 2, 3, 4, 5) terpisah jelas, terlihat seperti batu-batu.
- **n = 20:** 21 bar, jaraknya lebih rapat, bentuk mulai terlihat "bergelombang lembut".
- **n = 100:** 101 bar, sangat rapat, histogram terlihat seperti kurva halus — seperti kurva normal!

Ini bukan kebetulan. Ini adalah **Teorema Limit Pusat (Central Limit Theorem)** dalam bentuk paling sederhana: ketika n → ∞, distribusi binomial yang di-standarisasi mendekati distribusi normal.

**Alasan Intuitif: Banyak Percobaan Independen Menjadi "Smooth"**

Distribusi binomial adalah penjumlahan n percobaan Bernoulli independen (sukses/gagal). Ketika n besar:
- Ada banyak cara untuk mendapat k sukses (kombinasi nCk banyak).
- Karena ada banyak "path" yang berbeda menuju hasil akhir, ketidakreguler individual hilang — hasil total terlihat smooth.
- Penjumlahan banyak variabel independen → normal (ini adalah Teorema Limit Pusat yang sudah kita bahas di bagian 4).

**Syarat Aproksimasi: np ≥ 5 dan n(1−p) ≥ 5**

Tidak semua binomial bisa didekati dengan normal. Ada syarat:

- **np ≥ 5:** rata-rata jumlah sukses harus cukup besar (tidak terlalu kecil).
- **n(1−p) ≥ 5:** rata-rata jumlah gagal juga harus cukup besar.

Mengapa? Jika salah satu sangat kecil, distribusi binomial jadi "lopsided" dan tidak cukup simetris untuk didekati normal yang simetris sempurna. Contoh: n = 1000, p = 0,001 → np = 1 < 5. Ini adalah binomial langka-terjadinya-sukses (Poisson-like), bukan normal.

**Mean dan Variansi Tetap Sama:**

Ketika mengaproksimasikan binomial dengan normal, gunakan:
- μ = np (mean binomial)
- σ² = np(1−p) (variansi binomial)

Parameter normal ini bukan pilihan acak — ini adalah mean dan variansi binomial yang sesungguhnya. Kami hanya "mempercantik" bentuknya dari batangan menjadi kurva halus.

---

## Contoh Bertingkat

**Contoh 1 (Mudah): Cek Syarat dan Aproksimasi Sederhana**

"Sebuah survei telepon melakukan 200 panggilan dengan tingkat success rate 50%. Gunakan aproksimasi normal untuk menghitung peluang setidaknya 90 panggilan berhasil."

*Pembahasan:*

Cek syarat:
np = 200 × 0,5 = 100 ≥ 5 ✓
n(1−p) = 200 × 0,5 = 100 ≥ 5 ✓
Aproksimasi normal sah.

Parameter normal:
μ = 100, σ = √(200 × 0,5 × 0,5) = √50 ≈ 7,07

Bakukan x = 90:
Z = (90 − 100) / 7,07 ≈ −1,414

Hitung peluang:
P(X ≥ 90) = P(Z ≥ −1,414) = 1 − P(Z < −1,414) ≈ 1 − 0,0787 ≈ **0,921** atau **92,1%**

Interpretasi: Survei ini hampir pasti akan mendapat minimal 90 panggilan sukses — peluangnya 92,1%.

---

**Contoh 2 (Menengah): Continuous Correction — Perbaikan Aproksimasi**

"Sebuah mesin produksi menghasilkan produk dengan 95% kualitas baik. Dari 100 produk, hitung peluang dapat tepat 93 produk berkualitas baik menggunakan aproksimasi normal."

*Pembahasan:*

Cek syarat: np = 100 × 0,95 = 95 ≥ 5 ✓; n(1−p) = 100 × 0,05 = 5 ≥ 5 ✓

Parameter: μ = 95, σ = √(100 × 0,95 × 0,05) = √4,75 ≈ 2,18

**Tanpa continuous correction:**
P(X = 93) ≈ P(Z = (93 − 95) / 2,18) = P(Z = −0,92) ← ini adalah salah satu titik, tidak interval! Peluangnya ≈ 0.

**Dengan continuous correction:**
"Tepat 93" dalam binomial diskrit sebenarnya adalah interval [92,5, 93,5] dalam konteks aproksimasi kontinu. Jadi:
Z₁ = (92,5 − 95) / 2,18 ≈ −1,147
Z₂ = (93,5 − 95) / 2,18 ≈ −0,688

P(X = 93) ≈ P(−1,147 < Z < −0,688) = P(Z < −0,688) − P(Z < −1,147)
≈ 0,2454 − 0,1056 = **0,1398** atau **13,98%**

*Catatan:* Continuous correction (menambah ±0,5 pada batas) membuat aproksimasi lebih akurat untuk n sedang. Kalau n sangat besar (>500), continuous correction punya dampak kecil.

---

**Contoh 3 (Menantang/HOTS): Kapan Aproksimasi Tidak Boleh Digunakan**

"Seorang ahli epidemiologi memprediksi penyakit langka dengan prevalensi 0,5% dalam populasi 1000 orang. Hitung peluang minimal 3 orang terinfeksi. Apakah aproksimasi normal cocok?"

*Pembahasan:*

Cek syarat:
np = 1000 × 0,005 = 5 (pas di batas)
n(1−p) = 1000 × 0,995 = 995 ≥ 5 ✓

Secara teknis np = 5, jadi mungkin boleh aproksimasi normal, tapi margin sangat tipis. Lebih aman gunakan distribusi Poisson (untuk kejadian jarang) atau hitung binomial langsung.

**Kalau tetap paksa aproksimasi normal:**
μ = 5, σ = √(1000 × 0,005 × 0,995) = √4,975 ≈ 2,23

Z = (3 − 5) / 2,23 ≈ −0,898
P(X ≥ 3) = 1 − P(Z < −0,898) ≈ 1 − 0,1849 ≈ 0,815

**Realitas:** Distribusi Poisson memberikan hasil lebih akurat untuk kasus langka: P(X ≥ 3) = 1 − P(X ≤ 2) = 1 − e⁻⁵(1 + 5 + 12,5) ≈ 0,875.

Perbedaan 81,5% vs 87,5% menunjukkan normal kurang tepat di sini — np terlalu kecil.

---

## Miskonsepsi Umum

❌ **"Jika np ≥ 5 dan n(1−p) ≥ 5, hasil aproksimasi normal selalu sangat akurat."**
✅ Tidak. Syarat itu hanya menjamin aproksimasi *boleh* digunakan. Untuk akurasi tinggi (error < 1%), butuh n yang jauh lebih besar atau p yang tidak terlalu ekstrem. Akurasi meningkat seiring n → ∞.

❌ **"Continuous correction (menambah ±0,5) selalu membuat hasil lebih baik."**
✅ Tidak selalu. Untuk n sangat besar (>500), continuous correction punya dampak minimal. Untuk n sedang (50-200), continuous correction penting. Untuk n kecil dekat syarat minimal, hasil bisa jadi lebih baik atau lebih buruk tergantung kasus spesifik.

❌ **"Teorema Limit Pusat hanya berlaku untuk distribusi binomial."**
✅ Tidak. Teorema ini jauh lebih umum: **rata-rata sampel dari distribusi apa pun** mendekati normal ketika ukuran sampel besar, bahkan kalau distribusi aslinya tidak normal. Binomial adalah contoh khusus.

❌ **"Setelah mengaproksimasikan binomial ke normal, data asli menjadi hilang — tidak bisa kembali ke binomial."**
✅ Tidak. Aproksimasi hanya mengubah cara menghitung — untuk "mempercepat" perhitungan peluang. Data dan distribusi aslinya tetap ada dan valid. Aproksimasi adalah tools, bukan transformasi permanen.

---

## Koneksi & Aplikasi

- **Ke Teorema Limit Pusat:** Ini adalah realisasi visual teorema itu — dengan n besar, penjumlahan variabel Bernoulli independen (yang menghasilkan binomial) mendekati normal.
- **Ke z-score dan tabel normal:** Begitu aproksimasi normal cocok, kita pakai z-score dan tabel Z untuk menghitung peluang — jauh lebih cepat daripada menjumlahkan rumus binomial n kali.
- **Ke Poisson:** Kalau p sangat kecil dan n besar (np tetap sedang), aproksimasi yang lebih baik adalah Poisson dengan parameter λ = np. Ini adalah alasan Poisson penting.
- **Dunia nyata:** Quality control pabrik, medical testing dengan banyak sampel, survey besar-besaran — semua menggunakan aproksimasi normal untuk binomial agar perhitungan cepat.

---

## Latihan Mandiri

1. Cek apakah aproksimasi normal sah untuk kasus-kasus berikut:
   (a) n = 50, p = 0,1
   (b) n = 1000, p = 0,01
   (c) n = 30, p = 0,9

2. Sebuah koin dilempar 500 kali. Gunakan aproksimasi normal untuk menghitung peluang muncul angka antara 240 dan 260 kali.

3. Dalam pemilihan umum, seorang kandidat diperkirakan mendapat 55% suara. Jika 1000 orang diminta pilih, berapa peluang kandidat mendapat lebih dari 560 suara? Gunakan aproksimasi normal.

4. Jelaskan mengapa aproksimasi normal untuk binomial menjadi lebih akurat seiring n meningkat. Hubungkan dengan Teorema Limit Pusat.

---

## Kunci Jawaban

1. (a) np = 50 × 0,1 = 5 ≥ 5 ✓; n(1−p) = 50 × 0,9 = 45 ≥ 5 ✓. **Sah aproksimasi normal.**
   (b) np = 1000 × 0,01 = 10 ≥ 5 ✓; n(1−p) = 1000 × 0,99 = 990 ≥ 5 ✓. **Sah aproksimasi normal** (tapi Poisson juga cocok).
   (c) np = 30 × 0,9 = 27 ≥ 5 ✓; n(1−p) = 30 × 0,1 = 3 < 5 ✗. **Tidak sah aproksimasi normal.** (p terlalu dekat 1, distribusi terlalu skewed ke kiri.)

2. n = 500, p = 0,5 ✓. μ = 250, σ = √(500 × 0,5 × 0,5) = √125 ≈ 11,18.
   Z₁ = (240 − 250) / 11,18 ≈ −0,894; Z₂ = (260 − 250) / 11,18 ≈ 0,894.
   P(240 < X < 260) ≈ P(−0,894 < Z < 0,894) = P(Z < 0,894) − P(Z < −0,894) ≈ 0,8144 − 0,1856 = **0,6288** atau **62,88%**

3. n = 1000, p = 0,55 ✓. μ = 550, σ = √(1000 × 0,55 × 0,45) = √247,5 ≈ 15,73.
   Z = (560 − 550) / 15,73 ≈ 0,636.
   P(X > 560) = 1 − P(Z < 0,636) ≈ 1 − 0,7375 = **0,2625** atau **26,25%**

4. Teorema Limit Pusat mengatakan rata-rata sampel dari distribusi apa pun mendekati normal seiring n → ∞. Binomial adalah penjumlahan n percobaan Bernoulli. Ketika n besar, distribusi penjumlahan ini semakin "smooth" karena ada banyak path kombinatorial — ketidakreguler terbatalkan oleh hukum bilangan besar. Secara visual, histogram binomial dengan n besar punya banyak bar yang rapat dan simetris, mirip kurva normal. Inilah alasan aproksimasi semakin baik.

---

## Rangkuman

- **Distribusi binomial didekati distribusi normal** ketika n besar dan p tidak ekstrem (np ≥ 5, n(1−p) ≥ 5).
- **Parameter aproksimasi:** gunakan μ = np dan σ = √(np(1−p)) — ini adalah mean dan variansi binomial sesungguhnya.
- **Teorema Limit Pusat:** penjumlahan (atau rata-rata) banyak variabel independen mendekati normal, bahkan kalau distribusi aslinya tidak normal. Ini fundamental kenapa normal begitu universal.
- **Continuous correction:** untuk binomial diskrit, interval "tepat k" direpresentasikan sebagai [k − 0,5, k + 0,5] dalam aproksimasi kontinu. Ini meningkatkan akurasi untuk n sedang.
- **Keterbatasan:** aproksimasi mulai break down kalau p sangat kecil/besar (gunakan Poisson atau hitung binomial langsung) atau n terlalu kecil (gunakan exact binomial).
- **Praktis:** dengan aproksimasi normal, perhitungan peluang binomial jadi cepat — cukup gunakan z-score dan tabel, tanpa menghitung kombinasi berulang-ulang.

---

**Penutup:**

Dengan enam bagian ini, kamu sudah menguasai "cerita lengkap" distribusi peluang — dari variabel acak dasar, nilai harapan dan variansi, distribusi binomial dengan logika kombinatoriknya, distribusi normal dengan kurva lonceng, z-score dan pembakuan universal, dan bagaimana keduanya terhubung. Setiap bagian bukan hanya rumus, tapi pemahaman mendalam tentang *mengapa* dan *kapan* menggunakannya. Selamat! Kamu sudah siap untuk statistik lanjutan.
