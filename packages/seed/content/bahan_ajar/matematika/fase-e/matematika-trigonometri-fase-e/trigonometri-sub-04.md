---
source_slug: matematika-trigonometri-fase-e
part: 4
part_title: Identitas Trigonometri dan Pembuktian
label: "Matematika - Trigonometri (Fase E) — Bahan Ajar · Bag. 4: Identitas Trigonometri dan Pembuktian"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Trigonometri
difficulty: Menantang (HOTS)
---

## Tujuan Bagian

Identitas trigonometri bukan sekadar daftar rumus untuk hafalan. Mereka adalah hubungan geometri yang mendalam, dan menguasainya membuka jalan ke aljabar trigonometri yang canggih. Setelah selesai, kamu bakal bisa:
- Menurunkan identitas dasar dari teorema Pythagoras dan lingkaran satuan, memahami "mengapa" bukan hanya "apa".
- Membuktikan identitas trigonometri menggunakan manipulasi aljabar yang logis dan elegan.
- Menggunakan identitas untuk menyederhanakan ekspresi kompleks dan menyelesaikan persamaan.
- Mengenali kesalahan umum (sin θ + cos θ = 1, dll) dan menjelaskan mengapa itu salah.

## Konsep Mendalam

### Identitas Pythagoras: Asal-usulnya

Teorema Pythagoras menyatakan: pada segitiga siku-siku dengan sisi a, b, dan hipotenusa c, berlaku a² + b² = c².

Sekarang, terapkan pada lingkaran satuan dengan jari-jari r = 1. Titik di lingkaran berkoordinat (x, y). Dari pusat ke titik itu adalah hipotenusa dengan panjang 1. Kedua "sisi" adalah x dan y.

Dengan Pythagoras: x² + y² = 1²

Karena x = cos θ dan y = sin θ:

**sin² θ + cos² θ = 1**

Ini bukan hafalan — ini adalah **Pythagoras pada lingkaran**. Identitas ini berlaku untuk **semua sudut θ**, tidak hanya sudut lancip.

### Identitas Turunan dari Pythagoras

Dari sin² θ + cos² θ = 1, kita bisa menurunkan dua identitas tambahan dengan manipulasi aljabar sederhana.

**Identitas 1: Bagi kedua ruas dengan cos² θ**

$$\frac{\sin^2 \theta}{\cos^2 \theta} + \frac{\cos^2 \theta}{\cos^2 \theta} = \frac{1}{\cos^2 \theta}$$

$$\tan^2 \theta + 1 = \sec^2 \theta$$

Atau sering ditulis: **1 + tan² θ = sec² θ**

(Syarat: cos θ ≠ 0, atau θ ≠ 90°, 270°, dst.)

**Identitas 2: Bagi kedua ruas dengan sin² θ**

$$\frac{\sin^2 \theta}{\sin^2 \theta} + \frac{\cos^2 \theta}{\sin^2 \theta} = \frac{1}{\sin^2 \theta}$$

$$1 + \cot^2 \theta = \csc^2 \theta$$

(Syarat: sin θ ≠ 0, atau θ ≠ 0°, 180°, 360°, dst.)

### Hubungan Dasar: tan, cot, dan Keterkaitan

Dari definisi:
- **tan θ = sin θ / cos θ**
- **cot θ = cos θ / sin θ = 1 / tan θ**
- **sec θ = 1 / cos θ**
- **csc θ = 1 / sin θ**

Keempat hubungan ini bukan identitas terpisah — mereka adalah **definisi** perbandingan turunan. Pahami ini: jika kamu tahu sin dan cos, kamu bisa langsung cari tan, cot, sec, csc tanpa tabel.

### Kapan Identitas Berlaku?

Sangat penting: **identitas berlaku untuk SEMUA nilai sudut yang membuat penyebut tidak nol**.

