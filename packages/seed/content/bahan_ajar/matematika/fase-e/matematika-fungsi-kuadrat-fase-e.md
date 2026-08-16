---
source_slug: matematika-fungsi-kuadrat-fase-e
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Fungsi Kuadrat

Halo! Pernahkah kamu memperhatikan lintasan bola yang dilempar ke atas? Bola itu naik, mencapai titik tertinggi, lalu turun kembali — membentuk kurva yang mulus dan simetris. Atau pernahkah kamu melihat jembatan gantung yang melengkung indah, air mancur yang menyembur membusur di taman, atau antena parabola di atap rumah? Semua bentuk itu bukan kebetulan — semuanya mengikuti pola yang sama: **fungsi kuadrat**.

Bab ini akan membawamu memahami mengapa bola tidak bisa terus naik selamanya, di mana tepatnya titik tertinggi itu berada, dan bagaimana matematika bisa memodelkan semua itu dengan begitu elegan. Siapkan pensil dan kertas, karena kita akan mulai petualangan menuju parabola!

## Apa yang Akan Kamu Pelajari

- Apa itu fungsi kuadrat dan bagaimana bentuk grafiknya (parabola)
- Peran koefisien a, b, dan c terhadap bentuk dan posisi parabola
- Cara menentukan titik potong sumbu-x dan sumbu-y
- Cara menemukan sumbu simetri dan titik puncak (titik tertinggi atau terendah)
- Tiga cara menyelesaikan persamaan kuadrat: pemfaktoran, melengkapkan kuadrat, dan rumus abc
- Makna diskriminan dan hubungannya dengan banyaknya akar
- Hubungan jumlah dan hasil kali akar
- Cara menyusun fungsi kuadrat dari informasi yang diketahui
- Cara memodelkan masalah optimasi menggunakan fungsi kuadrat

---

## 1. Bentuk Umum Fungsi Kuadrat

**Fungsi kuadrat** adalah fungsi yang variabelnya berpangkat tertinggi dua. Bentuk umumnya sangat mudah dikenali:

**f(x) = ax² + bx + c,  dengan a ≠ 0**

Di sini:
- **a** adalah koefisien dari x² (tidak boleh nol!)
- **b** adalah koefisien dari x
- **c** adalah konstanta (suku bebas)

Mengapa a tidak boleh nol? Karena kalau a = 0, suku x² hilang dan fungsinya berubah menjadi linear — bukan kuadrat lagi. Jadi, a ≠ 0 adalah "jiwa" dari fungsi kuadrat.

### Peran Koefisien a

Koefisien a menentukan dua hal sekaligus: **arah** dan **lebar** parabola.

- Jika **a > 0** → parabola terbuka **ke atas** (seperti mangkuk), memiliki titik **minimum**
- Jika **a < 0** → parabola terbuka **ke bawah** (seperti kubah), memiliki titik **maksimum**
- Semakin besar nilai |a|, parabola semakin **ramping dan sempit**
- Semakin kecil nilai |a|, parabola semakin **lebar dan landai**

Bayangkan: parabola dengan a = 10 seperti pipa sempit yang berdiri tegak, sedangkan parabola dengan a = 0,1 seperti piring ceper yang lebar.

> **Tahukah kamu?** Koefisien c adalah titik potong parabola dengan sumbu-y! Saat x = 0, langsung diperoleh f(0) = c. Jadi tanpa perlu menghitung apa pun, kamu langsung tahu parabola melewati titik (0, c).

**Penting:** Jangan tertukar — koefisien **a** menentukan **arah dan lebar** parabola, sedangkan **c** menentukan **posisi vertikal** (titik potong sumbu-y). Ini salah satu miskonsepsi paling umum di bab ini!

---

## 2. Titik Potong Sumbu Koordinat

Sebelum menggambar parabola, kita perlu tahu di mana ia "melewati" sumbu-x dan sumbu-y.

### Titik Potong Sumbu-y

Mudah sekali! Substitusikan x = 0 ke dalam fungsi:

f(0) = a·0² + b·0 + c = **c**

Jadi titik potong sumbu-y selalu berada di **(0, c)**. Karena hanya satu nilai, parabola hanya memotong sumbu-y di **satu titik**.

### Titik Potong Sumbu-x

Titik potong sumbu-x terjadi ketika f(x) = 0, artinya kita perlu menyelesaikan:

**ax² + bx + c = 0**

