---
source_slug: matematika-peluang-fase-e
part: 7
part_title: Frekuensi Harapan — Estimasi, Hukum Bilangan Besar & Aplikasi
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 7: Frekuensi Harapan — Estimasi, Hukum Bilangan Besar & Aplikasi"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Frekuensi Harapan — Estimasi, Hukum Bilangan Besar & Aplikasi

## Tujuan Bagian

Bagian final ini mengajarkan cara "terjemahkan" peluang menjadi **ekspektasi dunia nyata** — berapa kali kejadian terjadi dalam N percobaan. Setelah selesai, kamu bakal bisa:
- Menerapkan rumus Fh = P(A) × N dengan benar dan tahu artinya.
- Membedakan frekuensi harapan (perkiraan) dari frekuensi aktual (data riil).
- Mengerti **Hukum Bilangan Besar** — mengapa lebih banyak percobaan = lebih dekat ke ekspektasi.
- Menggunakan frekuensi harapan untuk membuat keputusan di dunia nyata (industri, asuransi, dll).

## Konsep Mendalam

**Rumus Frekuensi Harapan**

Jika kamu melakukan percobaan sebanyak **N kali**, berapa kali kejadian A diperkirakan muncul?

**Fh(A) = P(A) × N**

Rumus ini sederhana tapi powerful. Intuisinya: jika setiap percobaan punya peluang P(A) untuk "berhasil", maka dari N percobaan, perkiraan jumlah "berhasil" adalah P(A) × N.

Contoh: dadu dilempar 60 kali. Peluang muncul angka 1 adalah 1/6. Frekuensi harapan = (1/6) × 60 = **10 kali**.

Artinya: dari 60 lemparan, diharapkan angka 1 muncul sekitar 10 kali.

**Frekuensi Harapan ≠ Kepastian**

Penting! Frekuensi harapan adalah **perkiraan**, bukan **jaminan**. Jika frekuensi harapan 10, data aktual bisa 8, bisa 12, bahkan bisa 5 atau 15. Fluktuasi itu wajar.

Pertanyaan yang sering diajukan: "Kenapa hasil saya beda dari frekuensi harapan?" Jawabannya: **variasi alami**. Makin banyak percobaan, makin dekat hasil aktual ke harapan (Hukum Bilangan Besar).

**Frekuensi Harapan Tidak Harus Bilangan Bulat**

Jika Fh = 7,5, itu tidak berarti "hasilnya persis 7 atau 8". Itu berarti "rata-ratanya di sekitar 7–8". Dalam soal, sering guru menerima 7,5 sebagai jawaban akhir (jangan dipaksa jadi bulat kecuali soal minta).

**Hukum Bilangan Besar (Law of Large Numbers)**

Inilah konsep terpenting untuk memahami hubungan frekuensi harapan dan data riil.

Hukum ini mengatakan: **Semakin banyak percobaan (N → ∞), semakin dekat frekuensi aktual kejadian A ke frekuensi harapannya.**

Secara formal: Frekuensi relatif (aktual / N) → P(A) ketika N → ∞.

Contoh intuisi: Jika kamu lempar koin sekali, hasil bisa 0 Angka atau 1 Angka (jauh dari 0,5). Tapi jika lempar 1.000 kali, perkiraan Angka ≈ 500 (frekuensi relatif = 500/1000 = 0,5, sangat dekat ke P(A) = 0,5).

Ini bukan "keajaiban" — ini adalah **konsekuensi logika**. Semakin banyak sampel, semakin kecil pengaruh outlier atau variasi acak.

**Aplikasi: Kapan Pakai Frekuensi Harapan?**

Gunakan frekuensi harapan saat pertanyaan berupa:
- "Berapa kali diharapkan...?"
- "Perkirakan berapa kali...?"
- "Dalam 100 kali percobaan, berapa kali...?"

Berbeda dari pertanyaan peluang: "Berapa peluang...?" ← gunakan P(A).

