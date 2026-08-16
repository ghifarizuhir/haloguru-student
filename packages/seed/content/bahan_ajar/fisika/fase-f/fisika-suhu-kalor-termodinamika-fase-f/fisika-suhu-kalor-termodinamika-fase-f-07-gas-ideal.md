---
source_slug: fisika-suhu-kalor-termodinamika-fase-f
part: 7
part_title: Gas Ideal
label: "Fisika - Suhu, Kalor & Termodinamika (Fase F) — Bahan Ajar · Bag. 7: Gas Ideal"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Suhu, Kalor, dan Termodinamika
difficulty: Menantang (HOTS)
---
# Gas Ideal

## Tujuan Bagian

Di bagian ini kita bedah tuntas si "gas ideal". Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gas yang ribet itu boleh disederhanakan jadi satu rumus rapi P·V = n·R·T.
- Menurunkan sendiri tiga hukum gas (Boyle, Charles, Gay-Lussac) dari satu persamaan induk — bukan menghafal tiga rumus terpisah.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), termasuk soal "dua keadaan".
- Lolos dari jebakan klasik yang bikin teman-temanmu salah, terutama soal Kelvin.

## Konsep Mendalam: Kok Bisa Satu Rumus Saja?

Di ringkasan kamu sudah lihat empat asumsi gas ideal: partikel super kecil, gerak acak, nggak saling tarik, tumbukan elastis. Tapi pertanyaan yang jarang dijawab: **kenapa** asumsi-asumsi itu yang dipilih, dan **dari mana** rumus P·V = n·R·T muncul?

Coba pikirkan dulu: **apa sih tekanan gas itu sebenarnya?** Bayangkan sekotak udara. Tekanan yang kamu rasakan di dinding kotak bukan benda padat yang mendorong — itu hasil **jutaan partikel yang nabrak dinding** setiap detik, masing-masing memantul dan memberi dorongan kecil. Tekanan = total tumbukan per luas dinding per waktu. Nah, dari intuisi sederhana ini, tiga hal jadi masuk akal:

- **Lebih banyak partikel (n naik)** → lebih banyak tumbukan → tekanan naik. Jadi P sebanding n.
- **Suhu lebih tinggi (T naik)** → partikel ngebut → tiap tumbukan lebih keras dan lebih sering → tekanan naik. Jadi P sebanding T.
- **Volume diperbesar (V naik)** → partikel butuh perjalanan lebih jauh sebelum nabrak dinding → tumbukan lebih jarang → tekanan turun. Jadi P sebanding 1/V.

Gabungkan ketiganya: P ∝ n·T / V. Tinggal kasih konstanta pembanding namanya **R**, beres → P·V = n·R·T. Itulah kenapa empat asumsi tadi penting: kalau partikel saling tarik (gas nyata di tekanan tinggi), dorongan ke dinding berkurang dan rumus rapi ini meleset. Makanya gas nyata paling "ideal" justru saat **suhu tinggi dan tekanan rendah** — partikelnya jarang ketemu, jadi tarik-menarik nyaris nggak terasa.

**Yuk turunkan tiga hukum gas dari satu induk.** Kalau jumlah gas tetap (n tetap), maka n·R juga tetap. Artinya P·V/T = n·R = **konstan**. Jadi membandingkan dua keadaan:

(P₁·V₁) / T₁ = (P₂·V₂) / T₂

Ini **persamaan induknya**. Tiga "hukum" terkenal itu cuma kasus khusus — kamu nggak perlu hafal ketiganya, tinggal coret yang tetap:

- **Suhu dijaga tetap** (T₁ = T₂) → T-nya saling coret → P₁·V₁ = P₂·V₂. Inilah **Hukum Boyle**. P naik, V turun — berbanding terbalik.
- **Tekanan dijaga tetap** (P₁ = P₂) → P-nya saling coret → V₁/T₁ = V₂/T₂. Inilah **Hukum Charles**. T naik, V naik — berbanding lurus.
- **Volume dijaga tetap** (V₁ = V₂) → V-nya saling coret → P₁/T₁ = P₂/T₂. Inilah **Hukum Gay-Lussac**. T naik, P naik.