Banyaknya titik potong dengan sumbu-x bergantung pada diskriminan (akan kita bahas di bagian 5). Bisa dua titik, satu titik, atau tidak ada sama sekali.

> **Tahukah kamu?** Titik potong sumbu-x juga disebut **akar-akar persamaan kuadrat** atau **nol fungsi** (*zeros/roots*). Ini karena di titik-titik itu nilai fungsinya sama dengan nol.

### Contoh Soal 1

Tentukan titik potong sumbu-x dan sumbu-y dari f(x) = x² − 5x + 6.

**Penyelesaian:**

Titik potong sumbu-y: substitusi x = 0 → f(0) = 0 − 0 + 6 = 6 → titik **(0, 6)**.

Titik potong sumbu-x: selesaikan x² − 5x + 6 = 0.
Coba faktorkan: cari dua bilangan yang jika dijumlahkan = −5 dan dikalikan = 6.
Bilangan itu adalah −2 dan −3: (x − 2)(x − 3) = 0.
Jadi x = 2 atau x = 3 → titik potong sumbu-x: **(2, 0)** dan **(3, 0)**.

---

## 3. Sumbu Simetri dan Titik Puncak

Inilah dua konsep paling penting dalam bab ini!

### Sumbu Simetri

Parabola adalah bangun yang **simetris sempurna** — jika dilipat sepanjang garisnya, kedua sisi akan tepat berimpit. Garis pembagi ini disebut **sumbu simetri**, dan persamaannya adalah:

**x = −b / 2a**

Sumbu simetri ini juga merupakan **nilai x pada titik puncak** parabola.

### Titik Puncak

**Titik puncak** (disebut juga titik balik atau vertex) adalah titik tertinggi atau terendah parabola — bergantung pada arah bukaan. Koordinat titik puncak adalah:

**Titik puncak = (−b/2a ,  −D/4a)**

di mana D = b² − 4ac adalah diskriminan. Nilai y pada titik puncak (yaitu −D/4a) disebut **nilai ekstrem**:
- **Nilai minimum** jika a > 0
- **Nilai maksimum** jika a < 0

> **Penting!** Cara paling praktis mencari koordinat y titik puncak adalah dengan **mensubstitusi** nilai x = −b/2a langsung ke dalam f(x). Hasilnya sama dengan −D/4a, tapi cara ini lebih mudah dan mengurangi risiko salah hitung.

Bayangkan titik puncak seperti "mahkota" parabola: jika mangkuk (a > 0), titik puncak ada di bawah (dasar mangkuk). Jika kubah (a < 0), titik puncak ada di atas (puncak kubah).

### Contoh Soal 2

Tentukan sumbu simetri dan titik puncak dari f(x) = x² − 4x + 3.

**Penyelesaian:**

Identifikasi koefisien: a = 1, b = −4, c = 3.

Sumbu simetri: x = −b/2a = −(−4)/(2·1) = 4/2 = **2**

Nilai puncak: substitusi x = 2 ke f(x):
f(2) = 2² − 4·2 + 3 = 4 − 8 + 3 = **−1**

Jadi sumbu simetri adalah **x = 2** dan titik puncak adalah **(2, −1)**.

Karena a = 1 > 0, parabola terbuka ke atas dan titik puncak adalah **titik minimum**. Artinya nilai terkecil f(x) adalah −1, dicapai saat x = 2.

---

## 4. Persamaan Kuadrat dan Cara Penyelesaiannya

Menyelesaikan fungsi kuadrat sering berkaitan dengan mencari akar-akar persamaan:

**ax² + bx + c = 0,  a ≠ 0**

Ada tiga metode utama yang perlu kamu kuasai.

### Cara 1: Pemfaktoran

Ubah persamaan ke bentuk perkalian dua faktor linear: **(x − x₁)(x − x₂) = 0**, lalu gunakan sifat bahwa jika perkalian = 0, maka salah satu faktornya = 0. Cara ini paling cepat, tetapi hanya efektif jika akar-akarnya berupa bilangan bulat atau pecahan sederhana.

**Kunci:** Cari dua bilangan yang **dijumlahkan = b/a** dan **dikalikan = c/a**.

### Cara 2: Melengkapkan Kuadrat Sempurna

Ubah persamaan ke bentuk **(x + p)² = q**, lalu akarkan kedua ruas. Cara ini selalu bisa digunakan dan merupakan dasar dari derivasi rumus abc.

