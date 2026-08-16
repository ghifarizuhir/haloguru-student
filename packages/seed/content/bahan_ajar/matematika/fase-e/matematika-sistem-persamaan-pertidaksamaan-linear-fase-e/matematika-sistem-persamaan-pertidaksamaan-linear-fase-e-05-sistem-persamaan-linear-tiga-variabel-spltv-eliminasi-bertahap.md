---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 5
part_title: Sistem Persamaan Linear Tiga Variabel (SPLTV) - Eliminasi Bertahap
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 5: Sistem Persamaan Linear Tiga Variabel (SPLTV) - Eliminasi Bertahap"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Sistem Persamaan Linear Tiga Variabel (SPLTV) - Eliminasi Bertahap

## Tujuan Bagian

- Memahami **SPLTV sebagai perluasan** dari SPLDV: tiga persamaan, tiga variabel, bukan 'benar-benar baru'.
- Menjalankan **eliminasi bertahap**: dari tiga variabel → dua variabel (SPLDV) → satu variabel.
- Mengidentifikasi **kasus khusus**: tak hingga solusi, tidak ada solusi, solusi unik.
- Menginterpretasi geometris (tiga bidang dalam ruang 3D, walaupun tidak gambar).

## Konsep Mendalam

SPLTV adalah langkah alami setelah SPLDV. Jika dulu kamu punya dua persamaan dan dua variabel (x dan y), sekarang kamu punya **tiga persamaan dan tiga variabel** (x, y, dan z). Idenya persis sama: cari nilai x, y, z yang memenuhi ketiga persamaan secara bersamaan.

**Mengapa butuh tiga persamaan?** Sama logikanya dengan SPLDV: setiap variabel bebas butuh satu persamaan sebagai "kunci" untuk menentukan nilainya. Dua variabel butuh dua persamaan; tiga variabel butuh tiga persamaan.

**Strategi Eliminasi Bertahap:**

Bayangkan seperti menaiki tangga tiga langkah:

1. **Langkah 1:** Pilih satu variabel untuk dihilangkan. Gunakan eliminasi pada dua pasang persamaan, sehingga menghasilkan **dua persamaan baru dengan dua variabel** (SPLDV).
2. **Langkah 2:** Selesaikan SPLDV yang baru terbentuk dengan metode favoritmu (substitusi, eliminasi, atau gabungan). Hasilnya: nilai dua variabel.
3. **Langkah 3:** Substitusikan dua nilai yang sudah diketahui ke salah satu persamaan awal untuk mendapat variabel ketiga.

**Variabel mana yang dihilangkan lebih dulu?** Pilih variabel yang koefisiennya paling mudah disamakan di antara dua pasang persamaan. Biasanya variabel yang muncul dengan koefisien sederhana di beberapa persamaan.

**Interpretasi Geometris SPLTV:**

Setiap persamaan linear tiga variabel (ax + by + cz = d) mewakili sebuah **bidang datar** dalam ruang 3D. Solusi SPLTV adalah titik potong ketiga bidang:
- Tiga bidang bertemu di satu titik → **satu solusi**
- Dua bidang sejajar (atau tiga bidang sejajar) → **tidak ada solusi**
- Tiga bidang berimpit atau dua bidang berimpit yang memotong bidang ketiga di satu garis → **tak hingga solusi**

## Contoh Bertingkat

**Contoh 1 (Mudah): SPLTV Sederhana**

Selesaikan SPLTV: x + y + z = 6 ; x − y + z = 2 ; x + y − z = 0.

*Pembahasan:*

**Langkah 1:** Eliminasi z dari persamaan (1) dan (2). Koefisien z sama (+1 dan +1). Kurangkan:
(x + y + z) − (x − y + z) = 6 − 2
2y = 4
y = 2

**Langkah 2:** Eliminasi z dari persamaan (1) dan (3). Koefisien z berlawanan (+1 dan −1). Jumlahkan:
(x + y + z) + (x + y − z) = 6 + 0
2x + 2y = 6
Substitusi y = 2: 2x + 4 = 6 → 2x = 2 → x = 1

**Langkah 3:** Substitusi x = 1, y = 2 ke persamaan (1):
1 + 2 + z = 6
z = 3

Jadi solusinya adalah **(x, y, z) = (1, 2, 3)**.

Verifikasi: (1) + 2 + 3 = 6 ✓ ; 1 − 2 + 3 = 2 ✓ ; 1 + 2 − 3 = 0 ✓

---

**Contoh 2 (Menengah): Koefisien Lebih Bervariasi**

Selesaikan SPLTV: 2x + y − z = 5 ; x + 3y + z = 10 ; 3x − y + 2z = 9.

