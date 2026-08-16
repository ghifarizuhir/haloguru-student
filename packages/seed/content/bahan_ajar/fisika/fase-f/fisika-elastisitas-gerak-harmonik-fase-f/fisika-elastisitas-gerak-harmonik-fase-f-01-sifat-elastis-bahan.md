---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 1
part_title: Sifat Elastis Bahan
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 1: Sifat Elastis Bahan"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Sifat Elastis Bahan

## Tujuan Bagian

Di ringkasan kamu sudah tahu beda benda elastis dan plastis. Di sini kita masuk lebih
dalam — bukan cuma "apa", tapi "seberapa". Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** elastis butuh tiga besaran, bukan satu: tegangan, regangan, dan modulus.
- Menurunkan sendiri rumus tegangan (σ), regangan (ε), dan modulus Young (E) dari pengertiannya.
- Membaca **grafik tegangan-regangan** dan menunjuk di mana batas elastis, deformasi plastis, dan titik patah.
- Lolos dari jebakan klasik: "kawat tebal lebih elastis", "molor lebih banyak = lebih elastis".

## Konsep Mendalam: Dari "Kembali atau Nggak" ke Angka

Ringkasan tadi cuma jawab pertanyaan ya/tidak: benda kembali ke bentuk asal atau tidak.
Tapi coba pikirkan satu hal: kalau aku kasih kamu dua kawat — satu tipis, satu tebal — dan
kutarik dengan gaya yang sama, mana yang lebih panjang molornya? Yang tipis, kan. Lalu apa
adil bilang kawat tipis "lebih lemah"? Belum tentu — bisa jadi bahannya sama persis, cuma
ukurannya beda.

Nah di sinilah fisikawan butuh besaran yang **tidak peduli ukuran**, cuma peduli **bahan**.
Itulah kenapa muncul tiga konsep ini.

**1. Tegangan (stress), σ — "seberapa padat gaya itu dirasakan".**
Gaya 100 N di kawat tipis terasa "sesak", di kawat tebal terasa "longgar". Yang menentukan
bukan gaya total, tapi gaya **per satuan luas penampang**. Jadi:

σ = F / A

dengan F gaya tarik (N) dan A luas penampang (m²). Satuannya N/m² = **pascal (Pa)**.
Bayangkan menginjak salju pakai sepatu biasa (nyelos) vs pakai papan ski (mengambang) —
gaya beratmu sama, tapi tegangan ke salju beda karena luasnya beda. Persis ide yang sama.

**2. Regangan (strain), ε — "seberapa banyak molornya, relatif".**
Pertambahan panjang 1 cm itu besar buat kawat 10 cm, tapi sepele buat kawat 10 m. Jadi yang
adil dibandingkan bukan ΔL mentah, tapi ΔL **dibagi panjang awalnya**:

ε = ΔL / L₀

Karena meter dibagi meter, regangan itu **tanpa satuan** (cuma angka, sering ditulis %).

**3. Modulus Young (E) — "sidik jari kekakuan bahan".**
Kalau kamu plot tegangan vs regangan untuk satu bahan, di daerah elastis grafiknya **garis
lurus**. Kemiringan garis itu konstan dan khas tiap bahan — itulah modulus Young:

E = σ / ε = (F / A) / (ΔL / L₀) = F·L₀ / (A·ΔL)

E besar = bahan **kaku** (susah molor, contoh baja ≈ 2×10¹¹ Pa). E kecil = bahan **lentur**
(gampang molor, contoh karet ≈ 10⁶ Pa). Yang keren: E **tidak berubah** walau kawatnya kamu
potong jadi pendek atau ganti yang lebih tebal — karena ukuran sudah "dibersihkan" lewat A
dan L₀. Itulah kenapa E disebut sifat **bahan**, bukan sifat benda.

> **Hubungan ke grafik tegangan-regangan.** Tarik kawat pelan-pelan sambil dicatat:
> mula-mula σ naik **lurus** seiring ε (daerah elastis, di sini Hukum Hooke berlaku, E =
> kemiringan). Lewat **batas elastis**, garis mulai bengkok — kawat masuk **daerah plastis**,
> molor permanen. Terus ditarik, sampai tegangan tertinggi (**kekuatan tarik**), lalu kawat
> mengecil di satu titik dan akhirnya **putus di titik patah**. Satu grafik ini merangkum
> seluruh cerita bab ini.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Kawat dengan luas penampang 2 mm² ditarik gaya 40 N. Berapa
tegangannya?

*Pembahasan:*
Samakan satuan dulu — ini langkah yang paling sering bikin salah. 2 mm² = 2×10⁻⁶ m².
σ = F / A = 40 / (2×10⁻⁶) = **2×10⁷ Pa** (atau 20 MPa). Selesai, tinggal masukkan rumus.

**Contoh 2 — Menengah.** Kawat baja panjang 4 m, luas penampang 0,5 mm², ditarik gaya 50 N
dan bertambah panjang 2 mm. Hitung modulus Young baja itu.

*Pembahasan:*
Samakan satuan: A = 0,5 mm² = 0,5×10⁻⁶ m² = 5×10⁻⁷ m²; ΔL = 2 mm = 2×10⁻³ m; L₀ = 4 m.
Hitung bertahap biar nggak nyasar:
- σ = F/A = 50 / (5×10⁻⁷) = 1×10⁸ Pa
- ε = ΔL/L₀ = 2×10⁻³ / 4 = 5×10⁻⁴
- E = σ/ε = 1×10⁸ / 5×10⁻⁴ = **2×10¹¹ Pa**.
Angkanya pas dengan baja — masuk akal.

