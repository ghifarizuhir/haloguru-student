---
source_slug: matematika-polinomial-fase-f
part: 3
part_title: Pembagian Polinomial dengan Metode Bersusun
label: "Matematika - Polinomial (Fase F) — Bahan Ajar · Bag. 3: Pembagian Polinomial dengan Metode Bersusun"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Polinomial (Suku Banyak)
difficulty: Menantang (HOTS)
---
# Pembagian Polinomial dengan Metode Bersusun

## Tujuan Bagian

Pembagian polinomial adalah keterampilan yang membuka pintu ke Teorema Sisa, Teorema Faktor, dan pemfaktoran. Metode bersusun (long division) adalah cara paling "jelas" untuk melihat proses pembagian step-by-step. Di bagian ini kamu akan:
- Memahami **struktur algoritma pembagian** polinomial: dividend, divisor, quotient, dan remainder
- Menguasai **metode bersusun** (long division) untuk membagi polinomial dengan pembagi berderajat 1 ke atas
- Memahami **kapan dan mengapa** kita berhenti membagi (ketika derajat sisa lebih rendah dari derajat pembagi)
- Mengenal **miskonsepsi umum** saat pembagian — suku hilang, lupa tanda, kesalahan pengurangan
- Menyelesaikan soal pembagian dari mudah hingga menantang

## Konsep Mendalam

### Hubungan Dasar Pembagian Polinomial

Seperti pembagian bilangan, pembagian polinomial mengikuti hubungan:

**P(x) = d(x) · H(x) + S(x)**

Atau dalam istilah:
- **P(x)** = dividend (yang dibagi)
- **d(x)** = divisor (pembagi)
- **H(x)** = quotient (hasil bagi)
- **S(x)** = remainder (sisa)

**Penting:** Derajat sisa harus **lebih rendah** dari derajat pembagi. Kalau tidak, kita masih bisa membagi lebih lanjut.

**Analogi bilangan:** 17 ÷ 5 = 3 sisa 2, ditulis 17 = 5 × 3 + 2. Di sini, 2 < 5 (sisa lebih kecil dari pembagi), jadi proses berhenti. Polinomial bekerja sama — kalau derajat sisa masih ≥ derajat pembagi, teruskan pembagian.

### Algoritma Pembagian Bersusun: Konsep Langkah Demi Langkah

Metode bersusun polinomial mirip dengan pembagian bersusun bilangan, tapi dengan "bahasa" pangkat variabel. Berikut prosesnya:

1. **Susun** dividend dan divisor dalam urutan pangkat menurun. Jika ada suku hilang, tulis koefisiennya 0.
2. **Bagi** suku berderajat tertinggi dari dividend dengan suku berderajat tertinggi dari divisor → ini adalah suku pertama quotient.
3. **Kalikan** divisor dengan suku quotient yang baru saja ditemukan.
4. **Kurangkan** hasil kali dari bagian dividend yang sesuai.
5. **Turunkan** suku berikutnya dari dividend ke hasil pengurangan.
6. **Ulangi** langkah 2–5 sampai derajat sisa lebih rendah dari derajat pembagi.

### Mengapa Metode Ini Bekerja?

Intuisinya adalah **membatalkan suku berderajat tertinggi satu demi satu** sampai tersisa suku-suku berderajat lebih rendah (sisa).

Contoh intuisi: jika kita punya 3x³ + 5x² + ... dan bagi dengan x, suku pertama quotient adalah 3x² (karena 3x³ ÷ x = 3x²). Kita kalikan x dengan 3x², dapat 3x³, lalu kurangkan dari dividend — suku x³ hilang. Sekarang dividend baru dimulai dari suku x² (derajat lebih rendah). Ulangi prosesnya.

### Kasus Khusus: Pembagi Linear vs Berderajat Tinggi

- **Pembagi linear** (derajat 1): Contoh (x − 2), (2x + 3). Sisa akan berderajat 0 (bilangan konstanta saja).
- **Pembagi kuadrat** (derajat 2): Sisa akan berderajat 0 atau 1.
- Semakin tinggi derajat pembagi, semakin tinggi derajat sisa maksimal.

Kalau pembagi adalah (x − k), kita bisa gunakan **skema Horner** (lebih cepat), tapi kalau pembagi lebih kompleks atau berderajat tinggi, **metode bersusun lebih general**.

## Contoh Bertingkat

### Mudah: Membagi Trinomial dengan Binomial Linear

Bagilah P(x) = x² + 5x + 6 oleh (x + 2).

*Pembahasan:*

Susun format bersusun:

```
          x + 3
       ___________
x + 2 | x² + 5x + 6
        x² + 2x
        ________
              3x + 6
              3x + 6
              ______
                  0
```

**Langkah demi langkah:**

1. Bagi suku tertinggi: x² ÷ x = **x** → tuliskan di atas
2. Kalikan (x + 2) dengan x: x² + 2x
3. Kurangkan dari x² + 5x + 6:
   (x² + 5x + 6) − (x² + 2x) = 3x + 6
