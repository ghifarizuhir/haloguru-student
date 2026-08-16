---
source_slug: matematika-statistika-fase-e
part: 5
part_title: Ukuran Penyebaran Data
label: "Matematika - Statistika (Fase E) — Bahan Ajar · Bag. 5: Ukuran Penyebaran Data"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Statistika
difficulty: Mudah
---
# Ukuran Penyebaran Data

## Tujuan Bagian

Setelah bagian ini, kamu akan bisa:
- Memahami **mengapa ukuran penyebaran penting** — sama-sama mean 80 bisa berarti sangat berbeda.
- Menghitung **jangkauan (range), simpangan rata-rata, ragam, dan simpangan baku**.
- Menginterpretasikan **simpangan baku sebagai "rata-rata jarak data dari mean"**.
- Membandingkan **konsistensi dua kelompok data** berdasarkan simpangan baku.

## Konsep Mendalam

Dua kelas punya mean nilai **sama persis 80**, tapi:
- **Kelas A**: 78, 79, 80, 80, 81, 82, 83 (berjejer rapat di sekitar 80)
- **Kelas B**: 40, 50, 70, 80, 90, 100, 120 (sangat tersebar dari 40 sampai 120)

Kalau guru cuma bilang "rata-rata 80", pembaca akan pikir kedua kelas karakternya sama — **padahal sangat berbeda!** Kelas A **konsisten/seragam**; Kelas B **beragam/tidak konsisten**. Ukuran penyebaran mengukur seberapa jauh data "terbang" dari pusatnya.

Ada 4 jenis ukuran penyebaran:

**Jangkauan (Range)** adalah yang paling sederhana:
> **R = x_maks − x_min**

Contoh Kelas A: R = 83 − 78 = 5; Kelas B: R = 120 − 40 = 80. Range langsung menunjukkan perbedaan — Kelas B jauh lebih lebar!

Kekurangan range: **hanya melihat dua nilai ekstrem**, tidak peduli bagaimana data di tengah-tengahnya. Contoh: data A (1, 1, 1, 1, 100) dan data B (1, 20, 40, 60, 100) punya range sama 99, tapi bentuk distribusinya sangat beda.

**Simpangan Rata-rata (Mean Deviation)** mengukur rata-rata jarak tiap data dari mean:
> **SR = (Σ |xᵢ − x̄|) ÷ n**

Contoh: data 2, 4, 6, 8 punya mean 5. Jarak tiap data: |2−5|=3, |4−5|=1, |6−5|=1, |8−5|=3. SR = (3+1+1+3) ÷ 4 = 2.

Artinya: rata-rata tiap data **menyimpang sejauh 2 dari mean 5**. Semakin besar SR, semakin tersebar data.

**Ragam (Varians)** adalah seperti SR, tapi pakai kuadrat daripada nilai mutlak:
> **s² = (Σ (xᵢ − x̄)²) ÷ n**

Dari contoh di atas: (3²+1²+1²+3²) ÷ 4 = 20 ÷ 4 = 5.

Kekurangan ragam: satuannya "terkuadrat" (jika data dalam satuan nilai, ragamnya dalam satuan nilai²), jadi sulit diinterpretasikan langsung.

**Simpangan Baku (Standard Deviation)** adalah akar kuadrat ragam:
> **s = √( (Σ (xᵢ − x̄)²) ÷ n )**

Dari contoh: s = √5 ≈ 2,24.

Keunggulan simpangan baku:
- Satuannya **kembali sama dengan data asli** (mudah diinterpretasikan).
- **Paling sering dipakai** di statistika dan aplikasi praktis.
- Bisa diperlakukan secara matematis (untuk perhitungan lanjut).

Interpretasi simpangan baku:
- **s kecil** → data rapat di sekitar mean → **seragam/konsisten**
- **s besar** → data tersebar jauh → **beragam/tidak konsisten**

## Contoh Bertingkat

**Mudah:** Hitung jangkauan dan simpangan rata-rata dari data: 3, 5, 7, 9, 11.

*Pembahasan:*
Mean: x̄ = (3+5+7+9+11) ÷ 5 = 35 ÷ 5 = 7

Jangkauan: R = 11 − 3 = **8**

Jarak tiap data dari mean:
|3−7| = 4, |5−7| = 2, |7−7| = 0, |9−7| = 2, |11−7| = 4

