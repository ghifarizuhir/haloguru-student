---
source_slug: fisika-vektor-kinematika-fase-f
part: 2
part_title: Operasi Vektor
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar · Bag. 2: Operasi Vektor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Operasi Vektor

## Tujuan Bagian

Di bagian ini kita bedah tuntas cara menjumlahkan vektor. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** 3 + 4 bisa jadi 5 (bukan 7) waktu yang dijumlah itu vektor.
- Menurunkan sendiri rumus resultan dua vektor bersudut sembarang — bukan cuma hafal kasus tegak lurus.
- Mengurai vektor ke komponen dan menggabungkannya kembali dengan rapi, dari soal santai sampai HOTS.
- Lolos dari jebakan tanda dan sudut yang paling sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Kenapa Vektor Nggak Bisa Dijumlah Begitu Saja?

Coba pikirkan dulu satu hal sederhana. Kamu jalan 3 langkah ke timur, lalu 4 langkah ke
utara. Total langkah kakimu memang 7. Tapi kalau ada yang tanya **"sekarang kamu berapa
jauh dari titik awal?"** — jawabannya bukan 7, melainkan 5. Kenapa? Karena yang ditanya
itu **perpindahan** (vektor), bukan jarak tempuh (skalar). Arah ikut menentukan hasil.

Inilah inti operasi vektor: kita nggak boleh cuma menumpuk angka, kita harus memperhitungkan
**ke mana** masing-masing menunjuk. Hasil akhirnya kita sebut **resultan**.

**Cara visual dulu, biar punya intuisi.** Ada dua teknik gambar yang sebenarnya satu ide:
- **Poligon (sambung-menyambung):** gambar vektor pertama, lalu tempel pangkal vektor kedua
  di **ujung** vektor pertama, lanjut terus. Resultan = panah dari pangkal pertama langsung
  ke ujung terakhir. Ini persis cerita "jalan 3 ke timur lalu 4 ke utara" tadi.
- **Jajargenjang:** gambar dua vektor dari **satu pangkal** yang sama, lengkapi jadi
  jajargenjang, resultan = diagonalnya.

Keduanya kasih jawaban sama. Bedanya cuma cara nyusunnya: poligon "ekor ketemu kepala",
jajargenjang "pangkal ketemu pangkal". Gambar tangan enak buat ngerasain, tapi angkanya
cuma perkiraan. Untuk hasil presisi, kita butuh hitungan.

**Yuk turunkan rumus besar resultan dua vektor.** Misal vektor A dan B membentuk sudut α
satu sama lain. Kalau kamu gambar segitiga poligonnya lalu pakai **aturan kosinus**, kamu
dapat:

> **R = √(A² + B² + 2·A·B·cos α)**

Jangan cuma terima rumusnya — lihat apa yang dia ceritakan:
- Kalau α = 0° (searah), cos 0° = 1, jadi R = √(A² + B² + 2AB) = √((A+B)²) = **A + B**. Maksimum, masuk akal.
- Kalau α = 180° (berlawanan), cos 180° = −1, jadi R = √(A² + B² − 2AB) = **|A − B|**. Minimum.
- Kalau α = 90° (tegak lurus), cos 90° = 0, suku tengahnya hilang → R = **√(A² + B²)**. Inilah Pythagoras yang kamu kenal — ternyata cuma kasus istimewa dari rumus yang lebih besar!

Satu rumus, tiga kasus terkenal langsung jatuh dari situ. Itu yang bikin pendekatan ini kuat.

**Tapi untuk banyak vektor, cara paling rapi adalah metode komponen.** Ide kuncinya:
setiap vektor miring bisa "dipecah" jadi dua bagian saling tegak lurus — bagian mendatar
(sumbu-x) dan bagian tegak (sumbu-y). Bayangkan segitiga siku-siku dengan vektor A sebagai
sisi miring dan sudut θ ke sumbu-x:
- Sisi yang **menempel** di sudut (mendatar) → **Aₓ = A · cos θ**
- Sisi yang **di depan** sudut (tegak) → **A_y = A · sin θ**

