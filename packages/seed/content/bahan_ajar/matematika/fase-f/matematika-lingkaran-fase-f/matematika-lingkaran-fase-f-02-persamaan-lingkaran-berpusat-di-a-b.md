---
source_slug: matematika-lingkaran-fase-f
part: 2
part_title: Persamaan Lingkaran Berpusat di (a, b)
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 2: Persamaan Lingkaran Berpusat di (a, b)"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Persamaan Lingkaran Berpusat di (a, b)

## Tujuan Bagian

Setelah selesai bagian ini, kamu bakal bisa:
- Memahami **transformasi geometri** dari O(0,0) ke pusat di (a, b) — tidak cuma rumus, tapi intuisi mengapa rumusnya berubah.
- Menurunkan bentuk baku (x − a)² + (y − b)² = r² dari definisi jarak.
- Langsung membaca pusat dan jari-jari dari persamaan tanpa perhitungan lagi.
- Mengenali tanda-tanda dalam persamaan — mengapa (x − a), bukan (x + a).

## Konsep Mendalam

### Translasi: Mengapa Rumus Berubah?

Ingat persamaan di Bagian 1: x² + y² = r². Ini **hanya berlaku** kalau pusat di O(0,0). Tapi bagaimana kalau pusat di tempat lain, misalnya (3, 2)?

Idenya sederhana: **jarak dari titik P(x, y) ke pusat (a, b) adalah √((x − a)² + (y − b)²)**. Ini langsung mengikuti dari rumus jarak titik ke titik.

Jadi kalau semua titik pada lingkaran harus berjarak r dari pusat (a, b):

√((x − a)² + (y − b)²) = r

Kuadratkan kedua ruas:

**(x − a)² + (y − b)² = r²**

Selesai! Ini **bukan rumus baru** — ini adalah **aplikasi ulang** dari definisi jarak dan Pythagoras, hanya dengan pusat yang bergeser.

### Mengapa (x − a) dan Bukan (x + a)?

Pertanyaan kritis yang sering membingungkan siswa. Mari kita lihat contoh nyata.

Pusat di (3, 2), jari-jari 5. Maka persamaan: **(x − 3)² + (y − 2)² = 25**.

Sekarang tanya: apakah titik (3, 7) berada pada lingkaran? (Ini titik di atas pusat, 5 satuan ke atas.)
- Substitusikan: (3−3)² + (7−2)² = 0 + 25 = 25 ✓ → **Ya, pada lingkaran**.

Jika salah pakai (x + 3), hasilnya: (3+3)² + (7+2)² = 36 + 81 = 117 ≠ 25 ✗ → Salah.

**Logika tanda:** Tanda minus di (x − a) berarti "koreksi kembali ke pusat". Ketika x = a, suku (x − a) menjadi nol — benar! Karena di x = a, kita berada segaris vertikal dengan pusat. Hanya y yang bergerak. Begitu sebaliknya untuk (y − b).

### Bentuk Baku: Pusat dan Jari-jari Langsung Terlihat

Keunggulan **(x − a)² + (y − b)² = r²** adalah:
- **Pusat** langsung terbaca: (a, b).
- **Jari-jari** langsung terbaca: r (akar kuadrat dari ruas kanan).

Tidak perlu hitung apapun — cukup lihat bentuk persamaan, pusat dan jari-jari sudah ketahuan.

Persamaan x² + y² = r² adalah **kasus khusus** di mana a = 0 dan b = 0.

## Contoh Bertingkat

**Contoh 1 (Mudah): Membaca Pusat dan Jari-jari**

Tentukan pusat dan jari-jari lingkaran (x − 2)² + (y + 3)² = 16.

*Pembahasan:*
- Bandingkan dengan (x − a)² + (y − b)² = r²:
  - (x − 2)² → a = 2
  - (y + 3)² = (y − (−3))² → b = −3
  - r² = 16 → r = 4

- **Pusat: (2, −3), Jari-jari: 4**.

**Contoh 2 (Menengah): Melalui Titik, Cari Persamaan**

Tentukan persamaan lingkaran berpusat di (−1, 4) yang melalui titik (2, 8).

*Pembahasan:*
- Langkah 1: Cari jari-jari — yaitu jarak dari pusat (−1, 4) ke titik (2, 8):
  
  r = √((2−(−1))² + (8−4)²) = √(3² + 4²) = √(9 + 16) = √25 = 5

- Langkah 2: Substitusikan a = −1, b = 4, r = 5 ke bentuk baku:
  
  **(x − (−1))² + (y − 4)² = 25**
  
  **(x + 1)² + (y − 4)² = 25**

- Langkah 3: Verifikasi dengan titik (2, 8):
  
  (2+1)² + (8−4)² = 9 + 16 = 25 ✓

**Contoh 3 (Menantang — HOTS): Membangun Lingkaran dari Deskripsi Geometri**

Dua titik A(−2, 1) dan B(4, 5) adalah **diameter** sebuah lingkaran. Tentukan:
(a) Pusat lingkaran.
(b) Jari-jarinya.
(c) Persamaan bentuk baku lingkarannya.

*Pembahasan:*
- (a) Pusat lingkaran adalah **titik tengah diameter**:
  
  Pusat = ((−2+4)/2, (1+5)/2) = (1, 3)

