---
source_slug: matematika-barisan-deret-fase-e
part: 5
part_title: Deret Geometri — Penjumlahan Suku dan Rumus Kompak
label: "Matematika - Barisan dan Deret (Fase E) — Bahan Ajar · Bag. 5: Deret Geometri — Penjumlahan Suku dan Rumus Kompak"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Barisan dan Deret
difficulty: Sedang
---
# Deret Geometri — Penjumlahan Suku dan Rumus Kompak

## Tujuan Bagian

Setelah mempelajari ini, kamu akan:
- Memahami bahwa **deret geometri** adalah penjumlahan suku-suku barisan geometri.
- Menemukan rumus Sₙ dari proses eliminasi (trik kurangkan).
- Menggunakan dua bentuk rumus Sₙ dengan benar tergantung nilai r.
- Menyelesaikan soal yang melibatkan perbandingan Sₙ atau mencari n dari Sₙ yang diketahui.

## Konsep Mendalam: Menjumlah Deret yang Tumbuh Cepat

### Kenapa Rumus Deret Geometri Berbeda dari Aritmetika?

Pada deret aritmetika, suku-suku bertambah dengan nilai yang sama, jadi kita bisa pakai trik Gauss (pasangan jumlah tetap). Tapi pada deret geometri, suku-suku dikalikan dengan rasio tetap — mereka tidak membentuk pasangan yang mudah. Dibutuhkan pendekatan lain.

### Penemuan Rumus: Trik Kurangkan

Untuk deret geometri dengan rasio r (r ≠ 1), kita gunakan teknik brilian: **kalikan Sₙ dengan r, lalu kurangkan dari Sₙ asli**.

Sₙ = a + ar + ar² + ar³ + … + ar^(n−1) … (1)
r · Sₙ = ar + ar² + ar³ + … + ar^(n−1) + arⁿ … (2)

Kurangkan (1) − (2):
Sₙ − r · Sₙ = a − arⁿ
Sₙ (1 − r) = a(1 − rⁿ)
Sₙ = a(1 − rⁿ) / (1 − r) … untuk r ≠ 1

Atau, kalau kita tulis (2) − (1):
r · Sₙ − Sₙ = arⁿ − a
Sₙ (r − 1) = a(rⁿ − 1)
Sₙ = a(rⁿ − 1) / (r − 1) … untuk r ≠ 1

### Dua Rumus, Pilih sesuai Nilai r

Pada praktiknya:
- **r > 1**: pakai Sₙ = a(rⁿ − 1) / (r − 1) — penyebut positif, rapi.
- **0 < r < 1**: pakai Sₙ = a(1 − rⁿ) / (1 − r) — penyebut positif, rapi.
- **r < 0**: pakai salah satu, hati-hati dengan rⁿ karena tandanya bergantian.

Contoh: r = 2 (pakai rumus pertama), r = ½ (pakai rumus kedua). Tujuanmu adalah menghindari penyebut negatif — meskipun secara matematis sah, lebih mudah kalau penyebutnya positif.

### Kasus Khusus: r = 1

Kalau r = 1, semua suku sama dengan a. Deretnya: a + a + a + … (n suku) = n · a. Rumus Sₙ = a(rⁿ − 1)/(r − 1) tidak bisa dipakai karena pembagi nol. Jadi ingat: untuk r = 1, Sₙ = n · a.

### Sₙ Tumbuh Eksponensial

Ini yang membedakan deret geometri dari deret aritmetika. Untuk r > 1, nilai rⁿ tumbuh sangat cepat. Sₙ didominasi oleh suku a · r^(n−1) — jadi suku terakhir hampir sebesar Sₙ itu sendiri. Contoh: a = 1, r = 2 → S₁₀ = 2¹⁰ − 1 = 1.023, dan U₁₀ = 512. Artinya, 50% dari S₁₀ berasal dari suku terakhir saja.

Ini beda total dengan deret aritmetika, di mana kontribusi setiap suku relatif merata.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Hitung jumlah 7 suku pertama dari deret geometri: 2 + 6 + 18 + 54 + …