Kenapa cos buat yang menempel dan sin buat yang di depan? Karena itu definisi keduanya di
segitiga siku-siku: cos = samping/miring, sin = depan/miring. Kalikan silang, dapat
komponennya. Setelah semua vektor dipecah, langkahnya jadi gampang:
1. Jumlahkan semua komponen-x: **Rₓ = ΣAₓ** (ke kanan +, ke kiri −)
2. Jumlahkan semua komponen-y: **R_y = ΣA_y** (ke atas +, ke bawah −)
3. Gabung lagi pakai Pythagoras: **R = √(Rₓ² + R_y²)**, arah **tan θ_R = R_y / Rₓ**

Logikanya: gerak ke kanan dan gerak ke atas itu independen — nggak saling ganggu — jadi
boleh dijumlah sendiri-sendiri dulu, baru disatukan di akhir.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Dua gaya pada satu benda: F₁ = 3 N ke **timur**, F₂ = 4 N ke
**utara**. Cari besar dan arah resultannya.

*Pembahasan:*
Timur dan utara tegak lurus, jadi langsung Pythagoras.
Rₓ = 3 N, R_y = 4 N.
R = √(3² + 4²) = √(9 + 16) = √25 = **5 N**.
Arah: tan θ = 4/3 → θ ≈ **53° dari timur ke arah utara**.
Lihat: 3 + 4 = 5, bukan 7 — persis cerita langkah kaki tadi.

**Contoh 2 — Menengah.** Dua vektor A = 6 satuan dan B = 8 satuan berangkat dari titik sama
dengan sudut **60°** di antara keduanya. Berapa besar resultannya? (cos 60° = 0,5)

*Pembahasan:*
Sudutnya bukan 90°, jadi Pythagoras polos nggak cukup — pakai aturan kosinus.
R = √(6² + 8² + 2·6·8·cos 60°)
R = √(36 + 64 + 2·6·8·0,5)
R = √(36 + 64 + 48) = √148 ≈ **12,2 satuan**.
Coba cek nalar: kalau searah hasilnya 14, kalau tegak lurus 10. Sudut 60° ada di antara
searah dan tegak lurus, jadi 12,2 memang masuk akal.

**Contoh 3 — Menantang (HOTS).** Tiga gaya tarik satu tiang: F₁ = 10 N ke timur,
F₂ = 10 N ke utara, F₃ = 10√2 N ke arah **barat daya** (45° di bawah sumbu-x negatif).
Tentukan resultannya. (sin 45° = cos 45° = 0,707; 10√2 ≈ 14,14)

*Pembahasan:*
Lebih dari dua vektor → metode komponen wajib. Pecah satu per satu.
- F₁: F₁ₓ = +10, F₁ᵧ = 0.
- F₂: F₂ₓ = 0, F₂ᵧ = +10.
- F₃ ke barat daya berarti ke kiri **dan** ke bawah, dua-duanya negatif:
  F₃ₓ = −14,14·cos 45° = −14,14·0,707 ≈ −10; F₃ᵧ = −14,14·0,707 ≈ −10.

Jumlahkan:
Rₓ = 10 + 0 − 10 = **0**.
R_y = 0 + 10 − 10 = **0**.
R = √(0² + 0²) = **0 N**.
Ternyata ketiganya saling meniadakan — tiang itu **seimbang**, nggak ketarik ke mana-mana.
Tanpa metode komponen yang menjaga tanda, jebakan ini gampang banget bikin salah.

## Miskonsepsi Umum

- ❌ "Resultan dua vektor = jumlah besarnya, R = A + B." → ✅ Cuma benar kalau **searah**.
  Begitu ada sudut, R selalu **lebih kecil** dari A + B. Yang dijumlah arah, bukan cuma angka.
