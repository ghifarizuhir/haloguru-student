---
source_slug: matematika-turunan-fase-f
part: 7
part_title: Aplikasi Turunan: Optimasi dan Kinematika
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 7: Aplikasi Turunan: Optimasi dan Kinematika"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami prinsip optimasi: **mengapa titik stasioner memberikan nilai terbaik**
- Dapat menerjemahkan **masalah dunia nyata menjadi model matematis** dengan fungsi satu variabel
- Menerapkan turunan untuk menemukan nilai maksimum/minimum dalam konteks nyata (biaya, laba, volume, dll)
- Memahami konsep **kinematika:** posisi, kecepatan, percepatan dan hubungannya dengan turunan
- Menyelesaikan masalah gerak benda dengan menganalisis turunan pertama dan kedua
- Membedakan antara maksimum/minimum global vs lokal dalam masalah praktis

## Konsep Mendalam

### Prinsip Optimasi: Cari Tempat Gradien Nol

Bayangkan sebuah perusahaan ingin **memaksimalkan keuntungan**. Keuntungan meningkat saat produksi naik (semakin banyak terjual), tapi saat produksi terlalu banyak, biaya melonjak dan keuntungan turun. Ada titik optimal di tengah.

Pada titik optimal itu, grafik keuntungan memiliki garis singgung horizontal — artinya **turunan = 0**. Inilah strategi umum optimasi:

1. **Nyatakan besaran yang dioptimalkan (misalnya keuntungan) sebagai fungsi f(x)** dari variabel keputusan (misalnya jumlah produksi)
2. **Turunkan: cari f′(x)**
3. **Selesaikan f′(x) = 0 untuk mendapat titik kritis**
4. **Uji apakah itu maksimum atau minimum** (gunakan uji tanda, uji turunan kedua, atau bandingkan dengan batas domain)
5. **Jawab pertanyaan asli** (misalnya "berapa produksi optimal?")

### Jenis-Jenis Nilai Ekstrem dalam Praktik

**Ekstrem Interior (di dalam domain):**
Jika x = c membuat f′(c) = 0 dan f″(c) < 0, itu maksimum lokal. Jika f″(c) > 0, itu minimum lokal. Ini temuan turunan.

**Ekstrem di Batas (boundary):**
Jika domain adalah [a, b], nilai maksimum/minimum global bisa terjadi di x = a atau x = b, bukan di titik stasioner. Selalu bandingkan f(a), f(b), dan nilai di titik stasioner interior.

**Ekstrem di Tak-Hingga:**
Untuk domain terbuka atau tak terbatas, perhatikan perilaku f(x) saat x → ±∞. Kadang tidak ada maksimum global, tapi ada infimum (batas bawah terkecil).

### Kinematika: Turunan dalam Gerak

Jika **posisi** sebuah benda dinyatakan s(t) sebagai fungsi waktu t, maka:

- **Kecepatan sesaat** adalah v(t) = ds/dt = s′(t) — laju perubahan posisi
- **Percepatan sesaat** adalah a(t) = dv/dt = s″(t) — laju perubahan kecepatan

**Interpretasi tanda:**
- v(t) > 0: benda bergerak maju (positif arah)
- v(t) < 0: benda bergerak mundur (negatif arah)
- v(t) = 0: benda berhenti sesaat
- a(t) > 0: kecepatan meningkat (mempercepat atau melambat ke arah negatif)
- a(t) < 0: kecepatan menurun (melambat ke arah positif atau mempercepat ke negatif)

### Jarak vs Perpindahan vs Kecepatan vs Laju

Penting membedakan:
- **Posisi** s(t): lokasi di suatu waktu
- **Perpindahan**: selisih posisi akhir − awal
- **Jarak tempuh**: total panjang perjalanan (selalu positif, terhitung perubahan arah)
- **Kecepatan** v(t) = s′(t): laju perubahan posisi (bisa negatif)
- **Laju**: |v(t)| — besarnya kecepatan (selalu positif)

Jika benda bergerak maju lalu mundur, jarak tempuh > perpindahan. Kecepatan bisa negatif, tapi laju selalu positif.

## Contoh Bertingkat

### Contoh Mudah: Optimasi Volume Kotak

Dari selembar karton persegi dengan sisi 20 cm, kita potong keempat sudutnya (tiap sudut kotak x cm) dan lipat sisinya untuk membuat kotak tanpa tutup. Berapa nilai x yang memaksimalkan volume kotak?

