---
source_slug: fisika-listrik-arus-searah-fase-f
part: 5
part_title: GGL, Tegangan Jepit, dan Hambatan Dalam
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 5: GGL, Tegangan Jepit, dan Hambatan Dalam"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# GGL, Tegangan Jepit, dan Hambatan Dalam

## Tujuan Bagian

Di bagian ini kita bongkar isi "dalaman" baterai — bukan cuma rumusnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** tegangan baterai turun begitu dipakai, padahal di toko tertulis 1,5 V.
- Menurunkan sendiri rumus I = ε/(R+r) dan V_jepit = ε − I·r dari satu loop sederhana — bukan cuma hafal.
- Menyelesaikan soal dari yang santai sampai yang bikin mikir (HOTS), termasuk kasus baterai disusun seri/paralel.
- Lolos dari jebakan klasik: nyangka GGL dan tegangan jepit itu hal yang sama.

## Konsep Mendalam: Ke Mana Larinya Tegangan?

Coba mulai dari pengalaman yang tadi. Baterai baru kamu ukur pakai voltmeter: pas **1,5 V**. Kamu pasang di senter, lampunya nyala. Tapi kalau saat itu kamu ukur lagi tegangan di kutub baterainya, angkanya **turun** — mungkin tinggal 1,3 V. Padahal baterainya belum habis. Ke mana 0,2 V-nya?

Jawabannya: **baterai bukan sumber tegangan sempurna.** Di dalamnya — di cairan elektrolit, di elektrode, di sambungan — ada hambatan kecil yang ikut nempel. Kita sebut **hambatan dalam (r)**. Selama nggak ada arus yang lewat, hambatan ini "diam" dan nggak kelihatan. Tapi begitu arus mengalir, dia mulai "makan" tegangan.

Nah, biar rapi, kita pisahkan dua hal yang sering ketuker:
- **GGL (ε, dibaca *epsilon*)** = tegangan **asli** sumber, dorongan maksimal yang sanggup dia hasilkan. Ini nilai bawaan baterai, nggak berubah sama beban. Inilah yang kamu ukur saat **tanpa beban** (I = 0).
- **Tegangan jepit (V_jepit)** = tegangan yang **kebaca di kutub** baterai saat dia lagi **dibebani** (ada arus lewat). Ini yang benar-benar diterima rangkaian luar.

GGL itu kayak gaji **kotor** kamu; tegangan jepit itu gaji **bersih** yang masuk rekening setelah dipotong pajak. "Pajak"-nya di sini adalah tegangan yang jatuh di hambatan dalam, yaitu **I·r**.

**Yuk turunkan rumusnya sendiri.** Bayangkan satu loop: baterai (ε, r) nyambung ke resistor luar R. Energi per muatan yang didorong baterai harus habis dipakai keliling loop — ini Hukum Kirchhoff Tegangan (KVL): jumlah kenaikan = jumlah penurunan tegangan.

- Baterai **menaikkan** tegangan sebesar ε.
- Tegangan **turun** di hambatan dalam: I·r.
- Tegangan **turun** di resistor luar: I·R.

Jadi: ε = I·r + I·R = I·(R + r). Tinggal dibalik:

**I = ε / (R + r)**

Sekarang, tegangan jepit. Apa yang sebenarnya "keluar" dari kutub baterai? Itu ε dikurangi yang sudah keburu hilang di dalam:

**V_jepit = ε − I·r**

Tapi tegangan yang keluar dari kutub itu juga persis tegangan yang dirasakan R (karena R yang nempel langsung di kutub). Jadi:

**V_jepit = I·R**

Dua bentuk ini **harus** ngasih angka yang sama. Pakai ini sebagai cek jawaban — kalau beda, ada yang salah hitung.

**Dua kondisi ekstrem yang wajib kamu paham:**
- **Tanpa beban (R → ∞, I = 0):** V_jepit = ε − 0 = **ε**. Tegangan jepit = GGL. Inilah kenapa voltmeter ideal (hambatannya nyaris tak hingga, arusnya nyaris nol) bisa baca GGL langsung.
- **Korsleting (R = 0):** I = ε / r, dan ini bisa **sangat besar** karena r kecil. V_jepit = I·R = 0. Seluruh ε jatuh di dalam baterai → panas → bahaya. Makin kecil r, makin ganas arus korsletingnya.

