---
source_slug: matematika-komposisi-fungsi-invers-fase-f
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Komposisi Fungsi dan Fungsi Invers

Halo! Pernahkah kamu membuka kunci gembok dengan anak kunci yang tepat? Atau menekan tombol "undo" di komputer untuk membatalkan aksi terakhirmu? Tanpa disadari, dua situasi itu menggambarkan inti dari bab ini: **fungsi yang bekerja secara berantai** dan **fungsi yang membalik sebuah proses**.

Di dunia nyata, banyak proses terjadi bertahap — suhu Celsius diubah dulu ke Fahrenheit, baru ke Kelvin; mata uang Rupiah ditukar ke Dolar, lalu ke Euro; sinyal pesan dienkripsi lalu didekripsi. Semua rantai proses ini bisa dinyatakan dengan matematika yang elegan bernama **komposisi fungsi** dan **fungsi invers**.

Bab ini memang butuh ketelitian urutan dan manipulasi aljabar yang cermat, tetapi kamu akan melihat betapa logis dan indahnya semua konsep ini terhubung. Yuk, kita mulai!

## Apa yang Akan Kamu Pelajari

- Apa itu domain, kodomain, dan range, serta cara menentukannya
- Perbedaan fungsi injektif, surjektif, dan bijektif
- Cara melakukan operasi aljabar pada fungsi
- Cara menyusun komposisi fungsi (f∘g)(x) dan menghitung nilainya
- Sifat-sifat komposisi dan kenapa urutan itu sangat penting
- Cara mencari rumus fungsi invers f⁻¹(x) langkah demi langkah
- Rumus invers fungsi komposisi: (f∘g)⁻¹ = g⁻¹∘f⁻¹

---

## 1. Fungsi: Domain, Kodomain, dan Range

Sebelum masuk ke komposisi dan invers, kita perlu solid dulu dengan konsep dasar fungsi.

**Fungsi** dari himpunan A ke himpunan B adalah aturan yang memasangkan **setiap** anggota A dengan **tepat satu** anggota B. Ditulis f : A → B. Bayangkan fungsi sebagai mesin: kamu masukkan angka dari satu sisi, mesin memprosesnya, dan keluar satu angka dari sisi lain.

Tiga istilah penting:

- **Domain** (daerah asal): semua nilai masukan x yang "boleh" dimasukkan ke mesin — ini himpunan A.
- **Kodomain** (daerah kawan): semua nilai keluaran yang "mungkin secara teori" — ini himpunan B.
- **Range** (daerah hasil): keluaran nyata yang benar-benar dihasilkan mesin — ini bagian dari kodomain yang terpakai.

Contoh: f(x) = x² dengan domain semua bilangan real. Jika kamu coba masukkan semua nilai real, tidak ada kuadrat yang negatif, sehingga **range** = {y | y ≥ 0} — meskipun kodomain bisa saja kita tetapkan sebagai semua bilangan real.

> **Penting!** Pada fungsi rasional seperti f(x) = 1/(x − 2), kita **tidak boleh** memasukkan x = 2 karena penyebut menjadi nol. Maka domain dibatasi: semua bilangan real kecuali x = 2. Menentukan domain yang valid adalah keterampilan penting yang akan sering kamu butuhkan.

---

## 2. Jenis-jenis Fungsi: Injektif, Surjektif, Bijektif

Tidak semua fungsi memiliki sifat yang sama. Ada tiga jenis penting yang perlu kamu kenali — terutama karena ketiganya menjadi kunci apakah sebuah fungsi bisa dibalik (diinvers) atau tidak.

**Injektif (satu-satu)**
Setiap keluaran hanya bisa berasal dari satu masukan. Formal: jika f(a) = f(b), maka sudah pasti a = b. Tidak ada dua masukan berbeda yang menghasilkan keluaran yang sama.

Analogi: seperti karcis bioskop bernomor kursi — setiap kursi hanya punya satu nama penonton, tidak ada kursi yang ditempati dua orang.

