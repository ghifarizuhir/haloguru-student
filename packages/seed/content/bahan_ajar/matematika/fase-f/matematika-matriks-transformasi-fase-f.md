---
source_slug: matematika-matriks-transformasi-fase-f
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Matriks dan Transformasi Geometri

Halo! Pernahkah kamu bermain game di komputer atau ponsel dan bertanya-tanya bagaimana karakter di dalamnya bisa bergerak, berputar, atau membesar dengan mulus? Atau pernahkah kamu melihat foto yang diedit — dicerminkan, diputar, diperbesar — dan penasaran bagaimana aplikasi seperti Instagram atau Photoshop melakukannya dalam sekejap?

Jawabannya adalah **matriks** dan **transformasi geometri** — dua topik yang akan kamu kuasai di bab ini.

Matriks terdengar rumit, tapi sebenarnya kamu sudah sering berhadapan dengan ide dasarnya setiap kali melihat tabel. Nilai-nilai yang tersusun dalam baris dan kolom? Itu prinsip dasar matriks. Yang akan kita pelajari adalah cara mengoperasikan tabel bilangan itu sehingga menjadi alat yang sangat kuat — dari memecahkan sistem persamaan hingga menggerakkan objek di layar. Siapkan pensilmu dan mari kita mulai!

## Apa yang Akan Kamu Pelajari

- Apa itu matriks, bagaimana membacanya, dan apa saja jenisnya
- Cara menjumlahkan, mengurangkan, dan mengalikan matriks
- Cara menghitung determinan dan invers matriks 2×2
- Menyelesaikan sistem persamaan linear menggunakan matriks
- Empat transformasi geometri utama: translasi, refleksi, rotasi, dan dilatasi
- Cara menyatakan transformasi dengan matriks dan menentukan bayangan titik
- Komposisi transformasi — menggabungkan dua transformasi sekaligus
- Aplikasi nyata matriks pada grafika komputer dan animasi digital

---

## 1. Apa Itu Matriks?

**Matriks** adalah susunan bilangan yang diatur dalam **baris** dan **kolom** serta diapit tanda kurung. Setiap bilangan di dalamnya disebut **elemen**. Banyaknya baris dan kolom menentukan **ordo** matriks, yang ditulis dalam format (jumlah baris × jumlah kolom).

Bayangkan kamu sedang mencatat nilai ulangan tiga mata pelajaran untuk dua siswa:

|  | Mat | IPA | B.Ing |
|--|--|--|--|
| Andi | 80 | 75 | 90 |
| Budi | 70 | 85 | 95 |

Kalau kamu ambil angka-angkanya saja dan susun dalam tanda kurung, itulah matriks:

```
    ⎡80  75  90⎤
A = ⎢           ⎥
    ⎣70  85  95⎦
```

Matriks ini berordo **2 × 3** (2 baris, 3 kolom). Elemen pada baris ke-i dan kolom ke-j ditulis **aᵢⱼ**. Misalnya, a₁₂ = 75 (baris pertama, kolom kedua).

> **Tahukah kamu?** Kata "matriks" berasal dari bahasa Latin yang berarti "rahim" atau "asal-usul" — tempat sesuatu terbentuk dan tumbuh. Dalam matematika, matriks memang menjadi "wadah" yang sangat subur untuk berbagai operasi dan aplikasi!

### Jenis-jenis Matriks

Ada beberapa jenis matriks yang perlu kamu kenal:

- **Matriks baris**: hanya terdiri dari satu baris, contoh: [3, 7, 2]
- **Matriks kolom**: hanya terdiri dari satu kolom
- **Matriks persegi**: jumlah baris sama dengan jumlah kolom (misalnya 2×2 atau 3×3)
- **Matriks identitas (I)**: matriks persegi dengan elemen diagonal utama bernilai 1 dan elemen lainnya 0; contoh untuk ukuran 2×2: I = [[1, 0], [0, 1]]
- **Matriks nol (O)**: semua elemennya bernilai 0

