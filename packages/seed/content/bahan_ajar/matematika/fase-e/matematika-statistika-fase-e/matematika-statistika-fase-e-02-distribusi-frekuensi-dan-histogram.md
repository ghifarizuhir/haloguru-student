---
source_slug: matematika-statistika-fase-e
part: 2
part_title: Distribusi Frekuensi dan Histogram
label: "Matematika - Statistika (Fase E) — Bahan Ajar · Bag. 2: Distribusi Frekuensi dan Histogram"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Statistika
difficulty: Mudah
---
# Distribusi Frekuensi dan Histogram

## Tujuan Bagian

Setelah bagian ini, kamu akan bisa:
- Memahami **mengapa** data besar perlu dikelompokkan, bukan dibiarkan data tunggal.
- Membuat **tabel distribusi frekuensi** dengan kelas interval yang benar.
- Membedakan **histogram** (batang berhimpitan) dari diagram batang biasa.
- Membaca dan menginterpretasikan **poligon frekuensi** sebagai tampilan lain dari histogram.

## Konsep Mendalam

Bayangkan gurumu memberikan nilai ulangan 40 siswa. Nilai mereka beragam dari 35 sampai 95. Kalau kamu buat tabel dengan tiap nilai tunggal, tabelnya akan sangat panjang — mungkin 60 baris! — karena ada nilai yang tidak ada siswa yang dapat, ada yang hanya satu orang dapat, dll.

Solusinya: **kelompokkan nilai-nilai itu ke dalam "interval" atau "kelas"**. Misalnya kelas 35–44, 45–54, 55–64, dst. Cara ini disebut **distribusi frekuensi**.

Keuntungan distribusi frekuensi:
- **Data lebih ringkas** — dari 60 baris jadi mungkin hanya 6 kelas.
- **Pola distribusi langsung terlihat** — mana kelas yang paling banyak siswa, mana yang paling sedikit.
- Kita bisa **membuat histogram** yang jauh lebih informatif daripada 40 titik acakan.

Istilah penting yang perlu diingat:
- **Batas kelas bawah dan atas**: tepi angka tiap interval. Contoh: kelas 41–50, batas bawah 41, batas atas 50.
- **Tepi kelas**: batas kelas ± 0,5. Dipakai untuk histogram agar batang berhimpitan. Tepi bawah = batas bawah − 0,5; tepi atas = batas atas + 0,5.
- **Titik tengah (xᵢ)**: rata-rata batas bawah dan batas atas kelas. Untuk kelas 41–50, titik tengah = (41+50)/2 = 45,5. Ini wakil dari seluruh data di kelas itu.
- **Panjang kelas (p)**: lebar setiap interval. Untuk kelas 41–50 dan 51–60, panjang kelas = 10.
- **Frekuensi (f)**: berapa banyak data yang masuk ke kelas itu.
- **Frekuensi kumulatif (F)**: jumlah frekuensi dari kelas pertama sampai kelas yang ditinjau.

**Histogram** adalah diagram batang khusus untuk distribusi frekuensi — batangnya berhimpitan (tidak ada jarak di antara batang). Mengapa? Karena interval sudah berkesinambungan — dari 41–50 langsung lanjut 51–60, tidak ada celah.

**Poligon frekuensi** dibuat dengan menghubungkan **puncak tengah tiap batang histogram** (pada titik tengah kelas) dengan garis lurus. Poligon berguna untuk membandingkan dua distribusi dalam satu gambar — kalau histogramnya berhimpitan, jadi tidak bisa tumpuk dua histogram sekaligus.

## Contoh Bertingkat

**Mudah:** Dari 25 siswa, data tinggi badan (cm) dikumpulkan: 152, 155, 158, 160, 152, 155, 157, 159, 161, 152, 156, 158, 160, 162, 155, 157, 159, 161, 153, 156, 158, 160, 162, 154, 157.

Buatlah tabel distribusi frekuensi dengan kelas 150–154, 155–159, 160–164!

*Pembahasan:* Hitung berapa data di tiap kelas:
- Kelas 150–154: 150, 152, 152, 152, 153, 154 = **6 data**
- Kelas 155–159: 155, 155, 155, 156, 156, 157, 157, 157, 158, 158, 158, 159, 159 = **13 data**
- Kelas 160–164: 160, 160, 160, 161, 161, 162, 162 = **6 data**

Total: 6 + 13 + 6 = 25 ✓

Tabel distribusi frekuensi:

| Kelas Interval | Frekuensi (f) | Titik Tengah (xᵢ) |
| --- | --- | --- |
| 150–154 | 6 | 152 |
| 155–159 | 13 | 157 |
| 160–164 | 6 | 162 |

Panjang kelas: 154 − 150 + 1 = 5 (atau selisih batas bawah dua kelas berturut-turut: 155 − 150 = 5).

**Menengah:** Dari tabel di atas, tentukan tepi kelas, frekuensi kumulatif, dan jelaskan bagaimana histogram akan terlihat.

