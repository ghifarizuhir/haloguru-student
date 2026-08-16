---
source_slug: fisika-momentum-impuls-fase-f
part: 6
part_title: Koefisien Restitusi
label: "Fisika - Momentum & Impuls (Fase F) — Bahan Ajar · Bag. 6: Koefisien Restitusi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Momentum dan Impuls
difficulty: Sedang
---
# Koefisien Restitusi

## Tujuan Bagian

Di ringkasan kamu sudah kenal tiga jenis tumbukan: lenting sempurna, lenting sebagian,
dan tak lenting. Tapi "lenting sebagian" itu kan kabur — sebagian seberapa? Di bagian ini
kita kasih angka buat ngukurnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** koefisien restitusi e mengukur "kelentingan" lewat kecepatan
  relatif, bukan kecepatan masing-masing benda.
- Menurunkan sendiri rumus pantulan e = √(h₂/h₁) dari gerak jatuh bebas — bukan cuma hafal.
- Memadukan e dengan kekekalan momentum buat cari kecepatan akhir dua benda.
- Lolos dari jebakan tanda dan jebakan "e nol berarti benda berhenti".

## Konsep Mendalam: Kenapa Kecepatan *Relatif*?

Coba pikirkan dulu pertanyaan ini: kalau kamu mau bilang sebuah tumbukan itu "lenting" atau
"lembek", apa sih yang kamu lihat? Bukan seberapa cepat tiap benda — tapi seberapa cepat
mereka **saling menjauh** dibanding seberapa cepat tadi mereka **saling mendekat**. Itulah
inti koefisien restitusi.

Bayangkan dua mobil-mobilan saling mendekat. Sebelum tumbukan, jarak antar keduanya
menyusut dengan laju tertentu — itu **kecepatan relatif mendekat**, (v₁ − v₂). Setelah
tumbukan, mereka memisah dengan laju (v₂' − v₁') — **kecepatan relatif menjauh**. Nah,
Newton mengamati: untuk dua benda yang sama, rasio kedua laju ini hampir selalu tetap,
berapapun kecepatan awalnya. Rasio itu kita namai **e**:

**e = (v₂' − v₁') / (v₁ − v₂)**

Atau, kalau ditulis dengan urutan yang sama atas-bawah dan diberi tanda minus biar tetap
positif:

**e = −(v₁' − v₂') / (v₁ − v₂)**

Dua bentuk itu sama persis — yang penting **atas = laju memisah, bawah = laju mendekat**.
Tanda minus cuma ada karena setelah tumbukan urutan "siapa di depan" biasanya kebalik, jadi
(v₁' − v₂') tandanya berlawanan dengan (v₁ − v₂). Minus itu yang merapikannya jadi positif.

Kenapa e nggak pernah lebih dari 1? Karena energi nggak bisa muncul dari ketiadaan. Benda
nggak mungkin memisah lebih cepat daripada saat mereka mendekat (kecuali ada ledakan yang
nyuntik energi). Jadi:
- **e = 1** → laju memisah = laju mendekat → nggak ada energi kinetik hilang → **lenting
  sempurna**.
- **0 < e < 1** → memisah lebih lambat → sebagian energi jadi panas/bunyi → **lenting
  sebagian**.
- **e = 0** → laju memisah nol → benda **menempel jalan bareng** (bukan diam!) → **tak
  lenting sama sekali**.