**Kesamaan dua matriks:** dua matriks dikatakan sama apabila keduanya berordo sama *dan* setiap elemen yang letaknya sama juga memiliki nilai yang sama.

> **Penting!** Ordo selalu ditulis **baris dahulu, baru kolom**. Matriks berordo 2×3 sangat berbeda dengan 3×2 — jangan sampai tertukar! Ini adalah salah satu kesalahan paling umum di bab ini.

### Contoh Soal 1

Diberikan matriks:

```
    ⎡2  1  0⎤
A = ⎢        ⎥
    ⎣3  4  5⎦
```

Tentukan: (a) ordo matriks A, (b) elemen a₁₃, dan (c) elemen a₂₂.

**Penyelesaian:**

(a) Matriks A memiliki 2 baris dan 3 kolom, jadi ordonya adalah **2 × 3**.

(b) a₁₃ berarti elemen di baris ke-1, kolom ke-3 → **a₁₃ = 0**.

(c) a₂₂ berarti elemen di baris ke-2, kolom ke-2 → **a₂₂ = 4**.

---

## 2. Operasi Penjumlahan, Pengurangan, dan Perkalian Skalar

### Penjumlahan dan Pengurangan

Penjumlahan atau pengurangan matriks **hanya bisa dilakukan jika kedua matriks berordo sama**. Caranya? Jumlahkan atau kurangkan elemen-elemen yang seletak (posisi baris dan kolom yang sama).

```
⎡a  b⎤   ⎡e  f⎤   ⎡a+e  b+f⎤
⎢     ⎥ + ⎢     ⎥ = ⎢         ⎥
⎣c  d⎦   ⎣g  h⎦   ⎣c+g  d+h⎦
```

Jadi, elemen posisi (1,1) dijumlahkan dengan elemen posisi (1,1), elemen posisi (1,2) dengan (1,2), dan seterusnya. Mudah, kan?

### Perkalian Skalar

Jika matriks dikalikan dengan sebuah bilangan tunggal (disebut **skalar**), maka setiap elemen dalam matriks dikalikan dengan bilangan tersebut:

```
    ⎡a  b⎤   ⎡ka  kb⎤
k · ⎢     ⎥ = ⎢       ⎥
    ⎣c  d⎦   ⎣kc  kd⎦
```

### Contoh Soal 2

Diberikan A = [[2, 1], [3, 0]] dan B = [[4, −2], [1, 5]]. Tentukan 2A − B.

**Penyelesaian:**

Langkah pertama, hitung 2A (kalikan setiap elemen A dengan 2):

```
2A = [[4, 2], [6, 0]]
```

Langkah kedua, kurangkan dengan B:

```
2A − B = [[4−4, 2−(−2)], [6−1, 0−5]]
       = [[0, 4], [5, −5]]
```

Jadi **2A − B = [[0, 4], [5, −5]]**.

---

## 3. Perkalian Dua Matriks

Perkalian dua matriks sedikit berbeda dari operasi biasa. Ada syaratnya: **perkalian A · B hanya dapat dilakukan jika jumlah kolom A sama dengan jumlah baris B**.

Cara menghitungnya menggunakan **aturan baris-kolom**: elemen pada baris ke-i dan kolom ke-j dari hasil perkalian diperoleh dengan cara mengalikan elemen-elemen baris ke-i matriks A dengan elemen-elemen kolom ke-j matriks B, lalu menjumlahkannya.

Untuk dua matriks 2×2:

```
⎡a  b⎤   ⎡e  f⎤   ⎡ae+bg  af+bh⎤
⎢     ⎥ · ⎢     ⎥ = ⎢             ⎥
⎣c  d⎦   ⎣g  h⎦   ⎣ce+dg  cf+dh⎦
```

> **Penting!** Perkalian matriks **tidak bersifat komutatif** — artinya, A · B **tidak selalu sama** dengan B · A. Ini sangat berbeda dari perkalian bilangan biasa! Urutan penulisan matriks dalam perkalian sangat menentukan hasilnya.

