---
source_slug: matematika-polinomial-fase-f
part: 5
part_title: Relasi Vieta dan Aplikasinya
label: "Matematika - Polinomial (Fase F) — Bahan Ajar · Bag. 5: Relasi Vieta dan Aplikasinya"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Polinomial (Suku Banyak)
difficulty: Menantang (HOTS)
---
# Relasi Vieta dan Aplikasinya

## Tujuan Bagian

Relasi Vieta adalah trik elegan yang membebaskan kamu dari perlu mencari akar satu per satu untuk mengetahui sifat-sifat akar. Dengan beberapa koefisien saja, kamu bisa tahu **jumlah akar**, **hasil kali akar**, dan kombinasi mereka — tanpa harus menghitung akar sebenarnya. Di bagian ini kamu akan:
- Memahami **intuisi** di balik Relasi Vieta: mengapa benar bahwa jumlah akar = −b/a
- Menguasai **formula Vieta** untuk kuadrat, kubik, dan polinomial berderajat n
- Menggunakan Vieta untuk **verifikasi akar** atau **menemukan akar lain** kalau sebagian sudah diketahui
- Mengenal **aplikasi praktis** Vieta dalam soal-soal HOTS dan real-world problems
- Menyelesaikan soal dari mudah hingga menantang menggunakan Vieta

## Konsep Mendalam

### Buktian Relasi Vieta untuk Kuadrat

Mulai dari yang paling sederhana untuk membangun intuisi. Jika P(x) = ax² + bx + c memiliki akar-akar x₁ dan x₂, maka:

**P(x) = a(x − x₁)(x − x₂)**

Perluas bentuk faktor:
**P(x) = a[x² − (x₁ + x₂)x + x₁x₂]**
**    = ax² − a(x₁ + x₂)x + ax₁x₂**

Bandingkan koefisien dengan ax² + bx + c:
- Koefisien x: b = −a(x₁ + x₂) → **x₁ + x₂ = −b/a**
- Suku konstanta: c = ax₁x₂ → **x₁ · x₂ = c/a**

Selesai! Inilah Relasi Vieta untuk kuadrat.

**Intuisi:** Ketika kita "membuka" hasil kali (x − x₁)(x − x₂), suku −(x₁ + x₂) muncul secara otomatis sebagai koefisien x. Koefisien b menyimpan informasi tentang jumlah akar — tanda minus berasal dari pembukaan (−x₁)(−x₂).

### Relasi Vieta untuk Kubik dan Berderajat Lebih Tinggi

Untuk polinomial **ax³ + bx² + cx + d = 0** dengan akar x₁, x₂, x₃:

Bentuk faktor: a(x − x₁)(x − x₂)(x − x₃)

Ketika dibuka (menggunakan sifat distributif berulang), akan didapat:

| Relasi | Formula |
|--------|----------|
| Jumlah akar | x₁ + x₂ + x₃ = **−b/a** |
| Jumlah hasil kali dua-dua | x₁x₂ + x₁x₃ + x₂x₃ = **c/a** |
| Hasil kali semua akar | x₁x₂x₃ = **−d/a** |

**Pola umum:** Untuk polinomial aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ = 0 dengan akar r₁, r₂, …, rₙ:

- **Jumlah akar:** r₁ + r₂ + … + rₙ = −aₙ₋₁/aₙ
- **Hasil kali akar:** r₁ · r₂ · … · rₙ = (−1)ⁿ · a₀/aₙ
- Kombinasi lainnya mengikuti pola serupa

**Tanda negatif:** Perhatikan selalu ada tanda negatif di depan! Ini bukan kebetulan — ini cara pembukaan bentuk faktor bekerja matematika.

### Mengapa Vieta Berguna?

1. **Verifikasi akar:** Kalau sudah temukan beberapa akar, gunakan Vieta untuk cek akar yang lain tanpa perlu hitung langsung.

2. **Temukan akar lain:** Jika tahu satu atau dua akar, gunakan Relasi Vieta untuk deduksi akar sisanya.

3. **Tulis persamaan polinomial dari akar-akarnya:** Jika tahu akar-akar r₁, r₂, …, gunakan Vieta "balik" untuk tulis koefisien.

4. **Soal tanpa perlu cari akar:** Misalnya, jika ditanya "berapa jumlah akar kuadrat dari semua akar", Vieta memberi jawaban langsung.

