---
source_slug: matematika-peluang-fase-e
part: 4
part_title: Peluang Klasik — Rumus & Interpretasi
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 4: Peluang Klasik — Rumus & Interpretasi"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Peluang Klasik — Rumus & Interpretasi

## Tujuan Bagian

Bagian ini mengajarkan rumus peluang yang paling fundamental dan **apa yang diartikan rumus itu dalam kehidupan nyata**. Setelah selesai, kamu bakal bisa:
- Menerapkan rumus P(A) = n(A) / n(S) dengan benar tanpa tergesa-gesa.
- Mengerti **batas nilai 0 ≤ P(A) ≤ 1** dari perspektif logika, bukan hafalan.
- Membedakan peluang **teoritis** (dari rumus) vs **empiris** (dari data nyata).
- Menghindari miskonsepsi: "probabilitas 0,5 berarti 50% persis", "percobaan sebelumnya memengaruhi percobaan berikutnya".

## Konsep Mendalam

**Rumus Peluang Klasik**

Asumsi paling mendasar di bagian ini: **setiap titik sampel memiliki peluang yang sama untuk muncul** (ruang sampel seragam / uniform). Di bawah asumsi ini:

**P(A) = n(A) / n(S)**

Membaca rumus:
- **n(A)** = jumlah hasil yang "berhasil" atau "sesuai kejadian A"
- **n(S)** = total hasil yang mungkin
- **P(A)** = "peluang kejadian A"

Misalnya, melempar dadu. Masing-masing sisi (1–6) memiliki peluang yang sama (jika dadu adil). Jika ingin peluang "muncul angka genap":
- n(A) = 3 (angka 2, 4, 6)
- n(S) = 6 (semua sisi)
- P(A) = 3/6 = 0,5 (atau 50%)

**Kenapa Rumus Ini?**

Intuisinya sederhana: jika kamu ulang percobaan **N kali yang sangat besar**, berapa kali kejadian A muncul? Jawabannya kira-kira N × P(A). Dengan kata lain, P(A) adalah "fraksi dari N kali yang diharapkan A terjadi". Jika P(A) = 0,5, maka dari 100 percobaan, kira-kira 50 kali A terjadi (ada fluktuasi, tapi rata-rata konvergen ke 50 seiring N → ∞).

**Batas Nilai Peluang: 0 ≤ P(A) ≤ 1**

Kenapa peluang tidak bisa kurang dari 0 atau lebih dari 1?

- **P(A) ≥ 0** karena n(A) ≥ 0 (tidak ada jumlah hasil negatif).
- **P(A) ≤ 1** karena n(A) ≤ n(S) (jumlah hasil yang "berhasil" tidak melebihi total hasil).
- **P(A) = 0** berarti A adalah **kejadian mustahil** (tidak ada hasil dalam S yang memenuhi A).
- **P(A) = 1** berarti A adalah **kejadian pasti** (semua hasil dalam S memenuhi A).

Contoh:
- Melempar dadu, peluang muncul 7 = 0/6 = **0** (mustahil, karena dadu hanya 1–6).
- Melempar dadu, peluang muncul angka 1–6 = 6/6 = **1** (pasti, karena salah satu sisi pasti muncul).

**Peluang Teoritis vs Empiris**

Penting membedakan:

- **Peluang Teoritis** adalah nilai P(A) yang dihitung dari rumus berdasarkan model ideal. Contoh: dadu adil → P(genap) = 0,5.

- **Peluang Empiris** adalah frekuensi relatif hasil dari percobaan nyata. Contoh: melempar dadu 100 kali, angka genap muncul 48 kali → peluang empiris = 48/100 = 0,48.

Keduanya **tidak selalu sama persis**, tapi semakin banyak percobaan, semakin dekat peluang empiris ke teoritis (Hukum Bilangan Besar — lihat Part 7).

**Asumsi "Ruang Sampel Seragam"**

Rumus P(A) = n(A) / n(S) **hanya berlaku jika setiap titik sampel memiliki peluang sama**. Jika asumsinya tidak terpenuhi, rumus itu salah.

Contoh: dadu tidak seimbang (berat di sisi 6). Maka peluang muncul 6 **bukan** 1/6 — kamu perlu data empiris atau informasi tentang bias dadu itu.

**Interpretasi Peluang dalam Bahasa Sehari-hari**

