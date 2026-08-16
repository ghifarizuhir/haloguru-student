---
source_slug: matematika-vektor-fase-e
part: 3
part_title: Operasi Vektor — Penjumlahan, Pengurangan, dan Perkalian Skalar
label: "Matematika - Vektor (Fase E) — Bahan Ajar · Bag. 3: Operasi Vektor — Penjumlahan, Pengurangan, dan Perkalian Skalar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Operasi Vektor — Penjumlahan, Pengurangan, dan Perkalian Skalar

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Menjumlahkan dan mengurangkan dua vektor dengan metode komponen maupun geometris (aturan segitiga dan jajaran genjang).
- Memahami efek perkalian vektor dengan skalar — termasuk mengapa skalar negatif membalik arah.
- Menerapkan sifat-sifat operasi vektor (komutatif, asosiatif, distributif) untuk menyederhanakan perhitungan.
- Menggabungkan operasi-operasi ini dalam soal multi-langkah dengan percaya diri.

## Konsep Mendalam

### Penjumlahan Vektor dengan Metode Komponen

Cara paling praktis. Jika **a** = (a₁, a₂) dan **b** = (b₁, b₂), maka:

**a** + **b** = (a₁ + b₁, a₂ + b₂)

Cukup jumlahkan komponen yang seposisi — horizontal dengan horizontal, vertikal dengan vertikal. Hasilnya adalah vektor resultan, yaitu vektor tunggal yang efeknya setara dengan kedua vektor asal.

**Kenapa ini masuk akal?** Bayangkan kamu berjalan di kota yang jalannya berpola grid: 3 blok ke timur lalu 4 blok ke utara. Berapa jauh ke timur total? 3. Berapa jauh ke utara total? 4. Maka resultannya adalah (3, 4). Kamu tidak perlu berjalan diagonal — cukup hitung total langkah horizontal dan vertikal secara terpisah.

### Metode Geometris: Aturan Segitiga

Letakkan pangkal vektor kedua di ujung vektor pertama. Resultan adalah garis lurus dari pangkal vektor pertama ke ujung vektor kedua. Vektor resultan = sisi ketiga segitiga yang terbentuk.

Metode ini berguna saat kamu hanya punya gambar (tanpa angka komponen). Tapi untuk perhitungan tepat, metode komponen lebih unggul karena langsung memberi angka.

### Metode Geometris: Aturan Jajaran Genjang

Letakkan kedua vektor dengan pangkal yang sama. Bangun jajaran genjang dengan kedua vektor sebagai sisi-sisi yang berdekatan. Resultan adalah diagonal jajaran genjang yang berpangkal di titik pangkal bersama.

Aturan jajaran genjang ini setara dengan aturan segitiga — hanya cara menggambar yang berbeda. Pilih mana yang lebih nyaman.

### Pengurangan Vektor

**a** − **b** = **a** + (−**b**)

Pengurangan adalah penjumlahan dengan vektor negatif. Vektor negatif −**b** punya besar sama dengan **b** tapi arah berlawanan.

Dalam komponen: **a** − **b** = (a₁ − b₁, a₂ − b₂).

Secara geometris: balikkan arah **b** (putar 180°), lalu jumlahkan dengan **a** seperti biasa.

### Perkalian Vektor dengan Skalar

Jika **a** = (a₁, a₂) dan k adalah bilangan real (skalar):

k · **a** = (k · a₁, k · a₂)

Efeknya bergantung pada nilai k:
- Jika k > 1: vektor memanjang (besar makin besar), arah tetap
- Jika 0 < k < 1: vektor memendek (besar mengecil), arah tetap
- Jika k = 0: hasilnya vektor nol (0, 0)
- Jika k < 0: vektor membalik arah (berlawanan dengan asal), besarnya |k| kali

**Contoh nyata:** Skalar 2 mempercepat gerakan dua kali lipat. Skalar −1 membalikkan arah (refleksi). Skalar 0,5 memperlambat setengahnya.

### Sifat-sifat Operasi Vektor

Vektor mengikuti aturan yang mirip dengan bilangan biasa:

| Sifat | Penjelasan |
| --- | --- |
| Komutatif | **a** + **b** = **b** + **a** |
| Asosiatif | (**a** + **b**) + **c** = **a** + (**b** + **c**) |
| Identitas | **a** + **0** = **a** |
| Invers | **a** + (−**a**) = **0** |
| Distributif skalar | k(**a** + **b**) = k**a** + k**b** |

Sifat-sifat ini penting karena memungkinkan kita menyusun ulang dan menyederhanakan ekspresi vektor, persis seperti aljabar biasa.

