---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 1
part_title: Torsi (Momen Gaya): Penyebab Benda Berputar
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 1: Torsi (Momen Gaya): Penyebab Benda Berputar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---
# Torsi (Momen Gaya): Penyebab Benda Berputar

## Tujuan Bagian

Di bagian ini kita kupas tuntas apa yang sebenarnya bikin benda **berputar**, bukan
sekadar bergeser. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** torsi butuh tiga bahan sekaligus: gaya, jarak, dan sudut — bukan cuma "gaya kali jarak".
- Menurunkan sendiri τ = F·r·sin θ dari ide "lengan gaya", lengkap dengan maknanya.
- Mengerjakan soal dari yang santai sampai HOTS yang melibatkan beberapa torsi sekaligus.
- Lolos dari jebakan tanda (+/−) dan jebakan sudut yang paling sering bikin salah.

## Konsep Mendalam: Kenapa Gaya Saja Tidak Cukup?

Coba pikirkan satu hal sederhana dulu. Kamu punya pintu. Kamu dorong dengan gaya yang
**sama persis** — misal 30 N. Tapi sekali kamu dorong dekat engsel, sekali lagi di gagang
yang jauh. Hasilnya beda jauh, kan? Gaya sama, efek muter beda. Berarti **besar gaya saja
tidak menentukan** seberapa kuat sesuatu berputar. Ada faktor lain.

Nah, faktor itu adalah **jarak ke poros**. Makin jauh kamu mendorong dari sumbu putar, makin
gampang benda berputar. Inilah inti torsi: torsi (lambang τ, dibaca "tau") adalah ukuran
**kemampuan sebuah gaya memutar benda** terhadap suatu poros. Kalau gaya F penyebab gerak
**lurus**, torsi adalah penyebab gerak **berputar**.

Versi paling polos: τ = F · r. Tapi ini belum lengkap. Coba dorong pintu dengan arah
**menuju engsel** — sekuat apa pun, pintu nggak muter sama sekali. Lho, padahal gaya besar
dan jaraknya jauh? Berarti **arah gaya juga penting**. Dari sinilah muncul sin θ.

**Yuk turunkan sendiri.** Misal gaya F bekerja di titik berjarak r dari poros, dengan sudut
θ antara arah gaya dan batang/lengan r. Pecah gaya F jadi dua komponen:
- Komponen **sejajar** lengan: F·cos θ — ini cuma menarik/menekan ke arah poros, **nggak
  bikin muter** sama sekali (ibarat narik pintu ke engsel).
- Komponen **tegak lurus** lengan: F·sin θ — **inilah** yang benar-benar memutar benda.

Jadi yang efektif memutar cuma F·sin θ, dikalikan jaraknya r:

τ = (F·sin θ) · r = **F · r · sin θ**

Ada cara pandang kedua yang sama benarnya dan sering lebih cepat. Tulis ulang:

τ = F · (r · sin θ) = **F · d**

dengan **d = r · sin θ** disebut **lengan gaya** (lengan momen) — yaitu jarak **tegak lurus**
dari poros ke **garis kerja** gaya. Jadi kamu boleh pilih: kalikan gaya dengan komponen tegak
lurusnya (F·sin θ · r), atau kalikan gaya penuh dengan lengan tegak lurusnya (F · d). Dua-duanya
ngasih angka sama. Pilih yang datanya paling gampang di soal.

Keterangan dan satuan:
- τ = torsi, satuan **newton·meter (N·m)**
- F = besar gaya (N)
- r = jarak titik kerja gaya ke poros (m)
- θ = sudut antara arah gaya dan lengan r
- d = r·sin θ = lengan gaya (m)

**Dua kasus ekstrem yang wajib kamu hafal lewat logika, bukan hafalan mati:**
- θ = 90° (gaya tegak lurus lengan): sin 90° = 1 → τ = F·r, **maksimum**. Seluruh gaya kepakai
  buat muter. Inilah kenapa gagang pintu di tepi jauh dan kamu mendorong lurus ke daun pintu.
- θ = 0° (gaya searah lengan): sin 0° = 0 → τ = 0. Benda **nggak muter** walau gayanya gede.
  Gaya cuma narik sepanjang batang.

**Soal arah — jangan disepelekan.** Torsi punya tanda, karena muter bisa ke dua arah.
Kesepakatan standarnya:
- Memutar **berlawanan arah jarum jam** = **positif (+)**
- Memutar **searah jarum jam** = **negatif (−)**

