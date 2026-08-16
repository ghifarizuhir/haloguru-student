---
source_slug: matematika-barisan-deret-fase-e
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Barisan dan Deret

Pernah tidak, kamu menghitung berapa uang di tabunganmu jika setiap bulan kamu menabung jumlah yang sama? Atau penasaran berapa banyak orang yang tahu sebuah berita viral setelah menyebar selama 10 tahap, di mana setiap orang meneruskan ke dua orang lain? Keduanya ternyata bisa dijawab dengan satu alat matematika yang sama: **barisan dan deret**.

Bab ini akan membuka cara berpikir baru — bagaimana pola bilangan sederhana yang kamu kenal sejak SMP ternyata bisa menjadi model dari tabungan, pertumbuhan populasi, bahkan panjang lintasan bola yang memantul. Siapkan semangatmu, karena setelah bab ini kamu akan melihat angka-angka di sekitarmu dengan cara yang berbeda!

## Apa yang Akan Kamu Pelajari

- Apa itu barisan dan deret, serta bagaimana membedakan keduanya
- Ciri-ciri barisan aritmetika dan cara menemukan rumus suku ke-n-nya
- Cara menghitung jumlah n suku pertama deret aritmetika
- Ciri-ciri barisan geometri dan rumus suku ke-n-nya
- Cara menghitung jumlah n suku pertama deret geometri
- Mengapa deret geometri tak hingga bisa punya jumlah yang terbatas — dan kapan tidak bisa
- Aplikasi nyata: bunga tabungan, pertumbuhan populasi, dan anuitas

---

## 1. Pola Bilangan, Barisan, dan Deret

Coba perhatikan deretan bilangan ini: **3, 5, 7, 9, 11, …**

Ada yang menarik, bukan? Setiap bilangan bertambah 2 dari bilangan sebelumnya. Ini adalah contoh **barisan bilangan** — susunan bilangan yang mengikuti aturan atau pola tertentu. Setiap bilangan di dalamnya disebut **suku**, dan suku ke-n dilambangkan dengan **Uₙ**. Suku pertama biasa ditulis **a** atau **U₁**.

Dari barisan di atas: U₁ = 3, U₂ = 5, U₃ = 7, U₄ = 9, U₅ = 11, dan seterusnya.

Sekarang, bagaimana jika semua suku itu kita jumlahkan? Hasilnya disebut **deret**:

3 + 5 + 7 + 9 + 11 + …

Jumlah n suku pertama suatu deret dilambangkan **Sₙ**. Jadi S₃ = 3 + 5 + 7 = 15, dan S₅ = 3 + 5 + 7 + 9 + 11 = 35.

> **Penting!** Jangan sampai tertukar: **barisan** adalah susunan suku yang dipisahkan koma (3, 5, 7, …), sedangkan **deret** adalah penjumlahan suku-suku tersebut (3 + 5 + 7 + …). Ini miskonsepsi yang paling sering terjadi di bab ini — pastikan kamu sudah jelas membedakannya sebelum lanjut.

Ada dua jenis barisan utama yang akan kita pelajari di bab ini: **barisan aritmetika** (yang bertambah dengan nilai tetap) dan **barisan geometri** (yang dikalikan dengan nilai tetap). Keduanya punya cara kerja, rumus, dan aplikasi yang berbeda — ayo kita kupas satu per satu!

---

## 2. Barisan Aritmetika

Ingat barisan 3, 5, 7, 9, 11 tadi? Karena setiap suku bertambah 2, barisan ini disebut **barisan aritmetika**. Secara formal:

**Barisan aritmetika** adalah barisan yang selisih antara dua suku yang berurutan selalu **tetap**. Selisih tetap ini disebut **beda** dan dilambangkan **b**.

$$b = U_n - U_{n-1}$$

Cara mengeceknya mudah: hitung saja selisih suku kedua dengan suku pertama, lalu suku ketiga dengan suku kedua. Kalau hasilnya sama, barisan itu aritmetika!

**Contoh:** Barisan 4, 7, 10, 13, …
- 7 − 4 = 3
- 10 − 7 = 3
- 13 − 10 = 3

Selisih selalu 3, berarti ini barisan aritmetika dengan b = 3.

> **Tahukah kamu?** Barisan aritmetika bisa juga "menurun". Contoh: 20, 17, 14, 11, … memiliki beda b = −3 (negatif). Suku-sukunya makin kecil, tapi polanya tetap aritmetika!

