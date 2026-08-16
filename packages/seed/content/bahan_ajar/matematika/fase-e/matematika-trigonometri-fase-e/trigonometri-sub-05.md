---
source_slug: matematika-trigonometri-fase-e
part: 5
part_title: Aturan Sinus dan Aplikasinya pada Segitiga Sembarang
label: "Matematika - Trigonometri (Fase E) — Bahan Ajar · Bag. 5: Aturan Sinus dan Aplikasinya pada Segitiga Sembarang"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Trigonometri
difficulty: Menantang (HOTS)
---

## Tujuan Bagian

Sejauh ini segitiga yang kita pelajari adalah siku-siku. Tapi dunia nyata penuh segitiga sembarang — dan untuk menyelesaikannya, kita perlu **aturan sinus**. Bagian ini akan membawamu melampaui segitiga siku-siku. Setelah selesai, kamu bakal bisa:
- Menurunkan aturan sinus dari konsep luas segitiga dan lingkaran luar.
- Menentukan kapan pakai aturan sinus (kasus AAS, ASA, SSA).
- Menganalisis kasus SSA "ambigu" — mengapa satu informasi bisa menghasilkan 0, 1, atau 2 segitiga berbeda.
- Membedakan aturan sinus dari aturan cosinus, dan memilih yang tepat untuk setiap situasi.

## Konsep Mendalam

### Penurunan Aturan Sinus dari Luas Segitiga

Ingat rumus luas segitiga: **Luas = ½ · a · b · sin C**

Pada segitiga ABC dengan sisi a (berhadapan sudut A), sisi b (berhadapan sudut B), dan sisi c (berhadapan sudut C), kita bisa menulis luas dengan tiga cara berbeda:

- Luas = ½ · b · c · sin A
- Luas = ½ · a · c · sin B
- Luas = ½ · a · b · sin C

Karena ketiga ekspresi ini sama, kita punya:

½ · b · c · sin A = ½ · a · c · sin B = ½ · a · b · sin C

Bagi semua dengan ½ dan sederhanakan:

b · c · sin A = a · c · sin B = a · b · sin C

Bagi masing-masing dengan a·b·c:

**$$\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}$$**

Atau (sering ditulis dengan membalik):

**$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$**

Ini adalah **aturan sinus**. Ia menyatakan: rasio panjang sisi dengan sinus sudut di hadapannya **selalu sama** untuk setiap sisi dalam satu segitiga.

### Intuisi Geometri: Lingkaran Luar

Ada intuisi geometris yang lebih dalam. Pada setiap segitiga ABC, ada lingkaran unik yang melewati ketiga titik A, B, C — disebut **lingkaran luar**.

Jari-jari lingkaran luar dinyatakan dengan **R**. Ternyata (ini adalah teorema terkenal):

**$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$$**

Jadi, aturan sinus memberitahu kita bahwa rasio sisi dengan sinus sudut di hadapannya **adalah diameter lingkaran luar segitiga**.

Ini bukan sekadar aljabar — ini adalah koneksi mendalam antara segitiga, sinus, dan lingkaran.

### Kapan Pakai Aturan Sinus?

Gunakan aturan sinus dalam kasus-kasus berikut:

**1. AAS (Angle-Angle-Side) — Dua sudut dan satu sisi:**
Diketahui sudut A, sudut B, dan sisi a (atau sisi lain). Langsung cari sudut ketiga (C = 180° − A − B), lalu pakai aturan sinus.

**2. ASA (Angle-Side-Angle) — Sudut, sisi, sudut:**
Diketahui sudut A, sisi b, dan sudut C. Cari sudut B, lalu sisi lain dengan aturan sinus.

**3. SSA (Side-Side-Angle) — Dua sisi dan satu sudut (HATI-HATI):**
Diketahui sisi a, sisi b, dan sudut A. Kasus ini **ambigu** — bisa 0, 1, atau 2 solusi. Lihat bagian berikutnya.

### Kasus Ambigu (SSA) — Mengapa Satu Informasi Bisa Banyak Segitiga?

Misalkan kita diketahui: sisi a, sisi b, dan sudut A (yang berhadapan sisi a).

Langkah 1: Pakai aturan sinus untuk cari sudut B.

$$\sin B = \frac{b \sin A}{a}$$

Langkah 2: **Masalah muncul di sini.**

Jika nilai (b sin A / a) > 1, **tidak ada solusi** (sin tidak bisa > 1).

