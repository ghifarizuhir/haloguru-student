---
source_slug: matematika-lingkaran-fase-f
part: 5
part_title: Kedudukan Garis terhadap Lingkaran
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 5: Kedudukan Garis terhadap Lingkaran"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Kedudukan Garis terhadap Lingkaran

## Tujuan Bagian

Setelah selesai, kamu bisa:
- Memahami **tiga kemungkinan kedudukan garis**: memotong di 2 titik, menyinggung di 1 titik, tidak memotong.
- Menentukan kedudukan dengan **diskriminan** — bukan cuma hafal, tapi mengerti alasannya.
- Membedakan antara metode **diskriminan vs jarak titik ke garis** — kapan pakai mana.
- Menyelesaikan soal yang melibatkan garis dengan syarat kedudukan tertentu.

## Konsep Mendalam

### Logika: Substitusi Garis ke Lingkaran Menghasilkan Persamaan Kuadrat

Ketika kita substitusikan persamaan garis ke persamaan lingkaran, hasilnya adalah **persamaan kuadrat dalam satu variabel**. Banyaknya solusi persamaan kuadrat itu menentukan banyaknya titik potong:
- 2 solusi real berbeda → garis memotong lingkaran di 2 titik.
- 1 solusi real (akar kembar) → garis menyinggung lingkaran di 1 titik.
- 0 solusi real → garis tidak memotong lingkaran.

Diskriminan (D = b² − 4ac) menentukan banyak solusi:
- D > 0 → 2 solusi → **memotong**.
- D = 0 → 1 solusi → **menyinggung**.
- D < 0 → 0 solusi → **tidak memotong**.

### Metode 1: Diskriminan

Langkah:
1. Substitusikan persamaan garis ke lingkaran.
2. Sederhanakan menjadi bentuk ax² + bx + c = 0.
3. Hitung D = b² − 4ac.
4. Bandingkan D dengan 0.

### Metode 2: Jarak Titik ke Garis

Cara alternatif:
1. Tentukan **jarak** d dari pusat lingkaran ke garis.
2. Bandingkan d dengan r:
   - d < r → memotong.
   - d = r → menyinggung.
   - d > r → tidak memotong.

Rumus jarak dari titik (x₀, y₀) ke garis Ax + By + C = 0:

d = |Ax₀ + By₀ + C| / √(A² + B²)

Metode ini lebih geometris dan sering lebih cepat.

### Mengapa Kedua Metode Setara?

Diskriminan menghitung "seberapa dalam" garis menembus lingkaran secara aljabar. Jarak titik ke garis mengukur hal yang sama secara geometri — seberapa dekat garis ke pusat. Kedua metode memberikan hasil yang konsisten.

## Contoh Bertingkat

**Contoh 1 (Mudah): Diskriminan Langsung**

Tentukan kedudukan garis y = 2x terhadap lingkaran x² + y² = 5.

*Pembahasan:*
- Substitusikan y = 2x ke x² + y² = 5:
  x² + (2x)² = 5
  x² + 4x² = 5
  5x² = 5
  x² = 1
  x = ±1

- Ada 2 solusi → garis **memotong** lingkaran di 2 titik: (1, 2) dan (−1, −2).

- Verifikasi dengan D: 5x² − 5 = 0 → bentuk standar x² − 1 = 0 → a = 1, b = 0, c = −1 → D = 0² − 4(1)(−1) = 4 > 0 ✓

**Contoh 2 (Menengah): Jarak Titik ke Garis**

Tentukan kedudukan garis 3x + 4y = 25 terhadap lingkaran x² + y² = 25.

*Pembahasan:*
- Pusat lingkaran: O(0, 0). Jari-jari: r = 5.
- Jarak dari O(0, 0) ke garis 3x + 4y − 25 = 0:

  d = |3(0) + 4(0) − 25| / √(9 + 16) = 25 / 5 = 5

- Karena d = 5 = r, garis **menyinggung** lingkaran.

**Contoh 3 (Menantang — HOTS): Menentukan Parameter dari Syarat Kedudukan**

Tentukan nilai m sehingga garis y = mx + 1 **menyinggung** lingkaran x² + y² = 1.

*Pembahasan:*
- Garis y = mx + 1 menyinggung x² + y² = 1.
- Substitusikan:
  x² + (mx + 1)² = 1
  x² + m²x² + 2mx + 1 = 1
  (1 + m²)x² + 2mx = 0
  x((1 + m²)x + 2m) = 0

- Solusi: x = 0 atau x = −2m/(1 + m²).

- Untuk menyinggung, harus ada **akar kembar** (atau 1 solusi), jadi:
  Hanya x = 0 yang real, atau kedua solusi sama.
  
  Agar hanya **1 titik singgung**, harus −2m/(1 + m²) = 0 → m = 0.

- Atau pakai diskriminan langsung. Bentuk (1 + m²)x² + 2mx = 0:
  D = (2m)² − 4(1 + m²)(0) = 4m²

- D = 0 → 4m² = 0 → m = 0.

