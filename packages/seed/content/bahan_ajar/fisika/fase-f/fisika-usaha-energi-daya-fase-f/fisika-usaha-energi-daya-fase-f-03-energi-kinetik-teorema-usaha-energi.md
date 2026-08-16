---
source_slug: fisika-usaha-energi-daya-fase-f
part: 3
part_title: Energi Kinetik dan Teorema Usaha-Energi
label: "Fisika - Usaha, Energi & Daya (Fase F) — Bahan Ajar · Bag. 3: Energi Kinetik dan Teorema Usaha-Energi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Usaha, Energi, dan Daya
difficulty: Sedang
---
# Energi Kinetik dan Teorema Usaha-Energi

## Tujuan Bagian

Di bagian ini kita kupas tuntas energi kinetik dan jembatan ajaibnya ke usaha. Setelah selesai, kamu bakal bisa:
- Menjelaskan **dari mana** rumus Ek = ½mv² datang — bukan cuma hafal, tapi tahu kenapa ada angka ½ dan kenapa v dikuadratkan.
- Menurunkan sendiri teorema usaha-energi langsung dari Hukum II Newton.
- Memakai teorema ini sebagai "jalan pintas" buat soal yang nggak ngasih tahu waktu atau percepatan.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Dari Mana ½mv² Itu Datang?

Di ringkasan kamu sudah dengar rumusnya: Ek = ½·m·v². Tapi pernah nggak kepikiran — **kenapa** harus setengah? Kenapa bukan m·v aja, atau m·v²? Yuk turunkan sendiri, biar nggak cuma hafal.

Bayangin benda diam bermassa m yang kamu dorong dengan gaya tetap F sepanjang jarak s. Usaha yang kamu kasih: W = F·s. Nah, dari Hukum II Newton, F = m·a. Jadi:

W = m·a·s

Sekarang ingat rumus kinematika GLBB yang kamu pelajari dulu: v² = v₀² + 2·a·s. Karena bendanya mulai dari diam (v₀ = 0), ini jadi v² = 2·a·s, alias **a·s = v²/2**. Tinggal kita colok:

W = m · (v²/2) = **½·m·v²**

Nah ketemu! Angka ½ itu bukan dikarang — dia muncul sendiri dari rumus kinematika. Usaha yang kamu kucurkan ke benda diam sampai lajunya v, persis sebesar ½mv². Energi itulah yang sekarang "tersimpan" di geraknya. Itulah definisi energi kinetik: **modal kerja yang dimiliki benda gara-gara dia bergerak**.

**Kenapa v dikuadratkan?** Ini bagian paling penting dan paling sering disepelekan. Karena v ada di pangkat dua, efeknya nggak linear:
- Laju jadi **2× lipat** → Ek jadi **4× lipat** (karena 2² = 4).
- Laju jadi **3× lipat** → Ek jadi **9× lipat** (karena 3² = 9).

Inilah kenapa nabrak di 100 km/jam jauh lebih ngeri daripada di 50 km/jam — bukan dua kali lebih parah, tapi **empat kali**. Energi yang harus diserap badan mobil dan tubuhmu melonjak kuadratik, bukan sekadar bertambah pelan.

**Sekarang ke teorema usaha-energinya.** Tadi kita pakai benda yang mulai dari diam. Gimana kalau bendanya sudah bergerak duluan dengan laju v₀, lalu kamu dorong sampai jadi v? Pakai rumus lengkap v² = v₀² + 2·a·s, jadi a·s = (v² − v₀²)/2. Ulang langkah yang sama:

W = m·a·s = m·(v² − v₀²)/2 = ½·m·v² − ½·m·v₀² = Ek_akhir − Ek_awal

Inilah **Teorema Usaha-Energi**:

> **W_total = ΔEk = Ek_akhir − Ek_awal = ½·m·v² − ½·m·v₀²**

