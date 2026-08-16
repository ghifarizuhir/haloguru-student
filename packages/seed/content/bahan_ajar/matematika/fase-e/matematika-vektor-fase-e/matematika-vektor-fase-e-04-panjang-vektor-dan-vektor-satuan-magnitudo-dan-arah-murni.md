---
source_slug: matematika-vektor-fase-e
part: 4
part_title: Panjang Vektor dan Vektor Satuan — Magnitudo dan Arah Murni
label: "Matematika - Vektor (Fase E) — Bahan Ajar · Bag. 4: Panjang Vektor dan Vektor Satuan — Magnitudo dan Arah Murni"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Panjang Vektor dan Vektor Satuan — Magnitudo dan Arah Murni

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Menghitung panjang (magnitudo) vektor dengan Pythagoras — termasuk memahami **mengapa** rumusnya begitu, bukan sekadar menghafal.
- Menentukan vektor satuan dari vektor mana pun dan memahami bahwa vektor satuan adalah "arah murni" tanpa ukuran.
- Menggunakan vektor satuan untuk memisahkan arah dan besar dalam perhitungan.
- Membedakan antara "besar vektor" dengan "komponen vektor" — dua hal yang sering tertukar.

## Konsep Mendalam

### Panjang Vektor: Lebih dari Sekadar Pythagoras

Vektor **a** = (a₁, a₂) digambarkan sebagai anak panah dari (0, 0) ke (a₁, a₂). Berapa panjangnya?

Kembali ke koordinat Kartesius. Vektor (a₁, a₂) membentuk segitiga siku-siku: sisi mendatar sepanjang a₁, sisi tegak sepanjang a₂. Panjang vektor adalah sisi miring segitiga itu. Maka:

|**a**| = √(a₁² + a₂²)

**Ini bukan sekadar rumus — ini definisi.** Panjang vektor adalah jarak dari titik pangkal ke titik ujung dalam garis lurus. Di sinilah hubungan antara vektor dan geometri koordinat menyatu.

**Sifat-sifat penting panjang vektor:**

1. |**a**| ≥ 0 — panjang selalu positif (atau nol untuk vektor nol). Tidak ada "panjang negatif".
2. |**a**| = 0 jika dan hanya jika **a** = (0, 0) — vektor nol.
3. |k·**a**| = |k| · |**a**| — mengalikan vektor dengan skalar akan mengalikan panjangnya dengan |k|.
4. |**a** + **b**| ≤ |**a**| + |**b**| — ini disebut **ketaksamaan segitiga**. Resultan dua vektor tidak pernah lebih panjang dari jumlah panjang masing-masing.

Sifat nomor 3 sangat berguna: jika kamu tahu panjang vektor **a** adalah 5, maka panjang 3**a** langsung bisa dihitung = 3×5 = 15, tanpa perlu menghitung komponen dulu.

### Vektor Satuan: Ekstraksi Arah Murni

Kadang kamu hanya peduli **ke mana** suatu vektor menunjuk, tanpa peduli seberapa panjangnya. Untuk keperluan ini, kita punya **vektor satuan** (disebut juga *unit vector*).

Vektor satuan dari **a** dilambangkan dengan ê (dibaca "e topi") atau sering juga ditulis **â**:

ê = **a** / |**a**| = (a₁/|**a**|, a₂/|**a**|)

Artinya: bagi setiap komponen dengan panjang vektor. Hasilnya adalah vektor yang:
- **Arahnya persis sama** dengan **a** (karena kita hanya "menyusutkan" atau "meregangkan" **a**, tidak memutarnya)
- **Panjangnya tepat 1** — karena kita membagi dengan panjangnya sendiri

**Mengapa vektor satuan berguna?** Bayangkan kamu ingin menggerakkan karakter game ke arah tenggara dengan kecepatan 10 m/s. Kamu perlu:
- Vektor satuan arah tenggara (memberi tahu arah)
- Dikalikan 10 (memberi tahu besarnya)