*Pembahasan:*
a = 2. r = 6/2 = 3. n = 7.
Karena r = 3 > 1, pakai Sₙ = a(rⁿ − 1)/(r − 1).
S₇ = 2(3⁷ − 1)/(3 − 1) = 2(2.187 − 1)/2 = 2(2.186)/2 = **2.186**.

**Contoh 2 — Menengah.** Tentukan jumlah 8 suku pertama dari deret geometri: 100 + 50 + 25 + 12,5 + …

*Pembahasan:*
a = 100. r = 50/100 = ½. n = 8.
Karena 0 < r < 1, pakai Sₙ = a(1 − rⁿ)/(1 − r).
S₈ = 100(1 − (½)⁸) / (1 − ½) = 100(1 − 1/256) / (½) = 100(255/256) × 2 = 200 × 255/256 = 51.000/256.

Sederhanakan: S₈ = 51.000/256 = 25500/128 = 12.750/64 = 6.375/32 = **199,21875**.

Atau dalam bentuk pecahan: **199 7/32**.
Perhatikan: meskipun sukunya 100, 50, 25, …, jumlah 8 suku pertama hanya sekitar 199 — tidak sampai 200. Suku-suku kecil setelah suku ke-5 tidak menambah banyak.

**Contoh 3 — Menantang (HOTS).** Jumlah n suku pertama suatu deret geometri dinyatakan oleh Sₙ = 3ⁿ − 1.
(a) Tentukan rasio dan suku pertama deret ini.
(b) Tentukan rumus Uₙ.

*Pembahasan:*
(a) Ingat: S₁ = U₁ = a.
S₁ = 3¹ − 1 = 2 → a = 2.

Ingat juga: S₂ = U₁ + U₂.
S₂ = 3² − 1 = 9 − 1 = 8 = 2 + U₂ → U₂ = 6.
r = U₂ / U₁ = 6/2 = **3**.

Jadi a = 2 dan r = 3.

(b) Uₙ = a · r^(n−1) = 2 · 3^(n−1).

Cek: rumus Sₙ untuk deret geometri: Sₙ = a(rⁿ − 1)/(r − 1) = 2(3ⁿ − 1)/(3 − 1) = 2(3ⁿ − 1)/2 = 3ⁿ − 1. Cocok!

Soal ini mengajarkan: jika Sₙ diketahui dalam bentuk eksponensial, kamu bisa langsung membaca r dari basisnya (3ⁿ → r = 3) dan mencari a dari S₁.

## Miskonsepsi Umum

- ❌ "Rumus deret geometri itu Sₙ = a(rⁿ − 1)/(r − 1) selalu bisa dipakai untuk r berapa pun." → ✅ Tidak bisa untuk r = 1 (pembagi nol). Untuk r = 1, Sₙ = n · a.
- ❌ "Jumlah deret geometri dengan r = ½ selalu mendekati 2a." → ✅ Betul bahwa S∞ = a/(1 − r) = 2a, tapi Sₙ untuk n terbatas belum tentu "hampir 2a" — kalau n kecil, Sₙ masih jauh dari 2a. Contoh: a = 100, n = 3, S₃ = 100 + 50 + 25 = 175, masih jauh dari 200.
- ❌ "Sₙ deret geometri pasti bilangan bulat." → ✅ Tidak selalu. Contoh di atas (deret 100 + 50 + 25 + …) menghasilkan S₈ = 199,21875 — bilangan desimal. Ini wajar karena rasionya pecahan.
- ❌ "Kalau r > 1, Sₙ bisa dihitung pakai rumus yang mana saja." → ✅ Secara matematis bisa, tapi kalau r > 1 dan kamu pakai Sₙ = a(1 − rⁿ)/(1 − r), penyebutnya negatif dan (1 − rⁿ) juga negatif — hasilnya tetap benar, tapi lebih rawan kesalahan hitung. Lebih aman pakai rumus yang penyebutnya positif.

## Koneksi & Aplikasi

