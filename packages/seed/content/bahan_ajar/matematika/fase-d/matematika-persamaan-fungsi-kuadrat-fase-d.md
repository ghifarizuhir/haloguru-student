---
source_slug: "matematika-persamaan-fungsi-kuadrat-fase-d"
label: "Matematika - Persamaan dan Fungsi Kuadrat (Fase D) — Bahan Ajar"
mata_pelajaran: "Matematika"
fase: "Fase D"
tingkat: "9"
bab_title: "Persamaan dan Fungsi Kuadrat"
difficulty: "Menantang (HOTS)"
---

# BAHAN AJAR: PERSAMAAN DAN FUNGSI KUADRAT

Halo, kelas 9! Pernahkah kalian melihat peluru ditembakkan ke atas lintasannya melengkung indah? Atau pernah makan martabak — kenapa martabak telurnya makin melebar ke pinggir? Atau bertanya-tanya bagaimana arsitek mendesain jembatan lengkung? Semua fenomena itu dijelaskan oleh satu konsep matematika: **Persamaan dan Fungsi Kuadrat**.

Bayangkan kalian melempar bola basket. Bola itu naik, mencapai puncak, lalu turun masuk ring. Nah, lintasan naik-turun itu kalau digambar di kertas grafik akan berbentuk seperti mangkuk terbalik — itulah **parabola**. Dan parabola adalah grafik dari fungsi kuadrat.

Di bab ini kalian akan belajar:
- Apa itu persamaan kuadrat dan cara menulis bentuk umumnya.
- Tiga cara menyelesaikan persamaan kuadrat: **faktorisasi**, **melengkapkan kuadrat sempurna**, dan **rumus ABC**.
- Apa itu diskriminan dan bagaimana ia memberitahu kita tentang akar.
- Jumlah dan hasil kali akar — hubungan rahasia antara akar dan koefisien.
- Fungsi kuadrat dan grafiknya yang berbentuk parabola.
- Menentukan titik puncak, sumbu simetri, dan nilai maksimum/minimum.
- Aplikasi seru: optimasi luas, lintasan peluru, dan keuntungan bisnis.

Siap? Mari kita mulai dengan yang paling dasar.

---

## A. BENTUK UMUM PERSAMAAN KUADRAT

Persamaan kuadrat adalah persamaan dengan variabel berpangkat maksimal dua.

| Istilah | Arti |
|---------|------|
| **Persamaan Kuadrat (PK)** | Persamaan dengan pangkat tertinggi variabel = 2 |
| **Bentuk umum** | ax² + bx + c = 0, dengan a ≠ 0 |
| **a** | Koefisien x² |
| **b** | Koefisien x |
| **c** | Konstanta |
| **Akar PK** | Nilai x yang membuat PK bernilai 0 |

### Ciri-ciri PK:
1. Pangkat tertinggi = 2 (ada x²).
2. Koefisien x² tidak boleh nol.
3. Koefisien x (b) dan konstanta (c) boleh nol.

| Persamaan | a | b | c | PK? |
|-----------|---|---|---|-----|
| x² + 5x + 6 = 0 | 1 | 5 | 6 | ✅ |
| 2x² — 3x = 0 | 2 | −3 | 0 | ✅ |
| −x² + 4 = 0 | −1 | 0 | 4 | ✅ |
| x + 2 = 0 | 0 | 1 | 2 | ❌ (linear) |
| x³ + x² = 0 | 0 | 0 | 0 | ❌ (pangkat 3) |

### Contoh 1: Identifikasi PK
Manakah yang merupakan persamaan kuadrat?
a. x² + 4x — 12 = 0
b. 2x² = 8
c. x³ — 2x + 1 = 0
d. 3x — 5 = 0

**Penyelesaian:**
a. PK, a = 1, b = 4, c = −12 ✅
b. PK (bisa ditulis 2x² — 8 = 0), a = 2, b = 0, c = −8 ✅
c. Bukan PK, pangkat tertinggi 3 ❌
d. Bukan PK, pangkat tertinggi 1 ❌

