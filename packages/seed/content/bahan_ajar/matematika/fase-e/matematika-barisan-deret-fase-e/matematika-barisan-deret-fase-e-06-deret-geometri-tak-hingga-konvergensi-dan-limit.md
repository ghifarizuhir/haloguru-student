---
source_slug: matematika-barisan-deret-fase-e
part: 6
part_title: Deret Geometri Tak Hingga — Konvergensi dan Limit
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 6: Deret Geometri Tak Hingga — Konvergensi dan Limit"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Deret Geometri Tak Hingga — Konvergensi dan Limit

## Tujuan Bagian

Setelah mempelajari ini, kamu akan:
- Memahami arti "jumlah tak terhingga" secara matematis — bukan sihir, tapi limit.
- Membedakan deret **konvergen** (punya jumlah) dan **divergen** (tidak punya jumlah).
- Menggunakan rumus S∞ = a/(1 − r) dengan syarat |r| < 1.
- Menjelaskan paradoks Zeno dan bagaimana deret geometri tak hingga menyelesaikannya.

## Konsep Mendalam: Menjumlah Tak Terbatas — Mungkinkah?

### Pertanyaan yang Mengguncang Matematika

Bayangkan kamu menjumlah 8 + 4 + 2 + 1 + ½ + ¼ + ⅛ + … dan seterusnya tanpa henti. Setiap suku = setengah suku sebelumnya.

Apakah jumlahnya akan membesar tanpa batas? Atau berhenti di suatu angka?

Dulu, para filsuf Yunani kuno (termasuk Zeno, ~450 SM) menganggap "jumlah tak terhingga suku" tidak masuk akal. Tapi matematika modern menjawabnya dengan konsep **limit**: jumlahnya mendekati 16 — dan tidak pernah melewatinya, meskipun sukunya tak terhingga banyak.

### Kok Bisa? Visualisasi Sederhana

Bayangkan sebuah kue seukuran 16 potong.

Kamu makan 8 potong → sisa 8 (setengahnya).
Kamu makan 4 potong lagi → sisa 4 (setengah sisa).
Kamu makan 2 potong lagi → sisa 2.
Kamu makan 1 potong → sisa 1.
Kamu makan ½ potong → sisa ½.
… dan seterusnya.

Setiap kali kamu makan setengah dari sisa yang ada. Kamu tidak akan pernah menghabiskan seluruh kue — tapi sisa kue semakin mendekati nol. Total yang sudah kamu makan = 16 − sisa. Jika sisa → 0, total yang dimakan → 16.

Jadi 8 + 4 + 2 + 1 + ½ + … = 16. Inilah **jumlah deret geometri tak hingga** — selama rasionya antara −1 dan 1 (tidak termasuk −1 dan 1).

### Syarat Mutlak: |r| < 1

Mengapa syaratnya |r| < 1? Coba lihat perilaku rⁿ saat n → ∞:

- r = ½ → (½)¹⁰ = 1/1.024. (½)²⁰ = 1/1.048.576. (½)¹⁰⁰ ≈ 0. rⁿ → 0.
- r = −½ → (−½)¹⁰ = 1/1.024. (−½)²⁰ = 1/1.048.576. Nilai absolutnya → 0, meskipun tandanya bergantian. rⁿ → 0.
- r = 2 → 2¹⁰ = 1.024. 2²⁰ = 1.048.576. 2¹⁰⁰ = astronomis. rⁿ → ∞. Tidak menuju 0.
- r = 1 → 1ⁿ = 1, tetap 1. Tidak menuju 0.
- r = −1 → (−1)ⁿ bergantian −1, 1, −1, 1, … Tidak menuju 0.

Jadi: |r| < 1 → rⁿ → 0 → deret konvergen. |r| ≥ 1 → rⁿ tidak menuju 0 → deret divergen.

### Turunan Rumus S∞

Ingat rumus Sₙ = a(1 − rⁿ)/(1 − r) untuk |r| < 1 (r ≠ 1).

Saat n → ∞, rⁿ → 0 (karena |r| < 1), maka:

S∞ = a(1 − 0)/(1 − r) = a/(1 − r).

Sederhana dan elegan. Hanya berlaku untuk |r| < 1.

### Deret Divergen: Apa Artinya?

Deret divergen tidak punya nilai jumlah yang terbatas. Contoh:

- Deret 2 + 6 + 18 + 54 + … (r = 3) → Sₙ → ∞. Jumlahnya membesar tak terbatas.
- Deret 10 − 10 + 10 − 10 + … (r = −1) → Sₙ bergantian 10, 0, 10, 0, … Tidak konvergen ke satu nilai.