## Contoh Bertingkat

### Contoh 1 (Mudah): Penjumlahan dan Pengurangan Dasar

**Soal:** Diketahui **a** = (4, 3), **b** = (−2, 5). Tentukan:
a) **a** + **b**
b) **a** − **b**
c) 3**a**

*Pembahasan:*

a) **a** + **b** = (4 + (−2), 3 + 5) = **(2, 8)**

b) **a** − **b** = (4 − (−2), 3 − 5) = **(6, −2)**

c) 3**a** = (3×4, 3×3) = **(12, 9)**

Verifikasi: |3**a**| = √(12² + 9²) = √(144 + 81) = √225 = 15 = 3 × √(4² + 3²) = 3 × 5 ✓

### Contoh 2 (Menengah): Kombinasi Operasi

**Soal:** Diketahui **u** = (1, −2), **v** = (3, 4), **w** = (−2, 1). Hitung:
a) **u** + **v** − **w**
b) 2**u** + 3**v** − **w**

*Pembahasan:*

a) **u** + **v** − **w** = **u** + **v** + (−**w**)
   **u** + **v** = (1+3, −2+4) = (4, 2)
   (4, 2) − **w** = (4−(−2), 2−1) = **(6, 1)**

b) 2**u** = (2, −4), 3**v** = (9, 12)
   2**u** + 3**v** = (2+9, −4+12) = (11, 8)
   (11, 8) − **w** = (11−(−2), 8−1) = **(13, 7)**

**Cek cepat:** Jika perhitungan benar, maka (2**u**+3**v**−**w**) − (**u**+**v**−**w**) = **u**+2**v** = (1+6, −2+8) = (7, 6). Dan hasil (13,7) − (6,1) = (7,6) ✓

### Contoh 3 (Menantang / HOTS): Analisis Gaya

**Soal:** Tiga gaya bekerja pada sebuah titik: **F₁** = (5, 2) N, **F₂** = (3, −4) N, **F₃** = (−2, 6) N.
a) Hitung resultan gaya **R** = **F₁** + **F₂** + **F₃**.
b) Jika ada gaya keempat **F₄** yang membuat resultan total menjadi nol (setimbang), tentukan **F₄**.

*Pembahasan:*

a) **R** = **F₁** + **F₂** + **F₃**
   **R** = (5+3+(−2), 2+(−4)+6)
   **R** = **(6, 4) N**

   Besar gaya resultan = |**R**| = √(6² + 4²) = √(36 + 16) = √52 = 2√13 ≈ 7,21 N.

b) Agar setimbang, **R** + **F₄** = **0** → **F₄** = −**R** = **(−6, −4) N**.

   Artinya gaya keempat harus sebesar √52 N (sama dengan resultan) ke arah berlawanan. Ini prinsip keseimbangan gaya: untuk membuat benda diam, jumlah semua vektor gaya harus nol.

## Miskonsepsi Umum

❌ **"Penjumlahan vektor sama dengan penjumlahan biasa — 3 ke timur + 4 ke utara = 7."**
✅ **Salah total!** 3 ke timur + 4 ke utara hasilnya (3, 4), bukan 7. Besar resultannya √(3² + 4²) = 5, bukan 7. Kamu tidak bisa menjumlahkan "besar" dua vektor yang berbeda arah secara langsung.

---

❌ **"Perkalian vektor dengan skalar negatif selalu mengecilkan vektor."**
✅ **Tidak tepat.** Yang dilakukan skalar negatif: membalik arah vektor. Besarnya menjadi |k| kali besar awal. Jika k = −3, besar vektor menjadi 3 kali lipat (lebih besar) tapi arah berbalik. Jika k = −0,5, besar mengecil jadi setengah dan arah berbalik.

---

❌ **"Aturan segitiga dan aturan jajaran genjang itu berbeda hasilnya."**
✅ **Hasilnya selalu sama.** Kedua metode secara geometris ekuivalen — keduanya menghasilkan vektor resultan yang identik. Bedanya hanya cara menggambar. Pilih yang paling nyaman.

---

❌ **"Pengurangan vektor hanya untuk vektor yang segaris."**
✅ **Salah.** Pengurangan vektor berlaku untuk vektor apa pun di bidang, tidak peduli arahnya. Kurangkan komponen-komponennya, hasilnya adalah vektor yang searah dari ujung **b** ke ujung **a**.

## Koneksi & Aplikasi

**Nyambung ke bagian lain:** Operasi vektor adalah fondasi untuk menghitung panjang vektor (bagian 4) — karena panjang resultan dihitung dari komponen hasil penjumlahan. Dot product (bagian 5) juga memanfaatkan penjumlahan hasil kali komponen.