Dengan vektor satuan, besar dan arah bisa diatur secara independen.

### Vektor Basis Standar

Ada dua vektor satuan khusus yang menjadi fondasi sistem koordinat:
- **î** = (1, 0) — vektor satuan arah sumbu-x positif
- **ĵ** = (0, 1) — vektor satuan arah sumbu-y positif

Setiap vektor di bidang bisa dinyatakan sebagai kombinasi **î** dan **ĵ**:

**a** = (a₁, a₂) = a₁**î** + a₂**ĵ**

Bentuk ini disebut **kombinasi linear** dari vektor basis. Notasi ini sangat populer di fisika dan teknik, dan akan kamu temui lagi di kelas yang lebih tinggi.

### Hubungan Panjang, Komponen, dan Arah

Ini konsep kunci yang wajib dipahami. Untuk vektor **a** = (a₁, a₂):

- Komponen a₁ dan a₂ memberitahu "seberapa jauh ke kanan/kiri dan atas/bawah"
- Panjang |**a**| = √(a₁² + a₂²) memberitahu "seberapa panjang total"
- Vektor satuan ê = **a**/|**a**| memberitahu "ke arah mana"

**Ingat:** a₁ dan a₂ bukanlah panjang! Mereka adalah pergeseran di setiap sumbu. Panjang baru muncul setelah keduanya digabung dengan Pythagoras. Kesalahan ini sangat umum — jangan sampai terjebak.

### Jarak Antara Dua Titik

Panjang vektor juga bisa digunakan untuk menghitung jarak antara dua titik sembarang. Jika A(x₁, y₁) dan B(x₂, y₂), maka jarak AB = |AB⃗|:

Jarak = √((x₂ − x₁)² + (y₂ − y₁)²)

Rumus ini persis sama dengan rumus panjang vektor — karena AB⃗ = (x₂ − x₁, y₂ − y₁).

## Contoh Bertingkat

### Contoh 1 (Mudah): Menghitung Panjang Vektor

**Soal:** Tentukan panjang vektor berikut:
a) **a** = (6, 8)
b) **b** = (5, −12)
c) **c** = (−3, −4)

*Pembahasan:*

a) |**a**| = √(6² + 8²) = √(36 + 64) = √100 = **10**

b) |**b**| = √(5² + (−12)²) = √(25 + 144) = √169 = **13**

c) |**c**| = √((−3)² + (−4)²) = √(9 + 16) = √25 = **5**

Perhatikan: komponen negatif di-kuadrat-kan jadi positif. Jadi panjang vektor tidak peduli arah — hanya peduli pada angka komponennya.

### Contoh 2 (Menengah): Vektor Satuan dan Verifikasi

**Soal:** Tentukan vektor satuan dari **a** = (7, 24). Verifikasi bahwa panjang ê = 1.

*Pembahasan:*

Langkah 1 — Hitung panjang **a**:
|**a**| = √(7² + 24²) = √(49 + 576) = √625 = **25**

Langkah 2 — Bagi setiap komponen:
ê = (7/25, 24/25) = **(0,28 ; 0,96)**

Verifikasi: |ê| = √(0,28² + 0,96²) = √(0,0784 + 0,9216) = √1 = **1** ✓

**Arti:** Vektor satuan ê memberitahu kita bahwa vektor **a** menunjuk ke arah "0,28 ke kanan dan 0,96 ke atas per satuan panjang". Arah murni tanpa besaran.

### Contoh 3 (Menantang / HOTS): Dekomposisi Besar dan Arah

**Soal:** Sebuah mobil bergerak dengan kecepatan 100 km/jam ke arah timur-laut (45° dari timur ke utara).

a) Nyatakan kecepatan sebagai vektor dalam komponen (î dan ĵ).
b) Berapa kecepatan mobil ke arah timur saja? Ke arah utara saja?
c) Tentukan vektor satuan arah timur-laut.

