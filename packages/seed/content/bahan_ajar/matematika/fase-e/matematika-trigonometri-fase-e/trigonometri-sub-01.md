---
source_slug: matematika-trigonometri-fase-e
part: 1
part_title: Perbandingan Trigonometri pada Segitiga Siku-siku
label: "Matematika - Trigonometri (Fase E) — Bahan Ajar · Bag. 1: Perbandingan Trigonometri pada Segitiga Siku-siku"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Trigonometri
difficulty: Sedang
---

## Tujuan Bagian

Bagian ini mengajak kamu menggali lebih dalam asal-usul perbandingan trigonometri, bukan sekadar menghafal rumus. Setelah selesai, kamu bakal bisa:
- Memahami **mengapa** kita mendefinisikan sin, cos, tan sebagai rasio-rasio tertentu — makna geometri dan aplikasinya.
- Menurunkan nilai sin, cos, tan untuk segitiga siku-siku spesifik tanpa perlu menghafal.
- Menjelaskan batas-batas nilai (sin dan cos selalu ≤ 1, tapi tan bisa berapa saja).
- Membedakan perbandingan resiprokal (csc, sec, cot) dan kapan kamu perlu memakainyanya.
- Menganalisis bagaimana perubahan sudut mempengaruhi rasio-rasio ini secara intuitif.

## Konsep Mendalam

### Mengapa Kita Butuh Perbandingan Trigonometri?

Bayangkan kamu arsitek yang perlu merancang atap rumah. Kamu tahu tinggi dinding (vertikal), tetapi kamu perlu menentukan panjang kayu atap yang miring sesuai dengan sudut kemiringan yang diinginkan. Bagaimana caranya? Kamu tidak bisa langsung mengukur — kamu hanya punya sudut dan satu sisi. Di sinilah trigonometri datang: ia memberikan jembatan untuk menghubungkan sudut dengan rasio sisi-sisi.

Pada segitiga siku-siku, sudut yang kita pilih (selain sudut 90°) menentukan **hubungan proposional** antara sisi-sisinya. Rasio ini konsisten — tidak peduli seberapa besar atau kecil segitiga, selama sudutnya sama, rasio sisinya akan identik. Inilah kekuatan trigonometri.

### Definisi dan Intuisi Setiap Perbandingan

Pada segitiga siku-siku, pilih salah satu sudut lancip dan beri nama **θ**. Terhadap sudut θ ini, ketiga sisi punya peran:

- **Sisi depan (de)**: berhadapan langsung dengan θ
- **Sisi samping (sa)**: berdekatan dengan θ, bukan sisi miring
- **Sisi miring (mi)**: sisi terpanjang

**Sinus (sin θ) = de / mi**

Intuisi: sin mengukur seberapa "jauh" sisi depan dibanding sisi miring. Semakin besar sudut θ, semakin besar rasio ini — karena sisi depan semakin mendominasi.

**Cosinus (cos θ) = sa / mi**

Intuisi: cos mengukur seberapa "dekat" sisi samping dengan sisi miring. Semakin besar sudut θ, semakin kecil rasio ini — karena sisi samping semakin kecil dibanding sisi miring.

**Tangen (tan θ) = de / sa**

Intuisi: tan adalah rasio "kemiringan" — seberapa tajam sudut θ jika kita lihat dari sisi samping. Tidak ada pembagi "sisi miring", jadi tan bisa nilainya sangat besar (ketika sa sangat kecil).

### Mengapa sin θ dan cos θ Selalu ≤ 1?

Di sini letak kedalaman yang sering terlewatkan. Pada segitiga siku-siku, sisi depan dan sisi samping SELALU lebih pendek dari sisi miring (karena teorema Pythagoras: de² + sa² = mi²). Akibatnya:
- de < mi, sehingga de/mi < 1 → **sin θ < 1 untuk θ lancip**
- sa < mi, sehingga sa/mi < 1 → **cos θ < 1 untuk θ lancip**

Hanya ketika θ = 90°, sisi depan = sisi miring, maka sin 90° = 1. Sebaliknya, cos 90° = 0 karena sisi samping = 0.

### Mengapa tan θ Bisa Besar Sekali?

Tangen **tidak** dibagi sisi miring, melainkan hanya dua kaki segitiga. Ketika θ mendekati 90°, sisi samping mendekati 0, sementara sisi depan mendekati sisi miring. Rasio de/sa menjadi sangat besar — tak terbatas. Ini sebabnya **tan 90° tidak terdefinisi**.

### Perbandingan Resiprokal

Setiap perbandingan punya "kebalikan":
- **csc θ = 1 / sin θ = mi / de** (cosecant — muncul dalam soal tertentu yang melibatkan pertumbuhan eksponensial atau osilasi)
- **sec θ = 1 / cos θ = mi / sa** (secant — sering di persamaan diferensial)
- **cot θ = 1 / tan θ = sa / de** (cotangent — gunakan ketika tan kecil, cot besar)

Ketiganya penting, terutama saat kamu belajar kalkulus dan analisis lebih lanjut.

## Contoh Bertingkat

