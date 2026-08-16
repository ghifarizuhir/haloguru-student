---
source_slug: matematika-integral-fase-f
part: 5
part_title: Luas Daerah di Bawah Kurva
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 5: Luas Daerah di Bawah Kurva"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Luas Daerah di Bawah Kurva

## Tujuan Bagian

Menghitung luas daerah di bawah kurva atau di antara dua kurva adalah salah satu aplikasi paling langsung dan visual dari integral tentu. Setelah bagian ini, kamu bisa:
- Mengidentifikasi mana kurva yang "atas" dan mana yang "bawah" dalam suatu daerah.
- Menemukan titik potong dua kurva dengan menyelesaikan persamaan f(x) = g(x).
- Menghitung luas daerah dengan integral tentu — dari satu kurva hingga dua kurva.
- Menangani kasus di mana kurva berpotongan berkali-kali atau memiliki bagian di bawah sumbu-x.
- Memahami perbedaan antara "luas" (selalu positif) dan "integral signed" (bisa negatif).

## Konsep Mendalam: Dari Integral Signed ke Luas Geometris

Ingat dari bagian sebelumnya: **integral tentu adalah luas signed**. Artinya:
- Daerah **di atas sumbu-x** berkontribusi **positif** ke integral.
- Daerah **di bawah sumbu-x** berkontribusi **negatif** ke integral.

Contoh: ∫(−1..1) (x) dx. Fungsi f(x) = x adalah garis yang melewati origin, negatif di sisi kiri (x < 0), positif di sisi kanan (x > 0).

∫(−1..1) x dx = [x²/2] dari −1 sampai 1 = (1/2) − (1/2) = 0

Hasil nol bukan karena tidak ada luas — justru karena luas di sebelah kiri (bawah sumbu-x) dan kanan (di atas sumbu-x) **sama besar tapi berlawanan tanda**, sehingga saling batal!

**Sekarang, jika kita ingin luas geometris sebenarnya (selalu positif), apa yang harus dilakukan?**

Jawabannya: **Hitung luas untuk tiap bagian di mana fungsi tidak berubah tanda, kemudian jumlahkan nilai absolutnya.**

Lebih spesifik:
- Jika f(x) ≥ 0 pada selang [a, b], luas = ∫(a..b) f(x) dx (langsung positif).
- Jika f(x) ≤ 0 pada selang [a, b], luas = −∫(a..b) f(x) dx (buat negatif menjadi positif).
- Jika f(x) berubah tanda di suatu titik c dalam [a, b], pecah menjadi: luas = |∫(a..c) f(x) dx| + |∫(c..b) f(x) dx|.

**Untuk dua kurva:**

Jika ada dua kurva y = f(x) (atas) dan y = g(x) (bawah), dengan f(x) ≥ g(x) pada selang [a, b], luas daerah antara mereka adalah:

L = ∫(a..b) [f(x) − g(x)] dx

Kurva "atas" dikurangi kurva "bawah" — hasilnya otomatis positif (karena atas − bawah = positif).

## Contoh Bertingkat

### Mudah: Luas di Bawah Satu Kurva, Seluruhnya di Atas Sumbu-x

**Soal:** Tentukan luas daerah yang dibatasi kurva y = 4 − x², sumbu-x, x = 0, dan x = 2.

*Pembahasan:*
Langkah 1: Sketsa kasar.
y = 4 − x² adalah parabola terbuka ke bawah dengan puncak di (0, 4). Pada x = 0: y = 4. Pada x = 2: y = 4 − 4 = 0 (kurva menyentuh sumbu-x).

Langkah 2: Periksa apakah kurva di atas sumbu-x di selang [0, 2].
Untuk 0 ≤ x ≤ 2: 4 − x² ≥ 0 ✓ (kurva berada di atas atau menyentuh sumbu-x).

Langkah 3: Hitung luas.
L = ∫(0..2) (4 − x²) dx = [4x − x³/3] dari 0 sampai 2
= (8 − 8/3) − 0 = 24/3 − 8/3 = **16/3 satuan luas ≈ 5,33**

---

### Menengah: Luas Antara Dua Kurva, Perlu Menemukan Titik Potong

**Soal:** Tentukan luas daerah yang dibatasi kurva y = x² dan y = 2x. (Asumsikan kedua kurva memotong di dua titik.)

*Pembahasan:*
Langkah 1: Cari titik potong dengan menyelesaikan x² = 2x.
x² − 2x = 0
x(x − 2) = 0
x = 0 atau x = 2

Titik potong: (0, 0) dan (2, 4).

