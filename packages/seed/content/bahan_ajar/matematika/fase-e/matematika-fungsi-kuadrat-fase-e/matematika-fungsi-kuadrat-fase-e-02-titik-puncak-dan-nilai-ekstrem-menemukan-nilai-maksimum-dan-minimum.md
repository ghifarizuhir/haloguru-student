---
source_slug: matematika-fungsi-kuadrat-fase-e
part: 2
part_title: Titik Puncak dan Nilai Ekstrem - Menemukan Nilai Maksimum dan Minimum
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar · Bag. 2: Titik Puncak dan Nilai Ekstrem - Menemukan Nilai Maksimum dan Minimum"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Titik Puncak dan Nilai Ekstrem - Menemukan Nilai Maksimum dan Minimum

## Tujuan Bagian

Titik puncak adalah "mahkota" parabola — tempat nilai fungsi mencapai maksimum atau minimum. Di bagian ini:
- Memahami **mengapa** puncak berada di x = −b/(2a) — dari simetri atau kalkulus.
- Menghitung koordinat y puncak: substitusi vs rumus −D/(4a).
- Membedakan minimum (a > 0) dan maksimum (a < 0).
- Memecahkan soal optimasi: profit maksimum, biaya minimum, tinggi maksimum.

## Konsep Mendalam: Mengapa Puncak di x = −b/(2a)?

Parabola adalah bangun **simetris sempurna**. Jika parabola punya dua akar x₁ dan x₂, puncak berada **di tengah-tengah** keduanya:

x_puncak = (x₁ + x₂) / 2 = (−b/a) / 2 = −b / 2a

(Dari Rumus Vieta: x₁ + x₂ = −b/a)

**Dari kalkulus:** Turunan f'(x) = 2ax + b. Ekstrem terjadi saat f'(x) = 0, jadi x = −b/(2a).

### Dua Cara Menghitung y Puncak

**Metode 1: Substitusi (Praktis)**
Hitung f(−b/2a) langsung → dapat y puncak.

**Metode 2: Rumus −D/(4a) (Cepat)**
Hitung D = b² − 4ac, lalu y = −D/(4a).

Kedua metode sama.

### Minimum vs Maksimum

- a > 0: puncak adalah **minimum** → nilai terkecil f(x) adalah −D/(4a).
- a < 0: puncak adalah **maksimum** → nilai terbesar f(x) adalah −D/(4a).

## Contoh Bertingkat

### Contoh Mudah: Cari Puncak dengan Substitusi

Tentukan puncak dari f(x) = x² − 6x + 8 dan apakah itu minimum atau maksimum?

**Pembahasan:**

Sumbu simetri: x = 6/2 = 3.
f(3) = 9 − 18 + 8 = −1.
Puncak: **(3, −1)**.
Karena a = 1 > 0, ini adalah **minimum** — nilai terkecil f(x) adalah −1.

### Contoh Menengah: Bandingkan Dua Metode

Tentukan puncak dari g(x) = −2x² + 8x − 5 menggunakan substitusi dan rumus −D/(4a).

**Pembahasan:**

**Metode 1:** x = −8/(−4) = 2. g(2) = −8 + 16 − 5 = 3. Puncak: **(2, 3)**.

**Metode 2:** D = 64 − 40 = 24. y = −24/(−8) = 3. Puncak: **(2, 3)** ✓.

Karena a < 0, ini adalah **maksimum** — nilai terbesar g(x) adalah 3.

### Contoh Menantang (HOTS): Optimasi Luas Kandang

Petani ingin membuat kandang persegi panjang dengan kawat 100 m (satu sisi menempel gudang). Berapa ukuran agar luas **maksimum**?

**Pembahasan:**

Misalkan sisi tegak lurus gudang = x. Sisi sejajar gudang = y.
Kawat: 2x + y = 100 → y = 100 − 2x.
Luas: L(x) = x(100 − 2x) = 100x − 2x².

Ini adalah kuadrat dengan a = −2 < 0 (ada maksimum).
Sumbu simetri: x = −100/(−4) = 25 m.
L_max = L(25) = 100(25) − 2(625) = **1250 m²**.

Panjang sisi sejajar: y = 100 − 50 = 50 m.

**Jawab:** Kandang 25 m × 50 m, luas maksimum 1250 m².

## Miskonsepsi Umum

**❌ "Nilai y puncak selalu negatif."**
✅ Bisa positif atau negatif. Jika parabola terbuka ke atas dan puncak di atas sumbu-x, y puncak positif. Contoh: f(x) = x² + 1 punya puncak (0, 1) — positif.

**❌ "Jika D < 0, parabola tidak punya puncak."**
✅ **Salah.** Parabola **tetap punya puncak** meski D < 0. D < 0 hanya berarti parabola tidak memotong sumbu-x, bukan tidak punya puncak. Puncak tetap di x = −b/(2a), y = −D/(4a).

**❌ "Puncak parabola tidak boleh di kuadran negatif."**
✅ Puncak bisa di mana saja sesuai a, b, c. Contoh: f(x) = x² + 6x + 10 = (x + 3)² + 1 → puncak (−3, 1) di kuadran II. Tidak ada batasan kuadran untuk puncak.

**❌ "−D/(4a) selalu minimum."**
✅ **Cek tanda a!** Rumus −D/(4a) memberikan:
- **Minimum** jika a > 0 → parabola terbuka ke atas → −D/(4a) adalah nilai terkecil.
- **Maksimum** jika a < 0 → parabola terbuka ke bawah → −D/(4a) adalah nilai terbesar.
Jangan lupa cek tanda a sebelum menyimpulkan!

