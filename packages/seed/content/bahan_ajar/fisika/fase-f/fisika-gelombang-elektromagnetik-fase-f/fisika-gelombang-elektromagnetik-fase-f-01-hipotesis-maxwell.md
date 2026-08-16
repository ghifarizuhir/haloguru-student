---
source_slug: fisika-gelombang-elektromagnetik-fase-f
part: 1
part_title: Hipotesis Maxwell dan Asal-Usul Gelombang EM
label: "Fisika - Gelombang Elektromagnetik (Fase F) — Bahan Ajar · Bag. 1: Hipotesis Maxwell dan Asal-Usul Gelombang EM"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Gelombang Elektromagnetik
difficulty: Sedang
---
# Hipotesis Maxwell dan Asal-Usul Gelombang EM

## Tujuan Bagian

Di bagian ini kita bedah pelan-pelan dari mana asalnya gelombang elektromagnetik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** medan listrik dan medan magnet bisa saling membangkitkan sampai jadi gelombang yang merambat sendiri.
- Memahami satu tambahan kecil Maxwell (arus pergeseran) yang bikin semuanya nyambung — bukan cuma hafal namanya.
- Menghitung dan menelusuri dari mana angka c = 1/√(μ₀·ε₀) ≈ 3×10⁸ m/s muncul.
- Lolos dari jebakan klasik: "gelombang butuh medium", "cahaya beda dari gelombang radio", dan sejenisnya.

## Konsep Mendalam: Kenapa Bisa Merambat Sendiri?

Di ringkasan kamu sudah dengar dua hukum: Faraday (magnet berubah → muncul listrik) dan Ampere (arus listrik → muncul magnet). Tapi coba pikirkan satu pertanyaan yang sering dilewati: kalau cuma itu dua hukumnya, **apa yang bikin gelombangnya bisa lepas dan jalan terus** jauh dari sumbernya, bahkan menembus ruang hampa?

Nah, di sinilah letak ide jenius Maxwell. Hukum Ampere versi lama bilang: yang melahirkan medan magnet itu **arus listrik** — muatan yang benar-benar bergerak lewat kawat. Tapi Maxwell sadar ada lubang. Bayangkan kapasitor yang lagi diisi: di antara dua kepingnya **tidak ada muatan yang menyeberang** (ada celah kosong), tapi medan magnet di sekitar celah itu kok tetap ada? Sesuatu yang bukan arus biasa pasti sedang menghasilkannya.

Tebakan Maxwell: yang menghasilkan medan magnet di celah itu adalah **medan listrik yang sedang berubah**. Saat kapasitor diisi, medan listrik E di antara keping makin lama makin kuat — perubahan E inilah yang berperan seperti arus. Maxwell menyebutnya **arus pergeseran** (displacement current). Tambahan ini melengkapi hukum Ampere jadi:

> Medan magnet muncul dari **arus listrik** ATAU dari **perubahan medan listrik** (ΔE/Δt).

Kelihatannya sepele, tapi efeknya dahsyat. Sekarang lihat pasangannya:
- Faraday: medan magnet yang berubah (ΔB/Δt) → **melahirkan medan listrik**.
- Ampere–Maxwell: medan listrik yang berubah (ΔE/Δt) → **melahirkan medan magnet**.

Perhatikan, dua kalimat ini saling **mengunci**. Misalkan di suatu titik medan listrik tiba-tiba berubah. Perubahan itu melahirkan medan magnet di sebelahnya. Tapi medan magnet itu juga sedang muncul dari nol — artinya dia **berubah** juga — sehingga melahirkan medan listrik lagi sedikit lebih jauh. Medan listrik baru ini berubah pula → lahir magnet lagi → dan seterusnya. Pola "E membangkitkan B, B membangkitkan E" ini **menjalar ke ruang sekitarnya** tanpa perlu ditarik apa pun. Itulah gelombang EM: ia menggendong energinya sendiri.

**Analogi sehari-hari:** bayangkan barisan domino, tapi domino ajaib — tiap domino yang jatuh membangunkan domino berikutnya, lalu domino itu menjatuhkan yang setelahnya. Gangguan berjalan terus padahal tak ada satu domino pun yang pindah tempat. Begitu juga E dan B: tak ada "zat" yang ikut terbang, yang merambat hanyalah **pola perubahannya**. Karena itu gelombang EM **tidak butuh medium** — beda total dengan bunyi yang harus menggetarkan udara.

**Yuk telusuri angka kecepatannya.** Faraday memberi tahu seberapa kuat E lahir dari B yang berubah; kekuatannya diatur konstanta magnet μ₀. Ampere–Maxwell memberi tahu seberapa kuat B lahir dari E yang berubah; diatur konstanta listrik ε₀. Saat Maxwell menggabungkan dua "resep" ini secara matematis, muncul satu kecepatan rambat yang nilainya terkunci oleh kedua konstanta:

**c = 1 / √(μ₀ · ε₀)**

Coba masukkan angkanya: μ₀ = 4π×10⁻⁷ dan ε₀ ≈ 8,85×10⁻¹². Hasil μ₀·ε₀ ≈ 1,11×10⁻¹⁷, lalu √-nya ≈ 3,34×10⁻⁹, dan c = 1/(3,34×10⁻⁹) ≈ **3×10⁸ m/s**. Angka ini **persis** kecepatan cahaya yang sudah diukur orang sebelumnya. Bukan kebetulan — dari situ Maxwell berani menyimpulkan: **cahaya itu sendiri adalah gelombang EM.** Dua puluhan tahun kemudian (1887) Heinrich Hertz membangkitkan dan menangkap gelombang EM di laboratorium, dan teori Maxwell terbukti sahih.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah gelombang EM merambat di ruang hampa. Berapa lama cahaya Matahari (jaraknya 1,5×10¹¹ m dari Bumi) sampai ke matamu? Pakai c = 3×10⁸ m/s.

*Pembahasan:*
Gelombang EM di ruang hampa selalu bergerak dengan laju c.
t = jarak / c = (1,5×10¹¹) / (3×10⁸) = 0,5×10³ = **500 s ≈ 8,3 menit**.
Jadi sinar yang kamu lihat sekarang sebenarnya "berangkat" dari Matahari sekitar 8 menit lalu.

**Contoh 2 — Menengah.** Hitung sendiri c dari konstanta dasar, lalu cek apakah benar ≈ kecepatan cahaya. Diketahui μ₀ = 4π×10⁻⁷ T·m/A dan ε₀ = 8,85×10⁻¹² C²/(N·m²).

*Pembahasan:*
Hitung dulu hasil kali di dalam akar:
μ₀·ε₀ = (4π×10⁻⁷)(8,85×10⁻¹²) = (1,2566×10⁻⁶)(8,85×10⁻¹²) ≈ 1,112×10⁻¹⁷.
Akarnya: √(1,112×10⁻¹⁷) ≈ 3,335×10⁻⁹.
c = 1/√(μ₀·ε₀) = 1 / (3,335×10⁻⁹) ≈ **3,0×10⁸ m/s**. ✔ Cocok dengan kecepatan cahaya terukur — inilah bukti teoretis bahwa cahaya = gelombang EM.

**Contoh 3 — Menantang (HOTS).** Seseorang berargumen: "Karena gelombang EM butuh medan listrik dan magnet, pasti ada 'zat eter' tak kasat mata yang ikut bergetar dan merambat bareng gelombang. Buktinya, gelombang lain seperti bunyi selalu butuh medium." Bongkar di mana letak salahnya, dan jelaskan apa sebenarnya yang "bergetar" pada gelombang EM.

*Pembahasan:*
Argumen ini mencampur dua hal. Pada bunyi, yang bergetar adalah **partikel medium** (molekul udara) — tanpa partikel, tak ada yang merambat. Tapi pada gelombang EM, yang "bergetar" bukan zat apa pun, melainkan **nilai medan E dan B di ruang itu sendiri**. Mekanisme rambatnya murni dari saling-membangkitkan: ΔE/Δt melahirkan B, ΔB/Δt melahirkan E (lihat Konsep Mendalam). Tidak ada satu pun suku dalam mekanisme itu yang menuntut adanya partikel atau "eter". Justru fakta bahwa cahaya Matahari menembus ruang hampa antarplanet membuktikan tak ada medium yang dibutuhkan — dan eksperimen Michelson–Morley belakangan gagal menemukan eter, persis seperti yang seharusnya. Jadi "butuh medan" ≠ "butuh medium": medan adalah keadaan ruang, bukan zat.

## Miskonsepsi Umum

