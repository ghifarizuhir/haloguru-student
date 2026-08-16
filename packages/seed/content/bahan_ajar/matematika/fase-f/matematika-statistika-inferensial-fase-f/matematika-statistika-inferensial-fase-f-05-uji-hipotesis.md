---
source_slug: matematika-statistika-inferensial-fase-f
part: 5
part_title: "Uji Hipotesis"
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar · Bag. 5: Uji Hipotesis"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Uji Hipotesis

## Tujuan Bagian

Kita sudah belajar menaksir parameter. Sekarang waktunya menguji klaim. Sebuah perusahaan mengklaim produknya punya berat tertentu — benarkah? Sebuah obat diklaim efektif — buktinya cukup? Uji hipotesis menjawab ini secara matematis. Setelah selesai, kamu bakal bisa:
- Merumuskan H0 dan H1 dengan benar untuk suatu klaim.
- Menghitung statistik uji z dan membandingkannya dengan daerah kritis.
- Menarik kesimpulan: tolak atau gagal menolak H0 — dan paham kenapa kita tidak pernah "menerima H0".
- Membedakan uji satu arah (kanan/kiri) dan dua arah.
- Menjelaskan kesalahan Tipe I dan Tipe II dalam konteks nyata.

## Konsep Mendalam: Seperti Pengadilan

Bayangkan pengadilan. Terdakwa dituduh melakukan kejahatan. Asumsinya: "tidak bersalah sampai terbukti bersalah." Jaksa harus menyajikan bukti cukup kuat untuk meyakinkan hakim.

Uji hipotesis bekerja persis seperti ini:
- **H0 (Hipotesis Nol):** "terdakwa tidak bersalah" — status quo, default. Tidak akan ditolak tanpa bukti kuat.
- **H1 (Hipotesis Alternatif):** "terdakwa bersalah" — yang ingin dibuktikan jaksa.
- **Bukti:** data sampel
- **Standar bukti:** "beyond reasonable doubt" — dalam statistik diukur dengan taraf signifikansi (alpha), biasanya 0,05 atau 0,01.

Jika bukti cukup kuat (data sampel sangat tidak mungkin terjadi jika H0 benar), kita **tolak H0** dan simpulkan H1 didukung. Jika bukti tidak cukup, kita **gagal menolak H0**.

Kenapa "gagal menolak" bukan "menerima"? Karena dalam pengadilan, "tidak terbukti bersalah" bukan "terbukti tidak bersalah". Mungkin terdakwa bersalah tapi bukti belum cukup. Sama dalam statistik: H0 mungkin salah, tapi sampel belum cukup besar atau variabilitas terlalu tinggi.

**Kesalahan Tipe I dan Tipe II:**
- **Tipe I (alpha):** Menolak H0 padahal H0 benar. Pengadilan: menghukum orang tak bersalah.
- **Tipe II (beta):** Gagal menolak H0 padahal H1 benar. Pengadilan: membebaskan orang bersalah.

Kita bisa mengecilkan alpha (pakai 0,01), tapi ini memperbesar beta. Tradeoff lagi.

## Contoh Bertingkat

**Contoh 1 (Mudah): Uji Dua Arah -- Berat Kemasan**

Soal: Pabrik klaim rata-rata berat keripik per kemasan 200 gram, sigma = 5 gram. QC uji n = 40 kemasan, x = 198,2 gram. Alpha = 0,05 (uji dua arah), apakah klaim bisa diterima?

Pembahasan:
**Langkah 1:** Rumuskan hipotesis.
H0: mu = 200 (klaim pabrik benar)
H1: mu != 200 (klaim pabrik salah)

**Langkah 2:** Taraf signifikansi dan daerah kritis.
Alpha = 0,05, uji dua arah, z kritis = +-1,96.

**Langkah 3:** Hitung statistik uji.
Galat baku = sigma/akar(n) = 5/akar(40) = 5/6,325 = 0,791
z = (x - mu0) / (sigma/akar(n)) = (198,2 - 200) / 0,791 = -1,8 / 0,791 = -2,28

**Langkah 4:** Bandingkan dan simpulkan.
z = -2,28 < -1,96 (jatuh di daerah kritis).

**Kesimpulan: Tolak H0.** Pada alpha = 5%, terdapat cukup bukti bahwa rata-rata berat kemasan berbeda dari 200 gram. Klaim pabrik tidak didukung data sampel.

**Contoh 2 (Menengah): Uji Satu Arah -- Obat Baru**

