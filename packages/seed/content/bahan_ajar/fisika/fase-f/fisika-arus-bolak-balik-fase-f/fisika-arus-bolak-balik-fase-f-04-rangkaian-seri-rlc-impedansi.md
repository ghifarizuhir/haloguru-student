---
source_slug: fisika-arus-bolak-balik-fase-f
part: 4
part_title: Rangkaian Seri RLC dan Impedansi
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 4: Rangkaian Seri RLC dan Impedansi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Rangkaian Seri RLC dan Impedansi

## Tujuan Bagian

Di bagian sebelumnya kamu sudah kenal R, L, dan C satu per satu plus reaktansinya. Sekarang
kita gabung ketiganya dalam satu jalur seri. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** tegangan R, L, dan C nggak boleh dijumlah biasa — harus pakai fasor.
- Menurunkan sendiri rumus Z = √(R² + (X_L − X_C)²) dari segitiga fasor, bukan cuma hafal.
- Membaca sifat rangkaian (induktif / kapasitif / resistif) cuma dari membandingkan X_L dan X_C.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan "jumlah tegangan".

## Konsep Mendalam: Kenapa Tegangan Nggak Bisa Dijumlah Biasa?

Coba pikirkan satu hal dulu. Di rangkaian **seri**, apa yang pasti sama di semua komponen?
Bukan tegangan — tapi **arus**. Cuma ada satu jalur, jadi arus yang sama (i = I·sin ωt)
ngalir lewat R, lewat L, lewat C, urutannya. Inilah jangkar kita: semua kita ukur relatif
terhadap arus ini.

Nah masalahnya, tiap komponen "menanggapi" arus dengan timing yang beda:
- **Di R:** tegangan dan arus kompak, naik-turun bareng. Beda fase **0°**. Wajar — resistor
  nggak nyimpen energi, dia cuma ngubah jadi panas seketika.
- **Di L:** induktor melawan *perubahan* arus, jadi tegangannya memuncak duluan sebelum arus
  memuncak. V_L **mendahului arus 90°**.
- **Di C:** kapasitor harus terisi dulu baru tegangannya naik, jadi tegangannya telat. V_C
  **tertinggal arus 90°**.

Sekarang lihat akibatnya. V_L dan V_C itu **berseberangan 180°** — yang satu mendahului 90°,
yang satu tertinggal 90°. Mereka tarik-tarikan. Kalau kamu nekat menjumlah V_R + V_L + V_C
seperti angka biasa, kamu mengabaikan fakta bahwa puncaknya **nggak terjadi di saat yang
sama**. Itu salah besar.

**Analogi:** bayangkan tiga orang dorong gerobak. Si R dorong lurus ke depan. Si L dorong
ke kiri, si C dorong ke kanan dengan tenaga berbeda. Total gaya bukan jumlah ketiga angka —
kamu harus pakai aturan vektor. Persis di sini: tegangan adalah "panah" (fasor) yang arahnya
beda.

**Yuk turunkan rumusnya sendiri.** Gambar fasor dengan arus sebagai acuan (arah kanan):
- V_R ke kanan, panjangnya I·R.
- V_L ke atas, panjangnya I·X_L.
- V_C ke bawah, panjangnya I·X_C.

V_L dan V_C segaris tapi berlawanan → resultan tegaknya cuma **(V_L − V_C)** = I·(X_L − X_C).
Sekarang kita punya dua panah saling tegak lurus: V_R (datar) dan (V_L − V_C) (tegak).
Resultannya pakai Pythagoras:

V = √(V_R² + (V_L − V_C)²) = √((I·R)² + (I·(X_L − X_C))²)

Keluarkan I dari akar:

V = I · √(R² + (X_L − X_C)²)

Bandingkan dengan bentuk V = I·Z (Hukum Ohm versi AC), maka isi akar itulah hambatan total:

**Z = √(R² + (X_L − X_C)²)**   (satuan Ω)

Jadi Z bukan rumus jatuh dari langit — dia muncul sendiri begitu kamu jujur menjumlah
tegangan secara vektor. **Impedansi** itu nama keren buat "hambatan total yang dirasakan arus
AC", gabungan dari hambatan murni R dan reaktansi (X_L − X_C).

**Makna fisis (X_L − X_C):** ini selisih bersih reaktansi. Karena L dan C saling melawan,
yang menang cuma selisihnya. Dari sini langsung ketahuan sifat rangkaian lewat:

**tan φ = (X_L − X_C) / R**

di mana φ adalah beda fase antara **tegangan sumber dan arus**. Perhatikan: R di penyebut,
selisih reaktansi di pembilang — sama persis dengan segitiga tadi (sisi tegak ÷ sisi datar).