**Dunia nyata:**

1. **Fisika gaya:** Gaya adalah vektor. Ketika dua orang mendorong meja dari arah berbeda, gaya total adalah resultan kedua vektor gaya. Benda bergerak mengikuti arah resultan — bukan mengikuti gaya yang terkuat. Inilah mengapa operasi vektor penting dalam teknik sipil dan arsitektur.

2. **Navigasi kapal:** Sebuah kapal berlayar dengan kecepatan tertentu, tapi arus laut (vektor) ikut mendorong kapal. Kecepatan sebenarnya kapal = kecepatan kapal (relatif air) + kecepatan arus. Tanpa penjumlahan vektor, nakhoda tidak bisa menentukan posisi kapal yang akurat.

3. **Game development:** Dalam game, karakter sering bergerak dengan kecepatan yang dipengaruhi oleh banyak faktor (gravitasi, angin, dorongan). Semua faktor ini dijumlah sebagai vektor untuk menentukan pergerakan aktual di setiap frame.

## Latihan Mandiri

1. **Soal Mudah:** Diketahui **a** = (2, 5), **b** = (3, −1). Hitunglah:
   - **a** + **b**
   - **a** − **b**
   - 4**a**

2. **Soal Menengah:** Diketahui **p** = (6, 2), **q** = (1, −3), **r** = (−2, 4). Hitung:
   - **p** + **q** + **r**
   - 2**p** − 3**q** + **r**
   - Verifikasi bahwa (**p** + **q**) + **r** = **p** + (**q** + **r**)

3. **Soal HOTS:** Sebuah partikel bergerak di bawah pengaruh dua gaya: **F₁** = (8, −3) N dan **F₂** = (−5, 6) N.
   - Hitung resultan gaya **R**.
   - Tentukan gaya ketiga **F₃** yang membuat partikel setimbang (resultan total = 0).
   - Jika **F₁** dikalikan 2 dan **F₂** dikalikan 3, berapa resultan barunya?

4. **Soal Aplikasi:** Sebuah drone terbang dari titik pangkal. Pergerakannya terdiri dari tiga segmen: ke timur 40 m, ke utara 30 m, lalu ke barat 20 m. Gunakan operasi vektor (dengan timur = sumbu-x, utara = sumbu-y) untuk menentukan:
   - Vektor akhir drone dari titik pangkal
   - Berapa jarak lurus drone dari titik pangkal?

## Kunci Jawaban

1. **a** + **b** = (2+3, 5+(−1)) = **(5, 4)**. **a** − **b** = (2−3, 5−(−1)) = (−1, 6). 4**a** = (8, 20).

2. **p** + **q** + **r** = (6+1+(−2), 2+(−3)+4) = **(5, 3)**. 2**p** − 3**q** + **r** = (12, 4) − (3, −9) + (−2, 4) = (12−3−2, 4−(−9)+4) = **(7, 17)**. (**p**+**q**) = (7, −1), +**r** = (5, 3). **p**+(**q**+**r**) = (6,2) + (−1, 1) = (5, 3). Sama ✓.

3. **R** = (8+(−5), −3+6) = **(3, 3) N**. **F₃** = −**R** = **(−3, −3) N**. Jika **F₁**=2×(8,−3)=(16,−6) dan **F₂**=3×(−5,6)=(−15,18), maka **R**' = (16+(−15), −6+18) = **(1, 12) N**.

4. Vektor: **d₁** = (40, 0), **d₂** = (0, 30), **d₃** = (−20, 0). Resultan = (40+0+(−20), 0+30+0) = **(20, 30) m**. Jarak lurus = √(20² + 30²) = √(400 + 900) = √1300 = 10√13 ≈ **36,06 m**.

## Rangkuman

- **Penjumlahan vektor:** jumlahkan komponen yang seposisi. Secara geometris: aturan segitiga atau jajaran genjang. Hasilnya vektor resultan.
- **Pengurangan vektor:** **a** − **b** = **a** + (−**b**). Balikkan arah **b** dulu, lalu jumlahkan.
- **Perkalian dengan skalar k:** setiap komponen dikalikan k. k > 0 mempertahankan arah, k < 0 membalik arah, dan besar berubah |k| kali.
- **Sifat operasi** meliputi komutatif (+), asosiatif (+), dan distributif skalar — sama seperti aljabar biasa.
- Operasi vektor adalah fondasi untuk menghitung resultan gaya, kecepatan gabungan, dan perpindahan neto di berbagai bidang sains dan teknik.
