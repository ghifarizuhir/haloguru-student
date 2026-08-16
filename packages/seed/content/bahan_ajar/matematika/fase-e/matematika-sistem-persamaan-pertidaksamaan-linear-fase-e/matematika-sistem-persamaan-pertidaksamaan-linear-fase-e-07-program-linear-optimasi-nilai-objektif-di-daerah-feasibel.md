---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 7
part_title: Program Linear — Optimasi Nilai Objektif di Daerah Feasibel
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 7: Program Linear — Optimasi Nilai Objektif di Daerah Feasibel"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Program Linear — Optimasi Nilai Objektif di Daerah Feasibel

## Tujuan Bagian

- Memahami **konsep daerah feasibel** sebagai irisan semua kendala (constraints).
- Menjelaskan **mengapa nilai optimum selalu di titik pojok** (teorema titik pojok).
- Merumuskan dan menyelesaikan masalah program linear dari soal cerita.
- Menginterpretasi solusi dalam konteks dunia nyata (berapa produk, berapa profit, dll).

## Konsep Mendalam

Program linear adalah **puncak** dari semua yang sudah kamu pelajari di bab ini. Kamu sudah menguasai SPLDV, SPLTV, pertidaksamaan, dan daerah penyelesaian. Sekarang saatnya menggabungkan semuanya untuk memecahkan masalah **optimasi** — mencari nilai terbaik (maksimum atau minimum) dalam keterbatasan tertentu.

**Tiga Komponen Utama Program Linear:**

1. **Variabel keputusan**: besaran yang ingin ditentukan (x dan y). Contoh: jumlah produk A dan produk B.
2. **Fungsi objektif**: fungsi yang ingin dimaksimalkan atau diminimalkan, ditulis f(x, y) = px + qy. Contoh: keuntungan total = 40.000x + 30.000y.
3. **Kendala (constraints)**: batasan-batasan yang membatasi nilai x dan y, ditulis sebagai sistem pertidaksamaan linear. Contoh: x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0.

**Teorema Titik Pojok:**

Ini kunci segalanya. Teoremanya berbunyi:

> **Nilai maksimum atau minimum dari fungsi objektif f(x, y) pada daerah feasibel selalu dicapai di salah satu titik pojok (titik sudut) daerah tersebut.**

Kenapa? Bayangkan kamu sedang berjalan di atas panggung berbentuk poligon. Ada sebuah bidang miring (fungsi objektif) yang menekan dari atas. Titik tertinggi yang bisa kamu capai pasti di tepi — tepatnya di sudut-sudut poligon, bukan di tengah.

Akibat teorema ini: kamu tidak perlu memeriksa semua titik dalam daerah feasibel (yang jumlahnya tak terbatas). Cukup hitung f di setiap titik pojok, lalu bandingkan nilainya.

**Metode Uji Titik Pojok:**

1. Tentukan variabel keputusan.
2. Tulis fungsi objektif.
3. Tulis semua kendala.
4. Gambar daerah feasibel dan tentukan titik-titik pojoknya.
5. Hitung f di setiap titik pojok.
6. Pilih nilai optimum: terbesar untuk maksimum, terkecil untuk minimum.
7. Simpulkan dalam konteks soal.

## Contoh Bertingkat

**Contoh 1 (Mudah): Maksimum Sederhana**

Tentukan nilai maksimum dari f(x, y) = 3x + 5y pada daerah yang dibatasi: x + y ≤ 4, x ≥ 0, y ≥ 0.

*Pembahasan:*

**Langkah 1:** Gambar daerah feasibel.
- x + y ≤ 4: garis (0, 4) dan (4, 0), arsir bawah.
- x ≥ 0 dan y ≥ 0: kuadran I.
- Daerah: segitiga dengan titik pojok (0, 0), (4, 0), (0, 4).

**Langkah 2:** Hitung f di setiap titik pojok.
- f(0, 0) = 3(0) + 5(0) = 0
- f(4, 0) = 3(4) + 5(0) = 12
- f(0, 4) = 3(0) + 5(4) = 20

**Langkah 3:** Nilai maksimum adalah **20** di titik (0, 4).

Jadi fungsi objektif mencapai maksimum ketika x = 0, y = 4, dengan nilai 20.

---

