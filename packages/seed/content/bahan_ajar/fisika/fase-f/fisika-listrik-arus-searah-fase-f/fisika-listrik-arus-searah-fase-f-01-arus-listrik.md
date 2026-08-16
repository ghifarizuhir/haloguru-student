---
source_slug: fisika-listrik-arus-searah-fase-f
part: 1
part_title: Arus Listrik
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 1: Arus Listrik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Arus Listrik

## Tujuan Bagian

Di bagian ini kita bedah pelan-pelan apa sebenarnya yang "mengalir" di kabel. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** arus itu I = Q/t, dan apa makna fisis di balik angka 1 ampere.
- Menghitung berapa banyak elektron yang lewat dari sekadar nilai arus dan waktu.
- Membedakan arah arus konvensional vs arah gerak elektron — dan tahu kenapa keduanya beda.
- Lolos dari jebakan klasik: ngira elektron ngebut secepat cahaya, atau arus "habis" setelah lewat lampu.

## Konsep Mendalam: Apa yang Sebenarnya Mengalir?

Coba pikirkan dulu pertanyaan sederhana ini: kalau kamu nyalakan saklar, lampu langsung nyala **seketika**. Berarti elektron-nya lari dari saklar ke lampu secepat kilat, dong? Ternyata **nggak**. Ini salah satu hal paling mengejutkan tentang listrik, dan kita bongkar di sini.

Bayangkan kawat penghantar itu seperti pipa yang **sudah penuh** kelereng dari ujung ke ujung. Begitu kamu dorong satu kelereng di ujung kiri, kelereng di ujung kanan langsung keluar — padahal kelereng yang kamu dorong tadi cuma gerak beberapa milimeter. Yang merambat cepat itu **dorongannya** (medan listrik, mendekati kecepatan cahaya), bukan kelereng-nya. Elektron di kawat sebenarnya merayap pelan banget, namanya **kecepatan hanyut (drift)** — ordenya cuma sepersekian milimeter per detik. Aneh kan? Tapi karena kawat penuh elektron dari ujung ke ujung, begitu didorong, yang di ujung sana langsung jalan.

Nah, sekarang kita definisikan **arus** secara presisi. Arus listrik adalah **seberapa banyak muatan yang lewat satu penampang kawat tiap detik**. Bukan seberapa cepat satu elektron, tapi seberapa "ramai" lalu lintas muatannya. Makanya rumusnya:

- **I = Q / t**

dengan I dalam **ampere (A)**, Q muatan dalam **coulomb (C)**, dan t waktu dalam **sekon (s)**.

Dari sini definisi 1 ampere jadi punya makna: **1 A = 1 C/s**. Artinya tiap detik ada 1 coulomb muatan menyeberangi penampang itu. Dan 1 coulomb itu... banyak banget elektron. Yuk hitung. Satu elektron bawa muatan:

- **e = 1,6 × 10⁻¹⁹ C**

Jadi untuk dapat 1 coulomb butuh n = Q/e = 1 / (1,6 × 10⁻¹⁹) ≈ **6,25 × 10¹⁸ elektron**. Enam miliar miliar elektron lewat tiap detik buat arus yang cuma 1 ampere! Hubungan ini yang menjembatani dunia mikro (elektron) ke dunia makro (jarum ampere meter):

- **Q = n · e**  →  gabung dengan I = Q/t jadi **I = n·e / t**

Satu lagi yang penting: **kenapa** muatan mau mengalir? Muatan nggak gerak sendiri — dia butuh **didorong**. Pendorongnya adalah **beda potensial (tegangan)**. Analoginya air di pipa: air baru mengalir kalau ada beda ketinggian/tekanan antara dua ujung. Tegangan = beda "ketinggian" listrik. Dan jalurnya harus **tertutup** (nggak ada kabel putus), karena elektron nggak bisa loncat ke udara. Jadi dua syarat arus mengalir: **rangkaian tertutup** + **ada beda potensial**. Hilang salah satu, arus = nol.