---

## B. METODE PENYELESAIAN PERSAMAAN KUADRAT

Ada tiga metode. Masing-masing punya kelebihan. Kalian harus kuasai ketiganya.

### B.1. Faktorisasi

**Prinsip:** Cari dua bilangan p dan q sehingga: (x + p)(x + q) = 0. Kalau hasil kali dua bilangan = 0, maka salah satunya pasti 0.

**Langkah untuk ax² + bx + c = 0:**
1. Hitung a × c.
2. Cari dua bilangan: hasil kalinya = a × c, jumlahnya = b.
3. Faktorkan dan selesaikan.

#### Contoh 2: Faktorisasi dengan a = 1
x² + 7x + 12 = 0

**Penyelesaian:**
Cari p, q dengan p × q = 12 dan p + q = 7.
Faktor 12: 1×12, 2×6, 3×4.
Yang jumlahnya 7: 3 + 4 = 7. Jadi p = 3, q = 4.
x² + 7x + 12 = (x + 3)(x + 4) = 0
x = −3 atau x = −4
HP = {−4, −3}

#### Contoh 3: Faktorisasi dengan a ≠ 1
2x² + 7x + 3 = 0

**Penyelesaian:**
a × c = 2 × 3 = 6. Cari p, q: p × q = 6, p + q = 7 → p = 1, q = 6.
2x² + 7x + 3 = 2x² + 1x + 6x + 3 = x(2x+1) + 3(2x+1) = (2x+1)(x+3) = 0
2x + 1 = 0 → x = −½
x + 3 = 0 → x = −3
HP = {−3, −½}

❌→✅ **Miskonsepsi Faktorisasi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "x² − 5x + 6 = (x − 3)(x − 2)" | ✅ Benar! |
| "x² − 9 = (x − 9)(x + 1)" | ❌ — selisih kuadrat: (x − 3)(x + 3) |
| "Semua PK bisa difaktorkan" | ❌ — hanya PK dengan akar rasional. Yang lain pakai rumus ABC. |
| "Kalau a≠1, faktorisasi enggak bisa" | ❌ — tetap bisa, pakai langkah a×c. |

### B.2. Melengkapkan Kuadrat Sempurna

**Prinsip:** Ubah ax² + bx + c = 0 menjadi bentuk (x + p)² = q, lalu akarkan.

**Langkah:**
1. Pindahkan c ke kanan: ax² + bx = −c.
2. Jika a ≠ 1, bagi kedua ruas dengan a.
3. Tambahkan (b/2a)² ke kedua ruas.
4. Nyatakan ruas kiri sebagai kuadrat sempurna: (x + b/2a)².
5. Akarkan kedua ruas (jangan lupa ±).
6. Selesaikan untuk x.

#### Contoh 4: Melengkapkan Kuadrat Sempurna
x² + 6x − 7 = 0

**Penyelesaian:**
1. x² + 6x = 7
2. (b/2)² = (6/2)² = 3² = 9
3. x² + 6x + 9 = 7 + 9
4. (x + 3)² = 16
5. x + 3 = ±4
6. x = −3 + 4 = 1 atau x = −3 − 4 = −7
HP = {−7, 1}

❌→✅ **Miskonsepsi Kuadrat Sempurna:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "x² + 6x = 7 → langsung (x + 3)² = 7" | ❌ — harus tambah (b/2)² = 9 ke kedua ruas dulu |
| "Kalau a ≠ 1, lompati langkah 2" | ❌ — harus bagi dengan a dulu |
| "√16 = 4, jadi x = −3 + 4 = 1 aja" | ❌ — jangan lupa ±, bisa juga x = −7 |

### B.3. Rumus ABC

Rumus ABC berasal dari melengkapkan kuadrat sempurna secara umum.

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

D = b² − 4ac disebut **diskriminan**.

#### Contoh 5: Rumus ABC
2x² − 7x + 3 = 0