### Rumus Suku ke-n Barisan Aritmetika

Bagaimana cara menemukan suku ke-100 tanpa harus menghitung satu per satu dari suku pertama? Di sinilah rumus berperan.

Perhatikan pola berikut untuk barisan dengan suku pertama **a** dan beda **b**:
- U₁ = a
- U₂ = a + b
- U₃ = a + 2b
- U₄ = a + 3b
- …
- Uₙ = a + (n − 1)b

Rumus: **Uₙ = a + (n − 1)b**

Sederhana, bukan? Kamu hanya perlu tahu suku pertama (a) dan beda (b), lalu bisa langsung lompat ke suku mana pun yang kamu inginkan.

### Contoh Soal 1

Tentukan suku ke-20 dari barisan aritmetika **4, 7, 10, 13, …**

**Penyelesaian:**

Identifikasi dulu:
- Suku pertama: a = 4
- Beda: b = 7 − 4 = 3
- n = 20

Gunakan rumus:
$$U_{20} = a + (n-1)b = 4 + (20-1) \times 3 = 4 + 19 \times 3 = 4 + 57 = \mathbf{61}$$

Jadi suku ke-20 adalah **61**. Bayangkan jika harus menghitung satu per satu sampai suku ke-20 — rumus ini menghemat banyak waktu!

### Contoh Soal 2

Diketahui barisan aritmetika dengan a = 5 dan b = 3. Tentukan U₁₅.

**Penyelesaian:**

$$U_{15} = a + (n-1)b = 5 + (15-1) \times 3 = 5 + 14 \times 3 = 5 + 42 = \mathbf{47}$$

Suku ke-15 adalah **47**.

---

## 3. Deret Aritmetika

Sekarang misalkan kamu tidak hanya ingin tahu suku ke-n, tetapi ingin menjumlahkan semua suku dari pertama sampai ke-n. Hasilnya adalah **deret aritmetika**, dan jumlahnya dilambangkan **Sₙ**.

Kamu bisa saja menjumlahkan satu per satu, tapi bayangkan jika n = 100. Untungnya ada rumus:

$$S_n = \frac{n}{2}(2a + (n-1)b)$$

Ada juga bentuk alternatif yang lebih praktis jika kamu sudah tahu suku terakhir (Uₙ):

$$S_n = \frac{n}{2}(a + U_n)$$

Kedua rumus ini setara. Rumus kedua berguna sekali ketika suku terakhirnya sudah diketahui — kamu cukup rata-ratakan suku pertama dan suku terakhir, lalu kalikan dengan banyaknya suku.

> **Tahukah kamu?** Konon, matematikawan Carl Friedrich Gauss menemukan cara cerdas menjumlahkan 1 + 2 + 3 + … + 100 saat masih anak-anak. Ia menyadari bahwa 1 + 100 = 101, 2 + 99 = 101, …, ada 50 pasang seperti itu. Jadi jumlahnya = 50 × 101 = 5.050. Ide inilah yang menjadi fondasi rumus Sₙ = n/2 (a + Uₙ)!

### Contoh Soal 3

Hitung jumlah 20 suku pertama dari deret **2 + 5 + 8 + 11 + …**

**Penyelesaian:**

Identifikasi:
- a = 2
- b = 5 − 2 = 3
- n = 20

Gunakan rumus:
$$S_{20} = \frac{n}{2}(2a + (n-1)b) = \frac{20}{2}(2 \times 2 + (20-1) \times 3)$$
$$= 10(4 + 57) = 10 \times 61 = \mathbf{610}$$

Jumlah 20 suku pertama adalah **610**.

Kita bisa juga menggunakan rumus alternatif. Pertama cari U₂₀:
$$U_{20} = 2 + (20-1) \times 3 = 2 + 57 = 59$$

Lalu:
$$S_{20} = \frac{n}{2}(a + U_n) = \frac{20}{2}(2 + 59) = 10 \times 61 = \mathbf{610}$$

Hasilnya sama, **610**. Mantap!

---

## 4. Barisan Geometri

Sekarang bayangkan pola yang berbeda: **3, 6, 12, 24, 48, …**

Kali ini bukan ditambah, melainkan dikalikan 2 setiap suku. Ini adalah **barisan geometri**!

**Barisan geometri** adalah barisan yang perbandingan (hasil bagi) antara dua suku yang berurutan selalu **tetap**. Perbandingan tetap ini disebut **rasio** dan dilambangkan **r**.

$$r = \frac{U_n}{U_{n-1}}$$

