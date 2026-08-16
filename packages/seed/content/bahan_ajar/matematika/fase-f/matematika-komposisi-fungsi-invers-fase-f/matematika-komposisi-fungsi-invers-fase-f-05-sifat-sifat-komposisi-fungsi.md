---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 5
part_title: Sifat-Sifat Komposisi Fungsi
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 5: Sifat-Sifat Komposisi Fungsi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Sifat-Sifat Komposisi Fungsi

## Tujuan Bagian

Setelah bagian ini, kamu akan:
- Memahami **sifat-sifat komposisi** yang membedakan komposisi dari operasi aljabar biasa (non-komutatif vs komutatif).
- Mengerti bahwa **komposisi asosiatif** — ini memungkinkan kita bekerja dengan tiga atau lebih fungsi tanpa ambiguitas.
- Mengenal **fungsi identitas** dan perannya sebagai "elemen netral" dalam komposisi.
- Mengaplikasikan sifat-sifat ini untuk menyederhanakan masalah yang kompleks.

## Konsep Mendalam: Komposisi Sebagai Operasi Aljabar yang Unik

Dalam aritmetika, kamu tahu bahwa perkalian komutatif: a × b = b × a. Tapi komposisi fungsi tidak komutatif. Kenapa? Karena komposisi adalah **proses**, bukan operasi simetris. Ketika kamu masukkan x ke g lalu f, hasilnya beda dari memasukkan x ke f lalu g — karena g dan f punya "ekspektasi input" yang berbeda.

Namun, komposisi **tetap asosiatif** — ini adalah sifat penting untuk bekerja dengan banyak fungsi.

Mari kita pedalami empat sifat utama komposisi:

### 1. **Tidak Komutatif (f∘g ≠ g∘f)**

Secara umum, (f∘g)(x) ≠ (g∘f)(x). Ini karena urutan pengerjaan berbeda dan output suatu fungsi mungkin bukan tipe input yang diharapkan oleh fungsi lain.

**Kapan bisa terjadi f∘g = g∘f?** Hanya dalam kasus-kasus spesial. Contoh: f(x) = 2x dan g(x) = 3x.
- (f∘g)(x) = f(3x) = 2(3x) = 6x
- (g∘f)(x) = g(2x) = 3(2x) = 6x
- Kebetulan sama! Tapi ini sangat jarang terjadi.

Umumnya, **jangan pernah asumsikan f∘g = g∘f** — selalu verifikasi.

### 2. **Asosiatif: (f∘g)∘h = f∘(g∘h)**

Ketika ada tiga fungsi yang dikomposisikan, boleh dikelompokkan dari kiri atau kanan — hasilnya tetap sama.

**Bukti intuitif:**
```
Kiri:  [(f∘g)∘h](x) = (f∘g)(h(x)) = f(g(h(x)))
Kanan: [f∘(g∘h)](x) = f((g∘h)(x)) = f(g(h(x)))
```
Keduanya sama! Jadi kita bisa menulis **f∘g∘h tanpa ambiguitas** — selalu artinya f(g(h(x))).

Manfaatnya: saat kita punya tiga fungsi, kita bisa pilih urutan pengerjaan yang paling nyaman tanpa khawatir hasil berubah.

### 3. **Fungsi Identitas: f∘I = I∘f = f**

Ada fungsi khusus bernama **identitas**, ditulis I(x) = x. Fungsi ini adalah "elemen netral" komposisi.

```
(f∘I)(x) = f(I(x)) = f(x) = f
(I∘f)(x) = I(f(x)) = f(x) = f
```

Jadi, komposisi fungsi apapun dengan identitas, hasilnya adalah fungsi itu sendiri — tidak berubah. Persis seperti perkalian bilangan dengan 1: a × 1 = 1 × a = a.

Ini berguna saat bekerja dengan rantai fungsi panjang. Jika di tengah rantai ada identitas, kita bisa skip — tidak mengubah hasil akhir.

### 4. **Domain Komposisi: Dua Syarat Sekaligus**

Domain (f∘g) adalah:
```
{x | x ∈ domain g   DAN   g(x) ∈ domain f}
```

Ini bukan hanya irisan domain f dan g. Ada nuansa: kita tidak cek "apakah x ada di domain f", tapi "apakah output g(x) ada di domain f".

Contoh: f(x) = √x (domain [0, ∞)), g(x) = x − 2 (domain ℝ).
- Domain (f∘g): butuh g(x) ≥ 0 (agar masuk domain f), jadi x − 2 ≥ 0 → x ≥ 2.
- Domain (f∘g) = [2, ∞), bukan [0, ∞) ∩ ℝ.

## Contoh Bertingkat