- **sin² θ + cos² θ = 1** — berlaku untuk θ apa pun.
- **1 + tan² θ = sec² θ** — berlaku jika cos θ ≠ 0 (θ ≠ 90° + n·180°).
- **1 + cot² θ = csc² θ** — berlaku jika sin θ ≠ 0 (θ ≠ n·180°).
- **tan θ = sin θ / cos θ** — berlaku jika cos θ ≠ 0.

Jangan asal pakai identitas tanpa memeriksa syarat berlakunya.

## Contoh Bertingkat

### Contoh 1 (Mudah): Aplikasi Identitas Pythagoras

Diketahui sin θ = ¾. Hitung cos θ dan tan θ, dengan asumsi θ sudut lancip.

*Pembahasan:*

Gunakan sin² θ + cos² θ = 1.

sin² θ = (¾)² = 9/16

cos² θ = 1 − 9/16 = 7/16

cos θ = ±√(7/16) = ±√7/4

Karena θ sudut lancip (sin > 0 dan cos > 0), ambil nilai positif: **cos θ = √7/4** (atau dapat ditulis ¼√7).

tan θ = sin θ / cos θ = (¾) / (√7/4) = (¾) · (4/√7) = 3/√7 = **3√7/7** (rasionalkan).

Verifikasi tan² θ + 1 = sec² θ:
- tan² θ = 9/7, sec² θ = 1/cos² θ = 16/7
- 9/7 + 1 = 9/7 + 7/7 = 16/7 ✓

### Contoh 2 (Menengah): Pembuktian Identitas

Buktikan bahwa: **sin θ · csc θ − cos² θ = sin² θ**

*Pembahasan:*

Langkah 1: Sederhanakan sisi kiri.
sin θ · csc θ − cos² θ
= sin θ · (1/sin θ) − cos² θ (definisi csc)
= 1 − cos² θ (pembatalan sin θ)

Langkah 2: Gunakan identitas Pythagoras.
= sin² θ (karena sin² θ + cos² θ = 1 → 1 − cos² θ = sin² θ)

Terbukti: LHS = RHS. ✓

**Kunci:** Selalu sederhanakan atau transformasi salah satu sisi (biasanya sisi yang terlihat lebih kompleks) hingga sama dengan sisi lain.

### Contoh 3 (Menantang — HOTS): Pembuktian Identitas Kompleks

Buktikan: **$$\frac{\sin^2 \theta - \cos^2 \theta}{\sin \theta - \cos \theta} = \sin \theta + \cos \theta$$** (asumsi sin θ ≠ cos θ)

*Pembahasan:*

Langkah 1: Faktorkan pembilang.
Ingat a² − b² = (a + b)(a − b). Jadi:
sin² θ − cos² θ = (sin θ + cos θ)(sin θ − cos θ)

Langkah 2: Substitusi ke pecahan.
$$\frac{(sin \theta + \cos \theta)(\sin \theta - \cos \theta)}{\sin \theta - \cos \theta}$$

Langkah 3: Batalkan faktor bersama (asumsi sin θ − cos θ ≠ 0).
$$= \sin \theta + \cos \theta$$

Terbukti: LHS = RHS. ✓

**Strategi:** Jika ada pecahan, coba faktorkan pembilang atau penyebut.

### Contoh 4 (HOTS): Aplikasi dalam Persamaan

Selesaikan persamaan: **2 sin² θ + 3 cos θ = 3** untuk 0° ≤ θ < 360°.

*Pembahasan:*

Langkah 1: Gunakan identitas sin² θ = 1 − cos² θ.
2(1 − cos² θ) + 3 cos θ = 3
2 − 2 cos² θ + 3 cos θ = 3
−2 cos² θ + 3 cos θ − 1 = 0
2 cos² θ − 3 cos θ + 1 = 0 (kalikan −1)

Langkah 2: Faktorkan (anggap cos θ = x).
2x² − 3x + 1 = 0
(2x − 1)(x − 1) = 0
x = ½ atau x = 1

Langkah 3: Substitusi kembali cos θ.
- cos θ = ½ → θ = 60° atau θ = 300° (di [0°, 360°))
- cos θ = 1 → θ = 0° atau θ = 360° (360° di luar rentang [0°, 360°))