**Penyelesaian:**
a = 2, b = −7, c = 3
D = (−7)² − 4(2)(3) = 49 − 24 = 25
x = [−(−7) ± √25] / [2(2)] = (7 ± 5) / 4
x₁ = (7 + 5)/4 = 12/4 = 3
x₂ = (7 − 5)/4 = 2/4 = ½
HP = {½, 3}

❌→✅ **Miskonsepsi Rumus ABC:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Rumus ABC selalu lebih cepat" | ❌ — untuk PK sederhana (x² − 5x + 6 = 0), faktorisasi lebih cepat |
| "ABC hanya untuk akar real" | ❌ — ABC juga memberi akar imajiner kalau D < 0 |
| "Kalau a = 0, tetap pakai ABC" | ❌ — a = 0 bukan PK, penyebut jadi 0 → error |

### Perbandingan Tiga Metode

| Situasi | Metode Terbaik | Alasan |
|---------|---------------|--------|
| a = 1, akar mudah ditemukan | Faktorisasi | Cepat, sederhana |
| a ≠ 1, tapi akar rasional | Faktorisasi | Tetap bisa |
| a = 1, penuh—soal latihan kuadrat sempurna | Kuadrat Sempurna | Latihan skill aljabar |
| a ≠ 1, akar irasional atau desimal | Rumus ABC | Selalu bisa, universal |
| Soal cerita hasil desimal | Rumus ABC | Praktis |

---

## C. DISKRIMINAN DAN JENIS AKAR

Diskriminan D = b² − 4ac memberitahu jenis akar tanpa harus menyelesaikan PK.

| Nilai D | Jenis Akar | Contoh |
|---------|------------|--------|
| D > 0 | Dua akar real **berbeda** | x² − 5x + 6 = 0, D = 1 |
| D = 0 | Dua akar real **kembar** | x² − 6x + 9 = 0, D = 0 |
| D < 0 | **Tidak** punya akar real | x² + x + 1 = 0, D = −3 |

### Contoh 6: Menentukan Jenis Akar
Tentukan jenis akar 3x² − 5x + 2 = 0.

**Penyelesaian:**
a = 3, b = −5, c = 2
D = (−5)² − 4(3)(2) = 25 − 24 = 1 > 0
Karena D > 0, PK memiliki **dua akar real berbeda**.

### Contoh 7: Mencari Syarat Akar Kembar
Tentukan nilai k agar x² + kx + 9 = 0 memiliki akar kembar.

**Penyelesaian:**
Syarat akar kembar: D = 0
a = 1, b = k, c = 9
D = k² − 4(1)(9) = k² − 36 = 0
k² = 36
k = ±6

❌→✅ **Miskonsepsi Diskriminan:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "PK selalu punya 2 akar" | ❌ — hanya kalau D > 0. D = 0 akar kembar, D < 0 tidak punya akar real. |
| "D = 0 berarti tidak punya akar" | ❌ — D = 0 berarti akar kembar (satu akar terhitung 2). |
| "D < 0 berarti tidak punya akar sama sekali" | ❌ — dalam bilangan real tidak, tapi dalam bilangan kompleks tetap punya. |
| "Diskriminan cuma soal hitung" | ❌ — diskriminan juga memberi informasi tentang grafik parabola. |

---

## D. JUMLAH DAN HASIL KALI AKAR

Tanpa mencari akar, kita bisa tahu jumlah dan hasil kalinya!

$$x_1 + x_2 = -\frac{b}{a}$$
$$x_1 \cdot x_2 = \frac{c}{a}$$

### Contoh 8: Jumlah dan Hasil Kali Akar
PK 2x² + 5x − 3 = 0. Tentukan jumlah dan hasil kali akar tanpa mencari akarnya.

**Penyelesaian:**
a = 2, b = 5, c = −3
x₁ + x₂ = −b/a = −5/2
x₁ · x₂ = c/a = −3/2

### Menyusun PK Baru dari Akar

