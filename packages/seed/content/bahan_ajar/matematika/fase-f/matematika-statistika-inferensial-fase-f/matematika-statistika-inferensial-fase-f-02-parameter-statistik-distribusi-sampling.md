---
source_slug: matematika-statistika-inferensial-fase-f
part: 2
part_title: "Parameter, Statistik, dan Distribusi Sampling"
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar · Bag. 2: Parameter, Statistik, dan Distribusi Sampling"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Parameter, Statistik, dan Distribusi Sampling

## Tujuan Bagian

Kita sudah punya sampel — sekarang gimana cara menghubungkannya dengan populasi? Di sinilah beda **parameter dan statistik** jadi krusial. Dan ada satu konsep yang bikin statistika inferensial bisa bekerja: **distribusi sampling**. Setelah bagian ini, kamu bakal bisa:
- Membedakan parameter (populasi) dan statistik (sampel) dengan tegas — termasuk notasi Yunani vs Latin.
- Menjelaskan **kenapa** kita menggunakan statistik untuk menaksir parameter.
- Memahami konsep distribusi sampling rata-rata — kumpulan x̄ dari ribuan sampel.
- Mengaitkan distribusi sampling dengan ide "galat sampling" — seberapa jauh tebakan kita mungkin meleset.

## Konsep Mendalam: Dua Dunia yang Berbeda

Coba bayangkan kamu ingin tahu rata-rata tinggi siswa kelas XII di sekolahmu. Misalnya, **sebenarnya** rata-rata seluruh siswa (populasi) adalah 165 cm. Tapi kamu nggak punya waktu mengukur semua, jadi kamu ukur 30 siswa (sampel) dan dapet rata-rata 163 cm.

- **Parameter:** μ = 165 cm. Ini nilai **tetap** — meskipun kamu nggak tahu angkanya pasti. Ibarat harta karun yang terkubur: ada di sana, tinggal kita cari.
- **Statistik:** x̄ = 163 cm. Ini nilai yang **berubah-ubah** tergantung sampel yang kebetulan terambil. Ibarat alat detektor logam: setiap kali kamu sweep, angkanya bisa beda.

**Perbedaan notasi bukan sekadar gaya.** Para ilmuwan sengaja menggunakan huruf Yunani (μ, σ) untuk parameter dan huruf Latin (x̄, s) untuk statistik agar **tidak tertukar**. Dalam laporan penelitian, kamu akan selalu melihat "rata-rata sampel x̄ = 74,5 digunakan untuk menaksir rata-rata populasi μ".

**Distribusi Sampling: Konsep yang Mengubah Segalanya.**

Ini eksperimen pikiran yang penting banget:

1. Ambil sampel 30 siswa dari populasi, hitung x̄-nya, catat.
2. Kembalikan, ambil sampel lain 30 siswa, hitung x̄, catat.
3. Ulangi 1.000 kali.

Sekarang kamu punya 1.000 nilai x̄. Kalau kamu buat histogram dari 1.000 nilai ini, kamu akan melihat sesuatu yang menakjubkan: distribusi dari x̄-x̄ ini cenderung berbentuk **normal** (lonceng), mengelompok di sekitar μ, dengan penyebaran tertentu.

Distribusi inilah yang disebut **distribusi sampling rata-rata**. Ia bukan distribusi data asli, melainkan distribusi dari **statistik** (x̄) yang diperoleh dari banyak sampel.

**Kenapa ini penting?** Karena distribusi sampling memungkinkan kita menghitung **probabilitas** bahwa x̄ kita akan dekat dengan μ. Inilah yang membedakan statistika inferensial dari sekadar mendeskripsikan data: kita bisa mengukur **seberapa yakin** kita dengan kesimpulan.

## Contoh Bertingkat

**Contoh 1 (Mudah): Bedakan Parameter dan Statistik**

Soal: Sebuah dinas pendidikan melaporkan bahwa rata-rata nilai ujian nasional seluruh siswa SMA di provinsi tersebut adalah 72,5. Untuk verifikasi, seorang peneliti mengambil sampel 200 siswa dari 5 kabupaten dan memperoleh rata-rata 71,8. Identifikasi mana parameter dan mana statistik!

*Pembahasan:*
- **Parameter:** μ = 72,5 — ini rata-rata **seluruh** siswa SMA di provinsi (populasi).
- **Statistik:** x̄ = 71,8 — ini rata-rata dari **200 siswa** yang dijadikan sampel.
- Perhatikan: x̄ = 71,8 lebih rendah dari μ = 72,5. Ini adalah **galat sampling (sampling error)** yang wajar. Sampel yang berbeda mungkin menghasilkan x̄ yang berbeda — ada yang di atas μ, ada yang di bawah.
- Tugas statistika inferensial: seberapa yakin kita bahwa μ yang sebenarnya dekat dengan 71,8? Jawabannya tergantung pada ukuran sampel dan variabilitas data.

**Contoh 2 (Menengah): Galat Sampling dan Distribusi Sampling**