Soal arah — ini sering bikin bingung. Ada dua "arah":
- **Arah gerak elektron:** dari kutub **negatif** ke **positif** (di rangkaian luar).
- **Arah arus konvensional:** disepakati **kebalikannya** — dari **positif** ke **negatif**.

Kenapa kebalik? Karena konvensi ini dibuat Benjamin Franklin **sebelum** orang tahu yang gerak itu elektron negatif. Dia nebak yang mengalir muatan positif. Tebakannya meleset, tapi kadung dipakai di seluruh dunia. Jadi sekarang kita pakai **arah konvensional** di semua analisis rangkaian, dan diam-diam ingat: elektronnya sebenarnya jalan ke arah sebaliknya.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Muatan 90 C mengalir lewat kawat selama 1,5 menit. Berapa kuat arusnya?

*Pembahasan:*
Hati-hati di satuan dulu — t harus sekon. t = 1,5 × 60 = 90 s.
I = Q/t = 90 / 90 = **1 A**. Selesai, tinggal jaga satuannya konsisten.

**Contoh 2 — Menengah.** Sebuah lampu LED dialiri arus 0,2 A. Berapa banyak elektron yang melewati filamen tiap detik?

*Pembahasan:*
"Tiap detik" berarti t = 1 s, jadi muatan yang lewat Q = I·t = 0,2 × 1 = 0,2 C.
Banyak elektron: n = Q/e = 0,2 / (1,6 × 10⁻¹⁹).
Pisahkan angkanya: 0,2/1,6 = 0,125, dan 1/10⁻¹⁹ = 10¹⁹.
n = 0,125 × 10¹⁹ = **1,25 × 10¹⁸ elektron**. Cuma buat arus seperlima ampere — banyak banget kan?

**Contoh 3 — Menantang (HOTS).** Sebuah charger ponsel tertulis "output 2 A". Kamu colok selama 30 menit. (a) Berapa total muatan yang mengalir? (b) Kalau baterai ponsel kapasitasnya 3000 mAh, kira-kira berapa persen terisi (anggap arus tetap 2 A)? (c) Berapa total elektron yang masuk?

*Pembahasan:*
(a) t = 30 menit = 1800 s. Q = I·t = 2 × 1800 = **3600 C**.
(b) Trik di sini: "mAh" itu sebenarnya satuan **muatan**, bukan arus. 1 Ah = arus 1 A selama 1 jam = 1 × 3600 = 3600 C. Jadi 3000 mAh = 3 Ah = 3 × 3600 = 10800 C kapasitas penuh.
Selama 30 menit kamu masukkan 3600 C, alias 3600/10800 = **1/3 ≈ 33%**. Masuk akal — kamu ngecas setengah jam, baterai kapasitasnya cukup buat 1,5 jam pada 2 A.
(c) n = Q/e = 3600 / (1,6 × 10⁻¹⁹) = 2250 × 10¹⁹ = **2,25 × 10²² elektron**.

## Miskonsepsi Umum

- ❌ "Elektron mengalir secepat cahaya, makanya lampu langsung nyala." → ✅ Yang merambat cepat itu **medan listrik / dorongannya**, bukan elektronnya. Elektron sendiri merayap pelan (drift, < 1 mm/s). Kawat sudah penuh elektron, jadi begitu didorong, yang di ujung langsung jalan — seperti pipa penuh kelereng.
- ❌ "Arus habis / berkurang setelah melewati lampu." → ✅ Muatan **tidak hilang**. Arus yang masuk lampu sama persis dengan yang keluar. Yang "terpakai" di lampu adalah **energi** (jadi cahaya & panas), bukan jumlah muatannya. Arus itu kekal di rangkaian seri.
- ❌ "Arah arus = arah gerak elektron." → ✅ Justru **berlawanan**. Arus konvensional dari + ke −, elektron dari − ke +. Ini cuma soal kesepakatan sejarah, tapi di soal kamu wajib pakai arah konvensional.
- ❌ "Ampere dan coulomb itu sama saja, sama-sama ukuran listrik." → ✅ **Beda**. Coulomb = jumlah muatan (kuantitas). Ampere = laju aliran muatan (muatan per detik). Mirip beda antara "liter air" dan "liter per detik".

