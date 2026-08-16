---
source_slug: matematika-peluang-fase-e
label: "Matematika - Peluang (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Peluang

Halo! Pernahkah kamu bertanya-tanya: seberapa besar kemungkinan kamu menang undian di bazaar sekolah? Atau kenapa prakiraan cuaca sering berbunyi "peluang hujan 70%"? Bahkan ketika kamu memilih nomor antrian secara acak, ada matematika di baliknya!

Semua itu adalah **peluang** — cabang matematika yang mengukur "seberapa mungkin" sesuatu terjadi. Bab ini akan membawamu dari cara menghitung banyaknya pilihan, memilah permutasi dari kombinasi, hingga menghitung peluang kejadian-kejadian yang saling berkaitan. Kelihatannya banyak, tapi tenang — kita akan menjalaninya langkah demi langkah dengan contoh yang dekat dari kehidupan kamu. Siapkan pensilmu!

## Apa yang Akan Kamu Pelajari

- Cara menghitung banyak kemungkinan dengan aturan penjumlahan dan perkalian
- Apa itu faktorial, dan bagaimana menghitung permutasi (susunan berurutan)
- Cara menghitung kombinasi (pemilihan tanpa mempedulikan urutan)
- Cara menyusun ruang sampel dan mendaftar semua kemungkinan hasil
- Rumus peluang P(A) dan batas nilainya yang selalu antara 0 dan 1
- Cara mudah menghitung peluang "bukan A" dengan komplemen
- Peluang gabungan, kejadian saling lepas, saling bebas, dan bersyarat
- Cara menghitung frekuensi harapan — berapa kali sesuatu diperkirakan terjadi

---

## 1. Kaidah Pencacahan

Bayangkan kamu sedang bersiap-siap berangkat sekolah. Kamu punya 3 baju dan 4 celana. Berapa banyak kombinasi penampilan berbeda yang bisa kamu pakai? Apakah kamu harus mendaftar satu per satu? Tentu tidak — ada cara yang jauh lebih cepat.

**Kaidah pencacahan** adalah sekumpulan aturan untuk menghitung banyak kemungkinan tanpa harus mendaftarnya satu per satu. Ada dua aturan dasar yang perlu kamu hafal:

**Aturan penjumlahan** dipakai ketika kamu memilih *salah satu* dari beberapa pilihan yang terpisah. Jika suatu kejadian dapat terjadi dengan m cara *atau* n cara yang tidak tumpang tindih, maka total cara = **m + n**.

Contoh: kamu bisa naik bus *atau* naik kereta ke sekolah. Ada 3 rute bus dan 2 rute kereta. Banyak pilihan = 3 + 2 = **5 pilihan**.

**Aturan perkalian** dipakai ketika kamu melakukan beberapa tahap secara berurutan. Jika tahap pertama ada m cara *dan* tahap kedua ada n cara, maka total cara = **m × n**.

Contoh: kamu memilih baju (3 pilihan) *dan* celana (4 pilihan). Banyak pasangan = 3 × 4 = **12 pasangan**.

> **Tahukah kamu?** Kunci membedakan kedua aturan ini sangat mudah. Kata **"atau"** (pilihan yang berbeda, tidak sekaligus) → pakai **penjumlahan**. Kata **"dan"** (tahap berurutan, keduanya dilakukan) → pakai **perkalian**. Tertukar di sini adalah miskonsepsi paling umum di bab ini!

Dari kota A ke kota B ada 3 jalan, dan dari kota B ke kota C ada 4 jalan. Berapa banyak rute dari A ke C melewati B? Karena kamu melalui keduanya secara berurutan: 3 × 4 = **12 rute**.

---

## 2. Faktorial dan Permutasi

Sebelum masuk ke permutasi, ada satu operasi yang harus kamu kenali dulu: **faktorial**.

**Faktorial** dari bilangan bulat positif n (ditulis **n!**) adalah hasil kali semua bilangan asli dari 1 sampai n:

**n! = n × (n − 1) × (n − 2) × … × 2 × 1**

Dengan kesepakatan khusus: **0! = 1** (ini penting, jangan dilupakan!)

