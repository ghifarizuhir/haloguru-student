---
source_slug: matematika-lingkaran-fase-f
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Lingkaran

Halo! Pernahkah kamu memperhatikan bagaimana menara pemancar Wi-Fi menyebarkan sinyal ke sekitarnya — berbentuk bulat, sama rata ke segala arah? Atau bagaimana para insinyur merancang roda gigi dan rel melingkar dengan presisi tinggi? Di balik semua itu terdapat satu konsep matematika yang elegan: **persamaan lingkaran**.

Bab ini akan membawa kamu dari pengertian dasar lingkaran di bidang koordinat, sampai ke hal yang lebih menantang yaitu menentukan garis singgung. Santai saja — kita akan mengupasnya langkah demi langkah, dengan analogi nyata dan latihan soal yang terarah. Siapkan pensilmu!

## Apa yang Akan Kamu Pelajari

- Apa itu lingkaran sebagai tempat kedudukan titik dan bagaimana menuliskannya sebagai persamaan
- Persamaan lingkaran berpusat di O(0,0) dan cara menurunkannya dari Teorema Pythagoras
- Persamaan lingkaran berpusat di titik sembarang (a, b)
- Cara mengubah bentuk umum lingkaran ke bentuk baku dengan melengkapkan kuadrat
- Cara menentukan apakah sebuah titik berada di dalam, pada, atau di luar lingkaran
- Cara menentukan kedudukan sebuah garis terhadap lingkaran menggunakan diskriminan
- Cara menyusun persamaan garis singgung lingkaran — di titik pada lingkaran, dengan gradien tertentu, maupun dari titik di luar lingkaran

---

## 1. Pengertian Lingkaran dan Persamaan Berpusat di O(0,0)

Sebelum bicara rumus, mari kita bayangkan dulu.

Ambil sebuah paku, tancapkan ke papan. Ikat seutas tali ke paku itu, pegang ujung tali lainnya dengan pensil, lalu putar pensilmu mengelilingi paku sambil tali terus tegang. Garis yang terbentuk itulah **lingkaran** — himpunan semua titik yang berjarak sama dari satu titik tetap.

Titik tetap itu disebut **pusat**, dan jarak tetap itu disebut **jari-jari (r)**.

Secara formal: lingkaran adalah **tempat kedudukan titik-titik pada bidang yang berjarak sama (r) dari satu titik pusat**.

### Menurunkan Persamaan dari Teorema Pythagoras

Letakkan pusatnya di titik asal O(0,0). Ambil sembarang titik P(x, y) yang terletak pada lingkaran. Karena jaraknya ke O selalu r, maka berdasarkan rumus jarak:

√(x² + y²) = r

Kuadratkan kedua ruas:

**x² + y² = r²**

Inilah persamaan lingkaran berpusat di O(0,0) dengan jari-jari r. Mudah, bukan? Kamu sebenarnya sudah menggunakan Teorema Pythagoras tanpa sadar!

> **Tahukah kamu?** Persamaan x² + y² = r² bisa dibaca sebagai: "jumlah kuadrat koordinat x dan y selalu sama dengan kuadrat jari-jari." Setiap titik yang memenuhi persamaan ini tepat berada di tepi lingkaran — tidak masuk ke dalam, tidak keluar.

### Contoh Soal 1

Tentukan persamaan lingkaran berpusat di O(0,0) yang melalui titik (6, 8).

**Penyelesaian:**

Pertama, cari jari-jarinya — yaitu jarak dari O ke titik (6, 8):

r = √(6² + 8²) = √(36 + 64) = √100 = 10

Maka persamaan lingkarannya: **x² + y² = 100**

Cek: substitusikan (6, 8) → 6² + 8² = 36 + 64 = 100 ✓

---

## 2. Persamaan Lingkaran Berpusat di (a, b)

Bagaimana kalau pusatnya bukan di O, melainkan di titik sembarang (a, b)?

Prinsipnya sama persis. Ambil titik P(x, y) pada lingkaran. Jaraknya ke pusat (a, b) harus selalu r:

√((x − a)² + (y − b)²) = r

Kuadratkan kedua ruas, dan kamu mendapat **bentuk baku** persamaan lingkaran:

**(x − a)² + (y − b)² = r²**

Keunggulan bentuk baku: pusat dan jari-jari langsung terbaca tanpa perhitungan tambahan.

Bayangkan sebuah menara pemancar di koordinat (3, 2) dengan jangkauan 7 km. Daerah jangkauannya adalah lingkaran (x − 3)² + (y − 2)² = 49. Setiap kota yang koordinatnya memenuhi pertidaksamaan itu akan mendapat sinyal!

> **Penting!** Perhatikan tanda kurung. (x − a)² berarti pusatnya di x = +a, bukan −a. Jangan tertukar tanda!

