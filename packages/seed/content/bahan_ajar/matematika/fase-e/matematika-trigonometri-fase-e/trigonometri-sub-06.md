---
source_slug: matematika-trigonometri-fase-e
part: 6
part_title: Aturan Cosinus sebagai Perluasan Pythagoras
label: "Matematika - Trigonometri (Fase E) — Bahan Ajar · Bag. 6: Aturan Cosinus sebagai Perluasan Pythagoras"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Trigonometri
difficulty: Menantang (HOTS)
---

## Tujuan Bagian

Aturan cosinus adalah rahasia tersembunyi di balik segitiga sembarang. Bila aturan sinus adalah tentang sudut, aturan cosinus adalah tentang hubungan sisi dan sudut yang diapit. Bagian ini mengajarkan mengapa aturan cosinus adalah **perluasan Pythagoras** untuk segitiga bukan siku-siku. Setelah selesai, kamu bakal bisa:
- Menurunkan aturan cosinus dari Pythagoras dan proyeksi.
- Memahami **mengapa** Pythagoras adalah kasus khusus aturan cosinus (saat sudut = 90°).
- Menentukan kapan pakai aturan cosinus versus aturan sinus.
- Menyelesaikan segitiga dengan kasus SAS (dua sisi dan sudut apit) dan SSS (tiga sisi).
- Menggunakan aturan cosinus untuk mencari sudut segitiga jika semua sisi diketahui.

## Konsep Mendalam

### Penurunan Aturan Cosinus dari Proyeksi

Bayangkan segitiga ABC dengan sisi a, b, c, di mana sudut C adalah sudut yang diapit sisi a dan b.

**Langkah 1: Buat garis tinggi dari A ke sisi BC.**

Tarik garis tegak lurus dari titik A ke garis BC, menyentuh BC di titik D. Panjang garis tinggi ini adalah h.

Segitiga BDC adalah segitiga siku-siku dengan sudut siku-siku di D.

**Langkah 2: Nyatakan BD dan AD dalam fungsi trigonometri.**

Dari sudut C di segitiga ABD (atau ACD, tergantung posisi D):
- Jika D berada antara B dan C (sudut C lancip):
  - AD = b · sin C (sisi depan relatif sudut C pada segitiga ACD)
  - CD = b · cos C (sisi samping relatif sudut C pada segitiga ACD)
  - BD = a − CD = a − b · cos C

**Langkah 3: Gunakan Pythagoras pada segitiga ABD.**

$$AB^2 = AD^2 + BD^2$$

$$c^2 = (b \sin C)^2 + (a - b \cos C)^2$$

**Langkah 4: Ekspansi dan sederhanakan.**

$$c^2 = b^2 \sin^2 C + a^2 - 2ab \cos C + b^2 \cos^2 C$$

$$c^2 = b^2 (\sin^2 C + \cos^2 C) + a^2 - 2ab \cos C$$

$$c^2 = b^2 · 1 + a^2 - 2ab \cos C$$

**Hasilnya: c² = a² + b² − 2ab cos C**

Ini adalah **aturan cosinus**.

### Mengapa Pythagoras adalah Kasus Khusus?

Sekarang, coba pakai aturan cosinus dengan C = 90°.

cos 90° = 0, jadi:

c² = a² + b² − 2ab · 0 = a² + b²

**Hasilnya: c² = a² + b²**

Persis **teorema Pythagoras**! Ini bukan kebetulan — aturan cosinus adalah generalisasi Pythagoras untuk segitiga bukan siku-siku.

**Interpretasi fisik:**
- Jika C = 90° (sudut siku-siku): tidak ada "koreksi", c² = a² + b².
- Jika C < 90° (sudut lancip): sisi c lebih **pendek** dari yang diprediksi Pythagoras. Koreksi: − 2ab cos C (negatif, mengurangi).
- Jika C > 90° (sudut tumpul): sisi c lebih **panjang** dari yang diprediksi Pythagoras. Koreksi: − 2ab cos C (positif karena cos tumpul negatif, jadi − × negatif = positif, menambah).