Contoh:
- 4! = 4 × 3 × 2 × 1 = **24**
- 5! = 5 × 4 × 3 × 2 × 1 = **120**
- 6! = 720

Faktorial menjadi fondasi untuk permutasi dan kombinasi.

**Permutasi** adalah cara menyusun sejumlah objek dengan **memperhatikan urutan**. "Memperhatikan urutan" artinya: A-B-C dianggap **berbeda** dari B-A-C. Banyak permutasi r objek yang dipilih dari n objek tersedia:

**nPr = n! / (n − r)!**

Permutasi cocok dipakai saat urutan membuat perbedaan — misalnya menyusun jabatan (ketua ≠ sekretaris), menyusun kode PIN, atau mengatur posisi tempat duduk.

> **Penting!** Kata kunci permutasi: *jabatan berbeda*, *urutan berbeda*, *posisi penting*. Kalau kata-kata ini muncul dalam soal, pikirkan permutasi.

### Contoh Soal 1

Dari 5 siswa akan dipilih 3 orang untuk menempati posisi **ketua**, **sekretaris**, dan **bendahara** OSIS. Berapa banyak susunan yang mungkin?

**Penyelesaian:**

Karena jabatan berbeda (ketua ≠ sekretaris ≠ bendahara), urutan penting — gunakan permutasi.

5P3 = 5! / (5 − 3)! = 5! / 2! = (5 × 4 × 3 × 2 × 1) / (2 × 1) = 120 / 2 = **60 susunan**.

Artinya ada 60 cara yang berbeda untuk mengisi ketiga jabatan tersebut dari 5 kandidat.

---

## 3. Kombinasi

Sekarang bayangkan skenario yang berbeda: dari 5 siswa yang sama, kamu memilih 3 orang sebagai **anggota panitia** — tanpa jabatan tertentu. Apakah jumlah caranya sama seperti sebelumnya?

Tidak! Karena kali ini urutan tidak penting. Memilih {Andi, Budi, Citra} sama saja dengan memilih {Citra, Andi, Budi} — ketiganya tetap anggota panitia yang sama.

Inilah yang disebut **kombinasi**: pemilihan objek **tanpa memperhatikan urutan**. Banyak kombinasi r objek dari n objek tersedia:

**nCr = n! / (r! × (n − r)!)**

Kombinasi cocok dipakai saat urutan tidak membuat perbedaan — misalnya memilih anggota tim, memilih kartu dari tumpukan, atau memilih sampel dari populasi.

> **Tahukah kamu?** Untuk soal yang sama (pilih 3 dari 5), permutasi memberi 60 cara sedangkan kombinasi hanya memberi 10 cara. Perbedaannya adalah faktor r! = 3! = 6, karena setiap kelompok 3 orang bisa disusun dalam 6 urutan berbeda. Secara umum, **nPr = nCr × r!**, jadi permutasi selalu ≥ kombinasi.

### Contoh Soal 2

Dari 8 pemain sepak bola akan dipilih 2 orang sebagai **perwakilan** yang menemui pelatih. Berapa banyak cara pemilihannya?

**Penyelesaian:**

Keduanya sama-sama perwakilan (tidak ada jabatan berbeda), urutan tidak penting — gunakan kombinasi.

8C2 = 8! / (2! × 6!) = (8 × 7) / (2 × 1) = 56 / 2 = **28 cara**.

Coba bayangkan jika ini adalah permutasi: 8P2 = 8 × 7 = 56 cara — tepat dua kali lipat, karena setiap pasang bisa dipertukarkan (AB atau BA).

---

## 4. Ruang Sampel dan Kejadian

Sekarang kita masuk ke jantung bab ini: menghitung **peluang**. Sebelum menghitung peluang, kamu perlu tahu terlebih dahulu apa saja hasil yang mungkin muncul.

Beberapa istilah penting:

- **Percobaan** adalah kegiatan yang hasilnya tidak bisa dipastikan sebelumnya. Contoh: melempar dadu, mengambil kartu, memilih angka acak.
- **Ruang sampel (S)** adalah himpunan **semua** hasil yang mungkin dari suatu percobaan.
- **Titik sampel** adalah setiap anggota dari ruang sampel.
- **Kejadian (A)** adalah himpunan bagian dari ruang sampel — kumpulan hasil yang kita minati.