**Contoh 2 (Menengah): Soal Cerita Produksi**

Sebuah pengrajin membuat dua jenis kerajinan. Kerajinan A membutuhkan 2 jam pembuatan dan 1 jam finishing. Kerajinan B membutuhkan 1 jam pembuatan dan 2 jam finishing. Waktu kerja tersedia 12 jam untuk pembuatan dan 12 jam untuk finishing per minggu. Keuntungan per kerajinan A adalah Rp30.000 dan per kerajinan B Rp40.000. Tentukan kombinasi produksi yang memaksimalkan keuntungan.

*Pembahasan:*

**Langkah 1:** Tentukan variabel.
- x = jumlah kerajinan A, y = jumlah kerajinan B.

**Langkah 2:** Fungsi objektif.
- f(x, y) = 30.000x + 40.000y (keuntungan dalam rupiah).

**Langkah 3:** Kendala.
- Waktu pembuatan: 2x + y ≤ 12
- Waktu finishing: x + 2y ≤ 12
- x ≥ 0, y ≥ 0

**Langkah 4:** Tentukan titik pojok.
- (0, 0): perpotongan x = 0 dan y = 0
- (6, 0): perpotongan y = 0 dan 2x + y = 12
- (0, 6): perpotongan x = 0 dan x + 2y = 12
- Titik potong kedua garis: 2x + y = 12 dan x + 2y = 12.
  Dari 2x + y = 12 → y = 12 − 2x. Substitusi ke x + 2(12 − 2x) = 12 → x + 24 − 4x = 12 → −3x = −12 → x = 4.
  y = 12 − 2(4) = 4. Jadi titik **(4, 4)**.

**Langkah 5:** Hitung f di setiap titik pojok.
- f(0, 0) = 0
- f(6, 0) = 30.000(6) + 0 = 180.000
- f(0, 6) = 0 + 40.000(6) = 240.000
- f(4, 4) = 30.000(4) + 40.000(4) = 120.000 + 160.000 = 280.000

**Langkah 6:** Nilai maksimum adalah **Rp280.000** di titik **(4, 4)**.

Kesimpulan: pengrajin harus membuat **4 kerajinan A dan 4 kerajinan B** per minggu untuk keuntungan maksimum Rp280.000.

---

**Contoh 3 (Menantang/HOTS): Minimum Biaya**

Seorang peternak perlu memberikan pakan ternak yang memenuhi kebutuhan gizi. Pakan A mengandung 2 unit protein dan 4 unit karbohidrat per kg. Pakan B mengandung 5 unit protein dan 2 unit karbohidrat per kg. Minimal kebutuhan harian adalah 20 unit protein dan 16 unit karbohidrat. Harga pakan A Rp10.000/kg dan pakan B Rp8.000/kg. Tentukan kombinasi pakan termurah.

*Pembahasan:*

**Langkah 1:** Variabel: x = kg pakan A, y = kg pakan B.

**Langkah 2:** Fungsi objektif (yang diminimalkan): f(x, y) = 10.000x + 8.000y.

**Langkah 3:** Kendala.
- Protein: 2x + 5y ≥ 20 (minimal, jadi ≥)
- Karbohidrat: 4x + 2y ≥ 16 (minimal, jadi ≥)
- x ≥ 0, y ≥ 0

Perhatikan: kendala di sini menggunakan **≥** (minimal), bukan ≤. Daerah feasibel akan berada di **atas/kanan** garis.

**Langkah 4:** Tentukan titik pojok.
- (0, 4): perpotongan y = 0 dan... Tunggu, y = 0 tidak memenuhi kendala kedua (4x + 0 ≥ 16 → x ≥ 4). Mari cari dengan benar.

Titik potong kendala dengan sumbu:
- Protein: 2x + 5y = 20 → jika x = 0, y = 4 → (0, 4). Jika y = 0, x = 10 → (10, 0).
- Karbohidrat: 4x + 2y = 16 → jika x = 0, y = 8 → (0, 8). Jika y = 0, x = 4 → (4, 0).

Titik pojok daerah feasibel (irisan kedua ≥ dan x ≥ 0, y ≥ 0):
- (0, 8): perpotongan sumbu-y dan karbohidrat.
- (4, 0): perpotongan sumbu-x dan karbohidrat. Tapi periksa apakah (4, 0) memenuhi kendala protein: 2(4) + 5(0) = 8 ≥ 20? Tidak! Jadi (4, 0) **bukan** titik pojok.

