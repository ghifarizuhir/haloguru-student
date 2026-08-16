---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 7
part_title: Invers Fungsi Komposisi
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 7: Invers Fungsi Komposisi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Invers Fungsi Komposisi

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan:
- Memahami **rumus invers komposisi** (f∘g)⁻¹ = g⁻¹∘f⁻¹ — kenapa urutan **dibalik** dan konsekuensinya.
- Menguasai intuisi "kaus kaki dan sepatu": untuk membatalkan serangkaian proses, kita batalkan dari belakang.
- Bisa menghitung invers komposisi dengan **dua cara**: langsung dan melalui rumus g⁻¹∘f⁻¹.
- Menerapkan rumus untuk tiga atau lebih fungsi: (f∘g∘h)⁻¹ = h⁻¹∘g⁻¹∘f⁻¹.
- Menyadari hubungan mendalam antara komposisi (yang tidak komutatif) dan inversnya.

## Konsep Mendalam: Mengapa Urutan Dibalik?

Bayangkan prosedur mendapatkan paspor:
1. **Langkah 1 (fungsi g):** Submit dokumen awal, dapat dokumen verifikasi.
2. **Langkah 2 (fungsi f):** Bawa dokumen verifikasi, dapat paspor jadi.

Proses lengkap: dokumen awal → (g) → dokumen verifikasi → (f) → paspor. Ini adalah (f∘g).

Sekarang, untuk **membatalkan** dan kembali ke dokumen awal:
1. Kamu punya paspor, minta balikan dokumen verifikasi (gunakan f⁻¹).
2. Kamu punya dokumen verifikasi, minta balikan dokumen awal (gunakan g⁻¹).

**Urutan pembalikan adalah kebalikan dari urutan awal:** g⁻¹ dulu (membatalkan g), lalu f⁻¹ (membatalkan f). Inilah sebabnya (f∘g)⁻¹ = g⁻¹∘f⁻¹.

**Formal:** Jika (f∘g)(x) = f(g(x)), maka untuk membalik:
```
(f∘g)⁻¹(y) = x
y = f(g(x))
f⁻¹(y) = g(x)
g⁻¹(f⁻¹(y)) = x
```

Jadi, **(f∘g)⁻¹(y) = g⁻¹(f⁻¹(y)) = (g⁻¹∘f⁻¹)(y).**

Perhatikan: **urutan f dan g di sebelah kanan terbalik** — dari (f∘g) menjadi (g⁻¹∘f⁻¹).

Analogi lain: buka tiga amplop bersusun (paling dalam ⟵ tengah ⟵ paling luar). Untuk menutupnya kembali, tutup dari paling luar dahulu, baru tengah, baru paling dalam. Urutan tetap terbalik!

## Contoh Bertingkat

### Mudah: Dua Fungsi Linear

**Soal:** Diketahui f(x) = 2x + 1 dan g(x) = x − 3. Tentukan (f∘g)⁻¹(x) dengan dua cara: (1) balik langsung, (2) gunakan rumus g⁻¹∘f⁻¹.

*Pembahasan:*

**Cara 1 — Balik (f∘g)(x) langsung:**
- (f∘g)(x) = f(g(x)) = f(x − 3) = 2(x − 3) + 1 = 2x − 5
- y = 2x − 5 → 2x = y + 5 → x = (y + 5)/2
- **(f∘g)⁻¹(x) = (x + 5)/2**

**Cara 2 — Gunakan rumus g⁻¹∘f⁻¹:**
- Cari f⁻¹: y = 2x + 1 → x = (y − 1)/2 → **f⁻¹(x) = (x − 1)/2**
- Cari g⁻¹: y = x − 3 → x = y + 3 → **g⁻¹(x) = x + 3**
- Komposisi: (g⁻¹∘f⁻¹)(x) = g⁻¹(f⁻¹(x)) = g⁻¹((x − 1)/2) = (x − 1)/2 + 3 = (x − 1 + 6)/2 = **(x + 5)/2** ✅

**Kedua cara memberikan hasil yang sama!** Ini verifikasi solid dari rumus (f∘g)⁻¹ = g⁻¹∘f⁻¹.

### Menengah: Fungsi Linear dan Rasional

**Soal:** Diketahui f(x) = 1/(x − 1) dan g(x) = 2x. Tentukan (f∘g)⁻¹(x) dan domainnya.

*Pembahasan:*

**Hitung (f∘g)(x):**
- (f∘g)(x) = f(g(x)) = f(2x) = 1/(2x − 1)

**Metode 1 — Balik langsung:**
- y = 1/(2x − 1) → y(2x − 1) = 1 → 2xy − y = 1 → 2xy = 1 + y → x = (1 + y)/(2y)
- **(f∘g)⁻¹(x) = (1 + x)/(2x)** atau **(x + 1)/(2x)**
- Domain: range (f∘g). Hitung range f∘g: y = 1/(2x − 1) dapat y apa saja kecuali... ketika 2x − 1 = 0 (x = 1/2), jadi range adalah ℝ \ {0}.
- **Domain (f∘g)⁻¹ = ℝ \ {0}**