Kalau akar-akarnya x₁ dan x₂ diketahui, PK baru bisa disusun dengan:

$$x^2 - (x_1 + x_2)x + (x_1 \cdot x_2) = 0$$

#### Contoh 9: Menyusun PK Baru
Susun PK yang akar-akarnya 5 dan −2!

**Penyelesaian:**
x₁ + x₂ = 5 + (−2) = 3
x₁ · x₂ = 5 × (−2) = −10
PK: x² − 3x + (−10) = 0 → **x² − 3x − 10 = 0**

#### Contoh 10: Akar Pecahan
Susun PK yang akar-akarnya ½ dan −⅓!

**Penyelesaian:**
x₁ + x₂ = ½ + (−⅓) = ³/₆ − ²/₆ = ⅙
x₁ · x₂ = ½ × (−⅓) = −⅙
PK: x² − (⅙)x + (−⅙) = 0
Kalikan 6: **6x² − x − 1 = 0**

#### Contoh 11 (HOTS): Hubungan Antarakar
PK x² − 3x + 1 = 0 dengan akar x₁ dan x₂. Susun PK baru dengan akar (x₁ + 2) dan (x₂ + 2)!

**Penyelesaian:**
Dari PK asli: x₁ + x₂ = 3, x₁·x₂ = 1
Jumlah akar baru: (x₁ + 2) + (x₂ + 2) = 3 + 4 = 7
Hasil kali akar baru: (x₁ + 2)(x₂ + 2) = x₁x₂ + 2(x₁ + x₂) + 4 = 1 + 6 + 4 = 11
PK baru: **x² − 7x + 11 = 0**

❌→✅ **Miskonsepsi Jumlah & Hasil Kali:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "x₁ + x₂ = b/a (tanpa minus)" | ❌ — harusnya **−**b/a |
| "x₁ · x₂ = −c/a" | ❌ — yang benar c/a (tanpa minus) |
| "PK baru: x² + (x₁+x₂)x + (x₁·x₂) = 0" | ❌ — rumusnya **x² − (x₁+x₂)x + (x₁·x₂) = 0** |

---

## E. FUNGSI KUADRAT DAN GRAFIKNYA

**Fungsi kuadrat:** f(x) = ax² + bx + c, dengan a ≠ 0.

Grafik fungsi kuadrat berbentuk **parabola**.

### Perbedaan dengan Persamaan Kuadrat

| Persamaan Kuadrat | Fungsi Kuadrat |
|------------------|---------------|
| ax² + bx + c = 0 | f(x) = ax² + bx + c |
| Mencari x (akar) | Hubungan x dengan f(x) |
| Biasanya 2 nilai x | Nilai x tak terbatas |
| Titik potong sumbu x | Grafik parabola |

### Langkah Menggambar Grafik f(x) = ax² + bx + c

1. **Titik potong sumbu y** (x = 0) → (0, c).
2. **Titik potong sumbu x** (y = 0) → selesaikan ax² + bx + c = 0.
   - D > 0: 2 titik potong.
   - D = 0: 1 titik (menyinggung).
   - D < 0: tidak memotong.
3. **Sumbu simetri:** x = −b/(2a).
4. **Titik puncak:** (−b/(2a), D/(−4a)).
5. **Titik bantu** beberapa titik untuk memudahkan gambar.
6. **Gambar parabola** melalui semua titik.

#### Contoh 12: Menggambar Grafik
Gambar grafik f(x) = x² − 4x + 3.

**Penyelesaian:**
1. Titik potong sumbu y: (0, 3).
2. Titik potong sumbu x: x² − 4x + 3 = 0 → (x − 1)(x − 3) = 0 → x = 1, x = 3 → (1, 0) dan (3, 0).
3. Sumbu simetri: x = −(−4)/(2×1) = 4/2 = 2.
4. Titik puncak: f(2) = 4 − 8 + 3 = −1 → (2, −1). Karena a > 0, parabola terbuka ke atas (nilai minimum).
5. Titik bantu: (−1, 8) dan (4, 3).
6. Gambar parabola.

