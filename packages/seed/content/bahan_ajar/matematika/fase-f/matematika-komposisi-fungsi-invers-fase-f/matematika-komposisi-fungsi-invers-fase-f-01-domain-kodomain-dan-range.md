---
source_slug: matematika-komposisi-fungsi-invers-fase-f
part: 1
part_title: Domain, Kodomain, dan Range
label: "Matematika - Komposisi Fungsi dan Fungsi Invers (Fase F) — Bahan Ajar · Bag. 1: Domain, Kodomain, dan Range"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Komposisi Fungsi dan Fungsi Invers
difficulty: Sedang
---
# Domain, Kodomain, dan Range

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Membedakan domain, kodomain, dan range secara jelas — bukan sekadar hafal definisi, tapi paham **makna dan peran** masing-masing.
- Menentukan domain dari berbagai jenis fungsi (linear, rasional, akar) dan memahami **mengapa** ada pembatasan tertentu.
- Membedakan kodomain yang ditetapkan secara **sengaja** dan range yang merupakan **hasil nyata**.
- Menyadari bahwa domain yang valid sangat penting untuk menjamin fungsi terdefinisi dengan baik.

## Konsep Mendalam: Mengapa Domain, Kodomain, dan Range Itu Berbeda?

Bayangkan kamu punya mesin pembuat seragam. Kamu masukkan ukuran badan dari siswa (input), mesin memprosesnya, dan keluar seragam dengan ukuran yang tepat (output).

Sekarang, tiga hal bisa terjadi:
1. **Domain** adalah himpunan semua ukuran badan yang boleh dimasukkan ke mesin — misalnya "dari 150 cm sampai 200 cm karena mesin punya batasan itu". Ini adalah **pembatasan masukan yang sah**.
2. **Kodomain** adalah himpunan semua ukuran seragam yang "secara teoritis bisa keluar" dari mesin — misalnya "semua bilangan real positif", atau "semua ukuran seragam standar yang ada di dunia". Kodomain sengaja kita tetapkan saat mendefinisikan fungsi.
3. **Range** adalah ukuran seragam yang **benar-benar keluar** dari mesin ketika kita masukkan semua ukuran badan dalam domain. Range adalah **hasil nyata**, subset dari kodomain.

Contoh konkret: f(x) = x² dengan domain "semua bilangan real".
- **Domain** = ℝ (semua bilangan real)
- **Kodomain** = kita tetapkan sebagai ℝ (semua bilangan real)
- **Range** = {y | y ≥ 0} (hanya bilangan non-negatif), karena kuadrat bilangan apapun tak pernah negatif

Perhatikan: range ⊆ kodomain, tapi biasanya range **lebih kecil** dari kodomain.

Kenapa perbedaan ini penting? Karena ketika kita ingin membuat fungsi invers, kita perlu tahu range dengan tepat — bukan kodomain. Fungsi invers "memasukkan" range sebagai domainnya, bukan kodomain. Kalau kita keliru, invers kita tidak akan terdefinisi dengan baik.

## Contoh Bertingkat

### Mudah: Fungsi Linear

**Soal:** Tentukan domain, kodomain, dan range dari f(x) = 2x + 1, di mana domain ditetapkan sebagai {−2, −1, 0, 1, 2}.

*Pembahasan:*
- **Domain** = {−2, −1, 0, 1, 2} — ini sudah ditetapkan.
- Kita hitung setiap output: f(−2) = −3, f(−1) = −1, f(0) = 1, f(1) = 3, f(2) = 5
- **Range** = {−3, −1, 1, 3, 5} — hasil nyata yang keluar.
- **Kodomain** = kita bisa tetapkan apa saja, asalkan mencakup range. Misalnya kodomain = ℝ, atau bahkan kodomain = {−3, −1, 1, 3, 5} (sama dengan range).

**Kunci:** untuk fungsi linear pada domain terbatas, range mudah ditentukan tinggal hitung satu persatu.

### Menengah: Fungsi Rasional

**Soal:** Tentukan domain dan range dari f(x) = 1/(x − 2).

*Pembahasan:*
- Penyebut tidak boleh nol: x − 2 ≠ 0, jadi **x ≠ 2**.
- **Domain** = ℝ \ {2} = semua bilangan real kecuali 2.
- Untuk range, kita selesaikan: y = 1/(x − 2). Ubah ke x dalam y: y(x − 2) = 1 → yx − 2y = 1 → yx = 1 + 2y → x = (1 + 2y)/y. Supaya x terdefinisi, y ≠ 0.
- **Range** = ℝ \ {0} = semua bilangan real kecuali 0.
- **Kodomain** = ℝ (kita tetapkan).

**Kunci:** untuk fungsi rasional, perhatikan pembuat nol penyebut (domain), dan manipulasi aljabar untuk menemukan range.

### Menantang (HOTS): Fungsi Kuadrat pada Domain Terbatas

**Soal:** Tentukan domain, kodomain, dan range dari f(x) = x² − 4x + 3, dengan domain ditetapkan sebagai [1, 4].

*Pembahasan:*
- **Domain** = [1, 4] — sudah ditetapkan.
- Tulis ulang: f(x) = (x − 2)² − 1. Ini adalah parabola dengan vertex (puncak) di (2, −1) yang terbuka ke atas.
- Evaluasi di titik penting:
  - f(1) = 1 − 4 + 3 = 0
  - f(2) = 4 − 8 + 3 = −1 (vertex, nilai minimum)
  - f(4) = 16 − 16 + 3 = 3 (nilai di ujung domain)