4. Bagi suku tertinggi baru: 3x ÷ x = **3** → tuliskan di atas
5. Kalikan (x + 2) dengan 3: 3x + 6
6. Kurangkan dari 3x + 6:
   (3x + 6) − (3x + 6) = **0**

Karena sisa = 0 dan derajat 0 < derajat (x + 2), proses berhenti.

**Hasil:** Quotient = **x + 3**, Sisa = **0**

Jadi: **x² + 5x + 6 = (x + 2)(x + 3)**

### Menengah: Membagi Polinomial Berderajat Empat dengan Binomial, Ada Sisa

Bagilah P(x) = 2x⁴ + 3x³ − 5x² − 12 oleh (x − 2). [Perhatian: tidak ada suku x, tulis 0!]

*Pembahasan:*

Koefisien dividend: 2, 3, −5, 0 (suku x hilang), −12

```
          2x³ + 7x² + 9x + 18
       ___________________
x − 2 | 2x⁴ + 3x³ − 5x² + 0x − 12
        2x⁴ − 4x³
        _________
               7x³ − 5x²
               7x³ − 14x²
               _________
                    9x² + 0x
                    9x² − 18x
                    _________
                         18x − 12
                         18x − 36
                         _________
                              24
```

**Langkah demi langkah (ringkas):**

1. 2x⁴ ÷ x = 2x³ → kalikan, kurang → sisa 7x³ − 5x²
2. 7x³ ÷ x = 7x² → kalikan, kurang → sisa 9x² + 0x
3. 9x² ÷ x = 9x → kalikan, kurang → sisa 18x − 12
4. 18x ÷ x = 18 → kalikan, kurang → sisa 24
5. Derajat 24 (derajat 0) < derajat (x − 2) (derajat 1) → berhenti

**Hasil:** Quotient = **2x³ + 7x² + 9x + 18**, Sisa = **24**

**Verifikasi:** (x − 2)(2x³ + 7x² + 9x + 18) + 24 harus sama dengan 2x⁴ + 3x³ − 5x² − 12.

Kalikan: x(2x³ + 7x² + 9x + 18) = 2x⁴ + 7x³ + 9x² + 18x
         −2(2x³ + 7x² + 9x + 18) = −4x³ − 14x² − 18x − 36

Jumlah: 2x⁴ + (7x³ − 4x³) + (9x² − 14x²) + (18x − 18x) − 36 + 24
      = 2x⁴ + 3x³ − 5x² − 12 ✓

### Menantang (HOTS): Pembagi Berderajat Dua

Bagilah P(x) = x⁴ − 6x² + 8 oleh (x² − 2).

*Pembahasan:*

Koefisien dividend: 1, 0, −6, 0, 8 (suku x³ dan x hilang)
Divisor: x² − 2

```
          x² − 4
       ___________
x² − 2 | x⁴ + 0x³ − 6x² + 0x + 8
         x⁴ − 2x²
         _________
             −4x² + 0x + 8
             −4x² + 8
             _________
                    0
```

**Langkah:**

1. x⁴ ÷ x² = **x²** → kalikan (x² − 2) dengan x²: x⁴ − 2x²
   Kurang: (x⁴ − 6x²) − (x⁴ − 2x²) = −4x² + 0x + 8
2. −4x² ÷ x² = **−4** → kalikan (x² − 2) dengan −4: −4x² + 8
   Kurang: (−4x² + 0x + 8) − (−4x² + 8) = 0
3. Sisa = 0, proses berhenti

**Hasil:** Quotient = **x² − 4**, Sisa = **0**

**Interpretasi:** x⁴ − 6x² + 8 = (x² − 2)(x² − 4)

**Menarik:** x² − 4 = (x − 2)(x + 2) dan x² − 2 = (x − √2)(x + √2), jadi hasil ini menunjukkan faktor-faktor tersembunyi!

## Miskonsepsi Umum

- ❌ "Kalau tidak ada suku x di dividend, saya bisa lompat kolom itu saat pembagian" → ✅ TIDAK! Tulis 0x sebagai placeholder. Kalau tidak, Anda akan kehilangan track suku mana yang seharusnya dikurangi, dan semua perhitungan berikutnya melenceng.

- ❌ "Sisa harus selalu bilangan (konstanta), tidak boleh memiliki variabel" → ✅ SALAH! Sisa bisa memiliki variabel, asal **derajatnya lebih rendah dari derajat pembagi**. Jika pembagi berderajat 2, sisa bisa berderajat 0 atau 1.

- ❌ "Kalau hasil bagi di langkah pertama adalah 0, saya bisa langsung selesai" → ✅ TIDAK SELALU! Langkah pertama = 0 terjadi kalau suku tertinggi dividend tidak habis dibagi pembagi (jarang, tapi bisa terjadi untuk pembagi berderajat tinggi). Teruskan proses — tulis 0 dan lanjut.

- ❌ "Pengurangan polinomial saat pembagian bersusun berbeda dari pengurangan biasa" → ✅ TIDAK! Pengurangan sama persis. Jangan lupa ubah tanda saat mengurangi!