### Cara 3: Rumus ABC (Rumus Kuadrat)

Ini adalah senjata pamungkas yang **selalu berhasil** untuk persamaan kuadrat mana pun:

**x = (−b ± √(b² − 4ac)) / 2a**

Tanda ± berarti ada dua kemungkinan nilai: satu menggunakan + (untuk x₁) dan satu menggunakan − (untuk x₂). Gunakan rumus ini terutama ketika pemfaktoran terasa sulit atau ketika koefisiennya tidak "rapi".

> **Tahukah kamu?** Rumus abc ditemukan ribuan tahun lalu dan digunakan oleh berbagai peradaban, dari Babilonia hingga India. Matematikawan India abad ke-7, Brahmagupta, sudah menuliskan versi awal rumus ini. Jadi kamu sedang belajar ilmu yang sudah teruji selama ribuan tahun!

### Contoh Soal 3

Selesaikan persamaan 2x² − 5x − 3 = 0 menggunakan rumus abc.

**Penyelesaian:**

Identifikasi: a = 2, b = −5, c = −3.

Hitung diskriminan terlebih dahulu:
D = b² − 4ac = (−5)² − 4·2·(−3) = 25 + 24 = **49**
√D = √49 = **7**

Terapkan rumus abc:
x = (−(−5) ± 7) / (2·2) = (5 ± 7) / 4

- x₁ = (5 + 7)/4 = 12/4 = **3**
- x₂ = (5 − 7)/4 = −2/4 = **−½**

Jadi akar-akarnya adalah **x = 3** dan **x = −½**.

*Verifikasi cepat:* substitusi x = 3 → 2(9) − 5(3) − 3 = 18 − 15 − 3 = 0. Benar!

---

## 5. Diskriminan dan Sifat Akar

**Diskriminan** adalah nilai yang tersembunyi di dalam rumus abc — tepatnya bagian di bawah tanda akar:

**D = b² − 4ac**

Nilai D ini sangat informatif karena **menentukan banyak dan jenis akar** persamaan kuadrat, sekaligus **banyak titik potong parabola dengan sumbu-x**:

| Nilai D | Jenis Akar | Titik Potong Sumbu-x |
| --- | --- | --- |
| D > 0 | Dua akar real berbeda | Parabola memotong sumbu-x di 2 titik |
| D = 0 | Satu akar real kembar | Parabola menyinggung sumbu-x di 1 titik |
| D < 0 | Tidak ada akar real | Parabola tidak menyentuh sumbu-x |

Cara mudah mengingatnya: D > 0 berarti "bisa diakarkan → dapat dua solusi berbeda", D = 0 berarti "akar dari nol = nol, hanya satu titik", D < 0 berarti "tidak bisa diakarkan → tidak ada solusi real".

> **Penting!** Ketika D < 0, bukan berarti persamaannya salah atau tidak punya solusi sama sekali — hanya saja solusinya bukan bilangan real (masuk ke bilangan kompleks yang kamu pelajari nanti). Dalam konteks geometri, parabolanya berada sepenuhnya **di atas** sumbu-x (jika a > 0) atau **di bawah** sumbu-x (jika a < 0).

### Contoh Soal 4

Tentukan nilai p agar persamaan x² + px + 9 = 0 memiliki akar kembar.

**Penyelesaian:**

Syarat akar kembar adalah D = 0.

D = b² − 4ac = p² − 4·1·9 = p² − 36

Agar D = 0: p² − 36 = 0 → p² = 36 → p = ±6

Jadi nilai **p = 6** atau **p = −6**.

*Periksa:* Untuk p = 6, persamaan menjadi x² + 6x + 9 = 0 → (x + 3)² = 0 → x = −3 (akar kembar). Benar!

---

## 6. Jumlah dan Hasil Kali Akar

Ada cara cerdas untuk mengetahui jumlah dan hasil kali akar-akar persamaan kuadrat **tanpa harus menyelesaikan persamaannya terlebih dahulu**. Jika x₁ dan x₂ adalah akar-akar dari ax² + bx + c = 0, maka:

**Jumlah akar:**  x₁ + x₂ = −b/a

**Hasil kali akar:**  x₁ · x₂ = c/a

Hubungan ini berasal langsung dari rumus abc dan sering disebut **Rumus Vieta** (dari matematikawan Prancis François Viète).

