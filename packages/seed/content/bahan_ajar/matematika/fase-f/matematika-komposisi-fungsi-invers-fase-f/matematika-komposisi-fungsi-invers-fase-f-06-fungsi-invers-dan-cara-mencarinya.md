---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 6
part_title: Fungsi Invers dan Cara Mencarinya
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 6: Fungsi Invers dan Cara Mencarinya"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Fungsi Invers dan Cara Mencarinya

## Tujuan Bagian

Bagian ini dirancang agar kamu:
- Memahami **apa itu invers fungsi** secara mendalam — bukan sekadar rumus, tapi konsep "membalik proses".
- Mengerti **syarat bijektif** dan mengapa hanya fungsi bijektif yang punya invers.
- Menguasai **tiga cara mencari invers:** aljabar langsung, grafik (refleksi garis y = x), dan verifikasi.
- Bisa menentukan **domain dan range fungsi invers** dengan tepat.
- Menyadari bahwa invers dari invers mengembalikan ke fungsi semula: (f⁻¹)⁻¹ = f.

## Konsep Mendalam: Membalik Proses, Bukan Hanya Rumus

Bayangkan kamu punya proses: "Dari bilangan x, kalikan dengan 2, tambah 1, hasilnya y." Ditulis f(x) = 2x + 1.

Sekarang kamu tanya: "Jika hasilnya y, bagaimana cara kembali ke bilangan awal x?" Inilah ide **invers**: membalik proses.

Proses balik: "Dari y, kurangi 1, bagi dengan 2, hasilnya x." Ini adalah invers f, ditulis f⁻¹(y) = (y − 1)/2 atau f⁻¹(x) = (x − 1)/2 (ganti variable y dengan x untuk konsistensi notasi).

**Definisi formal:**
```
f⁻¹ adalah fungsi yang memenuhi:
- f(f⁻¹(x)) = x untuk semua x di range f
- f⁻¹(f(x)) = x untuk semua x di domain f
```

Artinya: komposisi f dengan inversnya (dalam urutan apapun) memberikan identitas — mereka saling menghapus.

**Syarat keberadaan invers:** Fungsi f punya invers jika dan hanya jika **f bijektif** (injektif dan surjektif).

Kenapa? Jika f tidak injektif (ada dua input menghasilkan output sama), invers menjadi ambigu — kita tidak tahu pre-image mana yang benar. Jika f tidak surjektif (ada output tanpa pre-image), invers tidak terdefinisi di situ.

**Domain dan range invers:**
```
Domain f⁻¹ = Range f
Range f⁻¹ = Domain f
```

Mengapa? Karena invers "menukar" peran input dan output.

## Contoh Bertingkat

### Mudah: Fungsi Linear

**Soal:** Tentukan f⁻¹(x) dari f(x) = 3x − 5.

*Pembahasan:*

**Langkah 1:** Tulis y = 3x − 5.

**Langkah 2:** Selesaikan x dalam y.
```
y = 3x − 5
y + 5 = 3x
x = (y + 5)/3
```

**Langkah 3:** Ganti y dengan x.
```
f⁻¹(x) = (x + 5)/3
```

**Verifikasi:**
- f(f⁻¹(x)) = f((x + 5)/3) = 3((x + 5)/3) − 5 = (x + 5) − 5 = x ✅
- f⁻¹(f(x)) = f⁻¹(3x − 5) = ((3x − 5) + 5)/3 = 3x/3 = x ✅

**Domain f⁻¹ = range f = ℝ** (karena f linear bijektif pada ℝ).

### Menengah: Fungsi Rasional Linear

**Soal:** Tentukan f⁻¹(x) dari f(x) = (2x + 1)/(x − 3), dengan x ≠ 3. Verifikasi dan tentukan domain f⁻¹.

*Pembahasan:*

**Langkah 1:** Tulis y = (2x + 1)/(x − 3).

**Langkah 2:** Selesaikan x dalam y. Kalikan silang:
```
y(x − 3) = 2x + 1
yx − 3y = 2x + 1
yx − 2x = 3y + 1
x(y − 2) = 3y + 1
x = (3y + 1)/(y − 2)
```

**Langkah 3:** Ganti y dengan x.
```
f⁻¹(x) = (3x + 1)/(x − 2)
```