Divergen bukan berarti "salah" — artinya deret ini tidak bisa diringkas jadi satu angka berhingga. Dalam aplikasi, deret divergen menandakan pertumbuhan yang meledak (populasi, virus) yang memerlukan intervensi.

### Penerapan pada Bilangan Desimal Berulang

Tahukah kamu bahwa 0,3333… = ⅓ bisa dibuktikan dengan deret geometri tak hingga?

0,3333… = 0,3 + 0,03 + 0,003 + 0,0003 + …
= 3/10 + 3/100 + 3/1.000 + 3/10.000 + …

a = 3/10, r = 1/10.
S∞ = a/(1 − r) = (3/10)/(1 − 1/10) = (3/10)/(9/10) = 3/9 = ⅓.

Ini bukan perkiraan — ini persis sama. Semua desimal berulang bisa diubah ke pecahan biasa dengan cara ini.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Hitung jumlah deret geometri tak hingga: 12 + 6 + 3 + 1,5 + …

*Pembahasan:*
a = 12. r = 6/12 = ½. Cek syarat: |½| = ½ < 1 ✓.
S∞ = a/(1 − r) = 12/(1 − ½) = 12/(½) = **24**.

**Contoh 2 — Menengah.** Sebuah bola dijatuhkan dari ketinggian 10 m. Setiap kali memantul, bola mencapai ⅗ dari tinggi sebelumnya. Hitung total panjang lintasan bola (naik dan turun) sampai berhenti.

*Pembahasan:*
Turun pertama: 10 m.
Turun kedua (setelah pantulan 1): 10 × ⅗ = 6 m. Tapi bola juga naik 6 m setelah pantulan pertama. Jadi setiap pantulan (kecuali turun pertama) menghasilkan dua lintasan: naik dan turun dengan jarak yang sama.

Lintasan turun total: 10 + 10(⅗) + 10(⅗)² + 10(⅗)³ + …
Turun total = 10/(1 − ⅗) = 10/(⅖) = 25 m.

Lintasan naik total: setiap pantulan (kecuali awal) menghasilkan naik setinggi pantulan. Mulai dari 6 m.
Naik total = 6 + 6(⅗) + 6(⅗)² + … = 6/(1 − ⅗) = 6/(⅖) = 15 m.

Total lintasan = turun + naik = 25 + 15 = **40 m**.

Coba bayangkan: bola yang dijatuhkan dari 10 m menghasilkan total lintasan 40 m — empat kali tinggi awal. Semua karena efek pantulan yang tak terhingga.

**Contoh 3 — Menantang (HOTS).** Jumlah deret geometri tak hingga adalah 20, dan suku pertamanya adalah 10. Tentukan rasio dan 3 suku pertama deret tersebut. Apakah deret ini konvergen?

*Pembahasan:*
S∞ = a/(1 − r) = 20.
10/(1 − r) = 20 → 10 = 20(1 − r) → 10 = 20 − 20r → 20r = 10 → r = ½.

Cek syarat konvergen: |r| = ½ < 1 ✓. Konvergen.

Tiga suku pertama:
U₁ = 10.
U₂ = 10 × ½ = 5.
U₃ = 5 × ½ = 2,5.
Deret: 10 + 5 + 2,5 + 1,25 + … → jumlahnya = 20.

Soal ini kebalikan dari biasanya: S∞ dan a diketahui, mencari r. Triknya: cukup substitusi ke rumus S∞ dan selesaikan persamaan linear.

## Miskonsepsi Umum

- ❌ "Deret geometri tak hingga jumlahnya selalu mendekati sesuatu, jadi tidak pernah tepat." → ✅ Jumlahnya **persis** a/(1 − r), bukan perkiraan. Kamu menjumlah semua suku sampai tak hingga = nilai limit yang tepat. Contoh: 1 + ½ + ¼ + … = 2, **bukan** "kira-kira 2".
- ❌ "Semua deret tak hingga pasti divergen (tidak punya jumlah)." → ✅ Justru banyak deret tak hingga yang konvergen — termasuk semua deret geometri dengan |r| < 1. Intuisi "tak hingga = tak terbatas" tidak selalu benar di matematika.
- ❌ "Rumus S∞ = a/(1 − r) bisa dipakai untuk deret geometri apa pun." → ✅ Hanya untuk |r| < 1. Untuk r ≥ 1, deret divergen dan rumus ini tidak berlaku — hasilnya akan negatif atau tidak masuk akal.
- ❌ "Deret dengan r negatif tidak bisa konvergen." → ✅ Bisa, selama |r| < 1. Contoh: 8 − 4 + 2 − 1 + ½ − ¼ + … = 8/(1 − (−½)) = 8/(1,5) = 5⅓. Meskipun sukunya bergantian positif-negatif, jumlahnya tetap konvergen ke satu nilai.

