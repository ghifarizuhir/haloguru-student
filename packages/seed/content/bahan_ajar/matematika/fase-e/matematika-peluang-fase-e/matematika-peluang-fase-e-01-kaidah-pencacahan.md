---
source_slug: matematika-peluang-fase-e
part: 1
part_title: Kaidah Pencacahan
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 1: Kaidah Pencacahan"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Kaidah Pencacahan

## Tujuan Bagian

Di bagian ini kita gali lebih dalam aturan penjumlahan dan perkalian — bukan cuma hafal kapan pakai "+" dan kapan "×". Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** kedua aturan itu logis dari sudut pandang himpunan dan diagram pohon.
- Membedakan soal yang tersamar (pertanyaan riil vs set-up soal) dengan percaya diri.
- Menangani masalah pencacahan berlapis (tiga tahap atau lebih) tanpa bingung.
- Menghindari perangkap klasik: "ketika urutan tidak penting vs penting", "atau eksklusif vs inklusif".

## Konsep Mendalam

Mari kita mulai dari yang sangat dasar: **mengapa kita butuh aturan ini?**

Bayangkan kamu ingin tahu "berapa banyak cara" sesuatu dapat terjadi. Cara paling brutal adalah mendaftar satu per satu — tapi itu lambat dan rentan kesalahan, apalagi kalau jumlahnya ratusan atau jutaan. Aturan pencacahan memberi kita jalan pintas.

**Aturan Penjumlahan — Pilihan "Atau" yang Terpisah**

Konsep intinya: kalau kamu memilih *salah satu* dari beberapa pilihan yang **tidak bisa bersamaan**, jumlah caranya adalah gabungan semua pilihan itu.

Kenapa? Karena setiap pilihan *diskjoint* (tidak overlap). Kalau kamu pilih bus, kamu tidak bisa pilih kereta di waktu yang sama. Jadi kalau ada 3 rute bus dan 2 rute kereta, total cara = 3 + 2 = 5. Tidak ada pembelian ganda.

Formalnya: jika himpunan A dan B tidak punya irisan (A ∩ B = ∅), maka |A ∪ B| = |A| + |B|.

**Aturan Perkalian — Tahap Berurutan "Dan"**

Konsep intinya: kalau kamu melakukan beberapa tahap **berurutan**, dan tiap tahap punya pilihan sendiri, maka total cara adalah perkalian jumlah pilihan tiap tahap.

Kenapa? Karena tiap pilihan di tahap 1 bisa dikombinasikan dengan *semua* pilihan di tahap 2. Jadi kalau tahap 1 ada 3 pilihan dan tahap 2 ada 4 pilihan, total = 3 × 4 = 12 pasangan berbeda. Ini konsekuensi langsung dari "perkalian adalah penjumlahan berulang".

Formalnya: |A × B| = |A| × |B| (produk Cartesius).

**Diagram Pohon sebagai Alat Visualisasi**

Diagram pohon adalah cara terbaik untuk *melihat* mengapa perkalian bekerja. Misalnya, pilih baju (3) lalu celana (4):

```
Baju
├─ Baju A
│  ├─ Celana 1 → (A,1)
│  ├─ Celana 2 → (A,2)
│  ├─ Celana 3 → (A,3)
│  └─ Celana 4 → (A,4)
├─ Baju B
│  ├─ Celana 1 → (B,1)
│  ├─ Celana 2 → (B,2)
│  ├─ Celana 3 → (B,3)
│  └─ Celana 4 → (B,4)
└─ Baju C
   ├─ Celana 1 → (C,1)
   ├─ Celana 2 → (C,2)
   ├─ Celana 3 → (C,3)
   └─ Celana 4 → (C,4)
```

Lihat? Tiap cabang pertama (3 baju) bercabang lagi 4 kali. Total ujung = 3 × 4 = 12. Diagram pohon membuat ini **visual dan tidak terbantahkan**.

**Soal Berlapis (Tiga Tahap atau Lebih)**

