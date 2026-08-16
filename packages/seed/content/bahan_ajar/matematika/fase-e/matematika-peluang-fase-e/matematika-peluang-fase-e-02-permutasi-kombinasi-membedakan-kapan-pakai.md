---
source_slug: matematika-peluang-fase-e
part: 2
part_title: Permutasi & Kombinasi — Membedakan Kapan Pakai
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 2: Permutasi & Kombinasi — Membedakan Kapan Pakai"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Permutasi & Kombinasi — Membedakan Kapan Pakai

## Tujuan Bagian

Bagian ini akan memecahkan kebingungan terbesar siswa: **kapan pakai permutasi, kapan kombinasi?** Setelah selesai, kamu bakal bisa:
- Membedakan permutasi dari kombinasi dari sudut pandang *makna* soal, bukan cuma rumusnya.
- Mengerti **kenapa** nPr = nCr × r! — dari logika, bukan hafalan.
- Mengidentifikasi "kata kunci tersembunyi" di soal yang memberi tahu jenis mana yang dipakai.
- Menangani varian: permutasi dengan pengulangan, permutasi siklik, dan kombinasi dengan syarat.

## Konsep Mendalam

**Permutasi: Urutan Penting**

Permutasi menghitung banyak cara **menyusun** sejumlah objek di mana **urutan membuat perbedaan**. Contoh paling jelas: menyusun orang untuk posisi berbeda.

Misal dari 5 orang (A, B, C, D, E) kita pilih 3 untuk posisi ketua, sekretaris, bendahara. Susunan (A-ketua, B-sekretaris, C-bendahara) **berbeda** dari (B-ketua, A-sekretaris, C-bendahara) — karena orang yang duduk di posisi ketua beda.

Rumus: **nPr = n! / (n − r)!**

Kenapa rumus ini? Logikanya begini:
- Posisi 1 (ketua): ada n pilihan
- Posisi 2 (sekretaris): ada (n−1) pilihan (satu orang sudah jadi ketua)
- Posisi 3 (bendahara): ada (n−2) pilihan
- Total = n × (n−1) × (n−2) = **n! / (n − r)!**

**Kombinasi: Urutan Tidak Penting**

Kombinasi menghitung banyak cara **memilih** sejumlah objek di mana **urutan tidak membuat perbedaan**. Contoh: memilih 3 orang sebagai anggota panitia (semuanya setara, tidak ada posisi khusus).

Susunan {A, B, C} adalah **sama** dengan {C, A, B} — keduanya adalah tim yang sama.

Rumus: **nCr = n! / (r! × (n − r)!)**

Kenapa rumus ini? Logikanya begini: jika kita hitung dengan permutasi, kita dapat nPr = 60 susunan. Tetapi karena urutan tidak penting, setiap kelompok 3 orang dihitung 3! = 6 kali (A-B-C, A-C-B, B-A-C, B-C-A, C-A-B, C-B-A — semua sama dalam konteks kombinasi). Jadi kita harus bagi dengan 3! untuk "menghilangkan" penghitungan ganda itu.

**Hubungan Permutasi dan Kombinasi**

Inilah kenapa **nPr = nCr × r!** — permutasi adalah kombinasi "dikali" dengan cara menyusun r objek.

Contoh konkret: dari 5 orang pilih 3.
- Kombinasi (hanya pilih, tidak ada urutan): 5C3 = 5! / (3! × 2!) = 120 / (6 × 2) = 10 kelompok.
- Permutasi (pilih *dan* susun): 5P3 = 5! / 2! = 120 / 2 = 60 susunan.
- Verifikasi: 60 = 10 × 6 = 10 × 3! ✓

**Kata Kunci di Soal**

Soal biasanya memberi tanda:

**Permutasi:**
- "Berapa banyak **susunan**...?"
- "Berapa banyak **urutan**...?"
- "Posisi **berbeda** (ketua, sekretaris, bendahara)..."
- "Rangkaian **berurutan** (kode PIN, plat nomor)..."
- "Menyusun **posisi tempat duduk**..."

**Kombinasi:**
- "Berapa banyak **cara memilih**...?"
- "Berapa banyak **kelompok**...?"
- "Anggota **setara** (panitia, tim, delegasi)..."
- "Memilih **sampel** (dari populasi)..."