Pada pelemparan satu dadu enam sisi: S = {1, 2, 3, 4, 5, 6}, sehingga **n(S) = 6**. Kejadian "muncul angka genap" adalah A = {2, 4, 6} dengan n(A) = 3.

Untuk percobaan dua tahap, kamu bisa menyusun ruang sampel dengan **diagram pohon** atau **tabel**. Contoh: dua koin dilempar bersamaan. Masing-masing koin bisa keluar Angka (A) atau Gambar (G), sehingga:

S = {(A,A), (A,G), (G,A), (G,G)} → n(S) = 2 × 2 = **4**

> **Penting!** Saat percobaan terdiri dari dua tahap, kamu bisa langsung menghitung n(S) dengan **aturan perkalian** tanpa harus mendaftar satu per satu. Untuk dua dadu: n(S) = 6 × 6 = 36. Untuk satu dadu dan satu koin: n(S) = 6 × 2 = 12.

---

## 5. Peluang Suatu Kejadian

Setelah ruang sampel tersusun, menghitung peluang menjadi mudah. Jika setiap titik sampel memiliki peluang yang sama untuk muncul (kondisi ideal ini disebut **ruang sampel seragam**), maka:

**P(A) = n(A) / n(S)**

dengan n(A) = banyak hasil yang sesuai kejadian A, dan n(S) = banyak seluruh hasil yang mungkin.

Nilai peluang **selalu** memenuhi: **0 ≤ P(A) ≤ 1**

- Jika P(A) = 0, kejadian A **mustahil** terjadi (tidak ada hasil yang memenuhi).
- Jika P(A) = 1, kejadian A **pasti** terjadi (semua hasil memenuhi).
- Semakin mendekati 1, semakin besar kemungkinan A terjadi.

Peluang juga bisa dinyatakan dalam persen: P(A) = 0,7 berarti "70% kemungkinan terjadi".

> **Tahukah kamu?** Prakiraan cuaca "peluang hujan 70%" itu artinya dari 100 hari dengan kondisi cuaca seperti hari ini, diperkirakan 70 hari akan terjadi hujan. Meteorolog menghitung ini dari data historis dan model atmosfer — bukan menebak-nebak!

### Contoh Soal 3

Dua dadu dilempar bersamaan. Tentukan peluang jumlah kedua mata dadu sama dengan 7.

**Penyelesaian:**

n(S) = 6 × 6 = **36**.

Pasangan yang berjumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → n(A) = **6**.

P(A) = n(A) / n(S) = 6/36 = **1/6 ≈ 0,167 (sekitar 16,7%)**.

Menarik! Jumlah 7 adalah jumlah yang paling sering muncul saat dua dadu dilempar — lebih banyak kemungkinannya daripada jumlah 2, 3, 11, atau 12. Itulah mengapa angka 7 sering disebut "angka keberuntungan" dalam banyak permainan dadu.

---

## 6. Peluang Komplemen

Seringkali, menghitung peluang kejadian "yang tidak kamu inginkan" justru lebih mudah daripada menghitung yang kamu inginkan. Nah, di sinilah **komplemen** berguna.

