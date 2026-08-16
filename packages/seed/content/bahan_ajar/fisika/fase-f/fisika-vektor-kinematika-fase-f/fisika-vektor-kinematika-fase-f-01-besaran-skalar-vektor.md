---
source_slug: fisika-vektor-kinematika-fase-f
part: 1
part_title: Besaran Skalar dan Besaran Vektor
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar · Bag. 1: Besaran Skalar dan Besaran Vektor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Besaran Skalar dan Besaran Vektor

## Tujuan Bagian

Di bagian ini kita kupas tuntas beda skalar dan vektor — bukan cuma hafal contohnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** sebagian besaran butuh arah dan sebagian tidak — dari makna fisisnya, bukan sekadar daftar.
- Membedakan jarak vs perpindahan dan kelajuan vs kecepatan, lengkap dengan kapan keduanya bisa beda jauh.
- Menulis dan menggambar vektor dengan benar (notasi, komponen, besar |A|).
- Lolos dari jebakan klasik: "tanda minus", "besar perpindahan ≤ jarak", dan teman-temannya.

## Konsep Mendalam: Kenapa Sebagian Besaran Butuh Arah?

Coba pikirkan satu pertanyaan dulu. Kalau aku bilang "geser kursi itu 2 meter", apakah kamu bisa langsung melakukannya? Belum, kan? Kamu pasti nanya: "**ke mana**?" Tapi kalau aku bilang "tuang 2 liter air", kamu nggak butuh arah apa-apa — langsung jalan.

Nah, dari situ lahir pembagian besaran di fisika:
- **Skalar** = besaran yang **lengkap hanya dengan angka + satuan**. Massa 3 kg, suhu 28 °C, waktu 10 s. Nggak ada "ke mana"-nya, dan memang nggak perlu.
- **Vektor** = besaran yang **belum lengkap tanpa arah**. Perpindahan, kecepatan, gaya, percepatan. "Gaya 10 N" itu setengah jawaban; "10 N ke kanan" baru utuh.

Kenapa bedanya penting banget? Karena **cara menjumlahkannya beda total.** Skalar dijumlah seperti angka biasa: 5 km + 3 km = 8 km, titik. Tapi vektor? 3 N ke kanan + 4 N ke atas **bukan** 7 N — hasilnya 5 N miring (nanti kamu lihat kenapa di bagian Operasi Vektor). Begitu arah ikut main, aritmetika SD nggak cukup lagi.

**Makna fisis arah.** Arah di vektor itu bukan hiasan — dia membawa informasi nyata. Mobil 60 km/jam ke utara dan 60 km/jam ke selatan punya **kelajuan sama** tapi **kecepatan berbeda**, dan bedanya nyata: kalau keduanya tabrakan, arah itu yang menentukan segalanya. Itu sebabnya di fisika kita pakai **tanda** (+ dan −) sebagai cara ringkas menyatakan arah di garis lurus: +5 m/s berarti ke kanan, −5 m/s berarti ke kiri dengan laju sama.

**Jarak vs perpindahan — ini jantung topik ini.** Bayangkan kamu lari satu putaran penuh lintasan oval 400 m, balik ke garis start.
- **Jarak** = total panjang lintasan yang kamu lewati = 400 m. Skalar, selalu positif, nggak pernah berkurang selama kamu bergerak.
- **Perpindahan** = Δr = posisi akhir − posisi awal = **0**. Vektor. Kamu balik ke titik semula, jadi "berpindah"-nya nol meski capeknya nyata.

Dari sini ada aturan emas yang wajib nempel: **besar perpindahan ≤ jarak, selalu.** Keduanya sama persis cuma dalam satu kasus — kalau kamu bergerak **lurus tanpa pernah berbalik arah**. Begitu ada belokan atau putar balik, jarak langsung lebih besar. Logikanya: garis lurus adalah jalan terpendek antara dua titik, dan perpindahan selalu "menempuh" garis lurus itu.

