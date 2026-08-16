---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 2
part_title: Tegangan, Regangan, dan Modulus Young
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 2: Tegangan, Regangan, dan Modulus Young"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Tegangan, Regangan, dan Modulus Young

## Tujuan Bagian

Di bagian ini kita bedah tuntas tiga besaran yang jadi "bahasa" para insinyur saat bicara kekuatan bahan. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** kawat tipis lebih gampang putus daripada kawat tebal walau ditarik gaya sama — lewat ide tegangan.
- Membedakan tegangan, regangan, dan modulus Young; tahu mana yang punya satuan dan mana yang tidak, plus **kenapa** begitu.
- Menurunkan sendiri rumus E = σ/e dan paham bahwa modulus Young itu sifat **bahan**, bukan sifat benda.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan satuan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Gaya yang Sama, Rasa yang Beda

Coba pegang dua tali: satu seukuran tali tambang, satu setipis benang jahit. Gantungi keduanya dengan beban yang sama. Yang tipis putus duluan — kamu sudah tahu itu. Tapi pertanyaan yang jarang dijawab: **kenapa**, padahal gayanya kan sama persis?

Kuncinya: bukan total gaya yang menentukan putus-tidaknya bahan, melainkan **seberapa berdesakan** gaya itu di dalam bahan. Bayangkan gaya tarik harus "dipikul" beramai-ramai oleh semua serat di penampang tali. Tali tebal punya banyak serat → tiap serat cuma kebagian sedikit. Tali tipis punya sedikit serat → tiap serat kebagian beban besar → cepat menyerah. Besaran yang menangkap "gaya per satuan luas" inilah **tegangan**.

**Tegangan (stress):**

σ = F / A

dengan σ (sigma) = tegangan (N/m² alias Pascal, Pa), F = gaya tarik (N), A = luas penampang (m²).

Analogi paling kena: berdiri di tanah lembek pakai sepatu rata vs. hak tipis. Berat badanmu sama, tapi hak tipis menumpukan berat itu di luas kecil → tegangan ke tanah besar → kamu nyungsep. Luas penampang ada di **penyebut**, jadi makin kecil A, makin gede σ. Itulah alasan fisis kenapa yang tipis duluan putus.

**Regangan (strain):** tegangan bikin bahan menjawab dengan **memanjang**. Tapi memanjang 1 cm itu "banyak" atau "sedikit"? Tergantung panjang awalnya. Tambah 1 cm pada kawat 1 m itu sepele; tambah 1 cm pada kawat 10 cm itu drastis. Maka kita ukur perubahan panjang secara **relatif**:

e = ΔL / L

dengan e = regangan, ΔL = pertambahan panjang (m), L = panjang mula-mula (m). Perhatikan: meter dibagi meter → **e tidak bersatuan**. Ini bukan kebetulan; regangan memang "berapa persen" si bahan molor, jadi wajar tak berdimensi.

**Nah, sekarang yang menyatukan keduanya — modulus Young.** Kalau σ itu "seberapa keras kamu menarik" dan e itu "seberapa molor jawabannya", maka rasio keduanya menjawab pertanyaan: *seberapa keras kepala bahan ini menolak diregangkan?*

**Yuk turunkan sendiri.** Selama bahan masih elastis (belum melewati batas elastisitas), Hukum Hooke bilang regangan **sebanding** dengan tegangan: σ ∝ e. Konstanta pembandingnya kita namai E:

E = σ / e

Tinggal substitusi dua rumus tadi:

E = (F/A) / (ΔL/L) = (F · L) / (A · ΔL)

Satuan E = satuan σ (karena e tak bersatuan) = **Pa atau N/m²**. Maknanya: makin **besar** E, makin susah bahan itu molor untuk tegangan yang sama → bahan makin **kaku**.

Yang penting dipahami: E adalah **sidik jari bahan**, bukan sidik jari benda. Kawat baja pendek dan kawat baja panjang punya E yang sama persis, walau pertambahan panjangnya beda. Bandingkan: baja E ≈ 2 × 10¹¹ Pa, karet cuma ≈ 10⁶ Pa — baja sekitar 200.000 kali lebih kaku. Itu sebabnya rangka jembatan pakai baja, bukan karet.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Kawat dengan luas penampang 2 × 10⁻⁶ m² ditarik gaya 50 N dan panjangnya yang semula 4 m bertambah 2 mm. Hitung tegangan dan regangannya.

*Pembahasan:*
Samakan satuan dulu: ΔL = 2 mm = 2 × 10⁻³ m.
σ = F / A = 50 / (2 × 10⁻⁶) = **2,5 × 10⁷ Pa**.
e = ΔL / L = (2 × 10⁻³) / 4 = **5 × 10⁻⁴** (tak bersatuan). Selesai — tinggal masuk rumus.