| Kondisi | Sifat Rangkaian |
|---|---|
| X_L > X_C → φ > 0 | Induktif — tegangan mendahului arus |
| X_L < X_C → φ < 0 | Kapasitif — arus mendahului tegangan |
| X_L = X_C → φ = 0 | Resistif murni (sefase) — ini keadaan resonansi |

> **Catatan penting:** waktu X_L = X_C, suku tegaknya hilang total, Z mengecil jadi **Z = R**
> (sekecil-kecilnya!), dan arus jadi maksimum. Itulah resonansi — kita bedah tuntas di bagian
> berikutnya. Untuk sekarang cukup tahu: ini "titik istimewa" tempat L dan C saling
> menetralkan sempurna.

## Contoh Bertingkat

**Contoh 1 — Santai.** Rangkaian seri RLC: R = 30 Ω, X_L = 80 Ω, X_C = 40 Ω, tegangan
efektif sumber 200 V. Cari Z, arus efektif, beda fase, dan sifat rangkaian.

*Pembahasan:*
Selisih reaktansi dulu: X_L − X_C = 80 − 40 = 40 Ω (positif, berarti condong induktif).
Z = √(30² + 40²) = √(900 + 1600) = √2500 = **50 Ω**. (Itu segitiga 3-4-5 yang dikali 10!)
I_ef = V/Z = 200/50 = **4 A**.
tan φ = 40/30 ≈ 1,33 → φ ≈ **53°**.
Karena X_L > X_C → **induktif**, tegangan mendahului arus 53°. Beres, tinggal pasang rumus.

**Contoh 2 — Mulai mikir.** Rangkaian seri R = 60 Ω, L dengan X_L = 50 Ω, C dengan X_C =
130 Ω, dipasang ke sumber 240 V efektif. Cari arus, dan tegangan efektif di kapasitor (V_C).

*Pembahasan:*
Hati-hati: di sini X_C **lebih besar** dari X_L. Selisihnya X_L − X_C = 50 − 130 = **−80 Ω**.
Tapi yang masuk akar itu **kuadrat**, jadi tanda minus nggak masalah:
Z = √(60² + (−80)²) = √(3600 + 6400) = √10000 = **100 Ω**.
I = 240/100 = **2,4 A**.
V_C = I·X_C = 2,4 · 130 = **312 V**.
Kaget? Tegangan di kapasitor (312 V) ternyata **lebih besar dari tegangan sumber (240 V)**!
Ini bukan salah hitung — wajar di AC, karena V_L dan V_C saling memotong, jadi masing-masing
boleh "kelihatan" lebih besar dari sumber. Sifat rangkaian: X_C menang → **kapasitif**, arus
mendahului tegangan.

**Contoh 3 — Menantang (HOTS).** Sebuah rangkaian seri RLC mengalir arus efektif 5 A saat
dipasang sumber 100 V. Diketahui V_R = 60 V dan V_L = 140 V. Tentukan R, X_C, dan apakah
rangkaian induktif atau kapasitif.

*Pembahasan:*
Jangan langsung kira ini mustahil (V_L = 140 V > sumber 100 V — ingat Contoh 2, itu boleh).
Mulai dari yang pasti: R = V_R / I = 60/5 = **12 Ω**, dan X_L = V_L / I = 140/5 = 28 Ω.
Sekarang pakai Pythagoras tegangan: V² = V_R² + (V_L − V_C)².
100² = 60² + (140 − V_C)² → 10000 − 3600 = (140 − V_C)² → (140 − V_C)² = 6400.
Akar: 140 − V_C = ±80. Dua kemungkinan: V_C = 60 V atau V_C = 220 V.
- Kalau V_C = 60 V → X_C = 60/5 = 12 Ω. Karena X_L (28) > X_C (12) → **induktif**.
- Kalau V_C = 220 V → X_C = 220/5 = 44 Ω. Karena X_C (44) > X_L (28) → **kapasitif**.
Inilah HOTS-nya: dari satu data, **dua jawaban fisis sah** muncul. Pythagoras nggak bisa
bedakan apakah resultan tegak mengarah ke atas (induktif) atau bawah (kapasitif) — keduanya
kasih |V_L − V_C| = 80 V yang sama. Tanpa info tambahan (misal "arus tertinggal tegangan"),
dua-duanya benar.

## Miskonsepsi Umum

- ❌ "Tegangan total = V_R + V_L + V_C, jumlah biasa." → ✅ Salah, karena puncaknya beda
  waktu. Harus vektor: V = √(V_R² + (V_L − V_C)²). Coba cek Contoh 3: 60 + 140 + 60 = 260 V,
  padahal sumbernya cuma 100 V — bukti penjumlahan biasa ngaco.