### Mudah: Asosiatif dan Identitas

**Soal:** Diketahui f(x) = 2x, g(x) = x + 1, h(x) = x². Tunjukkan bahwa (f∘g)∘h = f∘(g∘h), dan tunjukkan bahwa f∘I = f dengan I(x) = x.

*Pembahasan:*

**Kiri: (f∘g)∘h**
- (f∘g)(x) = f(g(x)) = f(x + 1) = 2(x + 1) = 2x + 2
- [(f∘g)∘h](x) = (f∘g)(h(x)) = (f∘g)(x²) = 2(x²) + 2 = **2x² + 2**

**Kanan: f∘(g∘h)**
- (g∘h)(x) = g(h(x)) = g(x²) = x² + 1
- [f∘(g∘h)](x) = f((g∘h)(x)) = f(x² + 1) = 2(x² + 1) = **2x² + 2**

Keduanya sama! ✅ Asosiatif terbukti.

**Identitas:**
- (f∘I)(x) = f(I(x)) = f(x) = 2x = **f(x)**
- (I∘f)(x) = I(f(x)) = f(x) = 2x = **f(x)**

Kedua arah memberikan f. ✅

### Menengah: Non-Komutatif dan Domain

**Soal:** Tunjukkan bahwa f(x) = √x dan g(x) = x − 3 menghasilkan f∘g ≠ g∘f, dan tentukan domain masing-masing.

*Pembahasan:*

**(f∘g)(x):**
- (f∘g)(x) = f(g(x)) = f(x − 3) = √(x − 3)
- Domain (f∘g): butuh x − 3 ≥ 0 → **x ≥ 3**, jadi domain = [3, ∞)

**(g∘f)(x):**
- (g∘f)(x) = g(f(x)) = g(√x) = √x − 3
- Domain (g∘f): butuh x ≥ 0 (dari f), domain g = ℝ. Jadi domain = **[0, ∞)**

Perhatikan: (f∘g)(x) = √(x − 3) ≠ √x − 3 = (g∘f)(x). Juga domainnya berbeda!

Contoh nilai:
- (f∘g)(4) = √(4 − 3) = √1 = 1
- (g∘f)(4) = √4 − 3 = 2 − 3 = −1

Sama sekali berbeda! ✅ Non-komutatif terbukti.

### Menantang (HOTS): Domain Komposisi Multi-Tahap

**Soal:** Diketahui f(x) = 1/x, g(x) = x − 2, h(x) = √x. Tentukan domain f∘g∘h dan hitung (f∘g∘h)(9).

*Pembahasan:*

**Hitung (f∘g∘h)(x):**

(f∘g∘h)(x) = f(g(h(x))) — kerjakan dari dalam ke luar (h, lalu g, lalu f).

- h(x) = √x
- g(h(x)) = g(√x) = √x − 2
- f(g(h(x))) = f(√x − 2) = 1/(√x − 2)

**(f∘g∘h)(x) = 1/(√x − 2)**

**Domain:**

Kita butuh tiga syarat:
1. h terdefinisi: x ≥ 0 (dari √x)
2. g terdefinisi: g bisa terima output h tanpa batasan — ✓
3. f terdefinisi: penyebut tidak nol, jadi √x − 2 ≠ 0 → √x ≠ 2 → x ≠ 4

Gabungkan: **x ≥ 0 dan x ≠ 4**, jadi domain = **[0, 4) ∪ (4, ∞)**

**(f∘g∘h)(9)** = 1/(√9 − 2) = 1/(3 − 2) = 1/1 = **1**

## Miskonsepsi Umum

- ❌ "Komposisi asosiatif berarti komposisi juga komutatif." → ✅ Tidak! Asosiatif dan komutatif adalah sifat berbeda. Asosiatif: (a∘b)∘c = a∘(b∘c). Komutatif: a∘b = b∘a. Komposisi asosiatif tapi tidak komutatif.

- ❌ "Fungsi identitas adalah f(x) = 0." → ✅ Salah. Identitas adalah f(x) = x (bukan nol, bukan konstanta apapun). f(x) = 0 disebut fungsi nol atau fungsi konstan.

- ❌ "Domain (f∘g) adalah irisan domain f dan domain g." → ✅ Tidak tepat. Domain (f∘g) adalah irisan dari {x | x ∈ domain g} dan {x | g(x) ∈ domain f}. Yang kedua lebih kompleks karena bergantung pada range g.

- ❌ "(f∘g∘h)(x) bisa ditulis tanpa tanda kurung hanya kalau kita tahu urutan yang tepat." → ✅ Salah. Berkat sifat asosiatif, f∘g∘h selalu berarti f(g(h(x))) tanpa ambiguitas. Tidak perlu tanda kurung.