*Pembahasan:*

**Langkah 1:** Pilih z sebagai variabel pertama yang dieliminasi. Koefisien z bervariasi (−1, +1, +2), tapi (−1 dan +1) mudah dijumlahkan.

Eliminasi z dari persamaan (1) dan (2):
(2x + y − z) + (x + 3y + z) = 5 + 10
3x + 4y = 15 ... (4)

Eliminasi z dari persamaan (2) dan (3): koefisien z +1 dan +2. Kalikan persamaan (2) dengan 2:
2 × (x + 3y + z) = 2 × 10 → 2x + 6y + 2z = 20
Kurangkan dari persamaan (3):
(3x − y + 2z) − (2x + 6y + 2z) = 9 − 20
x − 7y = −11 ... (5)

**Langkah 2:** Selesaikan SPLDV dari persamaan (4) dan (5):
3x + 4y = 15
x − 7y = −11

Dari (5): x = 7y − 11. Substitusi ke (4):
3(7y − 11) + 4y = 15
21y − 33 + 4y = 15
25y = 48
y = 48/25

x = 7(48/25) − 11 = 336/25 − 275/25 = 61/25

**Langkah 3:** Substitusi x dan y ke persamaan (2) yang paling sederhana:
61/25 + 3(48/25) + z = 10
61/25 + 144/25 + z = 10
205/25 + z = 10
41/5 + z = 10
z = 10 − 41/5 = 50/5 − 41/5 = 9/5

Jadi solusinya adalah **(x, y, z) = (61/25, 48/25, 9/5)**.

---

**Contoh 3 (Menantang/HOTS): Kasus Khusus — Tak Hingga Solusi**

Tentukan apakah SPLTV berikut memiliki solusi: x + y + z = 3 ; 2x + 2y + 2z = 6 ; 3x + 3y + 3z = 9.

*Pembahasan:*

Perhatikan bahwa persamaan (2) adalah 2 kali persamaan (1), dan persamaan (3) adalah 3 kali persamaan (1). Ketiganya mewakili **bidang yang sama**.

Alih-alih tiga bidang berbeda, kita hanya punya satu bidang (x + y + z = 3). Akibatnya, ada tak hingga pasangan (x, y, z) yang memenuhi — semua titik di bidang x + y + z = 3 adalah solusi.

Jadi sistem memiliki **tak hingga solusi**.

**Contoh tambahan — tidak ada solusi:**
x + y + z = 3 ; 2x + 2y + 2z = 10 ; x − y + z = 1.

Persamaan (2) adalah 2 kali persamaan (1) di ruas kiri, tapi ruas kanan 10 ≠ 2 × 3 = 6. Artinya, bidang (1) dan (2) sejajar — tidak pernah bertemu. Sistem tidak memiliki solusi.

**Cara mendeteksi kasus khusus pada SPLTV:**

Bandingkan rasio koefisien antar persamaan, seperti pada SPLDV. Jika dua persamaan memiliki rasio koefisien yang sama untuk x, y, z tetapi berbeda untuk konstanta → kedua bidang sejajar → tidak ada solusi.

## Miskonsepsi Umum

- ❌ **"SPLTV pasti punya solusi karena tiga persamaan cukup untuk tiga variabel."** → ✅ Tidak selalu. Tiga persamaan bisa saja sejajar (tidak ada solusi) atau identik (tak hingga solusi). Banyak persamaan tidak menjamin solusi unik.

- ❌ **"Eliminasi di SPLTV harus dengan tiga persamaan sekaligus."** → ✅ Eliminasi SPLTV selalu bertahap: eliminasi satu variabel dari dua pasang persamaan, hasilkan SPLDV, selesaikan, lalu substitusi balik. Tidak ada eliminasi tiga persamaan sekaligus.

- ❌ **"Kalau dapat pecahan, pasti salah."** → ✅ Pecahan adalah jawaban yang sah. Banyak SPLTV menghasilkan solusi dalam bentuk pecahan karena koefisien yang tidak genap membagi.

## Koneksi & Aplikasi

SPLTV adalah gerbang menuju aljabar linear, salah satu cabang matematika terpenting untuk teknologi modern.

**Aplikasi dunia nyata:**
- **Kimia**: menentukan koefisien reaksi kimia yang setara. Atom C, H, O di ruas kiri dan kanan membentuk tiga persamaan.
- **Fisika**: rangkaian listrik dengan tiga loop menggunakan hukum Kirchhoff menghasilkan SPLTV.
- **Ekonomi**: menentukan harga keseimbangan tiga produk yang saling terkait (substitusi dan komplementer).
- **Grafika komputer**: transformasi objek 3D (rotasi, translasi, skala) melibatkan operasi matriks yang dasarnya adalah SPLTV.

