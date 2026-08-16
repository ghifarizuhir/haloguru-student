---
source_slug: matematika-polinomial-fase-f
part: 4
part_title: Teorema Faktor dan Pencarian Akar Rasional
label: "Matematika - Polinomial (Fase F) — Bahan Ajar · Bag. 4: Teorema Faktor dan Pencarian Akar Rasional"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Polinomial (Suku Banyak)
difficulty: Menantang (HOTS)
---
# Teorema Faktor dan Pencarian Akar Rasional

## Tujuan Bagian

Teorema Faktor adalah jembatan menuju pemfaktoran polinomial — cara sistematik menemukan faktor-faktor tanpa trial-and-error buta. Bersamanya, kita pelajari **Teorema Akar Rasional**, yang memberi kita **daftar kandidat** terbatas untuk dicoba, bukan mencoba semua bilangan. Di bagian ini kamu akan:
- Memahami **Teorema Faktor** secara mendalam: mengapa (x − k) adalah faktor jika dan hanya jika P(k) = 0
- Menguasai **Teorema Akar Rasional**: bagaimana membuat daftar kandidat akar berdasarkan faktor koefisien
- Mengembangkan **strategi pencarian akar** yang efisien: mana dicoba duluan, bagaimana mengecek cepat
- Memahami **miskonsepsi** saat mencari akar: akar mesti bilangan bulat? akar mesti positif?
- Menyelesaikan soal pencarian faktor dan akar dari mudah hingga HOTS

## Konsep Mendalam

### Teorema Faktor: Hubungan Akar dan Faktor

**Teorema Faktor** menyatakan:

> **(x − k)** adalah faktor dari P(x) **jika dan hanya jika P(k) = 0**

Ditulis singkat: **(x − k) | P(x) ⟺ P(k) = 0**

(Tanda | dibaca "membagi" atau "adalah faktor dari")

**Mengapa ini benar?**

Dari algoritma pembagian, P(x) = (x − k) · H(x) + S(x), dengan derajat S < 1, berarti S adalah konstanta (bilangan). Sekarang, substitusi x = k:

P(k) = (k − k) · H(k) + S
P(k) = 0 · H(k) + S
P(k) = S

Jadi **sisa selalu sama dengan P(k)**. Kalau P(k) = 0, sisa = 0, yang berarti tidak ada sisa — pembagi (x − k) habis membagi P(x), dan itulah definisi faktor!

**Interpretasi:** Akar dari P(x) = 0 adalah nilai x yang membuat polinomial "nol". Jika x = k membuat P nol, berarti (x − k) adalah faktor. Sebaliknya, faktor (x − k) langsung memberi tahu kita bahwa k adalah akar.

**Implikasi praktis:** Untuk mencari faktor polinomial, cukup cari akar-akarnya! Dan untuk mencari akar, cari nilai x yang membuat P(x) = 0.

### Teorema Akar Rasional: Membuat Daftar Kandidat

**Teorema Akar Rasional (Rational Root Theorem)** menyatakan:

> Jika P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ adalah polinomial dengan **koefisien bilangan bulat**, dan **p/q** (dalam bentuk paling sederhana) adalah akar rasional dari P(x), maka:
>
> - **p** harus pembagi dari **a₀** (suku konstanta)
> - **q** harus pembagi dari **aₙ** (koefisien utama)

**Dengan kata lain:** Akar rasional p/q pasti memenuhi (p | a₀) dan (q | aₙ).

**Kenapa ini menghemat waktu?** Daripada mencoba semua bilangan (bilangan tak terbatas!), kita hanya mencoba kombinasi dari faktor a₀ dan faktor aₙ — jumlah terbatas!

**Contoh teknis:** Jika P(x) = 2x³ − 7x² + 4x − 1:
- Konstanta a₀ = −1, faktornya: ±1
- Koefisien utama aₙ = 2, faktornya: ±1, ±2

Maka kandidat akar rasional adalah:
**±1/1, ±1/2** → **±1, ±1/2**

Hanya 4 nilai yang perlu dicoba! Jauh lebih manajerial daripada tak terbatas.

### Strategi Pencarian Akar: Efisiensi dan Tips

