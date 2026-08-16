---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 4
part_title: Susunan Pegas
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 4: Susunan Pegas"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Susunan Pegas

## Tujuan Bagian

Di bagian ini kita bedah kenapa beberapa pegas yang digabung bisa terasa lebih kaku atau malah lebih lentur. Setelah selesai, kamu bakal bisa:
- Menurunkan sendiri rumus seri (1/k = Σ 1/kᵢ) dan paralel (k = Σ kᵢ) — bukan cuma hafal mana yang dibalik.
- Menentukan dengan cepat susunan mana yang lebih kaku, tanpa hitung dulu.
- Mengerjakan soal campuran (seri + paralel sekaligus) sampai level HOTS.
- Lolos dari jebakan klasik: ketuker rumus, dan salah duga "lebih banyak pegas = lebih kuat".

## Konsep Mendalam: Kenapa Rumusnya Bisa Kebalik?

Di ringkasan kamu sudah dengar: seri itu kebalikan dijumlah, paralel itu langsung dijumlah. Tapi kenapa sih bisa beda begitu? Daripada hafal mati, yuk turunkan dari satu prinsip saja: **hukum Hooke**, F = k·Δx. Ingat, semua pegas di sini patuh ke aturan yang sama — gaya sebanding dengan pertambahan panjang.

**Susunan seri — yang dijaga konstan: GAYA.**

Bayangkan dua pegas disambung ujung ke ujung kayak gerbong kereta, lalu ujung bawah kamu gantungi beban. Coba pikirkan: gaya tarik beban itu "mengalir" lewat pegas bawah, terus diteruskan utuh ke pegas atas. Nggak ada gaya yang hilang di tengah. Jadi **tiap pegas merasakan gaya F yang sama persis**.

Tapi tiap pegas meregang sendiri-sendiri. Total molornya = jumlah molor masing-masing:
Δx_total = Δx₁ + Δx₂

Sekarang ganti tiap Δx pakai Hooke (Δx = F/k):
F/k_seri = F/k₁ + F/k₂

F-nya sama di semua suku, jadi bisa dicoret:
**1/k_seri = 1/k₁ + 1/k₂ + ...**

Nah ketahuan dari mana "kebalikannya" datang: karena yang dijumlah itu **pertambahan panjang**, dan Δx itu sebanding dengan 1/k. Untuk dua pegas, ini sama saja dengan k_seri = (k₁·k₂)/(k₁ + k₂).

**Susunan paralel — yang dijaga konstan: PERTAMBAHAN PANJANG.**

Sekarang dua pegas dipasang berdampingan, dua-duanya gantung beban yang sama dari atas. Karena ujung atas dan ujung bawah dijepit pelat yang sama, kalau pelat bawah turun 2 cm, **semua pegas molor 2 cm yang sama**. Jadi Δx-nya seragam.

Beban total dibagi: gaya beban W ditahan rame-rame.
F_total = F₁ + F₂

Ganti tiap F pakai Hooke (F = k·Δx):
k_paralel·Δx = k₁·Δx + k₂·Δx

Δx-nya sama di semua suku, coret:
**k_paralel = k₁ + k₂ + ...**

Makna fisisnya gampang dicerna: **seri itu antri** (gaya lewat satu per satu, molor menumpuk → makin lentur), **paralel itu gotong royong** (beban dibagi, masing-masing ringan → makin kaku). Dari sini muncul dua rambu cepat yang wajib kamu hafal:
- k_seri **selalu lebih kecil** dari pegas terkecil. (Antri bikin makin loyo.)
- k_paralel **selalu lebih besar** dari pegas terbesar. (Gotong royong bikin makin perkasa.)

> **Kasus n pegas identik (tiap-tiap k):** paralel jadi k_p = **n·k**, seri jadi k_s = **k/n**. Perhatikan: rasionya k_p / k_s = n². Tiga pegas identik? Paralel 9× lebih kaku dari seri. Ini sering jadi kunci soal cepat.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Tiga pegas identik k = 300 N/m. Tentukan k pengganti kalau disusun (a) paralel, (b) seri.

*Pembahasan:*
(a) Paralel tinggal dijumlah: k_p = 300 + 300 + 300 = **900 N/m**. Cek rambu: 900 > 300 ✓ (lebih kaku).
(b) Seri pakai n pegas identik → k_s = k/n = 300/3 = **100 N/m**. Atau panjang: 1/k_s = 3/300 = 1/100. Cek rambu: 100 < 300 ✓ (lebih lentur).

**Contoh 2 — Menengah.** Dua pegas k₁ = 200 N/m dan k₂ = 600 N/m disusun seri, lalu digantungi beban 30 N. Berapa k pengganti dan berapa total pertambahan panjangnya?