*Pembahasan:*

a) Kecepatan = 100 km/jam. Karena sudut 45°, komponen timur = 100 × cos 45° = 100 × √2/2 = 50√2 ≈ 70,71 km/jam. Komponen utara = 100 × sin 45° = 100 × √2/2 = 50√2 ≈ 70,71 km/jam.
   **v** = (50√2, 50√2) km/jam, atau **v** = 50√2 **î** + 50√2 **ĵ**.

b) Ke timur: 50√2 ≈ 70,71 km/jam. Ke utara: 50√2 ≈ 70,71 km/jam. Keduanya sama karena sudutnya 45°.

c) Vektor satuan ê = **v**/|**v**| = (50√2/100, 50√2/100) = (√2/2, √2/2) ≈ **(0,707 ; 0,707)**.

**Poin penting:** Vektor satuan arah timur-laut selalu (√2/2, √2/2), tidak peduli seberapa cepat mobil bergerak. Kecepatan 200 km/jam ke arah yang sama akan memiliki vektor satuan yang persis sama.

## Miskonsepsi Umum

❌ **"Panjang vektor (a₁, a₂) adalah a₁ + a₂."**
✅ **Salah!** Panjang vektor adalah √(a₁² + a₂²), bukan a₁ + a₂. "Panjang" adalah sisi miring segitiga, bukan jumlah sisi-sisi tegaknya. Coba buktikan: (3, 4) panjangnya 5, bukan 7.

---

❌ **"Vektor satuan selalu positif karena panjangnya 1."**
✅ **Tidak tepat.** Komponen vektor satuan bisa negatif! Contoh: vektor (−3, 4) memiliki vektor satuan (−0,6 ; 0,8) — komponen x-nya negatif. Yang tidak pernah negatif adalah **panjang** vektor satuan (= 1 selalu).

---

❌ **"Jika panjang vektor besar, maka komponennya pasti besar juga."**
✅ **Belum tentu.** Vektor (10.000, 1) punya panjang √(100.000.001) ≈ 10.000,00005 — hampir seluruhnya dari komponen x. Komponen y-nya hanya 1. Panjang besar bisa berasal dari dominasi satu komponen saja.

---

❌ **"Vektor satuan adalah vektor yang panjangnya 0."**
✅ **Terbalik!** Vektor satuan panjangnya tepat 1. Vektor yang panjangnya 0 adalah vektor nol **0** = (0, 0) — dan vektor nol **tidak punya** vektor satuan (karena pembagian dengan nol).

## Koneksi & Aplikasi

**Nyambung ke bagian lain:**
- **Dot product (bagian 5):** rumus **a**·**b** = |**a**|·|**b**|·cos θ membutuhkan panjang vektor. Tanpa bisa menghitung panjang, kamu tidak bisa menentukan sudut antara dua vektor.
- **Vektor satuan** digunakan dalam setiap operasi yang memisahkan arah dan besar — termasuk dalam fisika dan grafika komputer.

**Dunia nyata:**

1. **Grafika komputer / game:** Vektor satuan sangat penting untuk **normalisasi** — proses mengubah vektor menjadi panjang 1. Dalam pencahayaan 3D, vektor normal (vektor satuan yang tegak lurus permukaan) menentukan seberapa terang suatu titik terkena cahaya.

2. **Navigasi GPS:** Jarak lurus antara dua titik di peta dihitung dengan rumus panjang vektor. GPS menggunakan ini untuk memperkirakan "jarak udara" (jarak garis lurus) antara posisi kamu dan tujuan, sebelum menghitung rute jalan yang sebenarnya.

3. **Fisika:** Dalam hukum gravitasi Newton, gaya gravitasi antara dua benda dihitung dengan rumus yang melibatkan vektor satuan arah antara kedua benda. Arah murni (vektor satuan) dikalikan dengan besar gaya untuk mendapatkan vektor gaya lengkap.

