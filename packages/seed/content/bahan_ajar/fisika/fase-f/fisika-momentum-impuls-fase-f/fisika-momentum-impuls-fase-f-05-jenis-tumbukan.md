---
source_slug: fisika-momentum-impuls-fase-f
part: 5
part_title: Jenis-Jenis Tumbukan
label: "Fisika - Momentum & Impuls (Fase F) — Bahan Ajar · Bag. 5: Jenis-Jenis Tumbukan"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Momentum dan Impuls
difficulty: Sedang
---
# Jenis-Jenis Tumbukan

## Tujuan Bagian

Di bagian ini kita bedah tuntas kenapa tumbukan bisa beda-beda hasilnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** momentum selalu kekal di semua tumbukan, tapi energi kinetik nggak.
- Memakai satu angka ajaib — **koefisien restitusi (e)** — buat membedakan ketiga jenis tumbukan tanpa hafal kasus.
- Menurunkan sendiri rumus tak-lenting (benda nempel) dan menghitung energi yang hilang.
- Lolos dari jebakan klasik: "energi hilang berarti momentum ikut hilang" — yang bikin banyak teman salah.

## Konsep Mendalam: Kenapa Energi Boleh Hilang tapi Momentum Tidak?

Di ringkasan kamu sudah tahu ada tiga jenis tumbukan. Tapi pertanyaan yang jarang dijawab: **kenapa** momentum tetap kekal walau bendanya penyok, sedangkan energi kinetik bisa lenyap?

Kuncinya ada di **gaya saat tumbukan**. Pas dua benda bertabrakan, benda A mendorong B, dan menurut Hukum III Newton, B membalas dorong A dengan gaya **sama besar, arah berlawanan**. Gaya ini cuma kerja sebentar (Δt kecil), tapi karena pasangannya selalu sama-dan-berlawanan, **total impuls ke sistem = nol**. Nggak ada dorongan dari luar → momentum total nggak berubah. Ini berlaku **selalu**, tabrakannya mau mantul mau nempel, mau penyok mau utuh.

Nah, energi kinetik beda cerita. Pas benda penyok, ada bagian yang melengkung, panas, bunyi "duk!" — itu semua **energi kinetik yang berubah bentuk**, bukan hilang dari alam, tapi hilang dari hitungan gerak. Momentum nggak peduli soal bentuk energi; dia cuma peduli massa × kecepatan. Makanya momentum selamat, energi kinetik bisa bocor.

**Yuk kenalan sama alat pembedanya: koefisien restitusi (e).** Daripada hafal "lenting sempurna/sebagian/tak lenting", lebih enak pakai satu angka yang mengukur **seberapa lincah benda memantul**. Definisinya: rasio kecepatan berpisah terhadap kecepatan mendekat:

  e = (kecepatan berpisah) / (kecepatan mendekat) = −(v₁' − v₂') / (v₁ − v₂)

Tanda minus cuma supaya e keluar positif (setelah tumbukan benda berbalik arah relatif). Nilainya selalu di antara 0 dan 1:

- **e = 1** → kecepatan berpisah = kecepatan mendekat. Nggak ada laju yang hilang → **lenting sempurna**. EK kekal.
- **0 < e < 1** → memisah lebih pelan dari saat mendekat → **lenting sebagian**. EK berkurang.
- **e = 0** → kecepatan berpisah nol, alias benda **nempel** jalan bareng → **tak lenting sama sekali**. EK hilang paling banyak.

Lihat? Satu angka langsung membungkus ketiga jenis. Jadi sebenarnya tiga "jenis" itu cuma tiga titik di satu garis e dari 0 sampai 1.

**Turunkan rumus benda nempel (e = 0).** Kalau setelah tumbukan keduanya jalan dengan satu kecepatan v', tinggal pakai kekekalan momentum:

  m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v'   →   v' = (m₁·v₁ + m₂·v₂) / (m₁ + m₂)

Gampang kan? Cuma satu yang nggak diketahui. Bandingkan dengan lenting sempurna yang butuh **dua** persamaan (momentum + energi) karena ada dua kecepatan akhir yang dicari.

**Berapa energi yang hilang?** Tinggal selisih EK sebelum dan sesudah:

  ΔEK = EK_awal − EK_akhir

