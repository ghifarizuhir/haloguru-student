---
source_slug: matematika-statistika-inferensial-fase-f
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Statistika Inferensial

Halo! Pernahkah kamu membaca berita pemilu yang berbunyi "Kandidat A unggul dengan 52% suara — margin of error ±3%"? Atau menemukan label produk yang tertulis "telah diuji pada 200 sampel"? Mungkin kamu bertanya: *bagaimana mungkin lembaga survei bisa menyimpulkan pilihan 200 juta pemilih hanya dari 1.200 responden?*

Jawabannya ada di bab ini: **Statistika Inferensial**. Ini adalah cabang matematika yang memungkinkan kita menarik kesimpulan tentang **seluruh kelompok besar** hanya berdasarkan **sebagian kecil** datanya — dan yang lebih keren lagi, kita bisa mengukur seberapa yakin kita dengan kesimpulan itu.

Bab ini memang menantang — kamu akan berpikir tidak lagi tentang satu kumpulan data, melainkan tentang *perilaku* ribuan sampel yang mungkin diambil. Tapi tenang, kita akan menjelajahinya bersama dengan langkah-langkah yang jelas dan contoh-contoh nyata. Siapkan kalkulator dan tabel Z-mu!

## Apa yang Akan Kamu Pelajari

- Bedanya populasi dan sampel, serta kenapa perbedaan ini penting
- Cara memilih sampel yang jujur dan representatif (teknik sampling)
- Bedanya parameter populasi (μ, σ) dengan statistik sampel (x̄, s)
- Mengapa rata-rata dari banyak sampel membentuk distribusi normal — inilah Teorema Limit Pusat!
- Cara menghitung galat baku dan memahami maknanya
- Cara menyusun interval kepercayaan untuk menaksir rata-rata populasi
- Apa itu margin of error dan bagaimana cara membacanya di berita
- Cara menguji suatu klaim tentang populasi melalui uji hipotesis

---

## 1. Dari Sampel Menuju Populasi: Konsep Dasar

Bayangkan kamu ingin tahu rata-rata tinggi badan seluruh siswa kelas XII di kotamu — sebut saja ada 15.000 siswa. Apakah kamu harus mengukur semua 15.000 orang itu? Tentu tidak praktis! Solusinya: ukur sebagian, lalu **simpulkan** untuk semuanya.

**Statistika inferensial** adalah cara menarik kesimpulan tentang keseluruhan berdasarkan sebagian. Dua istilah kunci yang wajib kamu hafal:

- **Populasi**: keseluruhan objek atau individu yang menjadi perhatian penelitian. Contoh: seluruh 15.000 siswa kelas XII di kota tersebut.
- **Sampel**: bagian dari populasi yang benar-benar kita amati atau ukur. Contoh: 200 siswa yang kita pilih untuk diukur.

Kesimpulan yang kita buat tentang populasi berdasarkan sampel disebut **inferensi**. Agar inferensi kita valid, sampel harus **representatif** — mencerminkan keberagaman yang ada di populasi secara proporsional.

> **Tahukah kamu?** Sensus nasional (mendata seluruh penduduk) sangat mahal dan memakan waktu bertahun-tahun. Itulah mengapa lembaga statistik seperti BPS juga melakukan survei sampel secara rutin untuk mendapat gambaran yang cepat dan tetap akurat.

---

## 2. Teknik Sampling: Memilih Sampel yang Jujur

Tidak semua cara memilih sampel itu baik. Kalau kamu hanya menanyai teman-teman dekatmu, hasilnya tentu tidak mewakili populasi yang lebih luas. Agar sampel bisa dipercaya, kita menggunakan **sampling acak (random sampling)** — setiap anggota populasi punya peluang terpilih.

Ada beberapa teknik yang lazim digunakan:

**Acak Sederhana (Simple Random Sampling)**
Setiap anggota memiliki peluang yang sama untuk terpilih, misalnya dengan undian atau menggunakan tabel angka acak. Ini paling mudah dipahami — seperti mengocok kartu dan mengambil beberapa di antaranya.

**Sistematis**
Pilih setiap individu ke-k dari daftar yang terurut. Misalnya, dari 600 siswa di sekolah, kamu pilih siswa nomor 5, 15, 25, 35, ... (setiap ke-10). Praktis digunakan pada populasi yang sudah terdaftar.

**Stratifikasi (Stratified Sampling)**
Populasi dibagi dulu menjadi kelompok-kelompok yang homogen (strata), lalu dari tiap strata diambil sampel secara proporsional. Contoh: membagi siswa berdasarkan kelas (X, XI, XII), lalu mengambil 10% dari tiap kelas.

**Klaster (Cluster Sampling)**
Populasi dibagi menjadi kelompok (klaster), beberapa klaster dipilih secara acak, dan *semua* anggota klaster yang terpilih diamati. Contoh: dari 30 kelas di sebuah sekolah, pilih 5 kelas secara acak dan data seluruh siswanya.

> **Penting!** Teknik **non-acak** — misalnya kamu hanya mensurvei orang yang bersedia atau yang kebetulan lewat — rawan menghasilkan **bias**. Sampel yang bias akan menyesatkan kesimpulan, sebesar apa pun ukurannya. Kejujuran dalam memilih sampel adalah pondasi statistika inferensial.

---

## 3. Parameter vs Statistik: Dua Dunia yang Berbeda

Ini adalah pembedaan konsep yang paling mendasar di bab ini, dan seringkali menjadi sumber kebingungan.

- **Parameter**: ukuran yang menggambarkan **populasi**. Nilainya tetap (namun seringkali tidak kita ketahui karena populasinya terlalu besar untuk diukur seluruhnya). Dilambangkan dengan huruf Yunani.
- **Statistik**: ukuran yang dihitung dari **sampel**. Nilainya bisa berbeda-beda tergantung sampel yang diambil. Digunakan untuk **menaksir** parameter.

| Ukuran | Parameter (Populasi) | Statistik (Sampel) |
| --- | --- | --- |
| Rata-rata | μ (mu) | x̄ (x-bar) |
| Simpangan baku | σ (sigma) | s |
| Proporsi | p | p̂ (p-hat) |
| Ukuran | N | n |

Intinya: kita menggunakan **statistik** (yang bisa kita hitung) untuk mendekati **parameter** (yang ingin kita ketahui). Itulah jantung dari statistika inferensial.

### Contoh Soal 1

Sebuah dinas pendidikan ingin mengetahui rata-rata nilai ujian seluruh siswa kelas XII (10.000 siswa) di sebuah kota. Diambil 250 siswa secara acak dan diperoleh rata-rata nilai 74,5. Identifikasikan mana populasi, sampel, parameter, dan statistik dalam situasi ini.

**Penyelesaian:**
- **Populasi**: seluruh 10.000 siswa kelas XII di kota tersebut (N = 10.000).
- **Sampel**: 250 siswa yang dipilih secara acak dan diukur nilainya (n = 250).
- **Parameter**: rata-rata nilai ujian seluruh siswa, **μ** — ini yang ingin kita ketahui, tapi belum diukur.
- **Statistik**: rata-rata nilai sampel, **x̄ = 74,5** — ini yang kita hitung dari sampel, dan digunakan untuk menaksir μ.

---

## 4. Distribusi Sampling Rata-rata dan Teorema Limit Pusat

Ini adalah konsep terpenting dalam bab ini — dan yang paling mengejutkan!

Coba bayangkan sebuah eksperimen pikiran: kamu mengambil sampel berukuran n dari suatu populasi, hitung rata-ratanya (x̄), catat hasilnya. Lalu kamu ambil sampel berbeda, hitung lagi, catat lagi. Kamu lakukan ini ratusan atau ribuan kali. Kumpulan semua nilai x̄ yang terkumpul itu disebut **distribusi sampling rata-rata**.