- ❌ "Gelombang EM butuh medium (udara/eter) untuk merambat." → ✅ Tidak. Yang merambat adalah **pola perubahan medan E dan B**, dan keduanya saling membangkitkan sendiri. Tak ada partikel yang ikut terbang. Buktinya cahaya menembus ruang hampa antariksa.
- ❌ "Cahaya itu beda jenis dari gelombang radio, sinar-X, atau microwave." → ✅ Semuanya **gelombang EM yang sama**, hanya beda frekuensi/panjang gelombang. Cahaya tampak cuma sepotong kecil dari spektrum yang luas itu.
- ❌ "Medan magnet diam pun bisa menimbulkan medan listrik." → ✅ Hanya medan magnet yang **berubah terhadap waktu** (ΔB/Δt) yang melahirkan medan listrik. Magnet yang diam total tidak menghasilkan apa-apa lewat hukum Faraday.
- ❌ "Hanya arus listrik (muatan bergerak) yang bisa menghasilkan medan magnet." → ✅ Itu hukum Ampere versi lama. Tambahan Maxwell: **perubahan medan listrik** (ΔE/Δt, arus pergeseran) juga menghasilkan medan magnet, walau tak ada muatan yang menyeberang — ini kunci celah kapasitor dan kunci terbentuknya gelombang.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** karena semua gelombang EM merambat dengan c yang sama, berlaku c = λ·f. Ini jadi pondasi saat kita menyusun **spektrum EM** — dari gelombang radio sampai sinar gamma — di bagian-bagian lanjutan bab ini.
- **Nyambung ke Faraday & induksi:** hipotesis Maxwell sebenarnya melengkapi kisah induksi elektromagnetik yang kamu pelajari di bab listrik-magnet. Generator memanfaatkan ΔB/Δt; gelombang EM memanfaatkan keduanya sekaligus.
- **Sehari-hari:** sinyal HP, WiFi, siaran radio, sampai remote TV semua bekerja persis seperti ramalan Maxwell — antena menggetarkan medan listrik dan magnet yang berulang, lalu polanya merambat ke penerima tanpa kabel dan tanpa udara.
- **Astronomi:** kita bisa "melihat" bintang berjarak miliaran tahun cahaya justru **karena** gelombang EM tak butuh medium — informasi sampai ke teleskop hanya dengan menggendong medannya sendiri.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebutkan dua hukum dasar yang jadi pondasi gelombang EM, dan tuliskan "panah sebab-akibat" tiap hukum (apa → menghasilkan apa).
2. Apa tambahan baru yang diajukan Maxwell pada hukum Ampere, dan kenapa tambahan itu krusial untuk terbentuknya gelombang yang merambat sendiri?
3. Sinyal radio dari sebuah satelit harus menempuh 3,6×10⁷ m untuk sampai ke penerima di Bumi. Berapa lama tundaannya? (c = 3×10⁸ m/s)
4. Diketahui c = 1/√(μ₀·ε₀). Jika di suatu bahan ε menjadi 4 kali lebih besar dari ε₀ (μ tetap μ₀), berapa kali lebih lambat gelombang EM merambat di bahan itu dibanding di ruang hampa?
5. (HOTS) Seorang teman bilang: "Karena Maxwell menghitung c dari konstanta listrik dan magnet, berarti kecepatan cahaya bisa berbeda kalau kita ganti mediumnya." Sejauh mana ia benar, dan sejauh mana keliru? Kaitkan dengan rumus c = 1/√(μ·ε).

### Kunci Jawaban

1. **Faraday:** medan magnet berubah (ΔB/Δt) → menghasilkan medan listrik. **Ampere:** arus listrik → menghasilkan medan magnet.
2. Tambahannya: **perubahan medan listrik** (arus pergeseran) juga menghasilkan medan magnet, walau tak ada muatan yang berpindah. Krusial karena melengkapi pasangan "E↔B" sehingga keduanya bisa saling membangkitkan terus-menerus dan gelombangnya lepas merambat sendiri.
3. t = (3,6×10⁷)/(3×10⁸) = 0,12 s → **≈ 0,12 detik**.
4. v = 1/√(μ₀·4ε₀) = (1/√4)·(1/√(μ₀ε₀)) = ½·c. Jadi **2 kali lebih lambat** (v = ½c).
5. Ia **benar** bahwa di dalam medium (μ atau ε lebih besar) kecepatan gelombang EM memang turun, sesuai v = 1/√(μ·ε) — inilah sebab cahaya melambat di kaca/air dan terjadi pembiasan. Tapi ia **keliru** soal "kecepatan cahaya" dalam arti tetapan alam: di **ruang hampa** nilainya selalu c = 1/√(μ₀·ε₀) ≈ 3×10⁸ m/s, sama untuk semua pengamat. Yang berubah hanya laju di dalam bahan, bukan c sebagai konstanta universal.

## Rangkuman

- Sebelum Maxwell sudah ada Faraday (ΔB/Δt → E) dan Ampere (arus → B). Maxwell menambah satu hal: **perubahan medan listrik (ΔE/Δt) juga melahirkan medan magnet** (arus pergeseran).
- Dengan tambahan itu, E dan B saling mengunci: yang satu berubah membangkitkan yang lain, dan polanya **merambat sendiri** menjauhi sumber → itulah **gelombang EM**.
- Gelombang EM **tidak butuh medium** — yang "bergetar" adalah nilai medan di ruang, bukan partikel zat.
- Kecepatannya terkunci konstanta dasar: **c = 1/√(μ₀·ε₀) ≈ 3×10⁸ m/s**, persis sama dengan kecepatan cahaya → **cahaya adalah gelombang EM**.
- **Hertz (1887)** membuktikannya lewat eksperimen; di dalam medium laju turun jadi v = 1/√(μ·ε), tapi c di ruang hampa tetap tetapan universal.