### Menentukan Sudut Jika Semua Sisi Diketahui

Jika diketahui a, b, c, kita bisa menentukan sudut C dengan merumuskan kembali:

$$c^2 = a^2 + b^2 - 2ab \cos C$$

$$2ab \cos C = a^2 + b^2 - c^2$$

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab}$$

Dari nilai cos C, kita cari C menggunakan arccos.

Demikian pula untuk sudut lain:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc}$$

$$\cos B = \frac{a^2 + c^2 - b^2}{2ac}$$

Formula ini sangat berguna untuk kasus SSS (tiga sisi diketahui).

## Contoh Bertingkat

### Contoh 1 (Mudah): Kasus SAS — Cari Sisi Ketiga

Segitiga ABC dengan sisi a = 8 cm, sisi b = 10 cm, dan sudut C = 60°. Tentukan sisi c.

*Pembahasan:*

Gunakan aturan cosinus: c² = a² + b² − 2ab cos C

c² = 8² + 10² − 2 · 8 · 10 · cos 60°

c² = 64 + 100 − 160 · ½

c² = 164 − 80 = 84

c = √84 = 2√21 ≈ **9,17 cm**

### Contoh 2 (Menengah): Kasus SSS — Cari Sudut

Segitiga ABC dengan sisi a = 5 cm, sisi b = 7 cm, sisi c = 8 cm. Tentukan sudut A.

*Pembahasan:*

Gunakan rumus cos A:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{7^2 + 8^2 - 5^2}{2 · 7 · 8}$$

$$\cos A = \frac{49 + 64 - 25}{112} = \frac{88}{112} = \frac{11}{14}$$

$$A = \arccos\left(\frac{11}{14}\right) ≈ \arccos(0,786) ≈ **38,2°**$$

Verifikasi: sudut A adalah sudut terkecil (berhadapan sisi terkecil a = 5). Hasil ≈ 38° masuk akal.

### Contoh 3 (Menantang — HOTS): Analisis Jenis Sudut Tanpa Menghitung

Segitiga dengan sisi a = 3, b = 4, c = 6. Tanpa menghitung, jelaskan apakah sudut C (berhadapan sisi c) adalah lancip, siku-siku, atau tumpul.

*Pembahasan:*

Gunakan aturan cosinus: c² = a² + b² − 2ab cos C

Rearrange: 2ab cos C = a² + b² − c²

Sekarang, bandingkan c² dengan a² + b²:
- c² = 36
- a² + b² = 9 + 16 = 25

Karena c² > a² + b², berarti:

−2ab cos C = a² + b² − c² < 0

cos C < 0

**Sudut C adalah tumpul** (karena cos negatif).

Verifikasi: cos C = (9 + 16 − 36) / (2 · 3 · 4) = −11/24 ≈ −0,458, jadi C ≈ 117° (tumpul). ✓

**Prinsip umum:**
- Jika c² < a² + b²: sudut C lancip
- Jika c² = a² + b²: sudut C siku-siku (Pythagoras)
- Jika c² > a² + b²: sudut C tumpul

### Contoh 4 (HOTS): Aplikasi — Segitiga pada Peta

Dua kota A dan B berjarak 50 km. Seorang pembaca peta mengukur jarak A ke kota ketiga C sebagai 30 km, dan jarak B ke C sebagai 40 km. Tentukan sudut di kota A (∠CAB atau sudut A).

*Pembahasan:*

Diketahui:
- AB = c = 50 km (sisi di hadapan sudut C)
- AC = b = 30 km (sisi di hadapan sudut B)
- BC = a = 40 km (sisi di hadapan sudut A)

Cari sudut A menggunakan:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{30^2 + 50^2 - 40^2}{2 · 30 · 50}$$

$$\cos A = \frac{900 + 2500 - 1600}{3000} = \frac{1800}{3000} = \frac{3}{5} = 0,6$$

$$A = \arccos(0,6) ≈ 53,1°$$