1. **Buat daftar** faktor a₀ dan faktor aₙ
2. **Hitung** semua kombinasi p/q (umumnya sedikit, 5–20 kandidat)
3. **Uji** kandidat satu per satu dengan menghitung P(p/q)
   - Gunakan **Horner** untuk kecepatan (tidak perlu pangkat besar)
   - Jika P(p/q) = 0, Anda punya akar!
4. **Kapan berhenti?**
   - Jika polinomial berderajat n, Anda perlu maksimal n akar (nyata atau kompleks)
   - Jika sudah menemukan k akar, sisa polinomial berderajat n − k mungkin lebih mudah difaktorkan (trinomial kuadrat bisa pakai rumus kuadrat)

### Miskonsepsi: Akar Irasional atau Kompleks

**Penting:** Teorema Akar Rasional HANYA memberi kandidat akar **rasional**. Polinomial bisa memiliki akar **irasional** (seperti √2) atau **kompleks** (seperti 2 + 3i) yang tidak ada di daftar.

**Contoh:** P(x) = x² − 2 memiliki koefisien bilangan bulat, tapi akar-akarnya adalah ±√2 (irasional), bukan rasional. Daftar Teorema Akar Rasional akan kosong atau tidak menghasilkan akar sebenarnya.

## Contoh Bertingkat

### Mudah: Polinomial Berderajat Tiga, Akar Bulat

Tentukan semua faktor dari P(x) = x³ − 6x² + 11x − 6.

*Pembahasan:*

**Langkah 1: Daftar kandidat akar rasional**
- Konstanta a₀ = −6, faktornya: ±1, ±2, ±3, ±6
- Koefisien utama aₙ = 1, faktornya: ±1

Kandidat akar: **±1, ±2, ±3, ±6** (8 nilai)

**Langkah 2: Uji satu per satu (gunakan Horner atau substitusi)**

Coba x = 1:
P(1) = 1 − 6 + 11 − 6 = 0 ✓ → x = 1 adalah akar, (x − 1) adalah faktor!

**Langkah 3: Bagi polinomial dengan (x − 1) menggunakan Horner**

| | 1 | −6 | 11 | −6 |
|-------|---|----|----|-----|
| k = 1 | ↓ |  1 | −5 | 6 |
| hasil | 1 | −5 | 6 | **0** |

Hasil bagi: x² − 5x + 6

**Langkah 4: Faktorkan x² − 5x + 6**

Cari dua angka yang jumlahnya −5 dan hasil kalinya 6 → −2 dan −3
x² − 5x + 6 = (x − 2)(x − 3)

**Hasil akhir:** P(x) = **(x − 1)(x − 2)(x − 3)**

Akar-akar: x = 1, 2, 3

### Menengah: Polinomial dengan Akar Pecahan

Faktorkan P(x) = 2x³ − 5x² − 4x + 3 (koefisien utama ≠ 1).

*Pembahasan:*

**Langkah 1: Daftar kandidat**
- Konstanta a₀ = 3, faktor: ±1, ±3
- Koefisien utama aₙ = 2, faktor: ±1, ±2

Kandidat akar: **±1, ±3, ±1/2, ±3/2** (8 nilai)

**Langkah 2: Uji coba**

Coba x = 3:
P(3) = 2(27) − 5(9) − 4(3) + 3 = 54 − 45 − 12 + 3 = 0 ✓

Coba x = −1:
P(−1) = 2(−1) − 5(1) − 4(−1) + 3 = −2 − 5 + 4 + 3 = 0 ✓

Coba x = 1/2:
P(1/2) = 2(1/8) − 5(1/4) − 4(1/2) + 3 = 1/4 − 5/4 − 2 + 3 = 0 ✓ (Verifikasi: 1/4 − 5/4 = −4/4 = −1, lalu −1 − 2 + 3 = 0 ✓)

**Langkah 3: Tiga akar sudah ditemukan untuk polinomial berderajat 3, jadi proses selesai**

**Hasil:** P(x) = **(x − 3)(x + 1)(2x − 1)** atau bisa ditulis **(x − 3)(x + 1) · 2(x − 1/2)**

Atau, kalau ingin factored form di atas koefisien utama:
P(x) = **2(x − 3)(x + 1)(x − 1/2)** ✓