**Contoh 3 — Menantang (HOTS).** Dua kawat dari bahan yang **sama** (E sama). Kawat B punya
panjang **dua kali** kawat A dan diameter **dua kali** kawat A. Kalau keduanya ditarik gaya
yang sama, berapa perbandingan pertambahan panjang ΔL_B : ΔL_A?

*Pembahasan:*
Balik rumusnya ke ΔL: dari E = F·L₀/(A·ΔL) → ΔL = F·L₀ / (A·E).
Gaya sama, E sama, jadi ΔL cuma bergantung pada L₀/A.
- Panjang dua kali → L₀ naik faktor 2 → ΔL naik 2×.
- Diameter dua kali → luas A = ¼·π·d² naik faktor 4 (luas ikut kuadrat diameter!) → ΔL turun 4×.
Gabung: ΔL_B / ΔL_A = 2 / 4 = **1/2**. Jadi kawat yang lebih panjang **dan** lebih tebal itu
justru molornya **setengah** kawat A. Jebakannya ada di kata "diameter dua kali" — itu luas
**empat kali**, bukan dua kali.

## Miskonsepsi Umum

- ❌ "Kawat yang molornya paling banyak berarti paling elastis." → ✅ Molor banyak justru
  tanda bahan **lentur** (E kecil), bukan "paling elastis". Elastis itu soal **kembali atau
  tidak** setelah dilepas, bukan soal seberapa jauh molornya. Karet molor jauh tapi E-nya
  kecil; baja molor sedikit tapi sama-sama elastis.
- ❌ "Kawat tebal lebih elastis daripada kawat tipis dari bahan sama." → ✅ Modulus Young E
  **sama** untuk bahan yang sama, setebal apa pun. Yang beda cuma seberapa banyak ia molor
  (ΔL), bukan sifat elastisnya. Tebal cuma bikin lebih "kuat menahan", bukan lebih elastis.
- ❌ "Tegangan itu sama saja dengan gaya." → ✅ Tegangan = gaya **per luas** (σ = F/A). Gaya
  sama di penampang lebih kecil = tegangan lebih besar. Itu sebabnya benang tipis putus
  duluan walau ditarik gaya yang sama dengan tali tebal.
- ❌ "Begitu lewat batas elastis, kawat langsung putus." → ✅ Ada tahap di antaranya:
  lewat batas elastis dulu masuk **daerah plastis** (molor permanen tapi belum putus), baru
  setelah mencapai titik patah ia benar-benar putus.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** modulus Young E ini adalah versi "umum" dari konstanta
  pegas k yang akan kamu pakai di Hukum Hooke. Bahkan k bisa diturunkan dari E lewat
  k = E·A/L₀ — jadi pegas yang lebih pendek atau lebih tebal otomatis lebih kaku.
- **Teknik sipil & jembatan:** insinyur memilih baja karena E besar — jembatan boleh melentur
  sedikit saat dilewati truk, tapi harus **kembali lurus** setelahnya. Kalau pernah lewat
  batas elastis, lenturannya jadi permanen dan itu tanda bahaya.
- **Sehari-hari:** tali pendaki gunung sengaja dibuat agak elastis (E lebih kecil) supaya saat
  pendaki jatuh, tali meregang dan memperlama hentakan — gaya kejutnya jadi lebih lembut,
  bukan menyentak putus.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya.

1. Kawat luas penampang 4 mm² ditarik gaya 120 N. Berapa tegangannya (dalam Pa)?
2. Tali panjang 2 m bertambah panjang 5 mm saat ditarik. Berapa regangannya?
3. Kawat tembaga L₀ = 1 m, A = 1×10⁻⁶ m², ditarik 110 N dan molor 1 mm. Hitung modulus Young-nya.
4. Dua kawat bahan sama, gaya tarik sama. Kawat Q panjangnya 3× kawat P, tapi luas penampangnya juga 3× kawat P. Bandingkan ΔL_Q : ΔL_P.
5. (HOTS) Kawat ditarik dan ternyata molor permanen 0,3 mm walau gayanya sudah dilepas. Daerah mana yang sudah dilewati kawat ini, dan apa artinya soal grafik tegangan-regangannya?

## Kunci Jawaban

1. σ = 120 / (4×10⁻⁶) = **3×10⁷ Pa** (30 MPa).
2. ε = 5×10⁻³ / 2 = **2,5×10⁻³** (atau 0,25%).
3. σ = 110/(1×10⁻⁶) = 1,1×10⁸ Pa; ε = 1×10⁻³/1 = 1×10⁻³; E = σ/ε = **1,1×10¹¹ Pa** (cocok untuk tembaga).
4. ΔL ∝ L₀/A. L₀ naik 3×, A naik 3× → saling meniadakan → ΔL_Q : ΔL_P = **1 : 1** (sama).
5. Sudah lewat **batas elastis** dan masuk **daerah plastis**. Di grafik σ-ε, titik kerjanya sudah melewati bagian garis lurus (di mana E berlaku) dan masuk bagian yang membengkok — makanya tidak balik ke regangan nol saat gaya dilepas.

## Rangkuman

- Elastis bukan sekadar "kembali atau tidak" — untuk membandingkan **bahan**, kita pakai tiga
  besaran bebas-ukuran: tegangan, regangan, modulus.
- **Tegangan** σ = F/A (Pa) = seberapa padat gaya per luas; **regangan** ε = ΔL/L₀ (tanpa
  satuan) = molor relatif.
- **Modulus Young** E = σ/ε = sidik jari kekakuan bahan; besar = kaku (baja), kecil = lentur
  (karet). E tetap walau ukuran benda diubah.
- Grafik tegangan-regangan: garis lurus (elastis, E = kemiringan) → batas elastis → daerah
  plastis (molor permanen) → titik patah (putus).
- Hati-hati: molor banyak ≠ lebih elastis; kawat tebal ≠ lebih elastis; diameter 2× = luas 4×.