**Contoh 2 — Menengah.** Sebuah kawat baja panjang 2 m, luas penampang 1 mm², ditarik gaya 200 N sehingga molor 2 mm. Hitung tegangan, regangan, dan modulus Young.

*Pembahasan:*
Hati-hati di satuan luas: 1 mm² = (10⁻³ m)² = **1 × 10⁻⁶ m²** (bukan 10⁻³!). Dan ΔL = 2 mm = 2 × 10⁻³ m.
σ = 200 / (1 × 10⁻⁶) = **2 × 10⁸ Pa**.
e = (2 × 10⁻³) / 2 = **1 × 10⁻³**.
E = σ / e = (2 × 10⁸) / (1 × 10⁻³) = **2 × 10¹¹ N/m²**. Pas dengan nilai baja — masuk akal kan?

**Contoh 3 — Menantang (HOTS).** Dua kawat dari bahan **sama** (E sama). Kawat B panjangnya **dua kali** kawat A dan diameternya juga **dua kali** kawat A. Keduanya ditarik gaya yang sama. Pertambahan panjang kawat B berapa kali pertambahan panjang kawat A?

*Pembahasan:*
Susun ulang rumus untuk dapat ΔL: dari E = (F·L)/(A·ΔL) → ΔL = (F · L) / (A · E).
Karena F dan E sama untuk kedua kawat, kita cuma perlu bandingkan L/A.
- Panjang: L_B = 2 L_A.
- Luas: A ∝ diameter², dan diameter B = 2× → A_B = 2² · A_A = **4 A_A**.
Jadi ΔL_B / ΔL_A = (L_B/A_B) ÷ (L_A/A_A) = (2/4) = **½**.
Kawat B molor **setengahnya** kawat A. Lebih panjang harusnya bikin molor lebih banyak, tapi penampang yang 4× lebih gemuk menang telak — jebakan klasik HOTS: jangan lihat satu faktor saja.

## Miskonsepsi Umum

- ❌ "Modulus Young tergantung panjang dan tebal kawat." → ✅ E itu sifat **bahan**, bukan sifat benda. Potong kawat baja jadi sependek apa pun, E-nya tetap ~2 × 10¹¹ Pa. Yang berubah karena panjang/tebal itu **pertambahan panjangnya (ΔL)**, bukan E.
- ❌ "1 mm² = 1 × 10⁻³ m²." → ✅ Ini satuan **luas**, jadi dikuadratkan: 1 mm = 10⁻³ m → 1 mm² = (10⁻³)² = **1 × 10⁻⁶ m²**. Salah di sini bikin tegangan meleset 1000 kali lipat — penyebab error nomor satu di bab ini.
- ❌ "Regangan punya satuan meter karena soal perubahan panjang." → ✅ Regangan = meter ÷ meter = **tak bersatuan**. Yang bersatuan meter itu ΔL; regangan adalah perbandingannya terhadap L.
- ❌ "Makin besar modulus Young, makin gampang bahan memanjang." → ✅ Justru kebalikannya. E besar = bahan **kaku** = susah molor. Untuk tegangan sama, E besar memberi regangan **kecil** (e = σ/E).

## Koneksi & Aplikasi

- **Nyambung ke Bagian sebelumnya (Hukum Hooke):** rumus pegas F = k·ΔL dan rumus bahan E = σ/e itu "saudara". Kalau kamu gabung, akan ketemu k = (A·E)/L — artinya konstanta pegas sebuah kawat ditentukan oleh bahannya (E), tebalnya (A), dan panjangnya (L). Modulus Young adalah versi "murni bahan" dari konstanta pegas.
- **Nyambung ke energi (Bagian berikutnya):** sama seperti pegas menyimpan energi ½k·ΔL², kawat yang teregang menyimpan energi elastik — dasar dari per-pegas, busur panah, sampai trampolin.
- **Di dunia nyata:** insinyur sipil memilih baja untuk jembatan justru karena E-nya besar — lantai jembatan boleh "menjawab" beban truk hanya dengan regangan sangat kecil supaya tetap aman dan tidak melendut berlebihan. Sebaliknya, ban dan sol sepatu sengaja pakai karet (E kecil) supaya empuk dan menyerap guncangan.
- **Tubuhmu sendiri:** tulang punya E ≈ 1,6 × 10¹⁰ Pa — kaku tapi tetap sedikit lentur, kompromi alami biar kuat menahan beban tanpa langsung patah getas.
- **Perbandingan kekakuan material dalam teknik:**

