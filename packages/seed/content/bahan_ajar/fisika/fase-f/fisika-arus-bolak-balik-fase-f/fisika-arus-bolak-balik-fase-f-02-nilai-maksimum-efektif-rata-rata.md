---
source_slug: fisika-arus-bolak-balik-fase-f
part: 2
part_title: Nilai Maksimum, Efektif, dan Rata-rata
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 2: Nilai Maksimum, Efektif, dan Rata-rata"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Nilai Maksimum, Efektif, dan Rata-rata

## Tujuan Bagian

Di bagian ini kita kupas tuntas kenapa satu gelombang AC butuh tiga "ukuran" sekaligus. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** nilai efektif itu dibagi √2 dan rata-rata dikali 2/π — bukan cuma hafal angka 0,707 dan 0,637.
- Menurunkan sendiri V_ef dari ide "efek panas yang sama" lewat rata-rata kuadrat.
- Mengerjakan soal dari yang santai sampai HOTS yang nyampur ketiga nilai dalam satu kasus daya.
- Lolos dari jebakan klasik: ketuker antara nilai puncak dan nilai yang dibaca alat ukur.

## Konsep Mendalam: Tiga Cara Mengukur Sesuatu yang Terus Berubah

Coba bayangkan kamu disuruh menjawab "berapa sih besar arus listrik di stopkontak?" Pada DC gampang — arusnya tetap, sebut satu angka, selesai. Tapi AC itu **bergoyang** 50 kali per detik: sekarang +311 V, sepersekian detik lagi 0, lalu −311 V, balik lagi. Mau jawab pakai angka yang mana? Nah, justru karena nggak ada satu angka yang "benar" sendirian, fisika menyiapkan **tiga** ukuran, masing-masing menjawab pertanyaan berbeda.

**Nilai maksimum (puncak).** Ini yang paling jujur secara matematis: tinggi tertinggi yang pernah dicapai gelombang. Kalau persamaannya v = V_maks·sin(ω·t), maka angka di depan sinus itulah V_maks — amplitudonya. Pertanyaan yang dijawab: "seberapa ekstrem sih puncaknya?" Penting buat insinyur yang milih ketebalan isolasi kabel, karena isolasi harus tahan tegangan **tertinggi**, bukan rata-ratanya.

**Nilai efektif (rms).** Ini bintang utamanya. Pertanyaannya: "kalau AC ini dipakai manasin elemen pemanas, DC sebesar berapa yang manasinnya sama?" Jawaban angka itulah nilai efektif. Yuk pikirkan kenapa kita peduli panas: daya yang lepas di hambatan itu P = i²·R. Perhatikan ada **kuadrat** di situ — dan ini kunci segalanya. Arus negatif pun, begitu dikuadratkan, jadi positif, jadi tetap memanaskan. Makanya kita nggak boleh sekadar merata-rata i (yang hasilnya nol), kita harus merata-rata **i²** dulu.

**Yuk turunkan V_ef sendiri.** Ikuti tiga kata "rms" mundur dari belakang:
- **Square (kuadratkan):** mulai dari i = I_maks·sin(ω·t), kuadratkan jadi i² = I_maks²·sin²(ω·t).
- **Mean (rata-ratakan):** kita butuh rata-rata sin²(ω·t) selama satu periode. Di sinilah trik manisnya. Pakai identitas sin²x = (1 − cos 2x)/2. Bagian cos 2x naik-turun simetris di atas dan bawah nol, jadi rata-ratanya **nol**. Yang tersisa cuma ½. Jadi rata-rata i² = ½·I_maks².
- **Root (akarkan):** I_ef = √(½·I_maks²) = I_maks/√2.

Selesai. Faktor 1/√2 ≈ 0,707 itu **bukan angka sakti**, tapi langsung lahir dari "rata-rata sin² = ½". Hal sama berlaku untuk tegangan: **V_ef = V_maks/√2**.

> **Analogi:** bayangkan ombak laut. Puncak ombak (V_maks) tinggi banget, tapi yang benar-benar "menggerakkan perahumu sepanjang hari" itu energi efektifnya — lebih rendah dari puncak, tapi itulah yang terasa nyata. Alat ukur AC (voltmeter/amperemeter) sengaja dirancang baca yang efektif ini, karena itu yang nyambung ke kerja nyata.

**Nilai rata-rata.** Nah ini yang sering disalahpahami. Kalau kamu rata-ratakan gelombang sinus utuh satu periode penuh, hasilnya **nol** — separuh positif dihapus separuh negatif. Nggak berguna. Makanya nilai rata-rata AC didefinisikan cuma untuk **setengah periode** (satu gundukan positif penuh), atau setara dengan merata-rata nilai mutlaknya. Hasil hitungannya:

**V_rata = 2·V_maks/π ≈ 0,637·V_maks**, dan **I_rata = 2·I_maks/π ≈ 0,637·I_maks**.

Dari mana 2/π? Itu hasil "luas satu gundukan sinus dibagi lebarnya". Luas di bawah setengah gelombang sinus = 2·V_maks (dalam satuan sudut), lebarnya = π, jadi tingginya-rata-rata = 2V_maks/π. Nilai ini muncul di rangkaian penyearah (rectifier) — misalnya keluaran DC kasar dari adaptor sebelum dihaluskan.

Urutannya selalu: **maksimum (100%) > efektif (70,7%) > rata-rata (63,7%)**. Efektif lebih besar dari rata-rata karena proses "kuadratkan dulu" memberi bobot lebih ke nilai-nilai besar.

| Jenis Nilai | Rumus | % dari V_maks | Menjawab pertanyaan |
|---|---|---|---|
| Maksimum | V_maks | 100% | Seberapa ekstrem puncaknya? |
| Efektif (rms) | V_maks/√2 | ≈ 70,7% | DC setara berapa untuk panas yang sama? |
| Rata-rata | 2·V_maks/π | ≈ 63,7% | Rata-rata satu gundukan (penyearah) |

## Contoh Bertingkat

**Contoh 1 — Santai.** Sumber AC punya persamaan v = 311·sin(100π·t) volt. Cari nilai maksimum, efektif, dan rata-rata tegangannya.

*Pembahasan:*
Angka di depan sinus = puncaknya, jadi **V_maks = 311 V**.
V_ef = 311/√2 = 311/1,414 ≈ **220 V**.
V_rata = 2·311/π = 622/3,14 ≈ **198 V**.
Lihat angka 220 V itu? Persis tegangan PLN di rumahmu. Bukan kebetulan — persamaan ini memang sengaja menggambarkan listrik PLN, dan yang tertera "220 V" di alat-alatmu itu nilai **efektif**.

**Contoh 2 — Mulai mikir.** Sebuah amperemeter AC menunjuk angka 2 A saat dipasang seri dengan lampu. Tulis persamaan arus sesaatnya kalau frekuensi sumber 50 Hz.

*Pembahasan:*
Hati-hati di sini: alat ukur baca **efektif**, jadi I_ef = 2 A. Tapi persamaan i = I_maks·sin(ω·t) butuh **puncaknya**.
Balik rumus: I_maks = I_ef·√2 = 2·1,414 = **2,83 A**.
Sekarang ω: ω = 2π·f = 2π·50 = 100π rad/s.
Jadi persamaannya: **i = 2,83·sin(100π·t) A**. Jangan langsung tulis angka 2 di depan sinus — itu kesalahan paling sering.

**Contoh 3 — Menantang (HOTS).** Pemanas dirancang melepas daya 484 W saat dipasang ke PLN "220 V". Suatu hari tegangan PLN drop, dan amperemeter AC pada pemanas membaca 1,5 A. Berapa daya pemanas sekarang, dan berapa nilai **puncak** arusnya saat itu? (Hambatan dianggap tetap.)

*Pembahasan:*
Pertama cari hambatan dari kondisi normal. Daya AC pakai nilai efektif: P = V_ef²/R → 484 = 220²/R → R = 48400/484 = **100 Ω**.
Sekarang kondisi drop: amperemeter baca efektif, jadi I_ef = 1,5 A.
Daya sekarang: P = I_ef²·R = 1,5²·100 = 2,25·100 = **225 W**. (Turun drastis — karena daya ikut **kuadrat** arus.)
Nilai puncak arus: I_maks = I_ef·√2 = 1,5·1,414 ≈ **2,12 A**.
Pelajaran HOTS-nya: rumus daya P = I_ef²·R cuma valid pakai nilai **efektif**, bukan puncak. Kalau kamu nekat masukin I_maks, dayanya kebesaran dua kali lipat.

## Miskonsepsi Umum

