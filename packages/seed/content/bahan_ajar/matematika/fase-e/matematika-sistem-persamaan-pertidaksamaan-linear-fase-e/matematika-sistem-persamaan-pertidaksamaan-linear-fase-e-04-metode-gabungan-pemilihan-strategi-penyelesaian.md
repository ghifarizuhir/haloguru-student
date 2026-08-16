---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 4
part_title: Metode Gabungan & Pemilihan Strategi Penyelesaian
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 4: Metode Gabungan & Pemilihan Strategi Penyelesaian"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Metode Gabungan & Pemilihan Strategi Penyelesaian

## Tujuan Bagian

- Memahami **metode gabungan** sebagai kombinasi strategis dari eliminasi dan substitusi.
- Memilih metode yang **paling efisien** untuk SPLDV tertentu (substitusi, eliminasi, atau gabungan).
- Menganalisis soal dan memutuskan strategi tanpa terburu-buru.
- Mengatasi kasus "hybrid" yang memerlukan fleksibilitas antar metode.

## Konsep Mendalam

Metode gabungan — disebut juga metode **eliminasi-substitusi** — adalah perpaduan cerdas: gunakan eliminasi untuk menemukan nilai satu variabel dengan cepat, lalu gunakan substitusi untuk mendapatkan variabel sisanya.

**Kenapa metode ini begitu populer?** Karena ia mengambil kelebihan dari masing-masing metode:
- **Eliminasi** cepat menghilangkan satu variabel tanpa perlu repot memilih-milih persamaan.
- **Substitusi** sederhana untuk langkah akhir — cukup masukkan nilai yang sudah diketahui.

Metode gabungan adalah metode yang paling sering dipakai di soal-soal ulangan dan ujian karena efisien dan minim risiko kesalahan aljabar dibanding substitusi murni.

**Kapan Menggunakan Metode Apa?**

Ini dia panduan memilih strategi:

| Situasi | Metode Terbaik | Alasan |
| --- | --- | --- |
| Ada koefisien 1 | **Substitusi** | Langsung nyatakan, tanpa repot mengali |
| Koefisien berlawanan atau sama | **Eliminasi** | Bisa jumlah/kurang langsung |
| Koefisien besar dan tidak ada yang sama | **Gabungan** | Eliminasi untuk dapat satu nilai, substitusi untuk sisanya |
| Sistem tiga variabel (SPLTV) | **Gabungan** | Eliminasi bertahap, lalu substitusi |

Poin penting: **tidak ada metode yang "paling benar"** . Yang ada adalah metode yang paling efisien untuk soal tertentu. Semakin sering kamu berlatih, semakin tajam instingmu dalam memilih.

## Contoh Bertingkat

**Contoh 1 (Mudah): Gabungan Sederhana**

Selesaikan SPLDV: 2x + 3y = 12 dan 4x − y = 10.

*Pembahasan:*

**Langkah 1 — Eliminasi:** pilih variabel yang paling mudah dihilangkan. Koefisien y adalah +3 dan −1. Kalikan persamaan 2 dengan 3 agar koefisien y menjadi −3:
- 3 × (4x − y) = 3 × 10 → 12x − 3y = 30

Sekarang koefisien y adalah +3 dan −3 (berlawanan). Jumlahkan:
(2x + 3y) + (12x − 3y) = 12 + 30
14x = 42
x = 3

**Langkah 2 — Substitusi:** masukkan x = 3 ke persamaan yang paling sederhana (persamaan 2):
4(3) − y = 10
12 − y = 10
−y = −2
y = 2

Jadi solusinya adalah **(x, y) = (3, 2)**.

Perhatikan: kita memakai eliminasi untuk x (karena koefisien y mudah disamakan), lalu substitusi untuk y. Cepat dan rapi.

---

**Contoh 2 (Menengah): Gabungan dengan Pengalian**

Selesaikan SPLDV: 3x + 4y = 23 dan 2x + 5y = 20.

*Pembahasan:*