Langkah 2: Tentukan kurva mana yang di atas.
Pilih titik uji dalam (0, 2), misalnya x = 1:
- y = x²: y = 1
- y = 2x: y = 2

Karena 2 > 1, kurva **y = 2x berada di atas** y = x² dalam selang [0, 2].

Langkah 3: Hitung luas.
L = ∫(0..2) [2x − x²] dx = [x² − x³/3] dari 0 sampai 2
= (4 − 8/3) − 0 = 12/3 − 8/3 = **4/3 satuan luas ≈ 1,33**

Verifikasi geometris: Daerah berbentuk "cekungan" antara garis dan parabola dari x = 0 ke x = 2. Integral kami menghitung tepat daerah itu.

---

### Menantang (HOTS): Dua Kurva Berpotongan Berkali-Kali, Harus Membagi Selang

**Soal:** Tentukan luas daerah yang dibatasi kurva y = sin x dan y = cos x pada selang [0, π]. (Kedua kurva berpotongan lebih dari satu kali.)

*Pembahasan:*
Langkah 1: Cari titik potong dalam [0, π].
sin x = cos x
tan x = 1
x = π/4 (dalam selang [0, π])

Jadi ada satu titik potong di x = π/4 dalam [0, π].

Langkah 2: Tentukan kurva mana yang di atas di tiap sub-selang.

Sub-selang [0, π/4]:
Pilih titik uji x = π/8: sin(π/8) ≈ 0,38, cos(π/8) ≈ 0,92 → cos x > sin x.

Sub-selang [π/4, π]:
Pilih titik uji x = π/2: sin(π/2) = 1, cos(π/2) = 0 → sin x > cos x.

Langkah 3: Hitung luas di tiap sub-selang, kemudian jumlahkan.

Luas di [0, π/4]:
L₁ = ∫(0..π/4) [cos x − sin x] dx = [sin x + cos x] dari 0 sampai π/4
= (sin π/4 + cos π/4) − (0 + 1) = (√2/2 + √2/2) − 1 = √2 − 1

Luas di [π/4, π]:
L₂ = ∫(π/4..π) [sin x − cos x] dx = [−cos x − sin x] dari π/4 sampai π
= (−cos π − sin π) − (−cos π/4 − sin π/4) = (−(−1) − 0) − (−√2/2 − √2/2)
= 1 − (−√2) = 1 + √2

Total luas:
L = L₁ + L₂ = (√2 − 1) + (1 + √2) = **2√2 satuan luas ≈ 2,83**

## Miskonsepsi Umum

❌ **"Integral tentu ∫(a..b) f(x) dx selalu memberikan luas daerah yang kita cari."**
✅ **Benar:** Integral tentu memberikan **luas signed** — kalau ada bagian di bawah sumbu-x, hasilnya negatif dan tidak menunjukkan luas sesungguhnya. Untuk luas geometris, gunakan ∫ |f(x)| dx atau pisahkan integral di titik-titik di mana f(x) = 0.

---

❌ **"Ketika ada dua kurva, saya langsung hitung ∫(a..b) [f(x) − g(x)] dx tanpa memastikan f(x) berada di atas g(x)."**
✅ **Benar:** Harus memastikan urutan kurva. Kalau salah urutan, hasil akan negatif. Selalu sketsa dahulu atau pilih titik uji untuk menentukan kurva mana yang di atas.

---

❌ **"Titik potong dua kurva harus dihitung secara aljabar; kalau grafiknya susah, saya abaikan saja."**
✅ **Benar:** Titik potong sangat penting — itu menjadi batas integral. Tanpa menemukan titik potong dengan akurat, batas integral bisa salah dan hasilnya melenceng drastis.

---

❌ **"Luas daerah antara dua kurva adalah [f(x) − g(x)]² atau |f(x) − g(x)| — kedua formula itu setara."**
✅ **Benar:** Tidak setara! Formula yang benar adalah ∫ |f(x) − g(x)| dx. Kalau satu kurva selalu di atas (f ≥ g), ini sama dengan ∫ [f(x) − g(x)] dx. Jika ada bagian di mana g > f, perlu pisahkan di titik potong.

## Koneksi & Aplikasi

**Ke Volume Benda Putar (Part 6):** Luas di bawah kurva adalah langkah awal untuk menghitung volume benda putar. Kurva itu akan "diputar" mengelilingi sumbu untuk membentuk benda 3D, dan volumnya terkait erat dengan luas 2D.