Pertanyaannya: seperti apa bentuk distribusi ini?

**Teorema Limit Pusat (Central Limit Theorem — CLT)** memberikan jawaban yang menakjubkan:

> Untuk ukuran sampel yang cukup besar (umumnya **n ≥ 30**), distribusi sampling rata-rata x̄ akan **mendekati distribusi normal**, *berapa pun bentuk distribusi populasi aslinya*, dengan:
> - Rata-rata: **μ_x̄ = μ** (sama dengan rata-rata populasi)
> - Penyebaran: **σ_x̄ = σ / √n** (disebut galat baku)

Ini berarti: meskipun populasinya condong ke kanan, atau berbentuk U, atau bahkan seragam — distribusi rata-rata banyak sampel tetap akan membentuk "lonceng" (distribusi normal). Inilah yang membuat kita bisa menggunakan sifat-sifat distribusi normal untuk membuat kesimpulan tentang μ.

Analoginya: bayangkan ribuan orang melempar dadu 30 kali dan menghitung rata-ratanya. Meski hasil satu lemparan dadu menyebar merata (1 sampai 6), rata-rata dari 30 lemparan akan mengelompok di sekitar 3,5 dan membentuk pola lonceng. Itulah keajaiban CLT!

> **Tahukah kamu?** Teorema Limit Pusat adalah salah satu hasil paling penting dalam matematika. Ia menjelaskan mengapa distribusi normal muncul hampir di mana-mana di alam dan ilmu sosial — dari tinggi badan manusia hingga kesalahan pengukuran dalam fisika.

---

## 5. Galat Baku: Seberapa Meleset Estimasi Kita?

**Galat baku rata-rata (standard error)** mengukur seberapa menyebar distribusi sampling rata-rata — dengan kata lain, seberapa jauh rata-rata sampel kita kemungkinan akan melenceng dari μ:

**σ_x̄ = σ / √n**

dengan:
- σ = simpangan baku populasi
- n = ukuran sampel

Perhatikan: karena n berada di **penyebut akar**, semakin besar n, semakin kecil galat baku. Artinya sampel yang lebih besar menghasilkan estimasi yang lebih presisi. Tapi perhatikan juga: untuk mengecilkan galat baku menjadi setengahnya, kamu harus memperbesar n menjadi *empat kali lipat* (karena ada operasi akar).

### Contoh Soal 2

Sebuah populasi memiliki simpangan baku σ = 24. Hitung galat baku rata-rata untuk sampel berukuran n = 16, n = 36, dan n = 144. Apa yang bisa kamu simpulkan?

**Penyelesaian:**

- Untuk n = 16: σ_x̄ = 24 / √16 = 24 / 4 = **6**
- Untuk n = 36: σ_x̄ = 24 / √36 = 24 / 6 = **4**
- Untuk n = 144: σ_x̄ = 24 / √144 = 24 / 12 = **2**

**Kesimpulan:** Ketika n diperbesar dari 16 ke 144 (9 kali lipat), galat baku turun dari 6 menjadi 2 (sepertiga). Untuk mendapat galat baku yang lebih kecil, kita butuh sampel yang jauh lebih besar. Ini menjelaskan mengapa lembaga survei besar selalu menggunakan ribuan responden untuk mendapat hasil yang presisi.

---

## 6. Estimasi Titik dan Interval Kepercayaan

Setelah mengambil sampel, kita ingin menaksir nilai μ. Ada dua cara:

**Estimasi Titik**
Memberikan satu nilai tunggal sebagai taksiran. Estimasi titik terbaik untuk μ adalah rata-rata sampel: **μ̂ = x̄**. Mudah, tapi hampir pasti tidak persis tepat — akan selalu ada galat.

