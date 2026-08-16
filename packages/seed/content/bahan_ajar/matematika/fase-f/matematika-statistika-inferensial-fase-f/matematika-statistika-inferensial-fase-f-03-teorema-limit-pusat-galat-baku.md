---
source_slug: matematika-statistika-inferensial-fase-f
part: 3
part_title: "Teorema Limit Pusat dan Galat Baku"
label: "Matematika - Statistika Inferensial (Fase F) — Bahan Ajar · Bag. 3: Teorema Limit Pusat dan Galat Baku"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Statistika Inferensial
difficulty: Menantang (HOTS)
---
# Teorema Limit Pusat dan Galat Baku

## Tujuan Bagian

Ini dia konsep paling keren dalam statistika inferensial — yang bikin para ilmuwan bisa tidur nyenyak karena tahu alat statistik mereka bekerja. Percaya nggak: **berapa pun bentuk distribusi populasi**, selama sampelnya cukup besar, distribusi rata-rata sampel akan berbentuk normal? Ini bukan sulap — ini Teorema Limit Pusat. Setelah bagian ini, kamu bakal bisa:
- Menjelaskan **Teorema Limit Pusat (Central Limit Theorem / CLT)** dengan intuisi, bukan cuma hafalan rumus.
- Menyebutkan syarat "n cukup besar" dan mengingat batas umumnya (n ≥ 30).
- Menghitung galat baku rata-rata dan menafsirkan maknanya.
- Menjelaskan **mengapa** galat baku mengecil jika n diperbesar — dan kenapa butuh n 4x lipat untuk galat baku setengahnya.

## Konsep Mendalam: Keajaiban CLT

Bayangkan distribusi populasi yang aneh: misalnya distribusi pendapatan di suatu negara, yang sangat **condong ke kanan** (skewed right) — banyak orang berpendapatan rendah, sedikit yang sangat kaya. Bentuknya nggak normal sama sekali.

Sekarang, ambil sampel n = 5 dari populasi ini, hitung rata-ratanya. Lakukan 1.000 kali. Seperti apa distribusi 1.000 rata-rata ini? Masih agak miring, tapi sudah lebih "lonceng" daripada populasi aslinya.

Sekarang ulangi dengan n = 30. Ambil 1.000 sampel, tiap sampel 30 orang. Buat histogram 1.000 x̄. **Wow — bentuknya sudah hampir normal sempurna!**

Itulah CLT: distribusi sampling rata-rata akan mendekati **distribusi normal** seiring bertambahnya n, terlepas dari bentuk distribusi populasi aslinya.

**Kenapa ini mengejutkan?** Karena populasi aslinya bisa berbentuk apa pun — uniform, eksponensial, bimodal — tapi rata-rata dari sampel-sampel akan selalu cenderung normal. Inilah yang membuat distribusi normal begitu istimewa dan kenapa ia muncul di mana-mana.

**Syaratnya:**
- Sampel harus **acak dan independen** (CLT hanya berlaku jika sampel benar-benar acak)
- n **cukup besar** (aturan praktis: n ≥ 30 untuk kebanyakan distribusi; jika populasi sudah normal, n berapa pun ok; jika populasi sangat skewed, butuh n > 30)

**Galat baku (standard error)** adalah simpangan baku dari distribusi sampling — ia mengukur seberapa jauh rata-rata sampel cenderung meleset dari μ. Rumusnya:

**σ_x̄ = σ / √n**

Dari rumus ini kita bisa lihat:
- Jika σ besar (data sangat bervariasi), galat baku besar — taksiran kita kurang presisi.
- Jika n besar, galat baku kecil — taksiran kita lebih presisi.
- Tapi karena σ di **dalam akar** √n, untuk mengecilkan galat baku menjadi setengahnya, n harus diperbesar **4 kali lipat** (bukan 2 kali). Ini konsekuensi penting: memperbaiki presisi butuh usaha yang makin besar.

## Contoh Bertingkat

**Contoh 1 (Mudah): Hitung Galat Baku**

Soal: Populasi nilai ujian memiliki simpangan baku σ = 12. Hitung galat baku untuk sampel dengan ukuran: (a) n = 16, (b) n = 36, (c) n = 144. Apa pola yang kamu lihat?

*Pembahasan:*
(a) σ_x̄ = 12 / √16 = 12/4 = **3**
(b) σ_x̄ = 12 / √36 = 12/6 = **2**
(c) σ_x̄ = 12 / √144 = 12/12 = **1**

**Pola:** Saat n dari 16 ke 36 (2,25 kali), galat baku dari 3 ke 2 (1,5 kali). Saat n dari 36 ke 144 (4 kali), galat baku dari 2 ke 1 (setengahnya). **Galat baku mengecil dengan faktor √(perubahan n).** Kalau n diperbesar 100 kali, galat baku mengecil 10 kali. Hubungan ini penting: menambah ukuran sampel memberikan **diminishing returns** pada presisi.

**Contoh 2 (Menengah): Aplikasi CLT dalam Kasus Nyata**