### Contoh Soal 3

Diberikan A = [[2, 3], [1, 4]] dan B = [[1, 0], [2, 5]]. Tentukan A · B.

**Penyelesaian:**

Gunakan aturan baris-kolom. Hitung setiap elemen hasil:

- Posisi (1,1): baris 1 A × kolom 1 B → (2·1) + (3·2) = 2 + 6 = **8**
- Posisi (1,2): baris 1 A × kolom 2 B → (2·0) + (3·5) = 0 + 15 = **15**
- Posisi (2,1): baris 2 A × kolom 1 B → (1·1) + (4·2) = 1 + 8 = **9**
- Posisi (2,2): baris 2 A × kolom 2 B → (1·0) + (4·5) = 0 + 20 = **20**

Jadi **A · B = [[8, 15], [9, 20]]**.

---

## 4. Determinan dan Invers Matriks 2×2

### Determinan

**Determinan** adalah sebuah bilangan yang dihitung dari elemen-elemen matriks persegi. Untuk matriks 2×2, A = [[a, b], [c, d]], determinannya dihitung dengan rumus:

```
det A = ad − bc
```

Cara menghafalnya: kalikan elemen **diagonal utama** (kiri atas × kanan bawah), lalu **kurangi** perkalian **diagonal lain** (kanan atas × kiri bawah).

Determinan punya peran sangat penting: ia menentukan apakah matriks memiliki **invers** atau tidak.

- Jika **det A ≠ 0** → matriks disebut **nonsingular** dan memiliki invers
- Jika **det A = 0** → matriks disebut **singular** dan **tidak memiliki** invers

### Invers Matriks 2×2

Jika det A ≠ 0, invers matriks A ditulis A⁻¹ dan dihitung dengan rumus:

```
A⁻¹ = (1 / det A) · [[d, −b], [−c, a]]
```

Perhatikan polanya: elemen diagonal utama (a dan d) **ditukar tempatnya**, elemen diagonal lain (b dan c) **diberi tanda negatif**, kemudian seluruhnya **dikalikan** dengan 1/det A.

> **Tahukah kamu?** Invers matriks mirip seperti "kebalikan" bilangan. Seperti 5 × (1/5) = 1, jika A punya invers, maka A · A⁻¹ = I (matriks identitas). Itulah kenapa A⁻¹ sangat berguna untuk "membongkar" persamaan matriks!

### Contoh Soal 4

Tentukan determinan dan invers dari matriks A = [[4, 3], [2, 2]].

**Penyelesaian:**

Hitung determinan terlebih dahulu:

```
det A = (4)(2) − (3)(2) = 8 − 6 = 2
```

Karena det A = 2 ≠ 0, invers ada. Hitung A⁻¹:

```
A⁻¹ = (1/2) · [[2, −3], [−2, 4]]
     = [[1, −3/2], [−1, 2]]
```

Jadi **det A = 2** dan **A⁻¹ = [[1, −3/2], [−1, 2]]**.

---

## 5. Menyelesaikan Sistem Persamaan Linear dengan Matriks

Salah satu kekuatan terbesar matriks adalah kemampuannya untuk menyelesaikan sistem persamaan linear (SPL) secara elegan. Sistem dua persamaan dua variabel:

```
ax + by = p
cx + dy = q
```

dapat ditulis ulang dalam bentuk persamaan matriks:

```
⎡a  b⎤   ⎡x⎤   ⎡p⎤
⎢     ⎥ · ⎢ ⎥ = ⎢ ⎥
⎣c  d⎦   ⎣y⎦   ⎣q⎦
```

Atau disingkat: **A · X = B**, di mana A adalah matriks koefisien, X matriks variabel, dan B matriks konstanta.

Untuk menyelesaikannya, kalikan kedua ruas dengan A⁻¹ dari kiri:

```
X = A⁻¹ · B
```

