---
source_slug: matematika-fungsi-kuadrat-fase-e
part: 3
part_title: Tiga Cara Menyelesaikan Persamaan Kuadrat
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar · Bag. 3: Tiga Cara Menyelesaikan Persamaan Kuadrat"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Tiga Cara Menyelesaikan Persamaan Kuadrat

## Tujuan Bagian

Persamaan kuadrat ax² + bx + c = 0 muncul di mana-mana. Kuasai **tiga strategi** berbeda:
- **Pemfaktoran:** Cepat untuk akar rapi (bulat/sederhana).
- **Melengkapkan Kuadrat:** Prosedural, asal-usul rumus abc, memberi intuisi.
- **Rumus ABC:** Universal — bekerja untuk semua kasus, bahkan akar irasional.

## Konsep Mendalam: Tiga Filosofi Berbeda

### Pemfaktoran: Cari Dua Bilangan yang "Pas"

Ubah ax² + bx + c = 0 menjadi (x − x₁)(x − x₂) = 0.
Cari p, q dengan p + q = b/a dan p · q = c/a.
Lalu faktorkan dan selesaikan.

**Kelebihan:** Cepat, mental math cukup.
**Kelemahan:** Hanya efektif jika akar rapi.

### Melengkapkan Kuadrat: Ubah ke (x + p)² = q

Langkah:
1. Pindahkan konstanta: ax² + bx = −c
2. Bagi dengan a: x² + (b/a)x = −c/a
3. Tambah (b/2a)² ke kedua sisi
4. Selesaikan

**Kelebihan:** Selalu bisa. Memberi intuisi. **Asal-usul rumus abc**.
**Kelemahan:** Langkah lebih banyak.

### Rumus ABC: Aplikasi Langsung

x = (−b ± √(b² − 4ac)) / 2a

Hasil dari melengkapkan kuadrat yang sudah disederhanakan. Diskriminan D = b² − 4ac menceritakan banyak: dua akar, satu akar, atau tidak ada akar real.

**Kelebihan:** Universal, mesin, cepat.
**Kelemahan:** Mudah lupa tanda, tidak memberi intuisi geometri.

## Contoh Bertingkat

### Contoh Mudah: Pemfaktoran untuk Akar Rapi

Selesaikan x² − 5x + 6 = 0.

**Pembahasan:**

Cari dua bilangan dijumlahkan = −5, dikalikan = 6.
Jawab: −2 dan −3.
Faktor: (x − 2)(x − 3) = 0 → **x = 2 atau x = 3**.

### Contoh Menengah: Melengkapkan Kuadrat untuk Akar Irasional

Selesaikan x² − 4x + 1 = 0.

**Pembahasan:**

x² − 4x = −1
x² − 4x + 4 = −1 + 4 = 3
(x − 2)² = 3
x − 2 = ±√3
**x = 2 ± √3**

### Contoh Menantang (HOTS): Derivasi Rumus ABC

Tunjukkan rumus abc x = (−b ± √(b² − 4ac)) / 2a berasal dari melengkapkan kuadrat.

**Pembahasan:**

ax² + bx + c = 0
x² + (b/a)x + c/a = 0
x² + (b/a)x = −c/a
x² + (b/a)x + (b/2a)² = −c/a + b²/4a²
(x + b/2a)² = (b² − 4ac) / 4a²
x + b/2a = ±√(b² − 4ac) / 2a
x = −b/2a ± √(b² − 4ac) / 2a
**x = (−b ± √(b² − 4ac)) / 2a** ✓

## Miskonsepsi Umum

**❌ "Pemfaktoran selalu berhasil untuk semua persamaan kuadrat."**
✅ **Hanya efektif jika akar rasional/bulat.** Jika akarnya irasional atau kompleks, pemfaktoran dengan koefisien bulat tidak mungkin. Gunakan rumus abc untuk kasus seperti x² − 3x + 1 = 0 (akar irasional) atau x² + x + 1 = 0 (akar kompleks).