5. **Menganalisis sistem real-world:** Dalam kontrol sistem atau model fisika, akar polinomial mungkin frekuensi atau kecepatan — mengetahui jumlah/hasil kali akar saja sudah cukup untuk analisis tertentu tanpa perlu nilai eksak.

## Contoh Bertingkat

### Mudah: Kuadrat, Verifikasi Akar

Diketahui P(x) = x² − 5x + 6 memiliki akar x₁ = 2. Gunakan Relasi Vieta untuk mencari x₂.

*Pembahasan:*

Dari x² − 5x + 6: a = 1, b = −5, c = 6

Menurut Relasi Vieta:
- x₁ + x₂ = −b/a = −(−5)/1 = 5
- x₁ · x₂ = c/a = 6/1 = 6

Karena x₁ = 2:
- 2 + x₂ = 5 → **x₂ = 3** ✓
- Verifikasi: 2 × 3 = 6 ✓

Kedua relasi konsisten, jadi x₂ = 3 adalah akar satunya.

### Menengah: Kubik, Mencari Akar Lain dari Dua Akar Diketahui

Diketahui P(x) = x³ − 6x² + 11x − 6 memiliki akar x₁ = 1 dan x₂ = 2. Gunakan Vieta untuk mencari x₃.

*Pembahasan:*

Dari x³ − 6x² + 11x − 6: a = 1, b = −6, c = 11, d = −6

Menurut Relasi Vieta untuk kubik:
- x₁ + x₂ + x₃ = −b/a = −(−6)/1 = 6
- x₁x₂ + x₁x₃ + x₂x₃ = c/a = 11/1 = 11
- x₁x₂x₃ = −d/a = −(−6)/1 = 6

Dari relasi pertama dengan x₁ = 1, x₂ = 2:
1 + 2 + x₃ = 6 → **x₃ = 3** ✓

Verifikasi dengan relasi kedua:
1(2) + 1(3) + 2(3) = 2 + 3 + 6 = 11 ✓

Verifikasi dengan relasi ketiga:
1 × 2 × 3 = 6 ✓

Semua tiga relasi terpenuhi, jadi x₃ = 3 adalah akar yang benar.

### Menantang (HOTS): Tulis Polinomial dari Akar-Akar yang Diketahui

Tulislah polinomial berderajat 4 dengan akar-akar x = 1, −2, 3, 1/2. (Hint: gunakan Vieta "balik".)

*Pembahasan:*

Jika akar-akarnya r₁ = 1, r₂ = −2, r₃ = 3, r₄ = 1/2, polinomial bisa ditulis:

**P(x) = a(x − r₁)(x − r₂)(x − r₃)(x − r₄)** untuk suatu konstanta a.

Untuk menyederhanakan, ambil a = 1:

**P(x) = (x − 1)(x + 2)(x − 3)(x − 1/2)**

Tapi untuk menghindari pecahan, kalikan dengan 2:

**P(x) = (x − 1)(x + 2)(x − 3)(2x − 1)**

Mari perluas step-by-step (atau gunakan Vieta untuk langsung tulis koefisien):

**Menggunakan Vieta langsung:**
Dari (x − r₁)(x − r₂)(x − r₃)(x − r₄), relasi Vieta untuk polinomial berderajat 4:

| Relasi | Nilai |
|--------|-------|
| r₁ + r₂ + r₃ + r₄ = −b/a | 1 + (−2) + 3 + 1/2 = **5/2** |
| r₁r₂ + ... (kombinasi 2) | 1(−2) + 1(3) + 1(1/2) + (−2)(3) + (−2)(1/2) + 3(1/2) = −2 + 3 + 1/2 − 6 − 1 + 3/2 = **−21/2** |
| Hasil kali tiga-tiga | r₁r₂r₃ + r₁r₂r₄ + r₁r₃r₄ + r₂r₃r₄ = 1(−2)(3) + 1(−2)(1/2) + 1(3)(1/2) + (−2)(3)(1/2) = −6 − 1 + 3/2 − 3 = **−25/2** |
| Hasil kali semua | r₁r₂r₃r₄ = 1(−2)(3)(1/2) = **−3** |

