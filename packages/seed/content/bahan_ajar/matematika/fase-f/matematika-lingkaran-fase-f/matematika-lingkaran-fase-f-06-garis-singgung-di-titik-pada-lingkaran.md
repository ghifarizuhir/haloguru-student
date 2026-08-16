---
source_slug: matematika-lingkaran-fase-f
part: 6
part_title: Garis Singgung di Titik pada Lingkaran
label: "Matematika - Lingkaran (Fase F) — Bahan Ajar · Bag. 6: Garis Singgung di Titik pada Lingkaran"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Lingkaran
difficulty: Sedang
---
# Garis Singgung di Titik pada Lingkaran

## Tujuan Bagian

Setelah selesai, kamu bisa:
- Memahami **mengapa** garis singgung tegak lurus terhadap jari-jari — bukan cuma aturan, tapi intuisi geometri.
- Menggunakan **aturan bagi adil** (substitusi setengah) untuk menulis garis singgung.
- Menurunkan aturan bagi adil dari sifat tegak lurus.
- Menyelesaikan soal garis singgung di berbagai kondisi.

## Konsep Mendalam

### Sifat Fundamental: Garis Singgung Tegak Lurus Jari-jari

Ini adalah **sifat geometri paling penting** tentang garis singgung. Mengapa?

Bayangkan bola yang bergelinding di tanah. Garis tempat bola menyentuh tanah adalah **garis singgung**. Jari-jari dari pusat bola ke titik sentuh selalu **tegak lurus** dengan tanah. Jika jari-jari tidak tegak lurus, maka bola tidak sedang "menyinggung" — dia sedang tertanam atau melayang.

Secara matematis: jika garis singgung **bukan** tegak lurus jari-jari, maka garis tersebut akan memotong lingkaran di 2 titik (bukan 1 titik singgung).

### Aturan Bagi Adil (Substitusi Setengah)

Untuk lingkaran **x² + y² = r²**, garis singgung di titik (x₁, y₁) pada lingkaran adalah:

**x₁·x + y₁·y = r²**

Mengapa rumus ini bekerja? Mari kita turunkan dari sifat tegak lurus.

Jari-jari dari O(0,0) ke (x₁, y₁) memiliki **gradien m_jari-jari = y₁/x₁** (jika x₁ ≠ 0).

Garis singgung tegak lurus jari-jari, jadi gradiennya:

m_singgung = −1 / m_jari-jari = −x₁/y₁

Persamaan garis melalui (x₁, y₁) dengan gradien −x₁/y₁:

y − y₁ = (−x₁/y₁)(x − x₁)

Kalikan dengan y₁:

y₁(y − y₁) = −x₁(x − x₁)
y₁·y − y₁² = −x₁·x + x₁²
x₁·x + y₁·y = x₁² + y₁²

Karena (x₁, y₁) pada lingkaran, x₁² + y₁² = r², jadi:

**x₁·x + y₁·y = r²**

Selesai! Inilah aturan bagi adil. "Bagi adil" berarti: setiap kuadrat menjadi perkalian, setiap konstanta tetap.

Untuk lingkaran **(x − a)² + (y − b)² = r²**, aturan bagi adil menjadi:

**(x₁ − a)(x − a) + (y₁ − b)(y − b) = r²**

## Contoh Bertingkat

**Contoh 1 (Mudah): Aturan Bagi Adil Langsung**

Tentukan garis singgung lingkaran x² + y² = 25 di titik (3, 4).

*Pembahasan:*
- Periksa: 3² + 4² = 25 ✓ (titik memang pada lingkaran).
- Gunakan x₁·x + y₁·y = r² dengan x₁ = 3, y₁ = 4, r² = 25:
  3x + 4y = 25

- Verifikasi: gradien jari-jari = 4/3. Gradien garis singgung dari 3x + 4y = 25 → y = (−3x + 25)/4 → m = −3/4.
  Cek tegak lurus: (4/3) · (−3/4) = −1 ✓

**Contoh 2 (Menengah): Aturan Bagi Adil dengan Pusat (a, b)**

Tentukan garis singgung lingkaran (x − 1)² + (y + 2)² = 13 di titik (3, 1).

*Pembahasan:*
- Periksa: (3−1)² + (1+2)² = 4 + 9 = 13 ✓
- Gunakan (x₁ − a)(x − a) + (y₁ − b)(y − b) = r²:
  (3 − 1)(x − 1) + (1 − (−2))(y − (−2)) = 13
  2(x − 1) + 3(y + 2) = 13
  2x − 2 + 3y + 6 = 13
  2x + 3y = 9

**Contoh 3 (Menantang — HOTS): Menurunkan Titik Singgung dari Gradien**

Tentukan titik (x₁, y₁) pada lingkaran x² + y² = 25 sehingga garis singgung di titik itu memiliki gradien −3/4.