**❌ "Melengkapkan kuadrat tidak perlu dipelajari — rumus abc sudah cukup."**
✅ **Penting untuk intuisi dan derivasi.** Melengkapkan kuadrat adalah metode yang menurunkan rumus abc — tanpanya, kamu hanya menghafal rumus tanpa pemahaman. Juga berguna di konteks lain (mengubah ke bentuk vertex, integral, penyelesaian persamaan lingkaran).

**❌ "Tanda ± berarti dua jawaban atau tidak ada."**
✅ ± memberikan **dua kemungkinan nilai**: +√... dan −√... Apakah keduanya valid tergantung konteks. D > 0 (dua akar real berbeda), D = 0 (satu akar kembar), D < 0 (dua akar kompleks — tidak real).

**❌ "Jika D < 0, soalnya salah atau tidak ada solusi sama sekali."**
✅ **Tidak salah.** Dalam bilangan real, memang tidak ada solusi. Tapi dalam bilangan kompleks, ada dua solusi. Dalam konteks soal real (misal mencari waktu), D < 0 berarti parabola tidak memotong sumbu-x — tidak ada akar real.

**❌ "Rumus abc lebih lambat dari pemfaktoran, jadi selalu pakai pemfaktoran."**
✅ **Tergantung situasi.** Pemfaktoran lebih cepat untuk akar sederhana. Tapi untuk akar irasional (seperti 2x² − 4x + 1 = 0), rumus abc lebih sistematis dan langsung memberikan jawaban dalam bentuk eksak.

## Koneksi & Aplikasi

**Koneksi ke topik lain:** Pemecahan persamaan kuadrat adalah keterampilan dasar untuk: diskriminan (Bagian 4 — sifat akar dari D), rumus Vieta (Bagian 5 — hubungan akar tanpa menyelesaikan), optimasi (Bagian 6 — mencari titik potong dengan sumbu-x). Tanpa bisa menyelesaikan persamaan kuadrat, bagian-bagian selanjutnya akan sulit.

**Ketiga metode sebagai toolbox:**
- **Pemfaktoran:** Cepat untuk akar bulat/rasional. Gunakan ketika a, b, c kecil dan akar mudah ditebak.
- **Melengkapkan kuadrat:** Sistematis dan memberi intuisi geometri. Penting untuk derivasi rumus dan mengubah bentuk kuadrat ke bentuk vertex. Wajib dikuasai untuk kalkulus dan geometri analitik.
- **Rumus abc:** Universal — bekerja untuk semua kasus, termasuk akar irasional dan kompleks. Gunakan ketika pemfaktoran sulit atau tidak mungkin.

**Fisika — Mencari waktu:** Bola dilempar ke atas: h = −5t² + 20t + 1. Ingin tahu kapan bola mencapai tanah (h = 0)? Selesaikan −5t² + 20t + 1 = 0 → t = (−20 ± √(400+20))/(−10) ≈ −0,05 atau 4,05. Waktu positif: 4,05 detik. Tanpa rumus abc, kita tidak bisa menghitung ini dengan tepat.

**Teknik — Jembatan dan arsitektur:** Panjang kabel jembatan gantung sering mengikuti fungsi kuadrat. Insinyur perlu mencari titik-titik di mana kabel bertemu struktur pendukung — ini membutuhkan penyelesaian persamaan kuadrat.

**Ekonomi — Break-even point:** Titik impas (biaya = pendapatan) sering menghasilkan persamaan kuadrat. Contoh: biaya C(x) = 2x² + 100x + 500, pendapatan R(x) = 200x. Titik impas: 2x² + 100x + 500 = 200x → 2x² − 100x + 500 = 0 → x² − 50x + 250 = 0 → x = 25 ± √(375) ≈ 25 ± 19,4. Jadi break-even di x ≈ 5,6 atau 44,4 unit.

## Latihan Mandiri

1. Selesaikan x² + 7x + 12 = 0 dengan pemfaktoran.