Jika nilai (b sin A / a) ≤ 1, ada **dua kemungkinan sudut**:
- B₁ = arcsin(b sin A / a) [sudut lancip]
- B₂ = 180° − arcsin(b sin A / a) [sudut tumpul]

**Kapan kedua solusi valid?**

Solusi B₁ valid jika: A + B₁ < 180° (agar ada ruang untuk C).
Solusi B₂ valid jika: A + B₂ < 180° (agar ada ruang untuk C) **DAN B₂ > B₁** (agar benar-benar ada dua segitiga berbeda).

Contoh konkret:
- Jika a = 3, b = 4, A = 30°:
  - sin B = (4 · sin 30°) / 3 = (4 · ½) / 3 = 2/3 ≈ 0,667
  - B₁ ≈ 41,8°, B₂ ≈ 138,2°
  - Cek: 30° + 41,8° = 71,8° < 180° ✓, 30° + 138,2° = 168,2° < 180° ✓
  - **Kedua solusi valid** — dua segitiga berbeda bisa dibentuk!

- Jika a = 3, b = 4, A = 120°:
  - sin B = (4 · sin 120°) / 3 = (4 · ½√3) / 3 = 2√3/3 ≈ 1,155 > 1
  - **Tidak ada solusi** — tidak bisa membentuk segitiga.

Ini adalah keindahan dan jebakan SSA — satu "informasi" yang terlihat lengkap bisa menghasilkan 0, 1, atau 2 segitiga berbeda.

## Contoh Bertingkat

### Contoh 1 (Mudah): Kasus AAS

Segitiga ABC dengan sudut A = 40°, sudut B = 70°, dan sisi a = 10 cm. Tentukan sisi b.

*Pembahasan:*

Langkah 1: Cari sudut C.
C = 180° − 40° − 70° = **70°**

Langkah 2: Pakai aturan sinus.
$$\frac{a}{\sin A} = \frac{b}{\sin B}$$

$$\frac{10}{\sin 40°} = \frac{b}{\sin 70°}$$

$$b = 10 \cdot \frac{\sin 70°}{\sin 40°}$$

Dengan sin 70° ≈ 0,940 dan sin 40° ≈ 0,643:

$$b ≈ 10 \cdot \frac{0,940}{0,643} ≈ 14,62 \text{ cm}$$

Atau **b ≈ 14,6 cm** (pembulatan).

### Contoh 2 (Menengah): Kasus ASA

Segitiga ABC dengan sudut A = 50°, sisi b = 12 cm, dan sudut C = 80°. Tentukan sisi a.

*Pembahasan:*

Langkah 1: Cari sudut B.
B = 180° − 50° − 80° = **50°**

Amati: sudut A = sudut B = 50°, jadi segitiga ini **isosceles** (sama kaki), dengan sisi a = sisi b = 12 cm. Verifikasi dengan aturan sinus:

Langkah 2: Pakai aturan sinus.
$$\frac{a}{\sin A} = \frac{b}{\sin B}$$

$$\frac{a}{\sin 50°} = \frac{12}{\sin 50°}$$

$$a = 12 \text{ cm}$$

Hasil: **a = 12 cm**.

### Contoh 3 (Menantang — HOTS): Kasus SSA Ambigu

Segitiga ABC dengan sisi a = 5 cm, sisi b = 7 cm, dan sudut A = 35°. Tentukan sudut B. Ada berapa kemungkinan segitiga?

*Pembahasan:*

Langkah 1: Pakai aturan sinus untuk cari sin B.
$$\sin B = \frac{b \sin A}{a} = \frac{7 \sin 35°}{5}$$

Dengan sin 35° ≈ 0,574:

$$\sin B ≈ \frac{7 · 0,574}{5} ≈ \frac{4,018}{5} ≈ 0,804$$

Langkah 2: Cari dua kemungkinan sudut B.
- B₁ = arcsin(0,804) ≈ **53,5°**
- B₂ = 180° − 53,5° ≈ **126,5°**

Langkah 3: Cek validitas.
- Cek B₁: A + B₁ = 35° + 53,5° = 88,5° < 180°, jadi **B₁ valid**. Sudut C₁ = 180° − 88,5° = 91,5°.
- Cek B₂: A + B₂ = 35° + 126,5° = 161,5° < 180°, jadi **B₂ valid**. Sudut C₂ = 180° − 161,5° = 18,5°.

**Jawab: Ada 2 kemungkinan segitiga.**
- Segitiga 1: B = 53,5°, C = 91,5° (segitiga dengan sudut tumpul di C)
- Segitiga 2: B = 126,5°, C = 18,5° (segitiga dengan sudut tumpul di B)