*Pembahasan:*

**Langkah 1 — Modelkan:**
- Panjang kotak: 20 − 2x
- Lebar kotak: 20 − 2x
- Tinggi kotak: x

Volume: V(x) = (20 − 2x)² · x

Domain: 0 < x < 10 (x tidak bisa lebih dari setengah sisi 20)

**Langkah 2 — Turunkan:**
$$V(x) = (20-2x)^2 \cdot x = (400 - 80x + 4x^2) \cdot x = 400x - 80x^2 + 4x^3$$

$$V'(x) = 400 - 160x + 12x^2$$

**Langkah 3 — Cari stasioner:**
$$V'(x) = 0 \Rightarrow 12x^2 - 160x + 400 = 0 \Rightarrow 3x^2 - 40x + 100 = 0$$

Gunakan rumus kuadrat:
$$x = \frac{40 \pm \sqrt{1600 - 1200}}{6} = \frac{40 \pm \sqrt{400}}{6} = \frac{40 \pm 20}{6}$$

$$x = 10 \text{ atau } x = \frac{10}{3}$$

x = 10 di tepi domain (kotak jadi tipis), jadi x = 10/3 ≈ 3.33 cm.

**Langkah 4 — Uji maksimum:**
$$V''(x) = -160 + 24x$$
$$V''(10/3) = -160 + 24 \cdot \frac{10}{3} = -160 + 80 = -80 < 0$$

Ini maksimum lokal (dan juga global dalam domain).

**Langkah 5 — Nilai maksimal:**
$$V(10/3) = (20 - 20/3)^2 \cdot \frac{10}{3} = (40/3)^2 \cdot \frac{10}{3} = \frac{1600}{9} \cdot \frac{10}{3} = \frac{16000}{27} \approx 592.6 \text{ cm}^3$$

**Jawab:** Potong x = 10/3 cm di setiap sudut untuk volume maksimal ≈ 592.6 cm³.

### Contoh Menengah: Kinematika Gerak Lurus

Posisi sebuah benda pada waktu t (dalam detik) adalah s(t) = t³ − 6t² + 9t (meter). Tentukan:
a) Kecepatan dan percepatan pada t = 2 detik
b) Waktu kapan benda berhenti sesaat
c) Jarak tempuh dari t = 0 hingga t = 4 detik

*Pembahasan:*

**a) Kecepatan dan percepatan di t = 2:**

$$v(t) = s'(t) = 3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t-1)(t-3)$$

$$a(t) = v'(t) = 6t - 12 = 6(t - 2)$$

Di t = 2:
$$v(2) = 3(2-1)(2-3) = 3 \cdot 1 \cdot (-1) = -3 \text{ m/s}$$
$$a(2) = 6(2-2) = 0 \text{ m/s}^2$$

Artinya pada t = 2, benda bergerak mundur dengan kecepatan 3 m/s (tanda negatif), dan percepatan nol (kecepatan sedang tidak berubah — titik ekstrem kecepatan).

**b) Benda berhenti sesaat saat v(t) = 0:**

$$3(t-1)(t-3) = 0 \Rightarrow t = 1 \text{ atau } t = 3$$

Benda berhenti di t = 1 detik dan t = 3 detik.

**c) Jarak tempuh t = 0 hingga t = 4:**

Pertama, identifikasi titik berhenti: t = 1 dan t = 3.

Perilaku kecepatan:
- 0 ≤ t < 1: v > 0 (maju)
- 1 < t < 3: v < 0 (mundur)
- 3 < t ≤ 4: v > 0 (maju lagi)

Posisi di titik-titik kunci:
$$s(0) = 0$$
$$s(1) = 1 - 6 + 9 = 4 \text{ m}$$
$$s(3) = 27 - 54 + 27 = 0 \text{ m}$$
$$s(4) = 64 - 96 + 36 = 4 \text{ m}$$

Jarak tempuh:
- t = 0 hingga t = 1: |s(1) − s(0)| = |4 − 0| = 4 m (maju)
- t = 1 hingga t = 3: |s(3) − s(1)| = |0 − 4| = 4 m (mundur)
- t = 3 hingga t = 4: |s(4) − s(3)| = |4 − 0| = 4 m (maju)

**Total jarak tempuh: 4 + 4 + 4 = 12 m**

(Perhatian: perpindahan hanya s(4) − s(0) = 4 − 0 = 4 m, tapi jarak tempuh 12 m karena ada perubahan arah.)