**Metode 2 — Gunakan g⁻¹∘f⁻¹:**
- f⁻¹: y = 1/(x − 1) → y(x − 1) = 1 → x = 1/y + 1 = (1 + y)/y, jadi **f⁻¹(x) = (1 + x)/x = 1/x + 1**
- g⁻¹: y = 2x → **g⁻¹(x) = x/2**
- Komposisi: (g⁻¹∘f⁻¹)(x) = g⁻¹(f⁻¹(x)) = g⁻¹((1 + x)/x) = ((1 + x)/x) / 2 = **(1 + x)/(2x)** ✅

Sama! ✅

### Menantang (HOTS): Tiga Fungsi dan Verifikasi Lengkap

**Soal:** Diketahui f(x) = x + 2, g(x) = 3x, h(x) = x − 1. Tentukan (f∘g∘h)⁻¹(x) dan verifikasi bahwa (f∘g∘h)∘(f∘g∘h)⁻¹ = I.

*Pembahasan:*

**Hitung (f∘g∘h)(x):**
- (f∘g∘h)(x) = f(g(h(x))) = f(g(x − 1)) = f(3(x − 1)) = f(3x − 3) = (3x − 3) + 2 = 3x − 1

**Metode 1 — Balik langsung:**
- y = 3x − 1 → 3x = y + 1 → x = (y + 1)/3
- **(f∘g∘h)⁻¹(x) = (x + 1)/3**

**Metode 2 — Gunakan rumus h⁻¹∘g⁻¹∘f⁻¹ (urutan terbalik!):**
- f⁻¹: y = x + 2 → x = y − 2 → **f⁻¹(x) = x − 2**
- g⁻¹: y = 3x → x = y/3 → **g⁻¹(x) = x/3**
- h⁻¹: y = x − 1 → x = y + 1 → **h⁻¹(x) = x + 1**
- Komposisi (urutan terbalik): (h⁻¹∘g⁻¹∘f⁻¹)(x) = h⁻¹(g⁻¹(f⁻¹(x))) = h⁻¹(g⁻¹(x − 2)) = h⁻¹((x − 2)/3) = ((x − 2)/3) + 1 = (x − 2 + 3)/3 = **(x + 1)/3** ✅

Sama!

**Verifikasi:** [(f∘g∘h)∘(f∘g∘h)⁻¹](x) = (f∘g∘h)((x + 1)/3) = 3((x + 1)/3) − 1 = (x + 1) − 1 = **x** ✅

Identitas terbukti!

## Miskonsepsi Umum

- ❌ "(f∘g)⁻¹ = f⁻¹∘g⁻¹ (urutan tidak berubah)." → ✅ Salah! Urutan harus dibalik: (f∘g)⁻¹ = g⁻¹∘f⁻¹. Ini adalah kesalahan fatal yang sering terjadi.

- ❌ "(f∘g)⁻¹ = f⁻¹ · g⁻¹ (dengan perkalian fungsi)." → ✅ Tidak. Perkalian dan komposisi adalah dua operasi berbeda. Untuk komposisi, rumusnya adalah komposisi invers (dengan urutan terbalik), bukan perkalian.

- ❌ "Untuk tiga fungsi, (f∘g∘h)⁻¹ harus dihitung bertahap, tidak bisa langsung." → ✅ Salah. Berkat sifat asosiatif komposisi, kita bisa langsung: (f∘g∘h)⁻¹ = h⁻¹∘g⁻¹∘f⁻¹. Atau hitung (f∘g) dulu, lalu invers komposisi dua fungsi.

- ❌ "Domain (f∘g)⁻¹ sama dengan domain (f∘g)." → ✅ Tidak! Domain (f∘g)⁻¹ = range (f∘g). Keduanya biasanya berbeda.

- ❌ "Jika f dan g keduanya punya invers, maka (f∘g) pasti punya invers." → ✅ Benar secara teknis (karena komposisi dua bijektif adalah bijektif), tapi domain harus compatible: range g harus subset dari domain f. Perhatikan persyaratan domain saat menghitung invers komposisi.

## Koneksi & Aplikasi

