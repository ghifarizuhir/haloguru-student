---
source_slug: fisika-listrik-arus-searah-fase-f
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Listrik Arus Searah (DC)

Halo! Pernah penasaran kenapa lampu di rumahmu tetap terang meski kamu menyalakan banyak alat sekaligus, tapi baterai senter justru meredup saat dipakai lama? Atau bagaimana PLN menghitung tagihan listrik bulanan? Semua jawabannya ada di bab ini: **Listrik Arus Searah** atau yang sering disingkat **DC** (Direct Current).

Disebut "arus searah" karena arus listrik mengalir hanya ke satu arah saja, dari kutub positif ke kutub negatif sumber, seperti baterai. Di bab ini kamu akan belajar memahami arus, hambatan, hukum Ohm, rangkaian seri-paralel, hukum Kirchhoff, GGL, sampai cara menghitung biaya listrik. Yuk kita mulai pelan-pelan!

---

## 1. Arus Listrik

Bayangkan air yang mengalir dalam pipa. Semakin banyak air yang lewat tiap detik, semakin "deras" alirannya. Listrik juga begitu: **arus listrik** adalah ukuran seberapa banyak muatan listrik yang mengalir melewati sebuah penampang kawat tiap satuan waktu.

Rumusnya sederhana:

- **I = Q / t**

dengan:
- I = kuat arus, satuannya **ampere (A)**
- Q = muatan listrik, satuannya **coulomb (C)**
- t = waktu, satuannya **sekon (s)**

Jadi 1 ampere berarti ada 1 coulomb muatan yang lewat tiap 1 sekon (1 A = 1 C/s).

**Ke mana arah arus mengalir?** Berdasarkan kesepakatan (disebut **arah arus konvensional**), arus mengalir dari kutub **positif** ke kutub **negatif** baterai di rangkaian luar. Menariknya, ini justru berlawanan dengan arah gerak elektron yang sebenarnya — tapi karena kesepakatan ini sudah dipakai sejak lama, kita ikuti saja.

Muatan satu elektron sangat kecil, yaitu **e = 1,6 × 10⁻¹⁹ C**. Kalau ada banyak elektron mengalir, muatan totalnya:

- **Q = n · e**

dengan n = jumlah elektron.

> **Ingat:** Arus listrik hanya bisa mengalir kalau (1) rangkaian dalam keadaan **tertutup** (tidak ada kabel yang putus), dan (2) ada **beda potensial** atau tegangan yang menjadi "pendorong" muatannya. Tanpa dorongan, muatan diam saja.

### Contoh

Muatan sebesar 90 C mengalir melalui sebuah kawat selama 1,5 menit. Berapa kuat arusnya?

Pertama, ubah waktu ke sekon: t = 1,5 menit = 90 s.

I = Q / t = 90 / 90 = **1 A**

Jadi arus yang mengalir sebesar 1 ampere.

---

## 2. Hambatan dan Hambatan Jenis

Kembali ke analogi pipa air: pipa yang sempit dan panjang membuat air lebih sulit mengalir. Dalam listrik, "kesulitan" ini disebut **hambatan listrik** (R), yang menyatakan seberapa kuat sebuah penghantar menahan aliran arus. Satuannya **ohm (Ω)**.

Besar hambatan sebuah kawat dipengaruhi tiga hal: jenis bahan, panjang, dan luas penampang:

- **R = ρ · L / A**

dengan:
- ρ (dibaca "rho") = hambatan jenis bahan, satuannya **Ω·m**
- L = panjang kawat (m)
- A = luas penampang kawat (m²)

Dari rumus ini kita bisa menyimpulkan:
- Semakin **panjang** kawat → hambatan semakin **besar** (arus harus menempuh jalan lebih jauh).
- Semakin **besar luas penampang** kawat → hambatan semakin **kecil** (jalannya lebih lebar).

Bahan dengan ρ kecil seperti **tembaga dan perak** adalah penghantar yang baik (itulah kenapa kabel listrik terbuat dari tembaga). Sebaliknya, bahan dengan ρ besar bersifat menghambat arus.

### Contoh

Sebuah kawat tembaga panjang 5 m dengan luas penampang 2 × 10⁻⁶ m² memiliki hambatan jenis 1,7 × 10⁻⁸ Ω·m. Berapa hambatannya?

R = ρ · L / A = (1,7 × 10⁻⁸ × 5) / (2 × 10⁻⁶)

R = (8,5 × 10⁻⁸) / (2 × 10⁻⁶) = **0,0425 Ω**

Hambatannya sangat kecil, itulah kenapa tembaga jadi penghantar andalan.

---

## 3. Hukum Ohm

Sekarang kita hubungkan tiga besaran tadi: tegangan, arus, dan hambatan. **Hukum Ohm** menyatakan bahwa kuat arus yang mengalir pada sebuah penghantar:
- **berbanding lurus** dengan beda potensial (tegangan) di ujung-ujungnya, dan
- **berbanding terbalik** dengan hambatannya.

Secara matematis ditulis:

- **V = I · R**