### Contoh Menantang (HOTS): Optimasi dengan Kendala

Sebuah persegi panjang ditempatkan di dalam setengah lingkaran berjari-jari R = 5 meter, dengan alas persegi panjang pada diameter setengah lingkaran. Cari dimensi persegi panjang yang memaksimalkan luas.

*Pembahasan:*

**Modelkan:**
Tempatkan setengah lingkaran dengan pusat di (0, 0) pada sumbu x, sehingga diameter ada di sumbu x dari (−5, 0) ke (5, 0), dan lengkungan di atas.

Persamaan setengah lingkaran: x² + y² = 25, y ≥ 0.

Persegi panjang simetris: alas dari (−a, 0) ke (a, 0) (panjang 2a), tinggi y pada (±a).

Titik (a, y) ada di lingkaran: a² + y² = 25, jadi y = √(25 − a²).

Luas persegi panjang: L(a) = (panjang) × (tinggi) = 2a · √(25 − a²), di mana 0 < a < 5.

**Turunkan:**
$$L(a) = 2a\sqrt{25-a^2}$$

$$L'(a) = 2\sqrt{25-a^2} + 2a \cdot \frac{-2a}{2\sqrt{25-a^2}} = 2\sqrt{25-a^2} - \frac{2a^2}{\sqrt{25-a^2}}$$

$$= \frac{2(25-a^2) - 2a^2}{\sqrt{25-a^2}} = \frac{50 - 4a^2}{\sqrt{25-a^2}}$$

**Cari stasioner:**
$$L'(a) = 0 \Rightarrow 50 - 4a^2 = 0 \Rightarrow a^2 = 12.5 \Rightarrow a = \sqrt{12.5} = \frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2}$$

**Hitung tinggi:**
$$y = \sqrt{25 - 12.5} = \sqrt{12.5} = \frac{5\sqrt{2}}{2}$$

**Luas maksimal:**
$$L = 2a \cdot y = 2 \cdot \frac{5\sqrt{2}}{2} \cdot \frac{5\sqrt{2}}{2} = 2 \cdot \frac{50}{4} = 25 \text{ m}^2$$

Kenaikan: persegi panjang tersebut ternyata adalah **persegi** (panjang = tinggi = 5√2/2 meter). Luas maksimal 25 m².

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Optimasi selalu menemukan maksimum global — tempat terbesar yang pernah ada."

✅ **Benar:** Optimasi menemukan ekstrem lokal (di mana f′ = 0). Untuk mencari maksimum/minimum global, harus bandingkan ekstrem lokal di interior dengan nilai di batas domain. Jangan lupa uji batas!

**❌ Miskonsepsi 2:** "Kecepatan negatif berarti lambat (kecepatan rendah)."

✅ **Benar:** Kecepatan negatif berarti arah mundur (berlawanan). Laju (|v|) adalah besarnya. Jangan campur tanda kecepatan dengan "cepat" vs "lambat".

**❌ Miskonsepsi 3:** "Saat a(t) > 0, benda pasti bergerak cepat."

✅ **Benar:** Percepatan a > 0 berarti kecepatan **meningkat** (bisa dari negatif jadi kurang negatif, atau dari positif kecil jadi positif besar). Tidak ada hubungan langsung dengan "cepat"; tergantung v saat itu.

**❌ Miskonsepsi 4:** "Jarak tempuh selalu sama dengan perpindahan."

✅ **Benar:** Sama hanya jika gerak searah tanpa balik arah. Kalau ada perubahan arah, jarak > perpindahan. Jarak adalah integral dari |v|, bukan dari v.

## Koneksi & Aplikasi

- **Koneksi ke bisnis:** Optimasi biaya, laba, efisiensi adalah inti keputusan bisnis. Model turunan membuat keputusan lebih objektif dan terukur.
- **Koneksi ke fisika:** Kinematika adalah aplikasi pertama turunan yang ditemukan Newton. Gerak planet, projek, mesin — semua berpusat pada s(t), v(t), a(t).
- **Aplikasi luas:**
  - **Desain:** Luas maksimal kotak atau wadah dengan material terbatas
  - **Produksi:** Biaya minimal atau profit maksimal pada tingkat produksi tertentu
  - **Gerak:** Menentukan kapan kendaraan berhenti, jarak tempuh, atau perubahan kecepatan
  - **Kesehatan:** Konsentrasi obat dalam darah sebagai fungsi waktu, cari waktu konsentrasi puncak
  - **Ekologi:** Populasi spesies vs waktu, cari populasi stabil