Simpangan rata-rata: SR = (4+2+0+2+4) ÷ 5 = 12 ÷ 5 = **2,4**

Interpretasi: Data rata-rata menyimpang sejauh 2,4 dari mean 7. Data agak tersebar, tapi tidak ekstrem (range 8 bukan terlalu besar).

**Menengah:** Hitung ragam dan simpangan baku dari data: 2, 4, 6, 8, 10.

*Pembahasan:*
Mean: x̄ = (2+4+6+8+10) ÷ 5 = 30 ÷ 5 = 6

| xᵢ | xᵢ − x̄ | (xᵢ − x̄)² |
| --- | --- | --- |
| 2 | −4 | 16 |
| 4 | −2 | 4 |
| 6 | 0 | 0 |
| 8 | 2 | 4 |
| 10 | 4 | 16 |
| **Total** | — | **40** |

Ragam: s² = 40 ÷ 5 = **8**

Simpangan baku: s = √8 ≈ **2,83**

Interpretasi: Data menyimpang rata-rata 2,83 dari mean 6. Data agak tersebar — ada data (2) yang jauh di bawah mean, dan data (10) yang jauh di atas.

**Menantang (HOTS):** Nilai Kelas A: 78, 79, 80, 80, 81, 82, 83 (mean = 80). Nilai Kelas B: 40, 50, 70, 80, 90, 100, 120 (mean ≈ 80). Hitung simpangan baku kedua kelas dan bandingkan konsistensinya!

*Pembahasan:*

**Kelas A:**
| xᵢ | xᵢ − 80 | (xᵢ − 80)² |
| --- | --- | --- |
| 78 | −2 | 4 |
| 79 | −1 | 1 |
| 80 | 0 | 0 |
| 80 | 0 | 0 |
| 81 | 1 | 1 |
| 82 | 2 | 4 |
| 83 | 3 | 9 |
| **Total** | — | **19** |

s_A = √(19 ÷ 7) ≈ √2,71 ≈ **1,65**

**Kelas B:**
| xᵢ | xᵢ − 80 | (xᵢ − 80)² |
| --- | --- | --- |
| 40 | −40 | 1600 |
| 50 | −30 | 900 |
| 70 | −10 | 100 |
| 80 | 0 | 0 |
| 90 | 10 | 100 |
| 100 | 20 | 400 |
| 120 | 40 | 1600 |
| **Total** | — | **4700** |

s_B = √(4700 ÷ 7) ≈ √671,4 ≈ **25,9**

**Perbandingan**: s_A (1,65) jauh lebih kecil dari s_B (25,9). 

**Kesimpulan**: Meskipun mean kedua kelas sama 80, **Kelas A jauh lebih konsisten** (s kecil) — nilai siswa berjejer rapat 78–83. **Kelas B sangat tidak konsisten** (s besar) — nilai sangat beragam 40–120. Guru Kelas A bisa yakin siswanya punya pemahaman merata; Guru Kelas B perlu bimbingan individual untuk yang nilainya sangat rendah atau tinggi.

## Miskonsepsi Umum

- ❌ "Jangkauan (range) cukup untuk mengukur penyebaran data." → ✅ Range hanya lihat dua ekstrem. Dua data yang punya range sama bisa punya penyebaran internal sangat berbeda. Perlu ukuran yang memperhitungkan **semua nilai**.

- ❌ "Simpangan rata-rata sama dengan simpangan baku; nama beda, konsep sama." → ✅ Berbeda secara matematis: SR pakai nilai mutlak, simpangan baku pakai kuadrat. SR lebih mudah diinterpretasikan, tapi **simpangan baku lebih sering dipakai** karena bisa dipergunakan untuk perhitungan lanjut.

- ❌ "Ragam dan simpangan baku tidak punya makna praktis, cuma rumus saja." → ✅ Ragam dan simpangan baku sangat berguna — di quality control, s kecil berarti produk konsisten; di investasi, s besar berarti risiko tinggi.

- ❌ "Kalau s = 0, berarti data tidak ada/kosong." → ✅ s = 0 berarti **semua data bernilai sama** (tidak ada variasi). Contoh: data 5, 5, 5, 5 punya s = 0 — data konsisten sempurna.

## Koneksi & Aplikasi

