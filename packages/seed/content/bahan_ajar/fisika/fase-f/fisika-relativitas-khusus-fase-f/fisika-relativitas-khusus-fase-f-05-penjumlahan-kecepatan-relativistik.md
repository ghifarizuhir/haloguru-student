---
source_slug: fisika-relativitas-khusus-fase-f
part: 5
part_title: Penjumlahan Kecepatan Relativistik
label: "Fisika - Relativitas Khusus (Fase F) — Bahan Ajar · Bag. 5: Penjumlahan Kecepatan Relativistik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Relativitas Khusus
difficulty: Menantang (HOTS)
---
# Penjumlahan Kecepatan Relativistik

## Tujuan Bagian

Di bagian ini kita bongkar tuntas kenapa "kecepatan tinggal dijumlah" itu cuma berlaku di dunia lambat. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** penjumlahan kecepatan ala Galileo (u = u′ + v) pecah pas mendekati laju cahaya.
- Memakai rumus relativistik u = (u′ + v) / (1 + u′v/c²) dengan benar — termasuk soal arah tanda (mendekat vs menjauh).
- Membuktikan sendiri kenapa cahaya selalu terukur c oleh siapa pun.
- Lolos dari jebakan tanda dan jebakan "1,6c" yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa "Tinggal Dijumlah" Itu Bohong

Coba bayangkan kamu di gerbong kereta yang melaju 30 km/jam, lalu kamu jalan ke depan 5 km/jam. Orang di peron lihat kamu bergerak 35 km/jam. Gampang, kan? Itu **penjumlahan Galileo**: u = u′ + v. Seumur hidup kamu pakai ini dan nggak pernah salah.

Tapi sekarang ganti kereta dengan **roket 0,8c**, dan ganti "kamu jalan" dengan **roket lain 0,8c**. Kalau kita tetap nekat menjumlah: 0,8c + 0,8c = **1,6c**. Lebih cepat dari cahaya. Padahal Postulat 2 Einstein bilang **tidak ada apa pun** yang bisa melampaui c. Ada yang salah — dan yang salah itu bukan alam semesta, tapi rumus penjumlahan kita.

**Kenapa sih rumus lama gagal?** Akarnya ada di waktu. Penjumlahan Galileo diam-diam mengandaikan waktu jalan sama persis buat semua pengamat. Padahal di bab sebelumnya kamu sudah lihat: waktu **melar** (dilatasi) dan panjang **menyusut** pas mendekati c. Kalau jam pengamat di peron dan jam di roket nggak lagi sinkron, "jarak per waktu" mereka nggak bisa ditambah polos begitu saja. Harus ada faktor koreksi.

**Yuk lihat rumus benarnya.** Einstein menurunkannya dari transformasi Lorentz, dan hasilnya cuma penjumlahan biasa yang dibagi satu suku koreksi:

**u = (u′ + v) / (1 + u′·v / c²)**

dengan:
- u′ = laju benda **menurut kerangka yang bergerak** (misal: laju penumpang menurut roket)
- v = laju **kerangka itu** menurut pengamat diam (laju roketnya menurut bumi)
- u = laju benda **menurut pengamat diam** (yang kita cari)

Perhatikan penyebutnya: **1 + u′v/c²**. Inilah "rem" yang dipasang alam.
- Kalau u′ dan v jauh di bawah c, suku u′v/c² itu **super kecil** (mendekati 0), penyebut ≈ 1, dan rumus balik jadi u ≈ u′ + v — persis Galileo. Makanya di dunia sehari-hari kamu nggak pernah sadar ada koreksi.
- Tapi kalau u′ dan v mendekati c, suku u′v/c² membesar mendekati 1, penyebut jadi mendekati 2, dan hasilnya **ditahan** supaya nggak pernah tembus c.

**Bukti paling keren — masukkan u′ = c** (artinya bendanya adalah cahaya):

u = (c + v) / (1 + c·v/c²) = (c + v) / (1 + v/c) = (c + v) / ((c + v)/c) = **c**

Lihat? Apa pun v-nya, cahaya tetap terukur c. Rumus ini **memaksa** Postulat 2 jadi benar secara matematis. Itu bukan kebetulan — Einstein memang membangunnya supaya begitu.