Tanda ini bukan basa-basi. Pas nanti kamu jumlahkan beberapa torsi (Στ) di soal kesetimbangan
atau dinamika rotasi, salah tanda = jawaban kebalik total.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah gaya 50 N bekerja di ujung tuas sepanjang 0,4 m dari poros.
Hitung torsi jika gaya (a) tegak lurus tuas, (b) membentuk sudut 30° terhadap tuas.

*Pembahasan:*
(a) θ = 90° → sin 90° = 1:
τ = F·r·sin θ = 50 · 0,4 · 1 = **20 N·m**.
(b) θ = 30° → sin 30° = 0,5:
τ = 50 · 0,4 · 0,5 = **10 N·m**.
Lihat? Sudut diubah jadi 30°, torsinya langsung tinggal **separuh**. Cuma komponen tegak
lurus yang kerja. Pelajaran: kalau mau muter sesuatu, **dorong tegak lurus**.

**Contoh 2 — Menengah.** Sebuah batang horizontal dipasang di poros O. Di titik 0,6 m sebelah
kanan O ada gaya 40 N ke bawah, dan di titik 0,3 m sebelah kiri O ada gaya 60 N ke bawah.
Kedua gaya tegak lurus batang. Berapa torsi total terhadap O, dan ke arah mana batang berputar?

*Pembahasan:*
Pilih poros O, lalu cek arah putar tiap gaya satu per satu.
- Gaya 40 N di kanan, arah ke bawah → memutar batang **searah jarum jam** → tanda **negatif**.
  τ₁ = −(40 · 0,6) = −24 N·m.
- Gaya 60 N di kiri, arah ke bawah → memutar batang **berlawanan jarum jam** → tanda **positif**.
  τ₂ = +(60 · 0,3) = +18 N·m.
Resultan: Στ = −24 + 18 = **−6 N·m**.
Hasilnya negatif → batang berputar **searah jarum jam**, dengan torsi bersih 6 N·m. Perhatikan
gaya yang lebih kecil (40 N) malah menang, gara-gara lengannya lebih panjang. Lengan itu
penentu, bukan cuma besar gaya.

**Contoh 3 — Menantang (HOTS).** Sebuah kunci pas panjang 25 cm dipakai mengencangkan baut.
Tanganmu cuma kuat menarik 80 N. Baut baru kencang kalau menerima torsi minimal **18 N·m**.
(a) Kalau kamu menarik tegak lurus, apakah baut bisa kencang? (b) Karena posisi sempit, kamu
terpaksa menarik dengan sudut 40° terhadap kunci (sin 40° ≈ 0,64). Sekarang cukup nggak?
(c) Kalau belum cukup di soal (b), berapa panjang minimal kunci yang kamu butuhkan supaya tetap
kencang pada sudut 40° dan gaya 80 N?

*Pembahasan:*
(a) Tegak lurus → θ = 90°: τ = 80 · 0,25 · 1 = **20 N·m**. 20 > 18 → **bisa**, lebih dari cukup.
(b) Sudut 40°: τ = 80 · 0,25 · 0,64 = **12,8 N·m**. 12,8 < 18 → **belum cukup**. Sudut yang
"jelek" memangkas torsi sampai di bawah ambang, padahal gaya dan panjangnya sama.
(c) Kita cari r baru supaya τ = 18 tepat tercapai pada sudut 40°:
18 = 80 · r · 0,64 → 80 · 0,64 = 51,2 → r = 18 / 51,2 ≈ **0,35 m**, alias sekitar **35 cm**.
Jadi kalau kamu kepaksa narik miring, kunci harus diperpanjang dari 25 cm ke ±35 cm biar tetap
sanggup. Inilah kenapa montir punya kunci panjang dan "batang sambungan" — ngakali sudut dan
gaya yang terbatas dengan menambah lengan.

## Miskonsepsi Umum

- ❌ "Torsi itu sama saja dengan gaya." → ✅ Beda. Gaya (N) bikin benda **bergeser lurus**;
  torsi (N·m) bikin benda **berputar**. Gaya 100 N yang menusuk lurus ke poros menghasilkan
  torsi **nol** — besar gaya nggak menjamin ada putaran.
- ❌ "Torsi cuma F dikali r, sudut nggak penting." → ✅ Yang dipakai cuma komponen gaya yang
  **tegak lurus** lengan, makanya ada sin θ. Gaya yang menarik sejajar batang (θ = 0°) sama
  sekali nggak memutar, berapa pun besarnya.
