---
source_slug: matematika-distribusi-peluang-fase-f
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Distribusi Peluang (Binomial & Normal)

Halo! Pernahkah kamu bertanya-tanya mengapa pabrik bisa menjamin bahwa "tidak lebih dari 2% produk kami yang cacat"? Atau bagaimana seorang guru bisa tahu bahwa nilai kelas akan menyebar membentuk kurva lonceng yang cantik? Atau kenapa peramal cuaca berani berkata "kemungkinan hujan 70%" meski mereka tidak tahu pasti?

Jawabannya ada di bab ini: **Distribusi Peluang**. Distribusi peluang bukan sekadar daftar angka — ia adalah peta lengkap tentang bagaimana keacakan berperilaku. Dengan memahaminya, kamu bisa membuat prediksi kuantitatif tentang hal-hal yang tidak pasti. Itulah kekuatan yang dipakai oleh ilmuwan data, dokter, insinyur, dan aktuaris setiap harinya.

Bab ini memang termasuk menantang karena melibatkan rumus dan tabel, tetapi tenang saja — kita akan membangunnya satu langkah demi satu langkah, lengkap dengan analogi kehidupan nyata. Siapkan semangatmu!

## Apa yang Akan Kamu Pelajari

- Perbedaan variabel acak diskrit dan kontinu serta cara menyusun tabel distribusi peluangnya
- Cara menghitung nilai harapan E(X) dan variansi — dua ukuran paling penting dari sebuah distribusi
- Ciri-ciri percobaan binomial dan cara menghitung peluang menggunakan rumus binomial
- Cara menghitung mean dan variansi distribusi binomial tanpa menyusun seluruh tabel
- Sifat-sifat distribusi normal dan cara membaca kurva lonceng
- Cara membakukan nilai dengan z-score dan membaca tabel Z untuk menghitung peluang
- Kapan dan bagaimana mendekati distribusi binomial dengan distribusi normal

---

## 1. Variabel Acak: Besaran yang Nilainya Ditentukan oleh Keacakan

Bayangkan kamu melempar tiga koin sekaligus. Hasilnya tidak bisa diprediksi persis — mungkin muncul 0 angka, 1 angka, 2 angka, atau 3 angka. Banyaknya angka yang muncul inilah contoh **variabel acak**: sebuah besaran yang nilainya ditentukan oleh hasil percobaan acak.

Variabel acak biasanya dilambangkan dengan huruf kapital seperti **X** atau **Y**, sedangkan nilai yang mungkin dituliskan dengan huruf kecil **x**.

Ada dua jenis variabel acak yang perlu kamu kenal:

**Variabel acak diskrit** memiliki nilai yang bisa dicacah satu per satu — nilai-nilainya terpisah-pisah. Contohnya:
- Banyak angka pada 3 lemparan koin: nilainya 0, 1, 2, atau 3 (tidak ada nilai 1,5).
- Banyak produk cacat dalam satu batch produksi.
- Banyak pertanyaan yang dijawab benar dalam ujian pilihan ganda.

**Variabel acak kontinu** memiliki nilai yang bisa berupa bilangan apa saja dalam suatu interval — tidak ada "jarak" antara satu nilai dan nilai lain. Contohnya:
- Tinggi badan siswa (bisa 165 cm, 165,3 cm, 165,37 cm, dan seterusnya).
- Berat badan bayi baru lahir.
- Waktu yang dibutuhkan untuk menyelesaikan soal ujian.

> **Tahukah kamu?** Ada cara mudah untuk membedakan keduanya: variabel diskrit kamu **hitung** (berapa banyak?), sedangkan variabel kontinu kamu **ukur** (berapa panjang/beratnya?). Distribusi binomial yang akan kita pelajari cocok untuk variabel diskrit, sementara distribusi normal cocok untuk variabel kontinu.

---

## 2. Distribusi Peluang Diskrit, Nilai Harapan, dan Variansi

**Distribusi peluang** adalah tabel atau rumus yang memasangkan setiap nilai x dari variabel acak dengan peluang terjadinya, P(x). Ada dua syarat wajib yang harus dipenuhi:

1. Setiap peluang harus bernilai antara 0 dan 1: **0 ≤ P(x) ≤ 1**
2. Jumlah semua peluang harus sama dengan 1: **ΣP(x) = 1**

