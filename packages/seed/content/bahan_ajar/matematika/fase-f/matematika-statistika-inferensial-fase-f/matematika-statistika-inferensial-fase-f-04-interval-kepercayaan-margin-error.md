---
source_slug: matematika-statistika-inferensial-fase-f
part: 4
part_title: "Interval Kepercayaan dan Margin of Error"
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar · Bag. 4: Interval Kepercayaan dan Margin of Error"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Interval Kepercayaan dan Margin of Error

## Tujuan Bagian

Pernah baca berita: "Survei menunjukkan 55% pemilih mendukung kandidat A, margin of error ±3%"? Angka ±3% itu bukan tebakan — ada matematika di belakangnya. Di bagian ini, kamu akan belajar bagaimana memberikan **rentang** (bukan satu angka) yang lebih jujur dalam menaksir parameter populasi. Setelah selesai, kamu bakal bisa:
- Menjelaskan kenapa **estimasi titik** (satu angka) hampir selalu salah — dan kenapa **interval** lebih baik.
- Menyusun interval kepercayaan untuk rata-rata populasi (μ) jika σ diketahui.
- Menafsirkan interval kepercayaan dengan benar — ini sering salah!
- Menghitung dan menafsirkan margin of error — termasuk kenapa ia mengecil jika n diperbesar.
- Memahami tradeoff antara tingkat kepercayaan dan lebar interval.

## Konsep Mendalam: Kenapa Satu Angka Nggak Cukup?

Coba bayangkan kamu melempar dadu dan mendapat angka 4. Lalu kamu bilang: "Rata-rata dadu ini adalah 4." Kedengarannya konyol, kan? Tapi itulah **estimasi titik**: memberikan satu angka sebagai taksiran parameter. Karena sampel cuma sebagian kecil dari populasi, x̄ kita pasti berbeda dari μ. Masalahnya: **kita tidak tahu seberapa berbeda**.

**Interval kepercayaan** memberikan solusi: alih-alih mengatakan "μ = x̄", kita bilang "μ kemungkinan besar ada di antara A dan B". Rentang ini memperhitungkan **ketidakpastian** yang melekat pada sampling.

**Apa arti "95% percaya"?**

Ini adalah titik yang paling sering disalahpahami. Interval kepercayaan 95% **bukan** berarti "peluang μ ada di interval ini adalah 95%". μ adalah nilai tetap (meski tidak diketahui), jadi μ **pasti ada** atau **pasti tidak ada** di interval tertentu — tidak ada probabilitas.

Arti yang benar: **Jika kita mengulang prosedur ini pada 100 sampel berbeda, sekitar 95 dari 100 interval yang terbentuk akan memuat μ.** Dengan kata lain, metode ini punya tingkat keberhasilan 95% dalam jangka panjang. Setiap interval tunggal hanyalah salah satu dari banyak — kita tidak tahu mana yang termasuk 95 yang "berhasil" dan mana yang 5 yang "gagal".

**Margin of error** adalah setengah lebar interval kepercayaan. Di laporan survei, kamu sering melihat "55% ± 3%" — 3% itulah margin of error. Secara matematis:

**E = z · (σ / √n)**

Semakin besar n, semakin kecil E. Semakin tinggi tingkat kepercayaan (z lebih besar), semakin lebar intervalnya. Ini tradeoff: mau lebih yakin? Terima interval yang lebih lebar (kurang presisi).

## Contoh Bertingkat

**Contoh 1 (Mudah): Hitung Interval Kepercayaan**

Soal: Sebuah perusahaan lampu memproduksi bohlam dengan simpangan baku σ = 100 jam. Diambil sampel n = 25 bohlam dan diperoleh rata-rata umur pakai x̄ = 4.800 jam. Susunlah interval kepercayaan 95% untuk rata-rata umur pakai μ seluruh bohlam!

*Pembahasan:*
- Galat baku: σ/√n = 100/√25 = 100/5 = **20 jam**
- Nilai z untuk 95%: z = 1,96
- Margin of error: E = 1,96 × 20 = **39,2 jam**
- Interval: 4.800 − 39,2 ≤ μ ≤ 4.800 + 39,2
- **4.760,8 jam ≤ μ ≤ 4.839,2 jam**

Interpretasi: perusahaan 95% yakin bahwa rata-rata umur pakai seluruh bohlam yang diproduksi berada antara 4.760,8 jam dan 4.839,2 jam. Jika mereka mengulang prosedur ini berkali-kali, 95% interval yang terbentuk akan memuat μ.

**Contoh 2 (Menengah): Bandingkan Tiga Tingkat Kepercayaan**

Soal: Sebuah lembaga riset mengambil sampel n = 64 responden untuk menaksir rata-rata pengeluaran bulanan mahasiswa. Diperoleh x̄ = Rp850.000 dan σ = Rp240.000.

