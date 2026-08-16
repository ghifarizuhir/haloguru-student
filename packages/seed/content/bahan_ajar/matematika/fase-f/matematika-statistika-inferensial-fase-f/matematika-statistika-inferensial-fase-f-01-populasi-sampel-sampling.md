---
source_slug: matematika-statistika-inferensial-fase-f
part: 1
part_title: "Populasi, Sampel, dan Teknik Sampling"
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar · Bag. 1: Populasi, Sampel, dan Teknik Sampling"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Populasi, Sampel, dan Teknik Sampling

## Tujuan Bagian

Pernah nggak kamu baca hasil survei pilkada yang bilang "Kandidat A unggul 5% dengan margin of error 2%"? Terus kamu mikir: "Kok bisa dari 1.200 orang ditarik kesimpulan buat jutaan pemilih?" Nah, bagian ini jawab pertanyaan itu. Setelah selesai, kamu bakal bisa:
- Membedakan populasi dan sampel secara konseptual — bukan cuma definisi, tapi **kenapa** kita perlu membedakannya.
- Menjelaskan **syarat mutlak** agar kesimpulan dari sampel bisa dipercaya: representativitas.
- Membedakan 4 teknik sampling acak (sederhana, sistematis, stratifikasi, klaster) — kapan pakai yang mana.
- Mengenali **bias sampling** dan mengevaluasi apakah suatu survei bisa dipercaya atau tidak.

## Konsep Mendalam: Kenapa Kita Nggak Bisa Ukur Semuanya?

Idealnya, untuk tahu sesuatu secara pasti, ukur semuanya. Tapi di dunia nyata, ini jarang mungkin. Beberapa alasan:

**Biaya dan waktu.** Membutuhkan miliaran rupiah dan ribuan petugas untuk mendata seluruh penduduk Indonesia (sensus). Survei sampel — dengan 1.200 responden — bisa selesai dalam seminggu dengan biaya 1% dari sensus.

**Populasi tak terhingga.** Misalnya kamu ingin tahu rata-rata pH air hujan di Kota Bandung. "Semua air hujan" adalah populasi yang tak terbatas — nggak mungkin diukur semua. Kamu cuma bisa mengukur sampel.

**Sifat destruktif.** Mau uji kekuatan paku dengan cara ditekuk sampai patah? Kalau kamu uji semua paku, nggak ada paku yang tersisa buat dijual. Kamu cuma bisa uji sampel.

**Tapi ada syaratnya:** sampel harus **representatif**. Sampel yang representatif mencerminkan keragaman populasi secara proporsional — seperti semangkuk sup yang kamu aduk dulu sebelum mengambil sesendok: sesendok itu mewakili rasa seluruh panci.

**Apa yang membuat sampel tidak representatif?** Bias. Bias adalah kesalahan sistematis yang membuat sampel tidak lagi mencerminkan populasi. Misalnya: kamu hanya mensurvei teman sekelasmu untuk mengetahui pendapat seluruh siswa sekolah. Teman sekelasmu mungkin punya umur, minat, dan latar belakang yang mirip — pendapat mereka belum tentu mewakili siswa kelas lain. Ini disebut **bias sampling**.

## Contoh Bertingkat

**Contoh 1 (Mudah): Identifikasi Populasi dan Sampel**

Soal: Sebuah perusahaan minuman ingin menguji apakah rasa baru disukai konsumen. Mereka memberikan sampel gratis kepada 200 orang yang lewat di depan supermarket. Dari 200 orang, 150 menyukai rasanya. Identifikasi populasi, sampel, dan potensi bias dalam studi ini!

*Pembahasan:*
- **Populasi:** seluruh konsumen potensial minuman tersebut (bisa jutaan orang).
- **Sampel:** 200 orang yang lewat di depan supermarket.
- **Potensi bias:** Ini **convenience sampling** (ambil yang gampang). Orang yang lewat supermarket di siang hari mungkin didominasi ibu rumah tangga, bukan remaja atau pekerja kantor. Hasilnya mungkin tidak representatif untuk seluruh populasi. Kesimpulan "150 dari 200 suka" belum tentu bisa digeneralisasi.

**Contoh 2 (Menengah): Pilih Teknik Sampling yang Tepat**

Soal: Sebuah sekolah memiliki 900 siswa yang tersebar dalam 3 jurusan: IPA (350), IPS (300), dan Bahasa (250). Manajemen sekolah ingin mengetahui kepuasan siswa terhadap fasilitas kantin. Mereka punya dana untuk mensurvei 180 siswa.

Teknik sampling mana yang paling tepat? Jelaskan bagaimana melaksanakannya dan mengapa teknik lain kurang cocok!

*Pembahasan:*
**Teknik paling tepat: Stratified Sampling (Stratifikasi).**