Asal det A ≠ 0, kamu bisa mendapatkan nilai x dan y hanya dengan satu prosedur matriks!

### Contoh Soal 5

Selesaikan sistem persamaan berikut menggunakan metode matriks: **2x + y = 7** dan **x + 3y = 11**.

**Penyelesaian:**

Tulis dalam bentuk matriks: A = [[2, 1], [1, 3]], B = [[7], [11]].

Hitung determinan A:

```
det A = (2)(3) − (1)(1) = 6 − 1 = 5
```

Karena det A = 5 ≠ 0, hitung A⁻¹:

```
A⁻¹ = (1/5) · [[3, −1], [−1, 2]]
```

Hitung X = A⁻¹ · B:

```
X = (1/5) · [[3·7 + (−1)·11], [(−1)·7 + 2·11]]
  = (1/5) · [[21 − 11], [−7 + 22]]
  = (1/5) · [[10], [15]]
  = [[2], [3]]
```

Jadi **x = 2 dan y = 3**. Coba substitusi kembali: 2(2) + 3 = 7 ✓ dan 2 + 3(3) = 11 ✓

---

## 6. Transformasi Geometri dan Matriks Transformasinya

**Transformasi geometri** adalah aturan yang memetakan setiap titik pada bidang ke posisi baru yang disebut **bayangan**. Titik asal ditulis P(x, y) dan bayangannya ditulis P′(x′, y′).

Ada empat transformasi utama yang perlu kamu kuasai:

### Translasi (Pergeseran)

Translasi menggeser titik sejauh **a** unit ke kanan dan **b** unit ke atas:

```
(x, y) → (x + a, y + b)
```

Translasi tidak menggunakan matriks 2×2, melainkan penjumlahan vektor. Mudah diingat: tinggal tambahkan!

### Refleksi, Rotasi, dan Dilatasi

Ketiga transformasi ini dinyatakan dengan **matriks transformasi** M. Bayangan titik P(x, y) diperoleh dengan mengalikan:

```
⎡x′⎤       ⎡x⎤
⎢  ⎥ = M · ⎢ ⎥
⎣y′⎦       ⎣y⎦
```

Berikut matriks-matriks penting yang perlu kamu hafal:

| Transformasi | Matriks |
|---|---|
| Refleksi terhadap sumbu-x | [[1, 0], [0, −1]] |
| Refleksi terhadap sumbu-y | [[−1, 0], [0, 1]] |
| Refleksi terhadap garis y = x | [[0, 1], [1, 0]] |
| Rotasi 90° berlawanan jarum jam | [[0, −1], [1, 0]] |
| Rotasi 180° | [[−1, 0], [0, −1]] |
| Dilatasi pusat O faktor k | [[k, 0], [0, k]] |

> **Tips menghafal refleksi sumbu-x:** bayangkan kamu memantulkan titik ke "cermin" yang terletak di sumbu-x. Koordinat x tidak berubah, tapi y berbalik tanda — dari negatif jadi positif atau sebaliknya. Wajar sekali, bukan?

### Contoh Soal 6

Tentukan bayangan titik P(3, −2) oleh refleksi terhadap sumbu-x.

**Penyelesaian:**

Gunakan matriks refleksi terhadap sumbu-x, yaitu M = [[1, 0], [0, −1]]:

```
⎡x′⎤   ⎡1   0⎤   ⎡ 3⎤   ⎡1·3 + 0·(−2)⎤   ⎡3⎤
⎢  ⎥ = ⎢      ⎥ · ⎢  ⎥ = ⎢             ⎥ = ⎢ ⎥
⎣y′⎦   ⎣0  −1⎦   ⎣−2⎦   ⎣0·3 + (−1)·(−2)⎦   ⎣2⎦
```

Jadi bayangannya adalah **P′(3, 2)**.

Masuk akal secara geometri: titik (3, −2) yang berada di bawah sumbu-x, setelah dicerminkan ke sumbu-x menjadi (3, 2) yang berada di atas — jarak ke sumbu-x sama, tapi sisi berlawanan.

