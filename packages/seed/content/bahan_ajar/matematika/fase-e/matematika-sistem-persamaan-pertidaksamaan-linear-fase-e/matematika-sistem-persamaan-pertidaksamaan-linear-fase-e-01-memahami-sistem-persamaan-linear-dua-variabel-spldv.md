---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 1
part_title: Memahami Sistem Persamaan Linear Dua Variabel (SPLDV)
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 1: Memahami Sistem Persamaan Linear Dua Variabel (SPLDV)"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Memahami Sistem Persamaan Linear Dua Variabel (SPLDV)

## Tujuan Bagian

- Menjelaskan **kenapa** kita butuh dua persamaan untuk menemukan dua nilai — bukan sekadar "karena ada dua variabel".
- Memahami interpretasi geometris SPLDV sebagai perpotongan dua garis di bidang koordinat.
- Menentukan **berapa banyak solusi** yang mungkin (satu, nol, atau tak hingga) dan mengapa.
- Membedakan SPLDV yang konsisten, inkonsisten, dan dependent.

## Konsep Mendalam

Mari kita mulai dengan pertanyaan dasar: **kenapa satu persamaan tidak cukup?**

Jika aku bilang "x + y = 7", ada banyak pasangan (x, y) yang memenuhi: (0, 7), (1, 6), (2, 5), (3, 4), dan seterusnya. Tanpa informasi tambahan, kamu tidak bisa menentukan nilai x dan y secara unik.

Tapi jika aku tambahkan persamaan kedua, misalnya "x − y = 1", sekarang kamu punya dua syarat yang harus dipenuhi bersamaan. Kombinasi kedua syarat ini akhirnya "mencubit" nilai x dan y hingga hanya ada satu pasangan yang memenuhi: (4, 3).

**Interpretasi Geometris:**

Setiap persamaan linear ax + by = c, ketika digambar di bidang koordinat, menghasilkan sebuah **garis lurus**. Sistem dua persamaan berarti **dua garis** di bidang yang sama. Solusi SPLDV adalah titik yang terletak pada kedua garis — alias **titik potong kedua garis**.

**Kemungkinan yang Terjadi:**

Sekarang, persilangan dua garis di bidang datar hanya bisa terjadi tiga cara:

1. **Berpotongan di satu titik** → **Tepat satu solusi**
   - Kedua garis miring ke arah berbeda (gradien berbeda).
   - Contoh: y = 2x + 3 dan y = −x + 6. Mereka bertemu di satu titik unik.
   - Keadaan: Sistem **konsisten** (memiliki solusi).

2. **Sejajar (tidak pernah bertemu)** → **Tidak ada solusi**
   - Kedua garis memiliki gradien sama, tapi konstanta berbeda.
   - Contoh: y = 2x + 3 dan y = 2x + 5. Mereka berjalan paralel selamanya.
   - Keadaan: Sistem **inkonsisten** (tidak memiliki solusi).

3. **Berimpit (sama persis)** → **Tak hingga solusi**
   - Kedua persamaan sebenarnya adalah garis yang identik — hanya ditulis berbeda.
   - Contoh: 2x + y = 5 dan 4x + 2y = 10. Persamaan kedua adalah 2 kali persamaan pertama.
   - Keadaan: Sistem **dependent** (variabel bergantung; tak hingga kombinasi memenuhi).

**Cara Membedakan Tiga Kasus (dari koefisien):**

Untuk SPLDV:
- a₁x + b₁y = c₁
- a₂x + b₂y = c₂

Bandingkan rasio koefisien:
- Jika a₁/a₂ ≠ b₁/b₂ → satu solusi (berpotongan)
- Jika a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → tidak ada solusi (sejajar)
- Jika a₁/a₂ = b₁/b₂ = c₁/c₂ → tak hingga solusi (berimpit)

Contoh konkret: 2x + 3y = 8 dan 4x + 6y = 15.
Rasio: 2/4 = 1/2, 3/6 = 1/2, tapi 8/15 ≠ 1/2. Jadi sistem tidak punya solusi (sejajar).