**Ke dunia nyata:**
- **Tanah/Pertanian:** Luas lahan berkontur (tidak beraturan) dapat dihitung dengan integral. Misalnya, jika tepi lahan mengikuti kurva y = √x dari x = 0 ke x = 4, dan batas lainnya adalah garis y = 0 (batas sungai), luas lahan = ∫(0..4) √x dx.
- **Fisika/Kinematika:** Pada grafik kecepatan vs waktu, luas di bawah kurva adalah **jarak tempuh**. Dua kurva kecepatan yang berpotongan dapat digunakan untuk membandingkan jarak dua benda dalam perjalanan mereka.
- **Ekonomi:** Luas antara kurva penawaran (supply) dan permintaan (demand) mewakili "surplus" atau "loss" dalam pasar. Integral digunakan oleh ekonom untuk menghitung keseimbangan ekonomi.

## Latihan Mandiri

1. Tentukan luas daerah di bawah kurva y = 3x² dari x = 1 sampai x = 3.

2. Cari luas daerah yang dibatasi y = x dan y = x³ di selang [0, 1].

3. Hitung luas daerah antara y = √x dan y = x/2 dari x = 0 sampai x = 4. (Hint: cari titik potong dulu.)

4. Tentukan luas daerah yang dibatasi y = x² − 1 dan sumbu-x dari x = −1 sampai x = 2. (Perhatian: kurva melewati sumbu-x!)

5. Jika luas antara y = f(x) dan y = 0 (sumbu-x) dari x = 0 sampai x = 3 adalah 10, dan luas dari x = 0 sampai x = 1 adalah 3, berapa luas dari x = 1 sampai x = 3?

## Kunci Jawaban

1. L = ∫(1..3) 3x² dx = [x³] dari 1 sampai 3 = (27) − (1) = **26 satuan luas**.

2. Titik potong: x = x³ → x(1 − x²) = 0 → x = 0 atau x = ±1. Di [0, 1], titik potong adalah x = 0 dan x = 1.
   Untuk 0 < x < 1: x > x³ (uji x = 0,5: 0,5 > 0,125).
   L = ∫(0..1) (x − x³) dx = [x²/2 − x⁴/4] dari 0 sampai 1 = (1/2 − 1/4) − 0 = **1/4 satuan luas**.

3. Titik potong √x = x/2: 2√x = x → 4x = x² → x² − 4x = 0 → x = 0 atau x = 4.
   Untuk 0 < x < 4: √x > x/2 (uji x = 1: 1 > 0,5).
   L = ∫(0..4) [√x − x/2] dx = [2x^(3/2)/3 − x²/4] dari 0 sampai 4
   = (2 · 8/3 − 4) − 0 = 16/3 − 12/3 = **4/3 satuan luas**.

4. y = x² − 1 memotong sumbu-x saat x² − 1 = 0 → x = ±1.
   Di [−1, 1]: kurva di bawah sumbu-x (y < 0).
   Di [1, 2]: kurva di atas sumbu-x (y > 0).
   
   Luas [−1, 1]: |∫(−1..1) (x² − 1) dx| = |[x³/3 − x] dari −1 sampai 1| = |(1/3 − 1) − (−1/3 + 1)| = |−2/3 − 2/3| = 4/3.
   
   Luas [1, 2]: ∫(1..2) (x² − 1) dx = [x³/3 − x] dari 1 sampai 2 = (8/3 − 2) − (1/3 − 1) = 2/3 − (−2/3) = 4/3.
   
   Total: L = 4/3 + 4/3 = **8/3 satuan luas**.

5. Luas [0, 3] = Luas [0, 1] + Luas [1, 3]
   10 = 3 + Luas [1, 3]
   Luas [1, 3] = **7 satuan luas**.

## Rangkuman

- **Luas di bawah satu kurva:** Jika f(x) ≥ 0 pada [a, b], luas = ∫(a..b) f(x) dx.
- **Luas antara dua kurva:** Jika f(x) ≥ g(x) pada [a, b], luas = ∫(a..b) [f(x) − g(x)] dx.
- **Titik potong penting:** Selalu cari titik potong dengan menyelesaikan f(x) = g(x) — itu menjadi batas integral.
- **Sketsa dahulu:** Gambar kasar membantu menentukan kurva mana yang "atas" dan mana yang "bawah."
- **Kurva berubah tanda:** Jika kurva melewati sumbu-x dalam selang integral, pisahkan di titik-titik nol dan hitung tiap bagian terpisah, lalu jumlahkan nilai absolutnya.
- **Integral signed vs Luas:** Integral tentu bisa negatif; luas geometris selalu positif — bedakan di antara keduanya.