### Kegunaan Praktis

Selain menganalisis akar, hubungan ini bisa dipakai untuk **menyusun persamaan kuadrat** jika akar-akarnya diketahui:

**x² − (x₁ + x₂)x + (x₁ · x₂) = 0**

Ini sangat berguna! Jika kamu tahu bahwa akar-akarnya 3 dan −2, kamu langsung bisa tulis: x² − (3 + (−2))x + (3·(−2)) = 0 → x² − x − 6 = 0.

> **Tahukah kamu?** Rumus Vieta bukan hanya berlaku untuk persamaan kuadrat — ada versi yang lebih umum untuk polinom derajat berapa pun. Ini adalah salah satu hasil matematika yang paling elegan dan berguna sepanjang masa!

### Contoh Soal 5

Akar-akar persamaan x² − 7x + 10 = 0 adalah x₁ dan x₂. Tentukan nilai x₁ + x₂ dan x₁ · x₂ tanpa menyelesaikan persamaan. Lalu susun persamaan baru dengan akar-akar 2x₁ dan 2x₂.

**Penyelesaian:**

Identifikasi: a = 1, b = −7, c = 10.

- x₁ + x₂ = −b/a = −(−7)/1 = **7**
- x₁ · x₂ = c/a = 10/1 = **10**

*(Periksa: akar persamaan itu adalah 2 dan 5 → jumlah 7, hasil kali 10. Sesuai!)*

Untuk persamaan baru dengan akar 2x₁ dan 2x₂:
- Jumlah akar baru: 2x₁ + 2x₂ = 2(x₁ + x₂) = 2·7 = 14
- Hasil kali akar baru: 2x₁ · 2x₂ = 4(x₁ · x₂) = 4·10 = 40

Persamaan baru: x² − 14x + 40 = 0

---

## 7. Nilai Ekstrem dan Aplikasi Optimasi

Karena parabola punya titik puncak, fungsi kuadrat selalu memiliki nilai **paling besar** (maksimum) atau **paling kecil** (minimum). Nilai ini disebut **nilai ekstrem**:

**y_ekstrem = −D/4a,  tercapai saat x = −b/2a**

Inilah keunggulan fungsi kuadrat untuk **pemodelan masalah optimasi** — situasi di mana kita ingin menemukan kondisi terbaik: tinggi paling tinggi, luas paling besar, laba paling banyak, biaya paling kecil.

### Pemodelan Lintasan Proyektil

Ketinggian benda yang dilempar ke atas sering dimodelkan dengan:

**h(t) = v₀·t − ½·g·t²**

di mana v₀ adalah kecepatan awal (m/s) dan g ≈ 10 m/s² adalah percepatan gravitasi. Ini adalah fungsi kuadrat terhadap waktu t, dengan koefisien a = −½g < 0, sehingga parabolanya terbuka ke bawah dan memiliki titik **maksimum** — yaitu ketinggian tertinggi yang dicapai benda.

> **Tahukah kamu?** Lintasan bola yang dilempar di permukaan Bumi berbentuk parabola sempurna hanya jika kita mengabaikan hambatan udara. Dalam kenyataan, hambatan udara membuat lintasannya sedikit melenceng dari parabola ideal. Namun untuk soal matematika dan fisika dasar, model parabola sudah sangat akurat!

### Contoh Soal 6

Sebuah bola dilempar ke atas dengan ketinggian h(t) = 40t − 5t² (meter, t dalam detik). Tentukan tinggi maksimum bola dan kapan dicapai.

**Penyelesaian:**

Identifikasi: a = −5, b = 40, c = 0.

Karena a < 0, parabola terbuka ke bawah → ada nilai maksimum.

Waktu saat ketinggian maksimum:
t = −b/2a = −40/(2·(−5)) = −40/(−10) = **4 detik**

Ketinggian maksimum:
h(4) = 40·4 − 5·4² = 160 − 80 = **80 meter**

Jadi bola mencapai ketinggian maksimum **80 meter** pada **t = 4 detik** setelah dilempar.

---

## 8. Menyusun Fungsi Kuadrat

Tidak hanya menganalisis, kamu juga bisa **membuat** fungsi kuadrat dari informasi yang diberikan. Ada tiga situasi umum:

### Situasi 1: Diketahui Titik Puncak (xₚ, yₚ)

Gunakan **bentuk puncak (vertex form)**:

**f(x) = a(x − xₚ)² + yₚ**