**Surjektif (onto)**
Setiap anggota kodomain punya pasangan di domain. Artinya tidak ada keluaran yang "tidak dijangkau" — range = kodomain.

Analogi: seperti pembagian tugas di mana setiap pekerjaan diambil oleh setidaknya satu orang, tidak ada pekerjaan yang terbengkalai.

**Bijektif**
Fungsi yang sekaligus injektif **dan** surjektif. Ini adalah fungsi yang paling "sempurna" karena setiap masukan punya tepat satu keluaran, dan setiap keluaran punya tepat satu masukan.

> **Tahukah kamu?** Hanya fungsi bijektif yang bisa dibalik menjadi fungsi invers yang valid! Jika suatu fungsi tidak injektif — misalnya f(x) = x² karena f(2) = f(−2) = 4 — maka ketika kita mencoba membaliknya, kita bingung: "nilai 4 ini asalnya dari 2 atau dari −2?" Itulah kenapa bijektif adalah syarat mutlak keberadaan invers.

### Contoh Soal 1

Tunjukkan bahwa f(x) = 3x − 4 bersifat injektif.

**Penyelesaian:**

Asumsikan f(a) = f(b), lalu buktikan bahwa pasti a = b.

3a − 4 = 3b − 4

Tambahkan 4 ke kedua ruas: 3a = 3b

Bagi kedua ruas dengan 3: **a = b**

Karena f(a) = f(b) hanya mungkin terjadi ketika a = b, maka f terbukti **injektif**. Fungsi linear seperti ini juga surjektif pada bilangan real, sehingga ia bijektif dan memiliki invers.

---

## 3. Operasi Aljabar pada Fungsi

Dua fungsi bisa dijumlah, dikurangi, dikali, atau dibagi — persis seperti operasi pada bilangan biasa. Syaratnya: kedua fungsi harus terdefinisi di nilai x yang sama (domain bersamanya).

Jika f dan g adalah dua fungsi dengan domain bersama, maka:

- **(f + g)(x) = f(x) + g(x)**
- **(f − g)(x) = f(x) − g(x)**
- **(f · g)(x) = f(x) · g(x)**
- **(f / g)(x) = f(x) / g(x)**, dengan syarat g(x) ≠ 0

Yang perlu kamu ingat: hasilnya adalah **fungsi baru**, bukan sekadar angka. Kamu mendapat aturan baru yang bisa dievaluasi di nilai x manapun.

### Contoh Soal 2

Diketahui f(x) = x + 3 dan g(x) = x² − 1. Tentukan (f + g)(x) dan (f · g)(x).

**Penyelesaian:**

**(f + g)(x)** = f(x) + g(x) = (x + 3) + (x² − 1) = **x² + x + 2**

**(f · g)(x)** = f(x) · g(x) = (x + 3)(x² − 1)

Kalikan suku demi suku:
= x · x² + x · (−1) + 3 · x² + 3 · (−1)
= x³ − x + 3x² − 3
= **x³ + 3x² − x − 3**

---

## 4. Komposisi Fungsi

Sekarang kita masuk ke salah satu konsep paling menarik di bab ini. **Komposisi fungsi** adalah proses menggabungkan dua fungsi sedemikian sehingga **keluaran fungsi pertama menjadi masukan fungsi kedua**.

Komposisi f setelah g ditulis **(f∘g)** dan didefinisikan:

**(f∘g)(x) = f(g(x))**

Cara membacanya: "f bulat g dari x". Artinya: kerjakan g dulu terhadap x, lalu hasilnya dimasukkan ke f. Urutan pembacaan simbol adalah **dari kanan ke kiri** — g dikerjakan lebih dulu meskipun ditulis di sebelah kanan.