- **Ke deret geometri tak hingga:** Deret geometri dengan 0 < r < 1 adalah jembatan ke deret tak hingga. Di bagian 6, n menjadi tak terhingga dan kita lihat S∞ = a/(1 − r).
- **Investasi dengan return diinvestasikan ulang:** Jika kamu investasi Rp1.000.000 dengan return 10% per tahun dan semua return diinvestasikan ulang, nilai investasi setelah n tahun = 1.000.000 × (1,1)ⁿ. Ini barisan geometri. Tapi total uang yang **pernah** kamu investasikan (pokok + return yang di-reinvest) — itu deret geometri.
- **Efek bola salju:** Dalam pemasaran MLM atau referral, setiap orang merekrut r orang baru. Total anggota setelah n level adalah deret geometri. Makin besar r, makin cepat ledakan anggotanya.
- **Kompresi data audio:** Dalam format audio MP3, sampel suara disusun dalam pola yang menyerupai barisan geometri (makin kecil kontribusinya makin dikurangi). Konsep "suku kecil bisa diabaikan tanpa mengubah total secara signifikan" mirip dengan deret geometri konvergen.

## Latihan Mandiri

Kerjakan dulu sendiri, baru cocokkan dengan kunci.

1. Hitung S₆ dari deret geometri: 5 + 10 + 20 + 40 + …
2. Deret geometri: 64 + 32 + 16 + 8 + … Hitung S₁₀. (Gunakan kalkulator jika perlu.)
3. Suatu deret geometri memiliki a = 3 dan r = 2. Tentukan n terkecil sehingga Sₙ > 1.000.
4. Diketahui Sₙ = 4ⁿ − 1. Tentukan a, r, dan Uₙ deret ini.
5. (HOTS) Sebuah deret geometri dengan a = 5 dan r = 3 memiliki Sₙ = 1.820. Tentukan n. (Petunjuk: 3⁶ = 729, 3⁷ = 2.187.)

## Kunci Jawaban

1. a = 5, r = 2, n = 6. S₆ = 5(2⁶ − 1)/(2 − 1) = 5(64 − 1) = 5 × 63 = **315**.
2. a = 64, r = ½, n = 10. S₁₀ = 64(1 − (½)¹⁰)/(1 − ½) = 64(1 − 1/1.024) / ½ = 128(1.023/1.024) = 128 × 1.023 / 1.024 = 130.944 / 1.024 = **127,875**.
3. Sₙ = 3(2ⁿ − 1)/(2 − 1) = 3(2ⁿ − 1) > 1.000 → 2ⁿ − 1 > 333,33 → 2ⁿ > 334,33. 2⁸ = 256, 2⁹ = 512. Jadi n terkecil = **9**.
4. a = S₁ = 4¹ − 1 = 3. S₂ = 4² − 1 = 15 = 3 + U₂ → U₂ = 12 → r = 4. Uₙ = 3 · 4^(n−1). Cek: Sₙ = 3(4ⁿ − 1)/(4 − 1) = 3(4ⁿ − 1)/3 = 4ⁿ − 1 ✓.
5. Sₙ = 5(3ⁿ − 1)/(3 − 1) = 5(3ⁿ − 1)/2 = 1.820 → 5(3ⁿ − 1) = 3.640 → 3ⁿ − 1 = 728 → 3ⁿ = 729. Karena 3⁶ = 729, maka n = **6**.

## Rangkuman

- **Deret geometri** = penjumlahan suku-suku barisan geometri. Jumlah n suku pertama = Sₙ.
- **Rumus**: Sₙ = a(rⁿ − 1)/(r − 1) untuk r > 1; Sₙ = a(1 − rⁿ)/(1 − r) untuk 0 < r < 1. Pilih yang penyebutnya positif.
- **Kasus r = 1**: Sₙ = n · a (semua suku sama). Rumus biasa tidak berlaku karena pembagian nol.
- Deret geometri dengan r > 1 tumbuh eksponensial — suku terakhir mendominasi total jumlah.
- Teknik kurangkan (kalikan Sₙ dengan r lalu kurangkan) adalah cara cerdas menurunkan rumus — pahami logikanya, bukan hafal rumusnya saja.
