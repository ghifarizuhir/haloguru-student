---
source_slug: matematika-turunan-fase-f
part: 2
part_title: Aturan-Aturan Dasar Diferensiasi
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 2: Aturan-Aturan Dasar Diferensiasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami **mengapa** aturan pangkat bekerja — bukan sekadar hafal rumus
- Menguasai aturan konstanta, pangkat, kelipatan, jumlah, dan selisih dengan intuisi mendalam
- Dapat menerapkan aturan-aturan ini untuk mempercepat perhitungan turunan polinomial
- Mengenali kapan aturan-aturan ini berlaku dan kapan tidak
- Memahami eksponén negatif dan pecahan, serta turunannya

## Konsep Mendalam

### Mengapa Aturan Pangkat Bekerja?

Mari kita mulai dari satu pertanyaan: **Kenapa turunan x³ adalah 3x²?**

Coba kita hitung dari definisi:

$$f'(x) = \lim_{h \to 0} \frac{(x+h)^3 - x^3}{h}$$

Ekspansi (x+h)³ menggunakan binomial:
$$(x+h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$$

Maka:
$$f'(x) = \lim_{h \to 0} \frac{x^3 + 3x^2h + 3xh^2 + h^3 - x^3}{h}$$

$$= \lim_{h \to 0} \frac{3x^2h + 3xh^2 + h^3}{h}$$

Faktorkan h:
$$= \lim_{h \to 0} \frac{h(3x^2 + 3xh + h^2)}{h}$$

$$= \lim_{h \to 0} (3x^2 + 3xh + h^2)$$

Saat h → 0, suku 3xh dan h² hilang:
$$= 3x^2$$

Nah! Perhatikan polanya: pangkat 3 menjadi koefisien (3), dan pangkatnya berkurang satu (3 − 1 = 2). Ini bukan kebetulan — pola ini berlaku untuk semua xⁿ.

**Intuisi di balik aturan pangkat:** Kalau x berubah sedikit (dari x ke x + h), nilai x³ berubah kurang lebih sebesar 3x² kali perubahan itu. Angka 3x² itu adalah "sensitivitas" dari x³ terhadap perubahan x — dan inilah turunannya.

### Aturan-Aturan Dasar (Formal)

**1. Aturan Konstanta**
$$\text{Jika } f(x) = c \text{ (konstanta), maka } f'(x) = 0$$

Alasan: Fungsi konstan tidak berubah, jadi laju perubahannya adalah nol.

**2. Aturan Pangkat**
$$\text{Jika } f(x) = x^n, \text{ maka } f'(x) = n \cdot x^{n-1}$$

Berlaku untuk **semua eksponen nyata** (positif, negatif, pecahan).

Contoh eksponen negatif: f(x) = x⁻² = 1/x²
$$f'(x) = (-2) \cdot x^{-2-1} = -2x^{-3} = \frac{-2}{x^3}$$

Contoh eksponen pecahan: f(x) = x^(3/2) = x√x
$$f'(x) = \frac{3}{2} \cdot x^{3/2-1} = \frac{3}{2} x^{1/2} = \frac{3\sqrt{x}}{2}$$

**3. Aturan Kelipatan Konstanta**
$$\text{Jika } f(x) = c \cdot u(x), \text{ maka } f'(x) = c \cdot u'(x)$$

Konstanta "di depan" tidak terkena proses diferensiasi — ia hanya perkalian skalar.

**4. Aturan Jumlah dan Selisih**
$$\text{Jika } f(x) = u(x) \pm v(x), \text{ maka } f'(x) = u'(x) \pm v'(x)$$

Ini berarti **turunan bisa didistribusikan ke setiap suku**. Sifat linear ini sangat powerful untuk polinomial!

### Mengapa Aturan Jumlah/Selisih Berlaku?

Bayangkan u(x) dan v(x) sebagai dua proses yang terjadi bersamaan. Laju perubahan total adalah jumlah laju masing-masing:

$$[u(x+h) + v(x+h)] - [u(x) + v(x)] = [u(x+h) - u(x)] + [v(x+h) - v(x)]$$

Bagi dengan h:
$$\frac{u(x+h) + v(x+h) - u(x) - v(x)}{h} = \frac{u(x+h) - u(x)}{h} + \frac{v(x+h) - v(x)}{h}$$

Ambil limit saat h → 0, keduanya menjadi u′(x) dan v′(x). Selesai!

## Contoh Bertingkat

### Contoh Mudah: Polinomial Sederhana

Tentukan turunan f(x) = 5x⁴ − 7.

*Pembahasan:*

Gunakan aturan jumlah/selisih terlebih dahulu, lalu aturan pangkat pada setiap suku:

- Turunan 5x⁴: gunakan aturan kelipatan dan pangkat → 5 · 4x³ = 20x³
- Turunan −7: konstanta → 0

Hasil: **f′(x) = 20x³**

### Contoh Menengah: Polinomial dengan Berbagai Pangkat

Tentukan turunan f(x) = 2x⁵ − 3x³ + 4x − 8 dan evaluasi di x = 1.

*Pembahasan:*

Turunkan suku per suku:

- Turunan 2x⁵ = 2 · 5x⁴ = 10x⁴
- Turunan −3x³ = −3 · 3x² = −9x²
- Turunan 4x = 4 · 1 = 4
- Turunan −8 = 0

Jadi: f′(x) = 10x⁴ − 9x² + 4

Di x = 1: f′(1) = 10(1)⁴ − 9(1)² + 4 = 10 − 9 + 4 = **5**

### Contoh Menantang (HOTS): Campuran Eksponen Negatif dan Pecahan

Tentukan turunan f(x) = 3x^(2/3) − 2x⁻¹ + 7√x dan sederhanakan.

*Pembahasan:*

Terlebih dahulu tuliskan semuanya dalam bentuk pangkat:
- 3x^(2/3) sudah bentuk pangkat ✓
- −2x⁻¹ sudah bentuk pangkat ✓
- 7√x = 7x^(1/2)

Turunkan suku per suku menggunakan aturan pangkat:

**Suku 1:** 
$$\frac{d}{dx}[3x^{2/3}] = 3 \cdot \frac{2}{3} x^{2/3-1} = 2x^{-1/3} = \frac{2}{x^{1/3}} = \frac{2}{\sqrt[3]{x}}$$

**Suku 2:** 
$$\frac{d}{dx}[-2x^{-1}] = -2 \cdot (-1) x^{-1-1} = 2x^{-2} = \frac{2}{x^2}$$

**Suku 3:** 
$$\frac{d}{dx}[7x^{1/2}] = 7 \cdot \frac{1}{2} x^{1/2-1} = \frac{7}{2} x^{-1/2} = \frac{7}{2\sqrt{x}}$$

**Hasil:**
$$f'(x) = \frac{2}{\sqrt[3]{x}} + \frac{2}{x^2} + \frac{7}{2\sqrt{x}}$$

Atau dalam bentuk pangkat:
$$f'(x) = 2x^{-1/3} + 2x^{-2} + \frac{7}{2}x^{-1/2}$$

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Aturan pangkat hanya berlaku untuk eksponen positif bilangan bulat."

✅ **Benar:** Aturan pangkat berlaku untuk **semua eksponen nyata** — positif, negatif, pecahan, desimal, irasional. Contoh: turunan x^π adalah πx^(π−1).

**❌ Miskonsepsi 2:** "Turunan x adalah nol karena pangkatnya satu dan 1 − 1 = 0."

✅ **Benar:** Turunan x adalah 1, bukan 0! Gunakan aturan pangkat: f(x) = x¹ → f′(x) = 1 · x^(1−1) = 1 · x⁰ = 1. Angka 0 di pangkat memberi x⁰ = 1, bukan hasil nol.

**❌ Miskonsepsi 3:** "Turunan −5x⁴ adalah −5 · 4x³ = −20x³, karena tanda minus di depan dihitung terakhir."

✅ **Benar:** Hasilnya benar, tapi alasannya: tanda minus adalah bagian dari koefisien. Konstanta (termasuk yang negatif) tidak berubah dalam diferensiasi — hanya pangkat yang berkurang satu. Jadi: −5x⁴ → (−5) · 4x³ = −20x³. ✓

**❌ Miskonsepsi 4:** "Aturan jumlah/selisih tidak berlaku kalau ada perkalian atau pembagian di dalamnya."

✅ **Benar:** Aturan jumlah/selisih hanya berlaku untuk **penjumlahan dan pengurangan tingkat utama**. Jika ada perkalian atau pembagian (seperti (x² + 1) · (3x)), gunakan aturan perkalian terpisah, bukan jumlah/selisih langsung.

## Koneksi & Aplikasi

- **Koneksi ke aturan lain:** Aturan pangkat adalah fondasi. Aturan perkalian, pembagian, dan rantai semuanya mengandalkan aturan pangkat saat akhirnya perlu dihitung.
- **Koneksi ke polinomial Taylor:** Ekspansi Taylor dari f(x) di sekitar x = a melibatkan turunan dan turunan tingkat lebih tinggi. Aturan pangkat memudahkan hitung turunan ke-n dari polinomial.
- **Aplikasi — Pertumbuhan Investasi:** Jika uang di rekening tabungan kamu adalah A(t) = 5000t² (rupiah, t tahun), maka laju pertumbuhan adalah A′(t) = 10000t. Di tahun ke-3, laju pertumbuhan adalah 30.000 rupiah per tahun — artinya semakin lama, semakin cepat uangmu tumbuh (karena bunga kumulatif).

## Latihan Mandiri

1. Tentukan f′(x) jika f(x) = 6x⁷ − 2x⁴ + x − 9.

2. Hitung turunan g(x) = 4x^(−2) + 3x^(1/2).

3. Diketahui h(x) = −8x⁵ + 12x³ − 2x. Tentukan h′(2).

4. Sederhanakan turunan dari f(x) = x^(3/4) − 5x^(−1/2) + 2, kemudian tuliskan dalam bentuk akar.

5. Jika posisi benda dinyatakan s(t) = 3t² + 2t (meter, t detik), berapa kecepatannya di t = 4 detik?

## Kunci Jawaban

1. f′(x) = 6·7x⁶ − 2·4x³ + 1 − 0 = 42x⁶ − 8x³ + 1

2. g′(x) = 4·(−2)x⁻³ + 3·(1/2)x⁻¹/² = −8x⁻³ + (3/2)x⁻¹/² = −8/x³ + 3/(2√x)

3. h′(x) = −8·5x⁴ + 12·3x² − 2 = −40x⁴ + 36x² − 2
   h′(2) = −40(16) + 36(4) − 2 = −640 + 144 − 2 = −498

4. f′(x) = (3/4)x^(−1/4) − 5·(−1/2)x^(−3/2) = (3/4)x^(−1/4) + (5/2)x^(−3/2)
   = 3/(4∜x) + 5/(2x√x)

5. s′(t) = 6t + 2; s′(4) = 6(4) + 2 = 26 m/s

## Rangkuman

- **Aturan Pangkat:** f(x) = xⁿ → f′(x) = nxⁿ⁻¹ berlaku untuk **semua eksponen nyata** (positif, negatif, pecahan).
- **Aturan Konstanta:** Fungsi konstan punya turunan nol.
- **Aturan Kelipatan:** Konstanta di depan fungsi tidak berubah saat diferensiasi — hanya kalikan saja.
- **Aturan Jumlah/Selisih:** Turunan bisa didistribusikan ke setiap suku — sifat linear yang sangat berguna.
- Dengan keempat aturan ini, **semua polinomial bisa diturunkan dengan cepat**, suku per suku.
- Ingat: x¹ → 1 (bukan 0), dan x⁻¹ = 1/x tetap berlaku aturan pangkat dengan hasil x⁻².
- Eksponen pecahan dan negatif diperlakukan **sama** — gunakan aturan pangkat, lalu sederhanakan hasil kalau perlu ke bentuk akar atau pecahan.
