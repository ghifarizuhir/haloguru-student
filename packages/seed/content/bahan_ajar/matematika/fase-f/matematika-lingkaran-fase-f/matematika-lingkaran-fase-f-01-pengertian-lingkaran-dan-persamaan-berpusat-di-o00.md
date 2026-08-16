---
source_slug: matematika-lingkaran-fase-f
part: 1
part_title: Pengertian Lingkaran dan Persamaan Berpusat di O(0,0)
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 1: Pengertian Lingkaran dan Persamaan Berpusat di O(0,0)"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Pengertian Lingkaran dan Persamaan Berpusat di O(0,0)

## Tujuan Bagian

Di bagian ini kita kupas tuntas beda skalar dan vektor — bukan cuma hafal contohnya. Setelah selesai, kamu bakal bisa:
- Memahami **kenapa** lingkaran didefinisikan sebagai tempat kedudukan titik berjarak sama — bukan cuma menghafal definisi.
- Menurunkan persamaan x² + y² = r² dari definisi dan Teorema Pythagoras, langkah demi langkah.
- Menjelaskan hubungan geometri antara jari-jari, titik pada lingkaran, dan pusat.
- Membedakan persamaan lingkaran dari kurva lain (elips, hiperbola) dan mengenali sifat uniknya.

## Konsep Mendalam

### Mengapa Harus "Tempat Kedudukan Titik"?

Coba bayangkan: kamu diminta merancang taman dengan pohon di tengah, dan semua bunga **harus berjarak sama** dari pohon itu. Pertanyaannya: **berapa banyak titik yang berjarak 5 meter dari pohon?** Tak terbatas! Apakah 5 meter, 10 meter, 15 meter? **Semua titik yang berjarak tepat 5 meter**.

Nah, **himpunan semua titik yang berjarak sama** inilah yang kita sebut lingkaran. Bukan sekadar kurva cantik — ini adalah **definisi berbasis logika**: semua titik memenuhi syarat jarak yang sama ke pusat.

Mengapa penting membedakan ini? Karena ketika kamu memahami lingkaran sebagai "himpunan", maka **setiap soal tentang lingkaran menjadi soal tentang jarak**. Dan jarak diukur dengan **Teorema Pythagoras**.

### Menurunkan x² + y² = r² dari Pertama

Kita letakkan pusat di O(0,0). Ambil titik sembarang P(x, y) yang berada pada lingkaran. Karena P berada pada lingkaran, jaraknya ke O **pasti** sama dengan r.

Rumus jarak antara dua titik P(x, y) dan O(0,0):

d = √(x² + y²)

Karena jarak itu harus sama dengan r:

√(x² + y²) = r

Kuadratkan kedua ruas (kedua ruas positif, jadi boleh dikuadratkan tanpa kehilangan solusi):

**x² + y² = r²**

Itu saja! Tidak ada rumus ajaib — hanya Pythagoras + definisi jarak. Setiap titik (x, y) yang memenuhi persamaan ini **pasti** berjarak r dari O. Setiap titik yang tidak memenuhi persamaan ini **pasti bukan** pada lingkaran.

### Makna Fisis dari x² + y² = r²

Perhatikan: x² + y² = r² **bukan** persamaan kuadrat dalam satu variabel — ini adalah hubungan antara dua variabel x dan y. Bentuknya simetris, artinya:
- Jika (a, b) memenuhi, maka (−a, b), (a, −b), (−a, −b) juga memenuhi.
- Lingkaran **simetri terhadap kedua sumbu dan titik pusat**.

Intuisi: x² adalah "kontribusi arah horizontal", y² adalah "kontribusi arah vertikal". Jumlah kuadrat keduanya harus **selalu sama** dengan r² — tidak lebih, tidak kurang.

## Contoh Bertingkat

**Contoh 1 (Mudah): Melalui Titik Tertentu**

Tentukan persamaan lingkaran berpusat di O(0,0) yang melalui titik (5, 12).

*Pembahasan:*
- Langkah 1: Cari jari-jari — yaitu jarak dari O(0,0) ke (5, 12).
  
  r = √(5² + 12²) = √(25 + 144) = √169 = 13

- Langkah 2: Substitusikan r ke dalam x² + y² = r²:
  
  **x² + y² = 169**

- Langkah 3: Verifikasi dengan titik (5, 12):
  
  5² + 12² = 25 + 144 = 169 ✓

**Contoh 2 (Menengah): Menentukan Jari-jari dari Persamaan**

Diketahui lingkaran x² + y² = 49. Tentukan:
(a) Jari-jarinya.
(b) Apakah titik (7, 0) berada pada lingkaran?
(c) Apakah titik (6, 2) berada pada lingkaran?

*Pembahasan:*
- (a) Dari x² + y² = 49, bandingkan dengan x² + y² = r²:
  
  r² = 49 → **r = 7**

- (b) Substitusikan (7, 0):
  
  7² + 0² = 49 + 0 = 49 ✓ → Titik (7, 0) **berada pada** lingkaran (di ujung sumbu x positif).

- (c) Substitusikan (6, 2):
  
  6² + 2² = 36 + 4 = 40
  
  Karena 40 ≠ 49, titik (6, 2) **tidak berada pada** lingkaran.

**Contoh 3 (Menantang — HOTS): Lingkaran Melalui Titik Negatif dan Hubungan Jarak**

