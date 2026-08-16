---
source_slug: fisika-listrik-statis-fase-f
part: 3
part_title: Medan Listrik dan Garis Gaya
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar · Bag. 3: Medan Listrik dan Garis Gaya"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Medan Listrik dan Garis Gaya

## Tujuan Bagian

Di bagian ini kita kupas tuntas apa itu medan listrik dan kenapa konsepnya sepenting itu. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** muatan bisa terasa dari jarak jauh tanpa nempel — dan kenapa kita butuh ide "medan", bukan cukup gaya Coulomb.
- Membedakan dengan tegas mana **gaya (F)**, mana **medan (E)**, dan kenapa E nggak peduli ada-tidaknya muatan uji.
- Menjumlahkan medan dari beberapa muatan secara **vektor** — bukan asal ditambah angkanya.
- Membaca pola **garis gaya** untuk tahu arah dan kekuatan medan tanpa menghitung, plus lolos dari jebakan yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Harus Ada "Medan"?

Coba pikirkan satu hal yang aneh dari Hukum Coulomb. Dua muatan tarik-menarik **tanpa bersentuhan**, tanpa tali, tanpa kawat. Muatan A "tahu" dari mana bahwa di seberang sana ada muatan B? Kalau B tiba-tiba kamu geser, apakah A langsung merasakannya saat itu juga?

Nah, fisikawan nggak suka penjelasan "pokoknya saling tarik dari jauh" (namanya *action at a distance*, terasa seperti sihir). Maka mereka memecahnya jadi **dua tahap**:

1. Muatan sumber q mengubah ruang di sekelilingnya — menciptakan **medan listrik E** di setiap titik, ada-tidaknya muatan lain.
2. Muatan lain yang masuk ke ruang itu merasakan gaya **lokal**, dari medan yang ada **persis di posisinya**.

Jadi A nggak "melihat" B langsung. A cuma merasakan medan di tempatnya berdiri. Ruang di sekitar muatan **bukan ruang kosong** — dia sudah "berisi" pengaruh.

**Definisinya: medan = gaya per satuan muatan.** Kita taruh muatan uji positif kecil (sebut q₀) di satu titik, ukur gaya F yang dialaminya, lalu bagi:

E = F / q₀   (satuan N/C)

Kenapa **dibagi** q₀? Supaya hasilnya nggak tergantung seberapa besar muatan ujinya. Kalau q₀ kamu gandakan, gaya F-nya ikut menggandakan, tapi rasio F/q₀ **tetap**. Inilah kuncinya: E itu properti **ruang**, bukan properti muatan uji. Pakai q₀ kecil 1 C atau 0,001 C, E di titik itu sama saja.

**Yuk turunkan rumus medan muatan titik.** Ambil sumber q. Taruh muatan uji q₀ pada jarak r. Gaya Coulomb di antara mereka:

F = k · q · q₀ / r²

Sekarang bagi dengan q₀ sesuai definisi:

E = F / q₀ = k · q / r²

q₀-nya **lenyap** — persis seperti yang kita mau. Jadi:

**E = k · q / r²**

Perhatikan bedanya dengan Coulomb: rumus gaya butuh **dua** muatan, rumus medan cuma butuh **satu** (si sumber). Medan tetap melemah dengan kuadrat jarak — jaraknya digandakan, medannya tinggal seperempat.

**Arah E itu vektor, dan aturannya gampang diingat.** Bayangkan muatan uji **positif** kamu lepas di titik itu — ke mana dia terdorong, ke situ arah E:
- Dekat muatan **positif**: muatan uji ditolak → terdorong **menjauh** → E **memancar keluar**. Bayangkan matahari menyemprot sinar ke segala arah.
- Dekat muatan **negatif**: muatan uji ditarik → E **menuju masuk**. Seperti lubang yang menyedot.

**Kalau sumbernya lebih dari satu?** Hitung E dari tiap sumber sendiri-sendiri, lalu **jumlahkan sebagai vektor** (prinsip superposisi). Hati-hati: ini penjumlahan **panah**, bukan penjumlahan angka. Dua medan 3 N/C yang arahnya berlawanan menghasilkan 0, bukan 6.