*Pembahasan:*

| Kelas Interval | Tepi Bawah | Tepi Atas | f | F |
| --- | --- | --- | --- | --- |
| 150–154 | 149,5 | 154,5 | 6 | 6 |
| 155–159 | 154,5 | 159,5 | 13 | 19 |
| 160–164 | 159,5 | 164,5 | 6 | 25 |

Histogram akan menunjukkan **3 batang berhimpitan** (tanpa jarak), dengan sumbu mendatar dari 149,5 sampai 164,5 (tepi kelas). Batang tengah (155–159) akan terlihat **paling tinggi** (f=13), sedangkan batang kiri dan kanan sama tinggi (f=6). Ini menunjukkan **distribusi data "mound-shaped"** — puncak di tengah.

**Menantang (HOTS):** Seorang guru ingin membuat distribusi frekuensi dari 50 nilai siswa. Nilai terendah 31, tertinggi 98. Guru memilih kelas: 30–39, 40–49, 50–59, 60–69, 70–79, 80–89, 90–99. Jelaskan apakah pemilihan kelas sudah tepat, dan kalau tidak, perbaiki!

*Pembahasan:* Pemilihan sudah **benar**. Mari kita periksa:
- Semua kelas punya panjang sama: 10 (selisih batas bawah = 40−30, 50−40, dst).
- Tidak ada overlap: kelas 30–39 tidak bertumbukan dengan 40–49 (39 ≠ 40).
- Semua data masuk: nilai 31 masuk 30–39, nilai 98 masuk 90–99.

Jika guru had memilih kelas 30–40, 40–50, 50–60, dst, itu akan **salah** karena nilai 40 bisa masuk ke dua kelas (30–40 dan 40–50). Jadi aturannya adalah: **gunakan batas atas yang tidak sama dengan batas bawah kelas berikutnya**, atau pakai notasi 30–<40, 40–<50 untuk menghindari ambiguitas.

## Miskonsepsi Umum

- ❌ "Histogram sama dengan diagram batang; sama-sama batang yang tingginya menunjukkan frekuensi." → ✅ Histogram adalah **batang berhimpitan** untuk data berkelanjutan (interval), sedangkan diagram batang biasa untuk kategori diskrit. Histogram menunjukkan distribusi, bukan sekadar perbandingan nilai.

- ❌ "Panjang kelas boleh berbeda asal jumlah data di tiap kelas merata." → ✅ Panjang kelas **wajib sama** agar histogram bisa dibaca dengan benar. Jika berbeda, tinggi batang tidak proporsional lagi dengan frekuensi — pembaca akan keliru.

- ❌ "Tepi kelas dihitung dari batas kelas tanpa tambahan 0,5." → ✅ Tepi kelas adalah batas kelas ± 0,5, bukan batas kelas itu sendiri. Contoh: kelas 50–59 punya tepi bawah 49,5 (bukan 50) dan tepi atas 59,5 (bukan 59). Ini agar batang histogram berhimpitan sempurna.

## Koneksi & Aplikasi

Distribusi frekuensi dan histogram adalah **jembatan** antara data mentah dan analisis statistik. Di bagian berikutnya (ukuran pemusatan), kita akan menghitung mean, median, modus **dari tabel distribusi frekuensi** — bukan lagi dari data tunggal. Histogram membuat pola distribusi terlihat jelas: apakah data menumpuk di tengah (distribusi normal) atau ke salah satu sisi (skewed)?

Contoh nyata: lab kesehatan membuat distribusi tinggi badan siswa kelas 10 — hasilnya berbentuk "lonceng" (normal). Tapi distribusi nilai terendah di kelas (mungkin dari kuis yang terlalu sulit) akan **miring ke kanan** — puncaknya di nilai rendah.

## Latihan Mandiri

1. Dari 20 data nilai ujian: 42, 48, 52, 45, 47, 51, 53, 46, 54, 49, 50, 44, 55, 52, 48, 50, 46, 53, 49, 51. Buatlah distribusi frekuensi dengan kelas 40–44, 45–49, 50–54, 55–59!

2. Dari tabel distribusi frekuensi di soal 1, tentukan tepi kelas dan frekuensi kumulatif!

3. Histogram apa yang akan terbentuk dari distribusi di soal 1? Jelaskan bentuk distribusinya (normal, miring kiri, miring kanan)!

4. Kenapa panjang kelas harus sama untuk semua interval? Berikan contoh apa yang terjadi jika panjang kelas berbeda!

5. Dari distribusi soal 1, buatlah poligon frekuensi! Apa perbedaan informasi yang bisa didapat dari poligon vs histogram?


## Kunci Jawaban

1. Tabel distribusi frekuensi:

| Kelas Interval | Frekuensi (f) | Titik Tengah (xᵢ) |
| --- | --- | --- |
| 40–44 | 2 | 42 |
| 45–49 | 8 | 47 |
| 50–54 | 8 | 52 |
| 55–59 | 2 | 57 |