Jebakan: soal tidak selalu bilang "urutan" atau "memilih" secara eksplisit — kamu perlu **membaca konteks** dan bertanya: "Apakah posisi/urutan membuat perbedaan dalam kehidupan nyata?"

## Contoh Bertingkat

**Contoh 1: Mudah — Permutasi Jelas**

Dari 4 pemain catur, kamu akan memilih 2 orang untuk pertandingan semi-final pertama dan pertandingan semi-final kedua. Berapa banyak cara memilihnya?

*Pembahasan:*

"Pertandingan semi-final pertama dan kedua" — ini berarti posisi **berbeda**. Pemain yang main di semi 1 beda dari yang main di semi 2 (mereka berlawan lawan yang beda). Ini adalah permutasi.

4P2 = 4! / (4 − 2)! = 4! / 2! = (4 × 3 × 2 × 1) / (2 × 1) = 24 / 2 = **12 cara**.

Kalau mau verifikasi manual: A-semi1/B-semi2, A-semi1/C-semi2, A-semi1/D-semi2, B-semi1/A-semi2, dst. — memang ada 12 pasangan unik.

**Contoh 2: Menengah — Kombinasi Jelas**

Dari 8 siswa di kelas, akan dipilih 3 orang untuk mengikuti kompetisi Matematika (ketiganya adalah anggota tim setara, tidak ada kapten). Berapa banyak cara memilihnya?

*Pembahasan:*

"Anggota tim setara" — urutan tidak penting. Memilih {Andi, Budi, Citra} sama saja dengan memilih {Citra, Budi, Andi}. Ini adalah kombinasi.

8C3 = 8! / (3! × 5!) = (8 × 7 × 6) / (3 × 2 × 1) = 336 / 6 = **56 cara**.

Perbandingan dengan permutasi: 8P3 = 8 × 7 × 6 = 336. Mengapa beda? Karena 56 × 3! = 56 × 6 = 336. Setiap kelompok 3 bisa disusun dalam 3! = 6 urutan, dan dalam konteks ini semua urutan "sama" (tim yang sama).

**Contoh 3: Menantang (HOTS) — Soal Tersembunyi Memerlukan Pekerjaan Dua Tahap**

Dari 10 peserta lomba, akan dipilih 3 orang pemenang: juara 1, juara 2, dan juara 3 (mereka akan menerima hadiah uang berbeda). Tetapi sebelumnya, dari 10 peserta itu, hanya 6 yang memenuhi syarat lolos penyisihan. Berapa banyak susunan pemenang yang mungkin?

*Pembahasan:*

**Tahap 1:** Dari 10 peserta, pilih 6 yang lolos penyisihan. Ini adalah kombinasi (urutan tidak penting, hanya perlu tahu siapa aja yang lolos).
6C10 — **Tunggu!** Itu salah. Soal bilang "hanya 6 yang memenuhi syarat lolos penyisihan" berarti 6 orang sudah ditentukan. Jadi tahap 1 sebenarnya sudah fix = 1 cara.

Atau soalnya mungkin: "dari 10 peserta, 6 di antaranya lolos, dst" — berarti 6 orang sudah jadi pool untuk juara.

**Tahap 2:** Dari 6 orang yang lolos, pilih 3 untuk juara 1, 2, 3 (posisi **berbeda**). Ini adalah permutasi.
6P3 = 6! / 3! = (6 × 5 × 4 × 3!) / 3! = 6 × 5 × 4 = **120 susunan**.

Jadi total susunan pemenang = **120**.

Pelajaran: soal kompleks sering melibatkan **dua tahap** — satu pilihan (kombinasi) dan satu penyusunan (permutasi).

## Miskonsepsi Umum

- ❌ "Permutasi selalu lebih besar dari kombinasi." → ✅ Benar, tapi hanya untuk n dan r yang sama. Konsepnya: nPr ≥ nCr dengan kesamaan hanya saat r = 0 atau r = 1 (tidak ada "pengurangan urutan").

- ❌ "Jika soal bilang 'memilih', pasti kombinasi." → ✅ Perhatikan konteks. "Memilih 3 orang untuk posisi ketua, sekretaris, bendahara" adalah permutasi, meski pakai kata "memilih" — karena posisi berbeda.

- ❌ "Kombinasi rumusnya nCr = n × (n−1) × … / r!" → ✅ Itu tidak lengkap. Rumus yang benar adalah nCr = n! / (r! × (n−r)!). Yang kamu tulis itu hanya pembilangnya.

