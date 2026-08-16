---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 6
part_title: Kesetimbangan Benda Tegar dan Titik Berat
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 6: Kesetimbangan Benda Tegar dan Titik Berat"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---

# Kesetimbangan Benda Tegar dan Titik Berat

## Tujuan Bagian

Di bagian ini kita bedah tuntas kapan sebuah benda "diam betulan" — bukan cuma kelihatan diam. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** butuh dua syarat (ΣF = 0 dan Στ = 0), bukan satu saja.
- Memilih poros perhitungan dengan cerdik supaya soal yang ruwet jadi satu persamaan singkat.
- Menghitung titik berat benda gabungan dan paham kenapa dia menentukan stabil-tidaknya benda.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu kehilangan poin.

## Konsep Mendalam: Kenapa Satu Syarat Saja Nggak Cukup?

Coba bayangkan kamu dorong sebuah pulpen yang tergeletak di meja, tepat di kedua ujungnya, dengan dua jari yang gayanya **sama besar tapi arah berlawanan**. Resultan gayanya? Nol. ΣF = 0 sudah beres. Tapi apa pulpennya diam? **Nggak** — dia muter di tempat! Inilah yang namanya **kopel**: dua gaya sejajar berlawanan arah yang resultannya nol tapi tetap memutar.

Nah dari situ kelihatan: **diam itu ada dua jenis**. Tidak bergeser (translasi) *dan* tidak berputar (rotasi). Makanya kesetimbangan benda tegar butuh **dua** syarat sekaligus, bukan satu:

**Syarat 1 — resultan gaya nol** (biar nggak ngeluyur ke mana-mana):
- ΣFₓ = 0 dan ΣF_y = 0

**Syarat 2 — resultan torsi nol** (biar nggak muter):
- Στ = 0 terhadap poros mana pun

Kenapa "poros mana pun"? Ini bagian yang keren. Kalau ΣF sudah nol, ternyata bisa dibuktikan torsi totalnya **sama saja** dihitung dari titik mana pun. Jadi kamu bebas pilih poros yang paling menguntungkan. Dan di situlah triknya.

**Trik memilih poros yang bikin hidup gampang.** Ingat torsi τ = F × lengan. Kalau lengan suatu gaya = 0, gaya itu **lenyap** dari persamaan torsi. Jadi: taruh poros tepat di titik kerja gaya yang **tidak kamu ketahui**. Gaya itu otomatis hilang dari perhitungan, dan persamaanmu cuma menyisakan satu hal yang dicari. Daripada menyelesaikan dua-tiga persamaan serentak, kamu cukup satu.

**Titik berat — di mana berat "berkumpul".** Kamu tahu tiap potongan kecil benda punya beratnya sendiri. Repot kalau harus hitung satu-satu. Untungnya, semua berat itu bisa diwakili **satu gaya tunggal** yang bekerja di satu titik: **titik berat**. Untuk benda homogen dan simetris (batang lurus, piringan, bola), titik berat persis di pusat geometrinya — masuk akal, kan, kalau bentuknya simetris beratnya juga merata.

Untuk benda gabungan, titik berat = **rata-rata berbobot** posisi tiap bagian. "Berbobot" artinya bagian yang lebih berat lebih kuat menarik titik berat ke arahnya:

- x_tb = Σ(wᵢ · xᵢ) / Σwᵢ
- y_tb = Σ(wᵢ · yᵢ) / Σwᵢ

dengan wᵢ = berat bagian ke-i dan (xᵢ, yᵢ) = titik berat bagian itu. Karena benda homogen, kamu boleh ganti wᵢ dengan **luas** (2D) atau **panjang** (1D) — soalnya berat ∝ luas kalau tebal dan jenisnya sama.

**Perhitungan titik berat untuk benda 3D:** Prinsip yang sama berlaku untuk tiga dimensi. Untuk benda homogen, berat bisa diganti dengan volume. Contoh: kerucut pejal homogen punya titik berat pada sumbunya di ¼ tinggi dari alas. Bola pejal homogen titik beratnya di pusat. Memahami titik berat 3D penting dalam desain struktur bangunan, pesawat, dan kendaraan.