- ❌ "Komponen-x selalu pakai cos, komponen-y selalu pakai sin." → ✅ Itu benar **hanya
  kalau sudut diukur dari sumbu-x**. Kalau sudutnya diukur dari sumbu-y, justru kebalik.
  Selalu cek dulu: sudut ini dari sumbu mana?
- ❌ "Komponen vektor selalu positif." → ✅ Tanda ikut **arah**. Ke kiri dan ke bawah itu
  **negatif**. Lupa tanda = resultan ngaco, seperti di Contoh 3.
- ❌ "Kalau θ = 0 di rumus tan θ_R = R_y/Rₓ, berarti resultannya nol." → ✅ θ_R = 0 cuma
  berarti resultannya **mendatar** (mengarah ke timur), besarnya tetap Rₓ. Arah nol ≠ besar nol.

## Koneksi & Aplikasi

- **Nyambung ke Bag. 4 (Gerak Parabola):** trik memecah vektor ke komponen x dan y yang kamu
  latih di sini persis yang dipakai buat memisah kecepatan awal jadi vₓ = v₀cos θ dan
  v₀ᵧ = v₀sin θ. Kuasai operasi vektor, gerak parabola jadi enteng.
- **Nyambung ke Dinamika (Hukum Newton):** ΣF = m·a itu persamaan **vektor**. Mencari gaya
  total pada benda = persis menjumlahkan vektor lewat komponen seperti Contoh 3.
- **Dunia nyata:** pilot menghitung arah terbang sebenarnya dengan menjumlahkan vektor
  kecepatan pesawat + vektor angin. Penyeberang sungai mengarahkan kayak agak ke hulu supaya
  resultan kecepatannya tegak lurus ke seberang — bukan ikut terbawa arus.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Dua vektor 5 N dan 12 N saling tegak lurus. Berapa besar resultannya?
2. Vektor A = 8 N dan B = 8 N membentuk sudut 120°. Berapa resultannya? (cos 120° = −0,5)
3. Sebuah vektor 20 N membentuk sudut 30° terhadap sumbu-x. Tentukan komponen x dan y-nya.
   (sin 30° = 0,5; cos 30° = 0,866)
4. Tiga gaya: 4 N ke timur, 3 N ke utara, 4 N ke barat. Tentukan besar dan arah resultannya.
5. (HOTS) Dua gaya sama besar F membentuk resultan yang besarnya juga **tepat F**. Berapa
   sudut antara kedua gaya itu?

## Kunci Jawaban

1. R = √(5² + 12²) = √(25 + 144) = √169 = **13 N**.
2. R = √(8² + 8² + 2·8·8·(−0,5)) = √(64 + 64 − 64) = √64 = **8 N**. (Segitiga sama sisi!)
3. Aₓ = 20·cos 30° = 20·0,866 ≈ **17,3 N**; A_y = 20·sin 30° = 20·0,5 = **10 N**.
4. Rₓ = 4 − 4 = 0; R_y = 3 → R = **3 N ke utara**.
5. F² = F² + F² + 2·F·F·cos α → F² = 2F² + 2F²cos α → cos α = −0,5 → α = **120°**.

## Rangkuman

- Vektor dijumlah dengan memperhitungkan **arah**, bukan sekadar menumpuk angka — itu sebabnya 3 + 4 bisa jadi 5.
- Rumus besar resultan dua vektor: **R = √(A² + B² + 2·A·B·cos α)**; kasus searah, berlawanan, dan tegak lurus semuanya jatuh dari sini.
- Untuk banyak vektor, pakai **komponen**: pecah ke Aₓ = A·cos θ dan A_y = A·sin θ, jumlahkan tiap sumbu (jaga tanda!), lalu gabung dengan Pythagoras.
- Tanda komponen ikut arah: kanan/atas +, kiri/bawah −. Lupa tanda = jawaban salah.
- Cek selalu dari sumbu mana sudut diukur sebelum memilih sin atau cos.