**Yuk turunkan rumus pantulan e = √(h₂/h₁).** Ini kasus paling sering keluar: bola jatuh
dari h₁, mantul setinggi h₂, lantai dianggap diam (v₂ = v₂' = 0).
- Tepat **sebelum** menyentuh lantai, bola jatuh bebas dari h₁. Pakai v² = 2·g·h →
  v = √(2·g·h₁).
- Tepat **setelah** mantul, bola naik setinggi h₂. Bayangkan filmnya diputar mundur: naik
  setinggi h₂ butuh laju awal v' = √(2·g·h₂).
- Masukkan ke definisi (lantai diam): e = v'/v = √(2g·h₂) / √(2g·h₁). Faktor 2g coret →

**e = √(h₂ / h₁)**

Keren kan — kamu cuma perlu **dua penggaris**, nggak perlu ngukur kecepatan sama sekali.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Bola dijatuhkan dari 1,8 m dan memantul setinggi 0,8 m. Cari e dan
tentukan jenis tumbukannya.

*Pembahasan:*
Langsung pakai rumus pantulan:
e = √(h₂/h₁) = √(0,8/1,8) = √0,444 ≈ **0,67**.
Karena 0 < e < 1, ini **lenting sebagian**. Bola mantul tapi nggak balik ke tinggi semula —
sebagian energi kinetik berubah jadi panas dan bunyi pas nabrak lantai.

**Contoh 2 — Menengah.** Benda A (3 kg) bergerak 5 m/s ke kanan menumbuk benda B (2 kg)
yang diam. Setelah tumbukan A jadi 1 m/s dan B jadi 6 m/s, dua-duanya ke kanan. Berapa e?

*Pembahasan:*
Tetapkan ke kanan = positif. v₁ = 5, v₂ = 0, v₁' = 1, v₂' = 6.
e = −(v₁' − v₂') / (v₁ − v₂) = −(1 − 6) / (5 − 0) = −(−5)/5 = **1**.
Jadi ini **lenting sempurna**. Cek cepat lewat energi kalau mau yakin: KE awal = ½·3·5² =
37,5 J; KE akhir = ½·3·1² + ½·2·6² = 1,5 + 36 = 37,5 J. Sama persis — energi kekal, cocok
sama e = 1.

**Contoh 3 — Menantang (HOTS).** Bola A (2 kg, 4 m/s ke kanan) menumbuk bola B (2 kg, diam).
Tumbukan punya e = 0,5. Cari kecepatan A dan B **setelah** tumbukan. (Petunjuk: pakai dua
persamaan — momentum dan e.)

*Pembahasan:*
Dua benda, dua hal yang belum diketahui (v₁', v₂'), jadi butuh dua persamaan.
1) **Kekekalan momentum:** m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'.
   2·4 + 2·0 = 2·v₁' + 2·v₂' → 8 = 2v₁' + 2v₂' → **v₁' + v₂' = 4**.
2) **Definisi e:** laju memisah = e × laju mendekat.
   v₂' − v₁' = e·(v₁ − v₂) = 0,5·(4 − 0) = **2**.
Sekarang tinggal jumlah-selisih. Tambahkan kedua persamaan:
(v₁' + v₂') + (v₂' − v₁') = 4 + 2 → 2v₂' = 6 → **v₂' = 3 m/s**.
Balik ke persamaan 1: v₁' = 4 − 3 = **1 m/s**.
Jadi A pelan jadi 1 m/s, B melesat 3 m/s — dua-duanya ke kanan. Masuk akal: e di tengah,
jadi hasilnya antara lenting sempurna (A berhenti, B 4 m/s) dan tak lenting (dua-duanya
2 m/s).

## Miskonsepsi Umum

- ❌ "e = 0 berarti kedua benda **berhenti** setelah tumbukan." → ✅ e = 0 cuma berarti laju
  **memisahnya** nol — mereka **nempel dan jalan bareng** dengan satu kecepatan. Momentum
  tetap kekal, jadi totalnya nggak boleh hilang. Yang berhenti cuma gerak *relatif* antar
  keduanya, bukan gerak terhadap tanah.
- ❌ "e itu rasio kecepatan akhir dibagi kecepatan awal satu benda saja." → ✅ e selalu pakai
  kecepatan **relatif** (selisih dua benda), bukan kecepatan satu benda. Untuk bola vs lantai
  kebetulan kelihatan kayak v'/v, tapi itu karena lantai diam (v₂ = 0) — kasus istimewa, bukan
  definisi umum.
- ❌ "Kalau bola mantul makin rendah tiap kali, e-nya makin kecil tiap pantulan." → ✅ Untuk
  bola–lantai yang sama, e **tetap** tiap pantulan. Tingginya berkurang karena tiap pantulan
  cuma menyisakan fraksi e² dari tinggi sebelumnya (h_baru = e²·h_lama), bukan karena e-nya
  berubah.
