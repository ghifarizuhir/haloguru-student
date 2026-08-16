---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 2
part_title: Metode Substitusi - Teknik & Strategi Pemilihan
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 2: Metode Substitusi - Teknik & Strategi Pemilihan"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Metode Substitusi - Teknik & Strategi Pemilihan

## Tujuan Bagian

- Memahami **logika dasar substitusi**: mengapa mengganti variabel membuat soal lebih mudah.
- Mengidentifikasi **persamaan mana yang dipilih lebih dulu** dan variabel mana yang dinyatakan — bukan sekadar "asal pilih".
- Menjalankan substitusi dengan presisi, menghindari kesalahan tanda dan manipulasi aljabar.
- Menentukan kapan substitusi paling efisien dibanding metode lain.

## Konsep Mendalam

Metode substitusi adalah teknik yang paling intuitif dari semua metode penyelesaian SPLDV. Idenya sederhana: **nyatakan satu variabel dalam bentuk variabel lain, lalu gantikan** ke persamaan kedua. Begitu satu variabel "hilang", persamaan yang tersisa hanya punya satu variabel — dan itu bisa diselesaikan langsung.

**Kenapa ini bekerja?** Karena dua persamaan dalam SPLDV harus dipenuhi *bersamaan*. Jika kamu tahu bahwa dari persamaan pertama berlaku y = 7 − x (misalnya), maka di persamaan kedua, y yang sama harus sama-sama bernilai 7 − x. Menggantikan (mensubstitusi) y dengan 7 − x di persamaan kedua menghasilkan persamaan baru yang hanya memuat x — dan nilai x yang kamu temukan otomatis memenuhi kedua persamaan.

**Strategi Pemilihan Persamaan dan Variabel:**

Pertanyaan pertama yang harus kamu jawab: *persamaan mana yang dipilih dan variabel mana yang dinyatakan?* Aturan praktisnya:

1. Pilih persamaan yang koefisien salah satu variabelnya adalah **1 atau −1**. Kenapa? Karena kamu tidak perlu membagi dengan bilangan lain — cukup pindahkan suku-suku lainnya.
2. Jika tidak ada koefisien 1 atau −1, pilih persamaan dengan koefisien **terkecil** agar hasilnya tidak melibatkan pecahan yang rumit.
3. Jika semua koefisien sama besar, pilih variabel yang hasilnya paling sederhana (lebih sedikit suku).

Misalnya dalam 2x + y = 8 dan 3x − 2y = 5, jelas pilih nyatakan y dari persamaan pertama (koefisien y adalah 1): y = 8 − 2x. Jauh lebih mudah daripada menyatakan x dari persamaan pertama (x = (8 − y)/2) yang langsung melibatkan pecahan.

## Contoh Bertingkat

**Contoh 1 (Mudah): Substitusi Langsung**

Selesaikan SPLDV: 3x + y = 10 dan 2x − y = 5.

*Pembahasan:*

Dari persamaan pertama, koefisien y adalah 1, jadi nyatakan y:
y = 10 − 3x

Substitusikan ke persamaan kedua:
2x − (10 − 3x) = 5
2x − 10 + 3x = 5
5x = 15
x = 3

Substitusikan x = 3 ke y = 10 − 3x:
y = 10 − 3(3) = 10 − 9 = 1

Verifikasi: 3(3) + 1 = 10 ✓ ; 2(3) − 1 = 5 ✓

Jadi solusinya adalah **(x, y) = (3, 1)**.

---

**Contoh 2 (Menengah): Kedua Koefisien Bukan 1**

Selesaikan SPLDV: 2x + 3y = 12 dan 4x − 5y = 2.

*Pembahasan:*

Tidak ada koefisien 1. Koefisien terkecil adalah 2 (pada x di persamaan pertama). Nyatakan x:
2x = 12 − 3y
x = (12 − 3y)/2

Substitusikan ke persamaan kedua:
4 × ((12 − 3y)/2) − 5y = 2
2(12 − 3y) − 5y = 2
24 − 6y − 5y = 2
24 − 11y = 2
−11y = −22
y = 2

