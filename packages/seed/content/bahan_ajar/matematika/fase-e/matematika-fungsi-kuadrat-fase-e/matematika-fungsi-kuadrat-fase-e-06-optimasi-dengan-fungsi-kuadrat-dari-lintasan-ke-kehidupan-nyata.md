---
source_slug: matematika-fungsi-kuadrat-fase-e
part: 6
part_title: Optimasi dengan Fungsi Kuadrat - Dari Lintasan ke Kehidupan Nyata
label: "Matematika - Fungsi Kuadrat (Fase E) — Bahan Ajar · Bag. 6: Optimasi dengan Fungsi Kuadrat - Dari Lintasan ke Kehidupan Nyata"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Fungsi Kuadrat
difficulty: Sedang
---
# Optimasi dengan Fungsi Kuadrat - Dari Lintasan ke Kehidupan Nyata

## Tujuan Bagian

Fungsi kuadrat adalah model alami untuk situasi optimasi — mencari nilai terbaik (maksimum keuntungan, minimum biaya, tinggi maksimum). Di bagian ini:
- **Memahami pemodelan:** Mengubah deskripsi masalah menjadi fungsi kuadrat.
- **Menyelesaikan:** Menemukan titik puncak = solusi optimal.
- **Interpretasi:** Menerjemahkan jawaban matematika ke konteks asli.
- Melatih berbagai skenario: ekonomi, fisika, geometry.

## Konsep Mendalam: Dari Masalah Asli ke Fungsi Kuadrat

Strategi umum:
1. **Identifikasi variabel:** Apa yang ingin dioptimalkan? Apa yang bisa diubah?
2. **Hubungan linear:** Cari kendala yang menghubungkan variabel (misalnya keliling → panjang + lebar).
3. **Susun fungsi tujuan:** Tulis yang ingin dioptimalkan sebagai fungsi dari variabel yang bisa diubah.
4. **Periksa derajat:** Fungsi tujuan sering berubah menjadi kuadrat setelah substitusi.
5. **Temukan ekstrem:** Gunakan x = −b/(2a) untuk puncak.
6. **Validasi dan interpretasi:** Apakah jawaban masuk akal?

## Contoh Bertingkat

### Contoh Mudah: Luas Maksimum Persegi Panjang (Keliling Tetap)

Diberikan keliling persegi panjang 20 m. Tentukan panjang dan lebar agar **luas maksimum**.

**Pembahasan:**

Misalkan panjang = p, lebar = l.
Keliling: 2p + 2l = 20 → p + l = 10 → l = 10 − p.

Luas: L(p) = p · l = p(10 − p) = 10p − p².

Ini adalah kuadrat dengan a = −1 < 0 (ada maksimum).
Puncak: p = −10/(2·(−1)) = 5 m.
l = 10 − 5 = 5 m.

L_max = 5 · 5 = **25 m²**.

**Jawab:** Persegi panjang berukuran **5 m × 5 m** (sebenarnya persegi!) dengan luas maksimum 25 m².

### Contoh Menengah: Profit Maksimum dari Fungsi Permintaan

Perusahaan menjual barang dengan fungsi pendapatan R(x) = 100x − x² (dalam ribuan rupiah, x unit). Biaya produksi adalah C(x) = 20x + 500 (ribuan rupiah). Tentukan jumlah unit untuk **profit maksimum** dan besarnya.

**Pembahasan:**

Profit = Pendapatan − Biaya:
P(x) = R(x) − C(x) = (100x − x²) − (20x + 500)
     = 80x − x² − 500

Ini adalah kuadrat dengan a = −1 < 0 (ada maksimum).
Puncak: x = −80/(2·(−1)) = 40 unit.

P(40) = 80(40) − (1600) − 500 = 3200 − 1600 − 500 = **1100 ribu rupiah = 1.1 juta rupiah**.

**Jawab:** Perusahaan harus memproduksi **40 unit** untuk profit maksimum **1.1 juta rupiah**.

### Contoh Menantang (HOTS): Lintasan Proyektil dengan Batasan

Bola dilempar dari titik asal (0, 0) dengan fungsi lintasan y = −0.05x² + x (meter, x = horizontal, y = vertikal). Tentukan:
1. Tinggi maksimum bola.
2. Jarak horizontal saat bola kembali ke tanah (y = 0).
3. Tinggi bola saat jarak horizontal 10 m.

**Pembahasan:**

Fungsi: y = −0.05x² + x = −1/20 x² + x.

**1. Tinggi maksimum:**
a = −0.05 < 0 (ada maksimum).
x = −1/(2·(−0.05)) = −1/(−0.1) = 10 m.

y_max = −0.05(100) + 10 = −5 + 10 = **5 meter**.

Tinggi maksimum dicapai pada **x = 10 m** dengan tinggi **5 m**.

**2. Jarak horizontal saat y = 0:**
−0.05x² + x = 0
x(−0.05x + 1) = 0
x = 0 atau −0.05x + 1 = 0 → x = 20

Bola kembali ke tanah pada **x = 20 m** (mulai dari x = 0).

**3. Tinggi saat x = 10:**
y(10) = −0.05(100) + 10 = −5 + 10 = **5 meter** (sesuai puncak dari no.1).