Perhatikan pola pentingnya: makin besar arus yang ditarik (R makin kecil), makin besar potongan I·r, makin **anjlok** tegangan jepitnya. Baterai tua punya r yang membengkak — makanya begitu dibebani, tegangannya langsung jatuh dan lampu meredup.

## Contoh Bertingkat

**Contoh 1 — Santai.** Baterai GGL 12 V, hambatan dalam r = 1 Ω, dihubungkan ke resistor R = 5 Ω. Cari kuat arus dan tegangan jepitnya.

*Pembahasan:*
Total hambatan loop = R + r = 5 + 1 = 6 Ω.
I = ε/(R+r) = 12/6 = **2 A**.
V_jepit = ε − I·r = 12 − 2·1 = **10 V**.
Cek lewat jalur lain: V_jepit = I·R = 2·5 = 10 V ✓ — cocok, aman.

**Contoh 2 — Mulai mikir.** Sebuah baterai diukur **tanpa beban** menunjukkan 1,5 V. Saat dihubungkan ke resistor 4 Ω, voltmeter di kutubnya turun jadi 1,2 V. Berapa hambatan dalam baterai itu?

*Pembahasan:*
"Tanpa beban baca 1,5 V" artinya **ε = 1,5 V** (ingat, I=0 → V_jepit = ε).
Saat dibebani, V_jepit = 1,2 V. Yang "hilang" di dalam: I·r = ε − V_jepit = 1,5 − 1,2 = 0,3 V.
Arusnya kita dapat dari resistor luar: I = V_jepit/R = 1,2/4 = 0,3 A.
Sekarang r tinggal bagi: r = (I·r)/I = 0,3/0,3 = **1 Ω**.
Triknya: selisih GGL dan tegangan jepit itu **selalu** sama dengan I·r — itu pintu masuk cari r.

**Contoh 3 — Menantang (HOTS).** Kamu punya dua baterai identik, masing-masing ε = 1,5 V dan r = 0,5 Ω, dipasang ke lampu R = 2 Ω. Bandingkan arus yang lewat lampu kalau dua baterai itu disusun **seri** versus **paralel**. Susunan mana yang bikin lampu lebih terang?

*Pembahasan:*
**Seri:** GGL berjumlah, hambatan dalam juga berjumlah. ε_total = 1,5 + 1,5 = 3 V; r_total = 0,5 + 0,5 = 1 Ω.
I_seri = ε_total/(R + r_total) = 3/(2 + 1) = 3/3 = **1 A**.

**Paralel (dua baterai identik):** GGL tetap 1,5 V (nggak berjumlah!), tapi hambatan dalam jadi setengahnya. r_total = 0,5/2 = 0,25 Ω.
I_paralel = ε/(R + r_total) = 1,5/(2 + 0,25) = 1,5/2,25 ≈ **0,67 A**.

Jadi untuk lampu 2 Ω ini, **seri lebih terang** (1 A > 0,67 A) karena R-nya jauh lebih besar dari r, jadi naiknya GGL lebih ngefek daripada turunnya r. Tapi hati-hati — kalau R-nya kecil banget (mendekati r), paralel bisa menang karena r kecil bikin arus total bisa lebih besar tanpa bikin baterai cepat panas. Susunan terbaik **tergantung perbandingan R dan r**, bukan hafalan "seri selalu lebih kuat".

## Miskonsepsi Umum

- ❌ "GGL dan tegangan jepit itu sama saja, cuma beda nama." → ✅ Beda jelas. GGL = nilai asli sumber, **tetap**. Tegangan jepit = yang kebaca saat dibebani, **berubah** ikut arus. Keduanya cuma sama persis di satu kondisi: arus nol (tanpa beban).
- ❌ "Tegangan jepit selalu lebih kecil dari GGL." → ✅ Untuk baterai yang **mengeluarkan** arus (discharge), ya. Tapi kalau baterai justru **diisi/dicas** (arus dipaksa masuk dari luar), V_jepit = ε + I·r, malah **lebih besar** dari GGL. Tanda I·r-nya yang berbalik.
- ❌ "Hambatan dalam itu hambatan yang sengaja dipasang di rangkaian." → ✅ Bukan. r itu **sifat bawaan** sumber, ada di dalam baterai sendiri (elektrolit, elektrode). Kamu nggak bisa lepas, cuma bisa perhitungkan.
- ❌ "Baterai mati karena GGL-nya habis jadi nol." → ✅ Yang utama justru **r yang membengkak**. GGL boleh masih dekat nilai aslinya, tapi r besar bikin I·r besar → tegangan jepit anjlok begitu dibebani → beban nggak jalan, walau "kelihatan" masih ada tegangan saat diukur tanpa beban.