dengan V = beda potensial (volt, V), I = kuat arus (A), dan R = hambatan (Ω).

Artinya: kalau tegangan diperbesar, arus ikut membesar. Tapi kalau hambatan diperbesar, arus malah mengecil.

Penghantar yang patuh pada hukum Ohm disebut penghantar **ohmik**. Kalau kita gambar grafik V terhadap I-nya, hasilnya berupa **garis lurus**, dan kemiringan garis itu sama dengan nilai hambatan R.

### Contoh

Sebuah resistor 20 Ω dialiri arus 0,5 A. Berapa beda potensial pada resistor?

V = I · R = 0,5 × 20 = **10 V**

---

## 4. Rangkaian Seri dan Paralel

Komponen listrik bisa disusun dengan dua cara dasar: **seri** atau **paralel**. Memahami perbedaannya penting banget, karena inilah yang menjelaskan kenapa lampu rumah dan baterai senter berperilaku berbeda.

### a. Rangkaian Seri

Pada rangkaian seri, komponen disusun **berurutan dalam satu jalur tunggal**, seperti gerbong kereta yang menyambung. Karena cuma ada satu jalur, arus yang lewat di setiap komponen **sama besar**, sedangkan tegangan totalnya terbagi-bagi ke tiap komponen.

- Arus (I) **sama** di semua komponen
- V_total = V₁ + V₂ + V₃ + ...
- **R_seri = R₁ + R₂ + R₃ + ...**

Ciri khas seri: kalau satu komponen putus, **seluruh** rangkaian mati (seperti lampu hias seri lama — satu mati, semua mati).

### b. Rangkaian Paralel

Pada rangkaian paralel, komponen disusun pada **cabang-cabang terpisah**, seperti jalan tol bercabang. Setiap cabang mendapat tegangan **sama**, sedangkan arus totalnya terbagi ke masing-masing cabang.

- Tegangan (V) **sama** di semua cabang
- I_total = I₁ + I₂ + I₃ + ...
- **1/R_paralel = 1/R₁ + 1/R₂ + 1/R₃ + ...**

Ciri khas paralel: kalau satu cabang putus, cabang lain tetap menyala. Inilah alasannya **instalasi listrik rumah dirangkai paralel** — setiap alat mendapat tegangan penuh (220 V) dan tetap berfungsi meski alat lain dimatikan.

> **Tips:** Hasil R_paralel selalu **lebih kecil** daripada hambatan terkecil di antara cabang-cabangnya. Kalau hasil hitunganmu lebih besar, berarti ada yang keliru.

### Contoh

Resistor 6 Ω dan 3 Ω dirangkai paralel, kemudian diseri dengan resistor 4 Ω. Tentukan hambatan pengganti total rangkaian.

**Langkah 1 — hitung bagian paralel dulu:**

1/R_p = 1/6 + 1/3 = 1/6 + 2/6 = 3/6

R_p = 6/3 = 2 Ω

**Langkah 2 — gabung dengan yang seri:**

R_total = R_p + 4 = 2 + 4 = **6 Ω**

---

## 5. Hukum Kirchhoff

Kalau rangkaiannya bercabang dan rumit, hukum Ohm saja kadang tidak cukup. Di sinilah dua **hukum Kirchhoff** membantu kita menganalisis arus dan tegangan.

### a. Hukum Kirchhoff I (Hukum Titik Cabang)

Bayangkan sebuah persimpangan jalan: jumlah mobil yang masuk persimpangan pasti sama dengan jumlah mobil yang keluar. Listrik juga begitu. **Jumlah arus yang masuk** ke suatu titik cabang **sama dengan jumlah arus yang keluar**:

- **ΣI_masuk = ΣI_keluar**

Hukum ini sebenarnya adalah ungkapan dari hukum kekekalan muatan — muatan tidak hilang atau bertambah di persimpangan.

### b. Hukum Kirchhoff II (Hukum Loop)

Kalau kita menelusuri satu lintasan tertutup (loop) dalam rangkaian dan kembali ke titik awal, **jumlah semua perubahan tegangan dalam loop itu sama dengan nol**:

- **ΣE + Σ(I · R) = 0**

Aturan tanda yang perlu diingat:
- GGL (E) bernilai **positif** bila loop melewati baterai dari kutub negatif ke positif.
- Penurunan tegangan (I · R) bernilai **positif** bila arah loop searah dengan arah arus.

### Contoh

Sebuah rangkaian satu loop terdiri atas baterai GGL 12 V (hambatan dalam diabaikan) yang dihubungkan seri dengan resistor 4 Ω dan 8 Ω. Tentukan kuat arus dan tegangan pada masing-masing resistor.

Pakai hukum Kirchhoff II, dengan loop searah arus:

E − I·R₁ − I·R₂ = 0

12 − I·4 − I·8 = 0

12 = I·12

I = 12 / 12 = **1 A**

Tegangan tiap resistor:
- V₁ = I·R₁ = 1 × 4 = **4 V**
- V₂ = I·R₂ = 1 × 8 = **8 V**

Cek: V₁ + V₂ = 4 + 8 = 12 V = GGL. Cocok!

