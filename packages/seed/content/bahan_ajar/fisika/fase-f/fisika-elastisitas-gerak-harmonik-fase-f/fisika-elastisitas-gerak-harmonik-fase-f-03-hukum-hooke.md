---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 3
part_title: Hukum Hooke
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 3: Hukum Hooke"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Hukum Hooke

## Tujuan Bagian

Di bagian ini kita kupas tuntas hubungan paling rapi di dunia pegas. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gaya pegas selalu sebanding dengan reganganya — bukan cuma hafal F = k·x.
- Membaca grafik F vs x dan menyadari bahwa **gradien dan luas di bawahnya** punya makna fisis yang beda.
- Menghitung k pegas yang dirangkai seri maupun paralel, lengkap dengan alasannya.
- Lolos dari jebakan tanda minus dan satuan cm-vs-meter yang paling sering bikin salah.

## Konsep Mendalam: Kenapa Harus Lurus?

Coba tarik karet gelang pelan-pelan. Tarikan pertama enteng, tarikan kedua sedikit lebih berat, ketiga lebih berat lagi — terasa **bertambah teratur**, kan? Nah, pertanyaannya: kenapa pertambahan gayanya teratur, bukan acak?

Jawabannya ada di tingkat atom. Bayangkan pegas atau logam itu seperti barisan bola (atom) yang dihubungkan **pegas-pegas mungil** antar tetangganya. Selama kamu cuma menggeser atom sedikit dari posisi seimbangnya, gaya tarik-balik antar atom kira-kira **sebanding dengan seberapa jauh** kamu menggesernya. Karena tiap "pegas atom" berperilaku lurus untuk simpangan kecil, gabungan jutaan dari mereka juga lurus. Itulah kenapa Hukum Hooke selalu muncul sebagai garis lurus — selama kamu nggak menarik terlalu jauh sampai ikatan atomnya "kewalahan" (lewat batas elastis).

Robert Hooke (1635–1703) merangkumnya jadi satu kalimat: **selama masih di daerah elastis, gaya sebanding lurus dengan pertambahan panjang.**

  F = k · x

dengan:
- F = besar gaya yang kamu berikan ke pegas (N)
- k = konstanta pegas (N/m) — ukuran kekakuan
- x = pertambahan panjang dari panjang asli/natural (m)

**Soal arah dan tanda minus.** Kamu mungkin pernah lihat tulisan F = −k·x. Jangan bingung — itu beda sudut pandang:
- F = k·x → gaya yang **kamu** kerahkan untuk meregangkan pegas. Searah dengan reganganya.
- F = −k·x → gaya yang **pegas** balas ke tanganmu (gaya pemulih). Tanda minus artinya **selalu melawan** arah simpangan — ditarik, dia narik balik; ditekan, dia dorong balik. Justru tanda minus inilah yang nanti bikin pegas bisa bergetar (GHS).

**Makna k, lebih dalam.** k itu "kepribadian" pegas: berapa newton yang dibutuhkan untuk meregangkan **tiap 1 meter**. k = 40 N/m artinya tiap meter regangan butuh 40 N. Makin besar k, makin kaku — per suspensi truk punya k ribuan N/m, pegas pulpen cuma puluhan.

**Yuk baca grafiknya pelan-pelan.** Plot F (sumbu tegak) terhadap x (sumbu datar) dari data percobaan:
- Hasilnya **garis lurus lewat titik (0,0)** — pas, karena tanpa regangan tak ada gaya.
- **Gradien garis = k.** Jadi kamu bisa ukur kekakuan pegas cuma dari kemiringan grafik.
- **Luas segitiga di bawah garis = energi potensial pegas**, Ep = ½·k·x². Ini bocoran buat bagian berikutnya — gradien ngomongin gaya, luas ngomongin energi. Dua hal beda dari satu grafik.

Begitu garisnya mulai **melengkung** (gradien turun), itu sinyal kamu sudah lewat batas elastis — Hukum Hooke berhenti berlaku di situ.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah pegas digantungi beban 0,2 kg dan bertambah panjang 5 cm. Berapa konstanta pegasnya? (g = 10 m/s²)

*Pembahasan:*
Hati-hati satuan dulu: x = 5 cm = **0,05 m** (bukan 5!).
Gaya = berat beban: F = m·g = 0,2 × 10 = 2 N.
k = F / x = 2 / 0,05 = **40 N/m**. Pegas yang cukup lentur.