### Menantang (HOTS): Polinomial Berderajat Empat dengan Akar Kompleks

Faktorkan P(x) = x⁴ − 5x² + 4. [Hint: ini adalah persamaan kuadrat dalam x², bukan linear dalam x!]

*Pembahasan:*

**Pengamatan:** P(x) tidak memiliki suku x³ atau x, hanya x⁴, x², dan konstanta. Ini adalah bentuk "biquadratic".

**Langkah 1: Substitusi y = x², maka P(x) = y² − 5y + 4**

Ini adalah trinomial kuadrat dalam y. Faktorkan:
Cari dua angka yang jumlahnya −5 dan hasil kalinya 4 → −1 dan −4
y² − 5y + 4 = (y − 1)(y − 4)

**Langkah 2: Substitusi balik y = x²**

(x² − 1)(x² − 4)

**Langkah 3: Faktorkan lebih lanjut sebagai selisih kuadrat**

x² − 1 = (x − 1)(x + 1)
x² − 4 = (x − 2)(x + 2)

**Hasil akhir:** P(x) = **(x − 1)(x + 1)(x − 2)(x + 2)**

Akar-akar: x = ±1, ±2 (empat akar real)

**Catatan:** Jika akar kompleks, faktor (x − k) akan berpasangan konjugat [(x − (a+bi))(x − (a−bi))], tapi pada soal tingkat ini umumnya akar real.

## Miskonsepsi Umum

- ❌ "Akar dari P(x) harus bilangan bulat positif" → ✅ SALAH! Akar bisa bilangan bulat negatif, pecahan, irasional, atau bahkan kompleks. Teorema Akar Rasional hanya membatasi akar **rasional**, bukan semua akar.

- ❌ "Jika Teorema Akar Rasional tidak menghasilkan akar, maka P(x) tidak memiliki akar sama sekali" → ✅ SALAH! Polinomial berderajat ≥ 1 selalu memiliki akar (real atau kompleks, garansi Teorema Dasar Aljabar). Teorema Akar Rasional hanya mencari akar **rasional**; akar bisa irasional atau kompleks.

- ❌ "(x − 2) adalah faktor karena 2 adalah bilangan positif" → ✅ TIDAK LOGIS! (x − 2) adalah faktor **jika P(2) = 0**, bukan berdasarkan sifat 2. Logika harus: P(2) = 0, maka (x − 2) adalah faktor.

- ❌ "Kalau saya uji x = 1 dan didapat P(1) ≠ 0, saya bisa langsung abaikan semua kemungkinan yang melibatkan 1" → ✅ SEBAGIAN BENAR, tapi hati-hati: (x − 1) bukan faktor, tapi (x + 1) masih belum dicek! Pastikan cek (x + 1) dengan menguji P(−1).

## Koneksi & Aplikasi

**Nyambung ke pembagian dan skema Horner:** Sekali menemukan satu akar k dengan Teorema Faktor, gunakan Horner untuk membagi P(x) oleh (x − k). Hasilnya adalah polinomial berderajat lebih rendah — ulangi proses pada polinomial baru sampai tuntas.

**Aplikasi dunia nyata:**
- **Teknik sipil:** Jika beban pada struktur jembatan dimodelkan sebagai polinomial, titik-titik kritis (di mana gaya = 0) ditemukan dengan mencari akar polinomial.
- **Ekonomi:** Model biaya produksi Q sering polinomial dalam volume; mencari titik break-even adalah mencari akar.
- **Astronomis:** Pergerakan planet mengikuti orbit yang dideskripsikan oleh persamaan polinomial; akar menunjukkan posisi khusus.

## Latihan Mandiri

1. Tentukan akar-akar dari P(x) = x³ + x² − 4x − 4.

2. Diberikan P(x) = 2x³ − 3x² − 11x + 6. Gunakan Teorema Akar Rasional untuk menemukan semua akar.

3. Faktorkan P(x) = x⁴ − 2x² − 3 sepenuhnya. [Petunjuk: substitusi y = x²]

4. **HOTS:** Diberikan P(x) = ax³ + bx² + cx + d. Jika Anda tahu tiga akar-akarnya adalah r, s, t, tulis P(x) dalam bentuk faktor. Apa hubungan antara (r + s + t) dengan koefisien b?

