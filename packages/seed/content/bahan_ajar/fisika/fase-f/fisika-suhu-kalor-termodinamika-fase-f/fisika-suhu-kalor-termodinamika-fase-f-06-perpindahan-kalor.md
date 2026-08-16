---
source_slug: fisika-suhu-kalor-termodinamika-fase-f
part: 6
part_title: Perpindahan Kalor
label: "Fisika - Suhu, Kalor & Termodinamika (Fase F) — Bahan Ajar · Bag. 6: Perpindahan Kalor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Suhu, Kalor, dan Termodinamika
difficulty: Menantang (HOTS)
---
# Perpindahan Kalor

## Tujuan Bagian

Di ringkasan kamu sudah kenal tiga "wajah" perpindahan kalor: konduksi, konveksi, radiasi.
Di sini kita nggak cuma sebut namanya — kita bedah rumusnya dan kenapa rumus itu bentuknya begitu.
Setelah selesai, kamu bakal bisa:
- Menghitung laju kalor lewat konduksi dengan rumus Q/t = k·A·ΔT/L, dan tahu **kenapa** tiap huruf di situ ada.
- Mengerti kenapa radiasi tumbuh secepat T⁴ (pangkat empat!) dan apa akibatnya.
- Mengerjakan soal batang sambungan, termos, sampai soal HOTS yang gabung dua mekanisme.
- Lolos dari jebakan klasik: "logam dingin", "wol bikin panas", dan teman-temannya.

## Konsep Mendalam: Bukan Sekadar Tiga Nama

Pertanyaan pemanasnya dulu: kalau kamu pegang ujung sendok yang dicelup ke kuah panas, kenapa
tanganmu pelan-pelan ikut panas padahal sendoknya **diam**? Nah, di situlah letak kunci membedakan
ketiga mekanisme — **siapa yang sebenarnya pindah**: energinya saja, atau partikelnya ikut jalan.

**Konduksi — estafet getaran.** Bayangkan partikel-partikel logam itu berbaris, masing-masing
bergetar di tempatnya. Yang dekat kuah panas bergetar makin kencang (suhu tinggi = getaran kuat),
lalu nyenggol tetangganya, tetangganya nyenggol tetangga berikutnya — estafet energi tanpa ada
partikel yang pindah barisan. Makin besar beda suhunya, makin "kasar" senggolannya, makin deras
kalornya. Itu sebabnya laju kalor konduksi:

> **Q/t = k · A · ΔT / L**

Yuk baca rumus ini pelan-pelan, jangan dihafal buta:
- **ΔT** (beda suhu ujung panas dan ujung dingin) → mesin pendorongnya. Tidak ada beda suhu, tidak ada aliran. Masuk akal kan?
- **A** (luas penampang) → makin lebar "pipa"-nya, makin banyak jalur estafet → kalor makin deras.
- **L** (panjang/tebal) → makin jauh perjalanannya, makin lambat → makanya **L di penyebut**.
- **k** (konduktivitas termal) → identitas si bahan. Tembaga k ≈ 400, kayu k ≈ 0,1. Inilah angka yang bikin logam "panas" dan kayu "adem" walau suhunya sama.

**Konveksi — partikelnya beneran pindah.** Di fluida (cair/gas), partikel panas memuai → massa
jenisnya turun → jadi lebih ringan → **naik**; yang dingin lebih berat → turun. Putaran inilah arus
konveksi. Di sini energi diangkut **bersama materinya** — beda total dari konduksi. Lajunya didekati
Q/t = h · A · ΔT, dengan h koefisien konveksi yang tergantung seberapa kencang fluida mengalir (kipas
mempercepat → h naik → makanya kamu ditiup pas kepanasan).

**Radiasi — lewat gelombang, tak butuh medium.** Setiap benda bersuhu di atas 0 K memancarkan
gelombang elektromagnetik (inframerah). Tidak perlu zat perantara — itu sebabnya panas Matahari
bisa nyampe ke Bumi nyebrang ruang hampa. Lajunya pakai hukum **Stefan-Boltzmann**:

> **P = e · σ · A · T⁴**

dengan σ = 5,67×10⁻⁸ W/m²K⁴, e = emisivitas (0–1; hitam pekat ≈ 1, cermin ≈ 0), dan **T dalam
Kelvin**. Yang wajib kamu sadari: pangkatnya **empat**. Kalau suhu mutlak benda jadi 2× lipat,
pancaran kalornya bukan 2× tapi 2⁴ = **16×** lipat. Inilah kenapa benda yang dipanaskan terus
akhirnya berpijar makin menyilaukan — sedikit naik suhu, melonjak pancarannya.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebatang aluminium (k = 200 W/m·K) panjang 0,5 m, luas penampang
4×10⁻⁴ m². Ujung satu 100°C, ujung lain 20°C. Berapa laju kalor yang mengalir?

*Pembahasan:*
ΔT = 100 − 20 = 80°C (selisih suhu, jadi °C dan K sama saja besarnya — aman).
Q/t = k·A·ΔT/L = 200 · 4×10⁻⁴ · 80 / 0,5.
Hitung pelan: 200 · 4×10⁻⁴ = 0,08; lalu 0,08 · 80 = 6,4; bagi 0,5 = **12,8 watt**.
Selesai — tinggal masukkan, asal satuan rapi.

**Contoh 2 — Menengah.** Pancaran Matahari. Sebuah pelat hitam (e = 1) seluas 0,2 m²
dipanaskan sampai 500 K. Berapa daya kalor yang dipancarkannya? (σ = 5,67×10⁻⁸)

*Pembahasan:*
P = e·σ·A·T⁴ = 1 · 5,67×10⁻⁸ · 0,2 · (500)⁴.
Kuncinya hitung T⁴ dulu: 500⁴ = (5×10²)⁴ = 625×10⁸ = 6,25×10¹⁰.
P = 5,67×10⁻⁸ · 0,2 · 6,25×10¹⁰ = 5,67 · 0,2 · 6,25 · 10² = 7,0875 · 100 ≈ **709 watt**.
Lihat betapa besarnya dari pelat sekecil itu — gara-gara T⁴.

**Contoh 3 — Menantang (HOTS).** Dua batang **disambung seri**: batang A (k = 200, panjang
0,2 m) lalu batang B (k = 50, panjang 0,2 m), luas penampang sama A = 1×10⁻⁴ m². Ujung
batang A dijaga 120°C, ujung jauh batang B dijaga 20°C. Berapa suhu sambungannya (T)?

*Pembahasan:*
Trik HOTS sambungan seri: dalam keadaan tetap (steady), kalor yang lewat A **harus sama**
dengan yang lewat B — nggak ada kalor menumpuk di sambungan. Jadi (Q/t)_A = (Q/t)_B.
Karena A dan L sama, sisakan k dan ΔT:
k_A·(120 − T) = k_B·(T − 20)
200·(120 − T) = 50·(T − 20)
24000 − 200T = 50T − 1000
25000 = 250T → **T = 100°C**.
Perhatikan: sambungannya **lebih dekat** ke suhu sisi yang konduktornya lebih jelek (B).
Masuk akal — bahan yang sulit menghantar "menahan" beda suhu lebih besar di sisinya.

## Miskonsepsi Umum