---

## 7. Komposisi Transformasi

Dalam aplikasi nyata — seperti animasi karakter game atau efek khusus film — objek jarang hanya mengalami satu transformasi. Biasanya beberapa transformasi dilakukan secara berurutan. Penggabungan inilah yang disebut **komposisi transformasi**.

Jika transformasi pertama memiliki matriks **M₁** dan transformasi kedua memiliki matriks **M₂**, maka matriks komposisinya adalah:

```
M = M₂ · M₁
```

> **Perhatikan urutannya!** Transformasi yang dikerjakan **lebih dahulu** (M₁) ditulis di sebelah **kanan** dalam perkalian, karena ia yang pertama mengenai titik. Ini adalah jebakan yang sering membuat siswa salah — jangan sampai kamu membaliknya!

Setelah mendapat matriks komposisi M, bayangan titik P(x, y) langsung bisa dihitung dengan M · [[x], [y]].

### Contoh Soal 7

Titik Q(2, 1) dirotasi 90° berlawanan arah jarum jam terhadap titik asal, kemudian dicerminkan terhadap sumbu-y. Tentukan bayangan akhirnya!

**Penyelesaian:**

**Langkah 1 — Rotasi 90°** (M₁):

```
M₁ = [[0, −1], [1, 0]]

M₁ · [[2], [1]] = [[0·2 + (−1)·1], [1·2 + 0·1]] = [[−1], [2]]
```

Bayangan setelah rotasi: Q′(−1, 2).

**Langkah 2 — Refleksi sumbu-y** (M₂):

```
M₂ = [[−1, 0], [0, 1]]

M₂ · [[−1], [2]] = [(−1)(−1) + 0·2], [0·(−1) + 1·2]] = [[1], [2]]
```

Bayangan akhir: **Q″(1, 2)**.

*Cara alternatif* — gunakan matriks komposisi:

```
M = M₂ · M₁ = [[−1, 0], [0, 1]] · [[0, −1], [1, 0]]
             = [[(−1)·0 + 0·1, (−1)·(−1) + 0·0], [0·0 + 1·1, 0·(−1) + 1·0]]
             = [[0, 1], [1, 0]]

M · [[2], [1]] = [[0·2 + 1·1], [1·2 + 0·1]] = [[1], [2]]
```

Hasilnya sama: bayangan akhir **Q″(1, 2)**.

---

## 8. Aplikasi: Grafika Komputer dan Animasi Digital

Sekarang kamu punya alasan nyata untuk menyukai matriks! Coba bayangkan game favoritmu. Setiap karakter, pohon, atau bangunan di dalamnya terdiri dari ribuan titik berkoordinat. Saat karakter bergerak, berputar, atau ukurannya berubah, komputer melakukan satu hal: **mengalikan koordinat semua titik dengan matriks transformasi**.

- **Menggeser karakter** ke kanan 5 unit? Translasi vektor (5, 0).
- **Memutar senjata** 90°? Matriks rotasi [[0, −1], [1, 0]].
- **Memperbesar tampilan peta** dua kali lipat? Matriks dilatasi [[2, 0], [0, 2]].
- **Animasi serangan** yang menggabungkan putaran dan pembesaran? Komposisi transformasi!

Karena semua transformasi bisa dinyatakan sebagai matriks, komputer grafis bisa memproses jutaan titik sekaligus dengan sangat cepat menggunakan perhitungan matriks. Inilah yang membuat game 3D modern bisa berjalan dengan mulus dan realistis.

Tidak hanya game — aplikasi pengedit foto, software desain, peta digital, hingga sistem navigasi GPS semuanya mengandalkan prinsip yang sama: **matriks transformasi**.

### Contoh Soal dengan Dilatasi

Sebuah objek memiliki titik sudut di A(1, 2). Objek tersebut diperbesar (dilatasi) dengan faktor 3 berpusat di titik asal. Tentukan bayangan titik A!

**Penyelesaian:**