## Latihan Mandiri

1. Selesaikan SPLTV: x + y + z = 5 ; x − y + z = 1 ; x + y − z = 3.

2. Selesaikan SPLTV: 2x + y + z = 7 ; x + 2y + z = 8 ; x + y + 2z = 9.

3. Selesaikan SPLTV: a + b + c = 12 ; a − b + c = 4 ; 2a + b − c = 9.

4. Sebuah toko menjual tiga jenis kue. Harga 2 kue A + 1 kue B + 1 kue C = Rp26.000. Harga 1 kue A + 3 kue B + 1 kue C = Rp28.000. Harga 1 kue A + 1 kue B + 2 kue C = Rp26.000. Tentukan harga masing-masing kue per buah.

5. Apakah SPLTV berikut memiliki solusi? Jika ya, tentukan. Jika tidak, jelaskan: x + y + z = 4 ; 2x + 2y + 2z = 9 ; x − y + 2z = 3.

## Kunci Jawaban

1. **x + y + z = 5 ; x − y + z = 1 ; x + y − z = 3**
   - Eliminasi y dari (1) dan (2): 2x + 2z = 6 → x + z = 3.
   - Eliminasi z dari (1) dan (3): 2x + 2y = 8 → x + y = 4.
   - Dari x + z = 3: z = 3 − x. Dari x + y = 4: y = 4 − x.
   - Substitusi ke (1): x + (4 − x) + (3 − x) = 5 → 7 − x = 5 → x = 2.
   - y = 2, z = 1.
   - Solusi: **(2, 2, 1)**.

2. **2x + y + z = 7 ; x + 2y + z = 8 ; x + y + 2z = 9**
   - Jumlahkan semua: 4x + 4y + 4z = 24 → x + y + z = 6.
   - Dari (1): (x + y + z) + x = 7 → 6 + x = 7 → x = 1.
   - Dari (2): 6 + y = 8 → y = 2. Dari (3): 6 + z = 9 → z = 3.
   - Solusi: **(1, 2, 3)**.

3. **a + b + c = 12 ; a − b + c = 4 ; 2a + b − c = 9**
   - Eliminasi b dari (1) dan (2): 2a + 2c = 16 → a + c = 8.
   - Eliminasi b dari (1) dan (3): (a + b + c) + (2a + b − c) = 12 + 9 → 3a + 2b = 21.
   - Dari a + c = 8 → c = 8 − a. Substitusi ke (1): a + b + 8 − a = 12 → b = 4.
   - Substitusi b = 4 ke 3a + 8 = 21 → 3a = 13 → a = 13/3.
   - c = 8 − 13/3 = 11/3.
   - Solusi: **(13/3, 4, 11/3)**.

4. **Harga kue**
   - Misal A = a, B = b, C = c. Maka: 2a + b + c = 26 ; a + 3b + c = 28 ; a + b + 2c = 26.
   - Kurangkan (2) − (1): −a + 2b = 2.
   - Kurangkan (3) − (1): −a + c = 0 → a = c.
   - Substitusi a = c ke (1): 2a + b + a = 26 → 3a + b = 26.
   - Dari −a + 2b = 2 → b = (a + 2)/2. Substitusi: 3a + (a + 2)/2 = 26 → 6a + a + 2 = 52 → 7a = 50 → a = 50/7.
   - b = (50/7 + 2)/2 = (64/7)/2 = 32/7. c = a = 50/7.
   - Jadi A ≈ Rp7.143; B ≈ Rp4.571; C ≈ Rp7.143.

5. **x + y + z = 4 ; 2x + 2y + 2z = 9 ; x − y + 2z = 3**
   - Persamaan (2) adalah 2 kali (1) di ruas kiri, tapi 9 ≠ 8. → Bidang (1) dan (2) sejajar.
   - Sistem **tidak memiliki solusi**.

## Rangkuman

- SPLTV adalah sistem tiga persamaan dengan tiga variabel (x, y, z), diselesaikan dengan **eliminasi bertahap**.
- Strategi: eliminasi satu variabel dari dua pasang persamaan → dapatkan SPLDV → selesaikan SPLDV → substitusi balik.
- Pilih variabel yang koefisiennya paling mudah disamakan sebagai target eliminasi pertama.
- SPLTV bisa memiliki satu solusi, tak hingga solusi, atau tidak ada solusi — sama seperti SPLDV.
- Interpretasi geometris: tiga bidang dalam ruang 3D. Satu solusi = tiga bidang bertemu di satu titik.
