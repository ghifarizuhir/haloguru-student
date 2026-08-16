---
source_slug: matematika-fungsi-kuadrat-fase-e
part: 4
part_title: Diskriminan - Kunci Memahami Sifat Akar dan Titik Potong
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar · Bag. 4: Diskriminan - Kunci Memahami Sifat Akar dan Titik Potong"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Diskriminan - Kunci Memahami Sifat Akar dan Titik Potong

## Tujuan Bagian

Diskriminan D = b² − 4ac bukan hanya "angka di dalam akar". Ini adalah **informasi berharga** tentang sifat akar dan geometri parabola:
- **Apakah akar real atau kompleks?** D menceritakan.
- **Berapa banyak akar?** D menceritakan.
- **Di mana parabola memotong sumbu-x?** D menceritakan.
- Memecahkan soal "tentukan p agar persamaan punya akar kembar" — solusi klasik.

## Konsep Mendalam: Diskriminan Sebagai "Penanda Keadaan"

Diskriminan adalah **penentu nasib** dari persamaan kuadrat. Mari kita lihat apa yang diceritakan D di setiap skenario:

### D > 0: Dua Akar Real Berbeda

Jika D > 0, di dalam rumus abc ada √D yang bernilai positif nyata.
x₁ = (−b + √D) / 2a dan x₂ = (−b − √D) / 2a adalah dua nilai **berbeda**.

**Geometri:** Parabola **memotong sumbu-x di 2 titik** yang terpisah.

### D = 0: Satu Akar Real Kembar

Jika D = 0, √D = 0.
x₁ = (−b + 0) / 2a = x₂ = (−b − 0) / 2a = −b / 2a

Ada **satu akar dengan multiplisitas 2**, atau "akar kembar".

**Geometri:** Parabola **menyinggung sumbu-x** di satu titik (titik puncak menyentuh sumbu-x). Parabola tidak memotong, hanya "bersentuhan".

### D < 0: Tidak Ada Akar Real

Jika D < 0, tidak bisa diakarkan dalam bilangan real. 
√D = √(−|D|) tidak real (ini adalah bilangan imajiner).

Tidak ada solusi real untuk persamaan.

**Geometri:** Parabola **tidak menyentuh sumbu-x sama sekali**.
- Jika a > 0: parabola sepenuhnya **di atas** sumbu-x.
- Jika a < 0: parabola sepenuhnya **di bawah** sumbu-x.

## Contoh Bertingkat

### Contoh Mudah: Klasifikasi Akar Menggunakan D

Untuk setiap persamaan, hitung D dan tentukan jenis akarnya:
- x² + 3x + 2 = 0
- x² + 2x + 1 = 0
- x² + x + 1 = 0

**Pembahasan:**

**x² + 3x + 2 = 0:**
D = 9 − 8 = 1 > 0 → **dua akar real berbeda** (akar: −1 dan −2).

**x² + 2x + 1 = 0:**
D = 4 − 4 = 0 → **satu akar real kembar** (akar: x = −1, dobel).

**x² + x + 1 = 0:**
D = 1 − 4 = −3 < 0 → **tidak ada akar real** (akar kompleks).

### Contoh Menengah: Parabola dan Sumbu-x (Geometri D)

Jelaskan posisi relatif parabola dan sumbu-x untuk setiap fungsi berikut:
- f(x) = x² − 4x + 3
- g(x) = −x² + 4x − 4
- h(x) = x² + 1

**Pembahasan:**

**f(x) = x² − 4x + 3:**
D = 16 − 12 = 4 > 0. a = 1 > 0 (terbuka ke atas).
→ Parabola **memotong sumbu-x di 2 titik** (akar: x = 1 dan x = 3).

**g(x) = −x² + 4x − 4:**
D = 16 − 16 = 0. a = −1 < 0 (terbuka ke bawah).
→ Parabola **menyinggung sumbu-x di 1 titik** (akar kembar: x = 2). Titik puncak **(2, 0)**.

