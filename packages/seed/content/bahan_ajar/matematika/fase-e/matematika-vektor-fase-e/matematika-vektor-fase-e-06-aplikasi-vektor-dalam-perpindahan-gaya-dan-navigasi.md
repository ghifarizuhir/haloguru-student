---
source_slug: matematika-vektor-fase-e
part: 6
part_title: Aplikasi Vektor dalam Perpindahan, Gaya, dan Navigasi
label: "Matematika - Vektor (Fase E) — Bahan Ajar · Bag. 6: Aplikasi Vektor dalam Perpindahan, Gaya, dan Navigasi"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Aplikasi Vektor dalam Perpindahan, Gaya, dan Navigasi

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Menghitung resultan beberapa perpindahan berturut-turut menggunakan penjumlahan vektor.
- Menganalisis sistem gaya — termasuk keseimbangan (resultan = 0) dan gaya resultan.
- Menyelesaikan masalah navigasi yang melibatkan kecepatan kapal/pesawat dan pengaruh angin atau arus.
- Membedakan kapan suatu masalah bisa diselesaikan dengan penjumlahan biasa dan kapan harus menggunakan vektor.

## Konsep Mendalam

### Perpindahan sebagai Vektor

Perpindahan adalah **vektor yang menyatakan perubahan posisi** — bukan total jarak yang ditempuh. Jika kamu melakukan beberapa perpindahan berturut-turut, perpindahan total adalah **jumlah vektor** dari semua perpindahan tersebut.

**Poin kunci:** Perpindahan total hanya bergantung pada posisi awal dan akhir, bukan pada lintasan yang ditempuh. Inilah beda mendasar antara perpindahan (vektor) dan jarak (skalar).

Dalam koordinat, jika seseorang bergerak dari A ke B lalu ke C, perpindahan total dari A ke C adalah AB⃗ + BC⃗ = AC⃗. Urutan penjumlahan tidak penting (sifat komutatif) — hasil akhirnya tetap sama.

### Gaya sebagai Vektor

Gaya adalah besaran vektor yang memiliki besar (dalam Newton) dan arah. Ketika beberapa gaya bekerja pada satu titik:

**Resultan gaya** = jumlah vektor semua gaya yang bekerja.

Hukum I Newton: jika resultan gaya = 0, benda diam atau bergerak lurus beraturan (setimbang). Jika resultan ≠ 0, benda bergerak dengan percepatan searah resultan.

**Menguraikan gaya** (dekomposisi): Sebuah gaya **F** dapat diuraikan menjadi komponen horizontal (F_x) dan vertikal (F_y):

F_x = |**F**| cos θ
F_y = |**F**| sin θ

dengan θ adalah sudut antara **F** dan sumbu-x positif. Teknik ini sangat berguna ketika gaya bekerja pada bidang miring atau membentuk sudut tertentu.

### Navigasi: Menghadapi Angin dan Arus

Dalam navigasi, kecepatan absolut suatu kendaraan (relatif terhadap tanah/air diam) adalah **jumlah vektor** dari:
- Kecepatan kendaraan relatif terhadap medium (udara/air) — disebut **kecepatan relatif**
- Kecepatan medium itu sendiri (angin/arus)

**Kecepatan tanah** = **kecepatan relatif** + **kecepatan medium**

Pilot dan nakhoda menggunakan prinsip ini setiap hari. Jika pesawat terbang ke utara dengan kecepatan 300 km/jam, tapi angin bertiup ke timur dengan kecepatan 50 km/jam, pesawat sebenarnya bergerak ke arah timur-laut dengan kecepatan yang merupakan resultan kedua vektor.

**Agar sampai tujuan tepat:** kendaraan harus diarahkan sedikit melawan angin/arus untuk mengompensasi pergeseran. Inilah yang disebut **sudut kompensasi** atau *drift correction angle*.

### Vektor dalam Kehidupan Sehari-hari

Vektor ada di sekitar kamu lebih sering dari yang kamu sadari:
- **Aplikasi peta:** menampilkan rute perjalanan (perpindahan dari A ke B)
- **Game:** pergerakan karakter, arah tembakan, simulasi fisika
- **Olahraga:** arah tendangan bola, lintasan bola basket, strategi berlayar
- **Teknik sipil:** perhitungan gaya pada jembatan, rangka atap, dan struktur bangunan