### Contoh 4 (HOTS): Aplikasi di Dunia Nyata — Survei Jarak

Seorang surveyor ingin mengukur jarak antara dua titik A dan B yang dipisahkan oleh danau. Ia berdiri di titik C (di tepi danau) dan mengukur:
- Jarak CA = 100 m
- Jarak CB = 150 m
- Sudut ACB = 60°

Tentukan jarak AB menggunakan aturan cosinus (lanjutan dari aturan sinus).

*Pembahasan:*

(Catatan: soal ini sebetulnya lebih cocok untuk aturan cosinus bagian berikutnya, tapi bisa juga didekati melalui aturan sinus.)

Di sini kita tahu dua sisi (CA dan CB) dan sudut yang diapit (C). Ini adalah kasus SAS, yang cocok untuk aturan **cosinus** (bukan sinus). Tapi mari kita lihat arah aturan sinus:

Langkah 1: Gunakan aturan cosinus terlebih dahulu (untuk ilustrasi).
$$AB^2 = CA^2 + CB^2 − 2 · CA · CB · \cos C$$
$$AB^2 = 100^2 + 150^2 − 2 · 100 · 150 · \cos 60°$$
$$AB^2 = 10000 + 22500 − 30000 · ½$$
$$AB^2 = 32500 − 15000 = 17500$$
$$AB = √17500 ≈ 132,3 \text{ m}$$

Jadi, jarak A ke B **≈ 132 m**.

(Penjelasan lengkap aturan cosinus ada di bagian berikutnya.)

## Miskonsepsi Umum

**❌ "Aturan sinus bekerja untuk segitiga apa pun."**
→ **✅** Benar, tapi ada persyaratan penting: kamu harus mengetahui minimal **satu sudut dan sisi di hadapannya**. Jika hanya tahu tiga sisi (SSS), aturan sinus tidak langsung membantu — pakai aturan cosinus.

**❌ "Pada kasus SSA, selalu ada dua solusi segitiga."**
→ **✅** Salah. Kasus SSA bisa punya 0, 1, atau 2 solusi, tergantung nilai numeriknya. Harus cek syarat: (b sin A) / a ≤ 1, A + B < 180°, dll. Jangan asumsikan dua solusi tanpa verifikasi.

**❌ "Jika sin B = 0,6, maka B = 36,87° (satu-satunya)."**
→ **✅** Tidak dalam konteks segitiga umum. sin B = 0,6 bisa berarti B ≈ 36,87° atau B ≈ 143,13°. Dalam segitiga yang diketahui A, harus cek apakah kedua sudut B valid (A + B < 180°) atau hanya satu.

**❌ "Aturan sinus dan aturan cosinus tidak punya hubungan — pilih salah satu."**
→ **✅** Kedua aturan berkaitan erat. Aturan sinus cocok untuk AAS, ASA, SSA. Aturan cosinus cocok untuk SAS, SSS. Sering kita pakai keduanya bersamaan dalam soal gabung.

**❌ "'Sudut di hadapan sisi lebih besar' — jadi jika a < b, maka A < B."**
→ **✅** Benar, ini adalah teorema valid. Dalam segitiga, sisi yang lebih panjang selalu berhadapan sudut yang lebih besar. Ini berguna untuk memeriksa kelayakan solusi SSA: jika a < b, maka A < B, sehingga jika A ≥ 90°, pasti tidak ada solusi.

## Koneksi & Aplikasi

**Koneksi ke bagian berikutnya:**
- Aturan cosinus adalah "dual" aturan sinus, cocok untuk kasus berbeda (SAS, SSS).
- Kasus ambigu SSA menunjukkan pentingnya geometri — tidak semua informasi mencukupi untuk menentukan segitiga secara unik.
- Luas segitiga juga dapat dihitung menggunakan aturan sinus dan radius lingkaran luar.

**Aplikasi nyata:**
- **Navigasi kapal/pesawat**: menentukan posisi berdasarkan sudut dari dua stasiun darat.
- **Survei tanah**: mengukur jarak antar titik yang tidak bisa dijangkau langsung.
- **Astronomi**: mengukur jarak bintang menggunakan parallax (sudut pada dua posisi berbeda).
- **Desain struktur**: menganalisis beban pada truss segitiga menggunakan perbandingan sisi dan sudut.

## Latihan Mandiri