**Langkah 1 — Eliminasi x:** koefisien x adalah 3 dan 2 (KPK = 6). Kalikan persamaan 1 dengan 2, persamaan 2 dengan 3:
- 2 × (3x + 4y) = 2 × 23 → 6x + 8y = 46
- 3 × (2x + 5y) = 3 × 20 → 6x + 15y = 60

Koefisien x sama (+6 dan +6). Kurangkan:
(6x + 8y) − (6x + 15y) = 46 − 60
−7y = −14
y = 2

**Langkah 2 — Substitusi:** masukkan y = 2 ke persamaan awal yang paling sederhana (persamaan 2):
2x + 5(2) = 20
2x + 10 = 20
2x = 10
x = 5

Jadi solusinya adalah **(x, y) = (5, 2)**.

Verifikasi: 3(5) + 4(2) = 15 + 8 = 23 ✓ ; 2(5) + 5(2) = 10 + 10 = 20 ✓

---

**Contoh 3 (Menantang/HOTS): Soal Cerita — Memilih Strategi**

Sebuah kafe menjual dua paket menu. Paket A: 2 kopi dan 3 kue = Rp62.000. Paket B: 3 kopi dan 2 kue = Rp58.000. Berapa harga secangkir kopi dan sebuah kue?

*Pembahasan:*

Misalkan harga kopi = x dan kue = y (dalam ribuan rupiah).

Model SPLDV:
- 2x + 3y = 62
- 3x + 2y = 58

**Pilih strategi.** Koefisien x adalah 2 dan 3; koefisien y adalah 3 dan 2 — keduanya simetris. Mari gunakan gabungan.

**Langkah 1 — Eliminasi x:** KPK dari 2 dan 3 adalah 6. Kalikan persamaan 1 dengan 3, persamaan 2 dengan 2:
- 3 × (2x + 3y) = 3 × 62 → 6x + 9y = 186
- 2 × (3x + 2y) = 2 × 58 → 6x + 4y = 116

Kurangkan (koefisien x sama):
(6x + 9y) − (6x + 4y) = 186 − 116
5y = 70
y = 14

**Langkah 2 — Substitusi:** y = 14 ke persamaan 1:
2x + 3(14) = 62
2x + 42 = 62
2x = 20
x = 10

Verifikasi: 2(10) + 3(14) = 20 + 42 = 62 ✓ ; 3(10) + 2(14) = 30 + 28 = 58 ✓

Jadi harga kopi adalah **Rp10.000/cangkir** dan kue **Rp14.000/buah**.

**Refleksi strategi:** Apakah substitusi murni juga bisa? Tentu, tapi akan melibatkan pecahan. Eliminasi murni? Bisa juga, tapi perlu dua kali eliminasi. Gabungan adalah jalan tengah yang paling efisien.

## Miskonsepsi Umum

- ❌ **"Metode gabungan = eliminasi dulu, baru substitusi. Itu saja."** → ✅ Urutan bisa dibalik: substitusi dulu untuk satu variabel, lalu eliminasi untuk yang lain, atau bahkan eliminasi dua kali (seperti contoh 3 di file eliminasi). Intinya adalah fleksibilitas, bukan urutan kaku.

- ❌ **"Kalau pakai gabungan, berarti saya lemah di substitusi dan eliminasi murni."** → ✅ Justru sebaliknya. Gabungan menunjukkan kamu menguasai kedua teknik dan bisa memilih yang terbaik di setiap langkah.

- ❌ **"Saya harus pakai metode yang sama untuk semua soal."** → ✅ Setiap soal punya karakteristik berbeda. Fleksibilitas adalah kunci. Soal dengan koefisien 1 minta disubstitusi; soal dengan koefisien simetris minta dieliminasi.

## Koneksi & Aplikasi

Metode gabungan mengajarkan sebuah prinsip hidup yang berguna di luar matematika: **gunakan alat yang tepat untuk setiap bagian masalah**. Jangan kaku pada satu cara.