**h(x) = x² + 1:**
D = 0 − 4 = −4 < 0. a = 1 > 0 (terbuka ke atas).
→ Parabola **tidak menyentuh sumbu-x**, sepenuhnya **di atas** sumbu-x (nilai f(x) ≥ 1).

### Contoh Menantang (HOTS): Tentukan Parameter Agar Akar Kembar

Tentukan nilai m agar persamaan x² + (m − 2)x + (m − 3) = 0 memiliki akar kembar.

**Pembahasan:**

Akar kembar ⟺ D = 0.

D = (m − 2)² − 4(1)(m − 3) = 0
m² − 4m + 4 − 4m + 12 = 0
m² − 8m + 16 = 0
(m − 4)² = 0
m = 4

**Verifikasi:** Substitusi m = 4:
x² + 2x + 1 = 0 → (x + 1)² = 0 → x = −1 (akar kembar). ✓

**Jawab: m = 4.**

## Miskonsepsi Umum

**❌ "D < 0 berarti persamaan tidak punya solusi."**
✅ Tidak ada solusi **real**. Ada solusi **kompleks** (bilangan imajiner). Dalam konteks real, ini berarti tidak ada akar real.

**❌ "Diskriminan hanya untuk rumus abc."**
✅ Diskriminan adalah **konsep geometri mandiri**. Ia menceritakan tentang parabola dan sumbu-x, terlepas dari metode penyelesaian.

**❌ "Jika D = 0, akarnya = 0."**
✅ D = 0 berarti **akar kembar**, nilainya −b/(2a), bukan harus 0. Contoh: x² − 4x + 4 = 0 punya akar kembar x = 2, bukan x = 0.

**❌ "D besar selalu berarti akar jauh satu sama lain."**
✅ Lebih tepat: D besar berarti **√D besar**, jadi jarak antara x₁ dan x₂ (= 2√D / |2a|) besar. Tergantung juga pada nilai a.

## Koneksi & Aplikasi

Diskriminan adalah **filter geometri**: 
- Ingin parabola memotong sumbu-x? Pastikan D > 0.
- Ingin parabola menyinggung sumbu-x (satu titik sentuh)? Pastikan D = 0.
- Ingin parabola tidak pernah menyentuh sumbu-x (selalu positif atau negatif)? Pastikan D < 0 dan periksa tanda a.

Di engineering, ini berguna untuk analisis stabilitas dan batasan desain.

## Latihan Mandiri

1. Untuk 2x² + 3x + k = 0, tentukan rentang k agar persamaan memiliki dua akar real berbeda.

2. Tentukan nilai n agar x² + nx + 9 = 0 punya akar kembar.

3. Parabola y = x² + px + 4 tidak pernah memotong sumbu-x (untuk semua x, y > 0). Tentukan rentang p.

4. Diketahui −x² + 2x + q = 0 memiliki D = 12. Tentukan q.

5. Jelaskan geometri: parabola f(x) = −2x² + 5x − 3 vs sumbu-x. Apakah parabola memotong, menyinggung, atau tidak menyentuh?

## Kunci Jawaban

1. D = 9 − 8k > 0 → 9 > 8k → **k < 9/8**.

2. D = n² − 36 = 0 → **n = ±6**.

3. D = p² − 16 < 0 → p² < 16 → **−4 < p < 4**. (Plus a = 1 > 0 memastikan parabola terbuka ke atas, jadi y > 0.)

4. D = 4 − 4q = 12 → −4q = 8 → **q = −2**.

5. D = 25 − 24 = 1 > 0. a = −2 < 0 (terbuka ke bawah). → Parabola **memotong sumbu-x di 2 titik**, sebagian **di atas** dan sebagian **di bawah** sumbu-x.

## Rangkuman

- D > 0: dua akar real, parabola memotong sumbu-x di 2 titik.
- D = 0: satu akar kembar, parabola menyinggung sumbu-x.
- D < 0: tidak ada akar real, parabola tidak menyentuh sumbu-x (sepenuhnya di atas jika a > 0, di bawah jika a < 0).
- Diskriminan adalah **informasi lengkap** tentang sifat akar dan geometri parabola.
