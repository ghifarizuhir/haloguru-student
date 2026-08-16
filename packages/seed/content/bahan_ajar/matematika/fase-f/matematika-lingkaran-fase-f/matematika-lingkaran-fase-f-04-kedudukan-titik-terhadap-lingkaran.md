---
source_slug: matematika-lingkaran-fase-f
part: 4
part_title: Kedudukan Titik terhadap Lingkaran
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 4: Kedudukan Titik terhadap Lingkaran"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Kedudukan Titik terhadap Lingkaran

## Tujuan Bagian

Setelah menyelesaikan bagian ini, kamu akan bisa:
- Memahami **mengapa** ada tiga kedudukan titik (dalam, pada, luar) — bukan cuma menghafal.
- Menentukan kedudukan dengan **substitusi** dan perbandingan nilai.
- Menjelaskan hubungan antara jarak titik ke pusat dan jari-jari.
- Menyelesaikan soal yang melibatkan **kondisi titik tertentu** pada kedudukan spesifik.

## Konsep Mendalam

### Logika Dasar: Jarak vs Jari-jari

Definisi lingkaran adalah: **himpunan titik berjarak r dari pusat**.

Jadi untuk setiap titik P(x, y), ada tiga kemungkinan:

1. **Jarak P ke pusat = r** → P berada **pada** lingkaran (tepatnya di tepi).
2. **Jarak P ke pusat < r** → P berada **di dalam** lingkaran (lebih dekat ke pusat).
3. **Jarak P ke pusat > r** → P berada **di luar** lingkaran (lebih jauh dari pusat).

**Tidak ada kemungkinan lain**. Ini adalah logika sederhana — jarak hanya bisa lebih kecil, sama, atau lebih besar dari r.

### Metode 1: Substitusi Langsung (Bentuk Baku)

Untuk lingkaran **berpusat O(0, 0)** dengan persamaan **x² + y² = r²**:

Substitusikan titik (x₁, y₁) ke dalam persamaan dan bandingkan hasilnya dengan r²:

- Jika x₁² + y₁² **< r²** → titik **di dalam**.
- Jika x₁² + y₁² **= r²** → titik **pada**.
- Jika x₁² + y₁² **> r²** → titik **di luar**.

Kenapa? Karena x₁² + y₁² **adalah kuadrat jarak** dari (x₁, y₁) ke O. Jadi membandingkan dengan r² adalah membandingkan jarak dengan jari-jari.

### Metode 2: Substitusi ke Bentuk Umum

Untuk lingkaran dengan persamaan **x² + y² + Ax + By + C = 0**:

Substitusikan (x₁, y₁) ke ruas **kiri saja** dan bandingkan hasilnya dengan nol:

- Jika x₁² + y₁² + Ax₁ + By₁ + C **< 0** → titik **di dalam**.
- Jika x₁² + y₁² + Ax₁ + By₁ + C **= 0** → titik **pada**.
- Jika x₁² + y₁² + Ax₁ + By₁ + C **> 0** → titik **di luar**.

**Mengapa terbalik** (kurang dari untuk dalam, bukan lebih dari)? Mari kita lihat. Dari bentuk umum:

x² + y² + Ax + By + C = 0

Kalau kita ubah ke bentuk baku:

(x − (−A/2))² + (y − (−B/2))² = (A/2)² + (B/2)² − C

Ruas kanan adalah r². Jadi jika kita substitusikan (x₁, y₁) ke bentuk baku:

(x₁ − (−A/2))² + (y₁ − (−B/2))² < (A/2)² + (B/2)² − C

Setelah dikembangkan dan disederhanakan, hasilnya adalah:

x₁² + y₁² + Ax₁ + By₁ + C < 0

Logikanya: **dalam = positif di bentuk baku = negatif di bentuk umum** (karena semua dipindahkan).

### Metode 3: Menghitung Jarak Langsung

Cara paling intuitif adalah **menghitung jarak** dari titik ke pusat, lalu bandingkan dengan r:

d = jarak P ke pusat

- Jika d < r → dalam.
- Jika d = r → pada.
- Jika d > r → luar.

Metode ini paling jelas secara geometris, tapi agak lama karena perlu hitung jarak.

## Contoh Bertingkat

**Contoh 1 (Mudah): Bentuk Baku, Substitusi Langsung**

Tentukan kedudukan titik A(2, 1), B(3, 4), C(4, 0) terhadap lingkaran x² + y² = 25.

*Pembahasan:*
- Titik A(2, 1): 2² + 1² = 4 + 1 = 5 < 25 → **di dalam**.
- Titik B(3, 4): 3² + 4² = 9 + 16 = 25 = 25 → **pada**.
- Titik C(4, 0): 4² + 0² = 16 + 0 = 16 < 25 → **di dalam**.

**Contoh 2 (Menengah): Bentuk Umum, Identifikasi Kedudukan**

Tentukan kedudukan titik P(1, 2) terhadap lingkaran x² + y² − 4x − 2y − 4 = 0.

*Pembahasan:*
- Substitusikan (1, 2) ke ruas kiri:
  1² + 2² − 4(1) − 2(2) − 4 = 1 + 4 − 4 − 4 − 4 = −7

- Karena hasilnya −7 < 0, titik P berada **di dalam** lingkaran.

- Verifikasi: Ubah ke bentuk baku dulu:
  (x − 2)² + (y − 1)² = 4 + 1 + 4 = 9
  
  Pusat (2, 1), r = 3.
  
  Jarak dari P(1, 2) ke pusat (2, 1):
  d = √((1−2)² + (2−1)²) = √(1 + 1) = √2 ≈ 1.41
  
  Karena √2 < 3, titik P **di dalam** ✓