## Koneksi & Aplikasi

- **Nyambung ke Hukum Kirchhoff (bagian berikutnya):** rumus I = ε/(R+r) itu sebenarnya KVL untuk loop paling sederhana. Begitu rangkaiannya bercabang banyak, kamu pakai senjata yang sama — jumlah tegangan keliling loop = nol — cuma dengan lebih banyak suku. Kuasai loop satu baterai ini dulu, multi-loop jadi enteng.
- **Nyambung ke daya & efisiensi:** daya yang kebuang di dalam baterai = I²·r, terbuang jadi panas. Efisiensi sumber = R/(R+r). Makanya aki mobil dirancang r-nya **sangat kecil** — biar sanggup ngasih arus starter ratusan ampere tanpa tegangannya jatuh.
- **Di dunia nyata:** itu sebabnya HP-mu kadang tiba-tiba mati di angka 5% saat cuaca dingin — dingin bikin r baterai naik, jadi pas prosesor narik arus besar, tegangan jepit anjlok di bawah ambang dan HP mati walau "sisa daya" masih ada. Charger juga "mengisi" dengan V > ε, persis kasus baterai dicas tadi.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya.

1. Baterai ε = 9 V, r = 0,5 Ω, dihubungkan ke R = 4 Ω. Hitung arus dan tegangan jepit.
2. Sebuah baterai tanpa beban terbaca 6 V. Saat dibebani resistor 10 Ω, tegangan jepitnya jadi 5 V. Cari hambatan dalam baterai.
3. Tiga baterai identik (ε = 1,5 V, r = 0,2 Ω) disusun **seri** ke lampu R = 3,4 Ω. Berapa arus yang mengalir?
4. (HOTS) Baterai ε = 12 V dengan r = 2 Ω dikorsletkan (R = 0). Hitung arus korsletingnya dan daya yang terbuang sebagai panas di dalam baterai. Jelaskan kenapa ini berbahaya.

## Kunci Jawaban

1. I = 9/(4+0,5) = 9/4,5 = **2 A**; V_jepit = 9 − 2·0,5 = **8 V** (cek: I·R = 2·4 = 8 V ✓).
2. ε = 6 V (tanpa beban). I = V_jepit/R = 5/10 = 0,5 A. I·r = ε − V_jepit = 1 V → r = 1/0,5 = **2 Ω**.
3. Seri: ε_total = 3·1,5 = 4,5 V; r_total = 3·0,2 = 0,6 Ω. I = 4,5/(3,4 + 0,6) = 4,5/4 = **1,125 A**.
4. I = ε/r = 12/2 = **6 A**; daya di dalam = I²·r = 6²·2 = **72 W**. Semua daya ini jadi panas terjebak di dalam baterai (R luar = 0, jadi nggak ada yang keluar) → baterai cepat panas, bisa bocor/meledak.

## Rangkuman

- Baterai = **GGL ε** (dorongan asli, tetap) + **hambatan dalam r** (bawaan, makan tegangan saat ada arus). Keduanya seri di dalam satu bungkus baterai.
- Dari KVL satu loop: **I = ε/(R + r)**. Ini pondasi semua hitungan rangkaian DC.
- **Tegangan jepit = ε − I·r = I·R** — yang benar-benar diterima beban. Dua bentuk ini harus sama; pakai buat cek jawaban.
- Tanpa beban (I=0) → V_jepit = ε (cara ukur GGL). Korsleting (R=0) → arus ε/r raksasa, V_jepit = 0, bahaya.
- Baterai melemah bukan karena ε habis, tapi karena **r membengkak** → I·r besar → tegangan jepit anjlok saat dibebani → beban meredup.