**Cara menulis & menggambar vektor.** Vektor digambar sebagai **anak panah**: panjang panah = besar nilainya (makin besar makin panjang), arah panah = arah vektornya. Dalam tulisan, vektor dicetak tebal (**A**) atau diberi tanda panah di atas. Besar (panjang) vektor ditulis |A| atau cukup A tanpa tebal — dan |A| **selalu ≥ 0**, karena "panjang" nggak mungkin negatif. Di bidang datar, satu vektor bisa dipecah jadi dua komponen tegak lurus: Aₓ (mendatar) dan Aᵧ (tegak), dengan besar |A| = √(Aₓ² + Aᵧ²). Ini bekal penting buat bagian berikutnya.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Seorang siswa berjalan 3 m ke timur, lalu berbalik 3 m ke barat, kembali ke titik awal. Cari (a) jarak total, (b) perpindahan.

*Pembahasan:*
(a) Jarak = jumlah semua lintasan = 3 + 3 = **6 m**.
(b) Perpindahan = posisi akhir − awal. Pakai tanda: timur = +, barat = −. Jadi (+3) + (−3) = **0 m**.
Perhatikan: satu peristiwa, dua jawaban beda jauh — itu karena yang satu skalar, yang satu vektor.

**Contoh 2 — Menengah.** Andi berjalan 4 m ke timur lalu 3 m ke utara. Cari (a) jarak total, (b) besar dan arah perpindahannya.

*Pembahasan:*
(a) Jarak = 4 + 3 = **7 m** (cukup dijumlah biasa, ini skalar).
(b) Karena dua langkahnya **saling tegak lurus**, perpindahan bukan 7 m. Bayangkan segitiga siku-siku dengan kaki 4 dan 3:
|Δr| = √(4² + 3²) = √(16 + 9) = √25 = **5 m**.
Arahnya: tan θ = 3/4 = 0,75 → θ ≈ 37° dari arah timur ke utara. Jadi perpindahan **5 m, 37° ke timur-laut**.
Lihat? Besar perpindahan (5 m) **lebih kecil** dari jarak (7 m) — persis seperti aturan tadi.

**Contoh 3 — Menantang (HOTS).** Sebuah mobil bergerak 6 km ke timur, lalu 8 km ke utara, lalu 6 km ke barat. Selama perjalanan kelajuannya tetap 40 km/jam. (a) Berapa jarak dan perpindahannya? (b) Berapa kelajuan rata-rata dan besar kecepatan rata-ratanya? Apakah sama?

*Pembahasan:*
(a) Jarak = 6 + 8 + 6 = **20 km**. Perpindahan: arah timur−barat saling hapus (+6 − 6 = 0), sisa cuma 8 km ke utara → besar perpindahan = **8 km ke utara**.
(b) Waktu total = jarak / kelajuan = 20 / 40 = 0,5 jam.
Kelajuan rata-rata = jarak / waktu = 20 / 0,5 = **40 km/jam**.
Besar kecepatan rata-rata = besar perpindahan / waktu = 8 / 0,5 = **16 km/jam**.
**Nggak sama!** Padahal "rata-rata" dari besaran yang sama-sama soal cepat-lambat. Bedanya muncul justru karena yang satu pakai jarak (skalar) dan yang satu pakai perpindahan (vektor). Ini jebakan favorit di ujian — hati-hati.

## Miskonsepsi Umum

- ❌ "Perpindahan selalu sama dengan jarak, cuma istilah beda." → ✅ Cuma sama kalau gerak **lurus tanpa balik arah**. Begitu ada belokan/putar balik, besar perpindahan **selalu lebih kecil** dari jarak. Lari satu putaran: jarak 400 m, perpindahan 0.
- ❌ "Tanda minus pada kecepatan berarti benda melambat." → ✅ Minus itu **arah**, bukan laju. −20 m/s artinya 20 m/s ke arah yang kita sebut negatif — lajunya tetap 20. Yang menentukan melambat/mempercepat adalah arah percepatan dibanding kecepatan, bukan tandanya sendiri.
- ❌ "Besar vektor (|A|) bisa negatif kalau arahnya ke kiri." → ✅ |A| itu panjang panah, **selalu ≥ 0**. Arah ke kiri dinyatakan lewat tanda pada komponen (Aₓ = −5) atau lewat kata "ke kiri", bukan dengan membuat besarnya negatif.
- ❌ "Kelajuan dan kecepatan itu kata yang sama." → ✅ Kelajuan = besar saja (skalar, dari jarak); kecepatan = besar + arah (vektor, dari perpindahan). Speedometer menunjukkan **kelajuan**; dia nggak tahu kamu menghadap ke mana.