Untuk kasus nempel, hasilnya selalu positif (kecuali keduanya memang sudah sama kecepatan). Yang menarik: momentum tetap sama persis di kedua sisi, tapi EK turun. Itu bukti bahwa **dua benda bisa punya momentum sama tapi energi kinetik beda** — sesuatu yang sering bikin bingung.

**Kasus khusus: tumbukan lenting sempurna.** Di sini dua persamaan dipakai: kekekalan momentum + kekekalan energi kinetik. Untuk massa sama, hasilnya rapi: kedua benda "tukar" kecepatan. Bola A yang bergerak menabrak bola B diam → A berhenti, B jalan dengan kecepatan A.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Benda A 2 kg bergerak 4 m/s ke kanan menumbuk benda B 3 kg yang diam. Setelah tumbukan keduanya nempel. Berapa kecepatan bersama?

*Pembahasan:*
Nempel → tak lenting sama sekali → pakai rumus gabungan.
m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v'
2·4 + 3·0 = (2 + 3)·v'
8 = 5·v' → **v' = 1,6 m/s** ke kanan.
Selesai. Cuma satu persamaan karena benda nempel.

**Contoh 2 — Menengah.** Dua bola identik bermassa 0,5 kg. Bola P melaju 6 m/s ke kanan, bola Q melaju 2 m/s ke kiri (jadi v_Q = −2 m/s). Setelah tumbukan, P jadi 1 m/s ke kiri dan Q jadi 3 m/s ke kanan. Hitung koefisien restitusinya, lalu tentukan jenis tumbukannya.

*Pembahasan:*
Tetapkan kanan = positif. Sebelum: v_P = +6, v_Q = −2. Sesudah: v_P' = −1, v_Q' = +3.
Kecepatan mendekat = v_P − v_Q = 6 − (−2) = 8 m/s.
Kecepatan berpisah = v_Q' − v_P' = 3 − (−1) = 4 m/s.
e = 4 / 8 = **0,5**.
Karena 0 < e < 1 → **lenting sebagian**. Cek cepat: EK awal = ½·0,5·(6² + 2²) = 0,25·40 = 10 J; EK akhir = ½·0,5·(1² + 3²) = 0,25·10 = 2,5 J. Energi berkurang 7,5 J — cocok, sebagian energi jadi panas/bunyi.

**Contoh 3 — Menantang (HOTS).** Ayunan balistik: peluru 20 gram (0,02 kg) ditembak ke balok kayu 2 kg yang menggantung diam. Peluru bersarang di balok, lalu balok+peluru terayun naik setinggi 10 cm. Berapa kecepatan peluru sebelum menumbuk? (g = 10 m/s²)

*Pembahasan:*
Soal ini dua tahap, dan jebakannya: **jangan campur** hukum kekekalan yang dipakai.
Tahap 1 (tumbukan, nempel) → momentum kekal, EK **tidak** (peluru bersarang = tak lenting).
Tahap 2 (mengayun naik) → tumbukan sudah selesai, sekarang energi mekanik kekal.

Mulai dari belakang. Saat di puncak ayunan, semua EK gabungan berubah jadi energi potensial:
½·(M+m)·V² = (M+m)·g·h → V = √(2·g·h) = √(2·10·0,1) = √2 ≈ **1,414 m/s** (kecepatan tepat setelah peluru bersarang).

Sekarang mundur ke tumbukan, pakai momentum (bukan energi, karena EK hilang di tahap ini):
m·v = (M + m)·V
0,02·v = (2 + 0,02)·1,414
0,02·v = 2,02·1,414 ≈ 2,857
v ≈ **142,8 m/s**.
⚠️ Kalau kamu nekat pakai kekekalan energi di tahap tumbukan, jawabanmu bakal jauh meleset — karena banyak EK peluru hilang jadi panas pas menembus kayu.

**Contoh 4 — HOTS: Tumbukan lenting sempurna massa sama.** Bola A 2 kg bergerak 5 m/s ke kanan, menumbuk bola B 2 kg yang diam. Jika tumbukan lenting sempurna, berapa kecepatan A dan B setelah tumbukan?