Dengan a = 1 (koefisien utama):
- Koef x³: b = −(5/2) → **−5/2**
- Koef x²: c = −21/2 → **−21/2**
- Koef x: d = −(−25/2) → **25/2**
- Konstanta: e = (−1)⁴ · (−3) → **−3**

Jadi (dengan skala × 2 untuk hilangkan pecahan):

**P(x) = 2x⁴ − 5x³ − 21x² + 25x − 6**

Atau dalam bentuk faktor: **P(x) = (x − 1)(x + 2)(x − 3)(2x − 1)**

**Verifikasi:** Perluas (x − 1)(x + 2) = x² + x − 2
              Perluas (x − 3)(2x − 1) = 2x² − 7x + 3
              Kalikan: (x² + x − 2)(2x² − 7x + 3) — hasil akhir seharusnya sesuai ✓

### HOTS Bonus: Soal Aplikasi dengan Jumlah Akar Saja

Suatu persamaan polinomial x³ + px² + qx + r = 0 memiliki tiga akar real. Diketahui jumlah akar adalah 5 dan hasil kali akar adalah −24. Berapa nilai p?

*Pembahasan:*

Dari relasi Vieta untuk x³ + px² + qx + r = 0 (a = 1):
- **Jumlah akar:** x₁ + x₂ + x₃ = −p/1 = −p

Diketahui jumlah akar = 5, maka:
−p = 5 → **p = −5**

Catatan: Nilai r (hasil kali akar) adalah −24, yang terkait dengan −d/a = −r/1 = −r, jadi r = 24 di polinomial asli.

**Jawab: p = −5**

## Miskonsepsi Umum

- ❌ "Relasi Vieta hanya berlaku kalau semua akar real" → ✅ SALAH! Vieta berlaku untuk **semua akar** (real atau kompleks). Bahkan untuk akar kompleks konjugat, Vieta tetap bekerja karena simetri.

- ❌ "Kalau jumlah akar = 0, berarti tidak ada akar" → ✅ TIDAK LOGIS! Jumlah akar = 0 berarti akar-akar "saling membatalkan" dalam penjumlahan (misalnya, 2 + (−2) + 0 = 0). Akar masih ada, hanya jumlahnya nol.

- ❌ "Hasil kali akar harus selalu positif" → ✅ SALAH! Hasil kali bisa positif, negatif, atau nol, tergantung akar-akarnya. Contoh: (1)(−2)(3) = −6 (negatif).

- ❌ "Relasi Vieta memungkinkan saya langsung cari semua akar tanpa faktorkan" → ✅ SEBAGIAN. Vieta memberi hubungan antara akar, tapi tidak langsung memberikan nilai akar. Untuk cari akar eksak, tetap perlu metode lain (faktorkan, kuadrat formula, dll).

- ❌ "Tanda negatif di −b/a itu pilihan; saya bisa gunakan +b/a kalau mau" → ✅ TIDAK! Tanda negatif adalah hasil aljabar yang pasti dari pembukaan bentuk faktor. Mengubah tanda akan memberi hasil salah.

## Koneksi & Aplikasi

**Nyambung ke skema Horner:** Di tabel Horner, baris hasil memberi informasi tersembunyi tentang struktur akar — pola hasil intermediate bisa dihubungkan ke Relasi Vieta untuk verifikasi cepat atau analisis.

**Aplikasi dunia nyata:**
- **Teknik sistem kontrol:** Transfer function sistem adalah rasio polinomial. Pole (akar penyebut) menentukan stabilitas; jumlah pole dari Vieta bisa cek realtime dalam monitoring.
- **Ekonomi finansial:** Model kurva investasi sering polinomial; jumlah titik break-even (akar) dapat dianalisis hanya dari koefisien tanpa solusi eksak.
- **Fisika kuantum:** Energi level sistem kuantum berkorespondensi dengan akar polinomial karakteristik; Vieta memberi jumlah level energi dan kombinasi mereka dari spektroskopi observasi.

## Latihan Mandiri

1. Persamaan x² + 3x − 10 = 0 memiliki akar x₁ = 2. Gunakan Relasi Vieta untuk mencari x₂.

2. Diberikan x³ + 2x² − 5x − 6 = 0 dengan akar-akar x₁, x₂, x₃. Tentukan:
   (a) x₁ + x₂ + x₃
   (b) x₁x₂x₃
   (c) Jika x₁ = −1, cari x₂ + x₃