- ❌ "Z = R + X_L + X_C, tinggal jumlah hambatan." → ✅ Reaktansi nggak ditambah seperti
  resistansi seri DC. X_L dan X_C malah **mengurangi**, dan hasilnya digabung R lewat
  Pythagoras: Z = √(R² + (X_L − X_C)²).
- ❌ "Tegangan di satu komponen nggak mungkin lebih besar dari sumber." → ✅ Di AC bisa
  banget. Karena V_L dan V_C berlawanan dan saling potong, masing-masing boleh melebihi
  tegangan sumber (lihat Contoh 2: V_C = 312 V dari sumber 240 V). Aman, nggak melanggar apa pun.
- ❌ "Kalau φ negatif berarti rumus salah / arusnya negatif." → ✅ Tanda φ cuma kasih tahu
  **arah** beda fase. φ > 0 induktif (tegangan duluan), φ < 0 kapasitif (arus duluan).
  Besarnya tetap dipakai apa adanya; tanda bukan error.

## Koneksi & Aplikasi

- **Nyambung ke bagian Resonansi (berikutnya):** kasus X_L = X_C bikin Z minimum = R dan arus
  maksimum. Itu pintu masuk ke resonansi — kuasai segitiga impedansi di sini dulu, bagian
  resonansi bakal terasa cuma "kasus istimewa".
- **Radio & TV:** memutar tombol pemilih saluran sebenarnya mengubah C (kadang L) sampai
  X_L = X_C tepat di frekuensi stasiun yang kamu mau. Rangkaian RLC seri "memilih" satu
  frekuensi dari ribuan yang nyampe ke antena.
- **Filter & speaker:** crossover di speaker pakai L dan C untuk arahkan nada tinggi ke
  tweeter dan nada rendah ke woofer — semua bermain di impedansi yang bergantung frekuensi.
- **Power factor industri:** beban pabrik kebanyakan induktif (motor). φ besar bikin daya
  terbuang, makanya dipasang kapasitor untuk "menarik balik" φ mendekati nol — persis main
  X_L vs X_C yang kamu pelajari di sini.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya.

1. Rangkaian seri RLC: R = 8 Ω, X_L = 15 Ω, X_C = 9 Ω. Sumber 100 V efektif. Cari Z, arus
   efektif, dan beda fase φ (tan φ).
2. R = 40 Ω, X_L = 30 Ω, X_C = 60 Ω, sumber 150 V. Cari Z, arus, dan tentukan sifat rangkaian.
3. Arus 2 A mengalir di rangkaian seri RLC. V_R = 80 V, V_L = 100 V, V_C = 40 V. Hitung
   tegangan sumber dan impedansi Z.
4. (HOTS) Sebuah rangkaian seri RLC dilewati arus 4 A oleh sumber 200 V. Diketahui R = 30 Ω
   dan rangkaian bersifat **kapasitif**. Jika X_L = 20 Ω, tentukan X_C.

### Kunci Jawaban

1. X_L − X_C = 15 − 9 = 6. Z = √(8² + 6²) = √(64+36) = √100 = **10 Ω**.
   I = 100/10 = **10 A**. tan φ = 6/8 = 0,75 → φ ≈ **37°** (induktif).
2. X_L − X_C = 30 − 60 = −30. Z = √(40² + 30²) = √2500 = **50 Ω**. I = 150/50 = **3 A**.
   X_C > X_L → **kapasitif** (arus mendahului tegangan).
3. V = √(V_R² + (V_L − V_C)²) = √(80² + (100−40)²) = √(6400 + 3600) = √10000 = **100 V**.
   Z = V/I = 100/2 = **50 Ω**.
4. V = I·Z → Z = 200/4 = 50 Ω. Dari Z: 50² = 30² + (X_L − X_C)² → (X_L − X_C)² = 2500 − 900 =
   1600 → |X_L − X_C| = 40. Karena **kapasitif**, X_C > X_L, jadi X_L − X_C = −40 →
   20 − X_C = −40 → **X_C = 60 Ω**.

## Rangkuman

- Di seri RLC, **arus sama** di semua komponen; tegangannya beda fase — V_R sefase, V_L
  mendahului 90°, V_C tertinggal 90°.
- Karena V_L dan V_C berlawanan, tegangan dijumlah **vektor**:
  V = √(V_R² + (V_L − V_C)²), bukan jumlah biasa.
- Dari sini lahir **Z = √(R² + (X_L − X_C)²)** lewat Pythagoras, dan **V = I·Z**.
- Sifat rangkaian dari **tan φ = (X_L − X_C)/R**: X_L > X_C induktif, X_L < X_C kapasitif,
  X_L = X_C resistif murni (Z = R minimum, arus maksimum = resonansi).
- Tegangan di L atau C boleh lebih besar dari sumber — itu normal di AC, bukan kesalahan.