- ❌ "Logam menghasilkan dingin, makanya gagang logam terasa lebih dingin dari kayu." → ✅ Nggak ada yang namanya 'menghasilkan dingin'. Suhu logam dan kayu di ruangan itu **sama**. Logam terasa lebih dingin karena k-nya besar → ia **menyedot** kalor dari tanganmu dengan cepat, jadi tanganmu yang kehilangan panas. Kayu lambat menyedot, makanya terasa hangat.
- ❌ "Selimut/wol menghasilkan panas." → ✅ Wol tidak memanaskan apa pun. Ia **isolator** (k kecil) yang menjebak udara dan memperlambat kalor tubuhmu keluar. Panasnya datang dari badanmu sendiri — selimut cuma menahannya bocor.
- ❌ "Radiasi cuma terjadi pada benda yang menyala panas seperti api." → ✅ **Semua** benda di atas 0 K meradiasi, termasuk tubuhmu dan es. Bedanya cuma intensitas dan panjang gelombang. Es pun memancar, hanya saja lebih lemah daripada yang ia terima dari sekitar.
- ❌ "Kalau suhu naik 2×, pancaran radiasi juga 2×." → ✅ Pancaran ikut **T⁴**, jadi 2× suhu mutlak = 2⁴ = **16×** pancaran. Dan ingat, T harus **Kelvin** — pakai Celsius bakal salah total.

## Koneksi & Aplikasi

- **Nyambung ke Asas Black (Bag. sebelumnya):** asas Black bilang *berapa* kalor yang pindah sampai setimbang; bagian ini menjawab *secepat apa* dan *lewat jalur mana* kalor itu mengalir. Dua sisi koin yang sama.
- **Termos (gabungan tiga mekanisme):** dinding ganda divakumkan → konduksi & konveksi mati (tak ada medium); permukaan dilapisi cermin mengkilap → emisivitas e mendekati 0 → radiasi nyaris dipantulkan balik. Hasilnya kopi panas bertahan berjam-jam.
- **Rumah & pakaian:** atap seng (k besar) panas menyengat; styrofoam dan rongga udara di dinding (k kecil) jadi isolator. Baju hitam (e besar) menyerap radiasi Matahari lebih banyak → lebih gerah daripada baju putih.
- **Bumi & iklim:** angin laut/darat adalah konveksi raksasa; efek rumah kaca adalah soal radiasi inframerah yang terperangkap. Fisika kelasmu ada di skala planet.
- **Konduksi pada peralatan memasak:** panci masak biasanya terbuat dari aluminium atau tembaga (k besar) pada bagian dasarnya agar panas dari kompor cepat merata ke seluruh permukaan masakan. Namun gagang panci dibuat dari kayu, plastik, atau bakelit (k sangat kecil) agar tidak menghantarkan panas ke tangan. Ini adalah contoh penggunaan material dengan konduktivitas berbeda dalam satu alat. Prinsip yang sama diterapkan pada setrika: alas setrika dari logam (k besar) agar panas merata, pegangan dari plastik (isolator) agar aman dipegang.
- **Termos — melawan tiga jalur perpindahan kalor sekaligus:** termos vakum adalah contoh brilian teknik isolasi termal. Dinding kaca ganda dengan ruang vakum di antaranya: tanpa medium, konduksi dan konveksi **tidak bisa terjadi** di ruang vakum. Permukaan dalam dan luar dilapisi perak mengkilap (emisivitas e ≈ 0,02) sehingga radiasi termal hampir seluruhnya dipantulkan balik, bukan diserap. Gabungan ketiga strategi ini membuat kopi panas di dalam termos tetap panas selama 12–24 jam. Tutup termos dari plastik atau gabus juga berfungsi sebagai isolator konduksi tambahan.
- **Radiasi benda hitam dan pemanasan global:** Bumi menyerap radiasi Matahari (gelombang pendek) dan memancarkan radiasi infra merah (gelombang panjang) kembali ke angkasa. Gas rumah kaca (CO₂, CH₄, H₂O) di atmosfer **transparan** terhadap radiasi Matahari gelombang pendek, namun **menyerap** radiasi infra merah gelombang panjang yang dipancarkan Bumi. Akibatnya, sebagian panas terperangkap di atmosfer — inilah **efek rumah kaca**. Tanpa efek ini, suhu rata-rata Bumi akan sekitar −18 °C (beku). Namun aktivitas manusia meningkatkan konsentrasi gas rumah kaca, menyebabkan lebih banyak panas terperangkap dan suhu Bumi naik — inilah **pemanasan global**.
- **Mengapa baju hitam lebih panas di bawah Matahari:** objek berwarna hitam memiliki emisivitas (e) yang mendekati 1 — artinya ia menyerap hampir semua radiasi yang mengenainya. Objek putih memiliki e mendekati 0 — ia memantulkan sebagian besar radiasi. Saat kamu memakai baju hitam di bawah terik Matahari, baju menyerap lebih banyak radiasi Matahari dan mengubahnya menjadi panas. Baju putih memantulkan radiasi, sehingga lebih sedikit energi yang diserap. Inilah yang sama dengan atap rumah: atap berwarna terang memantulkan panas, membuat rumah lebih sejuk, sementara atap hitam menyerap panas dan meningkatkan suhu dalam ruangan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebatang besi (k = 80 W/m·K) panjang 0,4 m, luas 2×10⁻⁴ m². Beda suhu ujung 60°C. Berapa laju kalor konduksinya?
2. Sebuah benda (e = 0,5, A = 0,1 m²) bersuhu 400 K. Hitung daya radiasinya. (σ = 5,67×10⁻⁸; 400⁴ = 2,56×10¹⁰)
3. Dua batang sama bahan dan sama luas disambung seri, panjang batang pertama 2× panjang batang kedua. Ujung-ujung dijaga 90°C dan 0°C. Cari suhu sambungannya.
4. (HOTS) Suatu benda dipanaskan dari 300 K menjadi 600 K. Berapa kali lipat daya radiasi yang dipancarkannya sekarang, dan jelaskan kenapa angkanya bukan 2.
5. (HOTS) Kenapa di gurun bisa sangat panas siang hari tapi sangat dingin malam hari? Kaitkan dengan radiasi dan tidak adanya "selimut" awan/uap air.

