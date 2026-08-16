---
source_slug: "matematika-transformasi-geometri-fase-d"
label: "Matematika - Transformasi Geometri (Fase D) — Bahan Ajar"
mata_pelajaran: "Matematika"
fase: "Fase D"
tingkat: "9"
bab_title: "Transformasi Geometri"
difficulty: "Menantang (HOTS)"
---

# BAHAN AJAR: TRANSFORMASI GEOMETRI

Halo, kelas 9! Coba bayangkan: kalian lagi selfie pakai kamera HP. Kalau pencet tombol **flip**, itu namanya refleksi. Geser fotonya ke kanan dikit — itu translasi. Putar HP-nya — itu rotasi. Zoom in — itu dilatasi. Kalian sudah pakai transformasi geometri setiap hari tanpa sadar!

Atau lihat motif batik Kawung. Bentuk elips yang sama diulang, diputar, dan dicerminkan. Itulah transformasi geometri dalam seni.

Di bab ini kalian akan belajar:
- Menggeser (**translasi**) titik dan bangun pada bidang koordinat.
- Mencerminkan (**refleksi**) terhadap sumbu-x, sumbu-y, garis y = x, dan lain-lain.
- Memutar (**rotasi**) sebesar 90°, 180°, dan 270°.
- Memperbesar/memperkecil (**dilatasi**) dengan faktor skala.
- Menggabungkan dua transformasi sekaligus.

Siap jadi ahli geometri? Ayo mulai!

---

## A. TRANSLASI (PERGESERAN)

Translasi adalah memindahkan titik sejauh a satuan horizontal dan b satuan vertikal. Bayangkan seperti menggeser buku di meja — bentuk dan ukurannya tetap, cuma posisinya berubah.

$$(x, y) \xrightarrow{T = (a, b)} (x + a, y + b)$$

| Notasi | Arti |
|--------|------|
| T = (a, b) | Geser a ke kanan/kiri, b ke atas/bawah |
| a > 0 | Geser ke **kanan** |
| a < 0 | Geser ke **kiri** |
| b > 0 | Geser ke **atas** |
| b < 0 | Geser ke **bawah** |

### Contoh 1: Translasi Titik
Tentukan bayangan A(3, −2) oleh translasi T = (5, 4).

**Penyelesaian:**
A(3, −2) → T = (5, 4) → A'(3 + 5, −2 + 4) = **A'(8, 2)**

### Contoh 2: Translasi Segitiga
Segitiga PQR dengan P(1,2), Q(4,2), R(2,5) ditranslasikan T = (3, −1). Tentukan P'Q'R'.

**Penyelesaian:**
P'(1+3, 2−1) = P'(4, 1)
Q'(4+3, 2−1) = Q'(7, 1)
R'(2+3, 5−1) = R'(5, 4)
**Hasil: P'(4, 1), Q'(7, 1), R'(5, 4)**

❌→✅ **Miskonsepsi Translasi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Ke kiri = a positif" | ❌ — ke kiri = a negatif |
| "Ke bawah = b positif" | ❌ — ke bawah = b negatif |
| "Rumus: (a + x, b + y)" | ✅ — betul, sama dengan (x + a, y + b) |
| "Translasi mengubah ukuran" | ❌ — translasi adalah **isometri**, ukuran tetap |

---

## B. REFLEKSI (PENCERMINAN)

Refleksi adalah mencerminkan titik terhadap suatu garis atau titik. Bayangin kalian bercermin — jarak kalian ke cermin sama dengan jarak bayangan ke cermin. Ukuran dan bentuk tetap, cuma posisi terbalik. Refleksi juga **isometri**.

### B.1. Refleksi terhadap Sumbu x, Sumbu y, dan Titik Asal

| Refleksi terhadap | Rumus | Contoh A(4, 3) |
|-------------------|-------|---------------|
| **Sumbu x** | (x, y) → (x, −y) | A'(4, −3) |
| **Sumbu y** | (x, y) → (−x, y) | A'(−4, 3) |
| **Titik asal (0,0)** | (x, y) → (−x, −y) | A'(−4, −3) |

### B.2. Refleksi terhadap Garis y = x dan y = −x

| Refleksi terhadap | Rumus | Contoh A(4, 3) |
|-------------------|-------|---------------|
| **Garis y = x** | (x, y) → (y, x) | A'(3, 4) |
| **Garis y = −x** | (x, y) → (−y, −x) | A'(−3, −4) |

### B.3. Refleksi terhadap Garis x = h dan y = k

| Refleksi terhadap | Rumus | Contoh A(4, 3), h = 5 |
|-------------------|-------|----------------------|
| **Garis x = h** | (x, y) → (2h − x, y) | A'(6, 3) |
| **Garis y = k** | (x, y) → (x, 2k − y) | A'(4, 1) |