**Contoh 3 (Menantang — HOTS): Menentukan Parameter dari Kondisi Kedudukan**

Diketahui lingkaran x² + y² = 25. Titik P(3, k) berada **pada lingkaran**. Tentukan nilai k.

*Pembahasan:*
- Karena P pada lingkaran, substitusikan ke x² + y² = 25:
  3² + k² = 25
  9 + k² = 25
  k² = 16
  k = ±4

- Jadi ada dua titik: **(3, 4) dan (3, −4)**, keduanya pada lingkaran.

**Contoh 4 (HOTS Lanjut): Menentukan Titik dalam Region Spesifik**

Tentukan nilai a sehingga titik Q(a, 2) **di dalam** lingkaran x² + y² = 25 dan sekaligus lebih dekat ke pusat daripada ke titik A(5, 0).

*Pembahasan:*
- Syarat 1: Q di dalam lingkaran:
  a² + 2² < 25
  a² + 4 < 25
  a² < 21
  −√21 < a < √21

- Syarat 2: Q lebih dekat ke pusat O(0,0) daripada ke A(5, 0):
  √(a² + 4) < √((a−5)² + 4)
  
  Kuadratkan (kedua ruas positif):
  a² + 4 < a² − 10a + 25 + 4
  a² + 4 < a² − 10a + 29
  0 < −10a + 25
  10a < 25
  a < 2.5

- Kedua syarat: a ∈ (−√21, √21) dan a < 2.5.
  
  Karena √21 ≈ 4.58 > 2.5, irisan keduanya adalah: **−√21 < a < 2.5** atau a ∈ (−√21, 2.5).

## Miskonsepsi Umum

- ❌ "Untuk bentuk umum x² + y² + Ax + By + C = 0, jika substitusi positif berarti titik di dalam." → ✅ Sebaliknya! Substitusi positif berarti titik di **luar**. Negatif → dalam, nol → pada, positif → luar. Tanda terbalik dibanding bentuk baku.

- ❌ "Jika jarak titik ke pusat = r/2, maka titik itu **di luar** lingkaran." → ✅ Tidak! Jika d = r/2 < r, titik itu **di dalam**, justru sangat dalam — setengah dari jari-jari jarak dari tepinya.

- ❌ "Kedudukan titik terhadap lingkaran hanya bisa ditentukan jika lingkaran dalam bentuk baku (x − a)² + (y − b)² = r²." → ✅ Tidak! Bisa juga dari bentuk umum, bahkan dari bentuk lain. Metode substitusi bekerja untuk berbagai bentuk.

- ❌ "Titik yang berjarak d dari pusat lebih besar dari r pasti di luar lingkaran." → ✅ Benar. Tapi jangan kelirukan: titik yang di dalam harus d < r (strictly kurang dari), tidak boleh d ≤ r.

## Koneksi & Aplikasi

- **Ke aljabar:** Menentukan kedudukan titik adalah aplikasi **pertidaksamaan** (< , =, >). Penting untuk mengerti logika perbandingan.

- **Ke geometri ruang:** Konsep kedudukan titik terhadap lingkaran generalisasi ke titik terhadap bola (sphere) di 3D.

- **Aplikasi dunia nyata:**
  - Zona evakuasi gempa: titik kota di luar radius jangkauan tidak perlu dievakuasi.
  - Jangkauan sinyal: perangkat yang berada di dalam jangkauan antena menerima sinyal, yang di luar tidak.
  - Lalu lintas: zona pembatasan mobil yang berada dalam radius tertentu dari pusat kota.

## Latihan Mandiri

1. Tentukan kedudukan titik (−2, 3) terhadap lingkaran x² + y² = 13.

2. Tentukan kedudukan titik (1, 1) terhadap lingkaran x² + y² − 6x + 4y − 3 = 0.

3. Untuk titik P(p, −1) berada pada lingkaran x² + y² = 10, tentukan nilai p.

4. Berapa banyak titik pada lingkaran x² + y² = 100 yang memiliki absis x = 6?

5. (HOTS) Diketahui lingkaran x² + y² = 36. Tentukan rentang nilai k sehingga semua titik pada garis y = kx + 3 berada di dalam lingkaran.

## Kunci Jawaban

1. Substitusikan: (−2)² + 3² = 4 + 9 = 13 = 13 → **Pada lingkaran**.

2. Substitusikan (1, 1) ke ruas kiri:
   1 + 1 − 6 − 4 − 3 = −11 < 0 → **Di dalam lingkaran**.

3. Substitusikan P(p, −1) ke x² + y² = 10:
   p² + 1 = 10 → p² = 9 → **p = ±3**.

4. Substitusikan x = 6:
   36 + y² = 100 → y² = 64 → y = ±8
   
   **2 titik:** (6, 8) dan (6, −8).

5. Semua titik pada y = kx + 3 di dalam lingkaran x² + y² = 36.
   
   Garis pasti akan keluar disk untuk beberapa x karena garis itu lurus tak terbatas. Jadi **tidak ada k** yang memenuhi syarat, atau syarat di soal perlu diperjelas.

## Rangkuman

- **Tiga kedudukan titik**: dalam (d < r), pada (d = r), luar (d > r) — logikanya sederhana dari definisi lingkaran.
- **Metode substitusi bentuk baku**: bandingkan x² + y² dengan r² (langsung).
- **Metode substitusi bentuk umum**: bandingkan hasil substitusi dengan 0 (tanda terbalik: < → dalam, = → pada, > → luar).
- **Jarak langsung**: hitung d dari titik ke pusat, bandingkan dengan r — paling intuitif tapi lebih lambat.
- Kedudukan titik adalah fondasi untuk memahami **kedudukan garis dan garis singgung** yang akan datang.