**Interval Kepercayaan (Confidence Interval)**
Karena estimasi titik pasti ada galatnya, kita lebih sering menyusun sebuah rentang nilai yang *kemungkinan besar* memuat μ. Rumusnya:

**x̄ − z · (σ/√n) ≤ μ ≤ x̄ + z · (σ/√n)**

Nilai z dipilih berdasarkan **tingkat kepercayaan** yang kita inginkan:

| Tingkat Kepercayaan | Nilai z |
| --- | --- |
| 90% | 1,645 |
| 95% | 1,96 |
| 99% | 2,576 |

**Cara menafsirkan interval kepercayaan 95%:** jika kita mengulang prosedur ini pada 100 sampel berbeda, sekitar 95 dari 100 interval yang terbentuk akan memuat nilai μ yang sebenarnya. Interval kepercayaan **bukan** berarti "μ ada di sini dengan probabilitas 95%" — μ adalah nilai tetap, bukan variabel acak. Yang acak adalah intervalnya!

> **Penting!** Semakin tinggi tingkat kepercayaan yang kita inginkan, semakin **lebar** intervalnya (nilai z lebih besar). Ada tradeoff antara tingkat keyakinan dan ketepatan estimasi. Interval yang sangat lebar memang "aman", tapi kurang informatif.

### Contoh Soal 3

Sebuah peneliti mengambil sampel n = 49 botol minuman dari suatu mesin pengisi. Rata-rata volume sampel x̄ = 502 ml, dan diketahui σ = 7 ml. Susunlah interval kepercayaan 95% untuk rata-rata volume μ seluruh botol yang diproduksi mesin itu.

**Penyelesaian:**

Galat baku: σ/√n = 7/√49 = 7/7 = **1 ml**

Margin of error: z · (σ/√n) = 1,96 × 1 = **1,96 ml**

Interval kepercayaan:
502 − 1,96 ≤ μ ≤ 502 + 1,96

**500,04 ml ≤ μ ≤ 503,96 ml**

Artinya: peneliti 95% yakin bahwa rata-rata volume seluruh botol yang diproduksi mesin tersebut berada antara 500,04 ml dan 503,96 ml.

---

## 7. Margin of Error: Angka di Balik Berita Survei

Kamu pasti pernah membaca berita seperti "kandidat A didukung 48% pemilih, ±3%" — angka ±3% itulah **margin of error (E)**. Secara matematis:

**E = z · (σ / √n)**

Sehingga interval kepercayaan dapat ditulis ringkas sebagai: **μ = x̄ ± E**

Margin of error mengecil jika:
- **(a)** Ukuran sampel n diperbesar (lebih banyak data = lebih presisi)
- **(b)** Tingkat kepercayaan diturunkan (nilai z lebih kecil — tapi kita jadi kurang yakin)

Dalam praktik survei, lembaga polling biasanya melaporkan margin of error pada tingkat kepercayaan 95%. Jadi kalau kamu membaca "margin of error ±3% pada tingkat kepercayaan 95%", artinya mereka 95% yakin nilai yang sebenarnya dalam rentang itu.

### Contoh Soal 4

Sebuah lembaga riset konsumen melaporkan bahwa rata-rata pengeluaran mingguan siswa SMA adalah Rp120.000 dengan margin of error Rp8.000 pada tingkat kepercayaan 95% (n = 60, σ = 31.600).

**(a)** Tuliskan interval kepercayaannya.
**(b)** Verifikasi margin of error dengan rumus.

**Penyelesaian:**

**(a)** Interval kepercayaan:
120.000 − 8.000 ≤ μ ≤ 120.000 + 8.000
**Rp112.000 ≤ μ ≤ Rp128.000**

**(b)** Verifikasi:
E = z · (σ/√n) = 1,96 × (31.600 / √60) ≈ 1,96 × (31.600 / 7,746) ≈ 1,96 × 4.080 ≈ **Rp7.997 ≈ Rp8.000** ✓