**Komplemen** dari kejadian A (ditulis Aᶜ atau A') adalah kejadian "A tidak terjadi". Karena A dan Aᶜ bersama-sama mencakup **seluruh** ruang sampel, jumlah peluangnya pasti 1:

**P(A) + P(Aᶜ) = 1**, sehingga **P(Aᶜ) = 1 − P(A)**

Rumus ini sangat berguna untuk soal-soal seperti "peluang minimal satu…" atau "peluang tidak semua…" — karena menghitung komplemennya (yaitu "tidak ada sama sekali") biasanya jauh lebih singkat.

### Contoh Soal 4

Pada pelemparan satu dadu, tentukan peluang **tidak** muncul mata dadu 6.

**Penyelesaian:**

Pertama hitung peluang munculnya angka 6:
P(muncul 6) = 1/6

Lalu gunakan rumus komplemen:
P(tidak muncul 6) = 1 − P(muncul 6) = 1 − 1/6 = **5/6 ≈ 0,833 (sekitar 83,3%)**.

Cara langsung juga bisa: A' = {1, 2, 3, 4, 5}, n(A') = 5, P(A') = 5/6. Hasilnya sama!

> **Penting!** Komplemen tidak hanya untuk soal sederhana. Saat soal berbunyi "peluang **minimal** satu dari n percobaan berhasil", hampir selalu lebih mudah menghitung peluang "tidak satu pun berhasil" (komplemennya), lalu kurangi dari 1.

---

## 7. Peluang Kejadian Majemuk

Bagaimana kalau ada **dua kejadian sekaligus** yang ingin kamu hitung? Inilah yang disebut **kejadian majemuk**. Ada beberapa jenis yang penting untuk kamu kuasai.

### Peluang Gabungan (A atau B)

Peluang bahwa kejadian A **atau** kejadian B terjadi (atau keduanya):

**P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**

Kita kurangkan P(A ∩ B) karena bagian yang tumpang tindih (A dan B terjadi bersamaan) sudah terhitung dua kali di P(A) + P(B).

### Kejadian Saling Lepas

Dua kejadian **saling lepas** jika keduanya tidak mungkin terjadi bersamaan, artinya A ∩ B = ∅ sehingga P(A ∩ B) = 0. Rumus gabungannya menjadi lebih sederhana:

**P(A ∪ B) = P(A) + P(B)**

Contoh: pada pelemparan satu dadu, kejadian "muncul angka 2" dan "muncul angka 5" adalah saling lepas — tidak mungkin keduanya muncul sekaligus dalam satu lemparan.

### Kejadian Saling Bebas

Dua kejadian **saling bebas** jika terjadinya satu kejadian **tidak memengaruhi** peluang kejadian lainnya. Rumus peluang irisannya:

**P(A ∩ B) = P(A) × P(B)**

Contoh: melempar koin dan melempar dadu adalah saling bebas — hasil koin tidak memengaruhi hasil dadu sama sekali.

### Peluang Bersyarat

**Peluang bersyarat** P(A|B) adalah peluang kejadian A terjadi, **dengan syarat** kejadian B sudah diketahui terjadi:

**P(A | B) = P(A ∩ B) / P(B)**

Ini penting saat konteks sudah membatasi ruang sampel. Misalnya: "Diketahui kartu yang terambil berwarna merah — berapa peluangnya itu kartu hati?"

> **Tahukah kamu?** Peluang bersyarat menjadi fondasi penting di dunia nyata. Dokter menggunakannya untuk menghitung "seberapa besar peluang pasien benar-benar sakit, jika hasil tesnya positif?" — ini disebut Teorema Bayes, salah satu konsep paling berpengaruh dalam statistik dan kecerdasan buatan.

### Contoh Soal 5

Sebuah kartu diambil dari satu set kartu remi lengkap (52 kartu). Tentukan peluang terambil kartu **As** atau kartu **hati**.

**Penyelesaian:**

- P(As) = 4/52 — ada 4 kartu As (♠ ♥ ♦ ♣)
- P(hati) = 13/52 — ada 13 kartu hati
- P(As ∩ hati) = 1/52 — ada 1 kartu yang sekaligus As dan hati (As ♥)

Gunakan rumus gabungan (bukan saling lepas karena bisa terjadi bersamaan):

P(As ∪ hati) = 4/52 + 13/52 − 1/52 = 16/52 = **4/13 ≈ 0,308 (sekitar 30,8%)**.

Tanpa pengurangan, kita akan menghitung As hati dua kali — sekali dari kelompok As, sekali lagi dari kelompok hati. Pengurangan P(A ∩ B) adalah koreksi untuk menghindari penghitungan ganda itu.

---

## 8. Frekuensi Harapan

Setelah tahu peluang suatu kejadian, kamu bisa memperkirakan **berapa kali kejadian itu akan muncul** jika percobaan dilakukan sebanyak N kali. Inilah yang disebut **frekuensi harapan**:

**Fh(A) = P(A) × N**

Perlu diingat: frekuensi harapan adalah **perkiraan**, bukan kepastian. Jika kamu melempar dadu 60 kali, frekuensi harapan muncul angka 1 adalah 10 kali — tetapi kenyataannya mungkin 8 kali, mungkin 13 kali. Makin banyak percobaan, makin mendekati nilai harapannya (hukum bilangan besar).

Frekuensi harapan sangat berguna dalam dunia nyata: perusahaan asuransi menggunakannya untuk memperkirakan berapa klaim yang akan masuk per tahun; pabrik menggunakannya untuk memprediksi berapa produk yang akan cacat; dan dokter menggunakannya untuk memperkirakan berapa pasien yang merespons suatu pengobatan.

> **Penting!** Frekuensi harapan tidak harus bilangan bulat. Kalau hasilnya, misalnya, 7,5 — itu artinya "rata-ratanya sekitar 7 sampai 8 kali". Jangan tergoda membulatkan paksa sebelum menjawab soal, kecuali konteks memang mensyaratkan bilangan bulat.

### Contoh Soal 6

Sebuah dadu dilempar sebanyak **120 kali**. Tentukan frekuensi harapan muncul mata dadu **genap**.

**Penyelesaian:**

Tentukan dulu peluang kejadiannya:
- Kejadian genap: A = {2, 4, 6}, sehingga n(A) = 3
- P(A) = n(A)/n(S) = 3/6 = **1/2**

Lalu hitung frekuensi harapan:
Fh(A) = P(A) × N = 1/2 × 120 = **60 kali**.

Artinya, dari 120 lemparan, diharapkan sekitar 60 kali akan muncul angka genap — masuk akal, karena tepat setengah sisi dadu adalah genap!

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Aturan penjumlahan | total = m + n (pilihan "atau", terpisah) |
| Aturan perkalian | total = m × n (tahap berurutan "dan") |
| Faktorial | n! = n × (n−1) × … × 2 × 1 ; 0! = 1 |
| Permutasi (urutan penting) | nPr = n! / (n − r)! |
| Kombinasi (urutan tidak penting) | nCr = n! / (r! × (n − r)!) |
| Hubungan P dan C | nPr = nCr × r! |
| Peluang kejadian | P(A) = n(A) / n(S) |
| Batas nilai peluang | 0 ≤ P(A) ≤ 1 |
| Peluang komplemen | P(Aᶜ) = 1 − P(A) |
| Peluang gabungan | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Saling lepas (A ∩ B = ∅) | P(A ∪ B) = P(A) + P(B) |
| Saling bebas | P(A ∩ B) = P(A) × P(B) |
| Peluang bersyarat | P(A \| B) = P(A ∩ B) / P(B) |
| Frekuensi harapan | Fh(A) = P(A) × N |

---

## Rangkuman Singkat

- **Kaidah pencacahan** membantumu menghitung banyak kemungkinan tanpa mendaftar satu per satu: gunakan **penjumlahan** untuk pilihan "atau" yang terpisah, dan **perkalian** untuk tahap berurutan "dan".
- **Permutasi** (nPr) menghitung susunan berurutan — pakai saat jabatan atau posisi berbeda. **Kombinasi** (nCr) menghitung pemilihan tanpa urutan — pakai saat semua anggota setara. nPr selalu lebih besar dari atau sama dengan nCr.
- **Ruang sampel (S)** memuat semua hasil yang mungkin. **Kejadian (A)** adalah himpunan bagian dari S yang kamu minati.
- **Peluang P(A) = n(A)/n(S)** selalu bernilai antara 0 (mustahil) dan 1 (pasti).
- **Komplemen**: P(Aᶜ) = 1 − P(A). Berguna saat menghitung "bukan A" atau "minimal satu" lebih mudah daripada langsung menghitung A.
- **Kejadian majemuk**: gabungan P(A ∪ B) dikurangi irisan yang terhitung dua kali. Saling lepas menyederhanakan menjadi jumlah biasa; saling bebas berarti P(A ∩ B) = P(A) × P(B).
- **Frekuensi harapan** Fh = P(A) × N adalah perkiraan berapa kali kejadian muncul dari N percobaan.

Selamat belajar! Setiap kali kamu melihat undian, melempar dadu, memilih tim, atau membaca prakiraan cuaca — ingatlah bahwa di balik semua itu tersimpan matematika peluang yang baru saja kamu kuasai.
