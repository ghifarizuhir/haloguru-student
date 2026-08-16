---
source_slug: matematika-limit-fungsi-fase-f
part: 4
part_title: Limit di Tak Hingga: Fungsi Rasional, Asimtot, dan Bentuk Akar
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 4: Limit di Tak Hingga: Fungsi Rasional, Asimtot, dan Bentuk Akar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Limit di Tak Hingga: Fungsi Rasional, Asimtot, dan Bentuk Akar

## Tujuan Bagian

Setelah bagian ini, kamu bakal bisa:
- Memahami perilaku fungsi rasional saat x → ±∞ dan **kenapa** limit ini penting untuk analisis grafik jangka panjang
- Menguasai teknik "**bagi dengan pangkat tertinggi**" sebagai strategi universal untuk limit di tak hingga
- Membedakan tiga kasus: pangkat pembilang < penyebut, =, atau > penyebut, dan hasilnya
- Mengenal konsep **asimtot datar** dan **asimtot miring**, serta hubungannya dengan limit
- Mengatasi limit di tak hingga dengan bentuk akar dan polinomial tinggi

## Konsep Mendalam

Bayangkan kamu mengamati grafik fungsi dari jauh, semakin jauh. Apa yang kamu lihat? Pada jarak jauh, detail lokal hilang — grafik hanya terlihat seperti "garis tepi" atau "tren umum". Itulah perilaku asimtotik: perilaku fungsi saat x sangat besar atau sangat kecil.

Pertanyaan limit di tak hingga adalah: *"Saat x → ∞ (atau x → −∞), f(x) mendekati nilai berapa?"*

**Teknik universal: Bagi dengan pangkat tertinggi.**

Untuk fungsi rasional f(x) = (a_m x^m + ... + a_1 x + a_0) / (b_n x^n + ... + b_1 x + b_0), pangkat tertinggi ditentukan oleh m (pembilang) dan n (penyebut).

Kunci: Saat x → ∞, suku-suku dengan pangkat lebih rendah menjadi sangat kecil dibanding suku pangkat tertinggi. Misalnya, untuk x = 1000:
- x = 1000
- 1/x = 0,001
- 1/x² = 0,000001

Jadi, pangkat lebih kecil → lebih cepat menuju nol.

Strategi: **Bagi setiap suku dengan x^n** (n = pangkat penyebut tertinggi). Gunakan fakta lim(x→∞) 1/x^k = 0 untuk semua k > 0.

**Tiga kasus:**

| m vs n | Hasil | Alasan |
|--------|-------|--------|
| **m < n** | **0** | Pembilang "hilang" lebih cepat daripada penyebut |
| **m = n** | **a_m / b_n** | Koefisien tertinggi yang tertinggal |
| **m > n** | **±∞** (tidak ada limit berhingga) | Pembilang "mendominasi" |

**Asimtot Datar:** Jika lim(x→∞) f(x) = c (konstanta), maka garis y = c adalah asimtot datar. Grafik mendekati garis ini saat x → ∞, tapi biasanya tidak pernah menyentuhnya (ada pengecualian).

**Asimtot Miring:** Jika m = n + 1, pembagian polinomial menghasilkan f(x) = (mx + b) + [sisa] / [penyebut]. Saat x → ∞, sisa hilang, tersisa (mx + b) — ini asimtot miring.

## Contoh Bertingkat

### Contoh 1: Mudah — Pangkat Pembilang < Penyebut

Hitung lim(x→∞) (3x + 2) / (5x² − x + 1).

**Pembahasan:**
Pangkat pembilang = 1, pangkat penyebut = 2. Karena 1 < 2, hasilnya harus 0.

Bagi setiap suku dengan x² (pangkat tertinggi penyebut):

= lim(x→∞) [(3x + 2) / x²] / [(5x² − x + 1) / x²]
= lim(x→∞) (3/x + 2/x²) / (5 − 1/x + 1/x²)

Saat x → ∞: 3/x → 0, 2/x² → 0, 1/x → 0, 1/x² → 0.

= 0 / 5 = **0**

Interpretasi: Grafik mendekati asimtot datar y = 0 (sumbu-x) saat x sangat besar.

### Contoh 2: Menengah — Pangkat Pembilang = Penyebut

Hitung lim(x→∞) (2x² − 3x + 1) / (5x² + 2x − 4).

**Pembahasan:**
Pangkat pembilang = pangkat penyebut = 2. Hasilnya = koefisien tertinggi pembilang / koefisien tertinggi penyebut = 2/5.

Bagi setiap suku dengan x²:

= lim(x→∞) (2 − 3/x + 1/x²) / (5 + 2/x − 4/x²)

Saat x → ∞: semua suku 1/x dst → 0.

= 2 / 5 = **2/5**

Interpretasi: Grafik mendekati asimtot datar y = 2/5. Untuk x = 1000, f(1000) ≈ 2/5 (cek: (2,000,000 − 3000 + 1) / (5,000,000 + 2000 − 4) ≈ 1,997,001 / 5,001,996 ≈ 0,399... ≈ 2/5).

### Contoh 3: Menantang (HOTS) — Pangkat Pembilang > Penyebut + Asimtot Miring

Hitung lim(x→∞) (2x² + 3x − 1) / (x + 2) dan tentukan asimtot miringnya.