**Garis gaya — cara melihat medan tanpa rumus.** Karena E punya arah di tiap titik, kita gambar "aliran"-nya pakai garis:
- Garis **keluar** dari muatan positif, **masuk** ke muatan negatif (ingat arah dorongan muatan uji positif tadi).
- Garis **tidak pernah berpotongan**. Kenapa? Kalau dua garis silang di satu titik, berarti di titik itu E punya **dua arah** sekaligus — mustahil, satu titik satu arah.
- Makin **rapat** garis → medan makin **kuat**; makin renggang → makin lemah.
- Garis singgung (tangen) di sebuah titik = arah vektor E di titik itu.

Kasus istimewa: di antara **dua keping sejajar** bermuatan berlawanan, garis-garisnya **lurus, sejajar, rapat merata**. Artinya kuat dan arah E **sama di semua titik** di antara keping — inilah **medan seragam**, yang nanti jadi jantung kapasitor keping sejajar (Bagian 6).

## Contoh Bertingkat

**Contoh 1 — Mudah.** Tentukan kuat medan listrik pada titik berjarak 20 cm dari muatan +8 μC, dan ke mana arahnya. (k = 9 × 10⁹ N·m²/C²)

*Pembahasan:*
Ubah satuan dulu: q = 8 × 10⁻⁶ C, r = 0,2 m.
E = k · q / r² = (9 × 10⁹ · 8 × 10⁻⁶) / (0,2)²
E = (72 × 10³) / 0,04 = **1,8 × 10⁶ N/C**.
Arah: muatannya **positif**, jadi E **menjauhi** muatan. Selesai — tinggal masukkan satu rumus.

**Contoh 2 — Menengah.** Dua muatan di garis lurus: q₁ = +4 μC di titik A dan q₂ = +9 μC di titik B, terpisah 50 cm. Di mana di antara keduanya kuat medannya **nol**? (k = 9 × 10⁹)

*Pembahasan:*
Di titik yang medannya nol, dua medan harus **sama besar dan berlawanan arah**. Karena kedua muatan positif, di antara mereka medan q₁ mengarah ke kanan dan medan q₂ ke kiri — bisa saling meniadakan. Misal titik itu berjarak x dari A, jadi (0,5 − x) dari B.
Syarat E₁ = E₂:
k·q₁/x² = k·q₂/(0,5 − x)²
k coret, masukkan angka:
4/x² = 9/(0,5 − x)²
Akar kedua ruas (ambil yang positif): 2/x = 3/(0,5 − x).
2(0,5 − x) = 3x → 1 − 2x = 3x → 1 = 5x → **x = 0,2 m** dari A.
Masuk akal: titik nol lebih **dekat ke muatan yang lebih kecil** (q₁), karena medan q₂ yang lebih besar perlu jarak ekstra untuk melemah sampai seimbang.

**Contoh 3 — Menantang (HOTS).** Dua muatan +Q dan −Q (sama besar, beda tanda) terpisah jarak 2a. Di titik **tepat di tengah** antara keduanya, ke mana arah medan total, dan berapa besarnya dinyatakan dalam k, Q, a?

*Pembahasan:*
Hati-hati — ini jebakan klasik. Banyak yang langsung bilang "nol" karena besar muatannya sama. Tapi ingat: tanda muatannya **beda**, jadi arah medannya **searah**, bukan berlawanan.
Di titik tengah, jarak ke masing-masing muatan = a.
- Medan dari +Q: memancar **menjauhi** +Q → mengarah ke sisi −Q.
- Medan dari −Q: **menuju** −Q → juga mengarah ke sisi −Q.
Keduanya **searah** (dari + ke −), jadi dijumlahkan, bukan dikurangi:
E_total = k·Q/a² + k·Q/a² = **2kQ/a²**, arahnya dari muatan positif menuju muatan negatif.
Pelajaran: yang menentukan saling kuat atau saling lemah bukan besar muatannya, tapi **arah** medannya. Selalu gambar panahnya dulu.

## Miskonsepsi Umum