### Contoh Soal 2

Tentukan persamaan lingkaran berpusat di (3, −2) dan melalui titik (7, 1).

**Penyelesaian:**

Cari jari-jari terlebih dahulu — jarak dari pusat (3, −2) ke titik (7, 1):

r = √((7 − 3)² + (1 − (−2))²) = √(4² + 3²) = √(16 + 9) = √25 = 5

Substitusikan ke bentuk baku dengan a = 3, b = −2, r = 5:

**(x − 3)² + (y + 2)² = 25**

Cek: substitusikan (7, 1) → (7−3)² + (1+2)² = 16 + 9 = 25 ✓

---

## 3. Bentuk Umum Persamaan Lingkaran

Kadang persamaan lingkaran tidak hadir dalam bentuk baku yang rapi. Ia hadir dalam wujud lain yang disebut **bentuk umum**:

**x² + y² + Ax + By + C = 0**

Bentuk ini diperoleh dengan menjabarkan bentuk baku (x − a)² + (y − b)² = r² lalu memindahkan semua suku ke satu ruas.

Hubungan antara A, B, C dengan pusat dan jari-jari:
- Pusat: (−A/2, −B/2)
- Jari-jari: r = √((A/2)² + (B/2)² − C)

### Mengubah Bentuk Umum ke Bentuk Baku: Teknik Melengkapkan Kuadrat

Ini adalah teknik aljabar yang paling sering dipakai di bab ini. Langkahnya:

1. Pindahkan konstanta C ke ruas kanan.
2. Kelompokkan suku-suku x dan suku-suku y.
3. Lengkapi kuadrat masing-masing kelompok — tambahkan nilai yang sama ke kedua ruas.
4. Tulis hasilnya dalam bentuk (x − a)² + (y − b)².

> **Tahukah kamu?** Melengkapkan kuadrat artinya menambahkan suatu bilangan agar ekspresi x² + px bisa ditulis sebagai (x + p/2)². Bilangan yang ditambahkan adalah (p/2)². Ingat: apa yang ditambahkan ke ruas kiri harus ditambahkan juga ke ruas kanan!

### Contoh Soal 3

Tentukan pusat dan jari-jari lingkaran x² + y² − 6x + 4y − 12 = 0.

**Penyelesaian:**

Pindahkan konstanta ke kanan dan kelompokkan:

(x² − 6x) + (y² + 4y) = 12

Lengkapi kuadrat untuk x: tambahkan (6/2)² = 9 ke kedua ruas.
Lengkapi kuadrat untuk y: tambahkan (4/2)² = 4 ke kedua ruas.