**Alasan:** Kepuasan kantin mungkin berbeda antar jurusan (IPA lebih banyak kelas siang, IPS pagi, dll). Dengan stratifikasi, kita pastikan tiap jurusan terwakili proporsional.

**Cara melaksanakan:**
- Proporsi: IPA 350/900 ≈ 39%, IPS 300/900 ≈ 33%, Bahasa 250/900 ≈ 28%.
- Sampel per jurusan: IPA = 39% × 180 = 70 siswa, IPS = 33% × 180 = 60 siswa, Bahasa = 28% × 180 = 50 siswa.
- Dalam setiap jurusan, pilih siswa secara acak sederhana.

**Mengapa teknik lain kurang cocok?**
- **Acak sederhana:** Bisa saja yang terpilih 100 dari IPA dan 20 dari Bahasa — tidak proporsional.
- **Klaster:** Kalau pilih 3 kelas acak dan survei semua siswanya, bisa bias karena satu kelas mungkin punya jadwal kantin yang berbeda.
- **Sistematis:** Bisa kena bias periodik jika daftar siswa diurutkan berdasarkan jurusan.

**Contoh 3 (Menantang/HOTS): Deteksi Bias dalam Survei Nyata**

Soal: Sebuah lembaga survei melaporkan bahwa "75% warga Kota X mendukung kebijakan baru pemerintah daerah." Survei dilakukan melalui telepon pada hari kerja jam 10.00-15.00, dengan responden dipilih dari buku telepon. Analisis minimal tiga sumber bias dalam survei ini! Mana yang paling serius?

*Pembahasan:*
**Bias 1 — Sampling frame bias (bias kerangka sampel):** Buku telepon hanya mencakup rumah tangga yang memasang telepon rumah. Banyak keluarga muda, mahasiswa, dan masyarakat berpenghasilan rendah hanya punya ponsel — mereka tidak masuk kerangka sampel. Ini yang paling serius karena sejumlah besar populasi tidak punya kesempatan terpilih.

**Bias 2 — Non-response bias (bias respons):** Survei dilakukan jam 10.00-15.00 di hari kerja. Pada jam ini, orang yang bekerja atau sekolah tidak ada di rumah. Yang menjawab telepon kemungkinan besar adalah ibu rumah tangga, pensiunan, atau pengangguran — kelompok yang mungkin punya opini berbeda dari pekerja.

**Bias 3 — Waktu dan konteks:** Survei telepon hanya menjangkau orang yang bersedia menjawab. Orang yang malas atau tidak percaya survei cenderung menolak — opini mereka hilang dari data. Bisa jadi orang yang tidak puas dengan pemerintah lebih malas menjawab survei, sehingga hasil survei tampak lebih positif dari kenyataan.

**Perbaikan:** Gunakan sampling acak bertingkat dengan kerangka sampel yang lebih lengkap (nomor ponsel + telepon rumah), lakukan di berbagai waktu (pagi-siang-sore-malam), dan laporkan response rate agar pembaca bisa menilai sendiri potensi biasnya.

## Miskonsepsi Umum

- ❌ "Populasi itu selalu berarti 'semua orang di dunia'." → ✅ Populasi adalah **himpunan objek yang menjadi perhatian penelitian**, bisa sempit. Populasi bisa berupa "seluruh siswa SMAN 1 Jakarta angkatan 2024" atau "seluruh mesin produksi di PT X pada Januari 2026". Tergantung pertanyaan penelitian.
- ❌ "Makin besar sampel, pasti makin representatif." → ✅ Besar sampel tidak menjamin representativitas. Sampel 10.000 orang yang diambil dengan convenience sampling (di mall) tetap bisa bias. Sebaliknya, sampel 500 orang yang dipilih secara acak dengan stratifikasi bisa sangat representatif. **Cara memilih** lebih penting dari jumlah.
- ❌ "Sensus selalu lebih baik dari survei sampel." → ✅ Sensus memang ideal secara teori, tapi praktiknya sensus juga bisa punya bias — orang tidak di rumah, data tidak akurat, petugas tidak jujur. Survei sampel yang dirancang dengan baik bisa lebih akurat daripada sensus yang dilaksanakan buruk.
- ❌ "Teknik sampling non-acak (convenience, purposive) nggak pernah berguna sama sekali." → ✅ Ada situasi di mana sampling non-acak diperlukan — misalnya penelitian kualitatif (wawancara mendalam) atau studi eksplorasi awal. Tapi hasilnya **tidak bisa digunakan untuk inferensi statistik** tentang populasi. Mereka hanya memberi gambaran, bukan kesimpulan.

## Koneksi & Aplikasi