## Contoh Bertingkat

**Contoh 1 (Mudah): Satu Solusi Jelas**

Tentukan berapa banyak solusi SPLDV: x + y = 5 dan x − y = 1.

*Pembahasan:*
Ubah menjadi bentuk y = mx + b:
- Persamaan 1: y = −x + 5 (gradien = −1)
- Persamaan 2: y = x − 1 (gradien = 1)

Gradien berbeda (−1 ≠ 1) → kedua garis berpotongan di satu titik.

Jadi sistem memiliki **satu solusi** (dapat diverifikasi: solusinya adalah (3, 2)).

---

**Contoh 2 (Menengah): Memahami Rasio Koefisien**

Tentukan berapa banyak solusi: 3x − 2y = 6 dan −6x + 4y = −12.

*Pembahasan:*
Bandingkan rasio koefisien:
- a₁/a₂ = 3/−6 = −1/2
- b₁/b₂ = −2/4 = −1/2
- c₁/c₂ = 6/−12 = −1/2

Semua rasio sama (−1/2 = −1/2 = −1/2) → kedua persamaan mewakili **garis yang sama**.

Jadi sistem memiliki **tak hingga solusi** (persamaan kedua adalah −2 kali persamaan pertama).

---

**Contoh 3 (Menantang/HOTS): Kondisi Khusus & Interpretasi**

Tentukan nilai k agar SPLDV berikut tidak memiliki solusi: 2x + ky = 6 dan 4x + 8y = 12.

*Pembahasan:*
Agar tidak ada solusi, kedua garis harus sejajar (sama gradien, beda konstanta).

Sederhanakan persamaan kedua: 4x + 8y = 12 → x + 2y = 3 (bagi 4).

Ubah persamaan pertama menjadi bentuk yang sama:
2x + ky = 6

Agar koefisien x dan y memiliki rasio yang sama dengan persamaan kedua:
2/1 = k/2 (rasio koefisien)
k = 4

Verifikasi: 2x + 4y = 6 dan x + 2y = 3. Persamaan pertama adalah 2 kali persamaan kedua → garis identik → tak hingga solusi.

Tunggu, kita mau "tidak ada solusi", bukan "tak hingga". Jadi k ≠ 4.

Untuk tidak ada solusi, gradien harus sama tapi persamaan berbeda. Gradien persamaan kedua (x + 2y = 3) adalah −1/2.

Gradien persamaan pertama: −2/k (dari 2x + ky = 6 → y = −(2/k)x + 6/k).

Agar sejajar: −2/k = −1/2 → k = 4.

Tapi jika k = 4, kedua persamaan identik. Untuk tidak ada solusi, kita perlu "hampir identik" tapi konstanta berbeda.

Bentuk persamaan kedua: x + 2y = 3. Kalikan 2: 2x + 4y = 6.

Jadi jika k = 4, persamaan pertama adalah 2x + 4y = 6 (identik dengan persamaan kedua).

Untuk tidak ada solusi dengan k = 4, kita ubah konstanta persamaan pertama menjadi bukan 6. Contoh: 2x + 4y = 10 (sejajar dengan x + 2y = 3, tapi tidak sama).

Maka sistem 2x + 4y = 10 dan 4x + 8y = 12 tidak memiliki solusi. Dalam hal ini, k = 4 dan konstanta pertama harus ≠ 6.

## Miskonsepsi Umum

- ❌ "Kalau ada dua variabel, pasti butuh dua persamaan untuk mencari solusinya." → ✅ Benar, tapi alasan pastinya adalah karena setiap persamaan memberikan **satu kendala geometris** (satu garis). Dua garis itu (berpotongan) menentukan satu titik unik. Kalau hanya satu persamaan, titiknya tidak unik — ada tak hingga kombinasi.

- ❌ "Dua garis yang berbeda pasti berpotongan di satu titik." → ✅ Tidak selalu! Dua garis bisa sejajar (tidak pernah bertemu) atau berimpit (sama persis). Hanya garis dengan gradien berbeda yang pasti berpotongan di satu titik.