**Contoh 2 — Menengah.** Pegas yang sama (k = 40 N/m) ditarik dari panjang 20 cm jadi 28 cm. Berapa gaya tarikmu, dan berapa energi yang tersimpan di pegas?

*Pembahasan:*
Yang dipakai di rumus itu **pertambahan** panjang, bukan panjang total: x = 28 − 20 = 8 cm = 0,08 m.
Gaya: F = k·x = 40 × 0,08 = **3,2 N**.
Energi (luas segitiga grafik): Ep = ½·k·x² = ½·40·(0,08)² = ½·40·0,0064 = **0,128 J**.
Perhatikan: gaya naik **lurus** terhadap x, tapi energi naik mengikuti x² — makin jauh ditarik, tambahan energinya makin "mahal".

**Contoh 3 — Menantang (HOTS).** Kamu punya dua pegas identik, masing-masing k = 40 N/m. Bandingkan konstanta total kalau disusun (a) seri (sambung-menyambung ke bawah) versus (b) paralel (sejajar berdampingan), lalu jelaskan secara intuisi kenapa hasilnya begitu.

*Pembahasan:*
**Paralel** — dua pegas berbagi beban. Tiap pegas cuma menahan separuh gaya, jadi sistemnya terasa lebih kaku: k_p = k₁ + k₂ = 40 + 40 = **80 N/m**. Masuk akal — dua tangan menahan lebih kokoh dari satu.
**Seri** — beban yang sama dirasakan **penuh** oleh tiap pegas, dan reganganya **bertumpuk**. Total melar = dua kali, jadi sistemnya terasa lebih lentur: 1/k_s = 1/40 + 1/40 = 2/40 → k_s = **20 N/m**.
Polanya: paralel **menjumlah** k (makin kaku), seri **menjumlah 1/k** (makin lentur). Banyak yang ketuker karena rumusnya kebalik dari rangkaian resistor — di sini paralel justru yang menjumlah langsung.

## Miskonsepsi Umum