**Koneksi ke subtopik lain:** Konsep populasi dan sampel adalah fondasi seluruh bab statistika inferensial. **Parameter** (part 2) adalah ukuran populasi, **statistik** adalah ukuran sampel. **Distribusi sampling** (part 2-3) menjelaskan bagaimana statistik sampel bervariasi. Tanpa memahami populasi vs sampel, seluruh inferensi selanjutnya nggak punya dasar.

**Aplikasi dunia nyata:**
- **Jajak pendapat politik:** Lembaga survei politik (Litbang Kompas, Indikator, Charta Politika) selalu menyertakan "margin of error" dan "metodologi sampling" dalam laporannya. Memeriksa metodologi — apakah acak? berapa response rate? — adalah keterampilan literasi data yang penting.
- **Quality control di pabrik:** Setiap batch produksi diuji sampelnya — bukan semua produk. Kalau sampel menunjukkan cacat melebihi ambang batas, seluruh batch ditolak. Memahami sampling adalah keterampilan kerja nyata di dunia manufaktur.
- **Sensus dan Survei BPS:** Badan Pusat Statistik (BPS) menggunakan kombinasi sensus (setiap 10 tahun) dan survei sampel tahunan (Susenas, Sakernas) untuk menghasilkan data nasional. Memahami metodologi ini membantu kita membaca data ekonomi dan sosial dengan kritis.

## Latihan Mandiri

1. Sebuah penelitian ingin mengetahui rata-rata tinggi badan siswa kelas XII di Kota Bandung (25.000 siswa). Karena keterbatasan dana, peneliti hanya mengukur 400 siswa dari 5 SMA negeri di pusat kota. Identifikasi populasi, sampel, dan potensi biasnya!
2. Jelaskan perbedaan simple random sampling dan stratified random sampling! Kapan stratified sampling lebih unggul?
3. Sebuah perusahaan ingin mengevaluasi kepuasan karyawan di 8 divisi. Mereka memilih 3 divisi secara acak dan menyurvei seluruh karyawan di divisi tersebut. Teknik sampling apa yang digunakan? Apa kelebihan dan kekurangannya?
4. (HOTS) Sebuah studi menyimpulkan bahwa "90% mahasiswa Indonesia setuju dengan kebijakan kampus merdeka." Studi ini dilakukan dengan menyebarkan kuesioner online di grup WhatsApp kelas. Analisis bias apa yang mungkin terjadi! Sebutkan minimal 3 sumber bias dan usulkan metodologi yang lebih baik!

## Kunci Jawaban

1. Populasi: seluruh 25.000 siswa kelas XII di Kota Bandung. Sampel: 400 siswa dari 5 SMA negeri pusat kota. Bias: siswa dari SMA pinggiran/pedesaan tidak terwakili; karakteristik mereka (gizi, aktivitas fisik) mungkin berbeda → rata-rata tinggi bias ke atas.
2. Simple random: setiap anggota populasi punya peluang sama. Stratified: populasi dibagi strata (kelompok homogen), lalu dari tiap strata diambil sampel proporsional. Stratified unggul ketika populasi heterogen dan kita ingin memastikan semua subkelompok terwakili.
3. **Cluster sampling.** Kelebihan: efisien (tidak perlu mendata semua karyawan), cocok untuk populasi tersebar. Kekurangan: jika klaster tidak homogen, bisa bias; presisi lebih rendah dari stratified dengan ukuran sampel sama.
4. **Bias 1 — Akses internet:** Mahasiswa yang tidak aktif di grup WA atau tidak punya kuota tidak terjangkau. **Bias 2 — Self-selection:** Hanya yang peduli/memiliki pendapat kuat yang mengisi. **Bias 3 — Jaringan sosial: grup WA cenderung homogen secara opini. Perbaikan: gunakan sampling acak bertingkat dari data registrasi kampus, libatkan metode offline (kertas) untuk yang tidak punya akses, lakukan follow-up untuk meningkatkan response rate.

## Rangkuman

- **Populasi** = seluruh objek yang ingin dipelajari; **Sampel** = bagian yang benar-benar diukur. Inferensi = menarik kesimpulan tentang populasi dari sampel.
- **Representativitas** adalah syarat mutlak agar inferensi valid — sampel harus mencerminkan keragaman populasi. Cara memilih sampel lebih penting daripada ukurannya.
- Empat teknik sampling acak: **sederhana** (undi), **sistematis** (setiap ke-k), **stratifikasi** (per kelompok proporsional), **klaster** (acak kelompok, data semua anggota).
- **Bias sampling** membuat sampel tidak representatif — sumbernya bisa dari kerangka sampel, non-response, atau cara pemilihan yang tidak acak.
- Membaca hasil survei secara kritis — periksa metodologi sampling, bukan cuma angka kesimpulannya — adalah keterampilan literasi data yang esensial di era informasi.