*Pembahasan:*
Karena cuma dua pegas, pakai jalan pintas:
k_seri = (k₁·k₂)/(k₁ + k₂) = (200·600)/(200 + 600) = 120000/800 = **150 N/m**.
Cek rambu: 150 < 200 (pegas terkecil) ✓.
Total molor: Δx = F/k_seri = 30/150 = **0,2 m = 20 cm**.
Iseng cek per pegas: pegas 200 molor 30/200 = 0,15 m, pegas 600 molor 30/600 = 0,05 m. Dijumlah 0,20 m ✓ — pas, karena gayanya memang sama (30 N) di kedua pegas.

**Contoh 3 — Menantang (HOTS).** Empat pegas identik k = 400 N/m. Dua di antaranya dipasang paralel, lalu hasilnya **diserikan** dengan dua pegas lain yang juga dipasang paralel. Berapa k total sistem? Lebih kaku atau lebih lentur dari satu pegas tunggal?

*Pembahasan:*
Kerjakan dari dalam ke luar — selesaikan tiap kelompok dulu, baru gabung.
- Kelompok kiri (2 paralel): k_A = 400 + 400 = 800 N/m.
- Kelompok kanan (2 paralel): k_B = 400 + 400 = 800 N/m.
- Lalu A diseri dengan B: 1/k_total = 1/800 + 1/800 = 2/800 = 1/400 → k_total = **400 N/m**.
Menarik kan? Hasilnya **persis sama** dengan satu pegas tunggal 400 N/m. Masuk akal: kita gandakan kekakuan lewat paralel (×2), lalu balikin lewat seri (÷2). Untuk grid simetris m×m pegas identik, k total = k pegas tunggal — efek paralel dan seri saling menghapus.

## Miskonsepsi Umum

- ❌ "Pasang pegas seri bikin sistem lebih kuat karena pegasnya lebih banyak." → ✅ Justru kebalikannya. Seri = antri, tiap pegas nambah molor → sistem makin **lentur** (k mengecil). Banyak ≠ kaku; yang nentukan itu **caranya** disusun.
- ❌ "Tinggal jumlahkan saja semua k, lalu kalau seri hasilnya dibalik di akhir." → ✅ Yang dibalik itu **tiap suku**, bukan hasil akhir. Seri: 1/k = 1/k₁ + 1/k₂, jadi k₁=k₂=300 memberi 1/k=2/300 → k=150, **bukan** 1/(300+300)=1/600. Hati-hati di langkah ini.
- ❌ "Di susunan paralel tiap pegas menanggung gaya yang sama besar." → ✅ Yang sama di paralel itu **pertambahan panjangnya** (Δx), bukan gayanya. Gaya malah dibagi: pegas yang lebih kaku menanggung porsi lebih besar (F = k·Δx, Δx sama → F ikut k). Yang gayanya sama justru susunan **seri**.
- ❌ "k_seri dua pegas = (k₁+k₂)/(k₁·k₂)." → ✅ Kebalik. Yang benar k_seri = (k₁·k₂)/(k₁+k₂) — perkalian di atas, jumlah di bawah ("product over sum"). Cek cepat: hasilnya harus lebih kecil dari pegas terkecil.

## Koneksi & Aplikasi