Bayangkan dua mesin berantai: mesin g mengubah bahan baku, lalu hasilnya langsung dimasukkan ke mesin f. Contoh nyata: mengubah suhu Celsius ke Kelvin membutuhkan dua tahap (Celsius → Fahrenheit, lalu Fahrenheit → Kelvin). Komposisi kedua fungsi itulah yang memberi kita rumus langsung dari Celsius ke Kelvin dalam satu langkah.

### Contoh Soal 3

Diketahui f(x) = 2x + 1 dan g(x) = x². Tentukan (f∘g)(x) dan (g∘f)(x), lalu hitung nilai (f∘g)(3).

**Penyelesaian:**

**(f∘g)(x)** = f(g(x)) = f(x²) = 2(x²) + 1 = **2x² + 1**

**(g∘f)(x)** = g(f(x)) = g(2x + 1) = (2x + 1)² = **4x² + 4x + 1**

Perhatikan: (f∘g)(x) ≠ (g∘f)(x). Urutan sangat menentukan!

**(f∘g)(3)** = 2(3²) + 1 = 2(9) + 1 = 18 + 1 = **19**

> **Penting!** Komposisi fungsi **tidak komutatif** — f∘g dan g∘f umumnya menghasilkan fungsi yang berbeda. Jangan terburu-buru membalik urutan. Baca soal cermat: "f setelah g" berarti kerjakan g lebih dulu, bukan f.

---

## 5. Sifat-sifat Komposisi Fungsi

Komposisi punya sejumlah sifat penting yang berguna untuk dikuasai:

**Tidak komutatif:** Secara umum, f∘g ≠ g∘f. Seperti yang sudah kita lihat, menukar urutan bisa menghasilkan fungsi yang sangat berbeda.

**Asosiatif:** (f∘g)∘h = f∘(g∘h). Ketika ada tiga fungsi yang dikomposisikan, boleh dikelompokkan dari kiri atau dari kanan — hasilnya tetap sama. Sifat ini berguna saat kamu bekerja dengan tiga fungsi sekaligus dan ingin memilih urutan pengerjaan yang paling mudah.

**Fungsi identitas:** Ada fungsi I(x) = x yang berlaku seperti angka 1 dalam perkalian: f∘I = I∘f = f. Masukkan apapun ke fungsi identitas, keluar nilai yang sama. Fungsi apapun yang dikomposisikan dengan identitas tidak berubah.

**Domain komposisi:** Domain (f∘g) adalah himpunan semua x dalam domain g sedemikian sehingga nilai g(x) juga termasuk dalam domain f. Ada dua syarat yang harus dipenuhi sekaligus: x harus valid untuk g, dan g(x) harus valid untuk f.

> **Tahukah kamu?** Sifat asosiatif komposisi memungkinkan kita menulis (f∘g∘h)(x) = f(g(h(x))) tanpa ambiguitas. Kerjakan dari dalam ke luar: h dulu, lalu g, lalu f. Bayangkan seperti membuka tiga lapisan amplop bersusun — buka yang paling dalam dulu.

---

## 6. Fungsi Invers

Ingat analogi mesin berantai tadi? Sekarang bayangkan kamu ingin membalik seluruh prosesnya — dari keluaran akhir, kamu ingin tahu masukan awal. Itulah ide **fungsi invers**.

**Fungsi invers** f⁻¹ membalikkan kerja fungsi f: jika f memetakan a ke b, maka f⁻¹ memetakan b kembali ke a. Berlaku:

**f(f⁻¹(x)) = x** dan **f⁻¹(f(x)) = x**

Dengan kata lain, jika kamu komposisikan suatu fungsi dengan inversnya (dalam urutan apapun), hasilnya adalah fungsi identitas — keduanya saling menghapus satu sama lain.

**Syarat keberadaan invers:** Sebuah fungsi memiliki invers jika dan hanya jika fungsi itu **bijektif**. Alasannya logis: jika fungsi tidak injektif, ada dua masukan berbeda yang menghasilkan keluaran sama. Ketika kita coba balik, kita tidak tahu mau kembali ke masukan yang mana. Invers menjadi ambigu — tidak bisa didefinisikan sebagai fungsi.