- (b) Jari-jari adalah **setengah panjang diameter**. Panjang AB:
  
  AB = √((4−(−2))² + (5−1)²) = √(6² + 4²) = √(36+16) = √52 = 2√13
  
  Jari-jari = AB/2 = √13

- (c) Persamaan:
  
  **(x − 1)² + (y − 3)² = 13**

- Verifikasi: Apakah A(−2, 1) pada lingkaran?
  
  (−2−1)² + (1−3)² = (−3)² + (−2)² = 9 + 4 = 13 ✓
  
  Apakah B(4, 5) pada lingkaran?
  
  (4−1)² + (5−3)² = 3² + 2² = 9 + 4 = 13 ✓

## Miskonsepsi Umum

- ❌ "(x − 3)² berarti pusatnya di x = −3." → ✅ Tidak! (x − 3)² = 0 ketika x = 3, jadi pusat di x = **+3**. Rumusnya **(x − a)²**, artinya pusat di x = **a** (bilangan di dalam kurung dengan tanda minus).

- ❌ "Persamaan (x − 1)² + (y − 1)² = 9 dan x² + y² = 9 adalah lingkaran yang sama, cuma dengan pusat berbeda." → ✅ Benar, keduanya lingkaran dengan r = 3, tapi pusatnya berbeda — yang pertama pusat (1, 1), yang kedua pusat (0, 0). **Bentuk berbeda, lingkaran berbeda**.

- ❌ "Jika panjang diameter 10, maka r² = 100." → ✅ Tidak! Jika diameter 10, jari-jari r = 5, dan r² = 25. Hati-hati: diameter ≠ jari-jari.

- ❌ "(x + 2)² berarti pusat ada di x = +2." → ✅ Salah. (x + 2)² = (x − (−2))², jadi pusat di x = −2, bukan +2. Tanda minus di rumus menjadi tanda tambah ketika ditulis kembali.

## Koneksi & Aplikasi

- **Ke Bagian 1:** Lingkaran berpusat (a, b) adalah **translasi** dari lingkaran berpusat O(0,0). Gesernya sebesar (a, b) satuan.

- **Ke sistem koordinat:** Memahami bentuk baku penting untuk mengubah antar sistem koordinat (misalnya dari Cartesian ke polar).

- **Aplikasi dunia nyata:**
  - Menara pemancar di kota yang berlokasi (latitude, longitude) → model sebagai pusat (a, b) di peta.
  - Lubang hitam di galaksi: model posisi dengan lingkaran berpusat di koordinat tertentu.
  - Perancangan tata letak kota: zona pembangunan sering didefinisikan sebagai lingkaran dari pusat tertentu.

## Latihan Mandiri

1. Tentukan pusat dan jari-jari lingkaran (x + 5)² + (y − 3)² = 36.

2. Lingkaran berpusat di (1, −2) melalui titik (4, 2). Tuliskan persamaan bentuk bakunya.

3. Sebuah lingkaran memiliki diameter dengan ujung di (0, 0) dan (6, 8). Tentukan persamaan lingkarannya.

4. Apakah titik (−1, 2) berada pada lingkaran (x − 1)² + (y + 1)² = 9? Mengapa?

5. (HOTS) Lingkaran berpusat di (p, q) melalui O(0, 0) dan titik (4, 0). Jika pusat berada pada garis y = x, tentukan nilai p dan q, serta jari-jari lingkaran.

## Kunci Jawaban

1. (x + 5)² = (x − (−5))² → pusat: **(-5, 3)**.
   r² = 36 → **r = 6**.

2. Jari-jari: r = √((4−1)² + (2−(−2))²) = √(9+16) = 5.
   Persamaan: **(x − 1)² + (y + 2)² = 25**.

3. Pusat (titik tengah): ((0+6)/2, (0+8)/2) = (3, 4).
   Diameter = √(6² + 8²) = 10, jadi r = 5.
   Persamaan: **(x − 3)² + (y − 4)² = 25**.

4. Substitusikan (−1, 2):
   (−1−1)² + (2+1)² = (−2)² + 3² = 4 + 9 = 13 ≠ 9.
   **Tidak, titik tersebut di luar lingkaran**.

5. Pusat (p, q) pada y = x → q = p.
   Melalui O(0, 0): p² + q² = r² → 2p² = r².
   Melalui (4, 0): (4−p)² + (0−p)² = r² → (4−p)² + p² = r².
   
   Samakan 2p² = (4−p)² + p²:
   2p² = 16 − 8p + p² + p² = 16 − 8p + 2p²
   0 = 16 − 8p → p = 2.
   
   Maka **p = q = 2**, dan r² = 2(2)² = 8 → **r = 2√2**.
   
   Pusat: **(2, 2)**, Jari-jari: **2√2**.

## Rangkuman

- Bentuk baku **(x − a)² + (y − b)² = r²** adalah generalisasi dari x² + y² = r² untuk pusat di (a, b).
- **Pusat langsung terbaca** dari nilai a dan b; **jari-jari langsung terbaca** dari r — tanpa perlu menghitung apapun.
- Penting memahami tanda: **(x − a)** berarti pusat di x = a (positif), bukan −a. Jangan keliru tanda.
- Bentuk baku **paling mudah digunakan** untuk membaca pusat/jari-jari dan untuk soal-soal melalui titik tertentu.
- Lingkaran berpusat (a, b) adalah **translasi** dari lingkaran berpusat O — konsep geometri yang penting di transformasi.