- **Nyambung ke energi potensial pegas (Bag. sebelumnya):** sistem susunan pegas tetap menyimpan Ep = ½·k_total·Δx². Begitu kamu tahu k pengganti, semua rumus pegas tunggal langsung berlaku — termasuk nanti di gerak harmonik.
- **Bocoran ke Gerak Harmonik Sederhana:** periode getaran T = 2π·√(m/k). Karena T bergantung pada k, susunan pegas **mengubah periode** ayunan. Beban yang sama digantung paralel (k besar) bergetar lebih cepat (T kecil) daripada digantung seri. Konsep di sini langsung kepakai di bagian GHS.
- **Suspensi kendaraan & kasur:** banyak per dipasang **paralel** supaya kaku dan kuat menahan beban berat tanpa ambles. Sebaliknya, kalau insinyur butuh suspensi yang empuk menyerap guncangan, mereka mainkan susunan supaya k efektifnya kecil.
- **Mikro/nano:** sensor MEMS di HP-mu (accelerometer) memodelkan struktur lentur sebagai jaringan "pegas" seri-paralel untuk mengatur sensitivitasnya.
- **Suspensi mobil dan sepeda motor:** di dunia nyata, sistem suspensi hampir selalu merupakan kombinasi seri-paralel. Pegas utama (koil besar) dipasang paralel dengan peredam kejut (shockbreaker) — bukan seri. Mengapa paralel? Karena peredam tidak dimaksudkan untuk menopang beban statis (ia tidak punya k), melainkan untuk "mengerem" gerakan osilasi. Pegas dan peredam berbagi perpindahan yang sama (Δx sama), jadi mereka paralel. Konsep ini penting ketika nanti kamu belajar getaran teredam — pegas memberikan gaya pemulih −k·x, peredam memberikan gaya redaman −b·v yang sebanding kecepatan.
- **Analogi susunan pegas dengan osilasi molekul:** dalam kristal padat, atom-atom terikat satu sama lain oleh ikatan kimia yang bisa dimodelkan sebagai pegas-pegas mikroskopis (kakuatan ikatan antar atom). Susunan ini mirip jaringan pegas seri-paralel tiga dimensi. Modulus Young E suatu bahan sebenarnya adalah "k total" dari jaringan pegas atomik ini per satuan luas dan panjang. Semakin kaku ikatan atom (k besar), semakin besar E bahan tersebut — inilah jembatan antara fisika pegas skala makro yang kamu pelajari dengan fisika material di tingkat atom.
- **Pegas dalam desain produk — kasur dan kursi:** kasur spring bed menggunakan puluhan hingga ratusan pegas koil yang disusun dalam matriks. Masing-masing pegas bekerja secara independen (paralel dalam arti terpisah) sehingga beban di satu titik tidak memengaruhi titik lain — inilah yang membuat kasur mahal terasa nyaman karena mengikuti kontur tubuh. Sebaliknya, kursi kantor murah menggunakan satu pegas besar dengan bantalan busa — pegas tunggal ini memberikan respons yang seragam di seluruh permukaan. Desainer produk harus memahami perbedaan ini untuk menciptakan kenyamanan yang optimal.
- **Aplikasi dalam olahraga:** tolak peluru dan lompat galah menggunakan prinsip susunan pegas. Galah fiberglass yang digunakan atlet lompat galah bertindak seperti pegas yang melengkung saat atlet menusukkannya ke tanah — energi kinetik atlet disimpan sebagai energi potensial elastis (½·k·x²) di galah yang melengkung, lalu dilepaskan untuk mendorong atlet melambung tinggi. Semakin kaku galah (k besar) untuk atlet yang lebih berat, semakin efisien transfer energinya.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Dua pegas k₁ = 400 N/m dan k₂ = 100 N/m disusun seri. Berapa k pengganti?
2. Lima pegas identik k = 250 N/m disusun paralel. Berapa k pengganti?
3. Pegas A (300 N/m) diparalel dengan pegas B (600 N/m), lalu hasilnya digantungi beban 90 N. Berapa pertambahan panjang sistem?
4. Dua pegas identik k. Susunan paralelnya ternyata 4× lebih kaku dari susunan serinya. Apakah ini mungkin? Buktikan dengan rumus.
5. (HOTS) Kamu punya tiga pegas: 100, 200, dan 200 N/m. Susun ketiganya supaya k total **sekecil mungkin** lalu **sebesar mungkin**. Sebutkan susunannya dan nilainya.

### Kunci Jawaban

1. k = (400·100)/(400+100) = 40000/500 = **80 N/m** (lebih kecil dari 100 ✓).
2. k = 5·250 = **1250 N/m**.
3. k_paralel = 300 + 600 = 900 N/m; Δx = F/k = 90/900 = **0,1 m = 10 cm**.
4. Untuk dua pegas identik: paralel = 2k, seri = k/2. Rasio = 2k ÷ (k/2) = **4**. Jadi ya, selalu tepat 4× — nggak peduli nilai k.
5. Sekecil mungkin → **semua seri**: 1/k = 1/100 + 1/200 + 1/200 = 2/200 + 1/200 + 1/200 = 4/200 = 1/50 → **k = 50 N/m**. Sebesar mungkin → **semua paralel**: k = 100 + 200 + 200 = **500 N/m**.

## Rangkuman

- Semua rumus susunan lahir dari satu aturan: Hooke F = k·Δx. Tinggal tanya: apa yang sama di semua pegas?
- **Seri** (gaya sama, molor menumpuk): 1/k_seri = 1/k₁ + 1/k₂ + ... → makin **lentur**, k lebih kecil dari pegas terkecil. Dua pegas: k = (k₁·k₂)/(k₁+k₂).
- **Paralel** (Δx sama, gaya dibagi): k_paralel = k₁ + k₂ + ... → makin **kaku**, k lebih besar dari pegas terbesar.
- n pegas identik: paralel = n·k, seri = k/n. Sistem campuran dikerjakan dari dalam ke luar.
- Susunan pegas mengubah k efektif → langsung memengaruhi energi tersimpan dan periode getaran (T = 2π√(m/k)) di bab GHS.
