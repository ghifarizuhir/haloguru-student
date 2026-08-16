---
source_slug: matematika-statistika-fase-e
part: 6
part_title: Membandingkan Dua Kelompok Data
label: "Matematika - Statistika (Fase E) — Bahan Ajar · Bag. 6: Membandingkan Dua Kelompok Data"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Statistika
difficulty: Mudah
---
# Membandingkan Dua Kelompok Data

## Tujuan Bagian

Setelah bagian ini, kamu akan bisa:
- Memahami **mengapa mean saja tidak cukup** untuk membandingkan dua kelompok.
- Menggunakan **mean + simpangan baku secara bersamaan** untuk perbandingan yang lengkap.
- Menarik **kesimpulan bermakna** dari perbandingan dua kelompok berdasarkan data.
- Membedakan **"lebih tinggi rata-rata" vs "lebih konsisten"** di konteks yang berbeda.

## Konsep Mendalam

Bayangkan dua merek ponsel dibandingkan dalam review:
- **Merek A**: rating 4,8 bintang (dari 1000 review)
- **Merek B**: rating 4,8 bintang juga (dari 1000 review)

Kesimpulan cepat: "Dua merek sama bagusnya!" Tapi belum tentu benar. Bisa saja:
- **Merek A**: 900 review ⭐⭐⭐⭐⭐ (sempurna), 100 review ⭐ (rusak) → **sangat tidak konsisten**
- **Merek B**: 990 review ⭐⭐⭐⭐⭐, 10 review ⭐⭐⭐⭐ → **konsisten bagus**

Mean rating sama, tapi karakter sangat beda! Merek B lebih dipercaya karena konsisten.

Inilah mengapa membandingkan dua kelompok memerlukan **dua dimensi**:
1. **Mean**: apakah rata-rata A lebih tinggi atau lebih rendah dari B?
2. **Simpangan baku**: apakah A atau B lebih konsisten/seragam?

Aturan perbandingan sederhana:

| Skenario | Interpretasi |
| --- | --- |
| Mean_A > Mean_B, s_A < s_B | A **unggul**: lebih tinggi rata-rata DAN lebih konsisten |
| Mean_A > Mean_B, s_A > s_B | A lebih tinggi tapi **tidak konsisten** — risiko tinggi |
| Mean_A = Mean_B, s_A < s_B | A dan B rata-rata sama, tapi **A lebih stabil** — lebih dipercaya |
| Mean_A < Mean_B, s_A < s_B | B **unggul**: lebih tinggi rata-rata DAN lebih konsisten |

Poin penting: **Mean saja menyesatkan jika tidak lihat penyebaran!** Seorang calon karyawan dengan rata-rata nilai interview 85 tapi sangat **naik-turun** (s besar) vs calon lain dengan nilai 82 tapi **konsisten** (s kecil) — yang mana dipilih? Tergantung pekerjaan, tapi untuk pekerjaan butuh stabilitas, yang konsisten 82 lebih aman.

## Contoh Bertingkat

**Mudah:** Dua siswa punya mean nilai 80. Siswa A nilainya: 78, 80, 82. Siswa B nilainya: 60, 80, 100.

Siapa yang lebih konsisten? Mengapa?

*Pembahasan:* 

Siswa A: simpangan tiap nilai = |78−80|=2, |80−80|=0, |82−80|=2. Simpangan baku s_A = √((4+0+4) ÷ 3) = √(8÷3) ≈ 1,63.

Siswa B: simpangan tiap nilai = |60−80|=20, |80−80|=0, |100−80|=20. Simpangan baku s_B = √((400+0+400) ÷ 3) = √(800÷3) ≈ 16,33.

**Siswa A lebih konsisten** (s_A < s_B). Nilainya stabil 78–82 di sekitar 80. Siswa B sangat tidak konsisten — ada nilai 60, ada nilai 100, "naik-turun drastis". Guru lebih yakin Siswa A memahami materi secara stabil; Siswa B perlu klarifikasi (mungkin satu ulangan mudah, satu sulit).

**Menengah:** Nilai ulangan dua kelas:
- **Kelas X**: mean 75, simpangan baku 5
- **Kelas Y**: mean 78, simpangan baku 10

Analisis dan bandingkan kedua kelas!

*Pembahasan:*

| Aspek | Kelas X | Kelas Y |
| --- | --- | --- |
| Mean | 75 | 78 (lebih tinggi **3 poin**) |
| Simpangan baku | 5 | 10 (2 kali lebih besar) |
| Interpretasi | Rata-rata lebih rendah tapi **konsisten** | Rata-rata lebih tinggi tapi **tidak konsisten** |

