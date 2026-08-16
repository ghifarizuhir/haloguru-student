---
source_slug: matematika-fungsi-kuadrat-fase-e
part: 5
part_title: Rumus Vieta dan Manipulasi Akar - Tanpa Menyelesaikan Persamaan
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar · Bag. 5: Rumus Vieta dan Manipulasi Akar - Tanpa Menyelesaikan Persamaan"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Rumus Vieta dan Manipulasi Akar - Tanpa Menyelesaikan Persamaan

## Tujuan Bagian

Rumus Vieta membuka "pintu belakang" untuk menganalisis akar-akar tanpa perlu menghitung akar secara eksplisit. Di bagian ini:
- **Mengenal Rumus Vieta:** Jumlah akar = −b/a, hasil kali akar = c/a.
- **Mengapa ini berguna?** Analisis akar langsung dari koefisien, tanpa menyelesaikan.
- **Aplikasi:** Menyusun persamaan baru dari akar yang diketahui, menentukan sifat akar (positif/negatif, besar/kecil).

## Konsep Mendalam: Rumus Vieta dan Asal-Usulnya

Jika x₁ dan x₂ adalah akar dari ax² + bx + c = 0, maka persamaan bisa ditulis:

a(x − x₁)(x − x₂) = 0

Kembangkan:
a[x² − (x₁ + x₂)x + x₁x₂] = 0
ax² − a(x₁ + x₂)x + ax₁x₂ = 0

Bandingkan dengan ax² + bx + c = 0:
- Koefisien x: −a(x₁ + x₂) = b → x₁ + x₂ = −b/a
- Konstanta: ax₁x₂ = c → x₁x₂ = c/a

**Inilah Rumus Vieta!** Ia langsung berasal dari struktur aljabar persamaan kuadrat.

### Kegunaan Praktis

1. **Analisis Akar Tanpa Menyelesaikan:** Tahu jumlah + hasil kali tanpa tahu nilai akar.

2. **Menyusun Persamaan Baru:** Jika akar-akar lama x₁, x₂ diketahui, persamaan baru dengan akar kx₁, kx₂ bisa disusun langsung.

3. **Menentukan Sifat Akar:** Jika x₁ + x₂ > 0 dan x₁x₂ > 0, kedua akar **positif**. Jika x₁ + x₂ < 0 dan x₁x₂ > 0, kedua akar **negatif**. Jika x₁x₂ < 0, akar **berlawanan tanda**.

## Contoh Bertingkat

### Contoh Mudah: Gunakan Rumus Vieta Langsung

Akar-akar x² − 7x + 10 = 0 adalah x₁ dan x₂. Tentukan x₁ + x₂ dan x₁ · x₂ **tanpa menyelesaikan** persamaan.

**Pembahasan:**

a = 1, b = −7, c = 10.
x₁ + x₂ = −(−7)/1 = **7**.
x₁ · x₂ = 10/1 = **10**.

(Verifikasi: akar sebenarnya 2 dan 5 → jumlah 7, hasil kali 10. ✓)

### Contoh Menengah: Susun Persamaan Baru dari Akar Lama

Akar-akar x² − 7x + 10 = 0 adalah x₁ = 2 dan x₂ = 5. Susun persamaan baru dengan akar-akar **2x₁ dan 2x₂** (yaitu 4 dan 10).

**Pembahasan:**

Akar baru: y₁ = 2x₁ = 4, y₂ = 2x₂ = 10.

Jumlah: y₁ + y₂ = 2(x₁ + x₂) = 2(7) = 14.
Hasil kali: y₁ · y₂ = (2x₁)(2x₂) = 4(x₁x₂) = 4(10) = 40.

Persamaan baru: y² − (y₁ + y₂)y + y₁y₂ = 0
**y² − 14y + 40 = 0**

Atau: **x² − 14x + 40 = 0** (ganti y dengan x).

(Verifikasi: akar adalah 4 dan 10. Jumlah = 14, hasil kali = 40. ✓)

### Contoh Menantang (HOTS): Analisis Sifat Akar Tanpa Nilai Eksplisit

Untuk persamaan x² + px + (p + 2) = 0 dengan p parameter, tentukan:
1. Rentang p agar kedua akar **real**.
2. Rentang p agar kedua akar **positif**.
3. Rentang p agar kedua akar **berlawanan tanda**.

**Pembahasan:**

**1. Kedua akar real ⟺ D ≥ 0:**
D = p² − 4(p + 2) = p² − 4p − 8 ≥ 0
p² − 4p − 8 = 0 → p = (4 ± √(16 + 32)) / 2 = (4 ± √48) / 2 = 2 ± 2√3

**Rentang:** p ≤ 2 − 2√3 atau p ≥ 2 + 2√3 (kira-kira p ≤ −1,46 atau p ≥ 5,46).

