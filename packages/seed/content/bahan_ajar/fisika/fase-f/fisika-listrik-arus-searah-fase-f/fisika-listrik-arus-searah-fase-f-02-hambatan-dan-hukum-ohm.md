---
source_slug: fisika-listrik-arus-searah-fase-f
part: 2
part_title: Hambatan dan Hukum Ohm
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 2: Hambatan dan Hukum Ohm"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Hambatan dan Hukum Ohm

## Tujuan Bagian

Di bagian ini kita bedah tuntas apa itu hambatan dan kenapa Hukum Ohm sebenarnya cuma "akal sehat" yang dirumuskan. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** kawat punya hambatan — dari level tabrakan elektron, bukan cuma hafal rumus R = ρL/A.
- Memahami Hukum Ohm sebagai hubungan sebab-akibat (tegangan "mendorong", hambatan "menahan"), bukan sekadar V = I·R.
- Membaca grafik V–I dan tahu kapan sebuah komponen **ohmik** dan kapan **bukan**.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Apa yang Sebenarnya "Menghambat"?

Coba pikirkan dulu intuisinya. Di dalam kawat tembaga ada lautan elektron bebas yang bergerak acak ke segala arah — kayak orang di pasar yang sibuk lalu-lalang tanpa tujuan. Saat kamu pasang baterai, kamu memberi mereka **dorongan ke satu arah**. Tapi elektron-elektron itu nggak meluncur mulus; mereka terus **menabrak ion-ion logam** yang bergetar di tempatnya. Setiap tabrakan memperlambat mereka. Nah, "perlawanan" dari tabrakan-tabrakan inilah yang kita sebut **hambatan (R)**, satuannya **ohm (Ω)**.

Analogi yang pas: bayangkan kamu lari menembus kerumunan. Makin **panjang** lorong kerumunannya (L besar), makin sering kamu nabrak orang → makin susah. Makin **lebar** lorongnya (A besar), makin banyak ruang menghindar → makin gampang. Dan kalau orang-orangnya rapat atau galak (bahan dengan ρ besar), tiap meter terasa lebih berat. Tiga hal ini persis isi rumus hambatan jenis:

**R = ρ · L / A**

- ρ (rho) = **hambatan jenis** bahan (Ω·m) — sifat bawaan bahan, nggak peduli bentuknya.
- L = panjang kawat (m) — di pembilang, jadi makin panjang R makin **besar**.
- A = luas penampang (m²) — di penyebut, jadi makin tebal R makin **kecil**.

Perhatikan posisinya di rumus: L di atas, A di bawah. Itu bukan kebetulan — itu langsung mencerminkan intuisi "lorong panjang susah, lorong lebar gampang". Tembaga punya ρ ≈ 1,7 × 10⁻⁸ Ω·m (kecil banget) makanya jadi penghantar; karet punya ρ triliunan kali lebih besar, makanya jadi isolator pembungkus kabel.

**Sekarang Hukum Ohm.** Pertanyaannya: kalau aku kasih dorongan lebih kuat (tegangan V lebih besar), apa yang terjadi sama arusnya? Masuk akal kan kalau elektron didorong lebih keras, arus (I) ikut membesar. Dan kalau hambatannya (R) lebih besar, arusnya tertahan, jadi mengecil. Georg Ohm merangkum hubungan ini:

**V = I · R**

Baca pelan-pelan maknanya, jangan cuma hafal hurufnya:
- **V** = beda potensial / tegangan (volt) — ini "dorongan"-nya, sebab.
- **I** = kuat arus (ampere) — ini "alirannya", akibat.
- **R** = hambatan (ohm) — ini "penahannya", penghalang.

Susun ulang sesuai kebutuhan: **I = V / R** (arus naik kalau didorong lebih kuat atau hambatan diperkecil) dan **R = V / I** (hambatan = hasil ukur tegangan dibagi arus).