## Koneksi & Aplikasi

- **Nyambung ke seluruh bab ini:** semua yang akan datang — operasi vektor, GLB/GLBB, gerak parabola — berdiri di atas beda skalar-vektor ini. Salah membedakan jarak dan perpindahan di sini, salah semua perhitungan kinematika berikutnya.
- **Navigasi GPS & penerbangan:** pesawat butuh **kecepatan** (laju + arah), bukan cuma kelajuan. Angin samping bisa bikin pesawat yang "menghadap utara" sebenarnya bergerak agak miring — itu penjumlahan vektor kecepatan pesawat dan kecepatan angin.
- **Sehari-hari:** aplikasi lari (Strava, dll) menampilkan "jarak tempuh" (skalar, total rute berliku) — bukan perpindahan. Makanya lari memutar 5 km tetap dihitung 5 km walau kamu balik ke rumah dengan perpindahan nol.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Kelompokkan skalar/vektor: massa, gaya, suhu, perpindahan, energi, percepatan, waktu, kecepatan.
2. Budi berjalan 5 m ke utara lalu 5 m ke selatan. Berapa jarak dan perpindahannya?
3. Seekor semut bergerak 8 m ke timur lalu 6 m ke selatan. Cari jarak dan **besar** perpindahannya.
4. Sebuah benda menempuh lintasan setengah lingkaran berdiameter 14 m dari ujung ke ujung. Berapa jarak (busur) dan perpindahannya? (gunakan π ≈ 22/7)
5. (HOTS) Pelari mengelilingi lintasan persegi sisi 100 m, berangkat dari titik A dan berhenti tepat di titik C (sudut seberang, sudah menempuh dua sisi). Cari jarak dan besar perpindahannya. Jelaskan kenapa keduanya beda.

## Kunci Jawaban

1. Skalar: massa, suhu, energi, waktu. Vektor: gaya, perpindahan, percepatan, kecepatan.
2. Jarak = 5 + 5 = **10 m**; perpindahan = +5 − 5 = **0 m**.
3. Jarak = 8 + 6 = **14 m**; besar perpindahan = √(8² + 6²) = √100 = **10 m**.
4. Jarak = setengah keliling = ½ · π · 14 = ½ · 22/7 · 14 = **22 m**; perpindahan = diameter (lurus ujung ke ujung) = **14 m**.
5. Dua sisi → jarak = 100 + 100 = **200 m**. Perpindahan A→C menyilang persegi = √(100² + 100²) = √20000 = 100√2 ≈ **141,4 m**. Beda karena jarak mengikuti lintasan menyiku, sedangkan perpindahan menempuh garis lurus diagonal — selalu lebih pendek.

## Rangkuman

- **Skalar** lengkap dengan angka + satuan (massa, suhu, waktu, energi); dijumlah seperti bilangan biasa.
- **Vektor** butuh angka **dan arah** (perpindahan, kecepatan, gaya, percepatan); penjumlahannya memperhitungkan arah, bukan tambah biasa.
- **Jarak** (skalar) = total lintasan; **perpindahan** (vektor) = posisi akhir − awal. Besar perpindahan **selalu ≤ jarak**, sama hanya saat gerak lurus tanpa balik arah.
- **Tanda** (+/−) menyatakan arah, **bukan** besar; besar vektor |A| selalu ≥ 0, dan |A| = √(Aₓ² + Aᵧ²).
- **Kelajuan** (skalar, dari jarak) ≠ **kecepatan** (vektor, dari perpindahan) — bisa beda nilai untuk gerak yang sama.