## Contoh Bertingkat

### Contoh 1 (Mudah): Perpindahan Berantai

**Soal:** Seorang pemburu harta karun berjalan:
- 5 km ke timur
- 3 km ke utara
- 2 km ke barat

Tentukan posisi akhir relatif terhadap titik awal (besar dan arah).

*Pembahasan:*

Gunakan sumbu: timur = x⁺, utara = y⁺.

Perpindahan:
- **d₁** = (5, 0)
- **d₂** = (0, 3)
- **d₃** = (−2, 0)

Perpindahan total **R** = (5 + 0 + (−2), 0 + 3 + 0) = **(3, 3) km**

Besar perpindahan: |**R**| = √(3² + 3²) = √18 = 3√2 ≈ **4,24 km**

Arah: tan θ = 3/3 = 1 → θ = 45° dari timur ke utara.

Jadi pemburu berada 4,24 km dari titik awal, arah timur-laut (45°).

### Contoh 2 (Menengah): Resultan Gaya

**Soal:** Tiga gaya bekerja pada sebuah benda di titik asal:
- **F₁** = 10 N ke timur (sumbu-x positif)
- **F₂** = 10 N ke utara (sumbu-y positif)
- **F₃** = 10 N ke arah barat laut (tepat di antara barat dan utara, sudut 135° dari sumbu-x positif)

Tentukan resultan gaya.

*Pembahasan:*

Uraikan setiap gaya ke komponen x dan y:

**F₁** = (10 cos 0°, 10 sin 0°) = (10, 0)

**F₂** = (10 cos 90°, 10 sin 90°) = (0, 10)

**F₃** = (10 cos 135°, 10 sin 135°) = (10 × (−√2/2), 10 × √2/2) = (−5√2, 5√2) ≈ (−7,07; 7,07)

Jumlahkan: **R** = (10 + 0 + (−7,07), 0 + 10 + 7,07) = **(2,93; 17,07) N**

Besar: |**R**| = √(2,93² + 17,07²) = √(8,58 + 291,38) = √299,96 ≈ **17,32 N**

Arah: tan θ = 17,07/2,93 ≈ 5,83 → θ ≈ **80,3° dari timur**

Resultan gaya hampir ke utara (80,3° dari timur ≈ 9,7° dari utara), dengan besar 17,32 N.

### Contoh 3 (Menantang / HOTS): Navigasi Kapal

**Soal:** Sebuah kapal berlayar dengan kecepatan 20 km/jam relatif terhadap air. Kapal ingin menyeberangi sungai selebar 1 km yang mengalir ke timur dengan kecepatan arus 5 km/jam. Kapal diarahkan tegak lurus arus (ke utara).

a) Berapa kecepatan kapal relatif terhadap tanah?
b) Berapa lama waktu yang diperlukan untuk menyeberang?
c) Seberapa jauh ke timur kapal terbawa arus saat tiba di seberang?
d) Ke arah mana kapal harus diarahkan agar tiba tepat di titik seberang?

*Pembahasan:*

a) Kecepatan kapal relatif air: **v_k** = (0, 20) km/jam (ke utara).
   Kecepatan arus: **v_a** = (5, 0) km/jam (ke timur).
   Kecepatan terhadap tanah: **v_t** = **v_k** + **v_a** = (5, 20) km/jam.

   Besar kecepatan tanah: |**v_t**| = √(5² + 20²) = √(25 + 400) = √425 ≈ **20,62 km/jam**.
   Arah: tan θ = 5/20 = 0,25 → θ ≈ **14° dari utara ke timur**.

b) Lebar sungai = 1 km ke arah utara. Komponen utara kapal = 20 km/jam.
   Waktu = 1/20 = **0,05 jam = 3 menit**.

c) Selama 0,05 jam, arus membawa kapal ke timur: 5 × 0,05 = **0,25 km = 250 m**.

   Jadi kapal tiba 250 m ke timur dari titik seberang.