**Sudut di kota A ≈ 53°**.

---

Catatan: Perhatikan bahwa 30² + 40² = 900 + 1600 = 2500 = 50². Ini berarti segitiga ABC adalah segitiga siku-siku dengan sudut siku-siku di **C** (bukan A). Verifikasi:

$$\cos C = \frac{30^2 + 40^2 - 50^2}{2 · 30 · 40} = \frac{2500 - 2500}{2400} = 0$$

C = 90° ✓

Jadi, segitiga ABC adalah segitiga 30-40-50 (kelipatan 3-4-5), yang merupakan **triple Pythagoras**. Aturan cosinus mendeteksinya dengan sempurna.

## Miskonsepsi Umum

**❌ "Aturan cosinus hanya berlaku untuk sudut tumpul."**
→ **✅** Salah. Aturan cosinus berlaku untuk **semua segitiga** — lancip, siku-siku, dan tumpul. Yang berubah hanyalah tanda cos C: positif untuk lancip, nol untuk siku-siku, negatif untuk tumpul.

**❌ "Pythagoras dan aturan cosinus adalah rumus berbeda yang tidak ada hubungannya."**
→ **✅** Salah besar. Aturan cosinus adalah perluasan Pythagoras. Saat sudut = 90°, aturan cosinus menjadi Pythagoras persis.

**❌ "Kalau diketahui tiga sisi, aku pakai aturan sinus untuk cari sudut."**
→ **✅** Tidak efisien. Untuk SSS, gunakan aturan cosinus: cos C = (a² + b² − c²) / (2ab). Aturan sinus lebih cocok untuk AAS atau ASA.

**❌ "c² = a² + b² − 2ab cos C berarti mengurangi dari Pythagoras karena ada cos."**
→ **✅** Interpretasi keliru. Rumus ini **adalah** Pythagoras yang diperluas. Tanda negatif di depan "2ab cos C" punya makna: jika cos C > 0 (sudut lancip), sisi c lebih pendek. Jika cos C < 0 (sudut tumpul), sisi c lebih panjang. Ini bukan "pengurangan sembarangan", tapi koreksi geometris.

**❌ "Kalau cos A positif, sudut A pasti lancip."**
→ **✅** Benar untuk sudut dalam segitiga (0° < A < 180°). Di rentang ini: 0° < A < 90° (lancip) berarti cos A > 0, dan 90° < A < 180° (tumpul) berarti cos A < 0.

## Koneksi & Aplikasi

**Koneksi ke bagian berikutnya:**
- Luas segitiga dapat juga dihitung dari tiga sisi menggunakan rumus Heron, yang berhubungan dengan aturan cosinus.
- Aturan sinus dan cosinus sering digunakan bersama untuk menyelesaikan segitiga kompleks.

**Aplikasi nyata:**
- **Teknik struktur**: menganalisis gaya pada truss segitiga — mengetahui ketiga sisi membantu menentukan sudut beban.
- **Navigasi**: menentukan posisi kapal/pesawat dari jarak ke tiga landmark.
- **Desain**: merancang frame, rangka, atau struktur yang stabil memerlukan analisis segitiga dengan aturan cosinus.
- **Fisika**: resultan vektor gaya — aturan cosinus digunakan untuk menghitung resultan ketika gaya membentuk sudut tertentu.

## Latihan Mandiri

1. Segitiga PQR dengan sisi p = 6 cm, q = 8 cm, dan sudut R = 50°. Tentukan sisi r.

2. Segitiga ABC dengan sisi a = 5, b = 6, c = 7. Tentukan ketiga sudut A, B, C.

3. Jelaskan (tanpa menghitung) apakah sudut C dalam segitiga dengan sisi a = 7, b = 8, c = 9 adalah lancip atau tumpul.

4. Dua kapal berlayar dari pelabuhan X. Kapal A menuju arah A dengan kecepatan 20 km/jam, kapal B menuju arah B dengan kecepatan 15 km/jam. Sudut antara arah A dan arah B adalah 60°. Setelah 1 jam, berapa jarak antara kedua kapal?