(a) Susun interval kepercayaan 90%, 95%, dan 99%.
(b) Bandingkan lebar ketiga interval. Kesimpulan apa yang bisa diambil?

*Pembahasan:*
Galat baku = σ/√n = 240.000/√64 = 240.000/8 = **30.000**

(a) Interval:
- **90%** (z = 1,645): 850.000 ± 1,645(30.000) = 850.000 ± 49.350 → Rp800.650 - Rp899.350
- **95%** (z = 1,96): 850.000 ± 1,96(30.000) = 850.000 ± 58.800 → Rp791.200 - Rp908.800
- **99%** (z = 2,576): 850.000 ± 2,576(30.000) = 850.000 ± 77.280 → Rp772.720 - Rp927.280

(b) Lebar interval: 90% = Rp98.700, 95% = Rp117.600, 99% = Rp154.560.

**Kesimpulan:** Semakin tinggi tingkat kepercayaan, semakin lebar intervalnya. Kalau kamu ingin lebih yakin, kamu harus membayar dengan presisi yang lebih rendah (interval lebih lebar). Interval 90% lebih sempit (presisi tinggi) tapi kita kurang yakin. Interval 99% lebih lebar (presisi rendah) tapi kita sangat yakin. Pemilihan tergantung konteks: dalam riset eksplorasi, 90% cukup; dalam uji klinis obat, 99% mungkin diperlukan.

**Contoh 3 (Menantang/HOTS): Merencanakan Ukuran Sampel**

Soal: Seorang peneliti ingin menaksir rata-rata IQ mahasiswa di suatu universitas. Dari studi sebelumnya, σ IQ ≈ 15. Peneliti menginginkan margin of error maksimal 3 poin pada tingkat kepercayaan 95%.

(a) Berapa ukuran sampel minimal yang diperlukan?
(b) Jika peneliti hanya punya dana untuk n = 50, berapa margin of error yang bisa dicapai?
(c) Jika peneliti menginginkan margin of error hanya 2 poin, berapa n yang dibutuhkan? Bandingkan dengan (a).

*Pembahasan:*
(a) Rumus: E = z · (σ/√n). Untuk E = 3, z = 1,96, σ = 15:
3 = 1,96 × (15/√n)
√n = 1,96 × 15 / 3 = 29,4 / 3 = 9,8
n = 9,8² = **96,04 ≈ 97**

Peneliti minimal perlu sampel 97 mahasiswa.

(b) Untuk n = 50:
E = 1,96 × (15/√50) = 1,96 × (15/7,071) = 1,96 × 2,121 ≈ **4,16 poin**

Dengan n = 50, margin of error jadi ~4,2 poin — lebih besar dari target 3 poin. Kurang presisi.

(c) Untuk E = 2:
√n = 1,96 × 15 / 2 = 29,4 / 2 = 14,7
n = 14,7² = **216,09 ≈ 217**

**Perbandingan:** Untuk margin of error 3 poin butuh n = 97. Untuk 2 poin (1,5 kali lebih kecil) butuh n = 217 (2,24 kali lebih besar). Sekali lagi: untuk presisi 1,5 kali lebih baik, n harus 2,24 kali lebih besar — **diminishing returns**. Ini konsekuensi dari √n di penyebut.

**Analisis biaya-manfaat:** Peneliti perlu mempertimbangkan apakah peningkatan presisi dari ±3 poin ke ±2 poin sebanding dengan biaya tambahan 120 responden. Kadang ±3 poin sudah cukup untuk tujuan penelitian.

## Miskonsepsi Umum

- ❌ "Interval kepercayaan 95% berarti ada peluang 95% bahwa μ berada dalam interval ini." → ✅ Salah. μ adalah **tetap** — ia ada di dalam atau tidak. Penafsiran yang benar: jika prosedur ini diulang berkali-kali, 95% dari interval yang terbentuk akan memuat μ. Yang acak adalah **interval**, bukan μ.
- ❌ "Semakin lebar interval, semakin baik karena lebih 'aman'." → ✅ Interval yang sangat lebar memang lebih mungkin memuat μ, tapi jadi **tidak informatif**. Kalau aku bilang "μ ada di antara -∞ dan ∞", itu pasti benar tapi nggak berguna. Tujuan kita adalah interval yang **sempit** (presisi tinggi) namun dengan **keyakinan tinggi** — dua hal yang saling bertentangan.
- ❌ "Margin of error 0% berarti survei sempurna, pasti tepat." → ✅ Margin of error 0% hanya mungkin jika sampel = populasi (sensus). Dalam survei sampel, selalu ada margin of error. Lembaga yang mengklaim margin of error 0% atau tidak mencantumkannya patut dicurigai.
- ❌ "Interval kepercayaan bisa digunakan untuk data apa pun, termasuk sampel yang tidak acak." → ✅ **Tidak bisa.** Seluruh teori interval kepercayaan bergantung pada asumsi sampel **acak dan independen**. Jika sampel bias (misal convenience sampling), interval kepercayaan menjadi tidak bermakna — probabilitas cakupan sebenarnya tidak 95%.