**Kesimpulan**: Kelas Y lebih unggul di rata-rata (78 > 75), tapi Kelas X lebih konsisten (nilai siswa berkumpul rapat). Jika tujuannya **keseragaman pemahaman**, Kelas X lebih baik — siswa punya pemahaman merata. Jika tujuannya **pencapaian tinggi**, Kelas Y lebih baik meski ada siswa yang jauh ketinggalan.

Rekomendasi: Guru Kelas Y perlu **strategi diferensiasi** — siswa top perlu tantangan lebih, siswa bottom perlu remedial. Guru Kelas X bisa ajar dengan kecepatan standard untuk semua.

**Menantang (HOTS):** Produsen mobil membandingkan konsumsi bensin dua mesin:
- **Mesin A**: rata-rata 10 km/liter, simpangan baku 0,3
- **Mesin B**: rata-rata 10,5 km/liter, simpangan baku 1,2

Konsumen menginginkan efisiensi tinggi DAN konsumsi stabil (predictable). Manakah mesin yang lebih cocok? Jelaskan trade-off yang ada!

*Pembahasan:*

**Mesin A**: 10 km/L rata-rata, **sangat konsisten** (s=0,3) — akan selalu 9,7 sampai 10,3 km/L. Konsumen tahu persis berapa bensin yang harus dibawa.

**Mesin B**: 10,5 km/L rata-rata (lebih irit **0,5 km/L**), tapi **tidak konsisten** (s=1,2) — bisa 9,3 sampai 11,7 km/L, bergantung kondisi. Konsumen tidak pasti berapa bensin yang cukup.

**Trade-off**:
- Jika konsumen prioritas = **efisiensi tinggi**, pilih **Mesin B** (rata-rata lebih irit). Tapi harus siap "surprise" naik-turun konsumsinya.
- Jika konsumen prioritas = **predictability/stabil**, pilih **Mesin A**. Korban 0,5 km/L tapi tenang tidak ada kejutan.

Ideal: **Mesin dengan mean tinggi DAN simpangan baku kecil** (Mesin A diganti lebih hemat tapi tetap konsisten). Tapi di dunia nyata, sering ada trade-off — perlu keseimbangan.

## Miskonsepsi Umum

- ❌ "Mean yang lebih tinggi selalu berarti lebih baik." → ✅ Tergantung konteks. Untuk gaji, mean tinggi bagus. Untuk konsistensi produk, s kecil lebih penting — meski mean sedang, asal stabil. Untuk variabilitas emosi, s kecil berarti stabil (bagus); untuk kreativitas, s agak besar malah bagus (beragam ide).

- ❌ "Dua kelompok dengan mean sama pasti karakternya sama." → ✅ Bisa sangat beda. Contoh: (1, 5, 9) mean 5 vs (4, 5, 6) mean 5 — tapi penyebaran sangat beda.

- ❌ "Kalau mean A > mean B dan s_A > s_B, maka A pasti lebih baik." → ✅ Tidak selalu. A lebih tinggi rata-rata tapi tidak konsisten — risiko tinggi. B mungkin lebih aman tergantung toleransi risiko.

- ❌ "Outlier harus dihapus sebelum membandingkan dua kelompok." → ✅ **Jangan langsung hapus**. Outlier mungkin **valid dan informatif** — tunjukkan ada variabilitas. Hapus hanya kalau terbukti kesalahan entry. Sebaliknya, outlier bisa menjadi alasan mengapa s besar — itu informasi penting untuk perbandingan.

## Koneksi & Aplikasi

Ini adalah **puncak dari semua konsep statistika deskriptif yang sudah kita pelajari**. Ukuran pemusatan, penyebaran, dan letak semuanya konvergen untuk menjawab pertanyaan praktis: **"Manakah yang lebih baik, A atau B?"**

Aplikasi nyata:
- **Bisnis**: perbandingan performa dua cabang toko (penjualan mean vs konsistensi).
- **Pendidikan**: perbandingan dua metode mengajar (hasil test mean vs variabilitas hasil).
- **Kesehatan**: perbandingan dua obat (efektivitas rata-rata vs efek samping variabilitas).
- **Olahraga**: perbandingan dua pemain (skor rata-rata vs konsistensi performa).

## Latihan Mandiri