Syarat kedua masuk akal: salah satu nilai pasti terjadi, jadi total peluang semua kemungkinan adalah 1 (atau 100%).

### Nilai Harapan E(X)

**Nilai harapan** (atau ekspektasi) adalah rata-rata teoretis variabel acak — nilai yang kamu harapkan akan terjadi jika percobaan dilakukan berkali-kali dalam jangka panjang.

**E(X) = μ = Σ x · P(x)**

Kalikan setiap nilai x dengan peluangnya, lalu jumlahkan semuanya.

### Variansi dan Simpangan Baku

**Variansi** mengukur seberapa jauh nilai-nilai menyebar dari rata-rata:

**Var(X) = σ² = Σ (x − μ)² · P(x)**

Ada rumus alternatif yang sering lebih praktis:

**σ² = Σ x²·P(x) − μ²**

Dan **simpangan baku** adalah akar kuadrat dari variansi: **σ = √Var(X)**.

### Contoh Soal 1

Variabel acak X menyatakan banyak angka pada 2 lemparan koin. Susun tabel distribusi peluangnya dan hitung nilai harapan E(X) serta variansinya.

**Penyelesaian:**

Ruang sampel: {AA, AG, GA, GG} (A = angka, G = gambar). Banyak titik sampel = 4.

| x | 0 | 1 | 2 |
| --- | --- | --- | --- |
| P(x) | 1/4 | 2/4 | 1/4 |

Cek: ΣP(x) = 1/4 + 2/4 + 1/4 = 4/4 = 1. ✓

**Nilai harapan:**
E(X) = 0·(1/4) + 1·(2/4) + 2·(1/4) = 0 + 0,5 + 0,5 = **1**

Artinya: jika kamu melempar 2 koin ratusan kali, rata-rata akan muncul 1 angka per pelemparan.

**Variansi:**
Σ x²·P(x) = 0²·(1/4) + 1²·(2/4) + 2²·(1/4) = 0 + 0,5 + 1 = 1,5
σ² = 1,5 − 1² = 1,5 − 1 = **0,5**
σ = √0,5 ≈ **0,71**

---

## 3. Distribusi Binomial

Sekarang kita masuk ke distribusi yang paling banyak digunakan dalam kehidupan nyata: **distribusi binomial**. Distribusi ini cocok untuk situasi di mana kamu mengulang sebuah percobaan beberapa kali dan hanya peduli pada dua hasil: **sukses** atau **gagal**.

### Empat Ciri Percobaan Binomial

Sebuah situasi disebut percobaan binomial jika memenuhi keempat ciri berikut:

1. **Jumlah percobaan tetap** — misalnya, memeriksa tepat 10 produk (tidak lebih, tidak kurang).
2. **Setiap percobaan hanya memiliki dua hasil** — sukses atau gagal, cacat atau tidak cacat, lulus atau tidak lulus.
3. **Peluang sukses p tetap** — setiap kali percobaan dilakukan, peluang sukses selalu sama. Otomatis peluang gagal q = 1 − p juga tetap.
4. **Antar-percobaan saling bebas** — hasil percobaan ke-1 tidak mempengaruhi percobaan ke-2, dan seterusnya.

> **Penting!** Kalau salah satu dari keempat ciri ini tidak terpenuhi, kamu tidak bisa menggunakan rumus binomial. Misalnya, mengambil bola dari kotak tanpa pengembalian membuat peluangnya berubah setiap kali pengambilan — itu bukan binomial.

### Rumus Peluang Binomial

Jika X menyatakan banyak sukses dari n percobaan binomial dengan peluang sukses p, maka peluang memperoleh tepat k sukses adalah:

**P(X = k) = nCk · pᵏ · (1 − p)ⁿ⁻ᵏ**

di mana **nCk = n! / (k! · (n−k)!)** adalah banyak cara memilih k sukses dari n percobaan.

Cara membaca rumus ini:
- **nCk**: ada berapa cara susunan k sukses bisa terjadi di antara n percobaan.
- **pᵏ**: peluang mendapat k kali sukses berturut-turut.
- **(1−p)ⁿ⁻ᵏ**: peluang mendapat (n−k) kali gagal.

### Contoh Soal 2

Peluang sebuah benih tumbuh adalah 0,8. Jika 5 benih ditanam, hitung peluang tepat 4 benih yang tumbuh.

**Penyelesaian:**

Identifikasi: n = 5, k = 4, p = 0,8, q = 1 − 0,8 = 0,2.