- ❌ "Quotient harus derajat selalu lebih tinggi dari sisa" → ✅ BENAR, tapi syarat yang lebih penting adalah **derajat sisa < derajat pembagi**. Kalau divisor berderajat tinggi, quotient bisa berderajat rendah (bahkan konstanta atau 0).

## Koneksi & Aplikasi

**Nyambung ke Teorema Sisa & Faktor:** Pembagian polinomial adalah alat untuk **memverifikasi** Teorema Sisa (sisa harus sama dengan P(k)) dan Teorema Faktor (jika sisa = 0, pembagi adalah faktor). Ketiga konsep ini saling terhubung erat.

**Aplikasi dunia nyata:**
- **Interpolasi dan aproksimasi:** Jika data real-world tidak cocok dengan satu polinomial tunggal, kita bisa "bagi" polinomial tinggi derajat menjadi potongan-potongan berderajat lebih rendah yang lebih mudah ditangani.
- **Enkripsi berbasis polinomial:** Algoritma kriptografi modern (seperti Shamir's Secret Sharing) menggunakan pembagian polinomial untuk membagi rahasia ke banyak pihak.
- **Analisis kontrol sistem:** Dalam teknik, transfer function sistem sering adalah rasio dua polinomial; membagi pembilang dan penyebut adalah cara menganalisis sistem.

## Latihan Mandiri

1. Bagilah x² − 7x + 12 oleh (x − 3) menggunakan metode bersusun. Verifikasi hasilnya sesuai Teorema Faktor (apakah (x − 3) adalah faktor?).

2. Bagilah 2x³ − 5x² + 4x − 1 oleh (x − 1). Tuliskan dalam bentuk P(x) = d(x) · H(x) + S(x).

3. Bagilah x⁴ − 16 oleh (x² − 4). [Petunjuk: hanya ada suku x⁴ dan konstanta!]

4. **HOTS:** Bagilah P(x) = x⁴ − 1 oleh (x − 1), lalu bagilah hasil quotient oleh (x − 1) lagi. Apa yang Anda perhatikan tentang faktor (x − 1)?

5. Bagilah x³ + 2x² − 5x − 6 oleh (x + 1), kemudian faktorkan quotient yang diperoleh lebih lanjut. Bisa faktorkan keseluruhan P(x)?

## Kunci Jawaban

1. x² − 7x + 12 dibagi (x − 3):
   ```
        x − 4
     ________
   x − 3 | x² − 7x + 12
           x² − 3x
           _______
              −4x + 12
              −4x + 12
              _______
                   0
   ```
   Quotient = x − 4, Sisa = 0 → **x² − 7x + 12 = (x − 3)(x − 4)**
   Ya, (x − 3) adalah faktor karena sisa = 0.

2. 2x³ − 5x² + 4x − 1 dibagi (x − 1):
   Quotient = 2x² − 3x + 1, Sisa = 0
   **P(x) = (x − 1)(2x² − 3x + 1) + 0**
   (Verifikasi: 2x² − 3x + 1 = (2x − 1)(x − 1), jadi P(x) = (x − 1)²(2x − 1))

3. x⁴ − 16 dibagi (x² − 4):
   ```
        x² + 4
     ___________
   x² − 4 | x⁴ + 0x² − 16
           x⁴ − 4x²
           ________
               4x² − 16
               4x² − 16
               ________
                    0
   ```
   Quotient = x² + 4, Sisa = 0 → **x⁴ − 16 = (x² − 4)(x² + 4)**

4. P(x) = x⁴ − 1 dibagi (x − 1) → Quotient = x³ + x² + x + 1, Sisa = 0
   Quotient x³ + x² + x + 1 dibagi (x − 1):
   → Quotient = x² + 2x + 3, Sisa = 5 (TIDAK habis!)
   
   Perhatian: (x − 1)² bukan faktor dari x⁴ − 1. Melainkan x⁴ − 1 = (x − 1)(x + 1)(x² + 1).

5. x³ + 2x² − 5x − 6 dibagi (x + 1):
   Quotient = x² + x − 6, Sisa = 0
   → x² + x − 6 = (x + 3)(x − 2)
   
   **Pemfaktoran lengkap:** x³ + 2x² − 5x − 6 = **(x + 1)(x + 3)(x − 2)**

## Rangkuman

- **Pembagian polinomial** mengikuti hubungan: P(x) = d(x) · H(x) + S(x), dengan derajat S(x) < derajat d(x).
- **Metode bersusun** adalah algoritma step-by-step: bagi suku tertinggi, kalikan, kurang, turunkan suku berikutnya, ulangi.
- **Suku hilang** harus ditulis sebagai 0 × variabel agar struktur tabel tetap benar dan tidak ada suku terlewat.
- **Kriteria berhenti:** ketika derajat sisa lebih rendah dari derajat pembagi (tidak bisa dibagi lagi).
- Metode bersusun lebih general daripada Horner — berlaku untuk pembagi apa pun, tidak hanya linear (x − k).
- Jika sisa = 0, pembagi adalah **faktor** dari dividend — ini adalah awal dari Teorema Faktor dan pemfaktoran polinomial.