Lihat? Satu rumus, tiga anak. Jauh lebih ringan daripada menghafal tiga rumus terpisah dan bingung mana yang dipakai.

> **Kenapa T harus Kelvin?** Karena rumus ini bilang P (atau V) **sebanding lurus dengan T**. "Sebanding lurus" berarti kalau T jadi nol, P juga harus nol. Suhu di mana gerak partikel benar-benar berhenti itu **0 K (−273 °C)**, bukan 0 °C. Kalau kamu pakai Celsius, "nol"-nya salah tempat dan semua perbandingan jadi kacau. K = °C + 273. Ingat ini baik-baik — ini sumber kesalahan nomor satu di bab gas.

## Contoh Bertingkat

**Contoh 1 — Santai.** Gas dalam tabung 2 m³ bertekanan 1×10⁵ Pa pada suhu 27 °C. Suhu dinaikkan jadi 127 °C sementara **volume dijaga tetap**. Berapa tekanan akhirnya?

*Pembahasan:*
Volume tetap → pakai Gay-Lussac: P₁/T₁ = P₂/T₂.
Ubah ke Kelvin dulu (wajib!): T₁ = 27 + 273 = 300 K, T₂ = 127 + 273 = 400 K.
P₂ = P₁ · (T₂/T₁) = 1×10⁵ · (400/300) = 1×10⁵ · (4/3) ≈ **1,33×10⁵ Pa**.
Suhu mutlak naik 33%, tekanan ikut naik 33%. Masuk akal kan? Catatan: V = 2 m³ di sini cuma "pengecoh" — karena volume tetap, dia coret sendiri.

**Contoh 2 — Mulai mikir.** Sebuah gelembung udara lepas dari dasar danau (kedalaman tertentu) dengan volume 1 cm³, tekanan 3×10⁵ Pa, suhu 7 °C. Saat sampai permukaan tekanannya jadi 1×10⁵ Pa dan suhunya 27 °C. Berapa volume gelembung di permukaan?

*Pembahasan:*
Tiga besaran berubah semua → jangan pakai hukum khusus, pakai **persamaan induk**: (P₁V₁)/T₁ = (P₂V₂)/T₂.
Ke Kelvin: T₁ = 7 + 273 = 280 K, T₂ = 27 + 273 = 300 K.
Susun untuk V₂: V₂ = V₁ · (P₁/P₂) · (T₂/T₁) = 1 · (3×10⁵ / 1×10⁵) · (300/280).
V₂ = 1 · 3 · 1,071 ≈ **3,2 cm³**.
Gelembungnya membesar — masuk akal, tekanan di permukaan jauh lebih kecil jadi udara memuai, ditambah sedikit dorongan dari suhu yang naik.

**Contoh 3 — Menantang (HOTS).** Dua tabung identik A dan B dihubungkan keran tertutup. Tabung A berisi gas pada 2×10⁵ Pa, tabung B vakum (kosong). Keran dibuka sehingga gas mengisi kedua tabung pada suhu tetap. Berapa tekanan akhirnya? Lalu, kalau setelah itu suhu seluruh sistem dinaikkan dari 300 K ke 360 K, berapa tekanannya?

*Pembahasan:*
Tahap 1 — keran dibuka, suhu tetap → Hukum Boyle. Gas yang tadi menempati 1 tabung sekarang menempati 2 tabung → volume jadi dua kali lipat.
P₁V₁ = P₂V₂ → 2×10⁵ · V = P₂ · (2V) → P₂ = **1×10⁵ Pa**. Tekanan turun separuh karena ruangnya jadi dua kali.
Tahap 2 — volume sistem sekarang tetap (dua tabung), suhu naik → Gay-Lussac.
P₃ = P₂ · (T₂/T₁) = 1×10⁵ · (360/300) = **1,2×10⁵ Pa**.
Kuncinya: pisahkan jadi dua langkah, dan sadari "vakum" artinya gasnya cuma menyebar ke volume lebih besar tanpa nambah partikel.

## Miskonsepsi Umum