Jadi: **θ = 0°, 60°, 300°**

Verifikasi (ambil θ = 60°):
- 2 sin² 60° + 3 cos 60° = 2 · (½√3)² + 3 · ½ = 2 · ¾ + 3/2 = 3/2 + 3/2 = 3 ✓

## Miskonsepsi Umum

**❌ "sin θ + cos θ = 1 adalah identitas."**
→ **✅** Salah! Identitas yang benar adalah sin² θ + cos² θ = 1 (kuadrat). Nilai sin θ + cos θ berubah sesuai θ. Contoh: sin 0° + cos 0° = 0 + 1 = 1, tapi sin 45° + cos 45° = ½√2 + ½√2 = √2 ≈ 1,414 ≠ 1. Jangan campur hitung tanpa kuadrat dengan identitas Pythagoras.

**❌ "1 + tan² θ = sec² θ berlaku untuk semua θ."**
→ **✅** Sebagian benar. Identitas ini berlaku **jika cos θ ≠ 0**. Pada θ = 90° atau 270°, cos θ = 0, sehingga tan dan sec tidak terdefinisi — identitas tidak berlaku. Selalu periksa syarat berlaku identitas sebelum pakai.

**❌ "Pembuktian identitas bisa dimulai dari kedua sisi sekaligus."**
→ **✅** Tidak. Dalam pembuktian formal, transformasikan **satu sisi** (biasanya yang terlihat kompleks) hingga menjadi sisi lain. Dimulai dari kedua sisi sekaligus bisa membuat lingkaran logika (mengasumsikan apa yang ingin dibuktikan). Strategi terbaik: pilih sisi, sederhanakan, transformasikan, sampai sama dengan sisi lain.

**❌ "tan θ · cot θ = 1, jadi identitas ini mengatakan tan dan cot saling pembatal."**
→ **✅** Benar, tapi pahami alasannya: tan θ · cot θ = (sin θ / cos θ) · (cos θ / sin θ) = (sin θ · cos θ) / (cos θ · sin θ) = 1. Bukan "kebetulan pembatal", melainkan dari definisi — mereka adalah perbandingan terbalik.

**❌ "Identitas sin² θ + cos² θ = 1 hanya berlaku untuk sudut lancip."**
→ **✅** Salah. Identitas berlaku untuk **semua sudut θ**. Buktinya: pada lingkaran satuan, setiap titik (cos θ, sin θ) memenuhi x² + y² = 1, terlepas dari di kuadran mana titik itu berada. Jadi: sin² 135° + cos² 135° = 1, sin² 210° + cos² 210° = 1, dst.

## Koneksi & Aplikasi

**Koneksi ke bagian berikutnya:**
- Identitas dipakai untuk menyederhanakan ekspresi di aturan sinus dan cosinus.
- Pembuktian identitas mengasah kemampuan aljabar yang diperlukan untuk menyelesaikan persamaan trigonometri.
- Aplikasi identitas pada persamaan (Contoh 4) adalah prototipe dari penyelesaian persamaan trigonometri lebih lanjut.

**Aplikasi nyata:**
- **Fisika gelombang**: osilasi simpel harmonik dinyatakan sin² ωt + cos² ωt = 1 (energi kinetik + potensial konstan).
- **Teknik elektro**: daya AC dinyatakan melalui identitas cos(a − b) dan sin(a + b) untuk analisis fase.
- **Grafika komputer**: transformasi rotasi dan proyeksi menggunakan identitas trigonometri untuk efisiensi komputasi.
- **Navigasi presisi**: koreksi satelit GPS menggunakan identitas untuk perhitungan koordinat.

## Latihan Mandiri

1. Buktikan identitas: **tan² θ + 1 = sec² θ** mulai dari identitas Pythagoras sin² θ + cos² θ = 1.

2. Sederhanakan ekspresi: **$$\frac{\sin \theta \cos \theta}{\sin^2 \theta - \cos^2 \theta}$$** menjadi bentuk paling sederhana.

