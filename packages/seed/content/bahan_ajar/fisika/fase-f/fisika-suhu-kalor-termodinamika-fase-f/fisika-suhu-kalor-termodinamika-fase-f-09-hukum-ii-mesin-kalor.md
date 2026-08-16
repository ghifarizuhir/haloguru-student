---
source_slug: fisika-suhu-kalor-termodinamika-fase-f
part: 9
part_title: Hukum II Termodinamika dan Mesin Kalor
label: "Fisika - Suhu, Kalor & Termodinamika (Fase F) — Bahan Ajar · Bag. 9: Hukum II Termodinamika dan Mesin Kalor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Suhu, Kalor, dan Termodinamika
difficulty: Menantang (HOTS)
---
# Hukum II Termodinamika dan Mesin Kalor

## Tujuan Bagian

Di bagian ini kita kupas tuntas kenapa alam "pelit" — kenapa nggak ada mesin yang sempurna. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** Hukum I saja nggak cukup, dan apa yang ditambahkan Hukum II soal *arah* proses.
- Menurunkan sendiri rumus efisiensi η = 1 − Q₂/Q₁ dan paham kenapa angkanya nggak pernah 100%.
- Mengerti dari mana batas Carnot η = 1 − T₂/T₁ datang, dan kenapa itu pakai Kelvin, bukan Celsius.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan klasik yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Energi Kekal Saja Tidak Cukup?

Coba pikirkan satu hal yang kelihatannya sepele: kamu taruh kopi panas di meja, lama-lama dingin. Energinya nggak hilang — panasnya cuma pindah ke udara sekitar, persis kata Hukum I. Tapi pernahkah kamu lihat kebalikannya? Kopi yang sudah dingin tiba-tiba **memanas sendiri** dengan menyerap panas dari ruangan yang lebih dingin? Nggak pernah. Padahal kalau itu terjadi, Hukum I (energi kekal) sama sekali **nggak dilanggar**.

Nah, di sinilah letak masalahnya. Hukum I cuma bilang "energi total tetap" — dia nggak peduli ke arah mana proses berjalan. Yang menentukan **arah** itu Hukum II. Inilah hukum yang menjelaskan kenapa waktu seolah punya satu arah: kopi dingin, telur pecah, asap menyebar — selalu ke satu sisi saja.

Ada dua cara klasik menyatakan Hukum II, dan keduanya sebenarnya satu ide yang sama dilihat dari sudut beda:

- **Versi Clausius (arah kalor):** kalor mengalir spontan cuma dari **panas ke dingin**, nggak pernah sebaliknya tanpa "didorong" usaha dari luar. Kulkasmu memindahkan panas dari dalam (dingin) ke ruangan (panas) — tapi dia *bayar* pakai listrik. Nggak gratis.
- **Versi Kelvin-Planck (mesin kalor):** nggak ada mesin yang bisa mengubah **seluruh** kalor yang diserap menjadi usaha. Selalu ada sisa yang dibuang. Artinya: efisiensi nggak akan pernah 100%.

**Yuk lihat kenapa mesin harus "buang" panas.** Mesin kalor itu alat yang nyemil panas dan ngeluarin kerja — mesin mobil, turbin uap, PLTU. Skemanya begini: dia serap kalor Q₁ dari sumber panas (suhu T₁), ubah sebagian jadi usaha W, lalu buang sisanya Q₂ ke tempat dingin (suhu T₂). Karena energi kekal:

**Q₁ = W + Q₂**  →  **W = Q₁ − Q₂**

Kenapa Q₂ nggak boleh nol? Bayangkan mesin sebagai siklus: gas dipanaskan, mengembang dorong piston, lalu **harus balik** ke keadaan awal supaya bisa mengulang. Untuk balik (memampatkan gas), kamu mesti turunkan tekanannya dulu — dan caranya dengan mendinginkannya, yaitu membuang panas Q₂. Kalau nggak dibuang, gas nggak bisa "di-reset", siklus mati. Jadi pembuangan Q₂ itu **bukan kebocoran**, tapi syarat supaya mesin bisa berputar terus.

**Sekarang turunkan efisiensinya.** Efisiensi η = seberapa pinter mesin mengubah panas jadi kerja:

**η = W / Q₁ = (Q₁ − Q₂) / Q₁ = 1 − Q₂/Q₁**

Karena Q₂ selalu lebih dari nol, η selalu **kurang dari 1** (kurang dari 100%). Mau η = 100%? Berarti Q₂ = 0 — dan itu dilarang Kelvin-Planck.

**Lalu, paling bagus bisa berapa?** Di sinilah **Sadi Carnot** (insinyur Perancis, 1824) masuk. Dia membuktikan: efisiensi maksimum mesin apa pun cuma bergantung pada **suhu** kedua reservoir, bukan jenis gas atau desain mesinnya:

**η_Carnot = 1 − T₂/T₁**   (T dalam **Kelvin**)

Kenapa harus Kelvin? Karena rumus ini lahir dari perbandingan kalor reservoir yang sebanding dengan suhu mutlak (Q ∝ T). Pakai Celsius bakal kacau — bayangkan T₂ = 0°C, rumus jadi 1 − 0/T₁ = 100%, padahal jelas salah. Nol mutlak yang benar adalah −273°C = 0 K. Jadi **selalu ubah ke Kelvin dulu**: K = °C + 273.

Makna fisisnya: makin **lebar jarak** antara T₁ dan T₂, makin tinggi efisiensi. Itu sebabnya PLTU bikin uapnya sepanas mungkin (naikkan T₁) dan kondensornya sedingin mungkin (turunkan T₂). Carnot itu mesin **ideal** — tanpa gesekan, semua proses reversibel. Mesin nyata selalu di bawahnya.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah mesin menyerap Q₁ = 800 J tiap siklus dan membuang Q₂ = 600 J. Berapa usaha tiap siklus dan efisiensinya?

*Pembahasan:*
W = Q₁ − Q₂ = 800 − 600 = **200 J**.
η = 1 − Q₂/Q₁ = 1 − 600/800 = 1 − 0,75 = 0,25 = **25%**.
Jadi cuma seperempat panas yang jadi kerja berguna; sisanya kabur jadi Q₂. Selesai — tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Mesin Carnot bekerja antara reservoir panas 500 K dan dingin 300 K, menyerap 1.000 J tiap siklus. Cari efisiensi, usaha, dan kalor terbuang.

*Pembahasan:*
Suhu sudah Kelvin, aman.
η = 1 − T₂/T₁ = 1 − 300/500 = 1 − 0,6 = 0,4 = **40%**.
W = η · Q₁ = 0,4 × 1.000 = **400 J**.
Q₂ = Q₁ − W = 1.000 − 400 = **600 J**.
Perhatikan: yang 60% terbuang itu **bukan** desain jelek — itu batas alam dari Hukum II. Bahkan mesin sempurna pun nggak bisa lebih dari 40% di suhu segini.

**Contoh 3 — Menantang (HOTS).** Seorang insinyur mengklaim mesinnya bekerja antara 600 K dan 300 K, menyerap 1.200 J, dan menghasilkan usaha 700 J tiap siklus. Mungkinkah klaim ini, atau dia menipu?

*Pembahasan:*
Hitung dulu efisiensi nyata yang diklaim:
η_klaim = W/Q₁ = 700/1.200 ≈ 0,583 = **58,3%**.
Sekarang cek batas Carnot di suhu itu — efisiensi tertinggi yang **mungkin secara fisika**:
η_Carnot = 1 − 300/600 = 1 − 0,5 = 0,5 = **50%**.
Klaimnya 58,3% > batas 50%. **Mustahil!** Nggak ada mesin yang boleh melampaui Carnot — itu melanggar Hukum II. Si insinyur entah salah hitung atau menipu. Kalau dia bilang usahanya 600 J (η = 50%), itu pun cuma mungkin secara ideal tanpa gesekan; mesin nyata pasti di bawahnya.

## Miskonsepsi Umum