5. Tunjukkan bahwa x = −2 adalah akar dari P(x) = x⁴ + 2x³ − 7x² − 20x − 12, kemudian temukan semua akar lainnya.

## Kunci Jawaban

1. x³ + x² − 4x − 4 = 0
   Kandidat: ±1, ±2, ±4
   P(2) = 8 + 4 − 8 − 4 = 0 → akar x = 2
   P(−1) = −1 + 1 + 4 − 4 = 0 → akar x = −1
   P(−2) = −8 + 4 + 8 − 4 = 0 → akar x = −2
   
   Hasil: P(x) = **(x − 2)(x + 1)(x + 2)** atau **(x − 2)(x² + 3x + 2)**

2. 2x³ − 3x² − 11x + 6 = 0
   Kandidat: ±1, ±2, ±3, ±6, ±1/2, ±3/2
   P(3) = 2(27) − 3(9) − 11(3) + 6 = 54 − 27 − 33 + 6 = 0 → akar x = 3
   P(−2) = 2(−8) − 3(4) − 11(−2) + 6 = −16 − 12 + 22 + 6 = 0 → akar x = −2
   P(1/2) = 2(1/8) − 3(1/4) − 11(1/2) + 6 = 1/4 − 3/4 − 11/2 + 6 = −2 − 11/2 + 6 = 0 ✓
   
   Hasil: P(x) = **(x − 3)(x + 2)(2x − 1)** atau **(x − 3)(x + 2) · 2(x − 1/2)**

3. x⁴ − 2x² − 3 = 0
   Misalkan y = x², maka y² − 2y − 3 = 0
   Faktorkan: (y − 3)(y + 1) = 0 → y = 3 atau y = −1
   
   Substitusi balik:
   - x² = 3 → x = ±√3 (irasional)
   - x² = −1 → x = ±i (kompleks)
   
   Real factorization: **(x − √3)(x + √3)(x² + 1)** atau **(x² − 3)(x² + 1)**

4. Jika P(x) = a(x − r)(x − s)(x − t), perluas:
   = a[x³ − (r+s+t)x² + (rs+rt+st)x − rst]
   = ax³ − a(r+s+t)x² + a(rs+rt+st)x − arst
   
   Dibandingkan dengan ax³ + bx² + cx + d:
   **r + s + t = −b/a** (ini adalah Relasi Vieta untuk jumlah akar!)

5. P(−2) = 16 − 16 − 28 + 40 − 12 = 0 ✓
   
   Bagi dengan (x + 2) menggunakan Horner (k = −2):
   Koefisien: 1, 2, −7, −20, −12
   
   | | 1 | 2 | −7 | −20 | −12 |
   |--------|---|---|----|----|-----|
   | k=−2 | ↓ | −2 | 0 | 14 | 12 |
   | hasil | 1 | 0 | −7 | −6 | **0** |
   
   Hasil bagi: x³ − 7x − 6
   
   Uji kandidat x = −1: (−1) − 7(−1) − 6 = −1 + 7 − 6 = 0 ✓
   Bagi x³ − 7x − 6 oleh (x + 1):
   Hasil: x² − x − 6 = (x − 3)(x + 2)
   
   **Semua akar:** x = −2, −1, 3, −2 (akar −2 berganda 2)
   Atau: P(x) = **(x + 2)²(x + 1)(x − 3)**

## Rangkuman

- **Teorema Faktor:** (x − k) adalah faktor dari P(x) jika dan hanya jika P(k) = 0 — ini menghubungkan akar dan faktor.
- **Teorema Akar Rasional** memberi daftar terbatas kandidat akar rasional berdasarkan pembagi konstanta dan koefisien utama — sangat menghemat waktu pencarian.
- **Strategi efisien:** list kandidat → uji cepat dengan Horner → kalau ada akar → bagi dengan (x − k) → ulangi pada polinomial hasil.
- **Akar bisa irasional atau kompleks** — Teorema Akar Rasional hanya mencari rasional; jangan asumsikan tidak ada akar kalau daftar tidak menghasilkan apa-apa.
- Penguasaan Teorema Faktor + Akar Rasional + Pembagian Horner adalah triumvirat alat pemfaktoran polinomial modern.