Lembaga riset 95% yakin rata-rata pengeluaran mingguan seluruh siswa SMA berada antara Rp112.000 dan Rp128.000.

---

## 8. Pengantar Uji Hipotesis: Menguji Sebuah Klaim

Sampai sekarang kita sudah belajar cara *menaksir* parameter. Sekarang kita belajar cara *menguji klaim*. Misalnya, sebuah pabrik mengklaim produknya memiliki rata-rata berat tertentu — bagaimana kita tahu apakah klaim itu benar berdasarkan data sampel?

Jawabannya: **uji hipotesis**. Berikut langkah-langkahnya:

**Langkah 1 — Rumuskan hipotesis:**
- **H₀ (hipotesis nol)**: klaim yang diasumsikan benar sampai ada bukti sebaliknya. Biasanya berisi "sama dengan", contoh: μ = 500.
- **H₁ (hipotesis alternatif)**: apa yang ingin kita buktikan. Bisa dua arah (μ ≠ 500), atau satu arah (μ > 500 atau μ < 500).

**Langkah 2 — Tentukan taraf signifikansi (α):**
Ini adalah peluang kita *salah menolak* H₀ padahal H₀ sebenarnya benar. Umumnya α = 0,05 (5%) atau α = 0,01 (1%).

**Langkah 3 — Hitung statistik uji z:**

**z = (x̄ − μ₀) / (σ/√n)**

dengan μ₀ adalah nilai yang diklaim di H₀.

**Langkah 4 — Tentukan daerah kritis:**
Daerah kritis adalah rentang nilai z yang mengindikasikan kita harus menolak H₀. Untuk uji dua arah (H₁: μ ≠ μ₀) dengan α = 0,05: daerah kritis adalah z < −1,96 atau z > 1,96.

**Langkah 5 — Tarik kesimpulan:**
- Jika z jatuh di daerah kritis → **Tolak H₀** (ada cukup bukti mendukung H₁)
- Jika z tidak jatuh di daerah kritis → **Gagal menolak H₀** (tidak cukup bukti untuk menolak klaim)

> **Penting!** "Gagal menolak H₀" bukan berarti H₀ terbukti benar — hanya berarti data sampel tidak memberikan cukup bukti untuk menolaknya. Seperti dalam pengadilan: "tidak terbukti bersalah" bukan berarti "terbukti tidak bersalah".

### Contoh Soal 5

Sebuah pabrik mengklaim rata-rata berat keripik per kemasan adalah 200 gram dengan σ = 5 gram. Petugas quality control menguji n = 100 kemasan dan memperoleh rata-rata x̄ = 198,5 gram. Pada taraf signifikansi α = 0,05 (uji dua arah), apakah klaim pabrik dapat diterima?

**Penyelesaian:**

**H₀: μ = 200** (klaim pabrik benar)
**H₁: μ ≠ 200** (klaim pabrik salah — uji dua arah)
Taraf α = 0,05 → z kritis = ±1,96

Galat baku: σ/√n = 5/√100 = 5/10 = **0,5**

Statistik uji: z = (x̄ − μ₀) / (σ/√n) = (198,5 − 200) / 0,5 = −1,5 / 0,5 = **−3**

Karena z = −3 berada di daerah kritis (−3 < −1,96), maka **tolak H₀**.

**Kesimpulan:** Pada taraf signifikansi 5%, terdapat cukup bukti bahwa rata-rata berat kemasan berbeda dari 200 gram (terlihat lebih ringan). Klaim pabrik tidak didukung data sampel, dan kasus ini perlu diselidiki lebih lanjut.

### Contoh Soal 6

Seorang kepala sekolah mengklaim rata-rata nilai matematika siswa di sekolahnya *lebih dari* 70, dengan simpangan baku σ = 12 yang diketahui dari data historis. Diambil sampel n = 36 siswa dan diperoleh x̄ = 73,5. Uji klaim ini pada α = 0,05 (uji satu arah kanan).