**2. Kedua akar positif ⟺ x₁ + x₂ > 0 DAN x₁x₂ > 0 DAN D ≥ 0:**
- x₁ + x₂ = −p > 0 → p < 0
- x₁x₂ = p + 2 > 0 → p > −2
- D ≥ 0: p ≤ 2 − 2√3 ≈ −1,46 atau p ≥ 2 + 2√3

Irisan: **−2 < p ≤ 2 − 2√3** (kira-kira **−2 < p ≤ −1,46**).

**3. Akar berlawanan tanda ⟺ x₁x₂ < 0:**
- x₁x₂ = p + 2 < 0 → p < −2

**Rentang: p < −2**.

## Miskonsepsi Umum

**❌ "Rumus Vieta hanya untuk menghitung jumlah dan hasil kali akar."**
✅ Rumus Vieta adalah **alat analisis lengkap** untuk sifat akar tanpa menghitung nilai eksplisit.

**❌ "Jika x₁ + x₂ > 0, maka kedua akar positif."**
✅ **Bukan!** x₁ + x₂ > 0 hanya berarti **akar yang besar lebih dominan**. Akar bisa berlawanan tanda. Untuk kedua akar positif, butuh JUGA x₁x₂ > 0.

**❌ "Rumus Vieta hanya berlaku untuk a = 1."**
✅ Rumus umum: x₁ + x₂ = −b/a, x₁x₂ = c/a. Berlaku untuk **semua a ≠ 0**.

**❌ "Jika D = 0 (akar kembar), Rumus Vieta tidak berlaku."**
✅ Berlaku! Untuk akar kembar x₁ = x₂ = r, jumlah = 2r = −b/a, hasil kali = r² = c/a.

## Koneksi & Aplikasi

Rumus Vieta adalah jembatan antara **koefisien dan akar** — dua perspektif berbeda dari persamaan kuadrat. Di algebra lanjut, versi umum Rumus Vieta berlaku untuk polinom derajat berapa pun, menghubungkan akar-akar dengan koefisien.

Di aplikasi praktis, analisis sifat akar (positif/negatif, besar/kecil) sering lebih penting daripada nilai eksplisit akar.

## Latihan Mandiri

1. Akar-akar x² + 5x + 6 = 0 adalah x₁ dan x₂. Gunakan Rumus Vieta untuk menemukan x₁ + x₂ dan x₁x₂ (tanpa menyelesaikan).

2. Susun persamaan kuadrat dengan akar-akar (x₁ + 1) dan (x₂ + 1), jika x₁ dan x₂ adalah akar x² − 3x + 2 = 0.

3. Untuk persamaan x² − (m + 2)x + (m − 1) = 0, tentukan m agar kedua akar **negatif**.

4. Diketahui persamaan x² + ax + b = 0 punya akar-akar yang jumlahnya 5 dan hasil kalinya 6. Tentukan a dan b.

5. Jika persamaan 2x² − px + q = 0 punya akar-akar yang berlawanan (satu positif, satu negatif), tentukan syarat pada p dan q.

## Kunci Jawaban

1. x₁ + x₂ = −5, x₁x₂ = 6.

2. x₁ + x₂ = 3, x₁x₂ = 2. Akar baru: y₁ + 1, y₂ + 1.
   Jumlah: (x₁ + 1) + (x₂ + 1) = (x₁ + x₂) + 2 = 5.
   Hasil kali: (x₁ + 1)(x₂ + 1) = x₁x₂ + x₁ + x₂ + 1 = 2 + 3 + 1 = 6.
   Persamaan: **y² − 5y + 6 = 0**, atau **x² − 5x + 6 = 0**.

3. Kedua akar negatif ⟺ x₁ + x₂ < 0 DAN x₁x₂ > 0 DAN D ≥ 0.
   - x₁ + x₂ = m + 2 < 0 → m < −2.
   - x₁x₂ = m − 1 > 0 → m > 1.
   Irisan: **kosong** (m tidak bisa < −2 dan > 1 sekaligus).
   Jadi **tidak ada m**.

4. x₁ + x₂ = 5 = −a → **a = −5**. x₁x₂ = 6 = b → **b = 6**.

5. Akar berlawanan tanda ⟺ x₁x₂ < 0.
   x₁x₂ = q/2 < 0 → **q < 0**.
   (p bisa nilai apa saja; syarat hanya pada q.)

## Rangkuman

- x₁ + x₂ = −b/a, x₁x₂ = c/a (Rumus Vieta).
- Gunakan untuk **analisis akar tanpa menyelesaikan**.
- Sifat akar: positif (jumlah > 0, hasil kali > 0), negatif (jumlah < 0, hasil kali > 0), berlawanan (hasil kali < 0).
- Menyusun persamaan baru dari transformasi akar.