*Pembahasan:*
Untuk massa sama lenting sempurna, kecepatan bertukar: A berhenti, B jalan 5 m/s ke kanan. Bukti: kekekalan momentum → 2·5 + 0 = 2·v_A' + 2·v_B' → 10 = 2(v_A' + v_B') → v_A' + v_B' = 5. Kekekalan EK → ½·2·5² = ½·2·(v_A'² + v_B'²') → 25 = v_A'² + v_B'². Selesaikan: v_A' = 0, v_B' = 5 (atau sebaliknya — tapi A yang menabrak, jadi A berhenti).

## Miskonsepsi Umum

- ❌ "Kalau energi kinetik hilang, berarti momentum juga ikut hilang." → ✅ Beda urusan. Momentum hilang cuma kalau ada **gaya luar** (impuls dari luar sistem). Energi kinetik bisa berubah jadi panas/bunyi/penyok tanpa menyentuh momentum sama sekali. Di tumbukan tak lenting, EK anjlok tapi momentum **tetap utuh**.
- ❌ "Tumbukan lenting sempurna itu yang sering terjadi sehari-hari." → ✅ Justru langka. Hampir semua tumbukan nyata **lenting sebagian** (0 < e < 1). Lenting sempurna (e = 1) cuma pendekatan ideal — paling mendekati di bola biliar keras atau tumbukan partikel gas.
- ❌ "Benda yang nempel setelah tumbukan kehilangan SEMUA energi kinetiknya." → ✅ Nggak semua. Sistem masih bergerak bersama dengan v', jadi masih punya EK. Yang hilang cuma **sebagian** — bagian "gerak relatif" antar benda. Kalau sebelum tumbukan total momentumnya nol, barulah EK akhir bisa nol (benda berhenti total).
- ❌ "Koefisien restitusi bisa lebih dari 1 kalau benda memantul kencang." → ✅ Untuk tumbukan biasa e maksimum = 1. Memantul "lebih kencang" dari laju datang berarti ada **tambahan energi dari luar** (misal pegas atau ledakan), itu bukan tumbukan biasa lagi.

## Koneksi & Aplikasi

- **Nyambung ke Impuls (bagian sebelumnya):** gaya tumbukan yang sebentar tapi besar itu persis konsep impuls = F·Δt = Δp. Di mobil, **crumple zone** sengaja dibuat penyok (lenting sebagian, e kecil) supaya Δt memanjang dan gaya ke penumpang mengecil.
- **Nyambung ke Energi:** tumbukan tak lenting adalah jembatan ke bab energi — EK yang "hilang" sebenarnya pindah jadi panas dan deformasi, contoh nyata kekekalan energi total walau EK tidak kekal.
- **Dunia nyata:** sabuk pengaman + airbag = memperpanjang waktu tumbukan; bola pingpong (e ≈ 0,9) memantul tinggi, bola tanah liat (e ≈ 0) plok nempel; forensik balistik memakai ayunan balistik untuk menaksir laju peluru, persis Contoh 3.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Benda 3 kg melaju 5 m/s menumbuk benda 2 kg yang diam, lalu keduanya nempel. Berapa kecepatan bersama, dan berapa energi kinetik yang hilang?
2. Bola jatuh dari ketinggian 1 m dan memantul setinggi 0,64 m. Berapa koefisien restitusi antara bola dan lantai? (Petunjuk: e = √(h_pantul / h_jatuh).)
3. Dua benda massa sama, satu 4 m/s ke kanan, satu 4 m/s ke kiri, bertumbukan dan nempel. Berapa kecepatan akhir? Apakah energi kinetiknya nol? Jelaskan.
4. (HOTS) Kereta 1000 kg melaju 8 m/s menumbuk kereta 1500 kg yang diam, lalu tersambung. Hitung kecepatan bersama dan persentase energi kinetik yang hilang. Kenapa rancangan kopling kereta justru disengaja tak-lenting?
5. (HOTS) Bola 0,3 kg bergerak 8 m/s ke kanan menumbuk bola 0,5 kg yang bergerak 4 m/s ke kiri. Jika e = 0,6, hitung kecepatan kedua bola setelah tumbukan.

## Kunci Jawaban

1. v' = (3·5 + 2·0)/(3+2) = 15/5 = **3 m/s**. EK awal = ½·3·5² = 37,5 J; EK akhir = ½·5·3² = 22,5 J. Hilang = **15 J**.
2. e = √(0,64/1) = √0,64 = **0,8**.
3. Momentum total = m·4 + m·(−4) = 0 → v' = 0. Keduanya **berhenti**, EK akhir = **0**. Semua EK awal lenyap jadi panas/penyok karena momentum total memang nol — kasus ekstrem tak lenting.
4. v' = (1000·8)/(2500) = **3,2 m/s**. EK awal = ½·1000·8² = 32000 J; EK akhir = ½·2500·3,2² = 12800 J. Hilang = 19200 J → **60%**. Kopling tak-lenting menyerap energi tabrakan jadi deformasi/panas, bukan melemparkan gerbong memantul — lebih aman dan terkendali.
5. Momentum: 0,3·8 + 0,5·(−4) = 0,3·v₁' + 0,5·v₂' → 2,4 − 2 = 0,3·v₁' + 0,5·v₂' → 0,4 = 0,3·v₁' + 0,5·v₂'. e: (v₂' − v₁')/(8 − (−4)) = 0,6 → v₂' − v₁' = 0,6·12 = 7,2. Selesaikan: v₁' = (0,4 − 0,5·7,2)/0,8 = (0,4 − 3,6)/0,8 = −4 m/s. v₂' = 7,2 + (−4) = **3,2 m/s**. A berbalik 4 m/s ke kiri, B bergerak 3,2 m/s ke kanan.

## Rangkuman

- **Momentum SELALU kekal** di ketiga jenis tumbukan, karena gaya tumbukan datang berpasangan (Hukum III Newton) → impuls luar nol.
- **Energi kinetik** yang membedakan: kekal (lenting sempurna), berkurang (lenting sebagian), berkurang paling banyak (tak lenting).
- Satu angka merangkum semua: **koefisien restitusi e** = (laju berpisah)/(laju mendekat). e = 1 sempurna, 0 < e < 1 sebagian, e = 0 nempel.
- Benda nempel (e = 0): pakai m₁v₁ + m₂v₂ = (m₁+m₂)v' — cukup satu persamaan.
- EK "hilang" bukan lenyap dari alam, melainkan jadi panas, bunyi, dan penyok — momentum nggak peduli soal itu.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Tumbukan bola jatuh.** Bola 0,3 kg dijatuhkan dari 1,8 m ke lantai. Tinggi pantulan pertama 1,2 m. Berapa e? Berapa h pantulan kedua?

*Pembahasan:* v_datang = √(2·10·1,8) = 6 m/s. v_pisah = √(2·10·1,2) = √24 ≈ 4,9 m/s. e = 4,9/6 = **0,817**. h₂ = e²·h₁ = 0,667·1,2 ≈ **0,8 m**. Tinggi pantulan menurun geometrik dengan faktor e².

**Eksplorasi 2 — Tumbukan lenting sempurna 2D.** Bola biliar A 0,2 kg bergerak 2 m/s ke kanan, tumbuk B 0,2 kg diam. Sesudahnya A 1 m/s, 60° dari kanan. Cari v B.

*Pembahasan:* Momentum x: 0,4 = 0,1 + 0,2·v_Bx → v_Bx = 1,5. Momentum y: 0 = 0,2·(1·sin60°) + 0,2·v_By → v_By = −0,866. v_B = √(1,5² + 0,866²) ≈ **1,73 m/s**, arah 30° bawah kanan.

## Kaitan dengan Topik Lain

**Momentum:** Kekekalan momentum adalah persamaan pertama di semua tumbukan. **Energi:** Jenis tumbukan beda di Ek: lenting sempurna → Ek kekal; tak lenting → Ek hilang maks. **Impuls:** Gaya tumbukan besar & singkat → F·Δt = Δp. **Aplikasi:** Crumple zone (e kecil), bola golf (e tinggi), forensik (ayunan balistik).

### Ringkasan Tumbukan

| Jenis | e | Ek | Ciri |
|---|---|---|---|
| Lenting sempurna | 1 | Kekal | Benda memantul sempurna |
| Lenting sebagian | 0<e<1 | Berkurang | Benda memantul sebagian |
| Tak lenting | 0 | Berkurang maks | Benda nempel jadi satu |