Perhatikan: form-nya sangat mirip dengan f asli! Ini adalah sifat khusus fungsi rasional linear jenis tertentu.

**Tentukan domain f⁻¹:**
- Range f adalah ℝ \ {2} (karena di mana f tidak bisa mencapai? Cari y yang tidak ada pre-image: y = 2 → 2(x − 3) = 2x + 1 → 2x − 6 = 2x + 1 → −6 = 1 kontradiksi, jadi y = 2 tidak tercapai).
- Domain f⁻¹ = Range f = **ℝ \ {2}**

**Verifikasi:**
- f(f⁻¹(x)) = f((3x + 1)/(x − 2)) = (2((3x + 1)/(x − 2)) + 1) / (((3x + 1)/(x − 2)) − 3)
  = ((6x + 2)/(x − 2) + 1) / (((3x + 1) − 3(x − 2))/(x − 2))
  = ((6x + 2 + x − 2)/(x − 2)) / (((3x + 1 − 3x + 6)/(x − 2)))
  = ((7x)/(x − 2)) / ((7)/(x − 2))
  = (7x) / 7 = x ✅

### Menantang (HOTS): Fungsi Kuadrat pada Domain Terbatas

**Soal:** Tentukan f⁻¹(x) dari f(x) = x² − 4x + 3 dengan domain [2, ∞). Grafik dan verifikasi.

*Pembahasan:*

**Tentukan apakah bijektif pada [2, ∞):**
- f(x) = (x − 2)² − 1 (vertex di (2, −1), terbuka ke atas)
- Domain [2, ∞) mencakup vertex, jadi nilai minimum = −1 di x = 2
- Saat x → ∞, f(x) → ∞
- Range f = [−1, ∞)
- Injektif? Ya (parabola terbuka ke atas, domain di kanan vertex)
- Surjektif ke [−1, ∞)? Ya
- Bijektif! ✅

**Tentukan inversnya:**
```
y = x² − 4x + 3
y = (x − 2)² − 1
y + 1 = (x − 2)²
√(y + 1) = |x − 2| = x − 2    (karena x ≥ 2, jadi x − 2 ≥ 0)
x = √(y + 1) + 2
```

**f⁻¹(x) = √(x + 1) + 2**, dengan domain [−1, ∞).

**Verifikasi:**
- f⁻¹(f(x)) = f⁻¹(x² − 4x + 3) = √((x² − 4x + 3) + 1) + 2 = √(x² − 4x + 4) + 2 = √((x − 2)²) + 2 = |x − 2| + 2 = (x − 2) + 2 = x ✅ (karena x ≥ 2)

**Grafik:** grafik f⁻¹ adalah refleksi grafik f terhadap garis y = x. Di garis tersebut, (a, b) → (b, a).

## Miskonsepsi Umum

- ❌ "Invers dari f(x) adalah 1/f(x)." → ✅ Sangat salah! 1/f(x) adalah **resiprocal** (kebalikan), bukan invers. f⁻¹ berarti "invers fungsi" (pembalik proses), bukan "1 per f".

- ❌ "Semua fungsi punya invers." → ✅ Tidak. Hanya fungsi bijektif yang punya invers. Fungsi f(x) = x² (pada ℝ → ℝ) tidak bijektif, jadi tidak punya invers (kecuali domain dibatasi).

- ❌ "Cara mencari invers adalah dengan mengganti f(x) menjadi f⁻¹(x) di persamaan." → ✅ Bukan. Langkahnya: tulis y = f(x), selesaikan x dalam y, ganti y dengan x — bukan sekadar substitusi simbol.

- ❌ "Domain f⁻¹ sama dengan domain f." → ✅ Tidak! Domain f⁻¹ = Range f. Keduanya bisa sangat berbeda. Contoh: f(x) = x² (domain ℝ, range [0, ∞)), inversnya (pada domain terbatas) punya domain [0, ∞).

- ❌ "(f⁻¹)⁻¹ adalah fungsi baru yang berbeda dari f." → ✅ Salah. (f⁻¹)⁻¹ = f. Invers dari invers mengembalikan ke fungsi asli.

## Koneksi & Aplikasi