**Pembahasan:**
Pangkat pembilang = 2 > pangkat penyebut = 1. Limit menuju ±∞ — tidak ada limit berhingga.

Tapi kita bisa temukan **asimtot miring** dengan pembagian polinomial:

(2x² + 3x − 1) ÷ (x + 2):
- 2x² ÷ x = 2x. Kalikan: 2x(x+2) = 2x² + 4x. Kurang: (2x² + 3x − 1) − (2x² + 4x) = −x − 1.
- −x ÷ x = −1. Kalikan: −1(x+2) = −x − 2. Kurang: (−x − 1) − (−x − 2) = 1.

Hasil: (2x² + 3x − 1) / (x + 2) = 2x − 1 + 1/(x+2)

Saat x → ∞, suku 1/(x+2) → 0. Tersisa 2x − 1.

**Asimtot miring: y = 2x − 1**

Interpretasi: Grafik mendekati garis lurus y = 2x − 1 saat x sangat besar. Ini lebih "miring" daripada asimtot datar.

## Miskonsepsi Umum

- ❌ "Asimtot datar berarti grafik tidak pernah memotong garis itu." → ✅ Salah! Asimtot hanya deskripsi perilaku "di ujung tak hingga". Grafik bisa memotong asimtot datar di dekat pusat koordinat — tidak ada masalah.

- ❌ "Kalau m > n, limit = ∞, berarti grafik melampaui tak hingga." → ✅ Lebih tepat: limit menuju ±∞ (bisa positif atau negatif tergantung tanda koefisien). Grafik tidak "real" sampai tak hingga, hanya menyatakan pertumbuhannya tidak terbatas.

- ❌ "Bagi dengan pangkat tertinggi itu rumus khusus, tidak universal." → ✅ Ini **universal** untuk semua fungsi rasional saat x → ∞. Terapkan selalu.

- ❌ "Asimtot miring hanya saat m = n + 1." → ✅ Bisa ada asimtot miring (atau parabolis, atau lebih kompleks) untuk m > n. Tapi yang paling simpel adalah m = n + 1.

## Koneksi & Aplikasi

Limit di tak hingga adalah **esensial untuk sketsa grafik** dan **analisis perilaku** model matematis:

**Contoh 1 — Ekonomi:** Biaya rata-rata produksi = C(q) / q, di mana C(q) = biaya total, q = jumlah produksi.

Jika C(q) = 1000 + 2q (biaya tetap + biaya variabel per unit), maka:
- Rata-rata = (1000 + 2q) / q = 1000/q + 2

Saat q → ∞, rata-rata → 2. Ini adalah **biaya variabel per unit jangka panjang** — efisiensi maksimal pabrik.

**Contoh 2 — Fisika:** Posisi benda: s(t) = (10t² + 5t) / (t² + 1). Saat t → ∞, s(t) → 10 (asimtot datar y = 10). Benda mendekati posisi 10 meter — "keseimbangan" akhir.

## Latihan Mandiri

1. Hitung lim(x→∞) (4x² + 1) / (2x² − 3). Tentukan asimtot datarnya.

2. Hitung lim(x→−∞) (x³ − 2x) / (x² + 1).

3. Hitung lim(x→∞) (3x − 2) / (x + 1). Tentukan asimtot miringnya dengan pembagian polinomial.

4. Hitung lim(x→∞) (√(x² + 2x) − x). [Hint: bagi pembilang dengan √x atau gunakan perkalian sekawan.]

5. Hitung lim(x→∞) (x² + 1) / (x + 1). Tentukan jenis asimtot.

## Kunci Jawaban

1. Bagi dengan x²: (4 + 1/x²) / (2 − 3/x²) → 4/2 = **2**. Asimtot datar: y = 2.

2. Pangkat pembilang (3) > penyebut (2), dan koefisien x³ > 0. Saat x → −∞, x³ → −∞. Jadi limit = **−∞**.

3. Pembagian: (3x − 2) / (x + 1) = 3 + (−5)/(x+1). Saat x → ∞, sisa → 0. Asimtot miring: **y = 3** (konstanta, jadi sebenarnya asimtot datar).

4. Sekawan: [(√(x² + 2x) − x)(√(x² + 2x) + x)] / (√(x² + 2x) + x) = [(x² + 2x) − x²] / (...) = 2x / (√(x² + 2x) + x). Bagi dengan x: 2 / (√(1 + 2/x) + 1) → 2 / (1 + 1) = **1**.

5. Pembagian: (x² + 1) / (x + 1) = (x − 1) + 2/(x+1). Saat x → ∞, asimtot adalah **y = x − 1** (asimtot miring).

## Rangkuman

- **Limit di tak hingga** menggambarkan perilaku fungsi saat x sangat besar atau sangat kecil.
- **Teknik**: Bagi setiap suku dengan pangkat tertinggi (n) di penyebut.
- **Tiga kasus**: m < n → limit = 0; m = n → limit = a_m/b_n; m > n → limit = ±∞.
- **Asimtot datar**: y = c jika lim(x→∞) f(x) = c. Grafik mendekati garis ini di "ujung tak hingga".
- **Asimtot miring**: y = mx + b jika pembagian polinomial tersisa bentuk linear saat m > n.
- Limit di tak hingga **esensial untuk sketsa grafik** dan **model matematis** jangka panjang.
