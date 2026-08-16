---
source_slug: fisika-listrik-arus-searah-fase-f
part: 3
part_title: Rangkaian Seri dan Paralel
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 3: Rangkaian Seri dan Paralel"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Rangkaian Seri dan Paralel

## Tujuan Bagian

Di bagian ini kita bedah tuntas dua cara dasar menyusun komponen: seri dan paralel. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** arus sama di seri tapi tegangan sama di paralel — bukan sekadar hafal aturannya.
- Menurunkan sendiri rumus R_seri dan R_paralel dari hukum kekekalan yang sudah kamu kenal.
- Mengerjakan rangkaian campuran dari yang santai sampai yang bikin mikir (HOTS).
- Lolos dari jebakan klasik yang paling sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Kenapa Aturannya Begitu?

Di ringkasan kamu sudah dengar: seri itu arusnya sama, paralel itu tegangannya sama. Tapi pertanyaan yang jarang dijawab: **kenapa** begitu? Yuk kita bongkar, biar kamu nggak perlu hafal mati.

**Seri — kenapa arus sama?** Bayangin air mengalir di satu pipa sempit tanpa cabang. Dalam satu detik, jumlah air yang lewat titik mana pun di pipa itu pasti sama — kalau nggak, air bakal numpuk di suatu tempat, dan itu mustahil. Muatan listrik persis begitu. Di rangkaian seri cuma ada **satu jalur**, jadi muatan yang lewat resistor pertama harus lewat resistor kedua juga. Nggak ada tempat kabur. Makanya:

> I sama di seluruh komponen seri.

Lalu kenapa **hambatannya dijumlah**? Pikirkan begini: arus I yang sama mengalir melewati R₁ lalu R₂. Tiap resistor "memakan" sebagian tegangan sesuai hukum Ohm: V₁ = I·R₁ dan V₂ = I·R₂. Sumber harus menyediakan total tegangan untuk keduanya:

V_total = V₁ + V₂ = I·R₁ + I·R₂ = I·(R₁ + R₂)

Bandingkan dengan V_total = I·R_seri. Cocokkan keduanya, dan I-nya coret:

> **R_seri = R₁ + R₂ + R₃ + ...**

Masuk akal kan? Nambah resistor seri itu kayak nambah panjang jalur sempit — makin susah arus lewat, jadi hambatan total naik.

**Paralel — kenapa tegangan sama?** Sekarang cabang. Tiap ujung cabang menempel ke titik yang sama: ujung kiri semua nyambung ke kutub plus, ujung kanan semua nyambung ke kutub minus. Beda potensial antara dua titik itu cuma **satu nilai** — nggak peduli lewat cabang mana. Ibarat dua tangga berbeda yang menghubungkan lantai 1 dan lantai 3: beda ketinggiannya pasti sama, walau jumlah anak tangganya beda.

> V sama di semua cabang paralel.

Kenapa **kebalikan hambatannya dijumlah**? Tiap cabang membawa arusnya sendiri: I₁ = V/R₁, I₂ = V/R₂. Karena muatan nggak hilang, arus total yang masuk simpang = jumlah arus tiap cabang (ini Hukum I Kirchhoff):

I_total = I₁ + I₂ = V/R₁ + V/R₂ = V·(1/R₁ + 1/R₂)

Bandingkan dengan I_total = V/R_paralel:

> **1/R_paralel = 1/R₁ + 1/R₂ + 1/R₃ + ...**

Nah, dari sini lahir tips penting itu: tiap kamu **nambah cabang paralel**, kamu kasih arus jalan baru, jadi arus total naik dan hambatan total malah **turun**. Makanya R_paralel selalu lebih kecil dari resistor terkecil di cabang. Kalau punya dua resistor, ada jalan pintas: R_p = (R₁·R₂)/(R₁+R₂) — "hasil kali dibagi jumlah". Untuk n resistor **sama besar** R, lebih cepat lagi: R_p = R/n.

## Contoh Bertingkat

**Contoh 1 — Santai.** Tiga resistor 2 Ω, 3 Ω, dan 5 Ω disusun seri ke baterai 20 V. Cari hambatan total dan arus rangkaian.

*Pembahasan:*
Seri tinggal dijumlah: R_seri = 2 + 3 + 5 = **10 Ω**.
Arus: I = V/R = 20/10 = **2 A**.
Karena seri, arus 2 A ini sama di ketiga resistor. Mau iseng cek? Tegangan tiap resistor: 2·2 = 4 V, 2·3 = 6 V, 2·5 = 10 V. Dijumlah 4+6+10 = 20 V — pas sama sumber. Selesai.

**Contoh 2 — Mulai mikir.** Resistor 6 Ω dan 3 Ω dirangkai **paralel**, lalu kombinasi itu diseri dengan 4 Ω. Sumber 12 V. Cari hambatan total dan arus total.

*Pembahasan:*
Selalu kerjakan bagian paralel **dulu**, baru gabung seri.
Paralel: 1/R_p = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → R_p = **2 Ω**. (Lihat? 2 Ω lebih kecil dari 3 Ω, si cabang terkecil — sesuai aturan.)
Sekarang R_p seri sama 4 Ω: R_total = 2 + 4 = **6 Ω**.
Arus total: I = 12/6 = **2 A**.

**Contoh 3 — Menantang (HOTS).** Lanjutan Contoh 2. Arus total 2 A tadi mengalir lewat resistor 4 Ω lalu masuk simpang paralel. Berapa arus yang lewat resistor 6 Ω dan yang lewat 3 Ω?