Soal: Sebuah obat diklaim menurunkan tekanan darah lebih dari 10 mmHg. Sigma = 8 mmHg. Diuji pada n = 25 pasien, diperoleh rata-rata penurunan x = 13,2 mmHg. Uji klaim ini pada alpha = 0,05 (uji satu arah kanan).

Pembahasan:
H0: mu = 10 (penurunan tidak lebih dari 10)
H1: mu > 10 (penurunan lebih dari 10 -- sesuai klaim)

Galat baku = 8/akar(25) = 8/5 = 1,6
z = (13,2 - 10) / 1,6 = 3,2 / 1,6 = 2,0

Daerah kritis (alpha = 0,05, satu arah kanan): z > 1,645.
z = 2,0 > 1,645 (jatuh di daerah kritis).

**Kesimpulan: Tolak H0.** Terbukti obat menurunkan tekanan darah lebih dari 10 mmHg. Klaim didukung data.

Perhatikan: contoh ini berbeda dengan Contoh 1. Di sini kita hanya peduli apakah penurunan LEBIH dari 10, bukan "berbeda". Inilah gunanya uji satu arah.

**Contoh 3 (Menantang/HOTS): Mendesain Eksperimen -- Kekuatan Uji**

Soal: Seorang peneliti ingin menguji klaim bahwa rata-rata IQ mahasiswa jurusan fisika lebih dari 110. Dari studi sebelumnya, sigma IQ = 15. Ia merencanakan sampel n = 30 dan alpha = 0,05 (satu arah kanan).

(a) Jika mu yang sebenarnya = 115 (H1 benar),berapa peluang peneliti berhasil menolak H0? Ini disebut **kekuatan uji (power)**.
(b) Jika ia hanya punya dana untuk n = 15, bagaimana kekuatan ujinya?
(c) Kesimpulan apa tentang hubungan antara n dan kekuatan uji?

Pembahasan:
(a) Pertama hitung batas penolakan: z > 1,645 berarti x > 110 + 1,645(15/akar(30)) = 110 + 1,645(2,739) = 110 + 4,50 = 114,5.

Jadi H0 ditolak jika x > 114,5. Jika mu sebenarnya = 115:
z(aktual) = (114,5 - 115) / 2,739 = -0,5 / 2,739 = -0,18

Peluang x > 114,5 jika mu = 115:
P(Z > -0,18) = 0,5714

Kekuatan uji = **57%**. Artinya dengan n = 30, peneliti punya 57% kemungkinan mendeteksi bahwa mu = 115 (berbeda dari 110). Ini lumayan, tapi masih ada 43% kemungkinan gagal mendeteksi (Tipe II).

(b) Untuk n = 15. Galat baku = 15/akar(15) = 15/3,873 = 3,873.
Batas penolakan: x > 110 + 1,645(3,873) = 110 + 6,37 = 116,37.

Jika mu = 115: z(aktual) = (116,37 - 115) / 3,873 = 1,37 / 3,873 = 0,354
Kekuatan = P(Z > 0,354) = 0,3619 = **36%**

Dengan n = 15, hanya 36% kemungkinan mendeteksi efek yang sama. Jauh lebih lemah.

(c) **Kesimpulan:** semakin besar n, semakin besar kekuatan uji (semakin mampu mendeteksi efek yang nyata). Inilah kenapa eksperimen dengan sampel kecil sering gagal menemukan efek yang sebenarnya ada -- kekuatannya terlalu rendah. Perencanaan ukuran sampel adalah langkah kritis dalam desain penelitian.

## Miskonsepsi Umum

- ❌ "p-value adalah probabilitas bahwa H0 benar." → ✅ p-value adalah probabilitas mengamati data seekstrem (atau lebih ekstrem) dari data yang diamati, dengan asumsi H0 benar. Nilai p yang kecil berarti data tidak cocok dengan H0, bukan berarti H0 pasti salah.
- ❌ "Alpha = 0,05 berarti 5% data akan salah." → ✅ Alpha adalah probabilitas Tipe I: menolak H0 yang benar. Jika kita melakukan 100 uji dengan H0 benar pada semuanya, kita akan menolak 5 di antaranya secara keliru.
- ❌ "Jika p > 0,05, berarti H0 benar." → ✅ p > 0,05 berarti "tidak cukup bukti menolak H0", bukan "H0 terbukti benar". Mungkin efeknya benar-benar ada tapi sampel terlalu kecil untuk mendeteksinya.
- ❌ "Statistik uji z yang besar berarti efeknya besar secara praktis." → ✅ z besar bisa disebabkan oleh sampel besar, bukan efek besar. Efek yang sangat kecil bisa menghasilkan z sangat besar jika n sangat besar. Signifikansi statistik tidak sama dengan signifikansi praktis.