### Contoh 1 (Mudah): Segitiga Siku-siku 3-4-5

Pada segitiga siku-siku dengan sisi depan = 3 cm, sisi samping = 4 cm. Tentukan sin θ, cos θ, tan θ, dan sisi miring.

*Pembahasan:*

Langkah 1: Cari sisi miring dengan Pythagoras.
mi = √(3² + 4²) = √(9 + 16) = √25 = **5 cm**

Langkah 2: Hitung perbandingan.
- sin θ = de/mi = 3/5 = **0,6**
- cos θ = sa/mi = 4/5 = **0,8**
- tan θ = de/sa = 3/4 = **0,75**

Amati: sin dan cos kedua-duanya < 1 (karena penyebut lebih besar), dan tan = 0,75 juga < 1 karena sisi depan < sisi samping.

### Contoh 2 (Menengah): Mencari Sisi dari Rasio Diketahui

Pada segitiga siku-siku, diketahui tan θ = 2/3 dan sisi samping = 9 cm. Tentukan sisi depan, sisi miring, sin θ, dan cos θ.

*Pembahasan:*

Langkah 1: Dari tan θ = de/sa, kita tahu de/sa = 2/3.

Dengan sa = 9, maka: de = (2/3) × 9 = **6 cm**

Langkah 2: Cari sisi miring.
mi = √(de² + sa²) = √(6² + 9²) = √(36 + 81) = √117 = **3√13 cm** ≈ 10,82 cm

Langkah 3: Hitung sin dan cos.
- sin θ = 6 / (3√13) = 2/√13 = **2√13 / 13** (rasionalkan)
- cos θ = 9 / (3√13) = 3/√13 = **3√13 / 13**

Perhatikan: kedua nilai < 1. Jika kita hitung sin² + cos² = (2/√13)² + (3/√13)² = 4/13 + 9/13 = 13/13 = 1. Identitas Pythagoras sudah terpenuhi!

### Contoh 3 (Menantang — HOTS): Analisis Perubahan Sudut dan Rasio

Perhatikan dua segitiga siku-siku berikut:
- Segitiga A: θ = 30°, sisi samping = 10 cm → sisi depan = ?
- Segitiga B: θ = 60°, sisi samping = 10 cm → sisi depan = ?

Tanpa menghitung nilai sudut istimewa dulu, jelaskan secara intuitif mengapa sisi depan segitiga B lebih besar dari segitiga A, meski sisi samping sama.

*Pembahasan:*

Kunci: tan θ = de/sa.

Ketika sa sama (10 cm), maka de berbanding lurus dengan tan θ. Sudut 60° lebih besar dari 30°, artinya segitiga B lebih "curam" atau "tajam". Pada segitiga yang tajam, sisi depan harus besar relatif terhadap sisi samping. Jadi, tan 60° > tan 30°, yang berarti sisi depan di segitiga B > sisi depan di segitiga A.

Verifikasi: tan 30° = 1/√3 ≈ 0,577, tan 60° = √3 ≈ 1,732.
- Segitiga A: de = 10 × (1/√3) = 10/√3 ≈ 5,77 cm
- Segitiga B: de = 10 × √3 ≈ 17,32 cm

Segitiga B memang lebih dalam (sisi depan lebih panjang). Inilah mengapa sudut elevasi besar menghasilkan tinggi yang besar — bukan hanya karena angka sinus, tetapi karena geometri segitiga itu sendiri.

## Miskonsepsi Umum

**❌ "Sinus dan cosinus selalu kurang dari 1, tapi tangen bisa lebih besar dari 1."**
→ **✅** Benar, namun alasannya penting: sin dan cos dibagi sisi miring (sisi terpanjang), sehingga pembilang selalu lebih kecil dari penyebut. Tangen dibagi sisi samping saja; ketika sisi depan > sisi samping (yang sering terjadi pada sudut > 45°), tangen melebihi 1. Ini bukan pengecualian — ini koneksi langsung ke geometri sudut.

**❌ "Perbandingan trigonometri bekerja untuk sudut berapa pun, tidak peduli jenis segitiganya."**
→ **✅** Salah. Definisi sin θ = de/mi hanya berlaku pada segitiga siku-siku di mana θ adalah sudut lancip (bukan sudut 90°). Untuk sudut ≥ 90° atau pada segitiga bukan siku-siku, kita perlu definisi yang lebih luas (lingkaran satuan atau koordinat), yang akan dipelajari di bagian kuadran.

**❌ "Kalau aku tahu sin θ, aku langsung bisa cari cos θ tanpa tahu sudutnya."**
→ **✅** Benar, menggunakan identitas sin² θ + cos² θ = 1, tapi harus hati-hati dengan tanda ±. Jika sin θ = 3/5, maka cos² θ = 1 − 9/25 = 16/25, sehingga cos θ = ±4/5. Tanda bergantung pada kuadran tempat sudut tersebut berada — tidak bisa ditentukan dari sinus saja.