*Pembahasan:*
Pertama cari tegangan di blok paralel. Arus total 2 A lewat R_p = 2 Ω, jadi tegangan paralelnya V_p = I·R_p = 2·2 = 4 V. (Sisanya, 2·4 = 8 V, jatuh di resistor 4 Ω — total 4+8 = 12 V, cocok.)
Karena paralel, **kedua** cabang sama-sama dapat 4 V:
I₆ = V_p/6 = 4/6 ≈ **0,67 A**
I₃ = V_p/3 = 4/3 ≈ **1,33 A**
Cek: 0,67 + 1,33 = 2 A — pas sama arus total. Perhatikan polanya: resistor **lebih kecil** (3 Ω) malah dapat arus **lebih besar**. Arus suka jalan yang gampang, persis air milih saluran yang lebih lebar.

## Miskonsepsi Umum

- ❌ "Di paralel, cabang dengan hambatan lebih besar dapat arus lebih besar." → ✅ Justru kebalikannya. Tegangan tiap cabang sama, jadi I = V/R: makin **besar** R, makin **kecil** arusnya. Arus memilih jalur termudah.
- ❌ "Arus berkurang setelah melewati sebuah resistor, jadi resistor pertama dapat arus lebih banyak." → ✅ Resistor **tidak memakan arus** — arus yang masuk sama dengan yang keluar. Yang "dipakai" resistor adalah **tegangan** (energi per muatan), bukan jumlah muatannya. Di seri, arusnya identik dari ujung ke ujung.
- ❌ "R_paralel = R₁ + R₂ dibagi sesuatu, pokoknya angkanya besar." → ✅ R_paralel selalu **lebih kecil** dari resistor terkecil. Kalau hasil hitunganmu lebih besar dari cabang terkecil, pasti ada salah — kemungkinan kamu lupa membalik 1/R_p di langkah terakhir.
- ❌ "Lupa membalik: 1/R_p = 3/6, jadi R_p = 3/6 = 0,5 Ω." → ✅ 3/6 itu nilai **1/R_p**, bukan R_p. Baliknya: R_p = 6/3 = 2 Ω. Jebakan paling sering — selalu balik di akhir.

## Koneksi & Aplikasi

- **Nyambung ke Hukum Kirchhoff (bagian berikutnya):** aturan "arus sama di seri" dan "tegangan sama di paralel" sebenarnya kasus khusus dari Hukum Kirchhoff arus & tegangan. Kuasai intuisi di sini, dan rangkaian rumit nanti jadi tinggal terapkan dua hukum itu.
- **Di rumahmu:** instalasi listrik selalu **paralel** — biar tiap alat dapat 220 V penuh dan bisa mati-hidup sendiri tanpa mengganggu yang lain. Coba pikir kalau seri: matiin TV, eh kulkas ikut mati. Repot.
- **Lampu hias pohon natal model lama** dirangkai seri — makanya satu bohlam putus, semua padam, dan kamu harus cek satu-satu. Model baru pakai trik paralel/bypass biar yang lain tetap nyala.
- **Colokan paralel = hati-hati:** tiap alat tambahan yang kamu colok itu cabang paralel baru → hambatan total turun → arus total naik. Kebanyakan alat di satu stopkontak bisa bikin arus melonjak dan sekring putus. Sekarang kamu paham fisikanya, bukan cuma "jangan numpuk colokan".

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Dua resistor 4 Ω dan 12 Ω dirangkai paralel. Berapa hambatan penggantinya? (pakai jalan pintas hasil-kali-per-jumlah)
2. Resistor 10 Ω, 10 Ω, dan 10 Ω dipasang paralel ke sumber 5 V. Berapa R_total dan arus total?
3. Resistor 2 Ω diseri dengan kombinasi paralel 4 Ω dan 4 Ω, sumber 6 V. Cari hambatan total dan arus dari sumber.
4. (HOTS) Pada soal nomor 3, berapa tegangan yang jatuh di resistor 2 Ω, dan berapa arus di tiap resistor 4 Ω?

### Kunci Jawaban

1. R_p = (4·12)/(4+12) = 48/16 = **3 Ω**. (Lebih kecil dari 4 Ω — sesuai aturan.)
2. Tiga resistor sama besar paralel → R_p = R/n = 10/3 ≈ **3,33 Ω**. I = V/R = 5/3,33 = **1,5 A**.
3. Paralel dulu: 4 Ω // 4 Ω = 4/2 = 2 Ω. R_total = 2 + 2 = **4 Ω**. I = 6/4 = **1,5 A**.
4. Arus total 1,5 A lewat resistor 2 Ω → V = 1,5·2 = **3 V**. Tegangan di blok paralel = 6 − 3 = 3 V; tiap cabang 4 Ω dapat 3 V → I = 3/4 = **0,75 A** (dan 0,75 + 0,75 = 1,5 A, cocok).

## Rangkuman

- **Seri** = satu jalur, jadi **arus sama** di semua komponen dan tegangan terbagi; hambatan dijumlah: R_seri = R₁ + R₂ + ...
- **Paralel** = cabang-cabang, jadi **tegangan sama** di tiap cabang dan arus terbagi; kebalikannya dijumlah: 1/R_p = 1/R₁ + 1/R₂ + ...
- R_paralel selalu **lebih kecil** dari cabang terkecil; jalan pintas dua resistor: (R₁·R₂)/(R₁+R₂), dan n resistor sama besar: R/n.
- Rangkaian campuran: **selesaikan blok paralel dulu**, baru gabung seri; jangan lupa **balik** 1/R_p di akhir.
- Arus memilih jalur termudah: cabang berhambatan kecil membawa arus lebih besar — bukan sebaliknya.