- ❌ "Mesin membuang Q₂ karena desainnya belum sempurna; suatu saat bisa nol." → ✅ Pembuangan Q₂ itu **syarat** supaya siklus bisa mengulang (gas harus di-reset ke keadaan awal). Bukan cacat — Hukum II melarang Q₂ = 0 untuk mesin siklik mana pun.
- ❌ "Pakai Celsius atau Kelvin sama saja, kan cuma geser 273." → ✅ Untuk **rumus Carnot salah besar** kalau pakai Celsius, karena efisiensi pakai *rasio* T₂/T₁, bukan selisih. 300/500 ≠ 27/227. Wajib Kelvin.
- ❌ "Efisiensi Carnot itu efisiensi mesin mobil sungguhan." → ✅ Carnot adalah **batas atas ideal** (tanpa gesekan, reversibel). Mesin nyata selalu **di bawah** Carnot karena ada gesekan dan proses tak-reversibel.
- ❌ "Kalau aku bikin T₂ = 0 K, efisiensinya jadi 100%." → ✅ Secara rumus iya, tapi nol mutlak (0 K) **mustahil dicapai** (itu Hukum III). Jadi 100% tetap nggak terjangkau — konsisten dengan Kelvin-Planck.

## Koneksi & Aplikasi

- **Nyambung ke Hukum I (Bag. sebelumnya):** Hukum I ngasih neraca energi Q₁ = W + Q₂, tapi nggak bisa kasih tahu *arah*. Hukum II yang melengkapi: nyatakan mana yang spontan dan berapa batas usahanya. Dua-duanya wajib dipakai bareng.
- **Menuju entropi (kuliah nanti):** ide "energi menyebar dan jadi makin nggak berguna" punya nama formal: **entropi** selalu naik untuk proses spontan. Kopi yang mendingin = entropi alam semesta naik.
- **Kulkas & AC = mesin kalor terbalik:** mereka memompa kalor dari **dingin ke panas**, melawan arah spontan, dengan bayar usaha listrik W. Ukuran "kepintarannya" bukan η tapi **COP** (coefficient of performance). Klausius bilang: pemindahan ini mustahil tanpa W.
- **PLTU sehari-hari:** alasan menara pendingin raksasa di pembangkit itu ada — mereka *sengaja* membuang Q₂ ke lingkungan supaya siklus uap bisa berputar terus. Panas terbuang itu konsekuensi Hukum II, bukan pemborosan yang bisa dihapus.
- **Mengapa efisiensi PLTU rata-rata hanya ~35%:** pembangkit listrik tenaga uap (PLTU) membakar batu bara untuk memanaskan air hingga menjadi uap super panas (T₁ ≈ 800 K), lalu uap memutar turbin. Uap yang keluar dari turbin didinginkan di kondensor (T₂ ≈ 300 K). Efisiensi Carnot maksimum: η = 1 − 300/800 = 62,5%. Namun karena gesekan, kebocoran panas, dan irreversibilitas, efisiensi nyata hanya sekitar 35–40%. Artinya dari setiap 100 joule energi batu bara, hanya 35 joule yang menjadi listrik — sisanya 65 joule terbuang sebagai panas ke lingkungan lewat menara pendingin. Inilah harga yang harus dibayar untuk listrik menurut Hukum II, dan mengapa efisiensi energi menjadi tantangan besar dalam rekayasa.
- **Siklus Otto dan efisiensi mesin bensin:** mesin bensin bekerja berdasarkan siklus Otto (4 langkah): isap, kompresi, usaha, buang. Pada langkah kompresi, campuran udara-bensin dimampatkan secara adiabatik (suhu naik). Busi menyulut, terjadi pembakaran cepat yang menaikkan tekanan secara isokhorik (volume tetap). Langkah usaha adalah pemuaian adiabatik yang mendorong piston. Langkah buang membuang gas panas ke lingkungan (Q₂). Rasio kompresi (V₁/V₂) menentukan efisiensi termal siklus Otto: η = 1 − 1/(r^(γ−1)), dengan γ = 7/5 untuk udara. Makin tinggi rasio kompresi (bensin oktan tinggi), makin efisien mesin. Namun rasio kompresi dibatasi oleh sifat knocking (ledakan sendiri) bahan bakar.
- **Kulkas dan AC — melawan arah alami kalor:** lemari es dan AC adalah mesin kalor yang berjalan terbalik (reversed heat engine). Mereka menggunakan usaha (listrik) untuk memindahkan kalor dari tempat dingin ke tempat panas — melawan arah aliran alami yang dinyatakan Hukum II. COP (Coefficient of Performance) AC = Q₂/W (kalor yang dipindahkan dari ruangan dingin per usaha listrik). COP yang baik adalah 3–5, artinya setiap 1 joule listrik bisa memindahkan 3–5 joule kalor. Hukum II membatasi COP maksimum: COP_max = T₂/(T₁ − T₂). Jika T₂ = 290 K (ruangan) dan T₁ = 310 K (luar), COP_max = 290/20 = 14,5. AC nyata jauh di bawah ini karena kerugian di kompresor dan sirkuit refrigerasi.
- **Entropi — ukuran "ketidakteraturan":** Hukum II secara formal dinyatakan dalam konsep **entropi** (S): dalam proses spontan, entropi total alam semesta selalu naik. Entropi bisa dibayangkan sebagai ukuran "kekacauan" atau "banyaknya cara partikel bisa tersusun". Kopi panas yang mendingin di ruangan: entropi kopi turun (partikel lebih teratur pada suhu rendah), tapi entropi udara naik lebih banyak (panas menyebar ke lebih banyak molekul udara). Total entropi naik, itulah sebabnya proses ini spontan. Sebaliknya, kopi dingin yang memanas sendiri akan menurunkan entropi total — dan itulah yang dilarang Hukum II. Semua proses di alam cenderung meningkatkan entropi total: es mencair, parfum menyebar di ruangan, bangunan runtuh — semuanya menuju ke keadaan yang lebih "acak".

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah mesin menyerap 2.000 J dan menghasilkan usaha 500 J tiap siklus. Berapa efisiensinya dan berapa kalor yang dibuang?
2. Mesin Carnot bekerja antara 127°C dan 27°C. Berapa efisiensi maksimumnya? (Awas — ubah ke Kelvin dulu!)
3. Sebuah mesin Carnot efisiensinya 60% dengan reservoir dingin bersuhu 300 K. Berapa suhu reservoir panasnya?
4. (HOTS) Sebuah pabrik punya mesin Carnot 40% efisien. Manajer ingin menaikkannya jadi 50%. Mana yang lebih efektif: menaikkan T₁ sebesar 100 K, atau menurunkan T₂ sebesar 100 K? Anggap mula-mula T₁ = 500 K, T₂ = 300 K. Hitung keduanya dan bandingkan.

