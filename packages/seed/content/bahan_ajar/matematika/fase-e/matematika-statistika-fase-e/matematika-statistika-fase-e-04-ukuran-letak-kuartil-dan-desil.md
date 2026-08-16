---
source_slug: matematika-statistika-fase-e
part: 4
part_title: Ukuran Letak - Kuartil dan Desil
label: "Matematika - Statistika (Fase E) — Bahan Ajar · Bag. 4: Ukuran Letak - Kuartil dan Desil"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Statistika
difficulty: Mudah
---
# Ukuran Letak - Kuartil dan Desil

## Tujuan Bagian

Setelah bagian ini, kamu akan bisa:
- Memahami **konsep pembagian data** menjadi 4 bagian (kuartil) atau 10 bagian (desil).
- Menentukan **letak dan nilai kuartil & desil** dari data terurut.
- Menghitung **jangkauan antarkuartil (JAK)** dan menggunakannya untuk mendeteksi outlier.
- Membedakan **kuartil, desil, dan persentil** secara konseptual.

## Konsep Mendalam

Bayangkan 100 calon mahasiswa mengikuti ujian masuk. Hasilnya diumumkan bukan hanya "siapa lolos", tapi juga "kamu masuk ke persentil ke-80", artinya kamu lebih baik dari 80% peserta. Atau "nilai ujian kamu berada di kuartil atas" — berarti kamu termasuk 25% terbaik. Itulah **ukuran letak** — bukan "berapa nilainya", tapi "di posisi mana dalam urutan seluruh peserta".

**Kuartil** membagi data terurut menjadi **4 bagian sama banyak** (masing-masing 25%):
- **Q₁** (kuartil bawah): 25% data berada di bawahnya; 75% di atasnya.
- **Q₂** (kuartil tengah) = Median: 50% data di bawah, 50% di atas.
- **Q₃** (kuartil atas): 75% data di bawahnya; 25% di atasnya.

Cara mencari letak kuartil untuk data tunggal:
> **Letak Qᵢ = posisi ke- i(n+1)/4**

Contoh: jika n=100, letak Q₁ = 1×(100+1)/4 = 25,25 → data ke-25 atau antara ke-25 dan ke-26.

**Desil** membagi data menjadi **10 bagian sama banyak** (masing-masing 10%):
- D₁, D₂, ..., D₉
- D₅ = Median (sama dengan Q₂)

Cara mencari letak desil:
> **Letak Dᵢ = posisi ke- i(n+1)/10**

Contoh: jika n=100, letak D₇ = 7×(100+1)/10 = 70,7 → di antara data ke-70 dan ke-71.

**Jangkauan antarkuartil (JAK)** adalah selisih antara Q₃ dan Q₁:
> **JAK = Q₃ − Q₁**

JAK menunjukkan seberapa **luas 50% data tengah** berada. Data yang berada di luar rentang tertentu dianggap **outlier**:
- **Outlier bawah**: data < Q₁ − 1,5×JAK
- **Outlier atas**: data > Q₃ + 1,5×JAK

Contoh: Q₁ = 40, Q₃ = 60, JAK = 20.
- Batas bawah outlier = 40 − 1,5×20 = 40 − 30 = 10
- Batas atas outlier = 60 + 1,5×20 = 60 + 30 = 90

Jadi data < 10 atau > 90 dianggap outlier — nilai yang jauh berbeda dari kebanyakan data.

## Contoh Bertingkat

**Mudah:** Data terurut: 3, 5, 7, 9, 11, 13, 15, 17, 19, 21 (n=10). Tentukan Q₁, Q₂, Q₃!

*Pembahasan:*
- Letak Q₁ = 1×(10+1)/4 = 2,75 → antara data ke-2 (5) dan ke-3 (7) → Q₁ = 5 + 0,75×(7−5) = 5 + 1,5 = **6,5**
- Letak Q₂ = 2×(10+1)/4 = 5,5 → antara data ke-5 (11) dan ke-6 (13) → Q₂ = 11 + 0,5×(13−11) = 11 + 1 = **12** (median)
- Letak Q₃ = 3×(10+1)/4 = 8,25 → antara data ke-8 (17) dan ke-9 (19) → Q₃ = 17 + 0,25×(19−17) = 17 + 0,5 = **17,5**