Di bagian sebelumnya kita hanya melihat mean/median (pusat). Sekarang kita tambahkan dimensi **penyebaran** — kombinasi kedua memberikan gambaran lengkap tentang data. Di bagian berikutnya, kita akan gunakan mean dan simpangan baku untuk **membandingkan dua kelompok secara lengkap**.

Aplikasi nyata: perusahaan manufaktur menggunakan simpangan baku untuk **quality control** — produk dengan s kecil berarti konsisten berkualitas; produk dengan s besar berarti ada cacat yang tidak terprediksi.

## Latihan Mandiri

1. Data nilai 6 siswa: 60, 65, 70, 75, 80, 85. Hitung jangkauan, simpangan rata-rata, dan simpangan baku!

2. Dua merek lampu punya masa hidup (jam):
   - Merek A: 980, 990, 1000, 1010, 1020
   - Merek B: 500, 800, 1000, 1200, 1500

   Kedua merek punya mean 1000 jam. Hitung simpangan baku masing-masing dan tentukan merek mana yang lebih **konsisten**!

3. Jelaskan mengapa simpangan baku lebih populer dipakai dibanding simpangan rata-rata dalam praktik!

4. Dari data Kelas A dan B di contoh HOTS, berapa kali lebih besar penyebaran Kelas B dibanding Kelas A? (Gunakan rasio simpangan baku)

## Kunci Jawaban

1. Mean = (60+65+70+75+80+85) ÷ 6 = 72,5
   
   Jangkauan: R = 85 − 60 = **25**
   
   Simpangan tiap data: |60−72,5|=12,5, |65−72,5|=7,5, |70−72,5|=2,5, |75−72,5|=2,5, |80−72,5|=7,5, |85−72,5|=12,5
   
   SR = (12,5+7,5+2,5+2,5+7,5+12,5) ÷ 6 = 45 ÷ 6 = **7,5**
   
   Ragam: ((−12,5)²+(−7,5)²+(−2,5)²+(2,5)²+(7,5)²+(12,5)²) ÷ 6 = (156,25+56,25+6,25+6,25+56,25+156,25) ÷ 6 = 437,5 ÷ 6 ≈ 72,92
   
   Simpangan baku: s = √72,92 ≈ **8,54**

2. Merek A: mean = 1000
   - Ragam = ((−20)²+(−10)²+0²+(10)²+(20)²) ÷ 5 = (400+100+0+100+400) ÷ 5 = 1000 ÷ 5 = 200
   - s_A = √200 ≈ **14,14 jam**
   
   Merek B: mean = 1000
   - Ragam = ((−500)²+(−200)²+0²+(200)²+(500)²) ÷ 5 = (250000+40000+0+40000+250000) ÷ 5 = 580000 ÷ 5 = 116000
   - s_B = √116000 ≈ **340,6 jam**
   
   **Merek A lebih konsisten** — masa hidup lampunya stabil 980–1020 jam. Merek B sangat tidak konsisten — ada yang cuma 500 jam, ada yang 1500 jam. Pembeli akan pilih A.

3. Simpangan baku lebih populer karena:
   - Satuannya **sama dengan data asli** (mudah diinterpretasikan).
   - Bisa dipergunakan untuk **perhitungan lanjut** (kurva normal, confidence interval, dll).
   - Di statistika lanjutan, distribusi normal diukur dengan simpangan baku.
   
   Simpangan rata-rata sulit diperlakukan matematis karena nilai mutlak tidak punya turunan di titik 0.

4. Rasio simpangan baku: s_B ÷ s_A = 25,9 ÷ 1,65 ≈ **15,7 kali**. Penyebaran Kelas B lebih dari **15 kali lebih besar** dari Kelas A!

## Rangkuman

- **Jangkauan (R)** = nilai terbesar − terkecil; paling sederhana, tapi hanya lihat dua ekstrem.
- **Simpangan rata-rata (SR)** = rata-rata jarak tiap data dari mean; mudah diinterpretasikan.
- **Ragam (s²)** = rata-rata kuadrat simpangan; satuannya "terkuadrat", sulit diinterpretasikan langsung.
- **Simpangan baku (s)** = akar ragam; satuannya sama dengan data asli, **paling sering dipakai**.
- Kombinasi mean + simpangan baku memberikan gambaran lengkap tentang pusat dan penyebaran data.