Soal: Rata-rata IQ populasi dewasa Indonesia adalah μ = 100 dengan σ = 15. Seorang peneliti mengambil sampel n = 25 orang dan menghitung x̄.

(a) Jika peneliti mengambil 1.000 sampel (masing-masing n = 25), apa yang diharapkan terjadi pada distribusi 1.000 nilai x̄?
(b) Pada rentang apa kira-kira 95% dari nilai x̄ akan berada?

*Pembahasan:*
(a) Distribusi 1.000 nilai x̄ akan mendekati **distribusi normal** dengan:
- Rata-rata = μ = 100 (rata-rata distribusi sampling sama dengan rata-rata populasi)
- Galat baku = σ/√n = 15/√25 = 15/5 = 3

Sebagian besar x̄ akan mengelompok di sekitar 100, dengan semakin sedikit yang menjauh. Bentuknya lonceng.

(b) Dalam distribusi normal, 95% data berada dalam rentang μ ± 1,96σ. Untuk distribusi sampling:
- Batas bawah: 100 − 1,96(3) = 100 − 5,88 = 94,12
- Batas atas: 100 + 1,96(3) = 100 + 5,88 = 105,88

Jadi 95% dari rata-rata sampel akan berada antara 94,12 dan 105,88. Artinya: jika peneliti hanya mengambil **satu** sampel n = 25, ada 95% kemungkinan x̄-nya berada dalam rentang itu. Ini adalah dasar dari **interval kepercayaan** yang akan dipelajari di part 4.

**Contoh 3 (Menantang/HOTS): Membandingkan Distribusi Sampling untuk n Berbeda**

Soal: Populasi pendapatan bulanan (ribu rupiah) di suatu kota memiliki μ = 5.000 dan σ = 1.200. Seorang mahasiswa magang mengambil sampel n = 36, sementara dosen pembimbingnya mengambil sampel n = 144.

(a) Hitung galat baku untuk kedua sampel.
(b) Bandingkan: distribusi sampling mana yang lebih "rapat" di sekitar μ? Mengapa?
(c) Seandainya x̄ mahasiswa = 4.850 dan x̄ dosen = 5.100, sampel mana yang memberikan kesimpulan lebih meyakinkan tentang μ? Jelaskan!

*Pembahasan:*
(a) Galat baku mahasiswa: σ/√36 = 1.200/6 = **200**
Galat baku dosen: σ/√144 = 1.200/12 = **100**

(b) Distribusi sampling dosen (n = 144) lebih rapat di sekitar μ karena galat bakunya lebih kecil (100 vs 200). Ini berarti x̄ dari sampel besar cenderung lebih dekat ke μ.

(c) Ini pertanyaan jebakan yang menarik!

- x̄ mahasiswa = 4.850, galat baku = 200 → selisih dari μ = |4.850 − 5.000| = 150 = 0,75 galat baku.
- x̄ dosen = 5.100, galat baku = 100 → selisih dari μ = |5.100 − 5.000| = 100 = **1,0 galat baku**.

Meskipun x̄ mahasiswa lebih jauh secara absolut dari μ (150 vs 100), secara relatif terhadap galat bakunya, x̄ mahasiswa hanya berjarak 0,75 galat baku, sedangkan x̄ dosen berjarak 1,0 galat baku. Dalam distribusi normal, x̄ yang berjarak 0,75 galat baku dari μ lebih "biasa" (probabilitas lebih besar) daripada yang 1,0 galat baku.

Tapi ini TIDAK berarti sampel mahasiswa lebih baik! Sampel dosen (n = 144) tetap lebih dapat diandalkan karena galat bakunya lebih kecil — kita bisa lebih yakin bahwa x̄ dosen mendekati μ. Perbedaan x̄ dosen = 5.100 dari μ = 5.000 mungkin karena **bias sampling**, bukan karena galat sampling acak.

Pelajaran: **besarnya galat sampling tidak bisa dihilangkan dengan statistik** — yang bisa kita lakukan adalah mengukurnya dan memasukkannya dalam kesimpulan. Sampel yang lebih besar mengurangi galat sampling, tapi tidak menghilangkan bias.

## Miskonsepsi Umum

- ❌ "x̄ (rata-rata sampel) dan μ (rata-rata populasi) itu pada akhirnya sama." → ✅ x̄ adalah **taksiran** dari μ, bukan μ itu sendiri. Dalam praktiknya, x̄ hampir selalu berbeda dari μ — bahkan untuk sampel yang diambil dengan sempurna. Perbedaan inilah yang disebut **galat sampling** dan itulah mengapa kita butuh statistika inferensial.
- ❌ "Distribusi sampling rata-rata adalah distribusi dari data asli yang sudah kita kumpulkan." → ✅ Bukan. Distribusi sampling adalah distribusi dari **statistik** (misalnya x̄) yang diperoleh dari **banyak sampel**. Dalam praktik nyata, kita hanya mengambil satu sampel — distribusi sampling adalah konsep teoretis yang digunakan untuk mengukur ketidakpastian.
- ❌ "Simpangan baku (σ) sama saja dengan galat baku (σ/√n)." → ✅ Keduanya berbeda. σ mengukur penyebaran **data individu** dalam populasi. σ/√n mengukur penyebaran **rata-rata sampel** di sekitar μ. Galat baku selalu lebih kecil dari σ (karena dibagi √n).
- ❌ "Statistik adalah 'hanya angka' sedangkan parameter adalah angka yang 'lebih benar'." → ✅ Parameter memang nilai sejati, tapi sering tidak diketahui. Statistik adalah yang bisa kita hitung — dan dengan alat inferensial yang tepat, statistik bisa menjadi taksiran yang sangat baik. Jangan meremehkan statistik hanya karena ia "hanya dari sampel".