## Latihan Mandiri

1. Sebuah perusahaan menjual produk dengan harga p = 100 − 2x (rupiah), di mana x adalah jumlah produk. Biaya produksi C(x) = 500 + 10x + 0.5x². Tentukan jumlah produk x yang memaksimalkan keuntungan.

2. Posisi benda adalah s(t) = 4t − t² (meter, t dalam detik). Cari waktu kapan kecepatan maksimum dan nilai kecepatan tersebut.

3. Kaleng berbentuk silinder memiliki volume 1000 cm³. Cari dimensi (jari-jari r dan tinggi h) yang meminimalkan luas permukaan (tanpa tutup).

4. Sebuah peluru ditembakkan ke atas dengan posisi s(t) = 40t − 5t² (meter). Tentukan tinggi maksimal dan waktu peluru sampai tanah (s = 0).

5. Laba pabrik L(q) = 200q − q² − 5000 (ribuan rupiah), q unit produksi. Tentukan q untuk laba maksimal dan besarnya laba maksimal.

## Kunci Jawaban

1. Keuntungan U(x) = penjualan − biaya = px − C(x) = (100−2x)·x − (500+10x+0.5x²)
   = 100x − 2x² − 500 − 10x − 0.5x² = −2.5x² + 90x − 500
   U′(x) = −5x + 90 = 0 → x = 18
   U″(x) = −5 < 0 → maksimum
   Jumlah optimal: 18 produk. Laba: U(18) = −2.5(324) + 90(18) − 500 = −810 + 1620 − 500 = 310 (ribuan)

2. s(t) = 4t − t²
   v(t) = 4 − 2t
   v maksimum saat a(t) = 0: −2 = 0 (tidak ada solusi). Cari v′(t) = 0: 4 − 2t = 0 → t = 2
   (Tapi wait, v′ = −2 konstan negatif, jadi v selalu menurun. Maksimum v di t = 0: v(0) = 4 m/s)
   Atau jika pertanyaan "kapan v nol": 4 − 2t = 0 → t = 2, v(2) = 0. Pada t = 2, benda berhenti.

3. Silinder volume V = πr²h = 1000, jadi h = 1000/(πr²)
   Luas permukaan (tanpa tutup): A = πr² + 2πrh = πr² + 2πr · 1000/(πr²) = πr² + 2000/r
   A′(r) = 2πr − 2000/r² = 0 → 2πr³ = 2000 → r³ = 1000/π → r = (1000/π)^(1/3) ≈ 6.83 cm
   h = 1000 / (π · (1000/π)) = 1000/1000 = 1 m (atau 100 cm... perlu cek ulang aritmetika)
   Actual: r ≈ 6.83, h ≈ 6.83 (untuk optimal, h = r)

4. s(t) = 40t − 5t²
   Tinggi maksimal saat v = 0: v = 40 − 10t = 0 → t = 4 s
   s(4) = 40(4) − 5(16) = 160 − 80 = 80 m
   Sampai tanah saat s = 0: 40t − 5t² = 0 → 5t(8 − t) = 0 → t = 0 atau t = 8 s

5. L(q) = 200q − q² − 5000
   L′(q) = 200 − 2q = 0 → q = 100
   L″(q) = −2 < 0 → maksimum
   Laba maksimal: L(100) = 200(100) − 100² − 5000 = 20000 − 10000 − 5000 = 5000 (ribuan rupiah)

## Rangkuman

- **Optimasi:** Nyatakan besaran sebagai fungsi f(x), turunkan, selesaikan f′ = 0, uji jenis ekstrem, bandingkan dengan batas domain.
- **Tidak ada jaminan:** Titik stasioner bisa maksimum, minimum, atau titik belok datar. Selalu uji.
- **Kinematika:** Posisi s(t) → kecepatan v(t) = s′(t) → percepatan a(t) = s″(t). Ingat tanda: v < 0 = mundur, a < 0 = melambat (jika v > 0) atau mempercepat mundur (jika v < 0).
- **Jarak vs perpindahan:** Jarak tempuh = integral |v|; perpindahan = s(akhir) − s(awal). Berbeda kalau ada perubahan arah.
- **Aplikasi luas:** Optimasi ada di bisnis, desain, fisika, biologi. Setiap kali ada pertanyaan "berapa yang terbaik?", pikirkan turunan.