2. Selesaikan x² − 4x + 1 = 0 dengan melengkapkan kuadrat.

3. Selesaikan 3x² − 6x + 2 = 0 dengan rumus abc.

4. Diketahui x² − px + 6 = 0 punya akar x₁ = 2. Tentukan x₂ dan p (tanpa menyelesaikan persamaan).

5. Persamaan 2x² + bx + 8 = 0 punya akar kembar. Tentukan b.


## Kunci Jawaban

1. (x + 3)(x + 4) = 0 → **x = −3 atau x = −4**. (Cepat: cari dua bilangan dijumlah = 7, hasil kali = 12 → 3 dan 4.)

2. (x − 2)² = 3 → x − 2 = ±√3 → **x = 2 ± √3**. (Langkah: x² − 4x = −1 → x² − 4x + 4 = 3 → (x − 2)² = 3.)

3. **Rumus abc:** D = (−6)² − 4(3)(2) = 36 − 24 = 12. x = (6 ± √12)/(2·3) = (6 ± 2√3)/6 = **(3 ± √3)/3**. (Pemfaktoran tidak bisa karena akar irasional.)

4. Dari x₁ · x₂ = c/a = 6/1 = 6 → 2x₂ = 6 → **x₂ = 3**. Dari x₁ + x₂ = −b/a = p → 2 + 3 = 5 → **p = 5**. (Menggunakan rumus Vieta — lebih cepat dari menyelesaikan persamaan.)

5. D = b² − 4(2)(8) = b² − 64 = 0 → **b = ±8**. Jadi 2x² + 8x + 8 = 0 (akar −2) atau 2x² − 8x + 8 = 0 (akar 2).

6. **Perbandingan metode untuk 2x² − 5x + 1 = 0:**
   - **Pemfaktoran:** Sulit — tidak ada faktor bilangan bulat (akar irasional).
   - **Melengkapkan:** 2x² − 5x = −1 → x² − (5/2)x = −1/2 → x² − (5/2)x + (25/16) = −1/2 + 25/16 = (−8 + 25)/16 = 17/16 → (x − 5/4)² = 17/16 → x = 5/4 ± √17/4 = **(5 ± √17)/4**.
   - **Rumus abc:** D = 25 − 8 = 17 → x = (5 ± √17)/4 — langsung sama.
   - **Paling efisien:** Rumus abc (akar irasional). Melengkapkan memberikan intuisi yang sama. Pemfaktoran tidak berguna di sini.

## Rangkuman

- **Pemfaktoran:** Metode tercepat untuk akar rasional/bulat. Ubah ax² + bx + c = 0 menjadi (x − x₁)(x − x₂) = 0. **Keterbatasan:** Tidak efektif untuk akar irasional atau kompleks.
- **Melengkapkan kuadrat:** Metode sistematis yang mengubah x² + (b/a)x = −c/a menjadi (x + b/(2a))² = (b² − 4ac)/(4a²). **Kelebihan:** Memberi intuisi geometri, asal-usul rumus abc, berguna di konteks non-kuadrat (lingkaran, elips). **Kekurangan:** Langkah lebih banyak.
- **Rumus abc:** x = (−b ± √(b² − 4ac))/(2a). **Kelebihan:** Universal untuk semua persamaan kuadrat — akar rasional, irasional, atau kompleks. **Kekurangan:** Mudah salah tanda jika tidak hati-hati.
- **Pemilihan metode:** 
  - Akar bulat sederhana → pemfaktoran
  - Ingin intuis → melengkapkan kuadrat
  - Akar irasional/kompleks atau ragu → rumus abc
  - Semua metode memberikan jawaban yang sama — hanya jalannya berbeda.
- **Tips penting:** (1) Pastikan a, b, c sudah benar sebelum menghitung. (2) Hitung D dulu — menentukan jenis akar dan metode yang cocok. (3) Periksa jawaban dengan substitusi ke persamaan awal. (4) Untuk soal cerita, perhatikan apakah kedua akar valid dalam konteks (misal: waktu harus positif).