> **Soal grafik V–I — ini kuncinya.** Kalau kamu plot V (sumbu tegak) terhadap I (sumbu datar) untuk sebuah penghantar **ohmik**, hasilnya **garis lurus** lewat titik nol, dan **kemiringan garis = R**. Kenapa lurus? Karena R-nya tetap — V dan I selalu sebanding. Kalau grafiknya melengkung (R berubah-ubah, misalnya pada lampu pijar yang memanas), komponennya **non-ohmik**. Jangan keliru: kemiringan grafik V–I itu R, tapi kalau sumbunya dibalik (I vs V) kemiringannya jadi 1/R. Selalu cek dulu mana sumbu yang mana.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah resistor 20 Ω dialiri arus 0,5 A. Berapa beda potensial di ujung-ujungnya?

*Pembahasan:*
Ini Hukum Ohm langsung. Tinggal masukkan:
V = I · R = 0,5 × 20 = **10 V**. Selesai — dorongan 10 volt menghasilkan aliran 0,5 ampere lewat penahan 20 ohm.

**Contoh 2 — Menengah.** Kawat tembaga (ρ = 1,7 × 10⁻⁸ Ω·m) panjang 5 m, luas penampang 2 × 10⁻⁶ m². (a) Berapa hambatannya? (b) Kalau kawat ini disambung ke baterai 1,5 V, berapa arus yang lewat?

*Pembahasan:*
(a) Pakai rumus hambatan jenis:
R = ρ · L / A = (1,7 × 10⁻⁸ × 5) / (2 × 10⁻⁶)
Pembilang: 1,7 × 10⁻⁸ × 5 = 8,5 × 10⁻⁸.
R = 8,5 × 10⁻⁸ / 2 × 10⁻⁶ = **0,0425 Ω**. Kecil banget — memang itu tugas penghantar.
(b) Sekarang baru pakai Hukum Ohm: I = V / R = 1,5 / 0,0425 ≈ **35,3 A**. Lihat? Hambatan mungil bikin arus besar. (Makanya kawat penghantar nggak pernah dipakai sendirian tanpa beban — bisa korslet.)

**Contoh 3 — Menantang (HOTS).** Sebuah kawat punya hambatan 8 Ω. Kawat itu lalu **ditarik** sampai panjangnya jadi **dua kali** semula (volumenya tetap, jadi penampangnya menyusut). Berapa hambatan kawat sekarang?

*Pembahasan:*
Jebakannya: banyak orang jawab 16 Ω karena "L jadi 2×". Tapi tunggu — volume tetap, V = L · A. Kalau L jadi 2L, maka A harus jadi **A/2** supaya volume sama.
Masukkan ke R = ρL/A:
R_baru = ρ · (2L) / (A/2) = ρ · 2L · 2/A = **4 · (ρL/A)** = 4 × R_lama.
Jadi R_baru = 4 × 8 = **32 Ω**. Menarik kan — panjang naik 2× tapi hambatan naik 4×, karena penampangnya ikut mengecil. Selalu cek apakah A berubah juga.

## Miskonsepsi Umum

- ❌ "Hambatan jenis (ρ) berubah kalau kawatnya dipanjangin atau ditebelin." → ✅ ρ itu **sifat bahan**, cuma berubah kalau bahan atau suhunya berubah. Yang berubah saat kawat dipanjangin adalah R, bukan ρ. Jangan tukar peran keduanya.
- ❌ "Resistor besar berarti tegangannya pasti besar." → ✅ Tegangan ditentukan rangkaian, bukan cuma R. Dengan V = I·R, R besar bisa saja punya V kecil kalau arusnya kecil. R menentukan **hubungan** V dan I, bukan nilai V sendirian.
- ❌ "Semua komponen menuruti Hukum Ohm." → ✅ Cuma komponen **ohmik** (R tetap) yang grafik V–I-nya lurus. Lampu pijar, dioda, dan termistor itu **non-ohmik** — R-nya berubah terhadap suhu atau tegangan, grafiknya melengkung.
- ❌ "Kemiringan grafik V–I itu selalu R, apa pun sumbunya." → ✅ Hanya kalau **V di sumbu tegak, I di sumbu datar**. Kalau sumbunya dibalik (I vs V), kemiringannya jadi **1/R**. Baca label sumbu dulu sebelum hitung.