| Bahan | Modulus Young E (Pa) | Sifat |
|---|---|---|
| Karet | ~10⁶ | Sangat lentur, elastis |
| Tulang | 1,6×10¹⁰ | Kaku tapi lentur secukupnya |
| Kayu (searah serat) | ~10¹⁰ | Kaku, anisotropik |
| Aluminium | 7×10¹⁰ | Kaku, ringan |
| Baja | 2×10¹¹ | Sangat kaku, standar konstruksi |
| Berlian | 1,2×10¹² | Paling kaku yang diketahui alam |

Perhatikan bahwa baja 200.000 kali lebih kaku dari karet — itulah sebabnya jembatan gantung memakai kabel baja, bukan karet, meskipun keduanya sama-sama elastis. Karet akan melar beberapa kilometer sebelum mencapai tegangan yang sama dengan melarnya baja beberapa sentimeter.
- **Keramik dan getas (brittle):** keramik, kaca, dan beton memiliki E yang cukup besar namun hampir tidak memiliki daerah plastis. Begitu melampaui batas elastis, mereka langsung patah tanpa peringatan. Berbeda dengan baja yang akan melar (menguning/deformasi) lebih dulu sebelum putus — sifat ini disebut **duktilitas**, dan inilah yang membuat baja lebih aman untuk rangka bangunan karena memberi tanda bahaya sebelum keruntuhan total.
- **Desain jembatan gantung:** kabel utama jembatan gantung (seperti Jembatan Golden Gate) harus menahan beban yang sangat besar. Insinyur memilih baja dengan E tinggi agar regangan kabel tetap kecil — kabel sepanjang 2 km hanya akan melar beberapa meter saat dibebani penuh, bukan puluhan meter. Regangan yang terkontrol ini penting agar lantai jembatan tidak melendut berlebihan dan tetap aman dilalui kendaraan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Kawat luas penampang 4 × 10⁻⁶ m² ditarik gaya 80 N. Hitung tegangannya.
2. Tali panjang 5 m bertambah 2,5 mm saat ditarik. Hitung regangannya.
3. Sebuah kawat panjang 3 m, luas penampang 2 × 10⁻⁶ m², ditarik gaya 120 N sehingga molor 0,9 mm. Hitung modulus Young bahannya.
4. (HOTS) Dua kawat dari bahan sama dan panjang sama ditarik gaya sama. Kawat P berdiameter 1 mm, kawat Q berdiameter 2 mm. Berapa perbandingan pertambahan panjang ΔL_P : ΔL_Q?
5. (HOTS) Kawat tembaga (E = 1,1 × 10¹¹ Pa) panjang 2 m, luas penampang 1 × 10⁻⁶ m². Berapa gaya yang dibutuhkan agar ia molor 1 mm?

## Kunci Jawaban

1. σ = F/A = 80 / (4 × 10⁻⁶) = **2 × 10⁷ Pa**.
2. e = ΔL/L = (2,5 × 10⁻³) / 5 = **5 × 10⁻⁴** (tak bersatuan).
3. σ = 120 / (2 × 10⁻⁶) = 6 × 10⁷ Pa; e = (0,9 × 10⁻³)/3 = 3 × 10⁻⁴; E = σ/e = (6 × 10⁷)/(3 × 10⁻⁴) = **2 × 10¹¹ Pa**.
4. ΔL ∝ 1/A dan A ∝ diameter². Diameter Q = 2× → A_Q = 4 A_P → ΔL_P : ΔL_Q = A_Q : A_P = **4 : 1** (kawat tipis P molor 4× lebih banyak).
5. Dari E = (F·L)/(A·ΔL) → F = (E·A·ΔL)/L = (1,1 × 10¹¹ · 1 × 10⁻⁶ · 1 × 10⁻³) / 2 = (1,1 × 10²)/2 = **55 N**.

## Rangkuman

- **Tegangan** σ = F/A: gaya per satuan luas penampang (Pa). Luas di penyebut → kawat tipis bertegangan besar → cepat putus.
- **Regangan** e = ΔL/L: pertambahan panjang **relatif** terhadap panjang awal — **tak bersatuan**.
- **Modulus Young** E = σ/e = (F·L)/(A·ΔL): ukuran **kekakuan bahan**, satuan Pa. Makin besar E, makin kaku (regangan kecil untuk tegangan sama).
- E adalah **sifat bahan**, bukan sifat benda — tak berubah karena panjang atau tebal kawat. Baja (≈ 2 × 10¹¹ Pa) ≫ karet (≈ 10⁶ Pa).
- Jebakan terbesar: konversi satuan luas (1 mm² = 10⁻⁶ m², bukan 10⁻³). Samakan semua satuan ke SI sebelum menghitung.