- ❌ "Jika a₁/a₂ = b₁/b₂, pasti sistem memiliki solusi." → ✅ Belum tentu! Rasio koefisien yang sama hanya berarti garis sejajar atau berimpit. Jika juga c₁/c₂ sama, berimpit (tak hingga solusi). Jika c₁/c₂ berbeda, sejajar (tidak ada solusi).

## Koneksi & Aplikasi

Konsep ini nyambung langsung ke metode-metode yang akan datang (substitusi, eliminasi, gabungan) — setiap metode itu sebenarnya cara berbeda untuk "menemukan titik potong" tanpa harus menggambar garis.

**Aplikasi Dunia Nyata:**

- **Masalah Harga Kantin**: Dua nota pembelian → dua persamaan → cari harga per item.
- **Analisis Kimia**: Mencampurkan dua larutan dengan konsentrasi berbeda → berapa volume masing-masing agar dapat konsentrasi target?
- **Perencanaan Produksi**: Pabrik punya dua mesin dengan kapasitas berbeda. Berapa jam masing-masing harus beroperasi untuk produksi tepat sesuai target?

## Latihan Mandiri

1. Tentukan berapa banyak solusi SPLDV berikut (tanpa menyelesaikan):
   - 2x + y = 4 dan x − y = 2

2. Ubah 3x + 6y = 9 dan x + 2y = 3 ke bentuk y = mx + b. Apa kesimpulanmu tentang banyak solusi?

3. Tentukan nilai m agar sistem 2x + my = 5 dan 4x + 2y = 10 memiliki tak hingga solusi.

4. Gambar kedua garis dari SPLDV: x = 2 dan y = 3. Apakah mereka berpotongan? Kalau ya, di titik mana? Berapa solusinya?

5. Sistem 2x − y = 3 dan 4x − 2y = 8. Analisis dengan rasio koefisien. Apa kesimpulan tentang solusinya?

## Kunci Jawaban

1. **2x + y = 4 dan x − y = 2**
   - Bentuk: y = −2x + 4 (gradien −2) dan y = x − 2 (gradien 1).
   - Gradien berbeda → **satu solusi**.

2. **3x + 6y = 9 dan x + 2y = 3**
   - Persamaan 1: y = −½x + 1.5 ; Persamaan 2: y = −½x + 1.5.
   - Identik → **tak hingga solusi**.

3. **Tentukan m agar 2x + my = 5 dan 4x + 2y = 10 memiliki tak hingga solusi**
   - Rasio a: 2/4 = 1/2. Rasio c: 5/10 = 1/2.
   - Agar rasio b juga 1/2: m/2 = 1/2 → m = 1.

4. **x = 2 dan y = 3**
   - Garis x = 2 adalah vertikal, y = 3 adalah horizontal.
   - Mereka berpotongan di titik **(2, 3)**.
   - **Satu solusi**: (2, 3).

5. **2x − y = 3 dan 4x − 2y = 8**
   - Rasio: 2/4 = 1/2, −1/−2 = 1/2, tapi 3/8 ≠ 1/2.
   - Garis sejajar → **tidak ada solusi**.

## Rangkuman

- SPLDV adalah dua persamaan linear yang harus dipenuhi bersamaan; solusinya adalah pasangan (x, y) yang memenuhi kedua persamaan.
- Interpretasi geometris: masing-masing persamaan adalah sebuah garis, solusi SPLDV adalah titik potong kedua garis.
- Ada tiga kemungkinan banyak solusi: **satu** (garis berpotongan), **nol** (garis sejajar), atau **tak hingga** (garis berimpit).
- Cara membedakan: bandingkan rasio koefisien a₁/a₂, b₁/b₂, dan c₁/c₂.
- Sistem **konsisten** memiliki solusi (satu atau tak hingga); **inkonsisten** tidak memiliki solusi; **dependent** memiliki tak hingga solusi.