- ❌ "Angka 220 V di stopkontak itu tegangan puncak gelombang." → ✅ Itu nilai **efektif**. Puncaknya jauh lebih tinggi: V_maks = 220·√2 ≈ **311 V**. Justru karena puncak segitu, isolasi kabel dirancang tahan jauh di atas 220 V.
- ❌ "Voltmeter/amperemeter AC menampilkan nilai maksimum." → ✅ Alat ukur AC standar dibuat membaca **efektif (rms)**, karena itu yang nyambung ke kerja & panas nyata. Mau dapat puncak? Kalikan bacaan dengan √2.
- ❌ "Nilai rata-rata AC itu nol, jadi nggak ada gunanya." → ✅ Nol cuma kalau dirata-rata **satu periode penuh**. Nilai rata-rata yang dipakai dihitung per **setengah periode** (satu gundukan), hasilnya 2V_maks/π ≈ 0,637·V_maks — dan ini penting di rangkaian penyearah.
- ❌ "Daya AC = I_maks²·R, tinggal pakai puncak." → ✅ Daya rata-rata pakai nilai **efektif**: P = I_ef²·R. Pakai puncak bikin hasil **2 kali** terlalu besar, karena I_maks² = 2·I_ef².
- ❌ "Karena efektif lebih kecil dari maksimum, efektif itu cuma 'perkiraan kasar'." → ✅ Efektif bukan tebakan — ia nilai yang **tepat secara fisis** untuk efek panas, lahir dari rata-rata kuadrat. Justru efektif yang paling "nyata" buat hitung energi dan tagihan listrik.

## Koneksi & Aplikasi

- **Nyambung ke daya AC (bagian berikutnya):** semua rumus daya rata-rata — P = V_ef·I_ef·cos φ — dibangun di atas nilai efektif. Kalau pondasi rms ini goyah, bab daya bakal terasa misterius. Kuasai dulu di sini.
- **Penyearah (rectifier):** di dalam adaptor charger HP-mu, AC disearahkan jadi DC bergelombang. Tegangan keluaran kasarnya justru pakai **nilai rata-rata** 2V_maks/π — inilah satu-satunya tempat nilai rata-rata jadi bintang.
- **Tagihan PLN & keamanan:** meteran listrik menghitung energi dari nilai **efektif**, jadi itu yang kamu bayar. Sementara perancang instalasi memikirkan nilai **puncak** 311 V untuk memilih isolasi — satu gelombang, dua nilai, dua keputusan teknik berbeda.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Tegangan AC: v = 100·sin(120π·t) volt. Tentukan V_maks, V_ef, V_rata, dan frekuensinya. (√2 ≈ 1,414; π ≈ 3,14)
2. Sebuah voltmeter AC menunjukkan 110 V. Berapa nilai puncak (V_maks) tegangan tersebut?
3. Arus efektif yang melewati hambatan 50 Ω adalah 4 A. Berapa daya rata-rata yang lepas, dan berapa nilai puncak arusnya?
4. (HOTS) Dua sumber AC punya V_maks sama persis. Sumber A diukur dengan voltmeter (baca efektif) = 155,6 V. Sumber B keluaran penyearah, dibaca nilai rata-ratanya. Berapa bacaan nilai rata-rata sumber B? Mana yang angkanya lebih kecil, dan kenapa?

## Kunci Jawaban

1. V_maks = **100 V**; V_ef = 100/√2 ≈ **70,7 V**; V_rata = 2·100/π ≈ **63,7 V**; ω = 120π → f = ω/2π = **60 Hz**.
2. Voltmeter baca efektif, jadi V_ef = 110 V → V_maks = 110·√2 ≈ **155,6 V**.
3. P = I_ef²·R = 4²·50 = **800 W**; I_maks = 4·√2 ≈ **5,66 A**.
4. V_maks sama untuk keduanya. Sumber A: V_maks = 155,6·√2 ≈ 220 V, jadi V_maks = 220 V. Maka V_rata sumber B = 2·220/π ≈ **140 V**. Lebih kecil dari bacaan efektif sumber A (155,6 V) karena rata-rata (63,7%) memang selalu di bawah efektif (70,7%) untuk V_maks yang sama.

## Rangkuman

- Satu gelombang AC butuh **tiga** ukuran karena nilainya terus berubah; masing-masing menjawab pertanyaan beda: puncak (ekstrem), efektif (kerja/panas), rata-rata (penyearah).
- **V_ef = V_maks/√2 ≈ 0,707·V_maks** — lahir dari "rata-rata sin² = ½", bukan angka hafalan. Ini yang dibaca alat ukur & dipakai hitung daya.
- **V_rata = 2·V_maks/π ≈ 0,637·V_maks**, dihitung per setengah periode; satu periode penuh rata-ratanya nol.
- Urutan tetap: maksimum (100%) > efektif (70,7%) > rata-rata (63,7%).
- PLN "220 V" = nilai **efektif**; puncaknya ≈ **311 V**. Daya rata-rata selalu pakai efektif (P = I_ef²·R), tidak pernah puncak.