**Hubungan titik berat dengan stabil.** Kenapa mobil balap dibikin ceper? Karena kestabilan ditentukan dua hal: letak titik berat (makin **rendah** makin stabil) dan luas bidang tumpu (makin **lebar** makin stabil). Logikanya: benda terguling kalau garis vertikal dari titik berat **keluar** dari bidang tumpunya. Titik berat rendah + tumpu lebar = butuh kemiringan jauh lebih besar dulu sebelum garis itu lewat tepi tumpu. Itu sebabnya kamu refleks merentang kaki pas bus oleng.

**Jenis-jenis kesetimbangan berdasarkan titik berat:**
1. **Setimbang stabil:** titik berat di bagian bawah — sedikit goyangan, kembali ke posisi semula (bandul, botol di alasnya).
2. **Setimbang labil:** titik berat di bagian atas — sedikit goyangan membuat benda jatuh (pensil berdiri di ujung).
3. **Setimbang netral:** titik berat tidak berubah ketinggian saat benda digerakkan — bola di lantai datar.

Mobil sport dirancang dengan titik berat rendah (setimbang stabil) agar tidak mudah terbalik. Truk kontainer memiliki titik berat tinggi sehingga lebih mudah terguling.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Batang homogen panjang 4 m berat 100 N bertumpu di dua penyangga A (ujung kiri) dan B (ujung kanan). Beban 200 N digantung 1 m dari A. Cari gaya di A (N_A) dan B (N_B).

*Pembahasan:*
Batang homogen → berat 100 N bekerja di tengah, yaitu 2 m dari A.
Pilih poros di A, jadi N_A punya lengan nol dan lenyap. Στ = 0 (arah putar searah jarum jam negatif):
N_B · 4 − (200 · 1) − (100 · 2) = 0
N_B · 4 = 200 + 200 = 400 → **N_B = 100 N**
Sekarang ΣF_y = 0: N_A + N_B = 200 + 100 = 300 → **N_A = 200 N**.
Penyangga A nanggung lebih berat — wajar, bebannya memang lebih dekat ke A.

**Contoh 2 — Menengah.** Tangga homogen panjang 5 m berat 200 N bersandar di dinding **licin**. Kaki tangga 3 m dari dinding di lantai kasar. Cari gaya normal dinding (N_d) dan gesekan lantai minimum.

*Pembahasan:*
Tinggi sandaran (Pythagoras): h = √(5² − 3²) = √16 = **4 m**.
Gaya yang bekerja: berat 200 N di tengah tangga (mendatar 1,5 m dari kaki), N_l (lantai, ke atas), f (gesekan lantai, mendatar), N_d (dinding licin → hanya mendatar, tegak lurus dinding).
Pilih poros di kaki tangga → N_l dan f lenyap (lengan nol). Στ = 0:
N_d · 4 = 200 · 1,5 = 300 → **N_d = 75 N**.
Mendatar: ΣFₓ = 0 → f = N_d = **75 N**. Lantai harus sanggup kasih gesekan ≥ 75 N, makanya tangga aman di lantai kasar, ngeri di lantai licin.

**Contoh 3 — Menantang (HOTS).** Bentuk L dipotong dari pelat homogen: persegi panjang lebar 6 cm tinggi 2 cm (alas mendatar) menyatu dengan persegi panjang lebar 2 cm tinggi 4 cm (kaki tegak di kiri, menumpuk di atas alas). Tentukan titik berat bangun L itu dari pojok kiri-bawah.

*Pembahasan:*
Pecah jadi dua persegi panjang, pakai luas sebagai "bobot".
- Bagian 1 (alas): luas A₁ = 6 × 2 = 12 cm². Pusatnya di (x₁, y₁) = (3; 1).
- Bagian 2 (kaki tegak, di atas alas): luas A₂ = 2 × 4 = 8 cm². Lebarnya 2 cm di kiri, tingginya dari y = 2 sampai y = 6, jadi pusat di (x₂, y₂) = (1; 4).
Total luas = 12 + 8 = 20 cm².
x_tb = (12·3 + 8·1) / 20 = (36 + 8)/20 = 44/20 = **2,2 cm**.
y_tb = (12·1 + 8·4) / 20 = (12 + 32)/20 = 44/20 = **2,2 cm**.
Jadi titik berat di **(2,2; 2,2) cm** — condong ke kiri-bawah karena alas yang lebih luas "menarik" lebih kuat. Perhatikan: titik berat bisa jatuh di ruang **kosong** bangun L itu, dan itu wajar.