Titik pojok yang benar:
- (0, 8): di sumbu-y, pada garis karbohidrat. Periksa protein: 0 + 5(8) = 40 ≥ 20 ✓
- (10, 0): di sumbu-x, pada garis protein. Periksa karbohidrat: 40 + 0 = 40 ≥ 16 ✓
- Titik potong kedua garis: 2x + 5y = 20 dan 4x + 2y = 16.
  Dari persamaan 2: 2y = 16 − 4x → y = 8 − 2x.
  Substitusi ke persamaan 1: 2x + 5(8 − 2x) = 20 → 2x + 40 − 10x = 20 → −8x = −20 → x = 2,5.
  y = 8 − 2(2,5) = 3. Jadi titik **(2,5; 3)**.

Jadi titik pojok: **(0, 8)**, **(2,5; 3)**, **(10, 0)**.

**Langkah 5:** Hitung f di setiap titik pojok.
- f(0, 8) = 10.000(0) + 8.000(8) = 64.000
- f(2,5; 3) = 10.000(2,5) + 8.000(3) = 25.000 + 24.000 = 49.000
- f(10, 0) = 10.000(10) + 8.000(0) = 100.000

**Langkah 6:** Nilai minimum adalah **Rp49.000** di titik **(2,5; 3)**.

Kesimpulan: campuran optimal adalah **2,5 kg pakan A dan 3 kg pakan B** dengan biaya Rp49.000.

## Miskonsepsi Umum

- ❌ **"Program linear hanya mencari nilai maksimum."** → ✅ Program linear bisa mencari maksimum (keuntungan) atau minimum (biaya, waktu). Tergantung masalahnya.

- ❌ **"Titik pojok = semua titik perpotongan garis batas."** → ✅ Hanya titik perpotongan yang berada di dalam/tepi daerah feasibel. Beberapa perpotongan mungkin berada di luar daerah (tidak memenuhi semua kendala).

- ❌ **"Nilai optimum pasti unik."** → ✅ Tidak selalu. Jika fungsi objektif sejajar dengan salah satu sisi daerah feasibel, semua titik di sisi itu memberikan nilai yang sama — ada tak hingga solusi optimal.

- ❌ **"Makin besar kendala, makin sulit. Berarti makin kecil nilai optimum."** → ✅ Bisa iya bisa tidak. Lebih banyak kendala memang mempersempit daerah feasibel, tapi apakah itu menurunkan atau menaikkan nilai optimum tergantung bentuk fungsi objektifnya.

## Koneksi & Aplikasi

Program linear adalah salah satu penemuan matematika abad ke-20 yang paling berdampak. George Dantzig menciptakan **Metode Simpleks** pada 1947, dan dalam beberapa dekade, metode ini menjadi tulang punggung optimasi industri.

**Aplikasi dunia nyata:**
- **Maskapai penerbangan**: menjadwalkan kru dan pesawat, menentukan harga tiket, mengoptimalkan rute.
- **Manufaktur**: menentukan campuran bahan baku, alokasi mesin, jadwal produksi.
- **Logistik**: rute pengiriman terpendek, kapasitas gudang, biaya transportasi minimal.
- **Keuangan**: portofolio investasi optimal dengan risiko minimal dan return maksimal.
- **Pertanian**: alokasi lahan untuk berbagai tanaman dengan batasan air dan pupuk.

## Latihan Mandiri

1. Tentukan nilai maksimum f(x, y) = 2x + 3y pada daerah: x + y ≤ 5, x ≥ 0, y ≥ 0.

2. Tentukan nilai minimum f(x, y) = 4x + 2y pada daerah: 2x + y ≥ 8, x + y ≥ 6, x ≥ 0, y ≥ 0.

3. Sebuah perusahaan roti membuat roti A dan roti B. Roti A butuh 3 kg tepung dan 1 kg gula. Roti B butuh 2 kg tepung dan 2 kg gula. Tersedia 18 kg tepung dan 12 kg gula. Keuntungan roti A Rp15.000 dan roti B Rp20.000. Tentukan kombinasi optimal dan keuntungan maksimum.