## Kunci Jawaban

1. η = W/Q₁ = 500/2.000 = **25%**; Q₂ = Q₁ − W = 2.000 − 500 = **1.500 J**.
2. T₁ = 127 + 273 = 400 K; T₂ = 27 + 273 = 300 K. η = 1 − 300/400 = **25%**.
3. η = 1 − T₂/T₁ → 0,6 = 1 − 300/T₁ → 300/T₁ = 0,4 → T₁ = 300/0,4 = **750 K**.
4. Naikkan T₁: η = 1 − 300/600 = **50%** ✅ (pas target). Turunkan T₂: η = 1 − 200/500 = **60%** — bahkan lebih tinggi! Jadi **menurunkan T₂ lebih efektif** untuk kenaikan suhu yang sama, karena T₂ ada di pembilang rasio dan dampaknya lebih besar. (Tapi di dunia nyata, menurunkan T₂ di bawah suhu lingkungan justru butuh pendingin yang mahal — makanya pabrik lebih sering memilih menaikkan T₁.)

## Rangkuman

- **Hukum I** menjaga energi tetap; **Hukum II** menentukan **arah** proses — kalor spontan hanya panas → dingin, dan nggak ada mesin 100% efisien.
- Mesin kalor: **Q₁ = W + Q₂**, dengan **W = Q₁ − Q₂** dan **η = 1 − Q₂/Q₁**. Q₂ dibuang bukan karena cacat, tapi syarat siklus berulang.
- Batas tertinggi = **Carnot: η = 1 − T₂/T₁**, dengan T **dalam Kelvin** (rasio, jangan pakai Celsius).
- Makin lebar beda T₁ dan T₂, makin tinggi efisiensi. Mesin nyata selalu **di bawah** Carnot.
- Klaim efisiensi yang **melebihi Carnot = mustahil**; kulkas/AC adalah mesin kalor terbalik yang bayar pakai usaha listrik.