Aturan perkalian tetap berlaku kalau tahapnya lebih dari dua. Misalnya: pilih menu nasi (5 pilihan), lauk (3 pilihan), dan minuman (4 pilihan). Total = 5 × 3 × 4 = **60 paket makan berbeda**.

Kunci: asalkan tahap-tahapnya **independen** (pilihan di tahap 1 tidak membatasi pilihan di tahap 2), kamu tinggal kalikan.

**Jebakan: "Atau" Inklusif vs Eksklusif**

Perhatian! Aturan penjumlahan m + n hanya berlaku kalau kedua himpunan **benar-benar tidak overlap**. Contoh salah: "Berapa banyak siswa yang menyukai matematika atau fisika?" Kalau ada siswa yang suka keduanya, kamu tidak bisa langsung jumlahkan — kamu harus kurangi yang dobel. Ini adalah awal dari prinsip inklusi-eksklusi.

## Contoh Bertingkat

**Contoh 1: Mudah — Pilihan Tunggal, Sekuensial**

Kamu ingin membeli minuman. Kedai A punya 5 minuman berbeda, kedai B punya 4 minuman berbeda (dan keduanya kedai terpisah). Berapa banyak cara kamu memilih minuman dari salah satu kedai?

*Pembahasan:*

Ini adalah "atau" yang jelas: kamu ke kedai A *atau* kedai B, bukan keduanya. Karena tidak overlap, gunakan penjumlahan.

Total cara = 5 + 4 = **9 minuman**.

**Contoh 2: Menengah — Tahap Berurutan, Perkalian**

Kamu mendaftar untuk ujian masuk. Ujian terdiri dari tiga sesi: tes tulis (dijadwalkan di 4 ruang berbeda), tes lisan (dijadwalkan di 3 ruang berbeda), dan wawancara (dijadwalkan di 2 ruang berbeda). Berapa banyak jadwal unik yang bisa kamu dapatkan?

*Pembahasan:*

Tahap 1: pilih ruang tes tulis → 4 pilihan
Tahap 2: pilih ruang tes lisan → 3 pilihan
Tahap 3: pilih ruang wawancara → 2 pilihan

Karena ketiga tahap dilakukan berurutan dan pilihan di satu tahap tidak membatasi tahap berikutnya, gunakan perkalian.

Total jadwal = 4 × 3 × 2 = **24 jadwal berbeda**.

**Contoh 3: Menantang (HOTS) — Kombinasi Penjumlahan dan Perkalian**

Sebuah restoran kafe menawarkan paket sarapan dengan dua pilihan: **Paket A** (pilih 1 dari 3 nasi + 1 dari 2 lauk uler) atau **Paket B** (pilih 1 dari 4 roti + 1 dari 3 jenis selai). Berapa banyak paket sarapan berbeda yang bisa dipesan?

*Pembahasan:*

Tahap 1: Pilih paket A **atau** Paket B (penjumlahan)

Kalau pilih Paket A:
- Nasi: 3 pilihan
- Lauk: 2 pilihan
- Total kombinasi = 3 × 2 = 6

Kalau pilih Paket B:
- Roti: 4 pilihan
- Selai: 3 pilihan
- Total kombinasi = 4 × 3 = 12

Karena keduanya "atau", bukan "dan", gunakan penjumlahan:

Total paket = 6 + 12 = **18 paket berbeda**.

Perhatikan strategi: dalam soal kompleks, identifikasi dulu tahap apa saja (perkalian dalam tahap), lalu irisan apa saja (penjumlahan antar cabang).

## Miskonsepsi Umum

- ❌ "Aturan penjumlahan berarti tambah semua angka yang ada di soal." → ✅ Penjumlahan hanya untuk pilihan yang **terpisah dan tidak bisa bersamaan**. Kalau overlap, kamu perlu kurangi yang dobel (inklusi-eksklusi).

- ❌ "Kalau ada tiga tahap, gunakan penjumlahan." → ✅ Tiga atau lebih tahap **berurutan** tetap pakai **perkalian**. Penjumlahan untuk pilihan-pilihan yang terpisah *di titik keputusan yang sama*.