- ❌ "Tanda minus di rumus boleh dibuang, toh hasilnya positif." → ✅ Minus itu yang menjamin
  e positif **justru karena** (v₁'−v₂') biasanya berlawanan tanda dengan (v₁−v₂). Kalau kamu
  buang minus tapi tetap pakai urutan (v₁'−v₂'), e-mu jadi negatif dan salah. Aman-nya: tulis
  atas sebagai laju **memisah** (v₂'−v₁') tanpa minus.

## Koneksi & Aplikasi

- **Nyambung ke tumbukan tak lenting (Bag. sebelumnya):** rumus tumbukan tak lenting (benda
  nempel, satu kecepatan) itu cuma kasus khusus e = 0 dari kerangka di sini. Dan lenting
  sempurna = kasus e = 1. Jadi koefisien restitusi itu "kenop" yang menyatukan semua jenis
  tumbukan dalam satu rumus.
- **Pakai bareng kekekalan momentum:** ini kombinasi paling kuat di bab ini. Momentum kasih
  satu persamaan, e kasih satu lagi — cukup buat cari dua kecepatan akhir (lihat Contoh 3).
- **Sehari-hari:** bola basket "resmi" diuji dengan dijatuhkan dari ketinggian baku; harus
  mantul di rentang tinggi tertentu — itu sebenarnya tes koefisien restitusi. Bola bekel
  (e tinggi) vs bola kasti yang sudah lembek (e rendah) langsung kerasa bedanya. Di teknik,
  perekayasa bumper mobil justru **mau e kecil** supaya tabrakan banyak menyerap energi,
  bukan memantulkan penumpang.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya.

1. Bola dijatuhkan dari 5 m dan e = 0,6. Setinggi apa pantulan pertamanya?
2. Sebuah bola jatuh dari 2 m, pantulan pertama mencapai 1,28 m. Berapa e? Lalu setinggi apa
   pantulan **kedua**?
3. Benda A (1 kg, 6 m/s) menumbuk B (1 kg, diam) dengan e = 0,8. Cari kecepatan A dan B
   setelah tumbukan.
4. (HOTS) Sebuah bola dijatuhkan dari ketinggian H ke lantai dengan e = 0,5. Buktikan bahwa
   tinggi pantulan ke-n adalah H·(0,25)ⁿ, lalu hitung pantulan ke-3 kalau H = 8 m.

## Kunci Jawaban

1. h₂ = e²·h₁ = 0,6²·5 = 0,36·5 = **1,8 m**.
2. e = √(1,28/2) = √0,64 = **0,8**. Pantulan kedua = e²·1,28 = 0,64·1,28 = **0,82 m**
   (atau langsung e⁴·2 = 0,4096·2 ≈ 0,82 m).
3. Momentum: v₁' + v₂' = 6. Restitusi: v₂' − v₁' = 0,8·6 = 4,8. Jumlahkan: 2v₂' = 10,8 →
   v₂' = **5,4 m/s**; v₁' = 6 − 5,4 = **0,6 m/s** (dua-duanya ke kanan).
4. Tiap pantulan tinggi jadi e² kali sebelumnya, e² = 0,5² = 0,25. Jadi setelah n pantulan:
   hₙ = H·(0,25)ⁿ. Untuk H = 8 m, pantulan ke-3 = 8·(0,25)³ = 8·0,015625 = **0,125 m** (12,5 cm).

## Rangkuman

- **Koefisien restitusi e** = rasio laju **memisah** terhadap laju **mendekat**:
  e = −(v₁'−v₂')/(v₁−v₂). Selalu pakai kecepatan **relatif**, bukan satu benda.
- Nilainya 0 ≤ e ≤ 1: e = 1 lenting sempurna (energi kekal), 0 < e < 1 lenting sebagian,
  e = 0 tak lenting → benda **nempel jalan bareng** (bukan diam).
- Bola jatuh ke lantai diam: **e = √(h₂/h₁)**, dan tiap pantulan tinggi tinggal **e²** kali
  sebelumnya (hₙ = e²ⁿ·h₀).
- Dipadu **kekekalan momentum**, e jadi persamaan kedua untuk mencari dua kecepatan akhir
  dua benda.
- Hati-hati tanda: tulis pembilang sebagai laju memisah (v₂'−v₁') biar e otomatis positif.