- ❌ "Suhu boleh pakai Celsius asal P dan V satuannya konsisten." → ✅ T **harus Kelvin**, selalu. P dan V boleh pakai satuan apa saja asal sama di kedua sisi (karena mereka cuma dibandingkan sebagai rasio), tapi T muncul sebagai perbandingan lurus dari titik nol mutlak — Celsius punya nol di tempat yang salah. Lupa konversi = jawaban ngawur.
- ❌ "Gas ideal itu gas yang benar-benar ada, misal udara." → ✅ Gas ideal itu **model**, bukan gas tertentu. Tidak ada gas yang 100% ideal. Udara cuma *mendekati* ideal saat encer dan hangat; ditekan kuat atau didinginkan ekstrem, ia mulai "nakal" (mengembun, partikel saling tarik).
- ❌ "Kalau jumlah gas tetap, pakai P₁V₁ = P₂V₂ aja." → ✅ Itu cuma benar kalau **suhunya tetap** (Boyle). Kalau suhu ikut berubah, kamu wajib pakai induknya (P₁V₁)/T₁ = (P₂V₂)/T₂. Asal main coret T bisa salah fatal.
- ❌ "Volume dua kali lipat berarti tekanan dua kali lipat." → ✅ Justru kebalikannya pada suhu tetap: volume naik → tumbukan ke dinding makin jarang → tekanan **turun**. P dan V berbanding **terbalik**, bukan lurus.

## Koneksi & Aplikasi

- **Nyambung ke Teori Kinetik & Energi Dalam (bagian berikutnya):** suhu tadi kita bilang "partikel ngebut" — itu bukan kiasan. Energi kinetik rata-rata partikel sebanding T (dalam Kelvin). Kuasai gas ideal dulu, teori kinetik nanti tinggal nyambungin.
- **Nyambung ke Hukum I Termodinamika:** semua proses isotermal, isobarik, dan isokhorik yang kamu kenal di sini akan muncul lagi sebagai "jalur" pada diagram P–V saat menghitung usaha dan kalor.
- **Sehari-hari:** ban mobil yang panas setelah jalan jauh tekanannya naik (Gay-Lussac — makanya isi angin pas ban dingin). Balon yang masuk kulkas mengempis (Charles). Memompa ban sepeda: kamu tekan, volume kecil, tekanan melonjak (Boyle). Bahkan telinga yang "berdenging" saat pesawat naik adalah gas di rongga telinga yang memuai karena tekanan luar turun.
- **Teori kinetik gas — hubungan tekanan dengan tumbukan molekul:** tekanan gas pada dinding wadah adalah hasil dari jutaan tumbukan molekul per detik. Dari teori kinetik, tekanan dapat diturunkan sebagai P = (1/3)·(N/V)·m·v²_rms, dengan N jumlah molekul, V volume, m massa molekul, dan v_rms kecepatan akar-rata-rata-kuadrat. Karena energi kinetik rata-rata = ½·m·v²_rms = (3/2)·k_B·T (dengan k_B = R/N_A), substitusi menghasilkan P·V = N·k_B·T = n·R·T — yaitu persamaan gas ideal. Jadi persamaan P·V = n·R·T bukan sekadar rumus hafalan, melainkan konsekuensi langsung dari sifat-sifat gerak molekul gas.
- **Proses isobarik, isokhorik, isotermal — aplikasi nyata:** proses **isobarik** terjadi ketika gas dalam silinder dengan piston bebas dipanaskan — piston bergerak untuk menjaga tekanan tetap sama dengan tekanan atmosfer. Contoh: udara dalam balon yang dipanaskan memuai pada tekanan tetap. Proses **isokhorik** terjadi dalam tangki tertutup rapat — volume tetap, sehingga tekanan naik sebanding suhu. Contoh: tabung gas elpiji yang terjemur matahari — tekanannya naik, itulah mengapa tabung gas jangan diletakkan di tempat panas. Proses **isotermal** terjadi jika gas dibiarkan memuai atau dimampatkan secara perlahan sehingga suhu tetap (kalor sempat mengalir masuk/keluar menjaga suhu). Contoh: memompa ban dengan pompa tangan perlahan-lahan.
- **Hukum Avogadro — hubungan mol dengan volume:** Avogadro menyatakan bahwa gas-gas dengan volume, tekanan, dan suhu yang sama mengandung jumlah molekul yang sama, berapa pun jenis gasnya. Satu mol gas ideal pada STP (0 °C, 1 atm) menempati volume 22,4 liter. Hukum ini menjelaskan mengapa balon berisi gas berbeda (udara, helium, karbon dioksida) memiliki volume yang sama pada suhu dan tekanan yang sama, meskipun massanya sangat berbeda. Konsekuensi penting: dalam persamaan P·V = n·R·T, volume tidak bergantung pada jenis gas — hanya pada jumlah mol, suhu, dan tekanan.
- **Hukum Dalton — tekanan parsial:** dalam campuran gas (misalnya udara yang terdiri dari N₂, O₂, Ar, CO₂), tekanan total adalah jumlah tekanan parsial masing-masing gas. Udara pada tekanan 1 atm: N₂ (~0,78 atm) + O₂ (~0,21 atm) + Ar (~0,009 atm) + CO₂ (~0,0004 atm) ≈ 1 atm. Saat bernapas di ketinggian, tekanan parsial O₂ lebih rendah, menyebabkan hipoksia (kekurangan oksigen) — inilah mengapa pendaki gunung perlu tabung oksigen tambahan di atas 7.000 meter. Dalam scuba diving, tekanan parsial gas yang dihirup juga harus dipantau dengan hati-hati untuk menghindari toksisitas oksigen pada kedalaman.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (R = 8,31 J/mol·K)

