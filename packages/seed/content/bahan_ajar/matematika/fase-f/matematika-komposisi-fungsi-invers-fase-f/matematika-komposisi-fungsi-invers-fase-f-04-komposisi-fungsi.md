---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 4
part_title: Komposisi Fungsi
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 4: Komposisi Fungsi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Komposisi Fungsi

## Tujuan Bagian

Bagian ini dirancang agar kamu:
- Memahami **mengapa dan bagaimana** komposisi fungsi bekerja — bukan sekadar hafal (f∘g)(x) = f(g(x)).
- Paham bahwa **urutan itu sangat penting** — (f∘g) ≠ (g∘f) dalam kebanyakan kasus.
- Bisa menghitung komposisi dari berbagai jenis fungsi dengan akurat.
- Menentukan domain komposisi dengan mempertimbangkan dua persyaratan sekaligus.
- Melihat aplikasi komposisi dalam proses bertahap dunia nyata.

## Konsep Mendalam: Mesin Berantai dan Urutan Pengerjaan

Bayangkan kamu punya dua mesin di pabrik:
1. **Mesin g:** mengubah bahan baku (x) menjadi komponen setengah jadi (g(x)).
2. **Mesin f:** mengubah komponen setengah jadi (g(x)) menjadi produk akhir (f(g(x))).

Jika kamu pasang mesin g lalu mesin f secara berantai, hasil akhirnya adalah **komposisi** f setelah g, ditulis **(f∘g)(x) = f(g(x))**.

**Urutan dibaca dari kanan ke kiri:** g dikerjakan lebih dulu (x masuk ke g), lalu hasilnya masuk ke f. Jika kamu balik urutan (g setelah f), hasilnya biasanya berbeda — karena mesin g mungkin tidak cocok menerima output mesin f.

Contoh konkret: konversi suhu.
- **Proses 1:** ubah dari Celsius ke Fahrenheit dengan g(C) = (9/5)C + 32.
- **Proses 2:** ubah dari Fahrenheit ke Kelvin dengan f(F) = F − 459.67.

Komposisi (f∘g)(C) = f(g(C)) = f((9/5)C + 32) = (9/5)C + 32 − 459.67 = (9/5)C − 427.67

Ini adalah rumus langsung dari Celsius ke Kelvin! Tanpa komposisi, kita harus menghitung dua kali untuk setiap nilai C.

**Catatan penting:** tidak semua output mesin g bisa diterima mesin f. Misalnya, jika f memerlukan input x ≥ 0, tapi g bisa menghasilkan output negatif, maka ada x-input yang tidak bisa diteruskan ke f. Inilah mengapa domain komposisi punya syarat khusus.

## Contoh Bertingkat

### Mudah: Komposisi Fungsi Linear

**Soal:** Diketahui f(x) = 2x + 1 dan g(x) = x − 3. Tentukan (f∘g)(x) dan (g∘f)(x), lalu hitung (f∘g)(5).

*Pembahasan:*
- **(f∘g)(x)** = f(g(x)) = f(x − 3) = 2(x − 3) + 1 = 2x − 6 + 1 = **2x − 5**
- **(g∘f)(x)** = g(f(x)) = g(2x + 1) = (2x + 1) − 3 = **2x − 2**

Perhatikan: (f∘g)(x) ≠ (g∘f)(x). Urutan mengubah hasil!

**(f∘g)(5)** = 2(5) − 5 = 10 − 5 = **5**

Verifikasi alternatif: g(5) = 5 − 3 = 2, lalu f(2) = 2(2) + 1 = 5. ✅ Cocok.

### Menengah: Komposisi Fungsi Linear dan Kuadrat

**Soal:** Diketahui f(x) = x² dan g(x) = 2x + 1. Tentukan (f∘g)(x), (g∘f)(x), dan (f∘g)(−2).

*Pembahasan:*
- **(f∘g)(x)** = f(g(x)) = f(2x + 1) = (2x + 1)² = 4x² + 4x + 1
  
  Ekspansi: (2x + 1)² = (2x)² + 2(2x)(1) + 1² = 4x² + 4x + 1. ✅

- **(g∘f)(x)** = g(f(x)) = g(x²) = 2(x²) + 1 = **2x² + 1**

Jelas berbeda! (f∘g)(x) = 4x² + 4x + 1 ≠ 2x² + 1 = (g∘f)(x).

**(f∘g)(−2)** = 4(−2)² + 4(−2) + 1 = 4(4) − 8 + 1 = 16 − 8 + 1 = **9**

Verifikasi: g(−2) = 2(−2) + 1 = −3, f(−3) = (−3)² = 9. ✅

### Menantang (HOTS): Komposisi dengan Fungsi Rasional dan Domain

**Soal:** Diketahui f(x) = 1/x dan g(x) = x − 2. Tentukan (f∘g)(x), domainnya, dan tentukan (f∘g)(0).

*Pembahasan:*
- **(f∘g)(x)** = f(g(x)) = f(x − 2) = 1/(x − 2)

**Domain (f∘g):**
Kita butuh:
1. x ada dalam domain g. Domain g = ℝ (semua real). ✅
2. g(x) ada dalam domain f. Domain f = ℝ \ {0} (karena f(x) = 1/x tidak terdefinisi saat x = 0).
   - Jadi g(x) ≠ 0 → x − 2 ≠ 0 → x ≠ 2.

**Domain (f∘g) = ℝ \ {2}** — semua real kecuali 2.

**(f∘g)(0)** = 1/(0 − 2) = 1/(−2) = **−1/2** ✅

Sekarang coba hitung **(f∘g)(2):**
- g(2) = 2 − 2 = 0
- f(0) tidak terdefinisi (pembagi nol)!