- **Ke seluruh bab:** invers komposisi menggabungkan semua konsep sebelumnya: bijektivitas (agar invers ada), komposisi (cara menggabung), dan invers (membalik proses). Ini adalah puncak dari seluruh bab.
- **Ke aplikasi kriptografi:** enkripsi berlapis f∘g∘h... harus bisa dibalik menjadi h⁻¹∘g⁻¹∘f⁻¹ untuk dekripsi. Urutan pembalikan sangat penting untuk keamanan sistem.
- **Aplikasi dunia nyata:**
  - Rantai produksi berlapis: mesin A → mesin B → mesin C menghasilkan produk. Untuk kembali ke bahan baku, gunakan mesin C⁻¹ → mesin B⁻¹ → mesin A⁻¹.
  - Perjalanan multi-tahap: naik pesawat ke kota A, lalu ke kota B, lalu ke kota C. Untuk pulang, dari C kembali ke B, dari B kembali ke A, dari A kembali ke asal — urutan terbalik.

## Latihan Mandiri

1. Diketahui f(x) = x + 3 dan g(x) = 2x. Tentukan (f∘g)⁻¹(x) dengan dua cara dan verifikasi.

2. Diketahui f(x) = 1/x dan g(x) = x − 2. Tentukan (f∘g)⁻¹(x) dan domainnya.

3. Diketahui f(x) = 2x + 1, g(x) = x − 1, h(x) = 3x. Tentukan (f∘g∘h)⁻¹(x).

4. Buktikan bahwa [(f∘g)⁻¹∘(f∘g)](x) = x (identitas).

## Kunci Jawaban

1. **f(x) = x + 3, g(x) = 2x**
   - (f∘g)(x) = f(2x) = 2x + 3
   - Cara 1 — Balik langsung: y = 2x + 3 → 2x = y − 3 → x = (y − 3)/2 → **(f∘g)⁻¹(x) = (x − 3)/2**
   - Cara 2 — g⁻¹∘f⁻¹: f⁻¹(x) = x − 3, g⁻¹(x) = x/2 → (g⁻¹∘f⁻¹)(x) = g⁻¹(x − 3) = (x − 3)/2 ✅
   - Verifikasi: (f∘g)((x − 3)/2) = 2((x − 3)/2) + 3 = (x − 3) + 3 = x ✅

2. **f(x) = 1/x, g(x) = x − 2**
   - (f∘g)(x) = f(x − 2) = 1/(x − 2)
   - Balik: y = 1/(x − 2) → y(x − 2) = 1 → x = 1/y + 2 → **(f∘g)⁻¹(x) = 1/x + 2 = (1 + 2x)/x**
   - Domain (f∘g)⁻¹ = range (f∘g). Untuk y = 1/(x − 2), y bisa semua nilai real kecuali 0 (karena pembilang = 1 ≠ 0 selalu).
   - **Domain (f∘g)⁻¹ = ℝ \ {0}**

3. **f(x) = 2x + 1, g(x) = x − 1, h(x) = 3x**
   - (f∘g∘h)(x) = f(g(h(x))) = f(g(3x)) = f(3x − 1) = 2(3x − 1) + 1 = 6x − 2 + 1 = 6x − 1
   - Balik: y = 6x − 1 → 6x = y + 1 → x = (y + 1)/6 → **(f∘g∘h)⁻¹(x) = (x + 1)/6**
   - Verifikasi dengan h⁻¹∘g⁻¹∘f⁻¹: h⁻¹(x) = x/3, g⁻¹(x) = x + 1, f⁻¹(x) = (x − 1)/2
     → (h⁻¹∘g⁻¹∘f⁻¹)(x) = h⁻¹(g⁻¹(f⁻¹(x))) = h⁻¹(g⁻¹((x − 1)/2)) = h⁻¹(((x − 1)/2) + 1) = h⁻¹((x + 1)/2) = (x + 1)/(2 · 3) = **(x + 1)/6** ✅

4. **Buktikan [(f∘g)⁻¹∘(f∘g)](x) = x**
   ```
   [(f∘g)⁻¹∘(f∘g)](x) = (f∘g)⁻¹((f∘g)(x))
                        = x    (definisi invers: h⁻¹(h(x)) = x)
   ```
   Terbukti. ✅ Ini adalah konsekuensi langsung dari definisi invers.

## Rangkuman

- **(f∘g)⁻¹ = g⁻¹∘f⁻¹** — urutan fungsi di sebelah kanan **terbalik** dari urutan asli.
- Intuisi: untuk membatalkan rantai proses (f setelah g), kita batalkan **dari belakang**: batalkan f dulu, lalu g. Analogi "kaus kaki dan sepatu" sangat membantu.
- **Untuk tiga atau lebih:** (f∘g∘h)⁻¹ = h⁻¹∘g⁻¹∘f⁻¹, dan seterusnya. Urutan tetap terbalik sepenuhnya.
- **Domain (f∘g)⁻¹ = range (f∘g).** Perhatikan persyaratan domain saat menghitung.
- **Verifikasi:** selalu cek bahwa (f∘g)⁻¹∘(f∘g) = I dan (f∘g)∘(f∘g)⁻¹ = I — ini menjamin invers benar.
- Konsep ini fundamental dalam kriptografi, rantai produksi berlapis, dan sistem multi-tahap di dunia nyata.