Cara mengeceknya: bagi suku kedua dengan suku pertama, lalu suku ketiga dengan suku kedua. Kalau hasilnya sama, barisan itu geometri!

**Contoh:** Barisan 3, 6, 12, 24, …
- 6 ÷ 3 = 2
- 12 ÷ 6 = 2
- 24 ÷ 12 = 2

Rasio selalu 2, berarti ini barisan geometri dengan r = 2.

> **Bayangkan ini:** Jika seseorang menyebarkan kabar ke 2 orang, masing-masing menyebarkan ke 2 orang lagi, dan begitu seterusnya — di tahap pertama ada 2 orang tahu, tahap kedua ada 4, lalu 8, 16, 32… Inilah barisan geometri! Sekarang kamu tahu mengapa berita bisa "viral" begitu cepat.

### Rumus Suku ke-n Barisan Geometri

Sama seperti barisan aritmetika, kita bisa menemukan pola:
- U₁ = a
- U₂ = a · r
- U₃ = a · r²
- U₄ = a · r³
- …
- Uₙ = a · r^(n−1)

Rumus: **Uₙ = a · r^(n−1)**

### Contoh Soal 4

Tentukan suku ke-6 dari barisan geometri **3, 6, 12, 24, …**

**Penyelesaian:**

Identifikasi:
- a = 3
- r = 6 ÷ 3 = 2
- n = 6

$$U_6 = a \cdot r^{n-1} = 3 \cdot 2^{6-1} = 3 \cdot 2^5 = 3 \cdot 32 = \mathbf{96}$$

Suku ke-6 adalah **96**.

> **Penting!** Perhatikan perbedaan antara barisan aritmetika dan geometri:
> - Aritmetika → selisih suku-suku berurutan **tetap** (tambah/kurang tetap)
> - Geometri → **perbandingan** suku-suku berurutan tetap (kali/bagi tetap)
>
> Cara cepat membedakan: coba hitung selisihnya dulu. Kalau tetap → aritmetika. Kalau tidak tetap, coba hitung rasionya. Kalau tetap → geometri.

---

## 5. Deret Geometri

Seperti deret aritmetika, **deret geometri** adalah penjumlahan suku-suku barisan geometri. Jumlah n suku pertamanya, Sₙ, dihitung dengan:

$$S_n = \frac{a(r^n - 1)}{r - 1} \quad \text{untuk } r > 1$$

$$S_n = \frac{a(1 - r^n)}{1 - r} \quad \text{untuk } r < 1$$

Kedua rumus ini sebenarnya sama persis — perbedaannya hanya soal penulisan agar penyebut tetap positif dan hitungan lebih rapi. Pilih saja yang membuat perhitunganmu lebih mudah.

> **Tips:** Kalau r-nya lebih besar dari 1 (misalnya r = 2 atau r = 3), pakai rumus pertama. Kalau r-nya antara 0 dan 1 (misalnya r = ½), pakai rumus kedua. Dengan begitu penyebutnya selalu positif dan kamu tidak perlu khawatir soal tanda minus.

### Contoh Soal 5

Hitung jumlah 8 suku pertama dari deret **2 + 6 + 18 + 54 + …**

**Penyelesaian:**

Identifikasi:
- a = 2
- r = 6 ÷ 2 = 3
- n = 8

Karena r = 3 > 1, pakai rumus pertama:
$$S_8 = \frac{a(r^n - 1)}{r - 1} = \frac{2(3^8 - 1)}{3 - 1}$$

Hitung 3⁸ terlebih dahulu: 3¹ = 3, 3² = 9, 3³ = 27, 3⁴ = 81, 3⁵ = 243, 3⁶ = 729, 3⁷ = 2.187, 3⁸ = 6.561.

$$S_8 = \frac{2(6.561 - 1)}{2} = \frac{2 \times 6.560}{2} = \mathbf{6.560}$$

Jumlah 8 suku pertamanya adalah **6.560**.

---

## 6. Deret Geometri Tak Hingga

Ini adalah bagian yang paling menarik — dan mungkin sedikit mengejutkan.

Bayangkan kamu menjumlahkan: **8 + 4 + 2 + 1 + ½ + ¼ + …** tanpa henti. Setiap suku selalu setengah dari suku sebelumnya (r = ½). Apakah jumlahnya akan terus membesar tanpa batas? Atau justru "berhenti" di suatu angka tertentu?