### Contoh 3: Berbagai Refleksi
Tentukan bayangan:
a. C(−5, 2) terhadap sumbu x.
b. D(7, −4) terhadap sumbu y.
c. E(3, 8) terhadap garis y = x.
d. F(2, 5) terhadap garis x = 4.
e. G(−1, 3) terhadap garis y = −2.

**Penyelesaian:**
a. C'(−5, −2)
b. D'(−7, −4)
c. E'(8, 3)
d. F'(2·4 − 2, 5) = F'(6, 5)
e. G'(−1, 2·(−2) − 3) = G'(−1, −7)

### Contoh 4: Refleksi Segitiga
Segitiga ABC dengan A(1,1), B(5,1), C(3,4) dicerminkan terhadap sumbu y.

**Penyelesaian:**
A'(−1, 1), B'(−5, 1), C'(−3, 4)

❌→✅ **Miskonsepsi Refleksi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Refleksi sumbu x: (x, y) → (−x, y)" | ❌ — itu sumbu y! Sumbu x: (x, −y) |
| "Refleksi y = x: (x, y) → (−x, −y)" | ❌ — itu titik asal. y = x: (y, x) |
| "Refleksi y = −x: sama kayak y = x" | ❌ — beda! y = x: (y, x); y = −x: (−y, −x) |
| "Refleksi x = h: y-nya berubah" | ❌ — x yang berubah jadi 2h − x, y tetap |
| "Refleksi sama kayak translasi" | ❌ — refleksi membalik posisi, translasi hanya geser |

---

## C. ROTASI (PERPUTARAN)

Rotasi adalah memutar titik dengan sudut tertentu terhadap pusat O(0,0). Bayangkan jarum jam — itu rotasi! Rotasi juga **isometri**.

### Arah Rotasi

| Arah | Contoh | Rumus |
|------|--------|-------|
| **Berlawanan jarum jam** (+θ) | R[O, 90°] | (x, y) → (−y, x) |
| **Searah jarum jam** (−θ) | R[O, −90°] | (x, y) → (y, −x) |

### Rumus Rotasi Pusat O(0,0)