> **Cara baca cepat penyebut:** suku u′v/c² itu murni "seberapa dekat ke c". Tulis u′ dan v dalam satuan c (misal 0,8c), lalu u′v/c² = 0,8 × 0,8 = 0,64 — bersih tanpa c. Trik ini bikin hitunganmu jauh lebih cepat.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah roket melaju 0,6c menurut bumi. Dari dalam roket, astronaut menembakkan peluru ke depan dengan laju 0,5c (menurut roket). Berapa laju peluru menurut pengamat di bumi?

*Pembahasan:*
Tandai dulu: v = 0,6c (laju roket menurut bumi), u′ = 0,5c (laju peluru menurut roket). Searah → tanda sama-sama positif.
u′v/c² = 0,5 × 0,6 = 0,3.
u = (0,5c + 0,6c) / (1 + 0,3) = 1,1c / 1,3 ≈ **0,846c**.
Bandingkan Galileo: 0,5c + 0,6c = 1,1c (mustahil). Rumus relativistik menahannya jadi 0,846c — masih di bawah c. Aman.

**Contoh 2 — Mulai mikir.** Dua roket saling **mendekat**. Menurut bumi, masing-masing berlaju 0,8c. Berapa laju satu roket menurut roket lainnya?

*Pembahasan:*
Kuncinya **pindah kerangka**: kita "duduk" di roket A, lalu tanya seberapa cepat roket B mendekat.
Ambil v = 0,8c (laju kerangka A menurut bumi) dan u′ = 0,8c (laju B menurut bumi). Karena **saling mendekat**, kedua laju searah dalam perhitungan ini → tanda positif.
u′v/c² = 0,8 × 0,8 = 0,64.
u = (0,8c + 0,8c) / (1 + 0,64) = 1,6c / 1,64 ≈ **0,976c**.
Jadi roket B mendekat dengan 0,976c menurut roket A. Bukan 1,6c. Sangat dekat ke c tapi nggak pernah nyentuh.

**Contoh 3 — Menantang (HOTS).** Sebuah pesawat 0,5c memancarkan laser ke **depan**, dan pada saat yang sama menembakkan rudal 0,5c ke **belakang** (menurut pesawat). Menurut pengamat diam, berapa laju laser dan berapa laju rudal? Apa makna perbedaannya?

*Pembahasan:*
Dua hitungan, beda tanda.
Laser ke depan: u′ = c, v = 0,5c (searah, positif).
u = (c + 0,5c) / (1 + (c·0,5c)/c²) = 1,5c / (1 + 0,5) = 1,5c / 1,5 = **c**.
Rudal ke belakang: u′ = −0,5c (berlawanan arah gerak pesawat → tanda negatif), v = 0,5c.
u′v/c² = (−0,5)(0,5) = −0,25.
u = (−0,5c + 0,5c) / (1 − 0,25) = 0c / 0,75 = **0**.
Maknanya: laser tetap c (cahaya cuek sama gerak sumbernya — Postulat 2 lagi). Rudal yang ditembak mundur 0,5c dari pesawat yang maju 0,5c ternyata **diam** menurut bumi — persis kayak kamu melompat mundur dari skateboard yang maju dengan laju sama, kamu mendarat di tempat. Bedanya di sini hasilnya tetap konsisten karena pakai rumus relativistik, bukan keberuntungan angka.

## Miskonsepsi Umum

- ❌ "Kalau dua benda 0,8c saling mendekat, kecepatan relatifnya 1,6c." → ✅ Itu hasil Galileo yang **dilarang** di sini. Pakai rumus relativistik: hasilnya 0,976c. Penyebut (1 + u′v/c²) selalu menahan totalnya di bawah c.
- ❌ "Penyebutnya 1 + u′v/c², jadi aku harus bagi c-nya juga." → ✅ Kalau u′ dan v sudah ditulis dalam satuan c, suku u′v/c² itu cuma **angka koefisien dikali koefisien** (0,8 × 0,8 = 0,64), c-nya hilang. Jangan ikut bagi c lagi — itu bikin angkamu kacau.
- ❌ "Tanda u′ dan v selalu positif." → ✅ Tanda ikut **arah**. Searah → sama-sama positif; berlawanan → salah satunya negatif. Salah tanda = jawaban langsung salah, padahal hitungannya benar.
- ❌ "Rumus ini cuma berlaku buat cahaya / benda super cepat." → ✅ Rumus ini berlaku **selalu**, bahkan buat keretamu 30 km/jam. Cuma di laju rendah suku u′v/c² ≈ 0 jadi hasilnya nggak beda dari Galileo — makanya kamu nggak pernah ngeh.