Ternyata, jika rasionya cukup kecil (|r| < 1), suku-suku makin lama makin kecil mendekati nol. Jumlah keseluruhannya pun menuju nilai tertentu yang terbatas — kita sebut deret ini **konvergen**.

**Jumlah deret geometri tak hingga** (untuk |r| < 1):

$$S_\infty = \frac{a}{1 - r}$$

Jika |r| ≥ 1, suku-suku tidak mengecil sehingga jumlahnya tidak terbatas (deret **divergen**) dan rumus ini tidak berlaku.

> **Tahukah kamu?** Paradoks terkenal dari Zeno (filsuf Yunani, ~450 SM) bertanya: jika kamu ingin berjalan dari titik A ke B, kamu harus dulu menempuh setengah jarak, lalu setengah dari sisa jarak, lalu setengah lagi, dan seterusnya tanpa henti. Apakah kamu bisa sampai ke B? Jawabannya "ya" — dan deret geometri tak hingga inilah yang menjelaskannya secara matematis. Jumlah tak terhingga langkah itu ternyata konvergen ke jarak yang terbatas!

### Contoh Soal 6

Hitung jumlah deret geometri tak hingga **8 + 4 + 2 + 1 + …**

**Penyelesaian:**

Identifikasi:
- a = 8
- r = 4 ÷ 8 = ½

Cek syarat: |r| = |½| = ½ < 1 ✓ (deret konvergen, rumus berlaku)

$$S_\infty = \frac{a}{1 - r} = \frac{8}{1 - \frac{1}{2}} = \frac{8}{\frac{1}{2}} = \mathbf{16}$$

Meskipun jumlah sukunya tak terhingga, total penjumlahannya hanyalah **16**. Luar biasa!

### Kapan Deret Geometri Tak Hingga Tidak Bisa Dijumlahkan?

Coba perhatikan deret **2 + 6 + 18 + 54 + …** di mana r = 3. Suku-sukunya makin lama makin besar — tidak pernah mendekati nol. Maka deret ini **divergen** dan tidak memiliki jumlah yang terbatas. Rumus S∞ = a/(1 − r) tidak bisa dipakai di sini.

Aturannya sederhana: **|r| < 1 → konvergen → S∞ ada. |r| ≥ 1 → divergen → S∞ tidak terdefinisi.**

---

## 7. Aplikasi: Bunga Tabungan, Pertumbuhan, dan Anuitas

Sampai di sini, kamu sudah menguasai semua konsep dasarnya. Sekarang saatnya melihat bagaimana barisan dan deret benar-benar berguna dalam kehidupan nyata!

### Bunga Tunggal vs Bunga Majemuk

**Bunga tunggal** bekerja seperti barisan aritmetika: setiap periode, nilai bertambah dengan jumlah yang sama (persentase dari modal awal).

$$M_t = M_0 + M_0 \cdot i \cdot t$$

dengan M₀ = modal awal, i = suku bunga per periode, t = jumlah periode.

Saldo setiap periodenya membentuk barisan aritmetika dengan beda tetap M₀ · i.

**Bunga majemuk** bekerja seperti barisan geometri: setiap periode, nilai dikalikan dengan faktor yang sama (1 + i). Bunganya pun ikut berbunga!

$$M_t = M_0 \cdot (1 + i)^t$$

Saldo setiap periodenya membentuk barisan geometri dengan rasio r = (1 + i).

> **Tahukah kamu?** Inilah alasan kenapa investor selalu lebih suka "bunga majemuk" daripada "bunga tunggal". Dengan bunga tunggal, bungamu selalu dihitung dari modal awal. Tapi dengan bunga majemuk, bunga yang kamu terima di bulan pertama ikut berbunga di bulan berikutnya — nilainya tumbuh secara eksponensial. Semakin lama kamu menabung, semakin besar perbedaannya!

### Contoh Soal 7

Modal Rp2.000.000 ditabung dengan bunga majemuk **5% per tahun**. Tentukan saldo setelah 2 tahun.

**Penyelesaian:**

Identifikasi:
- M₀ = 2.000.000
- i = 0,05 (5%)
- t = 2 tahun

$$M_2 = M_0 \cdot (1 + i)^t = 2.000.000 \times (1 + 0{,}05)^2 = 2.000.000 \times (1{,}05)^2$$
$$= 2.000.000 \times 1{,}1025 = \mathbf{Rp2.205.000}$$