## Koneksi & Aplikasi

**Koneksi ke subtopik lain:** Parameter vs statistik adalah dasar untuk **interval kepercayaan** (part 4): interval kepercayaan dibangun dari x̄ (statistik) untuk menaksir μ (parameter). Juga dasar untuk **uji hipotesis** (part 5): H₀ dirumuskan dalam parameter, diuji dengan statistik.

**Aplikasi dunia nyata:**
- **Penelitian medis:** Ketika sebuah studi melaporkan "rata-rata penurunan tekanan darah 8 mmHg pada kelompok obat (x̄)", parameter yang sebenarnya ingin diketahui adalah "rata-rata penurunan tekanan darah populasi (μ)". Distribusi sampling digunakan untuk menghitung apakah hasil ini signifikan secara statistik.
- **Jaminan kualitas:** Pabrik menetapkan spesifikasi produk dalam parameter (μ = berat bersih 250 gram). Setiap jam, teknisi mengambil sampel dan menghitung x̄. Jika x̄ mulai menjauh dari μ secara signifikan — berdasarkan distribusi sampling — proses produksi dihentikan dan disetel ulang.

## Latihan Mandiri

1. Sebuah populasi memiliki μ = 50 dan σ = 10. Jika diambil sampel n = 25, hitung rata-rata dan galat baku dari distribusi sampling x̄!
2. Jelaskan perbedaan antara "simpangan baku populasi (σ)" dan "galat baku rata-rata (σ/√n)"! Mengapa galat baku lebih kecil?
3. Peneliti A mengambil sampel n = 30, peneliti B mengambil sampel n = 120 dari populasi yang sama. Siapa yang distribusi sampling x̄-nya lebih sempit? Berapa kali lebih sempit?
4. (HOTS) Dalam sebuah eksperimen, seorang peneliti menemukan x̄ = 105, jauh dari μ yang diduga = 100. Apakah ini bukti bahwa dugaannya salah? Faktor apa saja yang perlu dipertimbangkan sebelum menyimpulkan? Kaitkan dengan konsep galat sampling dan distribusi sampling!

## Kunci Jawaban

1. Rata-rata distribusi sampling = μ = 50. Galat baku = σ/√n = 10/√25 = 10/5 = 2.
2. σ mengukur penyebaran data individu (satu nilai bisa jauh dari μ). σ/√n mengukur penyebaran rata-rata sampel (rata-rata dari banyak data cenderung lebih dekat ke μ — efek "rata-rata mengkompensasi ekstrem"). Galat baku lebih kecil karena pembagi √n.
3. Distribusi sampling peneliti B lebih sempit. Galat baku A = σ/√30, galat baku B = σ/√120 = σ/(2√30) = setengah galat baku A. Jadi distribusi B 2 kali lebih sempit.
4. x̄ = 105 dengan n kecil dan σ besar bisa saja terjadi karena galat sampling biasa. Yang perlu dipertimbangkan: (a) ukuran sampel (makin kecil n, makin besar kemungkinan x̄ jauh dari μ), (b) simpangan baku populasi (makin besar σ, makin besar variasi), (c) tingkat signifikansi yang dipilih. Hitung dulu z = (x̄ − μ)/(σ/√n) dan lihat probabilitasnya. Jika probabilitasnya kecil (misal < 5%), baru ada bukti bahwa dugaan μ = 100 mungkin salah. (Ini adalah uji hipotesis — akan dibahas di part 5.)

## Rangkuman

- **Parameter** (μ, σ) adalah ukuran populasi — tetap, sering tidak diketahui. **Statistik** (x̄, s) dihitung dari sampel — bervariasi antar sampel, digunakan untuk menaksir parameter.
- **Distribusi sampling rata-rata** adalah distribusi teoretis dari x̄ jika kita mengambil banyak sampel — berpusat di μ dengan penyebaran σ/√n.
- **Galat baku** (σ/√n) mengukur ketidakpastian estimasi — lebih kecil untuk sampel yang lebih besar.
- Perbedaan antara x̄ dan μ disebut **galat sampling** — wajar dan selalu ada. Tugas statistika inferensial adalah mengukur dan mengelola ketidakpastian ini.
- Konsep distribusi sampling adalah jembatan antara **statistik deskriptif** (yang kita hitung dari data) dan **statistika inferensial** (kesimpulan tentang populasi).