## Koneksi & Aplikasi

- **Nyambung ke dilatasi waktu & kontraksi panjang (bagian sebelumnya):** rumus ini bukan datang dari langit — dia turunan langsung dari transformasi Lorentz yang juga melahirkan γ = 1/√(1 − v²/c²). Satu paket yang sama.
- **Menjaga Postulat 2 tetap utuh:** bukti u′ = c → u = c adalah jantung relativitas. Tanpa rumus ini, seluruh teori Einstein runtuh karena cahaya bakal punya laju berbeda buat tiap pengamat.
- **Di dunia nyata — akselerator partikel:** di LHC (CERN), proton ditabrakkan dari dua arah masing-masing ~0,999999c. Kalau pakai Galileo, kecepatan tumbukannya hampir 2c. Pakai rumus relativistik, tetap di bawah c — dan inilah hitungan yang dipakai fisikawan tiap hari supaya energi tabrakannya benar.
- **Astronomi:** cahaya dari galaksi yang bergerak menjauh sangat cepat tetap sampai ke teleskop kita dengan laju c (warnanya saja yang bergeser merah) — konsekuensi langsung dari rumus ini.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (Ingat: tulis dalam satuan c, perhatikan tanda arah.)

1. Roket 0,6c menembak peluru 0,3c ke depan (menurut roket). Berapa laju peluru menurut bumi?
2. Dua partikel saling mendekat, masing-masing 0,9c menurut lab. Berapa laju satu partikel menurut yang lain?
3. Pesawat 0,7c memancarkan cahaya ke depan. Berapa laju cahaya menurut pengamat diam? Buktikan dengan rumus.
4. Roket 0,5c menembak peluru 0,5c ke **belakang** (menurut roket). Berapa laju peluru menurut bumi?
5. (HOTS) Tunjukkan secara umum: jika u′ < c dan v < c, kenapa u dari rumus relativistik tidak mungkin ≥ c? (petunjuk: bandingkan pembilang dan penyebut.)

### Kunci Jawaban

1. u′v/c² = 0,3 × 0,6 = 0,18; u = (0,3c + 0,6c)/(1 + 0,18) = 0,9c/1,18 ≈ **0,763c**.
2. v = 0,9c, u′ = 0,9c (mendekat, positif); u′v/c² = 0,81; u = 1,8c/1,81 ≈ **0,994c**.
3. u′ = c: u = (c + 0,7c)/(1 + 0,7) = 1,7c/1,7 = **c**. Cahaya tetap c — Postulat 2 konsisten.
4. u′ = −0,5c, v = 0,5c; u′v/c² = −0,25; u = (−0,5c + 0,5c)/(1 − 0,25) = 0/0,75 = **0** (peluru diam menurut bumi).
5. Pembilang u′ + v dan penyebut 1 + u′v/c². Selisih c − u = c − (u′+v)/(1+u′v/c²) = [c(1 + u′v/c²) − (u′+v)] / (1+u′v/c²) = [(c − u′)(c − v)/c] / (1+u′v/c²). Karena u′ < c dan v < c, faktor (c − u′) dan (c − v) **keduanya positif**, jadi c − u > 0 → **u selalu < c**. Terbukti.

## Rangkuman

- Penjumlahan Galileo u = u′ + v cuma pendekatan; dia **pecah** mendekati c karena diam-diam mengandaikan waktu universal.
- Rumus benar: **u = (u′ + v) / (1 + u′·v/c²)** — penyebutnya adalah "rem" yang menahan hasil tetap ≤ c.
- Masukkan u′ = c → hasil selalu **c**: rumus ini memaksa Postulat 2 jadi benar, untuk semua pengamat.
- **Tanda ikut arah:** searah positif, berlawanan negatif. Salah tanda = salah jawaban.
- Di laju rendah suku u′v/c² ≈ 0, rumus balik ke Galileo — itu sebabnya koreksi ini tak terasa sehari-hari, tapi wajib di akselerator partikel.