- ❌ "Jika n = r, ada bedanya antara permutasi dan kombinasi." → ✅ Kalau memilih semua n objek dan menyusunnya, permutasi = n! sedangkan kombinasi = 1 (hanya 1 "kelompok" — semua objek). Berbeda! Logika: kalau harus pilih semua orang untuk 1 panitia setara, hanya ada 1 cara. Kalau harus susun semua orang di n posisi berbeda, ada n! cara.

## Koneksi & Aplikasi

- **Permutasi → Kode, PIN, Plat Nomor:** setiap posisi penting, urutan berbeda = kode berbeda.
- **Kombinasi → Sampel, Undian, Lotre:** kamu hanya peduli "siapa aja" yang terpilih, bukan urutan mereka.
- Keduanya fondasi untuk **peluang**: ruang sampel permutasi atau kombinasi?

**Aplikasi Dunia Nyata:**

- **Turnamen Olahraga:** Jika ada 8 peserta dan kamu ingin tahu banyaknya cara menyusun semifinal (misalnya 4 peserta yang maju ke semifinal lalu disusun bracket), itu **kombinasi** (pilih 4 dari 8) *dikali* **permutasi** (susun 4 ke bracket).

- **Lotere Angka:** Undian 6 angka dari 45 angka. Urutan ditarik tidak penting (yang penting adalah "set 6 angka" kamu). Ini **kombinasi**: 45C6 = 8.145.060 kombinasi. Sangat susah menang, kan?

## Latihan Mandiri

1. Dari 6 penari, akan dipilih 2 orang untuk pasangan pertama dan 2 orang untuk pasangan kedua pada sebuah acara. Berapa banyak cara memilihnya?

2. Sebuah kelas ingin membentuk komite disiplin yang terdiri dari 4 anggota (semua setara). Jika ada 12 siswa di kelas, berapa banyak cara membentuknya?

3. Dari 7 buku berbeda, berapa banyak cara menyusun 3 buku di atas rak (posisi penting)?

4. (HOTS) Dari 10 calon, akan dipilih presiden dan wakil presiden organisasi (2 posisi berbeda). Tetapi ketua harus dari kelas X dan wakil dari kelas XI. Ada 6 calon dari kelas X dan 4 dari kelas XI. Berapa banyak susunan yang mungkin?

## Kunci Jawaban

1. Pasangan pertama dan kedua adalah posisi berbeda. Tahap 1: pilih 2 dari 6 untuk pasangan 1 (kombinasi, karena dalam satu pasangan urutan tidak penting) = 6C2 = 15. Tahap 2: pilih 2 dari 4 yang tersisa untuk pasangan 2 = 4C2 = 6. Total = 15 × 6 = **90 cara**. (Catatan: jika "posisi pasangan" juga penting — pasangan 1 vs pasangan 2 membedakan konteks — ini adalah kombinasi bersyarat.)

2. Komite setara, jadi kombinasi: 12C4 = 12! / (4! × 8!) = (12 × 11 × 10 × 9) / (4 × 3 × 2 × 1) = 11.880 / 24 = **495 cara**.

3. Posisi rak penting (buku di posisi 1 beda dari posisi 2). Permutasi: 7P3 = 7! / 4! = 7 × 6 × 5 = **210 cara**.

4. Presiden (dari 6 calon kelas X): 6 pilihan. Wakil presiden (dari 4 calon kelas XI): 4 pilihan. Karena dua posisi terpisah, kalikan: 6 × 4 = **24 susunan** (bukan permutasi karena pool-nya sudah berbeda dari awal).

## Rangkuman

- **Permutasi** (nPr) untuk soal "susunan" atau "urutan" — posisi berbeda = susunan berbeda.
- **Kombinasi** (nCr) untuk soal "pemilihan" atau "kelompok" — urutan tidak penting, cuma perlu tahu anggotanya.
- **nPr = nCr × r!** — permutasi adalah kombinasi dikali jumlah cara menyusun r objek.
- Kunci membedakan: tanya diri "**Apakah urutan/posisi membuat perbedaan dalam konteks nyata?**" Jika ya → permutasi. Jika tidak → kombinasi.
- Soal kompleks sering butuh dua tahap: kombinasi untuk memilih, permutasi untuk menyusun.