## Contoh Bertingkat

**Contoh 1: Mudah — Langsung Pakai Rumus**

Sebuah dadu dilempar **180 kali**. Berapa frekuensi harapan muncul mata dadu **kurang dari 3**?

*Pembahasan:*

Kejadian "kurang dari 3": A = {1, 2}, n(A) = 2, n(S) = 6.

P(A) = 2/6 = 1/3.

Frekuensi harapan: Fh(A) = P(A) × N = (1/3) × 180 = **60 kali**.

Artinya: dari 180 lemparan, diharapkan sekitar 60 kali muncul angka 1 atau 2.

**Contoh 2: Menengah — Kombinasi Peluang + Frekuensi Harapan**

Sebuah uang logam dilempar **200 kali**. Berapa frekuensi harapan muncul **minimal satu Angka dalam setiap 2 lemparan berturut-turut**?

*Pembahasan:*

Ini adalah soal berlapis. Kita bagi 200 lemparan menjadi 100 pasangan (lemparan 1–2, 3–4, 5–6, dst).

Untuk setiap pasangan, berapa peluang "minimal 1 Angka"?

P(minimal 1 Angka dalam 2 lemparan) = 1 − P(kedua Gambar) = 1 − (1/2)² = 1 − 1/4 = 3/4.

Frekuensi harapan dari 100 pasangan: Fh = (3/4) × 100 = **75 pasangan** (jadi 75 dari 100 pasangan memiliki minimal 1 Angka).

Atau bisa ditulis: dari 200 lemparan terstruktur dalam 100 pasang, diharapkan 75 pasangan menghasilkan minimal 1 Angka.

**Contoh 3: Menantang (HOTS) — Hukum Bilangan Besar + Aplikasi Nyata**

Pabrik memproduksi 1.000 barang per hari. Dari kontrol kualitas, diketahui **P(cacat) = 0,02** (2% cacat). Perusahaan ingin merencanakan:
1. Berapa barang cacat yang diharapkan per hari?
2. Jika cacat tidak dapat diperbaiki dan harus dikembalikan (rugi Rp 10.000 per barang), berapa kerugian diharapkan per hari?
3. Jika target cacat < 10 per hari, apakah proses produksi sudah bagus?

*Pembahasan:*

**1. Frekuensi harapan cacat per hari:**
Fh = P(cacat) × N = 0,02 × 1.000 = **20 barang** (diharapkan 20 cacat per hari).

**2. Kerugian diharapkan per hari:**
Kerugian = Fh × rugi per barang = 20 × 10.000 = **Rp 200.000 per hari**.

**3. Target < 10 cacat:**
Diharapkan 20 cacat, tapi target < 10. Ada **gap** = 20 − 10 = 10 barang.
Ini berarti proses perlu **improvement**. Perusahaan harus **mengurangi P(cacat)** dari 0,02 ke lebih rendah (misalnya, 0,01 → Fh = 10).

Catatan: Hukum Bilangan Besar menjamin bahwa dalam praktik, hasil aktual akan **konvergen** ke 20 cacat jika proses stabil. Jika hasil aktual selalu jauh berbeda, ada indikasi proses berubah atau data P(cacat) perlu diupdate.

## Miskonsepsi Umum

- ❌ "Frekuensi harapan 20 berarti pasti 20." → ✅ Tidak. Frekuensi harapan adalah rata-rata/ekspektasi jangka panjang. Data aktual bisa 18, bisa 22 — itu normal.

- ❌ "Hukum Bilangan Besar berarti hasil akan pasti sama dengan ekspektasi." → ✅ Tidak. HBL mengatakan hasil **konvergen** ke ekspektasi saat N besar — tapi ada variasi tetap.

- ❌ "Frekuensi harapan harus selalu dibulatkan." → ✅ Tidak. Jika Fh = 7,5, tulis 7,5 (kecuali soal khusus minta dibulatkan).