**❌ "Kalau sisi depan = sisi samping, berarti tan θ = 1 dan θ = 45°."**
→ **✅** Benar untuk segitiga siku-siku, tapi ingat bahwa θ hanya bernilai 45° pada segitiga siku-siku sama kaki. Pada segitiga lain, tan θ = 1 bisa terjadi, tetapi sudutnya belum tentu 45° (kecuali dalam konteks segitiga siku-siku). Hindari mengasumsikan sudut dari rasio tanpa konteks segitiga siku-siku.

## Koneksi & Aplikasi

**Koneksi ke bagian berikutnya:**
- Nilai perbandingan untuk sudut istimewa (0°, 30°, 45°, 60°, 90°) diturunkan dari segitiga siku-siku istimewa (45-45-90 dan 30-60-90).
- Perbandingan trigonometri di kuadran II, III, IV adalah perluasan dari definisi segitiga siku-siku menggunakan lingkaran satuan.

**Aplikasi nyata:**
- **Arsitek**: merancang kemiringan atap atau ramp dengan sudut aman (biasanya tan θ ≤ 0,5 untuk keamanan).
- **Petani**: mengukur tinggi pohon dengan theodolite — menggunakan tan θ = tinggi/jarak horizontal.
- **Desainer game**: trigonometri menentukan sudut tembak proyektil, kamera karakter, dan physics simulation.

## Latihan Mandiri

1. Pada segitiga siku-siku, sisi depan = 5 cm, sisi miring = 13 cm. Tentukan sisi samping, sin θ, cos θ, tan θ, dan tiga perbandingan resiprokal (csc, sec, cot).

2. Diketahui sin θ = 7/25. Hitung cos θ dan tan θ, asumsi θ sudut lancip pada segitiga siku-siku.

3. Dua segitiga siku-siku punya sudut θ yang sama. Segitiga A memiliki sisi samping 6 cm dan sisi depan 8 cm. Segitiga B memiliki sisi samping 9 cm. Berapa sisi depan segitiga B? (Hint: rasio sisi konsisten untuk sudut yang sama.)

4. Pada segitiga siku-siku, tan θ = 3 dan sisi miring = 10 cm. Tentukan sisi depan dan sisi samping. Verifikasi bahwa sin² θ + cos² θ = 1.

5. Jelaskan mengapa tan 45° = 1 dan mengapa ini hanya berlaku pada segitiga siku-siku sama kaki (bukan segitiga siku-siku sembarang dengan sudut 45°).

## Kunci Jawaban

1. 
   - Sisi samping = √(13² − 5²) = √(169 − 25) = √144 = **12 cm**
   - sin θ = 5/13
   - cos θ = 12/13
   - tan θ = 5/12
   - csc θ = 13/5
   - sec θ = 13/12
   - cot θ = 12/5

2. 
   - Dari sin θ = 7/25, gunakan sin² θ + cos² θ = 1.
   - cos² θ = 1 − 49/625 = 576/625 → **cos θ = 24/25** (positif, θ lancip)
   - tan θ = (7/25) / (24/25) = **7/24**

3. 
   - Dari segitiga A: tan θ = de/sa = 8/6 = 4/3
   - Segitiga B: 4/3 = de/9 → de = 12 cm
   - Verifikasi: rasio sama-sama 4/3. ✓

4. 
   - tan θ = 3 = de/sa → de = 3 sa
   - Pythagoras: (3sa)² + sa² = 10² → 10 sa² = 100 → **sa = √10 cm, de = 3√10 cm**
   - Verifikasi: sin² θ = (3√10/10)² = 90/100 = 9/10; cos² θ = (√10/10)² = 10/100 = 1/10; sin² + cos² = 10/10 = 1 ✓

5. 
   - tan 45° = de/sa. Pada segitiga siku-siku sama kaki (45-45-90), de = sa, sehingga de/sa = 1 → tan 45° = 1.
   - Pada segitiga siku-siku bukan sama kaki (misalnya, dengan sudut 45° tapi sisi tidak seimbang), tan tetap dihitung dari sudut yang sama, jadi tan 45° tetap 1 — yang berubah adalah panjang sisi absolute, bukan rasionya.

## Rangkuman

- **Perbandingan trigonometri** pada segitiga siku-siku adalah rasio antara dua sisi, didefinisikan relatif terhadap sudut lancip yang dipilih: sin = de/mi, cos = sa/mi, tan = de/sa.
- **Alasan definisi ini**: trigonometri memungkinkan kita menghubungkan sudut dengan sisi-sisi, tanpa perlu mengukur semua sisi secara langsung.
- **Batas nilai**: sin θ dan cos θ selalu 0 hingga 1 untuk θ sudut lancip (karena penyebut sisi miring adalah sisi terpanjang). Tangen tidak memiliki batas — bisa sangat besar jika sudut mendekati 90°.
- **Perbandingan resiprokal** (csc, sec, cot) adalah kebalikan dari sin, cos, tan — berguna dalam konteks tertentu seperti kalkulus dan fisika gelombang.
- **Rasio konsisten**: untuk sudut yang sama, rasio sisi selalu identik, tidak peduli ukuran segitiga. Inilah kekuatan trigonometri — satu sudut mewakili pola rasio untuk semua segitiga siku-siku dengan sudut itu.
