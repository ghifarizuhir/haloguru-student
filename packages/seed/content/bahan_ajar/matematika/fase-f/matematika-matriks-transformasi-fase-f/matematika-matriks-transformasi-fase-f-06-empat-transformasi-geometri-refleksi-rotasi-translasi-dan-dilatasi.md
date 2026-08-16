---
source_slug: matematika-matriks-transformasi-fase-f
part: 6
part_title: Empat Transformasi Geometri — Refleksi, Rotasi, Translasi, dan Dilatasi
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 6: Empat Transformasi Geometri — Refleksi, Rotasi, Translasi, dan Dilatasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Empat Transformasi Geometri — Refleksi, Rotasi, Translasi, dan Dilatasi

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Memahami empat transformasi geometri utama dan representasinya dalam bentuk matriks.
- Menentukan bayangan titik atau bangun geometri setelah satu transformasi.
- Menjelaskan perbedaan antara translasi (tidak punya matriks 2×2) dan transformasi lainnya (punya matriks).
- Menganalisis properti transformasi: apakah menjaga jarak, sudut, atau luas.
- Memahami determinan dalam konteks transformasi geometri (perubahan luas/volume).

## Konsep Mendalam

### Empat Transformasi Utama: Panorama

**Transformasi** adalah operasi yang memetakan setiap titik di bidang ke titik baru (bayangannya). Ada empat transformasi utama:

1. **Translasi (Pergeseran)**: Menggeser objek ke arah dan jarak tertentu tanpa memutar atau mengubah ukuran.
2. **Refleksi (Pencerminan)**: Memantulkan objek melewati garis tertentu.
3. **Rotasi (Perputaran)**: Memutar objek mengelilingi titik tertentu dengan sudut tertentu.
4. **Dilatasi (Penskalaan)**: Memperbesar atau memperkecil objek dengan faktor tertentu.

### Translasi: Pergeseran Vektor

**Translasi** oleh vektor (a, b) menggeser setiap titik P(x, y) ke bayangan P'(x', y'):

**(x', y') = (x + a, y + b)**

Atau dalam bentuk matriks kolom:

**⎡x'⎤ = ⎡x⎤ + ⎡a⎤**
**⎣y'⎦   ⎣y⎦   ⎣b⎦**

Penting: **Translasi tidak punya matriks 2×2**. Ia dinyatakan sebagai penjumlahan vektor, bukan perkalian matriks.

**Sifat translasi**: Menjaga jarak, sudut, luas. Translasi adalah **isometri**.

### Refleksi: Pencerminan

**Refleksi terhadap sumbu-x**: (x, y) → (x, −y)
Matriks: M = ⎡1   0⎤
            ⎣0  −1⎦

**Refleksi terhadap sumbu-y**: (x, y) → (−x, y)
Matriks: M = ⎡−1  0⎤
            ⎣0   1⎦

**Refleksi terhadap garis y = x**: (x, y) → (y, x)
Matriks: M = ⎡0  1⎤
            ⎣1  0⎦

**Sifat refleksi**: Menjaga jarak, sudut, luas. Refleksi **membalikkan orientasi** (det = −1).

### Rotasi: Perputaran

**Rotasi sebesar θ berlawanan arah jarum jam mengelilingi titik asal**:

Matriks transformasi:
**M = ⎡cos θ  −sin θ⎤**
**    ⎣sin θ   cos θ⎦**

**Rotasi 90°** (θ = 90°): M = ⎡0  −1⎤
                              ⎣1   0⎦

**Rotasi 180°** (θ = 180°): M = ⎡−1  0⎤
                               ⎣0  −1⎦

**Rotasi 270°** (θ = 270°): M = ⎡0   1⎤
                               ⎣−1  0⎦

**Sifat rotasi**: Menjaga jarak, sudut, luas, orientasi. Rotasi adalah isometri dengan det = 1.

### Dilatasi: Penskalaan

**Dilatasi dengan pusat titik asal dan faktor k** (k > 0):

**(x, y) → (kx, ky)**

Matriks transformasi:
**M = ⎡k  0⎤**
**    ⎣0  k⎦**

Determinan: det M = k².

**Sifat dilatasi**:
- Menjaga sudut tetapi **tidak** menjaga jarak (dikalikan faktor k).
- Luas dikalikan faktor k².
- Jika k < 0, orientasi dibalikkan juga.