- Karena parabola terbuka ke atas dan domain [1, 4] mencakup vertex x = 2:
  - Nilai minimum = f(2) = −1
  - Nilai maksimum = max(f(1), f(4)) = max(0, 3) = 3
- **Range** = [−1, 3]
- **Kodomain** = ℝ

**Kunci:** untuk fungsi kuadrat pada domain terbatas, cari vertex dan bandingkan nilai di vertex dengan nilai di ujung domain untuk menentukan range.

## Miskonsepsi Umum

- ❌ "Domain dan kodomain itu sama." → ✅ Tidak! Domain adalah himpunan masukan yang **diperbolehkan**, kodomain adalah himpunan keluaran yang **mungkin secara teori**. Keduanya bisa berbeda himpunan.
  
- ❌ "Range dan kodomain adalah hal yang sama." → ✅ Range adalah keluaran **nyata** yang dihasilkan fungsi; kodomain adalah keluaran yang **mungkin**. Range ⊆ kodomain, tapi biasanya lebih kecil. Contoh: f(x) = x² dengan kodomain ℝ, range hanya {y | y ≥ 0}.

- ❌ "Kalau fungsi rasional f(x) = 1/(x − 2), maka domain adalah 'semua bilangan real'." → ✅ Tidak! Domain harus **mengecualikan** x = 2 karena di titik itu penyebut nol. Domain yang benar: ℝ \ {2}.

- ❌ "Range selalu sama dengan interval dari nilai minimum ke maksimum." → ✅ Belum tentu. Contoh: f(x) = x² pada domain ℝ memiliki minimum 0, tapi tidak ada maksimum. Range-nya adalah [0, ∞), bukan bilangan tunggal.

## Koneksi & Aplikasi

- **Ke komposisi fungsi:** saat kita ingin menghitung (f∘g)(x), domain komposisi bergantung pada domain g dan range g serta domain f. Mengerti domain-kodomain-range adalah kunci memahami domain komposisi.
- **Ke fungsi invers:** saat membuat f⁻¹, range f menjadi domain f⁻¹. Jika kita salah tentang range, invers kita akan salah mendefinisikan domainnya.
- **Aplikasi nyata:** ketika merancang mesin atau algoritma, membatasi domain adalah cara untuk memastikan fungsi aman dan terdefinisi. Misalnya, fungsi pembagi harus mengecualikan pembagi nol; fungsi akar kuadrat harus dibatasi pada input non-negatif.

## Latihan Mandiri

1. Tentukan domain, kodomain, dan range dari f(x) = √(x − 3). (Hint: apa syarat supaya bentuk akar terdefinisi?)

2. Diberikan g(x) = 3x + 2 dengan domain = {0, 1, 2, 3}. Tentukan range-nya.

3. Tentukan domain dan range dari h(x) = (x + 1)/(x² − 4).

4. Sebuah fungsi didefinisikan f : [0, 5] → ℝ dengan f(x) = x² − 6x + 5. Tentukan range-nya.

## Kunci Jawaban

1. **f(x) = √(x − 3)**
   - Syarat: x − 3 ≥ 0 → x ≥ 3
   - **Domain** = [3, ∞)
   - **Range** = [0, ∞) (akar kuadrat hasilnya selalu non-negatif)

2. **g(x) = 3x + 2, domain = {0, 1, 2, 3}**
   - g(0) = 2, g(1) = 5, g(2) = 8, g(3) = 11
   - **Range** = {2, 5, 8, 11}

3. **h(x) = (x + 1)/(x² − 4)**
   - x² − 4 ≠ 0 → (x − 2)(x + 2) ≠ 0 → x ≠ 2, x ≠ −2
   - **Domain** = ℝ \ {−2, 2}
   - Untuk range: y = (x + 1)/(x² − 4) → y(x² − 4) = x + 1 → yx² − x − 4y − 1 = 0. Persamaan kuadrat di x punya solusi real jika diskriminan ≥ 0. (Ini lebih kompleks, diskriminan = 1 + 4y(4y + 1) = 16y² + 4y + 1 = (4y + 1)² ≥ 0 selalu). Tapi perlu diperiksa apakah y = 0 tercapai. Kalau y = 0: x + 1 = 0 → x = −1 ✓. Jadi range = ℝ.

4. **f(x) = x² − 6x + 5, domain [0, 5]**
   - Tulis sebagai f(x) = (x − 3)² − 4 (vertex di (3, −4), terbuka ke atas)
   - f(0) = 5, f(3) = −4, f(5) = 0
   - Vertex x = 3 ada dalam [0, 5], jadi nilai minimum = −4
   - **Range** = [−4, 5]

## Rangkuman

- **Domain** = himpunan semua nilai masukan x yang **diperbolehkan/terdefinisi** dalam fungsi. Batasan domain sering terjadi pada fungsi rasional (penyebut ≠ 0) dan fungsi akar (radikan ≥ 0).
- **Kodomain** = himpunan keluaran yang **mungkin secara teori** — kita tetapkan saat mendefinisikan fungsi.
- **Range** = himpunan keluaran **nyata** yang dihasilkan fungsi — selalu subset dari kodomain.
- Perbedaan domain-kodomain-range crucial untuk memahami sifat fungsi, terutama saat membuat fungsi invers dan komposisi.
- Untuk fungsi kuadrat pada domain terbatas, perhatikan posisi vertex relatif terhadap domain untuk menentukan range dengan tepat.