Jangkauan antarkuartil: JAK = 17,5 − 6,5 = **11**

**Menengah:** Dari data di atas, tentukan D₂ dan D₈! Jelaskan artinya!

*Pembahasan:*
- Letak D₂ = 2×(10+1)/10 = 2,2 → antara data ke-2 (5) dan ke-3 (7) → D₂ = 5 + 0,2×(7−5) = 5 + 0,4 = **5,4**
  Artinya: **20% data berada di bawah 5,4**, atau **80% data berada di atas 5,4**.

- Letak D₈ = 8×(10+1)/10 = 8,8 → antara data ke-8 (17) dan ke-9 (19) → D₈ = 17 + 0,8×(19−17) = 17 + 1,6 = **18,6**
  Artinya: **80% data berada di bawah 18,6**, atau **20% data berada di atas 18,6** (skornya atas teratas).

**Menantang (HOTS):** Skor tes IQ 15 siswa: 85, 88, 90, 92, 95, 98, 100, 102, 105, 108, 110, 112, 115, 118, 140. Tentukan Q₁, Q₃, JAK, dan identifikasi outlier!

*Pembahasan:*
n = 15 (ganjil)

- Letak Q₁ = 1×(15+1)/4 = 4 → data ke-4 = **92**
- Letak Q₃ = 3×(15+1)/4 = 12 → data ke-12 = **112**
- JAK = 112 − 92 = **20**

Deteksi outlier:
- Batas bawah = 92 − 1,5×20 = 92 − 30 = **62**
- Batas atas = 112 + 1,5×20 = 112 + 30 = **142**

Data outlier: nilai < 62 atau > 142. Dari data kita, ada **140 kurang dari batas atas 142**, jadi tidak outlier. Tapi **140 sangat dekat batas** — itu nilai "ekstrem tapi masih masuk". Kalau ada siswa dengan IQ 145, baru terdeteksi outlier.

Kesimpulan: Mayoritas siswa punya IQ antara 92–112 (Q₁–Q₃); satu siswa (140) luar biasa berbeda (ekstrem tapi toleransi masih ada).

## Miskonsepsi Umum

- ❌ "Kuartil adalah nilai yang tepat, bukan bisa di antara dua data." → ✅ Jika letak kuartil jatuh di antara dua data (desimal), maka kuartil adalah **interpolasi linear** antara kedua data itu. Contoh: letak Q₁ = 2,5 berarti Q₁ = (data ke-2 + data ke-3) ÷ 2.

- ❌ "JAK = Q₃ − Q₁ menunjukkan data terkecil sampai terbesar." → ✅ JAK hanya menunjukkan **50% data tengah** (dari Q₁ ke Q₃). Data di bawah Q₁ atau di atas Q₃ tidak masuk hitungan JAK.

- ❌ "Semua data di atas Q₃ + 1,5×JAK adalah outlier, dan harus dihapus dari analisis." → ✅ Outlier adalah data ekstrem yang perlu **investigasi lebih lanjut** — mungkin kesalahan input, mungkin data valid yang benar-benar unik. **Jangan langsung dihapus** — analisis dulu konteksnya.

- ❌ "Persentil sama dengan kuartil; D₅ sama dengan P₅₀." → ✅ Tidak sama caranya. Persentil membagi 100 bagian, desil membagi 10 bagian. D₅ = P₅₀ hanya **kebetulan di tengah**; D₃ ≠ P₃ (D₃ = P₃₀, bukan P₃).

## Koneksi & Aplikasi

**Koneksi ke topik lain:** Ukuran letak adalah jembatan ke ukuran penyebaran (Bagian 5) — JAK digunakan untuk mendeteksi outlier. Di Bagian 6 (membandingkan dua kelompok), kuartil membantu membandingkan distribusi dua kelompok data. Box plot (diagram kotak-garis) menggunakan Q₁, Q₂, Q₃, dan outlier untuk visualisasi distribusi.

Ukuran letak ini adalah alat untuk **posisi relatif** dalam data. Saat kamu lihat "persentil ke-90 penghasilan Indonesia adalah X juta", artinya 90% penduduk berpenghasilan di bawah X juta. Di analisis penyebaran data nanti, JAK akan membantu kita **mendeteksi dan menangani outlier** sebelum menghitung mean dan simpangan baku.