- P(A) = 0,1 → "10% kemungkinan", atau "1 dari 10 kali diharapkan terjadi"
- P(A) = 0,5 → "50% kemungkinan", atau "setara dengan melempar koin — bisa terjadi, bisa tidak"
- P(A) = 0,9 → "90% kemungkinan", atau "hampir pasti terjadi, tapi masih ada sedikit ketidakpastian"

Catatan penting: **jangan tergesa-gesa mengatakan "peluang 0,5 berarti pasti 50-50"**. Itu hanya nilai harapan. Dalam percobaan aktual (misalnya 4 lemparan koin), kamu bisa dapat 2 Angka dan 2 Gambar (cocok 50-50), tapi kamu juga bisa dapat 4 Angka (100%-0%). Kedua-duanya mungkin! Peluang hanya berbicara tentang **rata-rata jangka panjang**.

## Contoh Bertingkat

**Contoh 1: Mudah — Ruang Sampel Kecil, Perhitungan Langsung**

Sebuah kotak berisi 3 bola merah, 2 bola biru, dan 1 bola hijau. Kamu mengambil 1 bola tanpa melihat. Berapa peluang bola yang terambil **berwarna biru**?

*Pembahasan:*

Ruang sampel: semua bola = 3 + 2 + 1 = 6 bola, jadi **n(S) = 6**.

Kejadian A "bola biru": ada 2 bola biru, jadi **n(A) = 2**.

P(A) = n(A) / n(S) = 2/6 = **1/3 ≈ 0,333 (sekitar 33,3%)**.

Interpretasi: jika kamu ulangi percobaan ini 300 kali (dengan pengembalian), diharapkan sekitar 100 kali terambil bola biru.

**Contoh 2: Menengah — Ruang Sampel dari Dua Tahap**

Kamu melempar 1 dadu dan 1 koin bersamaan. Berapa peluang mendapatkan **angka pada koin dan angka ganjil pada dadu**?

*Pembahasan:*

Ruang sampel (menggunakan aturan perkalian): n(S) = 6 (dadu) × 2 (koin) = **12**.

Kejadian A "angka pada koin AND ganjil pada dadu":
- Koin menunjukkan Angka: 1 cara (dari 2)
- Dadu menunjukkan ganjil: 3 cara (1, 3, 5 dari 6)
- Pasangan yang memenuhi: (Angka, 1), (Angka, 3), (Angka, 5) → **n(A) = 3** (atau gunakan aturan perkalian: 1 × 3 = 3)

P(A) = 3/12 = **1/4 = 0,25 (25%)**.

**Contoh 3: Menantang (HOTS) — Soal yang Memerlukan Perhitungan Ruang Sampel Cerdas**

Sebuah lotere menjual 1.000 tiket. 10 di antaranya adalah pemenang. Kamu membeli 5 tiket. Berapa peluang kamu mendapat **paling sedikit 1 tiket pemenang**?

*Pembahasan:*

Pendekatan langsung (menghitung "minimal 1") sangat ribet karena ada 5 kasus: tepat 1 pemenang, tepat 2 pemenang, dst.

Pendekatan cerdas: gunakan **komplemen**. (Lihat Part 5 untuk detail!)

P(minimal 1 pemenang) = 1 − P(tidak ada pemenang sama sekali)

Cara memilih 5 tiket dari 1.000: n(S) = C(1.000, 5) (sangat besar!)

