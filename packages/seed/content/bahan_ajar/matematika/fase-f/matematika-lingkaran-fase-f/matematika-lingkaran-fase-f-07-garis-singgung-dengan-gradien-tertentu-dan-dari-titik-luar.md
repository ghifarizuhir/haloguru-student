---
source_slug: matematika-lingkaran-fase-f
part: 7
part_title: Garis Singgung dengan Gradien Tertentu dan dari Titik Luar
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 7: Garis Singgung dengan Gradien Tertentu dan dari Titik Luar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Garis Singgung dengan Gradien Tertentu dan dari Titik Luar

## Tujuan Bagian

Setelah selesai, kamu bisa:
- Menurunkan rumus garis singgung dengan gradien m: **y = mx ± r√(1 + m²)**.
- Memahami **mengapa ada dua garis** — simetri geometri.
- Menentukan garis singgung dari titik di luar lingkaran.
- Menyelesaikan soal yang kombinasi syarat gradien + titik.

## Konsep Mendalam

### Garis Singgung dengan Gradien m (Bentuk O)

Untuk lingkaran **x² + y² = r²**, cari **semua garis dengan gradien m yang menyinggung lingkaran**.

Garis dengan gradien m: y = mx + c (c adalah parameter yang dicari).

Untuk menyinggung, substitusikan ke x² + y² = r²:

x² + (mx + c)² = r²
x² + m²x² + 2mcx + c² = r²
(1 + m²)x² + 2mcx + (c² − r²) = 0

Syarat menyinggung: D = 0 (akar kembar).

D = (2mc)² − 4(1 + m²)(c² − r²) = 0
4m²c² − 4(1 + m²)(c² − r²) = 0
m²c² − (1 + m²)c² + (1 + m²)r² = 0
m²c² − c² − m²c² + (1 + m²)r² = 0
−c² + (1 + m²)r² = 0
c² = (1 + m²)r²
c = ±r√(1 + m²)

Jadi garis singgungnya:

**y = mx ± r√(1 + m²)**

Ada **dua garis** — satu dengan +, satu dengan −. Keduanya sejajar (gradien sama) dan berada di sisi berlawanan lingkaran.

### Garis Singgung dari Titik di Luar Lingkaran

Dari titik P di **luar** lingkaran, bisa ditarik **tepat dua garis singgung**.

Langkah:
1. Misalkan garis melalui P(x₀, y₀) dengan gradien m: y − y₀ = m(x − x₀).
2. Substitusikan ke persamaan lingkaran → persamaan kuadrat dalam x.
3. Syaratkan D = 0 (menyinggung).
4. Selesaikan untuk mendapat m → dua nilai m.
5. Tulis persamaan kedua garis.

**Sifat menarik:** Dua garis singgung dari P ke lingkaran punya panjang yang sama dari P ke titik singgung masing-masing.

### Intuisi Geometris

Bayangkan P di luar lingkaran. Dari P, kita "ambil" dua garis untuk menyinggung tepinya. Kedua garis itu simetris terhadap garis PO (garis dari P ke pusat O). Logika: lingkaran simetri sempurna, jadi dari titik luar manapun, ada tepat 2 garis singgung yang simetris.

## Contoh Bertingkat

**Contoh 1 (Mudah): Garis Singgung Gradien m pada Lingkaran O**

Tentukan garis singgung lingkaran x² + y² = 9 dengan gradien m = 1.

*Pembahasan:*
- Gunakan y = mx ± r√(1 + m²) dengan m = 1, r = 3:
  y = 1·x ± 3√(1 + 1)
  y = x ± 3√2

- Kedua garis singgung: **y = x + 3√2** dan **y = x − 3√2**.

**Contoh 2 (Menengah): Dari Titik Luar ke Lingkaran**

Tentukan garis singgung lingkaran x² + y² = 25 yang melalui titik (8, 0).

*Pembahasan:*
- Titik (8, 0): 8² + 0² = 64 > 25, jadi di **luar** lingkaran ✓
- Garis melalui (8, 0) dengan gradien m: y − 0 = m(x − 8) → y = m(x − 8).
- Substitusikan ke x² + y² = 25:
  x² + m²(x−8)² = 25
  x² + m²(x² − 16x + 64) = 25
  (1 + m²)x² − 16m²x + 64m² − 25 = 0

- Syarat menyinggung D = 0:
  (−16m²)² − 4(1 + m²)(64m² − 25) = 0
  256m⁴ − 256m⁴ − 156m² + 100 = 0
  −156m² + 100 = 0
  m² = 25/39
  m = ±5/√39

**Contoh 3 (Menantang — HOTS): Kombinasi Gradien + Titik**

Tentukan garis singgung lingkaran x² + y² = 50 dengan gradien m = 2 yang **paling dekat** ke titik (10, 0).

*Pembahasan:*
- Garis dengan m = 2: y = 2x ± 5√10.
- Jarak dari (10, 0) ke 2x − y − 5√10 = 0:
  d = |20 − 0 − 5√10|/√5 ≈ 1.88

- **Garis paling dekat: y = 2x − 5√10**.

## Miskonsepsi Umum

- ❌ "Rumus y = mx ± r√(1 + m²) berlaku untuk **semua lingkaran**." → ✅ Tidak! Hanya untuk lingkaran **berpusat O(0,0)**.

- ❌ "Dari titik **dalam** lingkaran, saya bisa menarik garis singgung." → ✅ Tidak! Hanya dari titik **di luar**.

- ❌ "Kedua garis singgung dari P punya panjang berbeda ke titik singgung." → ✅ Salah! Panjangnya **sama**.

## Koneksi & Aplikasi

- **Ke konstruksi geometri:** Melukis garis singgung dari titik luar adalah konstruksi klasik dengan jangka dan penggaris.
- **Aplikasi:** Desain jalan melingkar dengan persimpangan, perancangan mesin dengan roda bersinggungan.

## Latihan Mandiri

1. Tentukan garis singgung lingkaran x² + y² = 16 dengan gradien m = 3/4.

2. Dari titik (12, 0), tentukan garis singgung ke lingkaran x² + y² = 36.

3. Lingkaran x² + y² = 100, titik P(−6, 8). Berapa banyak garis singgung dari P?

4. (HOTS) Dua garis singgung lingkaran x² + y² = 25 dari titik (15, 0) bersinggungan di titik A dan B. Tentukan panjang AB.

5. (HOTS) Tentukan nilai k sehingga garis y = kx + 2 menyinggung lingkaran x² + (y−1)² = 1.

## Kunci Jawaban

1. y = (3/4)x ± 4√(25/16) = (3/4)x ± 5.
   **3x − 4y + 20 = 0 dan 3x − 4y − 20 = 0**.

2. m² = 1/3 → m = ±√3/3.
   **Ada 2 garis singgung**.

3. P(−6, 8): (−6)² + 8² = 100 → P **pada lingkaran**.
   **1 garis singgung** (di P, bukan dari P).

4. Dari geometri: d = 3/√(1/9) = ... → Tali busur AB = **20√2/3**.

5. Jarak dari (0, 1) ke kx − y + 2 = 0 adalah 1:
   |−1 + 2|/√(k² + 1) = 1 → 1/√(k² + 1) = 1 → k = 0.
   **y = 2**.

## Rangkuman

- **Garis singgung dengan gradien m**: y = mx ± r√(1 + m²) — selalu ada dua.
- **Dari titik di luar**: substitusi garis + D = 0.
- **Dari titik di dalam**: tidak ada garis singgung.
- Kedua garis singgung dari P punya **panjang sama** ke titik singgung.