Setelah 2 tahun, saldo menjadi **Rp2.205.000**. Bunga yang diperoleh adalah Rp205.000 — lebih dari sekadar 2 × 5% × Rp2.000.000 = Rp200.000 yang didapat dengan bunga tunggal, karena bunga tahun pertama (Rp100.000) ikut berbunga di tahun kedua.

### Pertumbuhan Populasi

Jika suatu populasi tumbuh dengan **laju tetap** setiap periode, pertumbuhannya mengikuti barisan geometri. Misalnya, jumlah bakteri yang berlipat ganda setiap jam, atau populasi kota yang tumbuh 2% per tahun.

Rumus umumnya sama dengan bunga majemuk: **Pₜ = P₀ · rᵗ**, di mana r adalah faktor pertumbuhan.

### Anuitas Sederhana

**Anuitas** adalah pembayaran atau penerimaan dengan jumlah tetap secara berkala — seperti cicilan KPR, premi asuransi, atau iuran koperasi. Total pembayaran selama n periode membentuk deret. Jika jumlah tiap pembayaran tetap dan tidak berbunga, totalnya cukup dihitung dengan n × nilai cicilan. Jika berbunga majemuk, perhitungannya melibatkan deret geometri.

### Contoh Soal 8

Rara menabung **Rp500.000 per bulan** selama 12 bulan. Berapa total tabungannya (tanpa bunga)?

**Penyelesaian:**

Ini adalah deret aritmetika dengan suku-suku yang semuanya sama: 500.000 + 500.000 + … (12 suku).
- a = 500.000, b = 0, n = 12

$$S_{12} = \frac{12}{2}(2 \times 500.000 + (12-1) \times 0) = 6 \times 1.000.000 = \mathbf{Rp6.000.000}$$

Total tabungan Rara setelah 12 bulan adalah **Rp6.000.000**.

---

## 8. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Beda barisan aritmetika | b = Uₙ − Uₙ₋₁ |
| Suku ke-n barisan aritmetika | Uₙ = a + (n − 1)b |
| Jumlah deret aritmetika | Sₙ = n/2 · (2a + (n − 1)b) |
| Jumlah deret aritmetika (alt) | Sₙ = n/2 · (a + Uₙ) |
| Rasio barisan geometri | r = Uₙ / Uₙ₋₁ |
| Suku ke-n barisan geometri | Uₙ = a · r^(n−1) |
| Jumlah deret geometri (r > 1) | Sₙ = a(rⁿ − 1) / (r − 1) |
| Jumlah deret geometri (r < 1) | Sₙ = a(1 − rⁿ) / (1 − r) |
| Deret geometri tak hingga | S∞ = a / (1 − r), syarat: \|r\| < 1 |
| Bunga tunggal (model aritmetika) | Mₜ = M₀ + M₀ · i · t |
| Bunga majemuk (model geometri) | Mₜ = M₀ · (1 + i)ᵗ |

---

## Rangkuman Singkat

- **Barisan** adalah susunan bilangan berpola (dipisahkan koma); **deret** adalah penjumlahan suku-suku barisan. Bedakan keduanya dengan cermat!
- **Barisan aritmetika**: selisih antar suku berurutan **tetap** (beda = b). Rumus suku ke-n: Uₙ = a + (n − 1)b.
- **Deret aritmetika**: jumlah n suku pertama dengan Sₙ = n/2 · (2a + (n − 1)b), atau Sₙ = n/2 · (a + Uₙ) jika suku terakhir sudah diketahui.
- **Barisan geometri**: rasio antar suku berurutan **tetap** (rasio = r). Rumus suku ke-n: Uₙ = a · r^(n−1). Tumbuh sangat cepat jika r > 1.
- **Deret geometri**: jumlah n suku pertama dengan rumus Sₙ yang melibatkan rⁿ. Pilih rumus sesuai nilai r agar penyebut selalu positif.
- **Deret geometri tak hingga**: jika |r| < 1, suku makin mengecil dan jumlahnya konvergen ke S∞ = a/(1 − r). Jika |r| ≥ 1, deret divergen dan S∞ tidak terdefinisi.
- **Aplikasi nyata**: bunga tunggal → model aritmetika; bunga majemuk & pertumbuhan populasi → model geometri; anuitas → deret (aritmetika atau geometri tergantung kasusnya).

Selamat belajar! Setiap kali kamu melihat pola berulang di sekitarmu — barisan kursi di bioskop, bunga tabunganmu, atau berita yang menyebar viral — ingatlah bahwa di balik semua itu ada barisan dan deret yang baru saja kamu pelajari.