4. Seorang pasien perlu mengonsumsi minimal 24 unit vitamin C dan 20 unit vitamin D. Suplemen X mengandung 4 unit C dan 2 unit D per kapsul. Suplemen Y mengandung 2 unit C dan 4 unit D per kapsul. Jika suplemen X Rp3.000/kapsul dan Y Rp5.000/kapsul, cari kombinasi termurah.

5. Refleksi: mengapa teorema titik pojok benar secara intuitif? Jelaskan dengan kata-katamu sendiri.

## Kunci Jawaban

1. **f(x, y) = 2x + 3y, x + y ≤ 5, x ≥ 0, y ≥ 0**
   - Titik pojok: (0, 0), (5, 0), (0, 5).
   - f(0, 0) = 0; f(5, 0) = 10; f(0, 5) = 15.
   - Maksimum: **15** di (0, 5).

2. **f(x, y) = 4x + 2y, 2x + y ≥ 8, x + y ≥ 6, x ≥ 0, y ≥ 0**
   - Titik pojok: (0, 8), (2, 4), (6, 0).
   - (0, 8): 4(0) + 2(8) = 16.
   - (2, 4): 4(2) + 2(4) = 8 + 8 = 16.
   - (6, 0): 4(6) + 0 = 24.
   - Minimum: **16** di (0, 8) dan (2, 4) — dua titik sama.

3. **Roti A dan B**
   - x = roti A, y = roti B.
   - Tepung: 3x + 2y ≤ 18. Gula: x + 2y ≤ 12. x ≥ 0, y ≥ 0.
   - Fungsi objektif: f = 15.000x + 20.000y.
   - Titik pojok: (0, 0) → 0; (6, 0) → 90.000; (0, 6) → 120.000; (3, 4,5) → 45.000 + 90.000 = 135.000.
   - Maksimum: **Rp135.000** di (3, 4,5) → 3 roti A, 4,5 roti B.
   - Catatan: jika harus bilangan bulat, uji (3, 4) → 125.000 atau (4, 3) → 120.000. Maka optimal bilangan bulat adalah (3, 4) atau (2, 5) → 130.000. Cek (2, 5): 3(2) + 2(5) = 16 ≤ 18 ✓; 2 + 10 = 12 ≤ 12 ✓. f = 30.000 + 100.000 = 130.000. Maka (2, 5) dengan keuntungan Rp130.000.

4. **Suplemen X dan Y**
   - x = kapsul X, y = kapsul Y.
   - Vitamin C: 4x + 2y ≥ 24 → 2x + y ≥ 12.
   - Vitamin D: 2x + 4y ≥ 20 → x + 2y ≥ 10.
   - Fungsi: f = 3.000x + 5.000y (minimum).
   - Titik pojok: (0, 10) → 50.000; (6, 0) → 18.000; (14/3, 8/3) ≈ (4,67; 2,67) → 14.000 + 13.333 = 27.333.
   - Minimum: **(6, 0)** dengan biaya Rp18.000.

5. **Refleksi teorema titik pojok**
   - Fungsi objektif f(x, y) = px + qy adalah sebuah bidang miring. Saat bidang itu digeser sejajar (naik atau turun), pertama kali ia menyentuh daerah feasibel pasti di tepi — karena daerah feasibel adalah poligon. Titik sentuh pertama itulah yang memberi nilai maksimum (atau minimum). Titik sentuh bisa di sudut (titik pojok) atau di seluruh sisi jika bidang sejajar dengan sisi tersebut.

## Rangkuman

- Program linear mencari nilai optimum (maks/min) fungsi objektif f(x, y) = px + qy dalam daerah yang dibatasi kendala (sistem pertidaksamaan linear).
- **Daerah feasibel** adalah irisan semua kendala — semua kemungkinan solusi yang memenuhi batasan.
- **Teorema titik pojok**: nilai optimum selalu dicapai di salah satu titik sudut daerah feasibel.
- **Langkah penyelesaian**: tentukan variabel → tulis fungsi objektif → tulis kendala → gambar daerah feasibel → cari titik pojok → hitung f → pilih optimum → simpulkan.
- Hati-hati dengan kendala **≥** (minimal) vs **≤** (maksimal) — ini menentukan posisi daerah feasibel.