## Koneksi & Aplikasi

**Koneksi ke subtopik lain:** Interval kepercayaan menggunakan **distribusi sampling** (part 2-3) untuk menentukan lebar rentang. Ini juga terkait dengan **uji hipotesis** (part 5): jika interval kepercayaan 95% untuk μ tidak memuat nilai yang diklaim di H₀, maka H₀ ditolak pada α = 5%.

**Aplikasi dunia nyata:**
- **Survei politik:** "Pasangan A unggul 8% dengan margin of error 3% pada tingkat kepercayaan 95%." Artinya: jika survei diulang 100 kali, 95 kali hasilnya akan menunjukkan keunggulan A antara 5% dan 11%. Kalau margin of error > selisih, hasilnya "statistically tied" — belum bisa disimpulkan siapa yang benar-benar unggul.
- **Uji klinis obat:** Ketika laporan mengatakan "obat A menurunkan tekanan darah rata-rata 12 mmHg (IK 95%: 8-16 mmHg)", interval 8-16 menunjukkan rentang efek yang realistis. Makin sempit interval (misal 10-14), makin presisi estimasinya — biasanya karena sampel besar.
- **Polling dan jurnalisme data:** Wartawan yang paham margin of error tidak akan membuat headline "Kandidat A Unggul Telak!" jika selisihnya 2% dengan margin of error 4%. Literasi statistik penting untuk jurnalisme yang bertanggung jawab.

## Latihan Mandiri

1. Sebuah sampel n = 36 memiliki x̄ = 75 dan σ = 18. Susun interval kepercayaan 95% untuk μ!
2. Apa arti "margin of error ±4% pada tingkat kepercayaan 95%" dalam laporan survei?
3. Bandingkan interval kepercayaan untuk n = 36 vs n = 144 (x̄ sama, σ sama). Mana yang lebih sempit? Berapa kali?
4. (HOTS) Dalam sebuah studi, interval kepercayaan 95% untuk rata-rata waktu reaksi adalah 250-290 ms. Peneliti ingin interval yang lebih sempit tanpa mengubah tingkat kepercayaan. Sebutkan dua cara yang bisa dilakukan! Apa kelemahan masing-masing?

## Kunci Jawaban

1. Galat baku = 18/√36 = 3. E = 1,96 × 3 = 5,88. Interval: 75 ± 5,88 → 69,12 ≤ μ ≤ 80,88.
2. Jika prosedur survei diulang 100 kali, 95 dari 100 interval yang terbentuk akan memuat nilai populasi yang sebenarnya, dengan lebar ±4% di sekitar hasil survei. Bukan berarti "populasi pasti dalam ±4%".
3. n = 144 memiliki galat baku 18/12 = 1,5. E = 1,96 × 1,5 = 2,94 — setengah dari lebar n = 36 (5,88). Jadi interval n = 144 **2 kali lebih sempit**.
4. Cara 1: **Perbesar n** — lebih banyak data, galat baku lebih kecil, interval lebih sempit. Kelemahan: butuh biaya dan waktu lebih besar. Cara 2: **Turunkan tingkat kepercayaan** — misal ke 90% (z = 1,645). Kelemahan: kita jadi kurang yakin. Keduanya tradeoff — tidak ada solusi gratis dalam statistika inferensial.

## Rangkuman

- **Estimasi titik** (x̄) memberikan satu tebakan untuk μ, tapi **hampir pasti salah**. **Interval kepercayaan** memberikan rentang yang lebih informatif dan jujur.
- Rumus interval kepercayaan untuk μ (σ diketahui): **x̄ ± z · (σ/√n)**
- **Margin of error** (E = z · σ/√n) adalah setengah lebar interval. Ia mengecil jika n diperbesar, membesar jika tingkat kepercayaan dinaikkan.
- **Interpretasi yang benar:** jika prosedur diulang berkali-kali, (1-α)% interval akan memuat μ. Bukan berarti μ ada di interval dengan probabilitas (1-α).
- **Tradeoff sentral:** presisi (interval sempit) vs keyakinan (tingkat kepercayaan tinggi) — kamu tidak bisa memaksimalkan keduanya sekaligus.
- Interval kepercayaan dan margin of error adalah alat untuk **mengomunikasikan ketidakpastian** secara jujur dan terukur — keterampilan penting di era banjir data dan klaim statistik.