Hitung kombinasi: ⁵C₄ = 5! / (4! · 1!) = (5 × 4!) / (4! × 1) = **5**

Hitung peluang:
P(X = 4) = ⁵C₄ · (0,8)⁴ · (0,2)¹
= 5 · 0,4096 · 0,2
= 5 · 0,08192
= **0,4096**

Jadi peluang tepat 4 dari 5 benih yang tumbuh adalah sekitar **40,96%**.

---

## 4. Mean dan Variansi Distribusi Binomial

Kabar baik: kamu tidak perlu membuat seluruh tabel distribusi peluang binomial hanya untuk mencari mean dan variansinya! Ada rumus langsung yang sangat praktis:

- **Mean (nilai harapan):** μ = n · p
- **Variansi:** σ² = n · p · (1 − p)
- **Simpangan baku:** σ = √(n · p · (1 − p))

Rumus ini sangat intuitif: mean = jumlah percobaan × peluang sukses. Jika kamu melempar koin adil 100 kali (n = 100, p = 0,5), kamu harapkan muncul 100 × 0,5 = 50 angka — masuk akal!

> **Tahukah kamu?** Variansi binomial mencapai nilai maksimumnya ketika p = 0,5 (percobaan sangat tidak pasti). Saat p mendekati 0 atau 1 (hasil sudah bisa diprediksi), variansinya kecil karena hasilnya hampir selalu sama.

### Contoh Soal 3

Sebuah mesin produksi menghasilkan produk dengan peluang cacat 5% (p = 0,05). Dari 200 produk yang dihasilkan, hitung rata-rata banyak produk cacat dan simpangan bakunya.

**Penyelesaian:**

n = 200, p = 0,05, q = 1 − 0,05 = 0,95.

**Mean:** μ = n · p = 200 × 0,05 = **10 produk**

Jadi rata-rata diharapkan ada 10 produk cacat dari setiap batch 200 produk.

**Variansi:** σ² = n · p · q = 200 × 0,05 × 0,95 = **9,5**

**Simpangan baku:** σ = √9,5 ≈ **3,08**

Artinya, banyak produk cacat yang "normal" berkisar antara 10 − 3,08 = 6,92 hingga 10 + 3,08 = 13,08 produk, atau kira-kira antara 7 hingga 13 produk. Jika suatu batch memiliki lebih dari 16 produk cacat, itu sudah di luar kisaran wajar dan perlu diselidiki!

---

## 5. Distribusi Normal: Sang Kurva Lonceng

Sekarang kita berpindah dari variabel diskrit ke variabel kontinu. **Distribusi normal** adalah distribusi peluang yang paling penting dan paling sering muncul di alam dan dalam kehidupan manusia.

Grafik distribusi normal berbentuk **kurva lonceng (bell curve)** — tinggi di tengah, meruncing simetris ke kiri dan kanan. Kamu bisa menemukannya di mana-mana:
- Distribusi tinggi badan orang dewasa dalam satu populasi
- Distribusi nilai ujian dalam kelas yang besar
- Berat bayi baru lahir di sebuah rumah sakit
- Kesalahan pengukuran dalam eksperimen ilmiah

### Sifat-Sifat Kurva Normal

1. **Simetris** terhadap rata-rata μ. Ini berarti mean = median = modus, semuanya ada di puncak kurva.
2. **Ditentukan oleh dua parameter:** μ (menentukan posisi pusat) dan σ (menentukan lebar/penyebaran). Nilai σ besar → kurva melebar dan rendah; σ kecil → kurva sempit dan tinggi.
3. **Total luas di bawah kurva = 1**, karena ini mewakili total peluang (100%).
4. **Aturan empiris 68–95–99,7:** Sekitar 68% data berada dalam μ ± σ, sekitar 95% dalam μ ± 2σ, dan sekitar 99,7% dalam μ ± 3σ.

> **Penting!** Karena distribusi normal adalah variabel kontinu, peluang pada satu titik tunggal selalu 0. Kita hanya menghitung peluang pada sebuah **interval** (misalnya, peluang nilai antara 60 dan 80), yang dinyatakan sebagai **luas di bawah kurva** pada interval tersebut.

---

## 6. Distribusi Normal Baku dan Tabel Z