*Pembahasan:*
- Garis singgung: x₁·x + y₁·y = 25. Tulis dalam bentuk y = mx + c:
  y₁·y = −x₁·x + 25
  y = (−x₁/y₁)x + 25/y₁

- Gradien: −x₁/y₁ = −3/4 → x₁/y₁ = 3/4 → x₁ = (3/4)y₁.

- Titik pada lingkaran:
  ((3/4)y₁)² + y₁² = 25
  (9/16)y₁² + y₁² = 25
  (25/16)y₁² = 25
  y₁² = 16
  y₁ = ±4

- Jika y₁ = 4 → x₁ = 3. Jika y₁ = −4 → x₁ = −3.

- **Titik singgungnya: (3, 4) dan (−3, −4).**

## Miskonsepsi Umum

- ❌ "Aturan bagi adil x₁·x + y₁·y = r² bekerja untuk **semua lingkaran**, termasuk yang pusatnya bukan O." → ✅ Tidak! Rumus itu hanya untuk lingkaran **berpusat O(0,0)**. Jika pusat di (a,b), gunakan (x₁−a)(x−a) + (y₁−b)(y−b) = r².

- ❌ "Kalau titik (x₁, y₁) tidak pada lingkaran, saya tetap bisa pakai aturan bagi adil." → ✅ Tidak! Aturan bagi adil **hanya berlaku jika titik benar-benar pada lingkaran**. Jika titik di luar, ada dua garis singgung (lihat Bagian 7), bukan satu.

- ❌ "Garis singgung itu garis yang tidak memotong lingkaran." → ✅ Salah. Garis singgung **menyentuh** lingkaran di 1 titik — itu adalah perpotongan! Definisinya: garis yang berpotongan di **tepat 1 titik**.

- ❌ "Garis singgung di titik (x₁, y₁) harus melalui pusat lingkaran." → ✅ Sebaliknya! Garis singgung **tidak pernah melalui pusat** (kecuali dalam kasus degeneratif). Garis yang melalui pusat dan (x₁, y₁) adalah **jari-jari**, bukan garis singgung.

## Koneksi & Aplikasi

- **Ke kalkulus:** Garis singgung kurva dalam kalkulus adalah generalisasi garis singgung lingkaran.
- **Ke optika:** Cermin melingkar — sinar cahaya "singgung" pada permukaan mengikuti hukum garis singgung.
- **Aplikasi:** Desain roda gigi, perancangan jalan melingkar dengan garis singgung untuk transisi lurus→kurva.

## Latihan Mandiri

1. Tentukan garis singgung lingkaran x² + y² = 100 di titik (6, 8).

2. Garis singgung lingkaran (x − 2)² + (y − 3)² = 25 di titik (6, 6). Tentukan persamaannya.

3. Pada lingkaran x² + y² = 50, tentukan titik-titik di mana garis singgung memiliki gradien 1.

4. (HOTS) Dua garis singgung lingkaran x² + y² = 36 di titik A dan B membentuk sudut 60°. Tentukan panjang tali busur AB.

5. (HOTS) Lingkaran x² + y² = 100 dan garis singgung di titik P(6, 8). Tentukan jarak dari pusat ke garis singgung itu.

## Kunci Jawaban

1. Gunakan 6x + 8y = 100 → **3x + 4y = 50**.

2. Gunakan (6−2)(x−2) + (6−3)(y−3) = 25:
   4(x−2) + 3(y−3) = 25 → 4x − 8 + 3y − 9 = 25 → **4x + 3y = 42**.

3. Garis singgung dengan gradien m = 1 memiliki bentuk y = x + c. Jarak dari O ke garis x − y + c = 0 adalah r = √50:
   |c|/√2 = √50 → |c| = √100 = 10
   
   c = ±10. Garis: y = x + 10 atau y = x − 10.
   
   **Titiknya: (0, 10), (−10, 0), (0, −10), dan (10, 0)**.

4. Garis singgung di A dan B membentuk sudut 60°. Karena garis singgung tegak lurus jari-jari, sudut AOB = 120°.
   
   Tali busur AB = 2(6) sin(60°) = **6√3**.

5. Jarak dari O(0, 0) ke garis singgung di P(6, 8): Garis singgung: 6x + 8y = 100.
   Jarak = 100/√(36+64) = 100/10 = **10** (= jari-jari).

## Rangkuman

- **Garis singgung tegak lurus jari-jari** — sifat geometri fundamental.
- **Aturan bagi adil** x₁·x + y₁·y = r² adalah cara cepat menulis garis singgung.
- Untuk pusat (a, b): **(x₁−a)(x−a) + (y₁−b)(y−b) = r²**.
- Jarak dari pusat ke garis singgung **selalu = r**.