## Miskonsepsi Umum

- ❌ "Kalau ΣF = 0, pasti benda setimbang." → ✅ Belum tentu! Dua gaya berlawanan yang nggak segaris (kopel) bikin ΣF = 0 tapi benda **tetap berputar**. Harus Στ = 0 juga.
- ❌ "Torsi harus dihitung dari pusat benda / titik berat." → ✅ Kalau syarat ΣF = 0 dipenuhi, torsi total sama dihitung dari **poros mana pun**. Pilih poros yang menghapus gaya tak diketahui — itu hak istimewamu untuk menyederhanakan.
- ❌ "Titik berat selalu ada di dalam materi benda." → ✅ Nggak. Pada benda berlubang atau bentuk L/U, titik berat bisa jatuh di **ruang kosong** (lihat Contoh 3). Cincin homogen titik beratnya di pusat lingkaran — di udara.
- ❌ "Benda makin berat makin stabil." → ✅ Yang menentukan stabil itu **letak titik berat dan lebar bidang tumpu**, bukan beratnya. Truk berat tapi tinggi malah gampang terguling; mobil ceper ringan justru susah.

## Koneksi & Aplikasi

- **Nyambung ke torsi (Bag. sebelumnya):** dua syarat ini cuma penerapan Στ = Iα dan ΣF = ma untuk kasus a = 0 dan α = 0. Kuasai torsi dulu, kesetimbangan jadi tinggal "set semua percepatan = nol".
- **Rekayasa konstruksi:** insinyur memastikan jembatan, derek (crane), dan kantilever setimbang dengan dua syarat ini — gaya penyangga dihitung persis seperti Contoh 1, cuma bebannya banyak.
- **Sehari-hari:** jungkat-jungkit setimbang saat berat × jarak kedua sisi sama (Στ = 0). Menara Pisa belum roboh karena garis vertikal titik beratnya **masih** di dalam bidang tumpu fondasinya — begitu lewat tepi, tamat.
- **Aplikasi pada crane:** Crane memiliki counterweight di sisi berlawanan untuk menjaga Στ = 0. Beban maksimum dihitung berdasarkan jarak beban dari poros dan berat counterweight. Crane roboh jika momen beban melebihi momen counterweight.
- **Kestabilan bangunan tinggi:** pencakar langit dirancang dengan titik berat yang sangat rendah dan fondasi yang lebar untuk menahan angin kencang dan gempa. Menara kembar Petronas di Kuala Lumpur, misalnya, memiliki fondasi sedalam 120 meter yang berfungsi sebagai "akar" raksasa — memperlebar bidang tumpu dan menurunkan titik berat sistem secara efektif. Tanpa ini, angin kencang bisa menggulingkan gedung saat garis vertikal titik berat keluar dari bidang tumpu fondasi.
- **Keseimbangan pada kendaraan:** truk kontainer dan bus tingkat memiliki titik berat yang tinggi sehingga mudah terguling saat menikung cepat. Inilah mengapa truk dilarang melaju kencang di tikungan tajam dan harus memuat barang dengan distribusi berat yang merata — meletakkan muatan berat di bagian bawah truk akan menurunkan titik berat sistem, meningkatkan stabilitas. Mobil balap Formula 1, sebaliknya, dirancang sangat ceper (ground clearance minimal) dengan mesin dan komponen berat dipasang serendah mungkin untuk mencapai titik berat terendah yang memungkinkan.
- **Aplikasi dalam desain perabot:** kursi dengan tiga kaki selalu stabil di permukaan tidak rata karena tiga titik selalu membentuk bidang (tak bisa goyang). Kursi empat kaki justru bisa goyang jika satu kaki lebih pendek — bidang tumpunya membentuk segi empat yang tidak selalu rata. Prinsip ini juga diterapkan pada tripod kamera yang selalu stabil, tidak seperti meja berkaki empat di lantai tidak rata.
- **Titik berat tubuh manusia:** saat berdiri tegak, titik berat manusia dewasa berada sekitar di perut bagian bawah (sedikit di depan tulang kelamin). Saat perempuan hamil, titik berat bergeser ke depan — tubuh secara otomatis menyesuaikan postur dengan mencondongkan badan ke belakang (lordosis) untuk menjaga proyeksi titik berat tetap di dalam bidang tumpu kedua kaki. Inilah yang menyebabkan sakit punggung yang umum pada ibu hamil. Penjelasan yang sama berlaku untuk orang yang membawa beban berat di punggung: mereka membungkuk ke depan secara refleks agar titik berat gabungan (tubuh + beban) tetap di atas kaki.
- **Ringkasan rumus:** Syarat kesetimbangan: ΣF = 0 (ΣFₓ = 0, ΣF_y = 0) DAN Στ = 0. Torsi: τ = F·d. Titik berat: x_tb = Σ(wᵢ·xᵢ)/Σwᵢ. Strategi poros: pilih poros yang membuat gaya tak diketahui lenyap.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Batang homogen panjang 6 m berat 120 N bertumpu di A (kiri) dan B (kanan, di ujung). Beban 60 N digantung 2 m dari A. Cari N_A dan N_B.
2. Jungkat-jungkit panjang 4 m, poros di tengah. Anak 30 kg duduk 1,5 m dari poros di kiri. Di jarak berapa dari poros anak 45 kg harus duduk di kanan agar setimbang? (g boleh dicoret)
3. Dua batang homogen identik (tiap-tiap panjang 2 m, berat sama) disambung membentuk huruf L siku-siku. Di mana titik berat sistem diukur dari titik sambungan, sepanjang masing-masing batang?
4. (HOTS) Tangga homogen berat 300 N panjang 5 m bersandar di dinding licin, kaki 3 m dari dinding. Seorang tukang 600 N memanjat sampai 4 m **sepanjang tangga** dari kaki. Berapa gaya normal dinding sekarang?