Total: 2 + 8 + 8 + 2 = 20 ✓

2. Tepi kelas dan frekuensi kumulatif:

| Kelas | Tepi Bawah | Tepi Atas | f | F |
| --- | --- | --- | --- | --- |
| 40–44 | 39,5 | 44,5 | 2 | 2 |
| 45–49 | 44,5 | 49,5 | 8 | 10 |
| 50–54 | 49,5 | 54,5 | 8 | 18 |
| 55–59 | 54,5 | 59,5 | 2 | 20 |

3. Histogram akan menunjukkan **bentuk "lonceng" (normal)** — puncaknya di tengah (kelas 45–49 dan 50–54 sama tingginya dengan f=8), dan menurun ke kedua sisi (kelas 40–44 dan 55–59 hanya f=2). Distribusi **simetris** atau **mendekati normal**.

4. Jika panjang kelas berbeda, histogram akan **menyesatkan**. Contoh: jika kelas 40–49 (lebar 10) punya 10 data, dan kelas 50–54 (lebar 5) punya 8 data, batang kelas 40–49 terlihat **jauh lebih tinggi** — padahal "kepadatan" data (data per unit lebar) sebenarnya sama (10/10=1 vs 8/5=1,6 — kelas 50-54 lebih padat!). Pembaca akan pikir kelas 40–49 jauh lebih besar, padahal dari segi kepadatan, kelas 50-54 lebih padat. **Panjang kelas harus sama** agar tinggi batang proporsional dengan frekuensi.

5. **Poligon frekuensi:** Hubungkan titik tengah tiap kelas pada tinggi frekuensinya: (42,2), (47,8), (52,8), (57,2), lalu tutup ke sumbu-x di 37 dan 62. **Perbedaan:** Histogram menunjukkan distribusi dengan batang, memudahkan melihat bentuk. Poligon memudahkan **membandingkan dua distribusi** — kita bisa menumpuk dua poligon berbeda dalam satu grafik (misal distribusi nilai kelas A dan B). Poligon juga menunjukkan "kelancaran" distribusi lebih baik.

6. **Soal HOTS:** (a) Ada **kesalahan overlap** — kelas 17–25 dan 25–35 bertumpuk di nilai 25. Usia 25 bisa masuk ke kelas mana? Gunakan notasi 17–<25 (17-24), 25–<35 (25-34), dst atau tepi kelas 16,5–24,5; 24,5–34,5; dst. (b) Koreksi: pisahkan tepi kelas. Jika tepi menggunakan 16,5–24,5; 24,5–34,5: responden usia 25 pindah dari kelas 17–25 ke kelas 25–35 → 17–25 menjadi 7 orang (12−5); 25–35 menjadi 20 (15+5). Responden usia 45 pindah dari kelas 45–55 ke kelas 35–45 → 35–45 menjadi 13 (10+3); 45–55 menjadi 5 (8−3). Frekuensi baru: 17–<25: 7, 25–<35: 20, 35–<45: 13, 45–<55: 5, 55–<65: 5. (c) Histogram sebelum koreksi akan menampilkan batang yang salah — batang 25–35 terlalu pendek (15 seharusnya 20) dan 45–55 terlalu tinggi (8 seharusnya 5). Bentuk distribusi yang terlihat berbeda dari yang sebenarnya.

## Rangkuman

- **Distribusi frekuensi** adalah cara mengelompokkan data mentah ke dalam kelas interval agar lebih ringkas dan pola distribusi langsung terlihat. Dari puluhan baris data menjadi 5-10 kelas.
- **Istilah penting:** (1) Batas kelas — nilai ujung interval (40-44). (2) Tepi kelas — batas ± 0,5 untuk histogram (39,5-44,5). (3) Titik tengah (xᵢ) — wakil kelas, untuk perhitungan mean. (4) Panjang kelas (p) — lebar interval. (5) Frekuensi (f) — jumlah data per kelas. (6) Frekuensi kumulatif (F) — jumlah frekuensi dari kelas pertama hingga kelas tersebut.
- **Histogram:** Diagram batang berhimpitan (tanpa jarak antar batang) khusus untuk distribusi frekuensi. Sumbu-x menggunakan tepi kelas, sumbu-y menggunakan frekuensi.
- **Poligon frekuensi:** Garis yang menghubungkan titik-titik tengah tiap batang histogram pada tinggi frekuensinya. Berguna untuk membandingkan dua distribusi dalam satu grafik.
- **Aturan penting:** (1) Panjang kelas **wajib sama** untuk semua interval. (2) Batas kelas **tidak boleh overlap** (40-44 lalu 45-49, bukan 40-45 lalu 45-50). (3) Jumlah kelas ideal: 5-10 kelas (terlalu sedikit → informasi hilang, terlalu banyak → tidak ringkas).