Maknanya sederhana tapi dalam: *usaha total yang dilakukan semua gaya pada benda = perubahan energi kinetiknya*. Perhatikan kata **total** — ini gabungan semua gaya: doronganmu, gravitasi, gesekan, semuanya dijumlah dulu baru disamakan dengan ΔEk.

Dari sini ada tiga skenario yang gampang dibaca:
- W_total **positif** → Ek naik → benda **dipercepat** (kamu nyetor energi).
- W_total **nol** → Ek tetap → laju **konstan** (setor = tarik, impas).
- W_total **negatif** → Ek turun → benda **diperlambat** (energi ditarik keluar, misalnya oleh gesekan).

Analogi yang enak: anggap Ek itu **saldo tabungan**. Usaha positif = setoran, usaha negatif (gesek, hambatan) = penarikan. Perubahan saldo = total setoran − total penarikan. Persis teoremanya.

**Kenapa teorema ini sakti?** Karena di ruas kiri cuma ada gaya dan jarak, dan di ruas kanan cuma laju. **Waktu dan percepatan hilang sama sekali.** Jadi kalau soal nggak ngasih tahu berapa lama atau berapa percepatannya — yang sering banget kejadian — kamu tetap bisa cari laju akhir. Itulah kenapa teorema ini jadi jalan pintas favorit.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Mobil mainan 0,5 kg mulai dari diam, didorong sampai lajunya 4 m/s. Berapa usaha total yang dikerjakan padanya?

*Pembahasan:*
Karena mulai dari diam, v₀ = 0, jadi Ek_awal = 0.
W_total = ΔEk = ½·m·v² − 0 = ½ · 0,5 · 4² = ½ · 0,5 · 16 = **4 J**.
Gampang kok — usaha totalnya sama persis dengan energi kinetik akhirnya, karena tadinya nol.

**Contoh 2 — Menengah.** Sebuah peti 2 kg meluncur di lantai dengan laju awal 6 m/s, lalu gesekan memperlambatnya sampai berhenti. Berapa usaha yang dilakukan gaya gesek?

*Pembahasan:*
Di sini bendanya **berhenti**, jadi v = 0 → Ek_akhir = 0. Yang gerak cuma gesekan (anggap lantai datar, nggak ada dorongan lain).
W_gesek = W_total = ΔEk = Ek_akhir − Ek_awal = 0 − ½·2·6² = −½·2·36 = **−36 J**.
Tanda **minus** itu wajar dan penting — gesekan menarik energi keluar, melawan arah gerak. Perhatikan: kita nggak butuh tahu seberapa jauh peti meluncur atau berapa lama. Teorema langsung kasih jawabannya.

**Contoh 3 — Menantang (HOTS).** Sebuah balok 1 kg ditembakkan ke atas bidang miring kasar dengan laju awal 8 m/s. Setelah menempuh 2 m di sepanjang bidang, lajunya tinggal 4 m/s. Berapa besar **gaya total** yang melawan gerak balok di sepanjang lintasan itu (gabungan komponen gravitasi + gesek)?

*Pembahasan:*
Godaan pertama: ngurai gravitasi, cari sudut, hitung gesek satu-satu. Capek, dan soalnya nggak ngasih sudut maupun koefisien gesek. **Pakai teorema — itu intinya.**
Hitung ΔEk dulu:
Ek_awal = ½·1·8² = 32 J. Ek_akhir = ½·1·4² = 8 J.
ΔEk = 8 − 32 = **−24 J**. Jadi W_total = −24 J.
Karena semua gaya pelawan searah (sama-sama menahan ke bawah lintasan), W_total = −F_lawan · s.
−24 = −F_lawan · 2 → **F_lawan = 12 N**.
Selesai tanpa pernah tahu sudut, gesek, ataupun waktu. Inilah kekuatan sebenarnya dari teorema usaha-energi.

**Contoh 4 — HOTS: Pengereman bertingkat.** Mobil 1200 kg melaju 25 m/s. Pengemudi mengerem hingga laju 15 m/s dalam jarak 50 m, lalu melanjutkan pengereman hingga berhenti di sisa jarak 30 m. Berapa gaya pengereman total di masing-masing tahap (anggap konstan)?