## Kunci Jawaban

1. Poros di A: N_B·6 = 120·3 + 60·2 = 360 + 120 = 480 → **N_B = 80 N**. ΣF_y: N_A = (120+60) − 80 = **100 N**.
2. Στ = 0: 30·1,5 = 45·x → x = 45/45 = **1 m** dari poros.
3. Taruh sambungan di titik (0,0), batang datar sepanjang sumbu-x, batang tegak sepanjang sumbu-y. Tiap batang titik beratnya di tengah: batang datar di (1; 0), batang tegak di (0; 1). Berat sama → rata-rata biasa: x_tb = (1+0)/2 = **0,5 m**, y_tb = (0+1)/2 = **0,5 m**. Jadi titik berat di (0,5; 0,5) m — di ruang kosong antara kedua batang.
4. Posisi tukang sepanjang tangga 4 m → mendatar dari kaki = 4·(3/5) = 2,4 m. Tinggi sandaran = √(5²−3²) = 4 m. Poros di kaki: N_d·4 = 300·1,5 + 600·2,4 = 450 + 1440 = 1890 → **N_d = 472,5 N**. Beban tukang yang naik tinggi bikin dinding kerja jauh lebih keras.

## Rangkuman

- Setimbang = **dua** syarat sekaligus: ΣF = 0 (tak bergeser) **dan** Στ = 0 (tak berputar). Satu saja nggak cukup — ingat kopel.
- Pilih poros di titik kerja gaya tak diketahui → gaya itu lenyap (lengan nol), persamaan jadi singkat.
- Titik berat = titik tangkap resultan berat; di pusat geometri untuk benda homogen simetris, hitung rata-rata berbobot untuk benda gabungan (boleh pakai luas/panjang).
- Titik berat bisa jatuh di ruang kosong (bentuk L/U, cincin).
- Stabil ditentukan titik berat **rendah** + bidang tumpu **lebar**, bukan berat benda.