## Latihan Mandiri

1. **Soal Mudah:** Hitung panjang dari vektor berikut:
   - **a** = (9, 12)
   - **b** = (−7, 24)
   - **c** = (1, 1)
   - **d** = (−5, 0)

2. **Soal Menengah:** Tentukan vektor satuan dari:
   - **p** = (3, 4)
   - **q** = (8, −6)
   - **r** = (−1, 0)
   - Verifikasi bahwa panjang setiap vektor satuan yang kamu dapat adalah 1.

3. **Soal HOTS:** Diketahui **u** = (8, 6) dan **v** = (−3, 4).
   - Tentukan panjang **u** + **v** dan bandingkan dengan |**u**| + |**v**|.
   - Apakah ketaksamaan segitiga terpenuhi?
   - Tentukan vektor satuan dari **u** dan **v**. Berapa dot product kedua vektor satuan ini?

4. **Soal Aplikasi:** Sebuah pesawat terbang dengan kecepatan 500 km/jam ke arah 30° dari utara ke timur (artinya 30° dari sumbu-y ke sumbu-x).
   - Nyatakan kecepatan dalam komponen (timur = x, utara = y).
   - Tentukan vektor satuan arah terbang pesawat.
   - Berapa kecepatan pesawat ke arah timur? (dalam km/jam)

## Kunci Jawaban

1. |**a**| = √(81+144) = √225 = **15**. |**b**| = √(49+576) = √625 = **25**. |**c**| = √(1+1) = **√2**. |**d**| = √(25+0) = **5**.

2. êₚ = (3/5, 4/5) = **(0,6 ; 0,8)** — |êₚ| = √(0,36+0,64) = 1 ✓. ê_q = (8/10, −6/10) = **(0,8 ; −0,6)** — |ê_q| = √(0,64+0,36) = 1 ✓. ê_r = (−1, 0) — panjangnya sudah 1 ✓.

3. **u** + **v** = (5, 10). |**u**+**v**| = √(25+100) = √125 = 5√3 ≈ 8,66. |**u**| = 10, |**v**| = 5, jumlah = 15. 8,66 ≤ 15 ✓ — ketaksamaan segitiga terpenuhi. ê_u = (0,8 ; 0,6). ê_v = (−0,6 ; 0,8). Dot = 0,8×(−0,6)+0,6×0,8 = −0,48+0,48 = **0** — keduanya tegak lurus!

4. Arah 30° dari utara: komponen timur (x) = 500×sin 30° = 500×0,5 = 250 km/jam. Komponen utara (y) = 500×cos 30° = 500×√3/2 = 250√3 ≈ 433 km/jam. **v** = (250, 250√3). Vektor satuan: (sin 30°, cos 30°) = (0,5 ; √3/2) ≈ (0,5 ; 0,866). Kecepatan ke timur = **250 km/jam**.

## Rangkuman

- **Panjang vektor** **a** = (a₁, a₂) adalah |**a**| = √(a₁² + a₂²) — diperoleh dari Teorema Pythagoras. Panjang selalu ≥ 0 dan |k·**a**| = |k|·|**a**|.
- **Vektor satuan** ê = **a**/|**a**| adalah vektor searah dengan **a** yang panjangnya tepat 1. Ia adalah "arah murni" — besar dan arah sudah dipisahkan.
- **Vektor basis** **î** = (1, 0) dan **ĵ** = (0, 1) adalah vektor satuan standar. Setiap vektor bisa ditulis sebagai **a** = a₁**î** + a₂**ĵ**.
- **Ketaksamaan segitiga:** |**a** + **b**| ≤ |**a**| + |**b**| — resultan tidak pernah melebihi jumlah panjang.
- **Jarak dua titik** = |AB⃗| = √((x₂−x₁)² + (y₂−y₁)²) — langsung dari rumus panjang vektor.