## Koneksi & Aplikasi

**Koneksi ke topik lain:** Nilai ekstrem adalah jembatan ke optimasi (Bagian 6), di mana kita memecahkan masalah dunia nyata dengan fungsi kuadrat. Diskriminan (Bagian 4) dan rumus Vieta (Bagian 5) juga berguna untuk menentukan sifat akar dan hubungannya dengan puncak.

**Fisika — Gerak vertikal:** Bola dilempar ke atas dengan kecepatan awal v₀. Tinggi: h(t) = −½gt² + v₀t + h₀. Puncak (tinggi maksimum) terjadi di t = v₀/g, dengan nilai h_max = v₀²/(2g) + h₀. Contoh: bola dilempar ke atas (v₀ = 20 m/s, h₀ = 1,5 m) mencapai puncak di t = 2,04 detik dengan tinggi maksimum 21,9 m.

**Ekonomi — Profit maksimum:** Perusahaan memproduksi x unit barang. Profit P(x) = −x² + 100x − 1500. Dengan a < 0, ada profit maksimum di x = 50 unit, P_max = Rp1.000.000. Ini membantu perusahaan menentukan jumlah produksi optimal.

**Teknik — Kekuatan balok:** Kekuatan balok kayu berpenampang persegi panjang dari batang berdiameter d: S(x) = kx(d² − x²). Nilai maksimumnya ditemukan melalui titik puncak fungsi kuadrat dalam x².

**Contoh dunia nyata — Atlet tolak peluru:** Lintasan peluru berbentuk parabola. Tinggi maksimum dan jarak maksimum dapat dihitung dari fungsi kuadrat lintasan. Pelatih bisa menyesuaikan sudut lemparan untuk mencapai hasil optimal.

## Latihan Mandiri

1. Tentukan puncak h(x) = 2x² − 12x + 10. Minimum atau maksimum?

2. Fungsi k(x) = −x² + 4x + 12 mencapai nilai terbesar di mana? Berapa nilai terbesar?

3. Perusahaan profit P(x) = −x² + 100x − 1500 (ribu rupiah). Berapa unit yang harus diproduksi untuk profit maksimum? Berapa profit maksimum?

4. Jika f(x) = 3x² + 6x + c memiliki nilai minimum 2, tentukan c.

5. Buktikan secara aljabar bahwa untuk f(x) = ax² + bx + c dengan a > 0, nilai minimum adalah −D/(4a).


## Kunci Jawaban

1. x = 12/(4) = 3, h(3) = 18 − 36 + 10 = −8 → puncak **(3, −8)**. Karena a = 2 > 0 → **minimum** — nilai terkecil h(x) adalah −8.

2. x = −4/(−2) = 2, k(2) = −4 + 8 + 12 = 16 → puncak **(2, 16)**. Nilai terbesar k(x) adalah **16**.

3. x = −100/(−2) = **50 unit**. P(50) = −2500 + 5000 − 1500 = 1000 → **Rp1.000.000** (1 juta rupiah). Perusahaan harus memproduksi 50 unit untuk profit maksimum.

4. Puncak di x = −6/(6) = −1. f(−1) = 3 − 6 + c = c − 3. Nilai minimum = 2 → c − 3 = 2 → **c = 5**.

5. **Bukti:** f(−b/2a) = a(b²/4a²) + b(−b/2a) + c = b²/(4a) − b²/(2a) + c = −b²/(4a) + c = (4ac − b²)/(4a) = −(b² − 4ac)/(4a) = **−D/(4a)** ✓

6. **Roket air:** (a) t = −40/(−10) = **4 detik** — waktu mencapai puncak. (b) h(4) = −5(16) + 40(4) + 2 = −80 + 160 + 2 = **82 meter** — tinggi maksimum. (c) Saat menyentuh tanah: h(t) = 0 → −5t² + 40t + 2 = 0 → 5t² − 40t − 2 = 0 → t = (40 ± √(1600+40))/(10) = (40 ± √1640)/(10) = (40 ± 40,5)/(10). Solusi positif: t ≈ **8,05 detik**. (d) h(2) = −20 + 80 + 2 = **62 meter**.

## Rangkuman

- **Letak puncak:** x = −b/(2a) — berasal dari simetri parabola (titik tengah dua akar) atau dari turunan fungsi kuadrat.
- **Nilai y puncak:** Dua cara — (1) Substitusi x = −b/(2a) ke f(x). (2) Rumus cepat y = −D/(4a) dengan D = b² − 4ac. Keduanya menghasilkan nilai yang sama.
- **Minimum vs maksimum:** a > 0 → parabola terbuka ke atas → puncak adalah **minimum** (nilai terkecil). a < 0 → parabola terbuka ke bawah → puncak adalah **maksimum** (nilai terbesar).
- **Nilai ekstrem absolut:** Untuk fungsi kuadrat, titik puncak adalah satu-satunya ekstrem (tidak ada titik belok atau ekstrem lokal lain). Nilai ekstrem ini bersifat **global** — berlaku untuk seluruh domain x ∈ ℝ.
- **Puncak dan diskriminan:** D > 0 → puncak di antara dua akar. D = 0 → puncak tepat di sumbu-x (akar kembar). D < 0 → puncak tidak menyentuh sumbu-x (parabola di atas/bawah sumbu).