**Penyelesaian:**

**H₀: μ = 70** (rata-rata tidak lebih dari 70)
**H₁: μ > 70** (klaim kepala sekolah — uji satu arah kanan)
Taraf α = 0,05, uji satu arah → z kritis = 1,645

Galat baku: σ/√n = 12/√36 = 12/6 = **2**

Statistik uji: z = (73,5 − 70) / 2 = 3,5 / 2 = **1,75**

Karena z = 1,75 > 1,645 (berada di daerah kritis), maka **tolak H₀**.

**Kesimpulan:** Pada taraf signifikansi 5%, terdapat cukup bukti bahwa rata-rata nilai matematika siswa di sekolah tersebut lebih dari 70. Klaim kepala sekolah didukung oleh data sampel.

---

## 9. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Galat baku rata-rata | σ_x̄ = σ / √n |
| Rata-rata distribusi sampling | μ_x̄ = μ |
| Estimasi titik untuk μ | μ̂ = x̄ |
| Interval kepercayaan untuk μ | x̄ − z·(σ/√n) ≤ μ ≤ x̄ + z·(σ/√n) |
| Margin of error | E = z · (σ/√n) |
| Bentuk ringkas interval | μ = x̄ ± E |
| z untuk tingkat kepercayaan 90% | 1,645 |
| z untuk tingkat kepercayaan 95% | 1,96 |
| z untuk tingkat kepercayaan 99% | 2,576 |
| Statistik uji z (rata-rata) | z = (x̄ − μ₀) / (σ/√n) |
| Hipotesis dua arah | H₀: μ = μ₀ ; H₁: μ ≠ μ₀ |
| Daerah kritis dua arah (α = 0,05) | z < −1,96 atau z > 1,96 |
| Daerah kritis satu arah kanan (α = 0,05) | z > 1,645 |
| Daerah kritis satu arah kiri (α = 0,05) | z < −1,645 |

---

## Rangkuman Singkat

- **Statistika inferensial** memungkinkan kita menarik kesimpulan tentang populasi berdasarkan data sampel — dasar dari semua survei, riset, dan quality control.
- **Populasi** adalah keseluruhan yang ingin kita pelajari; **sampel** adalah bagian yang benar-benar kita ukur. Sampel harus representatif agar kesimpulan valid.
- **Teknik sampling acak** (sederhana, sistematis, stratifikasi, klaster) menjamin keterwakilan; sampling non-acak rawan bias.
- **Parameter** (μ, σ) menggambarkan populasi dan biasanya tidak diketahui; **statistik** (x̄, s) dihitung dari sampel untuk menaksir parameter.
- **Teorema Limit Pusat**: rata-rata banyak sampel (n ≥ 30) selalu mendekati distribusi normal di sekitar μ, dengan galat baku **σ/√n**. Inilah fondasi matematis seluruh inferensi.
- **Galat baku** mengecil jika n diperbesar — untuk galat baku setengahnya, n harus empat kali lebih besar.
- **Interval kepercayaan** memberikan rentang nilai yang kemungkinan besar memuat μ: x̄ ± z·(σ/√n). Tingkat kepercayaan 95% paling umum digunakan (z = 1,96).
- **Margin of error** (E = z·σ/√n) adalah setengah lebar interval — angka inilah yang selalu muncul di laporan survei dan jajak pendapat.
- **Uji hipotesis** menguji klaim tentang μ: rumuskan H₀ dan H₁, hitung z uji, bandingkan dengan z kritis, lalu tolak atau gagal menolak H₀.

Selamat belajar! Mulai sekarang, setiap kali kamu membaca hasil survei di berita — perhatikan margin of error-nya, tanyakan berapa ukuran sampelnya, dan pikirkan apakah sampling-nya representatif. Kamu sudah punya mata seorang analis data!