| Rotasi | Rumus | Contoh P(4, 2) |
|--------|-------|----------------|
| **R[O, 90°]** (berlawanan arah) | (x, y) → (−y, x) | P'(−2, 4) |
| **R[O, 180°]** | (x, y) → (−x, −y) | P''(−4, −2) |
| **R[O, 270°]** (berlawanan arah) | (x, y) → (y, −x) | P'''(2, −4) |
| **R[O, −90°]** (searah jarum jam) | (x, y) → (y, −x) | P'(2, −4) |

### Tips Menghafal

- **R[O, 90°]**: x jadi −y, y jadi x (dibalik, x dikasih minus).
- **R[O, 180°]**: keduanya minus saja.
- **R[O, 270°]**: x jadi y, y jadi −x (dibalik, y dikasih minus).
- **R[O, 360°]**: kembali ke posisi awal (identitas).

### Contoh 5: Rotasi Titik
Tentukan bayangan:
a. A(5, 3) oleh R[O, 90°].
b. B(−4, 7) oleh R[O, 180°].
c. C(6, −2) oleh R[O, −90°] (searah jarum jam).

**Penyelesaian:**
a. A'(−3, 5)
b. B'(4, −7)
c. C'(−2, −6)

### Contoh 6: Rotasi Segitiga
Segitiga KLM dengan K(2,1), L(5,1), M(3,4) dirotasikan R[O, 90°].

**Penyelesaian:**
K'(−1, 2), L'(−1, 5), M'(−4, 3)

❌→✅ **Miskonsepsi Rotasi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "R[O, 90°] = (x, y) → (y, −x)" | ❌ — itu R[O, −90°] / R[O, 270°]. R[O, 90°] = (−y, x) |
| "Rotasi 180° = (x, y) → (y, x)" | ❌ — itu refleksi y = x. Rotasi 180° = (−x, −y) |
| "Rotasi searah dan berlawanan 90° sama" | ❌ — berbeda! 90° CW: (−y, x); 90° CCW: (y, −x) |
| "Rotasi 360° mengubah posisi" | ❌ — kembali ke posisi awal (x, y) |

---

## D. DILATASI (PERKALIAN)

Dilatasi adalah mengubah ukuran dengan faktor skala k terhadap pusat O(0,0). Dilatasi **bukan** isometri — ukuran bisa berubah.

$$(x, y) \xrightarrow{D[O, k]} (kx, ky)$$

| Faktor Skala | Efek | Contoh (3, 2) |
|-------------|------|---------------|
| **k > 1** | Diperbesar | k = 2 → (6, 4) |
| **k = 1** | Tetap | (3, 2) |
| **0 < k < 1** | Diperkecil | k = ½ → (1,5; 1) |
| **k = −1** | Sama besar, arah berlawanan | (−3, −2) |
| **k < 0, |k| > 1** | Diperbesar + terbalik | k = −2 → (−6, −4) |

### Contoh 7: Dilatasi
Tentukan bayangan:
a. D(3, 4) oleh D[O, 3].
b. E(−8, 12) oleh D[O, ¼].
c. F(3, −1) oleh D[O, −2].

**Penyelesaian:**
a. D'(9, 12)
b. E'(−2, 3)
c. F'(−6, 2)

### Contoh 8: Dilatasi Segitiga
Segitiga PQR dengan P(2,1), Q(4,1), R(3,5) didilatasikan D[O, 2].

**Penyelesaian:**
P'(4, 2), Q'(8, 2), R'(6, 10)

**Perbandingan luas:** Luas bayangan = k² × luas asal = 4 × luas asal.

❌→✅ **Miskonsepsi Dilatasi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Dilatasi hanya memperbesar" | ❌ — bisa memperkecil kalau 0 < k < 1 |
| "Luas bayangan = k × luas asal" | ❌ — luas = **k²** × luas asal |
| "D[O, 2] = (x, y) → (x+2, y+2)" | ❌ — (2x, 2y) — dikali, bukan ditambah |
| "D[O, −1] = refleksi sumbu x" | ❌ — D[O, −1] = rotasi 180° = (−x, −y) |

---

## E. KOMPOSISI TRANSFORMASI

Komposisi = dua transformasi atau lebih dilakukan berurutan.

**Notasi:** (T₂ ∘ T₁)(A) = T₂(T₁(A))
Artinya: T₁ dikerjakan dulu, lalu T₂.

**PENTING:** Urutan berpengaruh! Komposisi umumnya **tidak komutatif**.

### Contoh 9: Translasi lalu Refleksi
Titik A(3, 4) ditranslasikan T = (2, −1), lalu dicerminkan terhadap sumbu x.

**Penyelesaian:**
Langkah 1 — Translasi: A(3, 4) → T(2, −1) → A'(5, 3)
Langkah 2 — Refleksi sumbu x: A'(5, 3) → A''(5, −3)
**Hasil: A''(5, −3)**

### Contoh 10: Refleksi lalu Rotasi
Titik B(−2, 5) dicerminkan terhadap sumbu y, lalu dirotasikan R[O, 90°].

**Penyelesaian:**
Langkah 1 — Refleksi sumbu y: B(−2, 5) → B'(2, 5)
Langkah 2 — Rotasi R[O, 90°]: B'(2, 5) → B''(−5, 2)
**Hasil: B''(−5, 2)**

### Contoh 11: Urutan Penting!
Bandingkan hasil untuk titik D(4, 1).

**Kasus A:** Refleksi sumbu y → Translasi T = (3, 2)
D(4, 1) → sumbu y → D'(−4, 1) → T(3, 2) → D''(−1, 3)

**Kasus B:** Translasi T = (3, 2) → Refleksi sumbu y
D(4, 1) → T(3, 2) → D'(7, 3) → sumbu y → D''(−7, 3)

Hasilnya **BERBEDA!** Urutan transformasi menentukan hasil akhir.

❌→✅ **Miskonsepsi Komposisi:**

| ❌ Salah | ✅ Benar |
|---------|---------|
| "T₂ ∘ T₁ = T₁ ∘ T₂" | ❌ — umumnya tidak sama. Urutan penting! |
| "T₂ ∘ T₁ = kerjakan T₂ dulu" | ❌ — T₁ dulu, baru T₂ |
| "Urutan tidak penting" | ❌ — sangat penting! Contoh 11 membuktikannya |
| "Cukup kerjakan transformasi terakhir" | ❌ — semua harus dikerjakan berurutan |

---

## F. RINGKASAN RUMUS

| No | Transformasi | Rumus |
|----|-------------|-------|
| 1 | Translasi T = (a, b) | (x, y) → (x + a, y + b) |
| 2 | Refleksi sumbu x | (x, y) → (x, −y) |
| 3 | Refleksi sumbu y | (x, y) → (−x, y) |
| 4 | Refleksi titik asal (0,0) | (x, y) → (−x, −y) |
| 5 | Refleksi y = x | (x, y) → (y, x) |
| 6 | Refleksi y = −x | (x, y) → (−y, −x) |
| 7 | Refleksi x = h | (x, y) → (2h − x, y) |
| 8 | Refleksi y = k | (x, y) → (x, 2k − y) |
| 9 | Rotasi R[O, 90°] | (x, y) → (−y, x) |
| 10 | Rotasi R[O, 180°] | (x, y) → (−x, −y) |
| 11 | Rotasi R[O, 270°] / R[O, −90°] | (x, y) → (y, −x) |
| 12 | Dilatasi D[O, k] | (x, y) → (kx, ky) |

### Sifat Transformasi

| Transformasi | Isometri? | Perubahan |
|-------------|-----------|-----------|
| Translasi | ✅ Isometri | Posisi berubah |
| Refleksi | ✅ Isometri | Posisi terbalik |
| Rotasi | ✅ Isometri | Orientasi berubah |
| Dilatasi | ❌ Non-isometri | Ukuran berubah × k |

---

## LATIHAN SOAL

### Soal 1 (Dasar)
Tentukan bayangan A(6, 3) oleh translasi T = (2, 5).

**Kunci:** A'(8, 8)

### Soal 2 (Dasar)
Tentukan bayangan B(−4, 7) oleh refleksi:
a. Sumbu x
b. Sumbu y
c. Titik asal

**Kunci:**
a. B'(−4, −7)
b. B'(4, 7)
c. B'(4, −7)

### Soal 3 (Menengah)
Tentukan bayangan C(−4, 7) oleh:
a. Refleksi y = x
b. Refleksi y = −x
c. Refleksi x = 5
d. Refleksi y = −1

**Kunci:**
a. C'(7, −4)
b. C'(−7, 4)
c. C'(14, 7)
d. C'(−4, −9)

### Soal 4 (Menengah)
Tentukan bayangan D(6, −2) oleh:
a. R[O, 90°]
b. R[O, 180°]
c. R[O, −90°]

**Kunci:**
a. D'(2, 6)
b. D'(−6, 2)
c. D'(−2, −6)

### Soal 5 (Menengah)
Tentukan bayangan E(3, −5) oleh D[O, 4] dan D[O, ⅕].

**Kunci:**
D[O, 4]: E'(12, −20)
D[O, ⅕]: E'(0,6; −1)

### Soal 6 (HOTS — Komposisi)
Titik F(3, −4) direfleksikan terhadap sumbu x, lalu ditranslasikan T = (−2, 5). Tentukan bayangan akhir.

**Kunci:**
Langkah 1: F(3, −4) → sumbu x → F'(3, 4)
Langkah 2: F'(3, 4) → T(−2, 5) → F''(1, 9)

### Soal 7 (HOTS — Tiga Transformasi)
Titik G(−5, 3) ditranslasikan T = (7, −2), lalu dirotasikan R[O, 90°], lalu didilatasikan D[O, 2]. Tentukan bayangan akhir.

**Kunci:**
Langkah 1: G(−5, 3) → T(7, −2) → G'(2, 1)
Langkah 2: G'(2, 1) → R[O, 90°] → G''(−1, 2)
Langkah 3: G''(−1, 2) → D[O, 2] → G'''(−2, 4)