- ❌ "Kalau nggak ada muatan uji di titik itu, berarti medannya nggak ada." → ✅ Medan E itu properti **ruang** yang diciptakan si sumber, ada atau tidak ada muatan uji. Muatan uji cuma alat untuk **mengukur** E, bukan penyebabnya. Cabut muatan ujinya, E di titik itu tetap sama.
- ❌ "Medan E tergantung besar muatan uji q₀ — q₀ besar, E besar." → ✅ E = F/q₀: kalau q₀ digandakan, F ikut menggandakan, rasionya **tetap**. E ditentukan oleh muatan **sumber** dan jarak, bukan oleh muatan uji.
- ❌ "Punya dua muatan, medannya tinggal dijumlah angkanya." → ✅ E itu **vektor**. Harus dijumlah dengan memperhatikan **arah**. Dua medan 5 N/C berlawanan arah hasilnya 0; kalau saling tegak lurus, pakai √(5² + 5²) ≈ 7,07 N/C — bukan 10.
- ❌ "Garis gaya boleh berpotongan kalau medannya kuat." → ✅ Garis gaya **tak pernah** berpotongan. Satu titik cuma boleh punya **satu** arah E; perpotongan berarti dua arah sekaligus — mustahil. Medan kuat ditunjukkan oleh garis yang **rapat**, bukan yang menyilang.

## Koneksi & Aplikasi

- **Nyambung ke Bagian 2 (Hukum Coulomb):** medan listrik sebenarnya cuma Coulomb yang "dibagi muatan uji". Begitu kamu paham E = F/q₀, kamu bisa loncat bolak-balik: tahu E, kalikan q untuk dapat gaya (F = qE); tahu F, bagi q untuk dapat E.
- **Nyambung ke Bagian 6 (Kapasitor):** medan seragam di antara keping sejajar adalah fondasi kapasitor. Semua hitungan menyimpan energi listrik berakar dari pola garis lurus-sejajar ini.
- **Di dunia nyata:** sangkar Faraday (mobil/pesawat aman dari petir) bekerja karena di **dalam** konduktor berongga medannya nol — muatan menata diri di permukaan luar. Printer laser dan mesin fotokopi pun "menembak" toner pakai medan listrik terarah.
- **Sehari-hari:** rambut berdiri saat memegang generator Van de Graaff itu garis-garis gaya yang nyata — tiap helai rambut menyejajarkan diri sepanjang arah E, saling menjauh karena bermuatan sama.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Hitung kuat medan listrik pada jarak 30 cm dari muatan −5 μC, dan tentukan arahnya. (k = 9 × 10⁹)
2. Sebuah elektron (q = 1,6 × 10⁻¹⁹ C) berada di titik dengan kuat medan 2 × 10⁴ N/C. Berapa besar gaya listrik pada elektron itu?
3. Dua muatan +6 μC dan +6 μC terpisah 40 cm. Di titik tengah di antara keduanya, berapa kuat medan totalnya? (Pikirkan arahnya dulu!)
4. (HOTS) Muatan +Q dan +4Q terpisah jarak d. Di sepanjang garis penghubungnya, di sisi mana titik bermedan nol berada — lebih dekat ke +Q atau ke +4Q? Jelaskan tanpa menghitung penuh, lalu cari posisinya dalam d.

## Kunci Jawaban

1. E = (9 × 10⁹ · 5 × 10⁻⁶) / (0,3)² = (45 × 10³) / 0,09 = **5 × 10⁵ N/C**, arah **menuju** muatan (karena negatif).
2. F = qE = (1,6 × 10⁻¹⁹)(2 × 10⁴) = **3,2 × 10⁻¹⁵ N** (arahnya berlawanan dengan E karena elektron negatif).
3. Di titik tengah, medan kedua muatan **sama besar tapi berlawanan arah** (keduanya positif, saling memancar menjauh), jadi E_total = **0**.
4. Titik nol lebih **dekat ke +Q** (muatan lebih kecil), karena medan +4Q yang lebih kuat butuh jarak lebih jauh untuk melemah sampai setara. Hitung: k·Q/x² = k·4Q/(d − x)² → 1/x = 2/(d − x) → d − x = 2x → **x = d/3** dari +Q.

## Rangkuman

- **Medan listrik** memecah aksi-jarak-jauh jadi dua tahap: sumber menciptakan E di ruang, muatan lain merasakan gaya lokal F = qE. E itu properti **ruang**, ada tanpa muatan uji.
- **E = F/q₀ = k·q/r²** (satuan N/C); rumus medan butuh satu muatan (sumber), melemah dengan kuadrat jarak. Arah: keluar dari positif, masuk ke negatif.
- Banyak sumber → medan total = **jumlah vektor** (superposisi); selalu perhatikan arah, jangan jumlah angka mentah.
- **Garis gaya**: keluar dari +, masuk ke −, tak pernah berpotongan; makin rapat = makin kuat; tangen = arah E.
- Di antara dua keping sejajar berlawanan muatan, medannya **seragam** — fondasi kapasitor di Bagian 6.