---

## 6. GGL, Tegangan Jepit, dan Hambatan Dalam

Inilah jawaban dari pertanyaan baterai senter yang meredup tadi. Setiap baterai sebenarnya tidak "sempurna". Ada dua hal yang perlu kamu kenal:

- **Gaya Gerak Listrik (GGL, ε)** — ini tegangan asli baterai saat **belum** dialiri arus (belum dibebani). Kalau kamu ukur baterai dengan voltmeter tanpa beban, itulah GGL-nya.
- **Hambatan dalam (r)** — baterai juga punya hambatan kecil di dalamnya akibat bahan kimia penyusunnya.

Saat baterai dipasangi resistor luar R, arus yang mengalir:

- **I = ε / (R + r)**

Karena ada hambatan dalam, tegangan yang terukur di kutub baterai saat dibebani menjadi lebih kecil daripada GGL. Tegangan ini disebut **tegangan jepit** (V_jepit):

- **V_jepit = ε − I · r = I · R**

Nah, inilah sebabnya tegangan baterai senter "turun" saat lampunya menyala. Dan kalau baterai sudah lemah (hambatan dalam r jadi besar), penurunan tegangannya makin besar, sehingga lampu meredup. Jadi bukan baterainya tiba-tiba kehabisan tegangan, tapi sebagian tegangannya "termakan" oleh hambatan dalam.

### Contoh

Baterai GGL 12 V dengan hambatan dalam 1 Ω dihubungkan ke resistor 5 Ω. Hitung kuat arus dan tegangan jepit baterai.

I = ε / (R + r) = 12 / (5 + 1) = 12 / 6 = **2 A**

V_jepit = ε − I·r = 12 − 2×1 = **10 V**

Bisa juga dicek lewat V = I·R = 2 × 5 = 10 V. Hasilnya sama.

---

## 7. Daya dan Energi Listrik

Bagian terakhir ini paling terasa di dompet, karena berhubungan dengan tagihan listrik.

**Daya listrik** (P) adalah seberapa cepat energi listrik dipakai tiap satuan waktu. Satuannya **watt (W)**. Ada tiga bentuk rumus yang semuanya setara:

- **P = V · I = I² · R = V² / R**

Pilih bentuk yang paling cocok dengan data yang kamu punya.

**Energi listrik** (W) adalah total energi yang dipakai selama waktu t. Satuannya **joule (J)** atau **kilowatt-jam (kWh)**:

- **W = P · t = V · I · t**

Untuk pemakaian rumah tangga, energi biasanya dihitung dalam **kWh** (1 kWh = daya 1000 W yang dipakai selama 1 jam). Untuk dapat biaya, energi dalam kWh tinggal dikalikan tarif per kWh dari PLN.

### Contoh

Sebuah lampu 40 W menyala selama 5 jam setiap hari. Jika tarif listrik Rp1.500/kWh, hitung biaya pemakaian lampu selama 30 hari.

**Energi per hari:** W = P · t = 40 W × 5 jam = 200 Wh = 0,2 kWh

**Energi 30 hari:** 0,2 × 30 = 6 kWh

**Biaya:** 6 × Rp1.500 = **Rp9.000**

Coba hitung sendiri untuk alat-alat di rumahmu — kamu akan kaget alat mana yang paling boros!

---

## 8. Ringkasan Rumus

Simpan tabel ini sebagai contekan cepat saat belajar dan mengerjakan soal:

| Konsep | Rumus |
| --- | --- |
| Kuat arus | I = Q/t ; Q = n·e |
| Hambatan kawat | R = ρ·L/A |
| Hukum Ohm | V = I·R |
| Hambatan seri | R_seri = R₁ + R₂ + R₃ + ... |
| Hambatan paralel | 1/R_paralel = 1/R₁ + 1/R₂ + ... |
| Kirchhoff I | ΣI_masuk = ΣI_keluar |
| Kirchhoff II | ΣE + Σ(I·R) = 0 |
| Arus dengan GGL | I = ε / (R + r) |
| Tegangan jepit | V_jepit = ε − I·r = I·R |
| Daya listrik | P = V·I = I²·R = V²/R |
| Energi listrik | W = V·I·t = P·t |

---

## Penutup

Selamat, kamu sudah menelusuri seluruh perjalanan listrik arus searah! Mulai dari arus sebagai aliran muatan, hambatan yang menahannya, hukum Ohm yang menghubungkan keduanya dengan tegangan, lalu cara menyusun rangkaian seri-paralel, menganalisisnya dengan hukum Kirchhoff, memahami kenapa baterai melemah lewat konsep GGL dan tegangan jepit, sampai menghitung daya dan biaya energi.

Kuncinya ada di **ketelitian** — terutama saat menjumlahkan resistor paralel dan menjaga konsistensi tanda pada analisis loop. Jangan ragu mengulang contoh soal sambil mencoret-coret di kertas, dan kaitkan terus dengan listrik di sekitarmu. Semakin kamu menghubungkan rumus dengan kehidupan nyata, semakin mudah konsep ini menempel. Selamat belajar!