❌→✅ **Miskonsepsi Grafik:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Parabola selalu terbuka ke atas" | ❌ — a > 0 ke atas, a < 0 ke bawah |
| "Titik potong sumbu x pasti ada" | ❌ — hanya jika D ≥ 0 |
| "Makin besar a, makin lebar parabola" | ❌ — makin besar |a|, makin **sempit** |

### Pengaruh Koefisien pada Grafik

| Koefisien | Pengaruh |
|-----------|---------|
| **a > 0** | Parabola terbuka ke atas (nilai minimum) |
| **a < 0** | Parabola terbuka ke bawah (nilai maksimum) |
| **|a| besar** | Parabola sempit (curam) |
| **|a| kecil** | Parabola lebar (landai) |
| **c** | Titik potong sumbu y |
| **b** | Memengaruhi posisi sumbu simetri |

---

## F. APLIKASI FUNGSI KUADRAT

### Langkah Menyelesaikan Soal Cerita

1. Identifikasi variabel.
2. Buat model matematika (fungsi kuadrat).
3. Tentukan titik puncak (x = −b/(2a), y = f(−b/(2a))).
4. Interpretasi solusi dalam konteks soal.
5. Verifikasi kewajaran.

### Contoh 13: Luas Maksimum
Pak Budi punya pagar 100 m untuk memagari kebun persegi panjang. Tentukan ukuran agar luas maksimum!

**Penyelesaian:**
Misal panjang = p, lebar = l.
Keliling: 2(p + l) = 100 → p + l = 50 → l = 50 − p.
Luas: L = p × l = p(50 − p) = 50p − p².
L(p) = −p² + 50p, a = −1, b = 50.
Luas maksimum saat: p = −b/(2a) = −50/(2(−1)) = 25 m.
l = 50 − 25 = 25 m.
L maks = 25 × 25 = 625 m².

**Kesimpulan:** Kebun berbentuk persegi 25 m × 25 m, luas 625 m².

### Contoh 14: Lintasan Parabola
Ketinggian bola basket: h(t) = −2t² + 8t + 2 (h dalam meter, t dalam detik). Tentukan ketinggian maksimum!

**Penyelesaian:**
a = −2, b = 8.
Waktu maks: t = −8/(2(−2)) = 2 detik.
Tinggi maks: h(2) = −2(4) + 16 + 2 = 10 meter.

### Contoh 15: Keuntungan Maksimum
Toko roti untung U(x) = −100x² + 4000x − 15000 (x = bungkus roti). Tentukan produksi agar untung maks!

**Penyelesaian:**
a = −100, b = 4000.
x = −4000/(2(−100)) = −4000/(−200) = 20 bungkus.
U(20) = −100(400) + 4000(20) − 15000 = −40000 + 80000 − 15000 = Rp 25.000.

❌→✅ **Miskonsepsi Soal Cerita:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Soal cerita cukup pakai rumus langsung" | ❌ — harus baca, identifikasi variabel, buat model dulu |
| "Setelah dapat x, selesai" | ❌ — tergantung yang ditanya. Kadang perlu cari y-nya (nilai maks) |
| "Makin banyak produksi, makin besar untung" | ❌ — ada titik optimal. Produksi berlebih bisa turunkan untung |

---

## LATIHAN SOAL

### Soal 1 (Dasar)
Tentukan akar PK dengan faktorisasi:
a. x² + 8x + 15 = 0
b. x² − 3x − 10 = 0

**Kunci:**
a. (x + 3)(x + 5) = 0 → x = −3 atau x = −5
b. (x − 5)(x + 2) = 0 → x = 5 atau x = −2

### Soal 2 (Dasar)
Tentukan akar PK dengan rumus ABC:
a. x² + 4x − 21 = 0
b. 2x² − 5x − 3 = 0