## Koneksi & Aplikasi

- **Paradoks Zeno:** Zeno berkata: untuk mencapai pintu, kamu harus dulu menempuh setengah jarak, lalu setengah sisa, lalu setengah sisa lagi — tak terbatas langkah. Tapi deret geometri tak hingga membuktikan: ½ + ¼ + ⅛ + … = 1. Kamu sampai di pintu dalam waktu terbatas. Matematika mengalahkan paradoks!
- **Anuitas abadi (perpetuity):** Dalam keuangan, anuitas abadi adalah pembayaran tetap setiap periode selamanya. Nilai sekarang dari anuitas abadi = pembayaran / suku bunga. Ini langsung dari rumus S∞ = a/r (dengan a = pembayaran, r = suku bunga).
- **Echo dan pantulan suara:** Suara yang memantul di ruang tertutup makin lama makin kecil — amplitudo setiap pantulan membentuk deret geometri. Total energi suara sampai diam = jumlah deret tak hingga.
- **Pemrosesan sinyal:** Dalam filter digital, deret geometri tak hingga digunakan untuk mendesain filter yang stabil — respons filter harus konvergen, bukan divergen.

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Hitung S∞ dari deret: 18 + 6 + 2 + ⅔ + …
2. Tentukan jumlah deret geometri tak hingga: 5 − 2,5 + 1,25 − 0,625 + …
3. Suatu deret geometri tak hingga memiliki S∞ = 36 dan r = ⅓. Tentukan suku pertamanya.
4. Nyatakan 0,7777… sebagai pecahan biasa menggunakan konsep deret geometri tak hingga.
5. (HOTS) Jumlah deret geometri tak hingga adalah 16. Jika setiap suku dikalikan 2, jumlah deret barunya adalah 32. Tentukan suku pertama dan rasio deret awal. Apakah deret awal konvergen?

## Kunci Jawaban

1. a = 18, r = 6/18 = ⅓. |r| = ⅓ < 1 ✓. S∞ = 18/(1 − ⅓) = 18/(⅔) = 18 × 3/2 = **27**.
2. a = 5, r = −2,5/5 = −½. |r| = ½ < 1 ✓. S∞ = 5/(1 − (−½)) = 5/(1,5) = 10/3 = **3⅓**.
3. S∞ = a/(1 − r) → 36 = a/(1 − ⅓) = a/(⅔) → a = 36 × ⅔ = **24**.
4. 0,7777… = 0,7 + 0,07 + 0,007 + … = 7/10 + 7/100 + 7/1.000 + … a = 7/10, r = 1/10. S∞ = (7/10)/(1 − 1/10) = (7/10)/(9/10) = **7/9**.
5. Deret awal: S∞ = a/(1 − r) = 16. Deret baru (setiap suku ×2): suku pertama = 2a, rasio = r (masih sama). S∞' = 2a/(1 − r) = 32. Dari deret awal: a = 16(1 − r). Dari deret baru: 2a = 32(1 − r) → a = 16(1 − r). Sama! Berarti informasi ini konsisten untuk semua a dan r yang memenuhi a = 16(1 − r) dengan |r| < 1. Perlu informasi tambahan. Tapi dari S∞ = 16, kita tahu a/(1 − r) = 16. Bentuk ini adalah satu persamaan dengan dua variabel — ada tak terhingga solusi. Misal r = ½ → a = 8. Atau r = ⅔ → a = 16/3. Jadi ada banyak kemungkinan. Syarat konvergen: |r| < 1 — semua solusi yang memenuhi dipastikan konvergen.

## Rangkuman

- **Deret geometri tak hingga** memiliki jumlah jika dan hanya jika |r| < 1 — disebut **konvergen**.
- **Rumus**: S∞ = a/(1 − r). Berasal dari limit Sₙ saat n → ∞, dengan rⁿ → 0.
- Jika |r| ≥ 1, deret **divergen** — tidak memiliki jumlah terbatas. Rumus S∞ tidak berlaku.
- Cek syarat |r| < 1 **selalu** sebelum pakai rumus S∞. Salah cek syarat = jawaban salah total.