**Jawab:** 
- Tinggi maksimum: **5 m** pada jarak horizontal 10 m.
- Jarak horizontal saat kembali ke tanah: **20 m**.
- Tinggi saat x = 10 m: **5 m**.

## Miskonsepsi Umum

**❌ "Fungsi kuadrat selalu memiliki maksimum atau minimum."**
✅ Benar dalam domain real tak terbatas. Tapi dalam **domain terbatas** (misalnya 0 ≤ x ≤ 10), ekstrem bisa terjadi di titik **batas**. Periksa nilai di puncak dan di batas domain.

**❌ "Titik puncak adalah jawaban final dari masalah optimasi."**
✅ Titik puncak adalah **calon optimal**. Harus validasi: apakah dalam domain masalah? Apakah masuk akal dalam konteks (tidak negatif, tidak melebihi kapasitas, dll)?

**❌ "Semua masalah optimasi menghasilkan fungsi kuadrat."**
✅ Banyak masalah menghasilkan kuadrat, tapi tidak semuanya. Misalnya fungsi permintaan bisa kubik atau eksponensial.

**❌ "Jika fungsi tujuan kubik, tidak bisa pakai metode puncak."**
✅ Benar — puncak parabola khusus kuadrat. Untuk kubik, gunakan **turunan = 0** (kalkulus) atau metode numerik.

## Koneksi & Aplikasi

Optimasi dengan fungsi kuadrat adalah **fondasi manajemen operasional**: 
- **Ekonomi:** Profit, revenue, cost.
- **Fisika:** Lintasan proyektil, energi potensial.
- **Geometry:** Luas, volume (saat dimensi dihubungkan linear).
- **Engineering:** Desain optimal (kekuatan vs material).

Dalam dunia nyata, batasan sering lebih kompleks (linear programming, non-linear optimization), tapi fondasi kuadrat sangat penting.

## Latihan Mandiri

1. Lahan persegi panjang akan dipagar dengan kawat 60 m. Tentukan panjang dan lebar agar luas **maksimum**. Berapa luas maksimum?

2. Fungsi revenue R(x) = 500x − 2x², biaya C(x) = 100x + 1000. Tentukan unit untuk profit maksimum dan besarnya.

3. Bola dilempar dengan fungsi y = −5t² + 20t (meter, t waktu dalam detik). Berapa waktu saat bola mencapai tinggi maksimum? Berapa tinggi maksimum? Berapa lama bola di udara (sebelum kembali ke tanah)?

4. Kotak tanpa tutup dibuat dari selembar kertas 10 m × 10 m dengan memotong sudut-sudutnya dan melipat ke atas. Jika potongan sudut = x meter, tulis fungsi volume V(x) dan tentukan x agar volume **maksimum**.

5. Fungsi laba L(x) = −2x² + 100x − 500, di mana x = iklan budget (ribuan). Tentukan budget iklan untuk laba maksimum dan besarnya.

## Kunci Jawaban

1. Keliling 60 → 2p + 2l = 60 → p + l = 30. Luas = p(30 − p) = 30p − p². Maksimum di p = 15, l = 15. L_max = 225 m². (**Persegi 15 m × 15 m**.)

2. P(x) = R(x) − C(x) = 500x − 2x² − 100x − 1000 = 400x − 2x² − 1000. Maksimum di x = −400/(−4) = 100 unit. P(100) = 40000 − 20000 − 1000 = **19000 (ribuan rupiah = 19 juta rupiah)**.

3. y = −5t² + 20t. Puncak: t = −20/(−10) = 2 detik. y_max = −5(4) + 40 = **20 meter**. Bola kembali ke tanah: −5t² + 20t = 0 → t(−5t + 20) = 0 → t = 4 detik. **Bola di udara 4 detik** (t = 0 hingga t = 4).

4. Kertas 10 × 10. Potong sudut x, lipat ke atas. Panjang = 10 − 2x, lebar = 10 − 2x, tinggi = x. V(x) = (10 − 2x)² · x = (100 − 40x + 4x²) · x = 100x − 40x² + 4x³. **Ini kubik, bukan kuadrat.** (Perlu kalkulus: dV/dx = 100 − 80x + 12x² = 0. Solusi x ≈ 1.57 m. Validasi domain: 0 < x < 5. Jawab: **x ≈ 1.57 m** untuk volume maksimum.)

5. L(x) = −2x² + 100x − 500. Maksimum: x = −100/(−4) = 25 ribuan. L(25) = −2(625) + 2500 − 500 = **750 ribuan**. Budget iklan: **25 ribu rupiah** untuk laba maksimum 750 ribu rupiah.

## Rangkuman

- **Identifikasi**: Variabel, kendala, fungsi tujuan.
- **Model:** Ubah deskripsi → fungsi kuadrat (sering perlu substitusi).
- **Selesaikan:** Cari puncak x = −b/(2a), hitung nilai maksimum/minimum.
- **Validasi:** Apakah jawaban dalam domain? Masuk akal konteks?
- **Interpretasi:** Jelaskan hasil dalam bahasa asli masalah.