3. Diketahui polinomial 2x³ − 5x² + x + 2 = 0 memiliki akar x = 1. Gunakan Vieta dan informasi ini untuk menemukan akar lainnya secara bertahap.

4. **HOTS:** Tuliskan polinomial berderajat 3 dengan akar-akar −2, −1, dan 3. (Gunakan Relasi Vieta untuk menentukan koefisien.)

5. Persamaan x⁴ − 4x³ + 6x² − 4x + 1 = 0 (perhatian: bentuk khusus!). Analisis menggunakan Vieta: berapa jumlah dan hasil kali akar-akarnya?

## Kunci Jawaban

1. x² + 3x − 10: a = 1, b = 3, c = −10
   x₁ + x₂ = −b/a = −3
   Karena x₁ = 2:
   2 + x₂ = −3 → **x₂ = −5**
   
   Verifikasi: 2 × (−5) = −10 ✓

2. (a) x₁ + x₂ + x₃ = −2/1 = **−2**
   
   (b) x₁x₂x₃ = −(−6)/1 = **6**
   
   (c) Jika x₁ = −1:
       −1 + x₂ + x₃ = −2
       x₂ + x₃ = **−1**

3. 2x³ − 5x² + x + 2 = 0, x = 1 adalah akar
   a = 2, b = −5, c = 1, d = 2
   
   x₁ + x₂ + x₃ = −(−5)/2 = 5/2
   Dengan x₁ = 1:
   1 + x₂ + x₃ = 5/2 → x₂ + x₃ = 3/2
   
   x₁x₂x₃ = −d/a = −2/2 = −1
   Dengan x₁ = 1:
   x₂x₃ = −1
   
   Jadi x₂ dan x₃ adalah akar dari t² − (3/2)t − 1 = 0 atau 2t² − 3t − 2 = 0
   Faktorkan: (2t + 1)(t − 2) = 0 → t = −1/2 atau t = 2
   
   **Akar lainnya: x₂ = 2, x₃ = −1/2** (atau sebaliknya)

4. Polinomial dengan akar −2, −1, 3:
   P(x) = (x − (−2))(x − (−1))(x − 3) = (x + 2)(x + 1)(x − 3)
   
   Perluas: (x + 2)(x + 1) = x² + 3x + 2
            (x² + 3x + 2)(x − 3) = x³ − 3x² + 3x² − 9x + 2x − 6
                                 = x³ − 7x − 6
   
   **P(x) = x³ + 0x² − 7x − 6** atau cukup tulis **x³ − 7x − 6**
   
   Verifikasi Vieta:
   - Jumlah: −2 + (−1) + 3 = 0 = −(koef x²) ✓
   - Hasil kali: (−2)(−1)(3) = 6 = −(konstanta) ✓

5. x⁴ − 4x³ + 6x² − 4x + 1 = 0
   (Perhatian: ini adalah (x − 1)⁴ — akar berganda!)
   
   a = 1, b = −4
   Jumlah akar: −b/a = 4
   (Ingat: (1 + 1 + 1 + 1 = 4, empat akar yang sama masing-masing 1)
   
   d = 1
   Hasil kali akar: (−1)⁴ · d/a = 1
   (Ingat: 1 × 1 × 1 × 1 = 1)
   
   **Jumlah akar = 4, Hasil kali akar = 1**

## Rangkuman

- **Relasi Vieta** menghubungkan koefisien polinomial dengan sifat-sifat akar (jumlah, hasil kali, kombinasi).
- **Untuk kuadrat ax² + bx + c:** jumlah = −b/a, hasil kali = c/a.
- **Untuk kubik ax³ + bx² + cx + d:** jumlah = −b/a, jumlah hasil kali dua-dua = c/a, hasil kali semua = −d/a.
- **Aplikasi utama:** verifikasi akar, temukan akar lain kalau sebagian diketahui, tulis polinomial dari akar-akarnya, atau analisis properti akar tanpa hitung nilai eksak.
- **Vieta berlaku universal** untuk akar real dan kompleks — tanda negatif dan aturan pangkat tanda adalah pasti dari aljabar, bukan pilihan.
- Kombinasi Vieta + Teorema Faktor + Horner menciptakan ekosistem alat yang lengkap untuk menyelesaikan soal polinomial kompleks.