**Cara grafik:** Secara geometris, grafik f⁻¹ adalah **pencerminan** grafik f terhadap garis y = x. Bayangkan kamu lipat kertas berisi grafik f tepat di sepanjang garis y = x — gambar bayangan itulah f⁻¹.

**Langkah mencari rumus invers:**
1. Tulis y = f(x).
2. Ekspresikan x dalam y (selesaikan x dari persamaan itu).
3. Ganti y dengan x pada hasil — itulah f⁻¹(x).

### Contoh Soal 4

Tentukan fungsi invers dari f(x) = (2x + 3)/(x − 1), dengan x ≠ 1.

**Penyelesaian:**

Langkah 1 — Tulis y = (2x + 3)/(x − 1).

Langkah 2 — Selesaikan x dalam y. Kalikan silang:

y(x − 1) = 2x + 3

yx − y = 2x + 3

Kumpulkan suku yang mengandung x di sisi kiri:

yx − 2x = y + 3

x(y − 2) = y + 3

x = (y + 3)/(y − 2)

Langkah 3 — Ganti y dengan x:

**f⁻¹(x) = (x + 3)/(x − 2)**, dengan x ≠ 2.

Perhatikan: bentuk fungsi invers ini sangat mirip dengan fungsi asalnya — itu bukan kebetulan, melainkan sifat menarik dari fungsi rasional linear berkoefisien tertentu.

---

## 7. Invers Fungsi Komposisi

Sekarang kita gabungkan dua konsep besar: komposisi dan invers. Jika kita tahu f dan g, bagaimana cara membalik komposisi (f∘g)?

Bayangkan kamu memakai **kaus kaki dulu, baru sepatu**. Untuk melepasnya, kamu tidak bisa langsung cabut kaus kaki — kamu harus lepas **sepatu dulu, baru kaus kaki**. Urutan pembalikan adalah kebalikan dari urutan pengerjaan.

Secara matematis, berlaku rumus penting:

**(f∘g)⁻¹ = g⁻¹∘f⁻¹**

Perhatikan: urutan di sisi kanan **terbalik** dari urutan semula. Bukan f⁻¹∘g⁻¹, melainkan g⁻¹ dulu baru f⁻¹. Ini konsekuensi logis dari fakta bahwa komposisi mengerjakan g sebelum f — sehingga untuk membatalkannya kita batalkan f terlebih dahulu (dengan f⁻¹), lalu g (dengan g⁻¹).

### Contoh Soal 5

Diketahui f(x) = x + 4 dan g(x) = 3x. Tentukan (f∘g)⁻¹(x) menggunakan sifat invers komposisi, lalu verifikasi hasilnya.

**Penyelesaian:**

**Cari invers masing-masing fungsi:**

- f(x) = x + 4 → y = x + 4 → x = y − 4 → **f⁻¹(x) = x − 4**
- g(x) = 3x → y = 3x → x = y/3 → **g⁻¹(x) = x/3**

**Terapkan rumus (f∘g)⁻¹ = g⁻¹∘f⁻¹:**

(f∘g)⁻¹(x) = g⁻¹(f⁻¹(x)) = g⁻¹(x − 4) = (x − 4)/3

**Jadi (f∘g)⁻¹(x) = (x − 4)/3**

**Verifikasi:** (f∘g)(x) = f(g(x)) = f(3x) = 3x + 4. Balikkan langsung: y = 3x + 4 → 3x = y − 4 → x = (y − 4)/3. Ganti y dengan x: (f∘g)⁻¹(x) = (x − 4)/3. Cocok!

### Contoh Soal 6

Diketahui f(x) = 2x + 1 dan g(x) = x − 3. Tentukan (f∘g)(x) dan (g∘f)(x), hitung (f∘g)(2), lalu tentukan (f∘g)⁻¹(x) dengan dua cara.

**Penyelesaian:**