Soal: Sebuah startup melakukan survei kepuasan pengguna aplikasi mereka. Mereka mengambil sampel n = 50 pengguna dari total 50.000 pengguna aktif. Rata-rata kepuasan sampel = 7,8/10 dengan simpangan baku populasi σ = 1,5.

(a) Hitung galat baku rata-rata.
(b) Berdasarkan CLT, jika startup mengambil 1.000 sampel berbeda (masing-masing n = 50), bagaimana distribusi 1.000 x̄ tersebut?
(c) Dalam rentang apa 95% dari x̄-x̄ tersebut akan berada?

*Pembahasan:*
(a) σ_x̄ = σ/√n = 1,5/√50 = 1,5/7,071 ≈ **0,212**

(b) Berdasarkan CLT, karena n = 50 ≥ 30, distribusi sampling x̄ akan mendekati normal dengan:
- Rata-rata μ_x̄ = μ (rata-rata populasi — yang sebenarnya ingin diketahui)
- Galat baku = 0,212
Bentuknya lonceng, terpusat di sekitar μ.

(c) Dalam distribusi normal, 95% data dalam μ ± 1,96σ (tepatnya 1,96σ_x̄):
μ − 1,96(0,212) ≤ x̄ ≤ μ + 1,96(0,212)
μ − 0,416 ≤ x̄ ≤ μ + 0,416

Artinya: jika startup mengambil banyak sampel n = 50, 95% dari rata-rata sampel akan berjarak kurang dari 0,416 poin dari μ. Jadi kalau mereka melaporkan x̄ = 7,8, bisa dikatakan bahwa μ yang sebenarnya kemungkinan besar tidak akan lebih dari ~0,4 poin dari 7,8. (Ini adalah preview interval kepercayaan — dibahas detail di part 4.)

**Contoh 3 (Menantang/HOTS): Uji Intuisi — CLT vs Populasi Tak Normal**

Soal: Sebuah toko online mencatat waktu transaksi per pelanggan (dalam detik). Distribusinya sangat **condong ke kanan** — sebagian besar transaksi cepat (10-30 detik), tapi ada beberapa transaksi yang sangat lambat (sampai 300 detik) karena koneksi bermasalah. Populasinya jelas tidak normal. Manajer toko ingin menaksir rata-rata μ. Ia mengambil sampel n = 5, n = 30, dan n = 100.

(a) Untuk n = 5, apakah distribusi sampling x̄ akan normal? Mengapa?
(b) Untuk n = 30? Untuk n = 100?
(c) Seandainya σ = 40 detik, hitung galat baku untuk n = 100. Dengan tingkat kepercayaan 95%, seberapa lebar rentang di sekitar μ yang memuat 95% x̄?

*Pembahasan:*
(a) **n = 5 — TIDAK normal.** CLT belum bekerja untuk n sekecil ini dengan populasi yang sangat skewed. Distribusi sampling x̄ untuk n = 5 akan masih condong ke kanan, mirip populasi aslinya tapi sedikit lebih "bulat". Kalau kita menggunakan rumus normal untuk n = 5, kesimpulannya bisa sangat menyesatkan.

(b) **n = 30 — Mendekati normal.** CLT mulai bekerja. Meski populasi sangat skewed, distribusi sampling x̄ sudah cukup simetris dan berbentuk lonceng. Cukup normal untuk kebanyakan keperluan praktis.
**n = 100 — Sangat mendekati normal.** Distribusi sampling x̄ praktis sudah normal sempurna. CLT bekerja dengan baik.

(c) σ_x̄ = 40/√100 = 40/10 = **4 detik**

95% x̄ berada dalam μ ± 1,96(4) = μ ± 7,84 detik.

Ini artinya: walau populasi asli sangat skewed, distribusi sampling x̄ untuk n = 100 sudah normal dengan galat baku 4 detik. Manajer bisa yakin bahwa x̄ dari sampel n = 100 kemungkinan besar (95%) tidak meleset lebih dari ~7,8 detik dari μ. Kekuatan CLT!

## Miskonsepsi Umum

- ❌ "CLT mengatakan bahwa **populasi** akan menjadi normal jika n ≥ 30." → ✅ Bukan. CLT berbicara tentang **distribusi sampling rata-rata**, bukan populasi. Populasi tetap berbentuk apapun aslinya — tidak berubah. Yang menjadi normal adalah distribusi dari x̄ (rata-rata sampel) ketika kita mengambil banyak sampel.
- ❌ "n ≥ 30 adalah syarat mutlak yang selalu berlaku." → ✅ n ≥ 30 adalah aturan praktis (rule of thumb). Jika populasi sudah normal, n = 2 pun distribusi samplingnya normal. Jika populasi sangat skewed atau punya outlier ekstrem, mungkin butuh n = 50 atau 100. Jika populasinya uniform atau simetris, n = 15 sudah cukup. Konteks penting!
- ❌ "Galat baku = σ/√n, dan σ tidak pernah diketahui, jadi galat baku tidak bisa dihitung." → ✅ σ memang jarang diketahui, tapi kita bisa menaksirnya dengan s (simpangan baku sampel). Jadi dalam praktik, galat baku ditaksir dengan s/√n. Tidak persis sama, tapi untuk n ≥ 30, taksiran ini cukup baik.
- ❌ "CLT hanya berlaku untuk rata-rata, bukan untuk ukuran statistik lain." → ✅ Versi CLT yang paling terkenal memang untuk rata-rata, tapi ada juga versi untuk proporsi (CLT untuk proporsi). Untuk proporsi p̂: distribusi sampling p̂ mendekati normal jika np ≥ 10 dan n(1-p) ≥ 10.