3. Diketahui cos θ = ⅖. Hitung sin θ, tan θ, sec θ, dan csc θ (asumsi θ kuadran I).

4. Buktikan: **$$\frac{1 - \sin^2 θ}{\cos^2 θ} = 1$$**. (Hint: gunakan identitas Pythagoras di pembilang.)

5. Selesaikan persamaan: **sin² θ − 2 sin θ − 3 = 0** untuk 0° ≤ θ < 360°. (Hint: faktorkan seperti persamaan kuadrat.)

## Kunci Jawaban

1. 
   - Mulai dari: sin² θ + cos² θ = 1
   - Bagi kedua ruas dengan cos² θ:
   - (sin² θ / cos² θ) + (cos² θ / cos² θ) = 1 / cos² θ
   - tan² θ + 1 = sec² θ ✓

2. 
   - Gunakan identitas sin² θ − cos² θ = (sin θ + cos θ)(sin θ − cos θ):
   - Penyebut = (sin θ + cos θ)(sin θ − cos θ)
   - Pecahan menjadi: $$\frac{\sin \theta \cos \theta}{(sin \theta + cos \theta)(sin \theta - cos \theta)}$$
   - Tidak bisa disederhanakan lebih lanjut tanpa informasi tambahan. Tapi jika soal maksudnya:
   - $$\frac{\sin \theta \cos \theta}{\sin^2 \theta - \cos^2 \theta} = \frac{\sin \theta \cos \theta}{(\sin \theta + \cos \theta)(\sin \theta - \cos \theta)}$$

3. 
   - sin² θ + cos² θ = 1 → sin² θ = 1 − (⅖)² = 1 − 4/25 = 21/25
   - **sin θ = √(21/25) = √21/5** (kuadran I, positif)
   - **tan θ = sin θ / cos θ = (√21/5) / (⅖) = (√21/5) · (5/2) = √21/2**
   - **sec θ = 1 / cos θ = 1 / (2/5) = 5/2**
   - **csc θ = 1 / sin θ = 1 / (√21/5) = 5/√21 = 5√21/21**

4. 
   - Pembilang: 1 − sin² θ = cos² θ (dari identitas Pythagoras)
   - Pecahan menjadi: (cos² θ) / (cos² θ) = **1** ✓

5. 
   - Anggap sin θ = x. Maka: x² − 2x − 3 = 0
   - Faktorkan: (x − 3)(x + 1) = 0
   - x = 3 atau x = −1
   - sin θ = 3 — tidak mungkin (sin max = 1)
   - sin θ = −1 → θ = **270°** (di [0°, 360°))
   - Jadi: **θ = 270°**
   - Verifikasi: sin² 270° − 2 sin 270° − 3 = (−1)² − 2(−1) − 3 = 1 + 2 − 3 = 0 ✓

## Rangkuman

- **Identitas Pythagoras** sin² θ + cos² θ = 1 berasal dari Pythagoras pada lingkaran satuan, berlaku untuk **semua sudut θ**.
- **Identitas turunan** (1 + tan² θ = sec², 1 + cot² θ = csc²) diperoleh dengan membagi identitas Pythagoras, tapi punya syarat berlaku (penyebut ≠ 0).
- **Hubungan dasar** (tan = sin/cos, csc = 1/sin, dll) adalah definisi, bukan identitas — gunakan untuk transformasi dan penyederhanaan.
- **Pembuktian identitas** memerlukan transformasi sistematis satu sisi hingga sama dengan sisi lain, bukan sebaliknya. Faktorisasi dan substitusi adalah alat utama.
- **Aplikasi pada persamaan** — gunakan identitas untuk mengganti variabel (misal sin θ dengan √(1 − cos² θ)) sehingga persamaan menjadi bentuk standar (kuadrat, linear, dll) yang lebih mudah diselesaikan.
- **Jangan hanya hafal, pahami alasan** — setiap identitas punya makna geometri atau aljabar. Ini membuat aplikasi menjadi intuitif dan mengurangi kesalahan.