- ❌ "Poros boleh dipilih sembarangan, hasil torsinya tetap sama." → ✅ Nilai torsi tiap gaya
  **bergantung pada poros yang kamu pilih**, karena r diukur dari poros itu. Maka di setiap soal,
  **tetapkan poros dulu di awal**, lalu konsisten ukur semua r dari titik yang sama.
- ❌ "Tanda + dan − cuma formalitas, boleh diabaikan." → ✅ Tanda menentukan arah putar. Kalau
  kamu jumlahkan torsi tanpa tanda, dua gaya yang sebenarnya saling melawan malah seolah saling
  menambah — hasil Στ-nya bisa kebalik total dan kesetimbangan jadi salah baca.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** Στ = 0 adalah syarat kedua **kesetimbangan benda tegar**
  (Bag. 2-3). Dan kalau Στ ≠ 0, benda dapat **percepatan sudut** lewat τ = I·α — analog rotasi
  dari Hukum II Newton (F = m·a). Jadi torsi ini fondasi seluruh bab rotasi; kuasai di sini, sisanya
  enteng.
- **Sehari-hari:** gagang pintu di tepi jauh (lengan panjang), pedal sepeda dan tuas rem,
  obeng/kunci pas montir, sampai jungkat-jungkit di taman — anak ringan bisa mengangkat yang berat
  asal duduk lebih jauh dari poros (lengan lebih panjang).
- **Teknologi:** spesifikasi mesin mobil pakai satuan torsi (N·m) untuk menyatakan "tenaga
  memutar" yang dikirim ke roda — makin besar torsi, makin kuat menanjak dan menarik beban.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Gaya 24 N bekerja tegak lurus pada lengan sepanjang 0,5 m dari poros. Berapa torsinya?
2. Gaya 100 N bekerja pada jarak 0,6 m dari poros dengan sudut 30° terhadap lengan
   (sin 30° = 0,5). Hitung torsinya, lalu sebutkan lengan gayanya d.
3. Pada sebuah batang, gaya 30 N di kanan poros (lengan 0,8 m, ke bawah) dan gaya 50 N di kiri
   poros (lengan 0,4 m, ke bawah). Hitung Στ dan tentukan arah putar batang.
4. (HOTS) Kamu mau mengendurkan baut yang butuh torsi 24 N·m, pakai kunci 30 cm. Berapa gaya
   minimal kalau menarik tegak lurus? Lalu kalau cuma bisa menarik dengan sudut 53°
   (sin 53° = 0,8), berapa gaya yang dibutuhkan? Jelaskan kenapa beda.

### Kunci Jawaban

1. τ = 24 · 0,5 · 1 = **12 N·m**.
2. τ = 100 · 0,6 · 0,5 = **30 N·m**; lengan gaya d = r·sin θ = 0,6 · 0,5 = **0,3 m**
   (cek: τ = F·d = 100 · 0,3 = 30 N·m, cocok).
3. Kanan (ke bawah) → searah jarum jam → τ₁ = −(30·0,8) = −24 N·m.
   Kiri (ke bawah) → berlawanan jarum jam → τ₂ = +(50·0,4) = +20 N·m.
   Στ = −24 + 20 = **−4 N·m** → batang berputar **searah jarum jam**.
4. Tegak lurus: 24 = F · 0,3 · 1 → F = **80 N**.
   Sudut 53°: 24 = F · 0,3 · 0,8 → F = 24 / 0,24 = **100 N**.
   Beda karena menarik miring "membuang" sebagian gaya ke arah sejajar batang yang tidak
   memutar; cuma komponen tegak lurus (F·sin θ) yang efektif, jadi butuh gaya total lebih besar.

## Rangkuman

- **Torsi (τ = F·r·sin θ = F·d)** adalah penyebab benda **berputar** terhadap poros — bukan
  bergeser lurus.
- Yang efektif memutar hanya komponen gaya **tegak lurus** lengan; itu sebabnya muncul sin θ.
  Boleh juga dihitung sebagai F dikali **lengan gaya** d = r·sin θ.
- Torsi **maksimum** saat θ = 90° (τ = F·r) dan **nol** saat θ = 0°.
- Torsi punya **tanda**: berlawanan jarum jam (+), searah jarum jam (−); penting saat menjumlah Στ.
- Pilih poros dulu, ukur semua r dari poros yang sama. Torsi ini fondasi kesetimbangan (Στ = 0)
  dan dinamika rotasi (τ = I·α) di bagian berikutnya.