## Koneksi & Aplikasi

**Koneksi ke subtopik lain:** CLT adalah fondasi **interval kepercayaan** (part 4) — karena kita bisa menggunakan distribusi normal untuk menghitung rentang. Juga fondasi **uji hipotesis** (part 5) — statistik uji z = (x̄ − μ₀)/(σ/√n) langsung berasal dari CLT. Tanpa CLT, seluruh inferensial statistika klasik tidak akan ada.

**Aplikasi dunia nyata:**
- **Kontrol kualitas di pabrik:** Setiap jam, teknisi mengambil sampel produk dan menghitung x̄. Berdasarkan CLT, mereka tahu distribusi x̄ seharusnya normal dengan μ target dan galat baku tertentu. Jika x̄ sampel terlalu jauh dari μ (misal lebih dari 2 galat baku), proses produksi perlu diperiksa — ini disebut **statistical process control (SPC)**.
- **Survei opini publik:** Lembaga survei melaporkan margin of error ±3% berdasarkan CLT. Mereka tahu bahwa proporsi sampel (p̂) untuk n yang cukup besar akan mendekati distribusi normal di sekitar proporsi populasi (p). Inilah yang membuat jajak pendapat bisa dipercaya — selama samplingnya acak dan representatif.

## Latihan Mandiri

1. Populasi memiliki σ = 20. Hitung galat baku untuk n = 25, n = 100, dan n = 400. Bandingkan: untuk mengecilkan galat baku menjadi setengah dari n = 25, berapa n yang dibutuhkan?
2. Mengapa Teorema Limit Pusat dianggap sebagai "salah satu hasil paling penting dalam statistika"? Sebutkan tiga implikasi praktisnya!
3. Sebuah populasi berbentuk bimodal (dua puncak) — misalnya campuran tinggi badan pria dan wanita. Jika diambil sampel n = 50, apakah distribusi sampling x̄ akan normal? Jelaskan menggunakan CLT!
4. (HOTS) Seorang peneliti mengambil sampel n = 10 dari populasi yang sangat skewed. Ia tetap menghitung interval kepercayaan menggunakan rumus normal (z). Apa yang salah dengan pendekatannya? Bagaimana seharusnya ia bertindak?

## Kunci Jawaban

1. n = 25: 20/5 = 4. n = 100: 20/10 = 2 (setengah dari n=25). n = 400: 20/20 = 1. Untuk mengecilkan galat baku dari 4 menjadi 2 (setengah), n harus diperbesar dari 25 ke 100 (4 kali lipat).
2. (a) Memungkinkan inferensi tentang μ tanpa mengetahui bentuk distribusi populasi. (b) Menjelaskan mengapa distribusi normal muncul di mana-mana di alam. (c) Mendasari interval kepercayaan, uji hipotesis, dan statistical process control.
3. Ya, untuk n = 50 CLT sudah bekerja. Distribusi sampling x̄ akan mendekati normal meskipun populasi bimodal. Intuisi: rata-rata dari 50 data — yang kadang pria kadang wanita — akan mengelompok di sekitar rata-rata keseluruhan populasi (sekitar rata-rata tinggi pria dan wanita). Bentuk bimodal asli "terhaluskan" oleh rata-rata.
4. Untuk n = 10 dengan populasi sangat skewed, CLT belum bekerja. Distribusi sampling x̄ masih skewed, bukan normal. Menggunakan rumus normal akan menghasilkan interval kepercayaan yang tidak akurat — probabilitas cakupan sebenarnya bisa jauh dari 95%. Seharusnya: (a) gunakan n yang lebih besar, (b) gunakan metode nonparametrik (bootstrap), atau (c) gunakan transformasi data agar lebih normal.

## Rangkuman

- **Teorema Limit Pusat (CLT):** untuk n cukup besar (≥ 30), distribusi sampling rata-rata mendekati normal — berapa pun bentuk distribusi populasi aslinya.
- CLT adalah fondasi yang memungkinkan statistika inferensial bekerja — tanpa asumsi tentang bentuk populasi, kita tetap bisa membuat kesimpulan dengan probabilitas yang terukur.
- **Galat baku** (σ/√n) mengukur presisi estimasi — makin kecil galat baku, makin presisi. Untuk mengecilkannya setengah, n harus 4 kali lipat (diminishing returns).
- Syarat CLT: sampel acak dan independen, n cukup besar (aturan praktis n ≥ 30; lebih besar untuk populasi yang sangat skewed).
- CLT tidak mengubah populasi — ia menjelaskan perilaku **rata-rata sampel**, bukan data individual.