Substitusikan y = 2 ke x = (12 − 3y)/2:
x = (12 − 6)/2 = 6/2 = 3

Verifikasi: 2(3) + 3(2) = 6 + 6 = 12 ✓ ; 4(3) − 5(2) = 12 − 10 = 2 ✓

Jadi solusinya adalah **(x, y) = (3, 2)**.

Perhatikan: karena koefisien x di persamaan pertama lebih kecil dari koefisien lainnya, hasil x = (12 − 3y)/2 masih cukup sederhana. Coba bayangkan jika kamu menyatakan y dari persamaan pertama: y = (12 − 2x)/3 — tetap bisa, tapi sedikit lebih repot dengan pecahan.

---

**Contoh 3 (Menantang/HOTS): Substitusi dengan Pecahan**

Selesaikan SPLDV: 3x + 2y = 8 dan 5x − 3y = 7.

*Pembahasan:*

Tidak ada koefisien 1. Semua koefisien adalah bilangan prima (2, 3, 5). Pilih variabel dengan koefisien terkecil: nyatakan y dari persamaan pertama (koefisien 2 pada y):
2y = 8 − 3x
y = (8 − 3x)/2

Substitusikan ke persamaan kedua:
5x − 3((8 − 3x)/2) = 7
5x − (24 − 9x)/2 = 7
(10x − (24 − 9x))/2 = 7
10x − 24 + 9x = 14
19x = 38
x = 2

Substitusikan x = 2 ke y = (8 − 3x)/2:
y = (8 − 6)/2 = 2/2 = 1

Verifikasi: 3(2) + 2(1) = 6 + 2 = 8 ✓ ; 5(2) − 3(1) = 10 − 3 = 7 ✓

Jadi solusinya adalah **(x, y) = (2, 1)**.

**Pertanyaan refleksi:** Apakah menyatakan y dari persamaan kedua (koefisien 3) lebih baik? 3y = 5x − 7 → y = (5x − 7)/3. Ini bekerja juga, tapi pembilangnya mengandung 5x − 7, yang ketika disubstitusi ke persamaan pertama, hasilnya tetap bisa. Coba kerjakan sendiri untuk perbandingan!

## Miskonsepsi Umum

- ❌ **"Setelah substitusi, kalau dapat 0 = 0, berarti x = 0."** → ✅ 0 = 0 berarti sistem memiliki tak hingga solusi (kedua persamaan identik). Itu bukan berarti x = 0. Jika SPLDV konsisten dependent, semua pasangan (x, y) yang memenuhi salah satu persamaan adalah solusi.

- ❌ **"Pilih persamaan pertama, selalu nyatakan x."** → ✅ Kamu bebas memilih persamaan mana pun dan variabel mana pun. Bedanya hanya tingkat kerumitan. Pilih yang paling efisien: cari koefisien 1 atau −1.

- ❌ **"Kalau ada pecahan di jawaban, pasti salah."** → ✅ Pecahan adalah jawaban yang sah. Contoh: 2x + y = 5 dan 3x + y = 7 menghasilkan x = 2 dan y = 1 — tidak selalu pecahan, tapi jika ketemu pecahan, periksa ulang perhitunganmu, bukan langsung anggap salah.

## Koneksi & Aplikasi

Metode substitusi adalah fondasi untuk banyak teknik matematika lanjutan:
- **Sistem tiga variabel (SPLTV)**: substitusi tetap menjadi langkah akhir setelah eliminasi.
- **Persamaan non-linear**: substitusi dipakai untuk menyelesaikan sistem dengan campuran linear dan kuadrat.
- **Turunan dan integral**: teknik substitusi di kalkulus (substitusi u) memiliki semangat yang sama: mengganti ekspresi rumit dengan variabel sementara.

**Aplikasi dunia nyata:**
- **Perencanaan nutrisi**: seorang ahli gizi menentukan jumlah dua jenis bahan makanan yang diperlukan untuk mencapai target kalori dan protein tertentu.
- **Ekonomi**: mencari titik impas (break-even) antara biaya produksi dan pendapatan.
- **Campuran kimia**: menentukan volume dua larutan dengan konsentrasi berbeda untuk mendapatkan konsentrasi campuran yang diinginkan.