5. Buktikan bahwa pada segitiga ABC, jika c² = a² + b², maka sudut C = 90° (Pythagoras kebalikan).

## Kunci Jawaban

1. 
   - Gunakan aturan cosinus: r² = p² + q² − 2pq cos R
   - r² = 6² + 8² − 2 · 6 · 8 · cos 50°
   - r² = 36 + 64 − 96 · cos 50°
   - Dengan cos 50° ≈ 0,643:
   - r² ≈ 100 − 61,7 ≈ 38,3
   - **r ≈ 6,18 cm**

2. 
   - Cari sudut A:
   - $$\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{36 + 49 - 25}{2 · 6 · 7} = \frac{60}{84} = \frac{5}{7} ≈ 0,714$$
   - **A ≈ 44,4°**
   
   - Cari sudut B:
   - $$\cos B = \frac{a^2 + c^2 - b^2}{2ac} = \frac{25 + 49 - 36}{2 · 5 · 7} = \frac{38}{70} = \frac{19}{35} ≈ 0,543$$
   - **B ≈ 57,1°**
   
   - Cari sudut C:
   - C = 180° − 44,4° − 57,1° = **78,5°**
   
   - Atau verifikasi dengan rumus:
   - $$\cos C = \frac{a^2 + b^2 - c^2}{2ab} = \frac{25 + 36 - 49}{2 · 5 · 6} = \frac{12}{60} = \frac{1}{5} = 0,2$$
   - **C ≈ 78,5°** ✓

3. 
   - Bandingkan c² dengan a² + b²:
   - c² = 81
   - a² + b² = 49 + 64 = 113
   - Karena c² < a² + b², sudut C adalah **lancip**.

4. 
   - Kapal A setelah 1 jam: jarak dari X adalah 20 km.
   - Kapal B setelah 1 jam: jarak dari X adalah 15 km.
   - Sudut antara arah mereka adalah 60°.
   - Jarak antara kedua kapal menggunakan aturan cosinus dengan a = 20, b = 15, C = 60°:
   - $$c^2 = 20^2 + 15^2 - 2 · 20 · 15 · \cos 60°$$
   - $$c^2 = 400 + 225 - 600 · ½ = 625 - 300 = 325$$
   - $$c = √325 = 5√13 ≈ 18,0 \text{ km}$$
   - **Jarak antara kedua kapal ≈ 18 km**

5. 
   - Diketahui c² = a² + b²
   - Dari aturan cosinus: c² = a² + b² − 2ab cos C
   - Substitusi c² = a² + b²:
   - a² + b² = a² + b² − 2ab cos C
   - 0 = −2ab cos C
   - cos C = 0 (karena a, b ≠ 0)
   - C = 90° ✓

## Rangkuman

- **Aturan cosinus**: c² = a² + b² − 2ab cos C. Ini adalah perluasan Pythagoras yang berlaku untuk **semua segitiga**.
- **Diturunkan dari proyeksi**: membuat garis tinggi, menggunakan sin dan cos untuk proyeksi, lalu Pythagoras pada segitiga siku-siku yang terbentuk.
- **Pythagoras adalah kasus khusus**: saat C = 90°, cos C = 0, sehingga c² = a² + b² persis.
- **Kapan pakai**: SAS (dua sisi dan sudut apit) dan SSS (tiga sisi). Untuk SSS, gunakan cos A = (b² + c² − a²) / (2bc) untuk mencari sudut.
- **Interpretasi**: c² > a² + b² ⇒ C tumpul, c² = a² + b² ⇒ C siku-siku, c² < a² + b² ⇒ C lancip.
- **Dual dengan aturan sinus**: keduanya punya peran berbeda. Sinus untuk AAS/ASA, cosinus untuk SAS/SSS.
- **Aplikasi real**: teknik struktur, navigasi, desain, analisis vektor fisika — semuanya memakai aturan cosinus untuk menghitung sisi atau sudut segitiga sembarang.