**Aplikasi dunia nyata:**
- **Pendidikan:** Nilai ujian nasional dilaporkan dalam persentil — "kamu berada di persentil ke-85" artinya lebih baik dari 85% peserta. Ini lebih informatif daripada nilai mentah.
- **Kesehatan:** Grafik pertumbuhan bayi menggunakan persentil. Bayi di persentil ke-25 berarti 25% bayi seusianya lebih ringan/pendek. Persentil <5 atau >95 perlu investigasi.
- **Keuangan:** Bank menggunakan kuartil untuk menilai profil risiko kredit — nasabah di kuartil bawah (Q₁) adalah kredit berisiko tinggi; nasabah di kuartil atas (Q₃) adalah kredit aman.
- **Ekonomi:** "Persentil ke-10 pendapatan" adalah batas kemiskinan relatif. "Persentil ke-90" menunjukkan kelompok terkaya. Rasio P90/P10 mengukur ketimpangan pendapatan.

**Box plot (diagram kotak-garis):** Visualisasi yang menggunakan Q₁, Q₂ (median), Q₃, dan outlier. Bentuk box plot menunjukkan: simetri distribusi (jika median di tengah box), kemiringan (jika median condong ke salah satu sisi), dan keberadaan outlier (titik di luar whisker). Box plot sangat berguna untuk membandingkan distribusi beberapa kelompok data sekaligus.

## Latihan Mandiri

1. Data 12 nilai siswa: 65, 70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95. Tentukan Q₁, Q₂ (median), Q₃, dan JAK!

2. Dari data di soal 1, tentukan outlier bawah dan atas!

3. Data 20 siswa: 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88. Tentukan D₃ dan D₇!

4. Interpretasikan: "Nilai siswa Andi berada di D₈ ujian nasional." Apa artinya untuk Andi?

## Kunci Jawaban

1. n = 12
   - Letak Q₁ = 1×(12+1)/4 = 3,25 → antara data ke-3 (72) dan ke-4 (75) → Q₁ = 72 + 0,25×(75−72) = 72,75 ≈ **72,75**
   - Letak Q₂ = 2×(12+1)/4 = 6,5 → antara data ke-6 (80) dan ke-7 (82) → Q₂ = (80+82)/2 = **81**
   - Letak Q₃ = 3×(12+1)/4 = 9,75 → antara data ke-9 (88) dan ke-10 (90) → Q₃ = 88 + 0,75×(90−88) = 89,5 ≈ **89,5**
   - JAK = 89,5 − 72,75 = **16,75**

2. Batas bawah outlier = 72,75 − 1,5×16,75 = 72,75 − 25,125 = **47,625**; Batas atas outlier = 89,5 + 1,5×16,75 = 89,5 + 25,125 = **114,625**. Dari data 65–95, **tidak ada outlier** (semua berada dalam batas 47,625–114,625).

3. n = 20
   - Letak D₃ = 3×(20+1)/10 = 6,3 → antara data ke-6 (60) dan ke-7 (62) → D₃ = 60 + 0,3×(62−60) = 60 + 0,6 = **60,6**
   - Letak D₇ = 7×(20+1)/10 = 14,7 → antara data ke-14 (76) dan ke-15 (78) → D₇ = 76 + 0,7×(78−76) = 76 + 1,4 = **77,4**

4. D₈ berarti nilai Andi berada di desil ke-8 → **80% siswa lain memiliki nilai di bawah Andi**, atau **Andi termasuk 20% siswa dengan nilai tertinggi** (top 20%). Andi prestasi bagus!

## Rangkuman

- **Kuartil** membagi data menjadi 4 bagian sama banyak (25%, 50%, 75%, 100%).
- **Desil** membagi data menjadi 10 bagian sama banyak (10%, 20%, ..., 100%).
- **JAK = Q₃ − Q₁** menunjukkan lebar 50% data tengah.
- **Outlier** adalah data yang jauh melampaui Q₁ − 1,5×JAK atau Q₃ + 1,5×JAK — perlu investigasi lebih lanjut.
- Letak kuartil/desil bisa jatuh di antara dua data → gunakan interpolasi linear.