---

## VOCABULARY BANK

| Istilah | Arti |
|---------|------|
| Transformasi geometri | Pemetaan titik/bangun ke posisi baru |
| Translasi | Pergeseran T = (a, b) |
| Refleksi | Pencerminan terhadap garis/titik |
| Rotasi | Perputaran R[O, θ] |
| Dilatasi | Perubahan ukuran D[O, k] |
| Bayangan | Hasil transformasi dari objek asal |
| Isometri | Transformasi yang mempertahankan ukuran |
| Faktor skala | Pengali pada dilatasi (k) |
| Komposisi | Penerapan dua transformasi berurutan |
| Sumbu simetri | Garis yang menjadi cermin |
| Pusat rotasi | Titik tetap pada rotasi |
| Vektor translasi | Pasangan (a, b) yang menunjukkan arah/ jarak |

---

## RANGKUMAN

1. **Translasi:** (x, y) → (x + a, y + b). Isometri.
2. **Refleksi sumbu x:** (x, −y). **Sumbu y:** (−x, y). **Titik asal:** (−x, −y).
3. **Refleksi y = x:** (y, x). **y = −x:** (−y, −x).
4. **Refleksi x = h:** (2h − x, y). **y = k:** (x, 2k − y).
5. **Rotasi 90° (−y, x), 180° (−x, −y), 270° (y, −x). Isometri.**
6. **Dilatasi:** (kx, ky). Bukan isometri. Luas berubah × k².
7. **Komposisi:** T₂ ∘ T₁ = T₁ dulu, lalu T₂. Urutan penting!
8. **Tips:** Gambar dulu di kertas berpetak. Hafalkan rumus dasar. Perhatikan tanda positif/negatif. Untuk komposisi, kerjakan dari kiri ke kanan.

Selamat belajar, kelas 9! Transformasi geometri ada di mana-mana — dari motif batik, animasi film, sampai edit foto. Makin kalian paham, makin kalian sadar betapa matematika terhubung dengan seni dan teknologi di sekitar kalian!