- **Ke invers komposisi (bagian 7):** rumus (f∘g)⁻¹ = g⁻¹∘f⁻¹ bergantung pada kemampuan mencari invers masing-masing f dan g.
- **Ke bijektivitas:** bagian 2 tentang injektif-surjektif menjadi fondasi untuk memahami kenapa invers butuh bijektif.
- **Aplikasi dunia nyata:**
  - Dekripsi: enkripsi adalah fungsi f yang mengubah pesan menjadi kode. Dekripsi adalah f⁻¹ yang mengembalikan kode menjadi pesan.
  - Konversi satuan: jika f mengubah Celsius ke Fahrenheit, f⁻¹ mengubah Fahrenheit kembali ke Celsius.
  - Database query: jika f adalah "cari nama berdasarkan ID", f⁻¹ adalah "cari ID berdasarkan nama" (asalkan kedua-duanya bijektif).

## Latihan Mandiri

1. Tentukan f⁻¹(x) dari f(x) = (x + 4)/2 dan verifikasi dengan f(f⁻¹(x)) = x.

2. Apakah f(x) = x² − 2x dengan domain ℝ memiliki invers? Jelaskan. Jika tidak, dapatkah domain dibatasi sehingga f memiliki invers?

3. Tentukan f⁻¹(x) dari f(x) = (3x − 1)/(x + 2) dan tentukan domainnya.

4. Diketahui f(x) = √(x − 1) dengan domain [1, ∞). Tentukan f⁻¹(x), domainnya, dan hitung f⁻¹(3).

## Kunci Jawaban

1. **f(x) = (x + 4)/2**
   - y = (x + 4)/2 → 2y = x + 4 → x = 2y − 4
   - **f⁻¹(x) = 2x − 4**
   - Verifikasi: f(f⁻¹(x)) = f(2x − 4) = ((2x − 4) + 4)/2 = 2x/2 = x ✅

2. **f(x) = x² − 2x dengan domain ℝ**
   - f(x) = (x − 1)² − 1 (vertex (1, −1), terbuka ke atas)
   - Tidak bijektif pada ℝ: f(0) = 0 dan f(2) = 4 − 4 = 0 (tidak injektif). Range = [−1, ∞) ≠ ℝ (tidak surjektif).
   - **Tidak punya invers pada domain ℝ.**
   - Tapi jika domain dibatasi menjadi **[1, ∞)** (di kanan vertex), maka injektif dan surjektif ke [−1, ∞), jadi bijektif dan punya invers: **f⁻¹(x) = √(x + 1) + 1**

3. **f(x) = (3x − 1)/(x + 2)**
   - y = (3x − 1)/(x + 2) → y(x + 2) = 3x − 1 → yx + 2y = 3x − 1 → yx − 3x = −1 − 2y → x(y − 3) = −1 − 2y → x = (−1 − 2y)/(y − 3) = (−(1 + 2y))/(y − 3) = (1 + 2y)/(3 − y)
   - **f⁻¹(x) = (1 + 2x)/(3 − x) = (2x + 1)/(3 − x)** dengan domain **ℝ \ {3}** (karena range f = ℝ \ {3})

4. **f(x) = √(x − 1), domain [1, ∞)**
   - y = √(x − 1) → y² = x − 1 → x = y² + 1
   - **f⁻¹(x) = x² + 1**
   - Domain f⁻¹ = range f = [0, ∞)
   - f⁻¹(3) = 3² + 1 = 9 + 1 = **10**

## Rangkuman

- **Fungsi invers f⁻¹** membalik proses f: jika f(a) = b, maka f⁻¹(b) = a. Berlaku f(f⁻¹(x)) = x dan f⁻¹(f(x)) = x.
- **Syarat keberadaan invers:** f harus bijektif. Jika tidak bijektif pada domain/kodomain yang diberikan, invers tidak ada (atau perlu batasi domain lebih dulu).
- **Tiga cara mencari invers:** (1) Aljabar langsung: tulis y = f(x), selesaikan x, ganti y dengan x. (2) Grafik: refleksi terhadap y = x. (3) Verifikasi: hitung f∘f⁻¹ dan f⁻¹∘f, keduanya harus memberikan identitas.
- **Domain f⁻¹ = range f, range f⁻¹ = domain f.** Keduanya tertukar.
- **(f⁻¹)⁻¹ = f.** Invers dari invers mengembalikan ke fungsi asli.
- Invers sangat penting dalam aplikasi dunia nyata seperti dekripsi, konversi satuan, dan query database.