1. Segitiga ABC dengan sudut A = 50°, sudut B = 65°, dan sisi a = 8 cm. Tentukan sisi b dan c.

2. Segitiga PQR dengan sisi p = 6 cm, sisi q = 9 cm, dan sudut P = 40°. Tentukan sudut Q (ambigu?). Ada berapa solusi?

3. Dua orang berdiri di titik A dan B dengan jarak 50 m. Mereka melihat puncak menara di titik C dengan sudut: ∠CAB = 60°, ∠CBA = 75°. Tentukan tinggi menara jika garis lurus AB sejajar dengan tanah.

4. Jelaskan mengapa kasus SSA disebut "ambigu" dengan diagram atau deskripsi geometri.

5. Buktikan bahwa pada segitiga ABC, berlaku: **a/sin A = b/sin B** (turunkan dari rumus luas).

## Kunci Jawaban

1. 
   - C = 180° − 50° − 65° = 65°
   - $$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$
   - $$\frac{8}{\sin 50°} ≈ \frac{b}{\sin 65°}$$
   - Dengan sin 50° ≈ 0,766, sin 65° ≈ 0,906, sin 65° ≈ 0,906:
   - b ≈ 8 · (0,906/0,766) ≈ **9,46 cm**
   - c ≈ 8 · (0,906/0,766) ≈ **9,46 cm** (karena ∠B = ∠C, segitiga isosceles)

2. 
   - $$\sin Q = \frac{q \sin P}{p} = \frac{9 \sin 40°}{6} ≈ \frac{9 · 0,643}{6} ≈ 0,964$$
   - Q₁ ≈ 74,6°, Q₂ ≈ 105,4°
   - Cek: 40° + 74,6° = 114,6° < 180° ✓, 40° + 105,4° = 145,4° < 180° ✓
   - **Ada 2 solusi: Q ≈ 74,6° atau Q ≈ 105,4°**

3. 
   - ∠C = 180° − 60° − 75° = 45°
   - AB = 50 m
   - $$\frac{AB}{\sin C} = \frac{AC}{\sin B}$$
   - $$AC = \frac{50 \sin 75°}{\sin 45°} ≈ \frac{50 · 0,966}{0,707} ≈ 68,3 \text{ m}$$
   - Tinggi menara (jarak tegak lurus dari C ke garis AB):
   - $$h = AC \sin A = 68,3 \sin 60° ≈ 68,3 · 0,866 ≈ 59,2 \text{ m}$$
   - **Tinggi menara ≈ 59 m**

4. 
   - Kasus SSA ambigu karena: diketahui sisi a (tetap), sisi b (tetap), dan sudut A (tetap). Tapi titik C bisa berada di dua posisi berbeda yang memenuhi syarat ini.
   - Bayangkan: buat busur lingkaran berpusat A dengan jari-jari b (sisi AC). Tarik garis dari B membentuk sudut A tertentu. Garis ini bisa memotong busur di dua titik (dua solusi), satu titik (satu solusi), atau nol titik (tak ada solusi) — tergantung panjang b, panjang a, dan besar sudut A.

5. 
   - Luas ABC = ½ · b · c · sin A = ½ · a · c · sin B (dua cara menyatakan luas yang sama)
   - ½ · b · c · sin A = ½ · a · c · sin B
   - b · sin A = a · sin B (batalkan ½ dan c)
   - $$\frac{a}{\sin A} = \frac{b}{\sin B}$$ (pindahkan ruas) ✓

## Rangkuman

- **Aturan sinus** menyatakan: (a/sin A) = (b/sin B) = (c/sin C) = 2R (R = jari-jari lingkaran luar). Rasio sisi dengan sinus sudut di hadapannya selalu sama.
- **Diturunkan dari luas segitiga** yang dapat dinyatakan tiga cara, semuanya sama. Juga punya makna geometris: diameter lingkaran luar.
- **Kapan pakai:** kasus AAS (dua sudut, satu sisi), ASA (sudut-sisi-sudut), SSA (dengan hati-hati ambigu).
- **Kasus SSA ambigu:** satu informasi "sisi-sisi-sudut" bisa menghasilkan 0, 1, atau 2 segitiga. Harus cek (b sin A)/a ≤ 1 dan A + B < 180°.
- **Bukan pengganti aturan cosinus** — keduanya punya peran berbeda. Aturan sinus untuk ASA/AAS/SSA, aturan cosinus untuk SAS/SSS.
- **Aplikasi nyata:** navigasi, survei, astronomi — mengukur jarak atau sudut yang tidak bisa diakses langsung.