## Koneksi & Aplikasi

- **Ke invers komposisi (bagian 7):** rumus (f∘g)⁻¹ = g⁻¹∘f⁻¹ adalah konsekuensi dari sifat komposisi. Urutan dibalik karena komposisi tidak komutatif.
- **Ke aljabar abstrak:** sifat-sifat komposisi (asosiatif, identitas, invers) membuat fungsi menjadi struktur aljabar yang disebut **grup**. Ini adalah konsep mendalam di matematika tingkat lanjut.
- **Aplikasi dunia nyata:**
  - Proses produksi: jika kita punya 3 mesin berantai, urutan mesin tidak bisa diubah sembarangan (tidak komutatif), tapi kita bisa pilih mana yang dijalankan lebih dulu asalkan hasil akhirnya sama (asosiatif).
  - Transformasi geometri: rotasi, refleksi, penskalaan adalah fungsi. Ketika dikombinasikan, asosiatif memudahkan komputasi, tapi urutan penting (non-komutatif).

## Latihan Mandiri

1. Buktikan bahwa (f∘g)∘h = f∘(g∘h) dengan f(x) = 3x, g(x) = x − 1, h(x) = 2x.

2. Tentukan apakah f(x) = x + 2 dan g(x) = 2x memenuhi f∘g = g∘f. Jelaskan.

3. Diketahui f(x) = 1/(x − 1), g(x) = √x. Tentukan domain (f∘g) dan (g∘f).

4. Diketahui h(x) = √(x − 1), g(x) = x + 1, f(x) = 1/x. Tentukan (f∘g∘h)(x) dan domainnya.

## Kunci Jawaban

1. **Buktikan asosiatif dengan f(x) = 3x, g(x) = x − 1, h(x) = 2x**
   - Kiri: (f∘g)(x) = f(x − 1) = 3(x − 1) = 3x − 3 → [(f∘g)∘h](x) = (f∘g)(2x) = 3(2x) − 3 = **6x − 3**
   - Kanan: (g∘h)(x) = g(2x) = 2x − 1 → [f∘(g∘h)](x) = f(2x − 1) = 3(2x − 1) = **6x − 3**
   - Sama! ✅

2. **f(x) = x + 2, g(x) = 2x. Apakah f∘g = g∘f?**
   - (f∘g)(x) = f(2x) = 2x + 2
   - (g∘f)(x) = g(x + 2) = 2(x + 2) = 2x + 4
   - 2x + 2 ≠ 2x + 4 → **tidak sama, f∘g ≠ g∘f.**

3. **f(x) = 1/(x − 1), g(x) = √x**
   - **(f∘g):** domain g = [0, ∞), g(x) ∈ domain f → √x ≠ 1 → x ≠ 1. Domain = **[0, 1) ∪ (1, ∞)**
   - **(g∘f):** domain f = ℝ \ {1}, f(x) ∈ domain g → 1/(x − 1) ≥ 0. Ini terjadi saat x > 1 (positif) atau x < 1 (tak terdefinisi di 1). Jadi **x > 1 atau x < 1, tapi x ≠ 1**, domain = **ℝ \ {1}**. Tapi tunggu, kita harus lebih hati-hati: 1/(x − 1) ≥ 0 saat x − 1 > 0 → x > 1. Domain = **(1, ∞)**

4. **h(x) = √(x − 1), g(x) = x + 1, f(x) = 1/x**
   - (f∘g∘h)(x) = f(g(h(x))) = f(√(x − 1) + 1) = 1/(√(x − 1) + 1)
   - Domain: h terdefinisi saat x ≥ 1. g terdefinisi untuk semua output h. f terdefinisi saat penyebut tidak nol: √(x − 1) + 1 ≠ 0. Karena √(x − 1) ≥ 0, maka √(x − 1) + 1 ≥ 1 > 0 selalu. Jadi penyebut tidak pernah nol.
   - **Domain (f∘g∘h) = [1, ∞)**

## Rangkuman

- **Komposisi tidak komutatif:** (f∘g) ≠ (g∘f) pada umumnya. Urutan sangat penting.
- **Komposisi asosiatif:** (f∘g)∘h = f∘(g∘h). Ini memungkinkan rantai fungsi panjang tanpa ambiguitas.
- **Fungsi identitas:** I(x) = x adalah elemen netral. f∘I = I∘f = f.
- **Domain komposisi:** butuh x ∈ domain g DAN g(x) ∈ domain f. Perhatikan syarat pada range output g, bukan sekadar domain g.
- **Sifat-sifat ini penting untuk memahami invers komposisi, yang akan datang di bagian berikutnya.**