- ❌ "Jika hasil aktual ≠ frekuensi harapan, berarti perhitungan salah." → ✅ Tidak. Perbedaan kecil adalah variasi alami. Hanya jika perbedaan sangat besar (dan percobaan sudah banyak), barulah ada kemungkinan P(A) yang diasumsikan salah atau proses berubah.

## Koneksi & Aplikasi

Frekuensi harapan adalah **jembatan antara teori (peluang) dan praktik (data riil)**. Tanpa konsep ini, peluang hanya abstrak. Dengan ini, kamu bisa membuat keputusan bisnis berdasarkan data.

**Aplikasi Dunia Nyata:**

- **Asuransi:** Dari 10.000 polis, P(klaim) = 0,05 per tahun. Fh = 0,05 × 10.000 = **500 klaim/tahun**. Perusahaan harus set cadangan untuk ~500 klaim, bukan 0 atau semua 10.000.

- **Manufaktur (seperti contoh di atas):** Frekuensi harapan cacat membantu perencanaan:
  - Berapa quality inspector needed?
  - Berapa budget untuk perbaikan/penggantian?
  - Target apa yang realistis?

- **Epidemiologi:** Jika P(seseorang terinfeksi) = 0,001 dan populasi = 1 juta, Fh = 1.000 orang terinfeksi. Pemerintah bisa perkirakan berapa tempat tidur rumah sakit, respirator, dll.

- **Lotere/Undian:** Sponsor tahu P(menang) untuk setiap tiket. Dari 100.000 tiket, berapa hadiah yang harus disiapkan? Gunakan frekuensi harapan.

## Latihan Mandiri

1. Koin dilempar **250 kali**. Berapa frekuensi harapan muncul **Gambar**?

2. Dadu dilempar **360 kali**. Berapa frekuensi harapan muncul angka **ganjil**?

3. Sebuah kotak permen ada 40% rasa jeruk, 60% rasa coklat. Seorang anak mengambil permen **200 kali** (dengan pengembalian). Berapa frekuensi harapan dia mendapat permen **rasa jeruk**?

4. (HOTS) Perusahaan telepon menerima **1.000 panggilan per hari**. Dari data, P(call drop / putus) = 0,005. Setiap panggilan putus adalah keluhan pelanggan. Jika target adalah < 3 panggilan putus per hari, apakah sistem saat ini mencapai target?

## Kunci Jawaban

1. P(Gambar) = 1/2. Fh = 1/2 × 250 = **125 kali**.

2. P(ganjil) = 3/6 = 1/2. Fh = 1/2 × 360 = **180 kali**.

3. P(jeruk) = 0,4. Fh = 0,4 × 200 = **80 kali** (diharapkan 80 permen jeruk).

4. Fh = 0,005 × 1.000 = **5 panggilan putus/hari**. Target < 3, tapi Fh = 5 > 3. **Sistem tidak mencapai target**. Perusahaan perlu improve, misalnya dengan upgrade hardware/software untuk menurunkan P(call drop) menjadi ≤ 0,003 agar Fh ≤ 3.

## Rangkuman

- **Frekuensi harapan Fh(A) = P(A) × N** adalah perkiraan berapa kali kejadian A terjadi dalam N percobaan.
- Frekuensi harapan adalah **ekspektasi**, bukan **kepastian** — data aktual akan berfluktuasi.
- **Hukum Bilangan Besar:** semakin banyak percobaan, semakin dekat frekuensi aktual ke ekspektasi. Ini adalah fondasi mengapa peluang teoritis bekerja di dunia nyata.
- Gunakan frekuensi harapan untuk **perencanaan dan estimasi** di dunia nyata (quality control, asuransi, epidemiologi, dll).
- Jangan lupa: frekuensi harapan tidak harus bulat — 7,5 itu valid (kecuali soal minta pembulatan).