**(f∘g)(x)** = f(g(x)) = f(x − 3) = 2(x − 3) + 1 = 2x − 6 + 1 = **2x − 5**

**(g∘f)(x)** = g(f(x)) = g(2x + 1) = (2x + 1) − 3 = **2x − 2**

Terlihat (f∘g)(x) ≠ (g∘f)(x) — bukti komposisi tidak komutatif.

**(f∘g)(2)** = 2(2) − 5 = 4 − 5 = **−1**

**Mencari (f∘g)⁻¹(x):**

Cara 1 — balik langsung: y = 2x − 5 → 2x = y + 5 → x = (y + 5)/2 → **(f∘g)⁻¹(x) = (x + 5)/2**

Cara 2 — gunakan rumus g⁻¹∘f⁻¹:
- f⁻¹(x) = (x − 1)/2 (dari y = 2x + 1 → x = (y − 1)/2)
- g⁻¹(x) = x + 3 (dari y = x − 3 → x = y + 3)

(g⁻¹∘f⁻¹)(x) = g⁻¹(f⁻¹(x)) = g⁻¹((x − 1)/2) = (x − 1)/2 + 3 = (x − 1 + 6)/2 = **(x + 5)/2**

Kedua cara menghasilkan jawaban yang sama — verifikasi solid yang membuktikan rumus bekerja dengan benar!

---

## 8. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Komposisi fungsi | (f∘g)(x) = f(g(x)) |
| Komposisi tiga fungsi | (f∘g∘h)(x) = f(g(h(x))) |
| Sifat asosiatif | (f∘g)∘h = f∘(g∘h) |
| Fungsi identitas | f∘I = I∘f = f, dengan I(x) = x |
| Tidak komutatif | Secara umum f∘g ≠ g∘f |
| Definisi invers | f(f⁻¹(x)) = x dan f⁻¹(f(x)) = x |
| Syarat keberadaan invers | Fungsi harus bijektif (injektif dan surjektif) |
| Invers fungsi linear | Jika f(x) = ax + b, maka f⁻¹(x) = (x − b)/a |
| Invers komposisi | (f∘g)⁻¹ = g⁻¹∘f⁻¹ |
| Operasi jumlah fungsi | (f + g)(x) = f(x) + g(x) |
| Operasi selisih fungsi | (f − g)(x) = f(x) − g(x) |
| Operasi hasil kali fungsi | (f · g)(x) = f(x) · g(x) |
| Operasi hasil bagi fungsi | (f / g)(x) = f(x) / g(x), g(x) ≠ 0 |

---

## Rangkuman Singkat

- **Fungsi** memetakan setiap anggota domain ke tepat satu anggota kodomain. Range adalah keluaran nyata yang dihasilkan — bisa lebih kecil dari kodomain.
- **Injektif**: setiap keluaran berasal dari satu masukan. **Surjektif**: setiap anggota kodomain punya pasangan. **Bijektif**: keduanya sekaligus — syarat mutlak agar invers ada.
- **Operasi aljabar fungsi** (jumlah, selisih, kali, bagi) menghasilkan fungsi baru dengan aturan langsung pada nilai-nilainya.
- **Komposisi (f∘g)(x) = f(g(x))**: kerjakan g dulu, hasilnya masuk ke f. Urutan dibaca dari kanan ke kiri — dan urutan ini **tidak bisa sembarangan ditukar** karena f∘g ≠ g∘f secara umum.
- **Fungsi invers f⁻¹** membalik proses f. Langkah: tulis y = f(x), selesaikan x dalam y, ganti y dengan x.
- **Invers komposisi** mengikuti aturan "sepatu-kaus kaki": (f∘g)⁻¹ = g⁻¹∘f⁻¹ — urutan selalu dibalik.

Selamat belajar! Setiap kali kamu menukar mata uang berlapis, mengenkripsi pesan, atau mengikuti proses produksi bertahap — ingatlah bahwa di baliknya bekerja komposisi dan invers fungsi yang baru saja kamu kuasai.