Ada tak terhingga banyaknya distribusi normal — setiap pasang (μ, σ) yang berbeda menghasilkan kurva yang berbeda. Kalau setiap kurva punya tabelnya sendiri, kita butuh jutaan tabel! Solusinya: **standardisasi**.

Setiap nilai x dari distribusi normal mana pun bisa diubah menjadi **nilai Z (z-score)** dengan rumus:

**Z = (x − μ) / σ**

Nilai Z menyatakan: "nilai x berada berapa simpangan baku dari rata-rata?" Setelah diubah ke Z, semua distribusi normal menjadi **distribusi normal baku** dengan μ = 0 dan σ = 1 — dan cukup satu tabel Z untuk semuanya!

### Cara Membaca Tabel Z

Tabel Z umumnya memberikan nilai **P(Z < z)**, yaitu luas di bawah kurva di sebelah **kiri** nilai z. Beberapa nilai acuan penting:

| z | P(Z < z) |
| --- | --- |
| 0 | 0,5000 |
| 1,00 | 0,8413 |
| 1,28 | 0,8997 |
| 1,64 | 0,9495 |
| 1,96 | 0,9750 |
| 2,00 | 0,9772 |
| 2,33 | 0,9901 |

Dari tabel Z, kamu bisa menghitung berbagai jenis peluang:
- **P(Z < z)** → langsung dibaca dari tabel.
- **P(Z > z)** → sama dengan 1 − P(Z < z) karena total luas = 1.
- **P(z₁ < Z < z₂)** → sama dengan P(Z < z₂) − P(Z < z₁).

### Contoh Soal 4

Nilai ujian matematika di suatu kelas berdistribusi normal dengan rata-rata μ = 70 dan simpangan baku σ = 8. Hitung peluang seorang siswa yang dipilih secara acak memperoleh nilai lebih dari 78.

**Penyelesaian:**

Langkah 1 — Bakukan nilai x = 78:
Z = (x − μ) / σ = (78 − 70) / 8 = 8 / 8 = **1**

Langkah 2 — Hitung peluang:
P(X > 78) = P(Z > 1) = 1 − P(Z < 1) = 1 − 0,8413 = **0,1587**

Jadi sekitar **15,87%** siswa memperoleh nilai di atas 78. Dengan kata lain, siswa yang nilai ujiannya 78 berada di persentil ke-84 — hanya sekitar 16% teman sekelasnya yang melampaui nilai tersebut.

### Contoh Soal 5

Masih dengan data yang sama (μ = 70, σ = 8). Hitung peluang seorang siswa memperoleh nilai antara 62 dan 86.

**Penyelesaian:**

Langkah 1 — Bakukan kedua batas:
Z₁ = (62 − 70) / 8 = −8 / 8 = **−1**
Z₂ = (86 − 70) / 8 = 16 / 8 = **2**

Langkah 2 — Hitung peluang:
P(62 < X < 86) = P(−1 < Z < 2) = P(Z < 2) − P(Z < −1)

Dari tabel Z:
- P(Z < 2) = 0,9772
- P(Z < −1) = 1 − P(Z < 1) = 1 − 0,8413 = 0,1587 (karena simetri kurva normal)

P(62 < X < 86) = 0,9772 − 0,1587 = **0,8185**

Jadi sekitar **81,85%** siswa memperoleh nilai antara 62 dan 86.

---

## 7. Pendekatan Normal untuk Binomial

Sekarang kita hubungkan dua dunia: diskrit dan kontinu. Bayangkan kamu melempar koin adil 1.000 kali dan ingin menghitung peluang muncul angka antara 480 dan 520 kali. Menghitung ini dengan rumus binomial murni berarti menjumlahkan 41 suku — sangat melelahkan!

Solusinya: jika n cukup besar, distribusi binomial akan "terlihat seperti" distribusi normal. Ini adalah sebuah hasil matematika yang menakjubkan yang dikenal sebagai **Teorema Limit Pusat**.

### Syarat Pendekatan Normal

Pendekatan normal untuk binomial boleh digunakan jika:
- **np ≥ 5** (rata-rata sukses cukup besar)
- **n(1 − p) ≥ 5** (rata-rata gagal cukup besar)

Jika kedua syarat terpenuhi, distribusi binomial X dapat didekati dengan distribusi normal menggunakan:

**μ = n · p** dan **σ = √(n · p · (1 − p))**

Kemudian nilai binomial dibakukan dengan Z = (x − μ) / σ dan peluangnya dibaca dari tabel Z.