(x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4

(x − 3)² + (y + 2)² = 25

Jadi: **pusat (3, −2)** dan **jari-jari r = √25 = 5**.

---

## 4. Kedudukan Titik terhadap Lingkaran

Setelah kamu punya persamaan lingkaran, kamu bisa menguji posisi titik mana saja terhadapnya. Tiga kemungkinan:

- Titik berada **di dalam** lingkaran (lebih dekat ke pusat daripada r)
- Titik berada **pada** lingkaran (tepat berjarak r dari pusat)
- Titik berada **di luar** lingkaran (lebih jauh dari pusat daripada r)

Untuk lingkaran x² + y² = r², cukup substitusikan koordinat titik (x₁, y₁) dan bandingkan hasilnya dengan r²:

| Hasil substitusi | Kedudukan |
| --- | --- |
| x₁² + y₁² < r² | Di **dalam** lingkaran |
| x₁² + y₁² = r² | **Pada** lingkaran |
| x₁² + y₁² > r² | Di **luar** lingkaran |

Untuk bentuk umum x² + y² + Ax + By + C = 0, substitusikan (x₁, y₁) ke seluruh ruas kiri, lalu bandingkan hasilnya dengan 0 (negatif = di dalam, nol = pada, positif = di luar).

Analogi: bayangkan kamu berdiri di alun-alun kota. Ada taman melingkar di tengahnya. Kamu cukup mengukur jarakmu ke pusat taman — lebih kecil dari r berarti kamu di dalam, sama dengan r berarti kamu tepat di tepinya, lebih besar berarti kamu di luar.

### Contoh Soal 4

Tentukan kedudukan titik (4, 3) terhadap lingkaran x² + y² = 16.

**Penyelesaian:**

Substitusikan (4, 3) ke ruas kiri:

4² + 3² = 16 + 9 = 25

Bandingkan dengan r² = 16. Karena **25 > 16**, maka titik (4, 3) berada **di luar** lingkaran.

---

## 5. Kedudukan Garis terhadap Lingkaran

Sekarang bukan lagi titik, melainkan sebuah garis. Ada tiga kemungkinan posisi garis terhadap lingkaran:

- **Memotong** — garis menembus lingkaran di **dua titik**
- **Menyinggung** — garis menyentuh lingkaran tepat di **satu titik**
- **Tidak memotong** — garis sama sekali **tidak bersentuhan** dengan lingkaran

### Cara Menentukan Kedudukan: Diskriminan

Substitusikan persamaan garis ke persamaan lingkaran. Hasilnya adalah persamaan kuadrat dalam satu variabel. Nilai **diskriminan D = b² − 4ac** menentukan segalanya:

| Nilai D | Kedudukan garis |
| --- | --- |
| D > 0 | **Memotong** di dua titik |
| D = 0 | **Menyinggung** di satu titik |
| D < 0 | **Tidak memotong** |

> **Tahukah kamu?** Ada cara alternatif: hitung jarak d dari pusat lingkaran ke garis menggunakan rumus jarak titik ke garis, lalu bandingkan dengan r. Jika d = r → menyinggung, d < r → memotong, d > r → tidak memotong. Kedua metode memberikan hasil yang sama!

### Contoh Soal 5

Tentukan kedudukan garis y = x + 4 terhadap lingkaran x² + y² = 8.

**Penyelesaian:**

Substitusikan y = x + 4 ke x² + y² = 8:

x² + (x + 4)² = 8

x² + x² + 8x + 16 = 8

2x² + 8x + 8 = 0

Bagi dengan 2: x² + 4x + 4 = 0

Hitung diskriminan: D = 4² − 4(1)(4) = 16 − 16 = **0**

Karena D = 0, garis **menyinggung** lingkaran di satu titik.

(Titik singgungnya dapat ditemukan dengan menyelesaikan x² + 4x + 4 = 0 → (x+2)² = 0 → x = −2, y = −2 + 4 = 2. Jadi titik singgungnya (−2, 2).)

---

## 6. Garis Singgung di Titik pada Lingkaran

Ini adalah topik yang paling sering muncul di soal ujian, dan ada cara cepatnya!

Jika kamu sudah tahu bahwa titik (x₁, y₁) **berada tepat pada** lingkaran, kamu bisa langsung menuliskan persamaan garis singgungnya dengan aturan **bagi adil** (atau dikenal sebagai substitusi setengah):

Untuk lingkaran **x² + y² = r²**, garis singgung di titik (x₁, y₁):

**x₁·x + y₁·y = r²**

Untuk lingkaran **(x − a)² + (y − b)² = r²**, garis singgung di titik (x₁, y₁):

**(x₁ − a)(x − a) + (y₁ − b)(y − b) = r²**

Kenapa rumus ini bekerja? Karena garis singgung di sebuah titik **selalu tegak lurus** terhadap jari-jari di titik singgung itu. Aturan bagi adil secara otomatis memanfaatkan sifat tegak lurus ini.

> **Penting!** Pastikan terlebih dahulu bahwa titik (x₁, y₁) memang berada **pada** lingkaran (substitusikan ke persamaan lingkaran, hasilnya harus persis r²). Kalau titiknya tidak pada lingkaran, rumus ini tidak berlaku.

### Contoh Soal 6

Tentukan persamaan garis singgung lingkaran x² + y² = 25 di titik (3, 4).

**Penyelesaian:**

Periksa dulu: 3² + 4² = 9 + 16 = 25 = r² ✓. Titik (3, 4) memang pada lingkaran.

Gunakan x₁·x + y₁·y = r² dengan x₁ = 3, y₁ = 4, r² = 25:

**3x + 4y = 25**

Jadi persamaan garis singgungnya adalah 3x + 4y = 25.

---

## 7. Garis Singgung dengan Gradien Tertentu dan dari Titik Luar

### Garis Singgung dengan Gradien m

Untuk lingkaran x² + y² = r², semua garis singgung bergradien m memenuhi rumus:

**y = mx ± r√(1 + m²)**

Tanda ± menunjukkan ada **dua** garis singgung yang bergradien sama, terletak di sisi berlawanan lingkaran — seperti dua garis sejajar yang mengapit lingkaran dari kiri dan kanan (atau atas dan bawah).

### Garis Singgung dari Titik di Luar Lingkaran

Jika titik P berada **di luar** lingkaran, dari titik itu dapat ditarik tepat **dua** garis singgung ke lingkaran tersebut.

Langkah umum:
1. Misalkan garis melalui titik luar dengan gradien m: y − y₀ = m(x − x₀).
2. Substitusikan ke persamaan lingkaran untuk mendapat persamaan kuadrat.
3. Syaratkan D = 0 (garis menyinggung) → diperoleh persamaan dalam m.
4. Selesaikan untuk mendapat dua nilai m, lalu tulis persamaan kedua garisnya.

> **Tahukah kamu?** Dua garis singgung dari titik luar punya properti menarik: panjang ruas garis dari titik luar ke masing-masing titik singgung **selalu sama**. Properti ini digunakan di banyak konstruksi geometri!

### Contoh Soal 7

Tentukan persamaan garis singgung lingkaran x² + y² = 9 yang bergradien 2.

**Penyelesaian:**

Gunakan y = mx ± r√(1 + m²) dengan m = 2 dan r = 3 (karena r² = 9):

y = 2x ± 3√(1 + 2²) = 2x ± 3√5

Jadi ada dua garis singgung: **y = 2x + 3√5** dan **y = 2x − 3√5**.

Kedua garis ini sejajar (bergradien sama) dan berada di sisi berlawanan lingkaran.

---

## 8. Memodelkan Situasi Nyata dengan Persamaan Lingkaran

Setelah memahami semua konsep di atas, kini saatnya melihat bagaimana lingkaran muncul dalam kehidupan nyata.

**Jangkauan sinyal pemancar.** Sebuah menara pemancar di koordinat (2, 3) memiliki jangkauan 10 km. Daerah jangkauannya dimodelkan dengan (x − 2)² + (y − 3)² = 100. Kota di koordinat (8, 11): apakah terjangkau?

Substitusi: (8−2)² + (11−3)² = 36 + 64 = 100. Hasilnya tepat 100 — kota itu berada **tepat di tepi** jangkauan!

**Orbit satelit.** Satelit pada orbit melingkar sempurna dengan jari-jari 7000 km dari pusat bumi dapat dimodelkan dengan persamaan lingkaran (dengan pusat bumi sebagai O). Ketinggian orbitnya bisa dihitung dari jari-jari bumi ≈ 6371 km.

**Zona dampak gempa.** Jika episentrum gempa berada di (0, 0) dan getaran terasa di dalam radius 50 km, maka sebuah kota di (30, 40) perlu dicek: 30² + 40² = 900 + 1600 = 2500 < 2500? Tidak, 2500 = 2500, artinya tepat di batas zona.

---

## Ringkasan Rumus

Simpan tabel ini sebagai referensi cepat sebelum mengerjakan soal!

| Konsep | Rumus |
| --- | --- |
| Lingkaran berpusat O(0,0) | x² + y² = r² |
| Lingkaran berpusat (a,b) | (x − a)² + (y − b)² = r² |
| Bentuk umum | x² + y² + Ax + By + C = 0 |
| Pusat dari bentuk umum | (−A/2, −B/2) |
| Jari-jari dari bentuk umum | r = √((A/2)² + (B/2)² − C) |
| Kedudukan titik (x₁,y₁) — lingkaran O | Bandingkan x₁² + y₁² dengan r² |
| Kedudukan titik — bentuk umum | Substitusi (x₁,y₁) ke ruas kiri; hasilnya vs. 0 |
| Kedudukan garis | Diskriminan D = b² − 4ac setelah substitusi |
| Garis singgung di titik — lingkaran O | x₁·x + y₁·y = r² |
| Garis singgung di titik — pusat (a,b) | (x₁−a)(x−a) + (y₁−b)(y−b) = r² |
| Garis singgung gradien m — lingkaran O | y = mx ± r√(1 + m²) |

---

## Rangkuman Singkat

- **Lingkaran** adalah himpunan titik berjarak sama (r) dari satu pusat. Ini langsung menghasilkan rumus dari Teorema Pythagoras.
- **Berpusat O(0,0):** x² + y² = r². **Berpusat (a,b):** (x−a)² + (y−b)² = r².
- **Bentuk umum** x² + y² + Ax + By + C = 0 diubah ke bentuk baku dengan **melengkapkan kuadrat** — tambahkan nilai yang sama ke kedua ruas, jangan sampai lupa!
- **Kedudukan titik**: substitusikan koordinat titik ke persamaan lingkaran, lalu bandingkan hasilnya dengan r² (atau dengan 0 untuk bentuk umum).
- **Kedudukan garis**: substitusikan persamaan garis ke lingkaran, hitung **diskriminan** — D > 0 memotong, D = 0 menyinggung, D < 0 tidak memotong.
- **Garis singgung di titik pada lingkaran**: gunakan aturan bagi adil x₁·x + y₁·y = r² (pastikan titiknya memang pada lingkaran terlebih dahulu!).
- **Garis singgung bergradien m**: y = mx ± r√(1 + m²) — selalu ada dua garis.
- **Lingkaran ada di mana-mana**: jangkauan sinyal, orbit satelit, desain roda, zona gempa — semuanya bisa dimodelkan dengan persamaan yang baru saja kamu pelajari.

Selamat belajar! Setiap kali kamu melihat roda berputar, antena memancarkan sinyal, atau planet mengorbit matahari — ingatlah bahwa di baliknya ada persamaan lingkaran yang menggambarkannya dengan tepat.