Matriks dilatasi dengan faktor k = 3 adalah M = [[3, 0], [0, 3]]:

```
M · [[1], [2]] = [[3·1 + 0·2], [0·1 + 3·2]] = [[3], [6]]
```

Jadi bayangan titik A adalah **A′(3, 6)**. Perhatikan bahwa jaraknya ke titik asal menjadi tiga kali lipat — persis makna dari dilatasi faktor 3!

> **Tahukah kamu?** Di dunia film animasi seperti karya Pixar atau DreamWorks, matriks transformasi digunakan untuk setiap frame yang kamu lihat. Satu detik animasi terdiri dari 24 frame, dan setiap frame melibatkan jutaan perhitungan matriks. Jadi, kamu sedang belajar matematika yang sungguh-sungguh hidup!

---

## 9. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
|---|---|
| Ordo matriks | (jumlah baris × jumlah kolom) |
| Penjumlahan matriks | [[a,b],[c,d]] + [[e,f],[g,h]] = [[a+e,b+f],[c+g,d+h]] |
| Pengurangan matriks | [[a,b],[c,d]] − [[e,f],[g,h]] = [[a−e,b−f],[c−g,d−h]] |
| Perkalian skalar | k · [[a,b],[c,d]] = [[ka,kb],[kc,kd]] |
| Perkalian matriks (2×2) | [[a,b],[c,d]] · [[e,f],[g,h]] = [[ae+bg, af+bh],[ce+dg, cf+dh]] |
| Determinan 2×2 | det A = ad − bc |
| Invers matriks 2×2 | A⁻¹ = (1/det A) · [[d, −b],[−c, a]] (syarat: det A ≠ 0) |
| Penyelesaian SPL | X = A⁻¹ · B |
| Translasi (a, b) | (x, y) → (x + a, y + b) |
| Refleksi terhadap sumbu-x | M = [[1, 0],[0, −1]] |
| Refleksi terhadap sumbu-y | M = [[−1, 0],[0, 1]] |
| Refleksi terhadap y = x | M = [[0, 1],[1, 0]] |
| Rotasi 90° (berlawanan jarum jam) | M = [[0, −1],[1, 0]] |
| Rotasi 180° | M = [[−1, 0],[0, −1]] |
| Dilatasi pusat O faktor k | M = [[k, 0],[0, k]] |
| Komposisi transformasi | M = M₂ · M₁ (transformasi pertama di kanan!) |

---

## Rangkuman Singkat

- **Matriks** adalah susunan bilangan dalam baris dan kolom. Ordo ditulis (baris × kolom) — jangan dibalik!
- **Operasi dasar**: penjumlahan dan pengurangan hanya untuk matriks berordo sama; perkalian skalar mengalikan semua elemen; perkalian dua matriks menggunakan aturan baris-kolom (tidak komutatif: A·B ≠ B·A).
- **Determinan** det A = ad − bc menentukan ada-tidaknya invers. Jika det A = 0, tidak ada invers.
- **Invers** A⁻¹ = (1/det A) · [[d, −b], [−c, a]] — diagonal utama ditukar, diagonal lain dinegasikan.
- **SPL dengan matriks**: tulis dalam bentuk A·X = B, lalu selesaikan dengan X = A⁻¹·B.
- **Empat transformasi**: translasi (penjumlahan vektor), refleksi, rotasi, dilatasi (tiga terakhir menggunakan matriks transformasi M).
- **Komposisi**: jika transformasi T₁ dilanjutkan T₂, matriks komposisinya M = M₂ · M₁ (ingat: transformasi pertama di kanan!).
- **Aplikasi nyata**: matriks transformasi adalah inti dari grafika komputer, animasi, pengolahan citra, dan permainan digital.

Selamat belajar! Setiap kali kamu melihat karakter game bergerak, foto diedit, atau animasi berjalan mulus — ingatlah bahwa di balik semua itu ada matriks dan transformasi geometri yang baru saja kamu kuasai.