- ❌ "Urutan tidak penting dalam aturan pencacahan." → ✅ Urutan penting untuk menentukan apakah itu tahap berurutan (perkalian) atau pilihan terpisah (penjumlahan). Untuk pertanyaan "urutan penting?" itu hal lain — itu tentang permutasi vs kombinasi.

## Koneksi & Aplikasi

Aturan pencacahan adalah fondasi dari **permutasi dan kombinasi** — kamu akan pakai perkalian berkali-kali saat menghitung nPr atau nCr.

**Aplikasi Dunia Nyata:**

- **Sistem PIN/Password:** berapa PIN 4-digit? Digit 1 bisa 0–9 (10 pilihan), digit 2 bisa 0–9 (10 pilihan), dst. Total = 10 × 10 × 10 × 10 = 10⁴ = **10.000 PIN**.

- **Plat Nomor Kendaraan:** sering format `[2 huruf] - [4 angka] - [2 huruf]`. Total = 26² × 10⁴ × 26² = **676 × 10.000 × 676 ≈ 4,57 miliar plat** (makanya plat nomor tidak akan habis dalam waktu dekat!).

- **Menu Kombinasi Restoran:** meningkatkan variasi menu dengan aturan perkalian. Semakin banyak pilihan di tiap tahap, semakin besar jumlah paket unik.

## Latihan Mandiri

1. Kamu ingin bepergian dari kota A ke kota C. Dari A ke B ada 3 jalan, dari B ke C ada 4 jalan. Berapa banyak rute berbeda dari A ke C melewati B?

2. Kamu memesan pizza dengan pilihan: 1 ukuran (kecil, sedang, besar), 1 alas (tipis, tebal), dan 1 topping (keju, pepperoni, jamur, daging). Berapa banyak pizza berbeda yang bisa dipesan?

3. Dari rumah, kamu bisa naik bus (2 rute), kereta (3 rute), atau ojek (bisa setiap saat). Berapa banyak cara transportasi berbeda ke sekolah?

4. (HOTS) Kode produk di toko terdiri dari: 1 huruf kapital (dari 26), diikuti 3 angka (dari 0–9), lalu 1 huruf kapital lagi. Berapa banyak kode unik yang bisa dibuat? Kalau setiap hari dibuat 100 kode baru, dalam berapa hari semua kode habis?

## Kunci Jawaban

1. Dari A ke C melewati B adalah tahap berurutan: (A→B) kemudian (B→C). Gunakan perkalian: 3 × 4 = **12 rute**.

2. Ukuran (3 pilihan), alas (2 pilihan), topping (4 pilihan). Tahap berurutan berdasarkan pemesan: 3 × 2 × 4 = **24 pizza berbeda**.

3. Naik bus (2 rute), kereta (3 rute), atau ojek (tak terhitung). Karena "atau", gunakan penjumlahan. Asumsi ojek = 1 cara: 2 + 3 + 1 = **6 cara**. (Atau jika ojek banyak varian, perlu clarifikasi soal.)

4. Kode: [huruf(26)] - [digit(10)] - [digit(10)] - [digit(10)] - [huruf(26)]. Total = 26 × 10 × 10 × 10 × 26 = 26² × 10³ = 676 × 1.000 = **676.000 kode unik**. Hari yang diperlukan = 676.000 ÷ 100 = **6.760 hari ≈ 18,5 tahun**.

## Rangkuman

- **Aturan penjumlahan** (m + n) dipakai untuk pilihan-pilihan yang **saling terpisah** ("atau" eksklusif).
- **Aturan perkalian** (m × n) dipakai untuk tahap berurutan yang **independen** ("dan" sekuensial).
- Diagram pohon adalah alat visual terbaik untuk melihat struktur dan memverifikasi jawaban.
- Masalah berlapis (3+ tahap) tetap pakai perkalian, selama tahap-tahapnya independen.
- Hati-hati dengan "atau" inklusif (ada overlap) — gunakan prinsip inklusi-eksklusi dengan mengurangi irisan.