## Latihan Mandiri

1. Selesaikan SPLDV dengan substitusi: x + 2y = 7 dan 2x − y = 4.

2. Selesaikan SPLDV: 4x + y = 13 dan 3x + 2y = 11. Petunjuk: nyatakan y dari persamaan pertama.

3. Selesaikan SPLDV: 2x + 5y = 19 dan 3x − 4y = −6.

4. Sebuah toko menjual pensil dan buku. Harga 3 pensil dan 2 buku adalah Rp11.000. Harga 2 pensil dan 3 buku adalah Rp9.000. Gunakan substitusi untuk menentukan harga masing-masing per buah.

5. Tanpa menyelesaikan, tentukan persamaan mana yang kamu pilih untuk menyatakan variabel pertama, dan variabel mana, dari SPLDV: 5x − 2y = 10 dan 3x + 7y = 14. Jelaskan alasanmu.

## Kunci Jawaban

1. **x + 2y = 7 dan 2x − y = 4**
   - Nyatakan x dari persamaan 1: x = 7 − 2y.
   - Substitusi: 2(7 − 2y) − y = 4 → 14 − 4y − y = 4 → −5y = −10 → y = 2.
   - x = 7 − 2(2) = 3.
   - Solusi: **(3, 2)**.

2. **4x + y = 13 dan 3x + 2y = 11**
   - Nyatakan y: y = 13 − 4x.
   - Substitusi: 3x + 2(13 − 4x) = 11 → 3x + 26 − 8x = 11 → −5x = −15 → x = 3.
   - y = 13 − 4(3) = 1.
   - Solusi: **(3, 1)**.

3. **2x + 5y = 19 dan 3x − 4y = −6**
   - Nyatakan x dari persamaan 1: x = (19 − 5y)/2.
   - Substitusi: 3((19 − 5y)/2) − 4y = −6 → kalikan 2: 3(19 − 5y) − 8y = −12 → 57 − 15y − 8y = −12 → −23y = −69 → y = 3.
   - x = (19 − 15)/2 = 2.
   - Solusi: **(2, 3)**.

4. **Harga pensil dan buku**
   - Misal pensil = p, buku = b. Maka 3p + 2b = 11, 2p + 3b = 9 (dalam ribuan).
   - Nyatakan p dari persamaan 1: p = (11 − 2b)/3.
   - Substitusi: 2((11 − 2b)/3) + 3b = 9 → kalikan 3: 2(11 − 2b) + 9b = 27 → 22 − 4b + 9b = 27 → 5b = 5 → b = 1.
   - p = (11 − 2)/3 = 3.
   - Jadi harga pensil Rp3.000/buah dan buku Rp1.000/buah.

5. **Strategi pemilihan**
   - Persamaan 1: 5x − 2y = 10. Koefisien terkecil −2 pada y.
   - Persamaan 2: 3x + 7y = 14. Koefisien terkecil 3 pada x.
   - Paling efisien: nyatakan y dari persamaan 1: y = (5x − 10)/2. Koefisien y di persamaan 1 adalah −2 (nilai absolut 2), terkecil di antara semua koefisien.

## Rangkuman

- Metode substitusi bekerja dengan menyatakan satu variabel dalam variabel lain, lalu menggantikannya ke persamaan kedua.
- Efisiensi substitusi sangat tergantung pada **pemilihan persamaan dan variabel**: cari koefisien 1 atau −1, atau setidaknya koefisien terkecil.
- Langkah-langkah: pilih persamaan → nyatakan variabel → substitusi → selesaikan → substitusi balik → verifikasi.
- Metode ini paling unggul ketika salah satu koefisien adalah 1. Jika semua koefisien besar, pertimbangkan metode eliminasi.
- Kesalahan umum: lupa mendistribusikan tanda negatif saat substitusi, dan kesalahan operasi pecahan.
