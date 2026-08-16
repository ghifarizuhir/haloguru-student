---
source_slug: matematika-statistika-fase-e
part: 3
part_title: Ukuran Pemusatan Data
label: "Matematika - Statistika (Fase E) — Bahan Ajar · Bag. 3: Ukuran Pemusatan Data"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Statistika
difficulty: Mudah
---
# Ukuran Pemusatan Data

## Tujuan Bagian

Setelah bagian ini, kamu akan bisa:
- Memahami **perbedaan mendasar** antara mean, median, dan modus — kapan masing-masing cocok dipakai.
- Menghitung mean, median, modus untuk **data tunggal dan data berkelompok** dengan rumus yang tepat.
- Mengerti **kenapa median sering lebih jujur** daripada mean saat ada nilai ekstrem (outlier).
- Memilih ukuran pemusatan yang tepat untuk konteks yang berbeda (gaji, nilai ujian, ukuran baju favorit).

## Konsep Mendalam

Ukuran pemusatan adalah satu nilai yang dianggap **mewakili karakter umum** sekumpulan data. Bayangkan data nilai 5 siswa: 7, 8, 8, 8, 10. Guru ingin cepat tahu "nilai tipikal" siswa — tidak perlu sebutkan semua 5 nilai, cukup bilang "rata-ratanya 8,2" atau "mediannya 8" — pembaca langsung paham.

Ada tiga jenis utama ukuran pemusatan:

**Mean (rata-rata hitung)** adalah yang paling terkenal:
> **x̄ = (Σxᵢ) ÷ n**

Kelebihan: memperhitungkan **semua nilai**, mudah dihitung, bisa dipergunakan untuk perhitungan lanjut.

Kekurangan: **sangat terpengaruh nilai ekstrem**. Contoh: gaji 4 karyawan 10 juta, 12 juta, 11 juta, 13 juta. Mean = 11,5 juta — cukup mewakili. Tapi kalau ada direktur dengan gaji 500 juta, mean tiba-tiba jadi (10+12+11+13+500) ÷ 5 = 109,2 juta — sekarang mean 109,2 juta tidak mewakili karyawan biasa lagi, melainkan "terdistorsi" oleh satu nilai outlier.

**Median (nilai tengah)** adalah nilai yang persis di **posisi tengah** setelah data diurutkan.
- Jika **n ganjil**: median = data ke-((n+1)/2)
- Jika **n genap**: median = rata-rata dua data tengah

Kelebihan: **tidak terpengaruh nilai ekstrem**. Di contoh gaji di atas, median 4 orang tetap 11,5 juta; bahkan kalau direktur ada, median 5 orang = data ke-3 = 12 juta — tetap wajar.

Kekurangan: tidak memperhitungkan setiap nilai secara utuh; hanya melihat posisi.

**Modus** adalah nilai yang **paling sering muncul** (frekuensi terbanyak).

Kelebihan: cocok untuk data kategori (ukuran baju paling populer, warna mobil paling banyak dipilih); tidak terpengaruh outlier.

Kekurangan: data bisa tidak punya modus (semua nilai sama frekuensi), atau punya banyak modus (bimodal/multimodal).

Untuk **data berkelompok**, rumusnya sedikit berbeda karena kita tidak tahu nilai asli tiap data — hanya tahu "range" dan frekuensi tiap kelas.

## Contoh Bertingkat

**Mudah:** Hitung mean, median, modus dari data nilai: 6, 7, 8, 7, 9, 8, 8.

*Pembahasan:* 
Data terurut: 6, 7, 7, 8, 8, 8, 9 (n=7, ganjil)

**Mean**: x̄ = (6+7+7+8+8+8+9) ÷ 7 = 53 ÷ 7 ≈ **7,57**

**Median**: posisi = (7+1) ÷ 2 = 4 → data ke-4 = **8**

**Modus**: nilai 8 muncul 3 kali (paling sering) → **Modus = 8**

Interpretasi: siswa ini punya nilai tipikal 8 (median/modus), tapi rata-rata 7,57 sedikit lebih rendah karena ada nilai 6 (satu nilai rendah yang sedikit menarik mean ke bawah).

**Menengah:** Data gaji 6 karyawan (jutaan): 8, 9, 8, 10, 9, 50. Hitung mean, median, modus. Mana yang paling mewakili gaji "tipikal" karyawan?

*Pembahasan:*
Data terurut: 8, 8, 9, 9, 10, 50

**Mean**: x̄ = (8+8+9+9+10+50) ÷ 6 = 94 ÷ 6 ≈ **15,67 juta**

**Median**: n=6 (genap) → rata-rata data ke-3 dan ke-4 = (9+9) ÷ 2 = **9 juta**

**Modus**: nilai 8 dan 9 masing-masing muncul 2 kali → **Bimodal: 8 dan 9 juta**

Mana yang mewakili? **Median 9 juta paling jujur** untuk gaji tipikal. Mean 15,67 juta sangat menyesatkan karena satu outlier (direktur 50 juta). Modus 8–9 juta juga wajar.

**Menantang (HOTS):** Dari tabel distribusi frekuensi nilai ujian:

| Kelas | f | xᵢ |
| --- | --- | --- |
| 40–49 | 5 | 44,5 |
| 50–59 | 12 | 54,5 |
| 60–69 | 18 | 64,5 |
| 70–79 | 10 | 74,5 |
| 80–89 | 5 | 84,5 |

Hitung mean data berkelompok! Jelaskan mengapa hasil ini adalah **perkiraan**, bukan nilai eksak.

*Pembahasan:*

| xᵢ | f | fᵢ·xᵢ |
| --- | --- | --- |
| 44,5 | 5 | 222,5 |
| 54,5 | 12 | 654 |
| 64,5 | 18 | 1161 |
| 74,5 | 10 | 745 |
| 84,5 | 5 | 422,5 |
| **Total** | **50** | **3205** |