d) Agar tiba tepat di seberang, kecepatan tanah harus ke utara murni (komponen timur = 0).
   Misalkan kapal diarahkan dengan sudut θ dari utara ke barat (melawan arus).
   Komponen timur kecepatan kapal = 20 sin θ. Agar total = 0: 20 sin θ + 5 = 0 → sin θ = −5/20 = −0,25.
   Tanda minus artinya kapal harus diarahkan ke **barat** (melawan arus) dengan sudut θ = arcsin(0,25) ≈ **14,5° dari utara ke barat**.

   Maka komponen utara kecepatan = 20 cos 14,5° ≈ 20 × 0,968 = 19,36 km/jam.
   Waktu = 1/19,36 ≈ **0,0516 jam ≈ 3,1 menit** — sedikit lebih lama dari sebelumnya.

## Miskonsepsi Umum

❌ **"Resultan gaya selalu lebih besar dari masing-masing gaya."**
✅ **Tidak selalu.** Jika dua gaya sama besar berlawanan arah, resultannya nol. Resultan gaya bisa lebih kecil, sama, atau lebih besar dari gaya-gaya penyusunnya — tergantung arahnya.

---

❌ **"Jika kapal diarahkan tegak lurus arus, kapal akan tiba di seberang."**
✅ **Tidak.** Arus akan membawa kapal ke samping. Kapal yang diarahkan tegak lurus arus akan tiba di hilir (ke sisi hilir), bukan di titik seberang. Untuk tiba tepat di seberang, kapal harus diarahkan sedikit melawan arus.

---

❌ **"Usaha = gaya × jarak, tidak peduli sudut."**
✅ **Rumus yang benar: usaha = |F|·|s|·cos θ, di mana θ adalah sudut antara gaya dan perpindahan.** Jika gaya miring (θ bukan 0°), usaha lebih kecil dari |F|×|s|. Jika gaya tegak lurus perpindahan (θ = 90°), usaha = 0.

---

❌ **"Untuk menentukan resultan, cukup jumlahkan angka besar gaya."**
✅ **Salah besar!** Penjumlahan vektor memperhitungkan arah. Dua gaya 10 N ke timur dan 10 N ke utara resultannya adalah 10√2 N ≈ 14,14 N ke timur-laut, bukan 20 N. Arah sangat penting.

## Koneksi & Aplikasi

**Nyambung ke semua bagian sebelumnya:** Aplikasi ini memadukan penjumlahan vektor (bagian 3), panjang vektor (bagian 4), dan dot product (bagian 5). Semua alat yang sudah kamu pelajari digunakan di sini secara simultan.

**Dunia nyata:**

1. **Penerbangan:** Pilot menggunakan navigasi vektor setiap saat. Rencana penerbangan memperhitungkan arah dan kecepatan angin di setiap ketinggian untuk menentukan bahan bakar yang dibutuhkan dan waktu tempuh. Ini soal penjumlahan vektor yang rumit!

2. **Arsitektur dan teknik sipil:** Struktur bangunan seperti jembatan dan rangka atap harus dirancang menahan berbagai gaya (gravitasi, angin, gempa) dari berbagai arah. Insinyur menjumlahkan semua vektor gaya untuk memastikan struktur stabil.

3. **Robotika:** Robot mobile menggunakan vektor untuk menentukan jalur terbaik menghindari rintangan. Sensor mengukur jarak dan arah rintangan, lalu komputer robot menghitung vektor perpindahan yang aman.

4. **Olahraga:** Dalam sepak bola, pemain menendang bola dengan gaya dan arah tertentu. Lintasan bola dipengaruhi oleh vektor kecepatan awal, gravitasi (vektor ke bawah), dan angin. Analisis vektor menjelaskan mengapa tendangan melengkung (*curveball*) bisa terjadi.

## Latihan Mandiri

1. **Soal Mudah:** Seseorang berjalan 4 km ke timur, lalu 3 km ke selatan, lalu 2 km ke barat. Tentukan:
   - Perpindahan total dari titik awal (komponen)
   - Besar perpindahan total
   - Arah perpindahan (sudut dari timur)