## Kunci Jawaban

1. Q/t = k·A·ΔT/L = 80 · 2×10⁻⁴ · 60 / 0,4 = 0,016·60/0,4 = 0,96/0,4 = **2,4 watt**.
2. P = e·σ·A·T⁴ = 0,5 · 5,67×10⁻⁸ · 0,1 · 2,56×10¹⁰ = 0,5·5,67·0,1·2,56·10² = 0,5·145,2 ≈ **72,6 watt**.
3. Kalor sama lewat keduanya: (90 − T)/L₁ = (T − 0)/L₂. Dengan L₁ = 2L₂ → (90 − T)/2 = T → 90 − T = 2T → **T = 30°C** (lebih dekat ke sisi batang panjang yang lebih "menahan").
4. Suhu mutlak naik 2× → daya ikut T⁴ → 2⁴ = **16×**. Bukan 2× karena radiasi sebanding pangkat empat suhu Kelvin, bukan pangkat satu.
5. Pasir cepat panas siang hari karena menyerap radiasi Matahari kuat. Malam hari, tanpa awan/uap air yang memantulkan balik radiasi inframerah, kalor Bumi lolos bebas ke langit lewat radiasi → suhu anjlok. Awan berfungsi seperti selimut radiasi yang di gurun nyaris tak ada.

## Rangkuman

- Tiga mekanisme dibedakan dari **siapa yang pindah**: konduksi (energi via estafet getaran, partikel diam), konveksi (partikel fluida ikut mengalir), radiasi (gelombang EM, tak butuh medium).
- Konduksi: Q/t = k·A·ΔT/L — deras kalau ΔT dan A besar, lambat kalau L besar; k adalah identitas bahan.
- Radiasi: P = e·σ·A·T⁴ — tumbuh **pangkat empat** terhadap suhu **Kelvin**; 2× suhu = 16× pancaran.
- Pada sambungan seri keadaan tetap, laju kalor di tiap batang **sama**; suhu sambungan condong ke sisi konduktor yang lebih buruk.
- "Dingin" dan "panas" yang kamu rasakan sering soal **laju** kalor masuk/keluar tubuh, bukan suhu bendanya. Logam terasa dingin karena cepat menyedot kalormu, bukan karena ia menghasilkan dingin.