1. Gas 4 L bertekanan 2 atm dimampatkan pada suhu tetap menjadi 1 L. Berapa tekanannya sekarang?
2. Gas pada 27 °C dan tekanan tetap dipanaskan sampai volumenya jadi dua kali lipat. Berapa suhu akhirnya dalam °C?
3. Berapa mol gas yang mengisi tabung 0,0249 m³ pada tekanan 1×10⁵ Pa dan suhu 27 °C? (gunakan P·V = n·R·T)
4. (HOTS) Sebuah tabung gas tertutup rapat bertekanan 1,5×10⁵ Pa pada 27 °C terjemur matahari sampai 87 °C. Tabung dirancang aman sampai 2×10⁵ Pa. Apakah tabung aman? Tunjukkan perhitungannya.

## Kunci Jawaban

1. Suhu tetap → Boyle: P₁V₁ = P₂V₂ → 2·4 = P₂·1 → P₂ = **8 atm**.
2. Tekanan tetap → Charles: V₁/T₁ = V₂/T₂. T₁ = 300 K, V₂ = 2V₁ → T₂ = 2·300 = 600 K = **327 °C**.
3. n = P·V/(R·T) = (1×10⁵ · 0,0249)/(8,31 · 300) = 2490/2493 ≈ **1 mol**.
4. Volume tetap → Gay-Lussac: P₂ = P₁·(T₂/T₁). T₁ = 300 K, T₂ = 360 K → P₂ = 1,5×10⁵·(360/300) = **1,8×10⁵ Pa**. Karena 1,8×10⁵ < 2×10⁵, tabung **masih aman** — tapi tipis, jangan dibiarkan lebih panas lagi.

## Rangkuman

- **Gas ideal** = model penyederhanaan: partikel super kecil, gerak acak, tak saling tarik, tumbukan elastis. Gas nyata mendekatinya saat **suhu tinggi & tekanan rendah**.
- Persamaan induk: **P·V = n·R·T** (T **wajib Kelvin**; R = 8,31 J/mol·K). Tekanan itu hasil jutaan tumbukan partikel ke dinding.
- Untuk n tetap: **(P₁·V₁)/T₁ = (P₂·V₂)/T₂** — hafal yang ini saja.
- Tiga hukum khusus = coret yang tetap: **Boyle** (T tetap → P·V konstan), **Charles** (P tetap → V/T konstan), **Gay-Lussac** (V tetap → P/T konstan).
- Jebakan terbesar: lupa ubah suhu ke Kelvin. Selalu K = °C + 273 sebelum menghitung.