2. **Soal Menengah:** Dua gaya bekerja pada suatu benda: **F₁** = 15 N ke timur dan **F₂** = 8 N ke utara.
   - Tentukan resultan gaya (besar dan arah).
   - Jika ditambahkan gaya ketiga **F₃** = 5 N ke barat, berapa resultan barunya?
   - Tentukan gaya keempat **F₄** agar benda setimbang (resultan = 0).

3. **Soal HOTS:** Sebuah perahu motor menyeberangi sungai selebar 200 m. Kecepatan perahu relatif terhadap air adalah 4 m/s. Kecepatan arus sungai adalah 2 m/s ke timur. Perahu diarahkan membentuk sudut 30° dari utara ke barat (melawan arus).
   - Tentukan kecepatan perahu relatif terhadap tanah (komponen dan besar).
   - Berapa waktu yang dibutuhkan untuk menyeberang?
   - Di titik mana perahu tiba di seberang (seberapa jauh dari titik seberang tepat)?

4. **Soal Aplikasi:** Sebuah peti didorong dengan gaya 100 N membentuk sudut 30° di atas horizontal, sehingga peti berpindah sejauh 5 m di lantai.
   - Berapa komponen gaya yang searah dengan perpindahan?
   - Hitung usaha yang dilakukan.
   - Jika gaya dorong diganti dengan gaya 100 N horizontal (sejajar lantai), berapa usahanya? Mengapa berbeda?

## Kunci Jawaban

1. Perpindahan: **d₁** = (4, 0), **d₂** = (0, −3), **d₃** = (−2, 0). Resultan **R** = (2, −3). Besar = √(4+9) = √13 ≈ **3,61 km**. Arah: tan θ = −3/2 = −1,5 → θ = −56,3° dari timur (atau 56,3° ke selatan dari timur).

2. **R₁** = (15, 8) N. Besar = √(225+64) = √289 = **17 N**. Arah: tan θ = 8/15 ≈ 0,533 → θ ≈ **28° dari timur**. Setelah **F₃** = (−5, 0): **R₂** = (10, 8), besar = √(100+64) = √164 ≈ **12,81 N**. **F₄** = −**R₂** = **(−10, −8) N**.

3. Komponen perahu: v_py = 4 cos 30° = 4 × √3/2 = 2√3 ≈ 3,46 m/s (utara). v_px = −4 sin 30° = −4 × 0,5 = −2 m/s (barat). Arus: (2, 0). Kecepatan tanah: (−2+2, 3,46+0) = (0, 3,46) — komponen timur-barat nol! Besar = **3,46 m/s ke utara**. Waktu = 200/3,46 ≈ **57,8 detik**. Perahu tiba tepat di seberang (karena komponen timur-barat sudah saling menghilangkan).

4. Komponen horizontal (searah perpindahan) = 100 cos 30° = 100 × √3/2 = 50√3 ≈ **86,6 N**. Komponen vertikal tidak menghasilkan usaha karena tegak lurus perpindahan. Usaha = F_∥ × s = 86,6 × 5 = **433 Joule**. Jika gaya horizontal (100 N sejajar lantai): usaha = 100 × 5 = **500 Joule** — lebih besar, karena seluruh gaya dipakai untuk mendorong horizontal, tidak ada yang "terbuang" ke vertikal.

## Rangkuman

- **Perpindahan total** = jumlah vektor seluruh perpindahan. Hanya bergantung pada posisi awal dan akhir.
- **Resultan gaya** = jumlah vektor semua gaya. Jika resultan = 0, benda setimbang. Jika tidak, benda dipercepat searah resultan.
- **Navigasi:** kecepatan tanah = kecepatan relatif + kecepatan medium (angin/arus). Untuk tiba tepat di tujuan, kendaraan perlu dikompensasi melawan medium.
- **Usaha** W = **F**·**s** = |**F**|·|**s**|·cos θ — hanya komponen gaya yang sejajar perpindahan yang menghasilkan usaha.
- **Dekomposisi vektor:** gaya/kecepatan dapat diuraikan menjadi komponen x dan y, dioperasikan secara terpisah, lalu digabungkan kembali — ini adalah teknik inti yang menyatukan semua konsep vektor.