> **Tahukah kamu?** Pendekatan ini adalah salah satu alasan mengapa distribusi normal begitu penting. Banyak situasi di dunia nyata melibatkan jumlah besar percobaan independen — dan ternyata hasilnya hampir selalu mendekati distribusi normal. Inilah mengapa kurva lonceng muncul di mana-mana!

### Contoh Soal 6

Sebuah koin adil dilempar 100 kali. Gunakan pendekatan normal untuk menaksir peluang muncul angka **lebih dari 60 kali**.

**Penyelesaian:**

Identifikasi: n = 100, p = 0,5.

Cek syarat: np = 100 × 0,5 = 50 ≥ 5 ✓ dan n(1−p) = 100 × 0,5 = 50 ≥ 5 ✓. Pendekatan normal sah digunakan.

Hitung parameter distribusi normal:
- μ = n · p = 100 × 0,5 = **50**
- σ = √(n · p · (1−p)) = √(100 × 0,5 × 0,5) = √25 = **5**

Bakukan x = 60:
Z = (60 − 50) / 5 = 10 / 5 = **2**

Hitung peluang:
P(X > 60) ≈ P(Z > 2) = 1 − P(Z < 2) = 1 − 0,9772 = **0,0228**

Jadi peluang muncul angka lebih dari 60 kali dari 100 lemparan koin adil hanya sekitar **2,28%**. Memang sangat kecil — hasil yang "ekstrem" seperti ini sangat jarang terjadi pada koin yang adil!

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Syarat distribusi peluang | 0 ≤ P(x) ≤ 1 dan ΣP(x) = 1 |
| Nilai harapan (diskrit) | E(X) = μ = Σ x · P(x) |
| Variansi (diskrit) | σ² = Σ x²·P(x) − μ² |
| Kombinasi | nCk = n! / (k! · (n−k)!) |
| Peluang binomial | P(X = k) = nCk · pᵏ · (1−p)ⁿ⁻ᵏ |
| Mean binomial | μ = n · p |
| Variansi binomial | σ² = n · p · (1−p) |
| Simpangan baku binomial | σ = √(n · p · (1−p)) |
| Pembakuan (z-score) | Z = (x − μ) / σ |
| Aturan empiris | 68% (μ±σ), 95% (μ±2σ), 99,7% (μ±3σ) |
| P(Z > z) dari tabel | P(Z > z) = 1 − P(Z < z) |
| P(z₁ < Z < z₂) dari tabel | P(Z < z₂) − P(Z < z₁) |
| Syarat pendekatan normal | np ≥ 5 dan n(1−p) ≥ 5 |

---

## Rangkuman Singkat

- **Variabel acak** adalah besaran yang nilainya ditentukan oleh percobaan acak. Variabel **diskrit** nilainya terhitung (dihitung), variabel **kontinu** nilainya diukur (dalam interval).
- **Distribusi peluang diskrit** harus memenuhi ΣP(x) = 1. **Nilai harapan** E(X) = Σ x·P(x) adalah rata-rata teoretis; **variansi** mengukur penyebarannya.
- **Distribusi binomial** cocok untuk n percobaan independen dengan dua hasil (sukses/gagal) dan peluang sukses p yang tetap. Rumus: P(X = k) = nCk · pᵏ · (1−p)ⁿ⁻ᵏ.
- **Mean dan variansi binomial** bisa dihitung langsung: μ = np dan σ² = np(1−p) — tidak perlu menyusun seluruh tabel.
- **Distribusi normal** berbentuk kurva lonceng simetris, ditentukan oleh μ dan σ. Peluang dihitung sebagai luas di bawah kurva. Aturan 68–95–99,7 adalah pegangan praktisnya.
- **Z-score** mengubah nilai x menjadi "jarak dalam satuan simpangan baku": Z = (x − μ)/σ. Setelah terbakukan, peluangnya bisa dibaca dari satu tabel Z universal.
- **Pendekatan normal untuk binomial** bisa digunakan jika np ≥ 5 dan n(1−p) ≥ 5, sehingga perhitungan jauh lebih praktis.

Selamat belajar! Setiap kali kamu melihat laporan kualitas produk, kurva nilai ujian, atau prediksi probabilistik — ingatlah bahwa di balik itu semua bekerja distribusi peluang yang baru saja kamu kuasai.