## Koneksi & Aplikasi

- **Nyambung ke bagian rangkaian seri-paralel berikutnya:** begitu kamu kuasai R tunggal dan V = I·R, menggabung banyak resistor cuma soal menjumlah dengan aturan yang tepat. Hukum Ohm tetap jadi alat utamanya.
- **Nyambung ke daya & energi listrik:** karena V = I·R, rumus daya P = V·I bisa ditulis ulang jadi P = I²R atau P = V²/R. Hambatan langsung menentukan berapa panas yang dibuang — itulah cara kerja elemen pemanas.
- **Di dunia nyata:** elemen setrika dan pemanas air sengaja dibuat dari kawat ber-ρ besar (nikrom) dan tipis-panjang supaya R besar → banyak panas. Sebaliknya, kabel instalasi rumah dibuat tembaga tebal supaya R kecil → energi nggak terbuang jadi panas di sepanjang kabel.
- **Sensor sehari-hari:** termistor (R berubah terhadap suhu) dipakai di termometer digital dan AC; LDR (R berubah terhadap cahaya) dipakai di lampu jalan otomatis. Keduanya justru memanfaatkan sifat **non-ohmik**.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Resistor dialiri arus 2 A saat dipasang pada tegangan 12 V. Berapa hambatannya?
2. Kawat nikrom (ρ = 1,1 × 10⁻⁶ Ω·m) panjang 2 m, luas penampang 5 × 10⁻⁷ m². Hitung hambatannya.
3. Sebuah resistor punya R = 50 Ω. Berapa arus yang lewat jika dipasang pada baterai 9 V?
4. Pada grafik V (sumbu tegak) terhadap I (sumbu datar) sebuah penghantar, garisnya lurus dan melewati titik (I = 0,4 A; V = 6 V). Berapa hambatannya?
5. (HOTS) Dua kawat dari bahan sama. Kawat B dua kali lebih panjang dan dua kali lebih tebal (luas penampang 2×) dibanding kawat A. Kalau hambatan A = 6 Ω, berapa hambatan B?

## Kunci Jawaban

1. R = V / I = 12 / 2 = **6 Ω**.
2. R = ρL/A = (1,1 × 10⁻⁶ × 2) / (5 × 10⁻⁷) = 2,2 × 10⁻⁶ / 5 × 10⁻⁷ = **4,4 Ω**.
3. I = V / R = 9 / 50 = **0,18 A**.
4. Kemiringan = V/I = 6 / 0,4 = **15 Ω** (V di sumbu tegak, jadi kemiringan = R langsung).
5. R = ρL/A. L jadi 2× (R naik 2×), A jadi 2× (R turun ½×). Gabung: 2 × ½ = 1 → R tidak berubah → **6 Ω**.

## Rangkuman

- Hambatan muncul dari **tabrakan elektron** dengan ion logam; makin panjang dan makin sempit kawatnya, makin sering nabrak → R makin besar.
- **R = ρ · L / A** — L di pembilang (panjang menambah R), A di penyebut (tebal mengurangi R), ρ sifat bawaan bahan.
- **Hukum Ohm V = I · R** itu hubungan sebab-akibat: tegangan mendorong, hambatan menahan, arus adalah hasilnya.
- Grafik V–I penghantar **ohmik** = garis lurus lewat titik nol, kemiringan = R; komponen non-ohmik (lampu pijar, dioda) grafiknya melengkung.
- Hati-hati saat dimensi kawat berubah dengan volume tetap — L dan A bisa berubah bersamaan, jadi cek keduanya sebelum hitung R baru.