**Aplikasi dunia nyata:**
- **Bisnis**: dalam analisis break-even, kamu punya biaya tetap dan variabel. Eliminasi membantu menghilangkan satu komponen, substitusi menghitung sisanya.
- **Fisika**: dalam rangkaian listrik, hukum Kirchhoff menghasilkan sistem persamaan. Metode gabungan dipakai untuk menentukan arus di setiap cabang.
- **Logistik**: menentukan jumlah optimal dua jenis barang dalam sebuah kontainer dengan batasan volume dan berat.

## Latihan Mandiri

1. Selesaikan dengan metode gabungan: x + 2y = 9 dan 3x − y = 6.

2. Selesaikan dengan metode gabungan: 4x + 5y = 34 dan 2x − 3y = 6.

3. Selesaikan dengan metode gabungan: 7x − 2y = 24 dan 3x + 4y = 20.

4. Di sebuah toko alat tulis, harga 4 buku tulis dan 3 pulpen adalah Rp38.000. Harga 2 buku tulis dan 5 pulpen adalah Rp26.000. Tentukan harga sebuah buku tulis dan sebuah pulpen dengan metode gabungan.

5. Analisis: manakah metode yang paling efisien untuk SPLDV berikut? Jelaskan. (a) 5x + y = 17 dan 2x + 3y = 12. (b) 6x + 3y = 15 dan 4x + 3y = 11.

## Kunci Jawaban

1. **x + 2y = 9 dan 3x − y = 6**
   - Eliminasi y: kalikan persamaan 2 dengan 2: 6x − 2y = 12. Jumlahkan dengan persamaan 1: 7x = 21 → x = 3.
   - Substitusi: 3 + 2y = 9 → y = 3.
   - Solusi: **(3, 3)**.

2. **4x + 5y = 34 dan 2x − 3y = 6**
   - Eliminasi x: kalikan persamaan 2 dengan 2: 4x − 6y = 12. Kurangkan dari persamaan 1: (4x + 5y) − (4x − 6y) = 34 − 12 → 11y = 22 → y = 2.
   - Substitusi: 4x + 5(2) = 34 → 4x = 24 → x = 6.
   - Solusi: **(6, 2)**.

3. **7x − 2y = 24 dan 3x + 4y = 20**
   - Eliminasi y: kalikan persamaan 1 dengan 2: 14x − 4y = 48. Jumlahkan dengan persamaan 2: 17x = 68 → x = 4.
   - Substitusi: 7(4) − 2y = 24 → 28 − 2y = 24 → y = 2.
   - Solusi: **(4, 2)**.

4. **Buku dan pulpen**
   - Misal buku = b, pulpen = p. Maka 4b + 3p = 38, 2b + 5p = 26.
   - Eliminasi b: kalikan persamaan 2 dengan 2: 4b + 10p = 52. Kurangkan dari persamaan 1: (4b + 3p) − (4b + 10p) = 38 − 52 → −7p = −14 → p = 2.
   - Substitusi: 4b + 3(2) = 38 → 4b = 32 → b = 8.
   - Jadi buku Rp8.000, pulpen Rp2.000.

5. **Analisis strategi**
   - (a) 5x + y = 17 dan 2x + 3y = 12: koefisien y di persamaan 1 adalah 1 → **substitusi** paling efisien. Nyatakan y = 17 − 5x, substitusi ke persamaan 2.
   - (b) 6x + 3y = 15 dan 4x + 3y = 11: koefisien y sama (+3 dan +3) → **eliminasi** paling efisien. Kurangkan langsung: 2x = 4 → x = 2.

## Rangkuman

- Metode gabungan memadukan eliminasi (untuk langkah awal) dan substitusi (untuk langkah akhir).
- Keunggulan utamanya: fleksibel dan efisien untuk hampir semua jenis SPLDV.
- Panduan memilih metode: koefisien 1 → substitusi; koefisien sama/berlawanan → eliminasi; koefisien besar dan bervariasi → gabungan.
- Metode gabungan adalah teknik yang paling direkomendasikan untuk ujian karena mengurangi risiko kesalahan aljabar.
- Tidak ada metode yang "paling benar" — hanya yang paling efisien untuk soal tertentu.