Mean = 3205 ÷ 50 = **64,1**

**Mengapa ini perkiraan, bukan eksak?** Karena kita tidak tahu nilai asli tiap data — hanya tahu ada 18 data di kelas 60–69. Yang sebenarnya bisa 60, 61, 62, ..., 69, dengan mean berbeda. Kita asumsikan semua 18 data itu = 64,5 (titik tengah), padahal kemungkinan tidak tepat. Mean 64,1 adalah perkiraan terbaik dengan informasi yang kita miliki.

## Miskonsepsi Umum

- ❌ "Mean selalu yang terbaik untuk mewakili data karena memperhitungkan semua nilai." → ✅ Mean tidak selalu terbaik jika ada outlier ekstrem. Contoh: gaji CEO + 9 karyawan biasa, mean menjadi sangat tinggi dan tidak mewakili. Median lebih jujur di kasus ini.

- ❌ "Median adalah nilai di tengah tabel, bukan perlu diurutkan dulu." → ✅ **Wajib diurutkan** dari kecil ke besar dulu, baru cari posisi tengah. Kalau tidak diurutkan, posisi tengah tidak punya arti.

- ❌ "Kalau data tidak ada yang berulang, berarti tidak ada modus." → ✅ Benar — itu disebut data "tidak bermodus" atau "amodus". Tapi jangan sampai keliru: jika semua nilai muncul 1 kali, maka semua adalah modus (tidak ada satu yang paling sering).

- ❌ "Untuk data berkelompok, mean dihitung dari batas kelas, bukan titik tengah." → ✅ Wajib dari titik tengah (xᵢ), bukan batas kelas. Titik tengah adalah wakil terbaik dari seluruh data dalam kelas itu.

## Koneksi & Aplikasi

Ukuran pemusatan ini adalah fondasi analisis yang lebih dalam. Di bagian berikutnya (ukuran letak, penyebaran), kita akan gunakan mean sebagai referensi untuk mengukur **seberapa jauh data menyimpang** dari pusatnya. Juga, ketika kita membandingkan dua kelompok data nanti, mean dan median akan jadi kriteria perbandingan utama.

Aplikasi nyata: media berita sering bilang "rata-rata gaji PNS", tapi sebetulnya mereka maksud **median gaji** (agar tidak terdistorsi oleh gaji pejabat tinggi). Kamu perlu curiga dan tanya: "itu mean atau median?"

## Latihan Mandiri

1. Data tinggi badan (cm) 8 siswa: 158, 162, 160, 165, 160, 155, 160, 168. Hitung mean, median, dan modus!

2. Seorang guru mengatakan "nilai rata-rata kelas ini 75". Tanpa data lengkap, apakah bisa disimpulkan sebagian besar siswa nilainya di sekitar 75? Mengapa atau mengapa tidak?

3. Dua kelas punya mean nilai sama, 80. Kelas A: 79, 80, 81; Kelas B: 50, 80, 110. Jelaskan perbedaan karakteristik kedua kelas, dan ukuran pemusatan mana yang lebih cocok untuk membedakan mereka.

4. Dari tabel distribusi frekuensi nilai (seperti contoh HOTS), apakah mean 64,1 bisa menjadi "nilai tipikal" yang menggunakan untuk mewakilkan kelas? Jelaskan kekurangan dan kelebihannya.

## Kunci Jawaban

1. Data terurut: 155, 158, 160, 160, 160, 162, 165, 168 (n=8, genap)
   - **Mean** = (155+158+160+160+160+162+165+168) ÷ 8 = 1288 ÷ 8 = **160,75 cm**
   - **Median** = (160+160) ÷ 2 = **160 cm** (data ke-4 dan ke-5)
   - **Modus** = **160 cm** (muncul 3 kali)

2. **Tidak bisa** disimpulkan langsung. Mean 75 bisa menjadi hasil akhir dari berbagai distribusi berbeda. Contoh: kelas A (60, 75, 90) mean 75; kelas B (74, 75, 76) mean 75. Kelas A sangat bervariasi, kelas B sangat seragam, tapi mean sama. **Perlu ukuran penyebaran** (simpangan baku) untuk tahu karakteristik sesungguhnya.

3. Kelas A: mean 80, nilai-nilai rapat (79, 80, 81) → **sangat merata/konsisten**. Kelas B: mean 80, nilai-nilai jauh tersebar (50, 80, 110) → **sangat beragam**. Ukuran pemusatan (mean) sama, tapi **ukuran penyebaran (simpangan baku)** akan sangat berbeda. Kalau hanya pakai mean, kedua kelas terlihat sama; kita perlu simpangan baku untuk bedakan.

4. Mean 64,1 **cukup mewakili kelas** karena sebagian besar data (18 dari 50 = 36%) berada di kelas 60–69, dekat dengan mean. Kelebihan: mudah dipahami dan bisa untuk perhitungan lanjut. Kekurangan: jika ada siswa dengan nilai sangat tinggi/rendah (outlier), mean bisa bergeser; juga mean 64,1 adalah perkiraan, bukan nilai asli.

## Rangkuman

- **Mean** (rata-rata hitung): memperhitungkan semua nilai, tapi peka terhadap outlier.
- **Median** (nilai tengah): tidak terpengaruh outlier, cocok untuk data dengan nilai ekstrem.
- **Modus** (nilai terbanyak): cocok untuk data kategori, tidak terpengaruh outlier.
- Untuk **data berkelompok**, gunakan titik tengah (xᵢ) sebagai wakil tiap kelas.
- **Mean saja tidak cukup** untuk memahami data — perlu juga melihat penyebaran dan distribusi.