- ❌ "x itu panjang total pegas." → ✅ x itu **pertambahan** panjang (panjang sekarang − panjang natural). Pegas 30 cm yang panjang aslinya 25 cm punya x = 5 cm, bukan 30 cm.
- ❌ "Tanda minus di F = −k·x itu salah tulis." → ✅ Bukan. Itu **gaya pemulih dari pegas**, dan minusnya berarti gayanya selalu melawan simpangan. Tanpa tanda itu, pegas nggak akan bisa bergetar balik-balik.
- ❌ "Pegas yang lebih panjang pasti lebih kaku (k besar)." → ✅ Justru sering kebalik. Pegas yang sama dipotong jadi lebih pendek malah **lebih kaku** (k naik); makin panjang biasanya makin lentur. Panjang ≠ kekakuan.
- ❌ "Hukum Hooke berlaku untuk semua tarikan." → ✅ Cuma di **daerah elastis**. Lewat batas elastis, grafiknya melengkung, k nggak konstan lagi, dan kalau diterusin pegas bisa rusak permanen.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikut (energi & GHS):** rumus Ep = ½·k·x² yang muncul dari luas grafik tadi adalah modal utama bab Gerak Harmonik. Gaya pemulih −k·x itulah yang bikin beban-pegas berosilasi dengan periode T = 2π√(m/k). Kuasai Hooke, GHS jadi enteng.
- **Sehari-hari:** neraca pegas di pasar membaca berat justru karena x sebanding F. Suspensi mobil dan motor pakai k besar biar nggak ambles; springbed dan trampolin pakai k pas biar nyaman.
- **Teknik & alam:** jembatan, gedung, sampai sayap pesawat dirancang tetap di daerah elastis Hooke supaya balik ke bentuk semula setelah dibebani. Bahkan "kekakuan" otot dan tendon kita dimodelkan mirip pegas Hooke.
- **Hukum Hooke pada seismograf dan accelerometer:** alat pendeteksi gempa (seismograf) dan sensor gerak di ponsel (accelerometer) bekerja berdasarkan prinsip Hooke. Massa kecil digantung pada pegas mikroskopis. Saat terjadi getaran atau percepatan, massa tertinggal karena kelembamannya sehingga pegas meregang atau memampat. Regangan ini diukur secara elektronik (misalnya melalui perubahan kapasitansi listrik) dan diubah menjadi sinyal digital. Semakin kecil massa dan semakin sensitif pegas (k kecil), semakin halus getaran yang bisa dideteksi — accelerometer di HP-mu bisa mendeteksi kemiringan sekecil 0,1 derajat.
- **Suspensi mobil — pegas dan peredam kejut:** mobil menggunakan gabungan pegas koil (k besar untuk menahan bobot mobil) dan shockbreaker (peredam) yang berisi oli. Pegas saja tidak cukup — mobil akan memantul terus (osilasi) setelah melewati lubang. Peredam kejut menyerap energi osilasi dengan memaksa oli melewati lubang kecil (viskositas), mengubah energi mekanik menjadi panas. Tanpa peredam, pegas akan berosilasi dengan periode T = 2π√(m/k) dan mobil akan terus bergoyang. Inilah contoh sempurna **getaran teredam** yang akan kamu pelajari nanti.
- **Osilasi pada jembatan — resonansi:** pada tahun 1940, Jembatan Tacoma Narrows runtuh karena angin menyebabkan osilasi yang membesar hingga mencapai frekuensi alami jembatan (resonansi). Setiap struktur punya frekuensi alami sendiri yang ditentukan oleh kekakuan (k) dan massa efektifnya (m), persis seperti pegas. Jika gaya luar (angin, gempa, barisan tentara yang berjalan) memiliki frekuensi yang sama dengan frekuensi alami struktur, osilasi akan membesar secara dramatis — itulah mengapa pasukan militer diperintahkan "istirahat di tempat" saat melintasi jembatan, bukan berjalan serempak.
- **Pegas pada alat musik:** senar gitar, biola, dan piano sebenarnya adalah "pegas" yang bergetar. Saat senar dipetik, ia berosilasi sebagai pegas dengan konstanta k yang ditentukan oleh tegangan dan panjang senar (panjang dawai). Hukum Hooke menjelaskan gaya pemulih yang membuat senar kembali ke posisi setimbang, dan frekuensi nada yang dihasilkan sebanding dengan √(k/m) — semakin kencang tegangan (k besar), semakin tinggi nada. Inilah yang kamu lakukan saat menyetel gitar: memutar tuning peg untuk mengubah tegangan senar.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Pegas bertambah panjang 4 cm saat ditarik gaya 10 N. Berapa konstanta pegasnya?
2. Pegas dengan k = 250 N/m ingin diregangkan 6 cm. Berapa gaya yang dibutuhkan, dan berapa energi yang tersimpan?
3. Sebuah pegas panjang naturalnya 15 cm. Saat digantungi beban 0,5 kg panjangnya jadi 19 cm (g = 10). Cari k.
4. (HOTS) Dua pegas k = 100 N/m dan k = 150 N/m dirangkai **seri** lalu digantungi beban 30 N. Berapa total pertambahan panjang sistem?
5. (HOTS) Sebuah pegas dipotong tepat jadi dua bagian sama panjang. Apakah k tiap potongan lebih besar, lebih kecil, atau sama dengan pegas asli? Jelaskan.

## Kunci Jawaban

1. x = 0,04 m → k = F/x = 10/0,04 = **250 N/m**.
2. x = 0,06 m → F = k·x = 250·0,06 = **15 N**; Ep = ½·250·(0,06)² = ½·250·0,0036 = **0,45 J**.
3. x = 19 − 15 = 4 cm = 0,04 m; F = 0,5·10 = 5 N → k = 5/0,04 = **125 N/m**.
4. Seri: 1/k = 1/100 + 1/150 = 3/300 + 2/300 = 5/300 → k = **60 N/m**; x = F/k = 30/60 = **0,5 m**.
5. **Lebih besar** (sekitar 2× k asli). Tiap potongan lebih pendek, jadi untuk gaya yang sama melarnya lebih sedikit → lebih kaku. Anggap pegas utuh = dua potongan seri; kalau gabungan seri-nya menghasilkan k asli, tiap potongan harus punya k dua kali lipat.

## Rangkuman

- **Hukum Hooke: F = k·x** — gaya sebanding lurus dengan **pertambahan** panjang, berlaku hanya di daerah elastis.
- **k** = kekakuan pegas (N/m); pada grafik F vs x, **k = gradien garis**, dan **luas di bawah garis = Ep = ½·k·x²**.
- Tanda minus pada **F = −k·x** menandakan gaya pemulih yang selalu melawan simpangan — pemicu getaran GHS nanti.
- Rangkaian **paralel menjumlah k** (lebih kaku); **seri menjumlah 1/k** (lebih lentur) — kebalikan dari resistor.
- Jebakan klasik: pakai pertambahan panjang (bukan total), ubah cm ke meter, dan ingat Hooke berhenti di batas elastis.