Cara memilih 5 tiket dari 990 tiket non-pemenang (untuk "tidak ada pemenang"): n(A') = C(990, 5)

P(A') = C(990, 5) / C(1.000, 5)

(Perhitungan numerik rumit, tapi prinsipnya jelas: kita hitung rasio kombinasi, bukan daftar satu-satu.)

**Hasilnya:** P(A') ≈ 0,922, jadi P(A) ≈ 1 − 0,922 = **0,078 ≈ 7,8%**.

Artinya, dari 100 pembeli yang masing-masing beli 5 tiket, rata-rata hanya 8 orang yang dapat pemenang — peluangnya cukup rendah!

## Miskonsepsi Umum

- ❌ "Peluang 0,5 berarti jika diulang 2 kali, pasti 1 kali berhasil." → ✅ Tidak. Peluang 0,5 hanya bicara tentang **rata-rata jangka panjang**. Jika diulang 2 kali, kamu bisa dapat 0 berhasil, 1 berhasil, atau 2 berhasil — semuanya mungkin.

- ❌ "Jika peluang muncul Angka adalah 0,5, dan koin sudah jatuh Angka 5 kali berturut-turut, lemparan berikutnya pasti Gambar." → ✅ Tidak. Setiap lemparan **independen** — lemparan sebelumnya tidak memengaruhi lemparan berikutnya. Peluang Angka tetap 0,5. Miskonsepsi ini disebut **representativeness bias** atau **gambler's fallacy**.

- ❌ "Peluang bisa lebih dari 1 jika kejadian 'sangat mungkin'." → ✅ Tidak, peluang adalah fraksi dari 0 sampai 1. Kalau kamu hitung hasilnya > 1, ada kesalahan perhitungan.

- ❌ "Ruang sampel seragam berlaku untuk semua percobaan." → ✅ Tidak. Ruang sampel seragam adalah **asumsi khusus** yang berlaku jika semua hasil sama-sama mungkin (seperti dadu adil). Jika dadu tidak seimbang atau percobaan memiliki bias, asumsi itu tidak berlaku.

## Koneksi & Aplikasi

Peluang klasik adalah **dasar dari semua peluang** — semua konsep peluang lainnya (komplemen, gabungan, bersyarat) dibangun dari rumus P(A) = n(A) / n(S).

**Aplikasi Dunia Nyata:**

- **Prakiraan Cuaca:** "Peluang hujan 70%" dihitung dari data historis (berapa hari dengan kondisi serupa terjadi hujan) — itu analog dengan rumus klasik.

- **Asuransi:** perusahaan asuransi menggunakan peluang empiris dari data klaim historis untuk menetapkan premi.

- **Quality Control:** pabrik menguji sampel produk — jika 2 dari 100 sampel cacat, mereka perkirakan peluang satu produk cacat ≈ 0,02.

## Latihan Mandiri

1. Sebuah tas berisi 10 kelereng: 4 merah, 3 biru, 3 hijau. Kamu mengambil 1 kelereng. Berapa peluang terambil kelereng **merah atau biru**?

2. Kamu melempar 2 dadu. Berapa peluang jumlah kedua dadu adalah **10**?

3. Dari 52 kartu remi standar, kamu ambil 1 kartu. Berapa peluang terambil kartu **bukan hati**?

4. (HOTS) Seorang siswa menjawab soal pilihan ganda 5 opsi **secara acak** (tidak tahu jawaban). Ada 10 soal. Berapa peluang dia benar semua? Berapa peluang dia benar setidaknya 1?

## Kunci Jawaban

1. Kejadian "merah atau biru": n(A) = 4 + 3 = 7. Total kelereng: n(S) = 10. P(A) = 7/10 = **0,7 (70%)**.

2. Jumlah 10 dari 2 dadu: pasangan (4,6), (5,5), (6,4) → n(A) = 3. n(S) = 36. P(A) = 3/36 = **1/12 ≈ 0,083 (8,3%)**.

3. Kartu bukan hati: total hati = 13, jadi bukan hati = 52 − 13 = 39. P(A) = 39/52 = **3/4 = 0,75 (75%)**.

4. Peluang benar 1 soal (by chance) = 1/5 = 0,2. Peluang benar semua 10 soal = (1/5)¹⁰ = **1/(5¹⁰) ≈ 10⁻⁷** (sangat kecil!). Peluang benar setidaknya 1 = 1 − P(semua salah) = 1 − (4/5)¹⁰. (4/5)¹⁰ ≈ 0,107, jadi P(setidaknya 1 benar) ≈ **0,893 ≈ 89,3%** (jauh lebih besar!).

## Rangkuman

- **P(A) = n(A) / n(S)** adalah rumus peluang klasik — berlaku saat ruang sampel seragam (semua hasil equally likely).
- **0 ≤ P(A) ≤ 1** karena peluang adalah fraksi dari total. P(A) = 0 berarti mustahil, P(A) = 1 berarti pasti.
- **Peluang teoritis** (dari rumus) berbeda dari **peluang empiris** (dari data), tapi konvergen seiring lebih banyak percobaan.
- Jangan keliru: peluang 0,5 tidak berarti "pasti 50-50 sekali", tapi "rata-rata 50-50 dalam jangka panjang".
- Lemparan/percobaan sebelumnya tidak memengaruhi percobaan berikutnya — setiap percobaan independen.