- Jadi garis y = 1 (ketika m = 0) menyinggung lingkaran x² + y² = 1 di titik (0, 1).

## Miskonsepsi Umum

- ❌ "Jika D > 0, garis dan lingkaran tidak punya hubungan apapun." → ✅ Sebaliknya! D > 0 berarti garis **memotong** lingkaran (perpotongan real). D < 0 berarti tidak ada perpotongan.

- ❌ "Jarak titik ke garis harus selalu lebih kecil dari jari-jari agar garis memotong." → ✅ Benar, tapi "lebih kecil" bukan "lebih kecil atau sama". Jika d = r, garis menyinggung (1 titik). Jika d < r, garis memotong (2 titik).

- ❌ "Garis y = 2x dan lingkaran x² + y² = 100 pasti memotong karena garis melewati pusat." → ✅ Benar bahwa garis melewati pusat, tapi itu membuat jarak d = 0 < r, jadi memang memotong. Tapi bukan semua garis melalui pusat — perlu tahu garis spesifik apa.

## Koneksi & Aplikasi

- **Ke aljabar:** Menyelesaikan persamaan kuadrat adalah inti dari metode diskriminan.
- **Ke geometri:** Jarak titik ke garis adalah konsep fundamental dalam geometri analitik.
- **Aplikasi:** Trayek lintasan (garis) vs zona aman (lingkaran).

## Latihan Mandiri

1. Tentukan kedudukan garis x + y = 4 terhadap lingkaran x² + y² = 8.

2. Garis 4x − 3y = 10 dan lingkaran x² + y² = 4. Apakah keduanya berpotongan? Mengapa?

3. Tentukan nilai k sehingga garis y = kx menyinggung lingkaran x² + y² − 4x − 6y + 9 = 0.

4. (HOTS) Dua garis y = x + 1 dan y = −x + 5 masing-masing ditentukan kedudukannya terhadap lingkaran x² + y² = 10. Mana yang lebih dekat ke pusat?

5. (HOTS) Tentukan persamaan garis yang memotong lingkaran x² + y² = 25 sedemikian rupa sehingga panjang tali busur (chord) adalah 8.

## Kunci Jawaban

1. Substitusikan y = 4 − x ke x² + y² = 8:
   x² + (4−x)² = 8 → x² + 16 − 8x + x² = 8 → 2x² − 8x + 8 = 0 → x² − 4x + 4 = 0 → (x−2)² = 0
   D = 0 → **Menyinggung** (di titik (2, 2)).

2. Jarak dari O(0,0) ke garis 4x − 3y − 10 = 0:
   d = 10/√(16+9) = 10/5 = 2
   
   Jari-jari lingkaran: r = 2. Karena d = r = 2, garis **menyinggung**, jadi berpotongan di **1 titik**.

3. Ubah lingkaran ke bentuk baku: (x−2)² + (y−3)² = 4. Pusat (2,3), r = 2.
   Garis y = kx melalui pusat jika: 3 = k(2) → k = 3/2.
   
   Tapi jika garis melalui pusat, pasti memotong di 2 titik, bukan menyinggung.
   
   Untuk menyinggung, jarak dari (2,3) ke garis kx − y = 0 adalah 2:
   |2k − 3|/√(k²+1) = 2
   |2k−3| = 2√(k²+1)
   (2k−3)² = 4(k²+1)
   4k² − 12k + 9 = 4k² + 4
   −12k + 9 = 4
   −12k = −5
   k = 5/12

4. Garis y = x + 1 → bentuk x − y + 1 = 0:
   d₁ = |0 − 0 + 1|/√2 = 1/√2 ≈ 0.707
   
   Garis y = −x + 5 → bentuk x + y − 5 = 0:
   d₂ = |0 + 0 − 5|/√2 = 5/√2 ≈ 3.536
   
   **d₁ < d₂, jadi y = x + 1 lebih dekat ke pusat.**

5. Jika tali busur panjangnya 8, dan jari-jari r = 5:
   Dari geometri, jika jarak dari pusat ke garis adalah d, panjang tali busur = 2√(r² − d²).
   
   8 = 2√(25 − d²) → 4 = √(25 − d²) → 16 = 25 − d² → d² = 9 → d = 3.
   
   Jadi cari garis dengan jarak 3 dari O. Banyak garis yang memenuhi — contoh: y = (3/4)x + 3, dll.
   
   Bentuk umum: semua garis ax + by = c dengan c/√(a²+b²) = 3, atau pilih satu: **4x + 3y = 15**.

## Rangkuman

- **Tiga kedudukan garis**: memotong (2 titik, D > 0), menyinggung (1 titik, D = 0), tidak memotong (D < 0).
- **Metode diskriminan** adalah aljabar murni — substitusi, bentuk kuadrat, hitung D.
- **Metode jarak** adalah geometri — lebih intuitif, sering lebih cepat.
- Kedudukan garis adalah persiapan untuk **garis singgung**, yang merupakan kasus khusus (D = 0).