1. Performa dua sales selama 10 hari (penjualan dalam juta Rp):
   - **Sales A**: 10, 11, 10, 10, 11, 10, 11, 10, 10, 11 (mean 10,5)
   - **Sales B**: 5, 8, 15, 12, 10, 9, 11, 12, 13, 7 (mean 10,2)
   
   Hitung simpangan baku kedua sales dan analisis siapa yang lebih andal untuk target penjualan tetap 10 juta/hari?

2. Dua supplier material dengan spesifikasi diameter 5 mm ± 0,1 mm:
   - **Supplier A**: mean 5,0 mm, simpangan baku 0,08 mm (konsisten)
   - **Supplier B**: mean 5,02 mm, simpangan baku 0,02 mm (ultra-konsisten tapi sedikit over-spec)
   
   Manakah yang pilih untuk produksi presisi? Jelaskan!

3. Perbandingan nilai UN dua sekolah:
   - **Sekolah Favorit**: mean 82, s = 4 (siswa rata-rata nilai 82, konsisten)
   - **Sekolah Biasa**: mean 75, s = 15 (siswa rata-rata nilai 75, sangat bervariasi)
   
   Orang tua tertarik sekolah yang hasil siswa "merata-rata bagus". Manakah sekolah yang lebih cocok?

4. Jelaskan situasi di mana **mean rendah + simpangan baku kecil lebih baik** daripada **mean tinggi + simpangan baku besar**!

## Kunci Jawaban

1. **Sales A**: Simpangan tiap hari = (semua sekitar 0-1 dari 10,5) → Ragam kecil. Persis: ((−0,5)²+(0,5)²+(−0,5)²+(−0,5)²+(0,5)²+(−0,5)²+(0,5)²+(−0,5)²+(−0,5)²+(0,5)²) ÷ 10 = 2,5 ÷ 10 = 0,25 → s_A = √0,25 = **0,5 juta**
   
   **Sales B**: Simpangan jauh (5 sampai 13 dari mean 10,2). Hitung: ((−5,2)²+(−2,2)²+(4,8)²+(1,8)²+(−0,2)²+(−1,2)²+(0,8)²+(1,8)²+(2,8)²+(−3,2)²) ÷ 10 ≈ 69,6 ÷ 10 = 6,96 → s_B ≈ **2,64 juta**
   
   **Sales A lebih andal** — penjualan konsisten 10–11 juta, predictable. Sales B naik-turun 5–15 juta, tidak bisa diandalkan target stabil.

2. **Supplier B lebih cocok** — diameter ultra-konsisten mean 5,02 (sedikit over tapi toleabel), s 0,02 (ultra-presisi). Supplier A konsisten tapi mean persis 5,0 (ideal). Untuk produksi presisi yang ketat, **konsistensi (s kecil) jauh lebih penting** daripada mean yang persis—cacat akibat variasi diameter akan lebih banyak biaya daripada sedikit over-spec.

3. **Sekolah Favorit lebih cocok** — mean 82 (bagus) + s 4 (konsisten) = siswa rata-rata nilai 82, merata-rata bagus. Sekolah Biasa mean 75 (sedang) + s 15 (sangat beragam) = ada yang 60, ada yang 90, tidak merata-rata bagus. Orang tua pilih Sekolah Favorit karena lebih "merata-rata".

4. Contoh: **Produsen baut dengan toleransi ketat**, diameter target 10 mm ± 0,05 mm:
   - Pabrik A: mean 9,98 mm, s 0,02 mm (hampir persis, sangat konsisten) **unggul** — semua baut aman, tidak ada reject.
   - Pabrik B: mean 10,5 mm, s 0,8 mm (rata-rata berlebih, sangat beragam) — banyak baut reject (terlalu besar atau terlalu kecil), **biaya tinggi**.
   
   Jadi **A (mean rendah tapi konsisten) jauh lebih baik** dari **B (mean tinggi tapi beragam)**, karena konsistensi mencegah reject mahal.

## Rangkuman

- **Membandingkan dua kelompok memerlukan DUA dimensi**: mean (pusat) dan simpangan baku (penyebaran).
- **Mean saja menyesatkan** — dua kelompok dengan mean sama bisa sangat beda karakternya.
- Kombinasi: **mean tinggi + simpangan baku kecil = yang terbaik** (rata-rata bagus DAN konsisten).
- Konteks menentukan prioritas: efisiensi vs predictability, hasil vs stabilitas, performa vs konsistensi.
- **Outlier punya informasi** — jangan langsung hapus, cek dulu validitasnya.