Jadi (f∘g)(2) tidak terdefinisi, sesuai dengan domain ℝ \ {2}. ✅

## Miskonsepsi Umum

- ❌ "(f∘g)(x) dibaca sebagai f dikali g dari x." → ✅ Tidak! ∘ adalah simbol komposisi, bukan perkalian. Komposisi adalah proses bertahap: g dulu, lalu f. Baca sebagai "f bulat g dari x" atau "f setelah g dari x".

- ❌ "Urutan komposisi tidak penting — (f∘g) = (g∘f)." → ✅ Umumnya salah! Komposisi tidak komutatif. Contoh: jika g menerima bilangan real dan f beroperasi pada bilangan positif, urutan bisa menjadi masalah. Selalu hitung kedua arah.

- ❌ "Domain (f∘g) adalah domain f saja." → ✅ Tidak. Domain (f∘g) membutuhkan dua syarat: x ∈ domain g, dan g(x) ∈ domain f. Ada dua persyaratan sekaligus.

- ❌ "(f∘g)(x) bisa disederhanakan dengan pembatalan langsung, seperti aljabar biasa." → ✅ Hati-hati. Komposisi mengikuti aturannya sendiri. Jangan coba batalkan g dan g⁻¹ jika belum yakin.

## Koneksi & Aplikasi

- **Ke invers komposisi:** bagian berikutnya akan membahas bagaimana membalik komposisi. Ingat prinsipnya di sini: urutan penting. Untuk membatalkan (f∘g), kita tidak gunakan (f⁻¹∘g⁻¹), melainkan (g⁻¹∘f⁻¹) — urutan dibalik!
- **Ke sifat-sifat komposisi:** komposisi bersifat asosiatif (bisa dikelompokkan) tapi tidak komutatif. Ini akan dibahas lebih dalam di bagian 5.
- **Aplikasi dunia nyata:**
  - Rantai produksi: bahan baku → mesin A → komponen setengah jadi → mesin B → produk akhir. Ini adalah komposisi dua (atau lebih) fungsi.
  - Enkripsi berlapis: pesan → cipher tahap 1 → cipher tahap 2 → pesan terenkripsi. Ini komposisi fungsi enkripsi.
  - Konversi unit bertingkat: gram → kilogram → ton. Setiap langkah adalah fungsi, gabungannya adalah komposisi.

## Latihan Mandiri

1. Diketahui f(x) = 3x + 2 dan g(x) = x². Tentukan (f∘g)(x), (g∘f)(x), dan (f∘g)(3).

2. Diketahui f(x) = √x dan g(x) = x − 1. Tentukan (f∘g)(x) dan domainnya.

3. Diketahui f(x) = 1/(x + 1) dan g(x) = 1/x. Tentukan (f∘g)(x), domainnya, dan hitung (f∘g)(2).

4. Diketahui f(x) = 2x dan g(x) = x + 1. Tentukan (g∘f)(x), (f∘g)(x), dan tunjukkan bahwa keduanya tidak sama.

## Kunci Jawaban

1. **f(x) = 3x + 2, g(x) = x²**
   - (f∘g)(x) = f(g(x)) = f(x²) = 3(x²) + 2 = **3x² + 2**
   - (g∘f)(x) = g(f(x)) = g(3x + 2) = (3x + 2)² = 9x² + 12x + 4
   - (f∘g)(3) = 3(3²) + 2 = 3(9) + 2 = 27 + 2 = **29**

2. **f(x) = √x, g(x) = x − 1**
   - (f∘g)(x) = f(g(x)) = f(x − 1) = **√(x − 1)**
   - Domain f = [0, ∞). Untuk (f∘g), butuh g(x) ≥ 0: x − 1 ≥ 0 → x ≥ 1.
   - **Domain (f∘g) = [1, ∞)**

3. **f(x) = 1/(x + 1), g(x) = 1/x**
   - (f∘g)(x) = f(g(x)) = f(1/x) = 1/(1/x + 1) = 1/[(1 + x)/x] = x/(1 + x) = **x/(x + 1)**
   - Domain f = ℝ \ {−1}. Domain g = ℝ \ {0}.
   - Untuk (f∘g): butuh g(x) ≠ −1, jadi 1/x ≠ −1 → x ≠ −1. Juga butuh x ≠ 0 (dari g).
   - **Domain (f∘g) = ℝ \ {−1, 0}**
   - (f∘g)(2) = 2/(2 + 1) = 2/3

4. **f(x) = 2x, g(x) = x + 1**
   - (g∘f)(x) = g(f(x)) = g(2x) = 2x + 1
   - (f∘g)(x) = f(g(x)) = f(x + 1) = 2(x + 1) = 2x + 2
   - Jelas (g∘f)(x) = 2x + 1 ≠ 2x + 2 = (f∘g)(x). ✅ Tidak sama.

## Rangkuman

- **Komposisi fungsi** (f∘g)(x) = f(g(x)): kerjakan g dulu, lalu f. Urutan sangat penting.
- **Urutan dibaca dari kanan ke kiri:** meskipun f ditulis di sebelah kiri, g dikerjakan lebih dulu (dari dalam ke luar).
- **Komposisi tidak komutatif:** umumnya (f∘g) ≠ (g∘f). Selalu verifikasi arah.
- **Domain komposisi** memerlukan dua persyaratan: x ∈ domain g, dan g(x) ∈ domain f.
- **Aplikasi praktis:** komposisi menggambarkan proses multi-tahap di rantai produksi, enkripsi, konversi satuan, dan banyak skenario dunia nyata lainnya.