## Contoh Bertingkat

### Contoh 1 (Mudah): Translasi dan Refleksi

Titik A(2, 1) ditranslasi oleh vektor (3, −2), kemudian dicerminkan terhadap sumbu-x.

Langkah 1: A' = (2+3, 1−2) = (5, −1)
Langkah 2: A'' = (5, −(−1)) = (5, 1)

**Hasil akhir: A''(5, 1)**

### Contoh 2 (Menengah): Rotasi dan Dilatasi

Titik B(1, 0) dirotasi 90°, kemudian didilatasi dengan faktor 2.

Langkah 1: Rotasi → B' = (0, 1)
Langkah 2: Dilatasi → B'' = (0, 2)

**Hasil akhir: B''(0, 2)**

### Contoh 3 (Menantang/HOTS): Analisis Transformasi Bangun dan Perubahan Luas

Persegi OPQR dengan O(0,0), P(1,0), Q(1,1), R(0,1) ditransformasi oleh M = ⎡2  1⎤
                                                                            ⎣0  2⎦

a) O'(0,0), P'(2,0), Q'(3,2), R'(1,2)
b) det M = 4 → transformasi memperbesar luas dengan faktor 4
c) Luas persegi asli = 1; luas bangun baru = 4 (sesuai det M)
d) M **tidak** menjaga bentuk (persegi menjadi jajargenjang)

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Translasi bisa ditulis sebagai perkalian matriks 2×2 seperti transformasi lain."
**✅ Benar**: **Tidak**. Translasi adalah penjumlahan vektor, bukan perkalian matriks. Diperlukan koordinat homogen (matriks 3×3) untuk merepresentasikan translasi sebagai perkalian.

**❌ Miskonsepsi 2**: "Refleksi terhadap garis y = x itu sama dengan rotasi 45°."
**✅ Benar**: **Tidak**. Hasilnya berbeda. Refleksi menukar koordinat; rotasi memutar.

**❌ Miskonsepsi 3**: "Determinan rotasi adalah 1 (benar), determinan refleksi adalah 1 juga (benar). Jadi rotasi dan refleksi itu sama."
**✅ Benar**: **Tidak**. Determinan rotasi adalah 1, tapi determinan refleksi adalah −1. Perbedaan tanda penting: det = −1 mengindikasikan orientasi dibalikkan.

**❌ Miskonsepsi 4**: "Dilatasi dengan faktor k < 0 sama dengan memperkecil."
**✅ Benar**: **Tidak**. Faktor k < 0 berarti dua hal: (1) refleksi melewati titik asal, (2) perubahan skala sebesar |k|.

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Vektor**: Translasi adalah penjumlahan vektor; rotasi dan refleksi adalah operasi pada vektor melalui matriks.
2. **Trigonometri**: Rumus rotasi melibatkan cos dan sin.
3. **Geometri Analitik**: Transformasi geometri dianalisis menggunakan koordinat.
4. **Grafika Komputer**: Setiap gerakan karakter, rotasi kamera, zoom adalah aplikasi transformasi.

### Aplikasi Dunia Nyata

**Grafika Komputer — Transformasi 2D**: Obyek di game digerakkan, diputar, diperbesar dengan matriks transformasi.
**Pemetaan dan GIS**: Peta ditampilkan dalam berbagai skala, sudut orientasi, posisi layar menggunakan transformasi.
**Robotika**: Posisi end-effector dihitung dari sudut setiap sendi menggunakan transformasi geometri.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Translasi**: Pergeseran vektor; tidak punya matriks 2×2. Menjaga jarak, sudut, luas, orientasi (isometri).
- **Refleksi**: Pencerminan melewati garis. Menjaga jarak, sudut, luas tetapi **membalikkan orientasi** (det = −1).
- **Rotasi**: Perputaran sebesar θ. Matriks: ⎡cos θ  −sin θ⎤. Menjaga semua properti dan orientasi (det = 1).
                                             ⎣sin θ   cos θ⎦
- **Dilatasi**: Penskalaan dengan faktor k. Menjaga sudut; luas berubah dengan faktor k² (det = k²).
- **Determinan geometrik**: |det M| = faktor perubahan luas. Tanda det menunjukkan orientasi.
- **Aplikasi**: Transformasi geometri adalah inti grafika komputer, GIS, robotika, animasi digital.