*Pembahasan:*
Tahap 1: W₁ = ΔEk₁ = ½·1200·(15² − 25²) = 600·(225 − 625) = 600·(−400) = −240.000 J. −F₁·50 = −240.000 → F₁ = **4800 N**.
Tahap 2: W₂ = ΔEk₂ = 0 − ½·1200·15² = −600·225 = −135.000 J. −F₂·30 = −135.000 → F₂ = **4500 N**.
Gaya pengereman hampir sama di kedua tahap, tapi energi yang diserap di tahap 1 lebih besar karena perubahan kecepatan dari kuadrat lebih besar.

## Miskonsepsi Umum

- ❌ "Energi kinetik bisa negatif kalau bendanya melambat." → ✅ Ek **nggak pernah** negatif. Lihat rumusnya: ½mv² — massa positif, dan v² selalu ≥ 0. Yang bisa negatif itu **perubahan** Ek (ΔEk) atau usahanya, bukan Ek-nya sendiri. Benda paling pelan pun Ek-nya tetap nol atau positif.
- ❌ "Laju dua kali lipat berarti energi kinetik dua kali lipat." → ✅ Empat kali lipat. Karena v dikuadratkan, gandakan v berarti kalikan empat Ek-nya. Ini jebakan paling sering — selalu ingat v itu **dipangkatkan dua**.
- ❌ "Teorema usaha-energi cuma berlaku buat satu gaya saja." → ✅ Yang masuk adalah **usaha total** dari semua gaya yang bekerja. Jumlahkan dulu kontribusi tiap gaya (dorongan, gravitasi, gesek), baru samakan dengan ΔEk. Salah satu gaya doang nggak cukup.
- ❌ "Kalau usaha total nol, berarti bendanya pasti diam." → ✅ Usaha total nol cuma berarti Ek-nya **tetap**, alias lajunya konstan — bisa jadi benda masih melaju kencang. Ek tetap ≠ Ek nol.

## Koneksi & Aplikasi

- **Nyambung ke Energi Potensial & Hukum Kekekalan Energi (bagian berikutnya):** teorema usaha-energi adalah fondasinya. Begitu kamu pindahkan usaha gravitasi ke ruas Ek dan menyebutnya energi potensial, lahirlah hukum kekekalan energi mekanik. Kuasai teorema ini dulu, bagian itu jadi enteng.
- **Nyambung ke Dinamika (Hukum Newton):** ingat, teorema ini kita turunkan **langsung** dari F = m·a + kinematika. Jadi dia bukan rumus baru yang terpisah — dia cara lain memandang Hukum Newton, lewat kacamata energi dan jarak, bukan gaya dan waktu.
- **Di dunia nyata:** zona penghancur (crumple zone) mobil sengaja dibuat penyok supaya jarak pengereman saat tabrakan jadi panjang. Dari W = F·s, untuk menyerap Ek yang sama, memperbesar s berarti memperkecil F — gaya yang mengenai penumpang jadi jauh lebih kecil. Itu fisika yang menyelamatkan nyawa.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Bola 0,2 kg dilempar dengan laju 10 m/s. Berapa energi kinetiknya? Kalau lajunya dinaikkan jadi 30 m/s, berapa kali lipat Ek-nya dibanding semula?
2. Sebuah benda 4 kg bergerak dengan laju 3 m/s. Berapa usaha total yang diperlukan untuk menaikkan lajunya menjadi 5 m/s?
3. Peluru 0,01 kg menembus papan dan keluar dengan laju turun dari 400 m/s menjadi 200 m/s. Berapa usaha yang dilakukan papan pada peluru?
4. (HOTS) Mobil 1000 kg mengerem dari 20 m/s sampai berhenti dalam jarak 40 m. Pakai teorema usaha-energi untuk mencari besar gaya pengereman rata-rata. Lalu jelaskan: kalau jarak pengeremannya jadi dua kali lebih panjang, gayanya jadi berapa?
5. (HOTS) Bola 0,5 kg dijatuhkan dari ketinggian 10 m. Jika bola menembus tanah sejauh 0,2 m sebelum berhenti, berapa gaya rata-rata yang diberikan tanah pada bola? (g = 10)