## Koneksi & Aplikasi

**Koneksi ke subtopik lain:** Uji hipotesis adalah puncak dari seluruh bab. Ia menggunakan **distribusi sampling** (part 2-3) dan **interval kepercayaan** (part 4). Bahkan ada hubungan langsung: interval kepercayaan 95% yang tidak memuat mu0 berarti H0 ditolak pada alpha = 5%.

**Aplikasi dunia nyata:**
- **Penelitian medis (RCT):** Uji klinis acak menggunakan uji hipotesis untuk menentukan apakah obat baru lebih efektif dari plasebo. "p < 0,05" adalah standar emas untuk klaim efektivitas.
- **Quality control:** Pabrik menggunakan uji hipotesis setiap hari. Contoh: setiap jam diambil 5 produk dari jalur produksi. Jika x melenceng terlalu jauh dari target, proses dihentikan dan disetel ulang.
- **Ilmu data & A/B testing:** Startup menggunakan uji hipotesis untuk membandingkan dua versi website. "Apakah versi B meningkatkan konversi?" dijawab dengan uji hipotesis.

## Latihan Mandiri

1. Sebuah perusahaan klaim rata-rata umur baterai 500 jam, sigma = 20 jam. Sampel n = 36 baterai menghasilkan x = 492 jam. Uji klaim pada alpha = 0,05 (uji dua arah). Tolak atau gagal tolak H0?
2. Apa perbedaan esensial antara uji satu arah dan dua arah? Kapan masing-masing digunakan?
3. Jelaskan hubungan antara interval kepercayaan 95% dan uji hipotesis pada alpha = 0,05! Berikan contoh numerik!
4. (HOTS) Sebuah studi melaporkan "p = 0,04" untuk efek suatu obat, dengan n = 20. Studi lain melaporkan "p = 0,04" untuk efek yang sama, dengan n = 200. Studi mana yang memberikan bukti lebih kuat? Jelaskan mengapa p-value saja tidak cukup untuk menilai kekuatan bukti!

## Kunci Jawaban

1. Galat baku = 20/6 = 3,33. z = (492 - 500)/3,33 = -2,4. z kritis = +-1,96. -2,4 < -1,96, jadi **Tolak H0**. Rata-rata umur baterai berbeda dari klaim.
2. Uji dua arah: H1: mu != mu0 — mendeteksi perbedaan ke arah mana pun. Uji satu arah: H1: mu > mu0 atau mu < mu0 — mendeteksi perbedaan ke satu arah spesifik. Uji satu arah digunakan jika arah perbedaan sudah diprediksi sebelumnya (bukan setelah lihat data).
3. Interval kepercayaan 95% yang tidak memuat mu0 akan menghasilkan penolakan H0 pada alpha = 0,05. Contoh: dari data, interval untuk mu = (485, 499). Mu0 = 500 tidak ada dalam interval. Maka tolak H0. Kedua metode selalu konsisten.
4. p-value yang sama (0,04) jangan disamakan dengan kekuatan bukti yang sama. Studi n = 200 lebih meyakinkan karena: (a) interval kepercayaan lebih sempit (estimasi efek lebih presisi), (b) lebih kecil kemungkinan hasil positif palsu karena sampel kecil rentan terhadap outlier. p-value hanya satu aspek — ukuran efek dan presisi juga penting. Inilah kenapa laporan penelitian yang baik menyertakan selain p-value juga interval kepercayaan.

## Rangkuman

- **Uji hipotesis** adalah prosedur untuk memutuskan apakah data sampel mendukung suatu klaim tentang populasi — analog dengan sistem pengadilan.
- **Langkah:** (1) rumuskan H0 dan H1, (2) tentukan alpha dan daerah kritis, (3) hitung statistik uji z, (4) bandingkan, (5) simpulkan.
- **Kesalahan Tipe I** (alpha): menolak H0 yang benar. **Tipe II** (beta): gagal menolak H0 yang salah. Keduanya tradeoff.
- **p-value** adalah probabilitas data seekstrem observasi jika H0 benar. Bukan probabilitas H0 benar.
- **Signifikansi statistik (p < alpha) tidak sama dengan signifikansi praktis** — efek kecil bisa signifikan dengan sampel besar, dan efek besar bisa tidak signifikan dengan sampel kecil.
- Uji hipotesis adalah alat, bukan jawaban final. Interpretasi konteks, desain penelitian, dan ukuran efek sama pentingnya dengan p-value.