## Koneksi & Aplikasi

- **Nyambung ke Hukum Ohm (bagian berikutnya):** arus yang kita definisikan di sini adalah I dalam V = I·R. Tanpa paham I = Q/t, rumus Ohm cuma hafalan kosong.
- **Nyambung ke daya & energi listrik:** muatan yang mengalir (Q) dikali tegangan (V) memberi energi W = Q·V — fondasi buat hitung tagihan listrik nanti.
- **Sehari-hari — kapasitas baterai (mAh):** spesifikasi powerbank "10000 mAh" itu sebenarnya cara menyatakan **muatan total** yang bisa dia simpan. Makin besar mAh, makin lama dia bisa nyuplai arus tertentu.
- **Keselamatan:** yang berbahaya buat tubuh bukan tegangan saja, tapi **arus** yang lewat. Arus sekitar 0,1 A lewat jantung sudah bisa fatal — makanya konsep "berapa muatan per detik" ini benar-benar soal hidup-mati.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Arus 4 A mengalir melalui kawat selama 5 sekon. Berapa muatan yang lewat?
2. Dalam 10 sekon, 50 C muatan melewati penampang kawat. Berapa kuat arusnya?
3. Berapa banyak elektron melewati lampu yang dialiri arus 1,6 A selama 1 sekon?
4. Sebuah aki bertuliskan 5 Ah. Kalau dipakai menyuplai arus tetap 0,5 A, berapa lama (jam) aki bertahan sebelum habis?
5. (HOTS) Dua kawat A dan B dialiri arus sama 3 A. Kawat A lebih tebal dari B. Apakah jumlah muatan yang lewat tiap detik sama? Lalu kenapa elektron di kawat tipis B justru "merayap lebih cepat"?

### Kunci Jawaban

1. Q = I·t = 4 × 5 = **20 C**.
2. I = Q/t = 50 / 10 = **5 A**.
3. n = Q/e = (I·t)/e = (1,6 × 1) / (1,6 × 10⁻¹⁹) = **1 × 10¹⁹ elektron**.
4. 5 Ah artinya bertahan 5 jam pada 1 A. Pada 0,5 A: t = 5 / 0,5 = **10 jam** (muatan total 5 Ah dibagi arus 0,5 A).
5. Muatan per detik **sama** — namanya juga arus sama (3 A = 3 C/s di kedua kawat). Tapi di kawat tipis B penampangnya lebih sempit, jadi supaya jumlah muatan per detik tetap sama, tiap elektron harus **bergerak lebih cepat** (drift lebih tinggi). Ibarat sungai: bagian yang menyempit, airnya mengalir lebih deras.

## Rangkuman

- Arus listrik = laju aliran muatan: **I = Q/t**, satuannya ampere; **1 A = 1 C/s**.
- Yang merambat cepat saat lampu nyala adalah medan/dorongannya, bukan elektronnya — elektron sendiri merayap pelan (drift).
- Hubungan mikro–makro: **Q = n·e**, dengan e = 1,6 × 10⁻¹⁹ C; 1 coulomb ≈ 6,25 × 10¹⁸ elektron.
- Arah arus konvensional (+ → −) **berlawanan** dengan arah gerak elektron (− → +) — warisan tebakan sejarah.
- Arus hanya mengalir bila rangkaian **tertutup** dan ada **beda potensial**; muatan kekal — yang "terpakai" di komponen adalah energi, bukan muatannya.