## Kunci Jawaban

1. Ek = ½·0,2·10² = **10 J**. Laju 3× lipat (10→30) → Ek jadi 3² = **9× lipat** (jadi 90 J).
2. ΔEk = ½·4·5² − ½·4·3² = ½·4·(25−9) = 2·16 = **32 J**.
3. ΔEk = ½·0,01·200² − ½·0,01·400² = 0,005·(40000−160000) = 0,005·(−120000) = **−600 J**. (Negatif karena papan memperlambat peluru.)
4. W = ΔEk = 0 − ½·1000·20² = −200000 J. W = −F·s → −200000 = −F·40 → **F = 5000 N**. Kalau jarak jadi 80 m: F = 200000/80 = **2500 N** — separuhnya. Jarak pengereman dua kali lipat → gaya separuh (W = F·s, energi sama harus diserap).
5. Laju saat menyentuh tanah: v = √(2·g·h) = √(200) ≈ 14,14 m/s. Ek = ½·0,5·200 = 50 J. Usaha tanah: W = 0 − 50 = −50 J = −F·0,2 → F = 50/0,2 = **250 N**.

## Rangkuman

- **Energi kinetik** Ek = ½·m·v² — angka ½ muncul dari turunan W = m·a·s + kinematika, bukan dikarang. Selalu ≥ 0.
- Karena v **dikuadratkan**, laju 2× lipat = Ek 4× lipat, laju 3× = Ek 9× lipat. Ini alasan tabrakan cepat jauh lebih mematikan.
- **Teorema usaha-energi**: W_total = ΔEk = ½mv² − ½mv₀². Usaha total semua gaya = perubahan energi kinetik.
- Kekuatannya: **waktu dan percepatan lenyap** dari rumus — pakai ini saat soal cuma kasih gaya & jarak, atau laju awal & akhir.
- W positif → dipercepat, W nol → laju tetap (bukan diam!), W negatif → diperlambat. Berlaku untuk **semua** gaya yang dijumlahkan.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Rem mobil.** Mobil 1500 kg melaju 30 m/s. Rem menghasilkan gaya 6000 N. Berapa jarak berhenti? Bandingkan jika laju awal 15 m/s.

*Pembahasan:* Ek = ½·1500·900 = 675.000 J. W = −F·s = −675.000 → s = 675.000/6000 = **112,5 m**. Untuk 15 m/s: Ek = 168.750 J, s = 168.750/6000 = **28,125 m**. Kecepatan 2× → jarak rem 4× — karena Ek ∝ v².

**Eksplorasi 2 — Usaha multi gaya.** Benda 2 kg ditarik gaya 20 N sejauh 5 m di lantai kasar (gesekan 5 N). Berapa kecepatan akhir jika mulai dari diam?

*Pembahasan:* W_total = (20−5)·5 = 75 J = ΔEk = ½·2·v² → v = √75 ≈ **8,66 m/s**. Tanpa gesekan: W = 100 J → v = 10 m/s. Gesekan mengurangi laju ~13%.

## Kaitan dengan Topik Lain

**Energi potensial:** Teorema usaha-energi adalah fondasi kekekalan energi mekanik. **Hukum Newton:** Teorema ini turun dari F = ma + kinematika. **Keselamatan:** W = F·s → crumple zone perpanjang s → perkecil F. **Olahraga:** Menekuk lutut perpanjang jarak berhenti → gaya ke sendi mengecil.

### Ringkasan

| Skenario | W_total | ΔEk | v |
|---|---|---|---|
| Benda dipercepat | + | + | Naik |
| Benda melambat | − | − | Turun |
| Laju tetap | 0 | 0 | Konstan |
| Diam → v | ½mv² | + | Dari nol ke v |