Suatu lingkaran berpusat di O(0,0) melalui titik (−8, 6). Tentukan:
(a) Persamaan lingkarannya.
(b) Jika titik Q berada pada lingkaran dengan absis x = 0 (sumbu y), apa koordinatnya?
(c) Berapa banyak titik pada lingkaran yang berjarak 10 dari titik (0, 0) yang dihitung dengan membentuk segitiga siku-siku?

*Pembahasan:*
- (a) Cari jari-jari dari jarak O ke (−8, 6):
  
  r = √((−8)² + 6²) = √(64 + 36) = √100 = 10
  
  Persamaan: **x² + y² = 100**

- (b) Pada sumbu y, x = 0:
  
  0² + y² = 100 → y² = 100 → y = ±10
  
  Jadi titiknya adalah **(0, 10) dan (0, −10)** (dua titik di ujung sumbu y).

- (c) Setiap titik pada lingkaran x² + y² = 100 memiliki jarak 10 dari O (karena r = 10). Jadi **setiap titik pada lingkaran** — artinya tak terhingga titik memenuhi syarat "berjarak 10 dari (0,0)".

## Miskonsepsi Umum

- ❌ "Lingkaran adalah area/wilayah yang dibatasi oleh garis melingkar." → ✅ Lingkaran **adalah garis melingkar itu sendiri**, bukan areanya. Area itu disebut **disk** atau **piringan lingkaran**. Persamaan x² + y² = r² adalah lingkaran; pertidaksamaan x² + y² ≤ r² adalah disk.

- ❌ "Kalau persamaan x² + y² = r², berarti x dan y harus positif." → ✅ Tidak! x dan y boleh positif, negatif, atau nol. Contoh: (−5, 12) memenuhi x² + y² = 169. Tanda minus hilang karena dikuadratkan.

- ❌ "Jika r = 5, berarti hanya titik-titik (5, 0), (0, 5), dst yang berada pada lingkaran." → ✅ Salah. Ada infinitas titik! Misalnya (3, 4), (4, 3), (−5, 0), (−3, −4), dll. Semuanya memenuhi x² + y² = 25.

- ❌ "Persamaan x² + y² = r² berarti x² = 25 dan y² = 25 (pada lingkaran r = 5)." → ✅ Tidak! x² + y² = 25 berarti **jumlah** kuadrat keduanya 25, bukan masing-masing bernilai 25. Misalnya x² = 9, y² = 16 → 9 + 16 = 25. ✓

## Koneksi & Aplikasi

- **Ke geometri analitik:** Lingkaran adalah contoh pertama kurva dengan dua variabel yang bukan garis lurus. Ini membuka dunia **conic sections** (elips, hiperbola, parabola).

- **Ke trigonometri:** Setiap titik pada lingkaran x² + y² = r² bisa ditulis sebagai (r cos θ, r sin θ) untuk sudut θ tertentu. Ini adalah jembatan ke **parametrization** dan trigonometri polar.

- **Aplikasi dunia nyata:**
  - Jangkauan antena pemancar (pada peta, koordinat pusat antena, radius jangkauan).
  - Zona keamanan aman di sekitar suatu lokasi (misalnya radius aman evakuasi gempa).
  - Pergerakan satelit atau planet pada orbit melingkar.

## Latihan Mandiri

1. Tentukan persamaan lingkaran berpusat di O(0,0) yang melalui titik (3, 4).

2. Lingkaran dengan persamaan x² + y² = 36 melalui berapa titik pada garis y = x? Carilah koordinat titik-titik tersebut.

3. Apakah titik (√5, √5) berada pada lingkaran x² + y² = 10? Jelaskan!

4. Sebuah lingkaran berpusat di O mempunyai jari-jari 13. Titik (12, y) berada pada lingkaran. Tentukan nilai y.

5. (HOTS) Dua titik A(a, 0) dan B(0, b) keduanya berada pada lingkaran x² + y² = 25, dengan a > 0 dan b > 0. Tentukan hubungan antara a dan b.

## Kunci Jawaban

1. Jari-jari r = √(3² + 4²) = √25 = 5. Persamaan: **x² + y² = 25**.

2. Substitusikan y = x ke x² + y² = 36:
   x² + x² = 36 → 2x² = 36 → x² = 18 → x = ±3√2
   
   Titiknya: **(3√2, 3√2) dan (−3√2, −3√2)** (2 titik).

3. Substitusikan: (√5)² + (√5)² = 5 + 5 = 10 ✓ → **Ya, titik tersebut pada lingkaran**.

4. Titik (12, y) pada x² + y² = 169:
   12² + y² = 169 → 144 + y² = 169 → y² = 25 → **y = ±5**.

5. Titik A(a, 0): a² + 0² = 25 → a = 5 (karena a > 0).
   Titik B(0, b): 0² + b² = 25 → b = 5 (karena b > 0).
   
   **Hubungan: a = b = 5** (atau a² + b² = 50, tapi nilai spesifiknya a = b = 5).

## Rangkuman

- Lingkaran adalah **himpunan semua titik berjarak r dari satu pusat** — ini adalah definisi berbasis tempat kedudukan.
- Persamaan x² + y² = r² berasal langsung dari **Teorema Pythagoras** dan definisi jarak antara dua titik.
- Setiap pasangan (x, y) yang memenuhi x² + y² = r² berada **tepat pada tepi** lingkaran.
- Lingkaran bersifat **simetri** terhadap kedua sumbu dan titik pusat — akibat dari kuadrat yang membuat tanda hilang.
- Jari-jari dapat ditentukan dari setiap titik yang diketahui pada lingkaran dengan menghitung jarak ke pusat O.