**Kunci:**
a. a = 1, b = 4, c = −21, D = 16 + 84 = 100, x = (−4 ± 10)/2 → x = 3 atau x = −7
b. a = 2, b = −5, c = −3, D = 25 + 24 = 49, x = (5 ± 7)/4 → x = 3 atau x = −½

### Soal 3 (Menengah)
Tentukan diskriminan dan jenis akar: 4x² − 4x + 1 = 0.

**Kunci:**
a = 4, b = −4, c = 1, D = 16 − 16 = 0, akar real kembar.

### Soal 4 (Menengah)
Susun PK yang akar-akarnya −3 dan 7.

**Kunci:**
x₁ + x₂ = 4, x₁·x₂ = −21, PK: x² − 4x − 21 = 0

### Soal 5 (HOTS)
Tentukan nilai m agar PK x² + (m − 2)x + 9 = 0 memiliki akar kembar!

**Kunci:**
Syarat: D = 0.
D = (m − 2)² − 4(1)(9) = m² − 4m + 4 − 36 = m² − 4m − 32 = 0
(m − 8)(m + 4) = 0
m = 8 atau m = −4

### Soal 6 (HOTS)
Roket mainan: h(t) = 24t − 3t² (h dalam meter, t dalam detik).
a. Tentukan tinggi maksimum!
b. Kapan roket kembali ke tanah?

**Kunci:**
a. a = −3, b = 24, t = −24/(2(−3)) = 4 detik, h(4) = 96 − 48 = 48 meter.
b. h(t) = 0 → 24t − 3t² = 0 → 3t(8 − t) = 0 → t = 0 (saat awal) atau t = 8 detik.

---

## VOCABULARY BANK

| Istilah | Arti |
|---------|------|
| Persamaan kuadrat | ax² + bx + c = 0 |
| Fungsi kuadrat | f(x) = ax² + bx + c |
| Akar PK | Nilai x yang memenuhi PK |
| Diskriminan | D = b² − 4ac |
| Faktorisasi | Memecah PK menjadi faktor-faktor |
| Kuadrat sempurna | (x + p)² = q |
| Rumus ABC | x = (−b ± √D)/(2a) |
| Parabola | Grafik fungsi kuadrat berbentuk lengkung |
| Sumbu simetri | Garis tengah parabola |
| Titik puncak | Titik tertinggi/terendah parabola |
| Nilai maksimum | Nilai terbesar fungsi (a < 0) |
| Nilai minimum | Nilai terkecil fungsi (a > 0) |
| Optimasi | Mencari nilai maksimum/minimum |
| Koefisien | Bilangan di depan variabel |
| Konstanta | Bilangan tanpa variabel |

---

## RANGKUMAN

1. **Bentuk umum PK:** ax² + bx + c = 0, a ≠ 0.
2. **Tiga metode penyelesaian PK:** faktorisasi, melengkapkan kuadrat sempurna, rumus ABC.
3. **Diskriminan** D = b² − 4ac menentukan jenis akar.
4. **Jumlah dan hasil kali akar:** x₁ + x₂ = −b/a, x₁·x₂ = c/a.
5. **Menyusun PK baru:** x² − (x₁+x₂)x + (x₁·x₂) = 0.
6. **Fungsi kuadrat:** f(x) = ax² + bx + c, grafik = parabola.
7. **Sumbu simetri:** x = −b/(2a); **Titik puncak:** (−b/(2a), D/(−4a)).
8. **a > 0** → parabola ke atas (minimum); **a < 0** → ke bawah (maksimum).
9. **Aplikasi:** luas maksimum, lintasan parabola, keuntungan optimal.
10. Soal cerita → identifikasi variabel → model → hitung puncak → interpretasi.

Selamat belajar, kelas 9! Ingat: rumus hanyalah alat. Yang penting adalah pemahaman kenapa parabola berbentuk seperti itu dan bagaimana ia menjelaskan dunia di sekitar kalian. Latihan terus, dan jangan malu bertanya kalau ada yang belum jelas!