Substitusikan satu titik lain yang diketahui untuk mencari nilai a.

### Situasi 2: Diketahui Dua Titik Potong Sumbu-x

Jika parabola memotong sumbu-x di (x₁, 0) dan (x₂, 0), gunakan **bentuk faktor**:

**f(x) = a(x − x₁)(x − x₂)**

Substitusikan satu titik lain untuk mencari nilai a.

### Situasi 3: Diketahui Tiga Titik Sembarang

Substitusikan ketiga titik ke bentuk umum f(x) = ax² + bx + c untuk mendapatkan sistem tiga persamaan, lalu selesaikan untuk a, b, dan c.

> **Penting!** Dalam ketiga situasi di atas, selalu dibutuhkan **minimal satu titik tambahan** untuk menentukan nilai a. Tanpa nilai a, ada tak hingga banyak parabola yang bisa melewati titik-titik tersebut.

### Contoh Soal 7

Susun fungsi kuadrat yang memiliki titik puncak (2, −1) dan melalui titik (0, 3).

**Penyelesaian:**

Gunakan bentuk puncak dengan xₚ = 2, yₚ = −1:

f(x) = a(x − 2)² − 1

Substitusikan titik (0, 3) — artinya saat x = 0, f(x) = 3:

3 = a(0 − 2)² − 1
3 = a·4 − 1
4 = 4a
**a = 1**

Jadi fungsi kuadratnya adalah:

f(x) = 1·(x − 2)² − 1 = (x − 2)² − 1

Kembangkan: f(x) = x² − 4x + 4 − 1 = **x² − 4x + 3**

*Verifikasi:* f(0) = 0 − 0 + 3 = 3. Titik puncak: x = −(−4)/(2·1) = 2, f(2) = 4 − 8 + 3 = −1. Sesuai!

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Bentuk umum | f(x) = ax² + bx + c,  a ≠ 0 |
| Titik potong sumbu-y | (0, c) |
| Sumbu simetri | x = −b / 2a |
| Titik puncak | (−b/2a , −D/4a) |
| Nilai ekstrem | y = −D/4a |
| Diskriminan | D = b² − 4ac |
| Rumus abc | x = (−b ± √(b² − 4ac)) / 2a |
| Akar kembar | D = 0 |
| Tidak ada akar real | D < 0 |
| Dua akar real berbeda | D > 0 |
| Jumlah akar | x₁ + x₂ = −b/a |
| Hasil kali akar | x₁ · x₂ = c/a |
| Menyusun dari akar | x² − (x₁ + x₂)x + x₁·x₂ = 0 |
| Bentuk puncak | f(x) = a(x − xₚ)² + yₚ |
| Bentuk faktor | f(x) = a(x − x₁)(x − x₂) |

---

## Rangkuman Singkat

- **Fungsi kuadrat** berbentuk f(x) = ax² + bx + c dengan a ≠ 0. Grafiknya adalah **parabola**.
- **Koefisien a** menentukan arah (ke atas jika a > 0, ke bawah jika a < 0) dan lebar parabola. Koefisien **c** adalah titik potong dengan sumbu-y.
- **Titik potong sumbu-y** selalu di (0, c). **Titik potong sumbu-x** diperoleh dengan menyelesaikan ax² + bx + c = 0.
- **Sumbu simetri**: x = −b/2a. **Titik puncak**: (−b/2a, −D/4a) — ini adalah nilai minimum atau maksimum fungsi.
- **Tiga cara** menyelesaikan persamaan kuadrat: pemfaktoran, melengkapkan kuadrat sempurna, dan **rumus abc** x = (−b ± √D) / 2a.
- **Diskriminan** D = b² − 4ac: D > 0 (dua akar real), D = 0 (akar kembar), D < 0 (tidak ada akar real).
- **Rumus Vieta**: x₁ + x₂ = −b/a dan x₁ · x₂ = c/a — berguna untuk menganalisis akar tanpa menyelesaikan persamaan.
- Fungsi kuadrat sangat berguna untuk **optimasi**: menemukan nilai maksimum (lintasan, laba) atau minimum (biaya, jarak).

Selamat belajar! Setiap kali kamu melihat lintasan bola melengkung di langit, jembatan yang melekuk elegan, atau air mancur yang membusur indah — ingatlah bahwa di baliknya ada fungsi kuadrat yang baru saja kamu kuasai.
