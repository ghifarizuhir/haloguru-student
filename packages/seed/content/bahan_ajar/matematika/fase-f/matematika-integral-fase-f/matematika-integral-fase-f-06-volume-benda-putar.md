---
source_slug: matematika-integral-fase-f
part: 6
part_title: Volume Benda Putar
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 6: Volume Benda Putar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Volume Benda Putar

## Tujuan Bagian

Volume benda putar adalah aplikasi integral tentu yang memukau secara visual — mengambil daerah 2D lalu memutar mengelilingi sumbu untuk menghasilkan benda 3D, kemudian menghitung volumenya. Setelah bagian ini, kamu bisa:
- Menggambarkan secara mental benda putar dari deskripsi kurva dan sumbu putar.
- Menerapkan **metode cakram** untuk menghitung volume benda putar mengelilingi sumbu-x.
- Menerapkan **metode cincin (washer)** saat ada "lubang" di tengah benda putar.
- Memilih metode yang tepat tergantung bentuk benda dan sumbu putar.
- Menyelesaikan integral volume dari tingkat mudah hingga HOTS.

## Konsep Mendalam: Dari Luas 2D ke Volume 3D melalui Irisan

Bayangkan kamu punya daerah 2D di bawah kurva y = f(x) dari x = a sampai x = b. Sekarang putar daerah itu mengelilingi sumbu-x — hasilnya adalah benda 3D berbentuk seperti corong, vas, atau tabung yang melengkung.

Untuk menghitung volumenya, kita gunakan ide yang sama seperti menghitung luas dengan integral — tapi di dimensi 3.

**Metode Cakram (Disk Method):**

Bayangkan kita "iris" benda putar menjadi banyak potongan tipis sejajar dengan bidang yz (melintang terhadap sumbu-x). Setiap potongan berbentuk cakram (lingkaran penuh) dengan jari-jari r(x) = f(x) dan tebal dx.

Volume satu cakram: V_kecil = π · [f(x)]² · dx (luas lingkaran × tebal).

Volume total: V = ∫(a..b) π · [f(x)]² dx = π ∫(a..b) [f(x)]² dx

Ini adalah **metode cakram**.

**Metode Cincin (Washer Method):**

Jika benda putar memiliki "lubang" di tengah — misalnya, daerah antara dua kurva y = f(x) (luar) dan y = g(x) (dalam) yang diputar — setiap irisan berbentuk **cincin** (washer), bukan cakram padat.

Volume washer: V_kecil = π · {[f(x)]² − [g(x)]²} · dx (luas cincin = luas lingkaran luar − luas lingkaran dalam).

Volume total: V = π ∫(a..b) {[f(x)]² − [g(x)]²} dx

Ini adalah **metode cincin**.

**Intuisi di balik rumus:**

Rumus lingkaran A = πr² itu untuk area 2D. Saat kita "tebal" cakram tipis 2D menjadi benda 3D, volume = area × tebal. Integral menjumlahkan semua cakram/cincin dengan tebal infinitesimal dx.

## Contoh Bertingkat

### Mudah: Volume Benda Putar Sederhana, Metode Cakram

**Soal:** Tentukan volume benda yang terbentuk jika daerah di bawah kurva y = √x dari x = 0 sampai x = 4 diputar mengelilingi sumbu-x.

*Pembahasan:*
Langkah 1: Identifikasi jari-jari cakram.
Jari-jari: r(x) = √x (tinggi kurva dari sumbu-x).

Langkah 2: Terapkan metode cakram.
V = π ∫(0..4) (√x)² dx = π ∫(0..4) x dx

Langkah 3: Integralkan.
= π · [x²/2] dari 0 sampai 4
= π · (16/2 − 0)
= **8π satuan volume ≈ 25,13**

Verifikasi geometris: Benda berbentuk seperti kerucut tumpul dengan tinggi 4 dan jari-jari besar 2. Volume kerucut = (1/3)πr²h = (1/3)π(2)²(4) = (16/3)π. Hmm, hasilnya beda — itu karena benda kami bukan kerucut sempurna, tapi paraboloid (kurva √x tidak linier). Hasil integral kami benar: 8π.

---

### Menengah: Volume Benda Putar dengan Dua Kurva, Metode Cincin

**Soal:** Tentukan volume benda yang terbentuk jika daerah antara y = x dan y = x² dari x = 0 sampai x = 1 diputar mengelilingi sumbu-x. (Perhatian: kurva berpotongan di dua titik.)

*Pembahasan:*
Langkah 1: Tentukan kurva mana yang luar (radius luar) dan mana yang dalam (radius dalam).
Untuk 0 < x < 1: x > x² (uji x = 0,5: 0,5 > 0,25). Jadi y = x adalah kurva luar, y = x² adalah kurva dalam.

Langkah 2: Identifikasi radius.
Radius luar: R(x) = x
Radius dalam: r(x) = x²

Langkah 3: Terapkan metode cincin.
V = π ∫(0..1) {[x]² − [x²]²} dx
= π ∫(0..1) {x² − x⁴} dx

Langkah 4: Integralkan.
= π · [x³/3 − x⁵/5] dari 0 sampai 1
= π · (1/3 − 1/5)
= π · (5/15 − 3/15)
= π · (2/15)
= **2π/15 satuan volume ≈ 0,419**

Verifikasi logika: Benda ini memiliki lubang di tengah (karena ada kurva dalam), jadi volume harus lebih kecil dari metode cakram saja. Memang: 2π/15 ≈ 0,419 jauh lebih kecil dari 8π.

---

### Menantang (HOTS): Volume Benda Putar Kompleks, Pilihan Metode, Perubahan Interval

**Soal:** Daerah yang dibatasi y = 2√x, y = x, dan x = 4 diputar mengelilingi sumbu-x. Hitung volumenya.

*Pembahasan:*
Langkah 1: Cari titik potong antara y = 2√x dan y = x.
2√x = x
2√x − x = 0
√x(2 − √x) = 0
√x = 0 atau √x = 2
x = 0 atau x = 4

Kurva berpotongan di x = 0 dan x = 4 (batas sudah diberikan).

Langkah 2: Tentukan kurva mana yang luar pada tiap interval.
Untuk 0 < x < 4: bandingkan 2√x dan x.
Uji x = 1: 2√1 = 2, x = 1 → 2√x > x.
Jadi y = 2√x berada di atas y = x dalam [0, 4].

Langkah 3: Identifikasi daerah yang diputar.
Daerah dibatasi oleh:
- Atas: y = 2√x
- Bawah: y = x
- Kanan: x = 4

Langkah 4: Terapkan metode cincin dengan radius luar R(x) = 2√x dan radius dalam r(x) = x.

V = π ∫(0..4) {[2√x]² − [x]²} dx
= π ∫(0..4) {4x − x²} dx

Langkah 5: Integralkan.
= π · [2x² − x³/3] dari 0 sampai 4
= π · [2(16) − 64/3]
= π · [32 − 64/3]
= π · [96/3 − 64/3]
= π · (32/3)
= **32π/3 satuan volume ≈ 33,51**

Verifikasi order of magnitude: Benda ini cukup besar (jari-jari sampai 4), jadi volume ~33 masuk akal.

## Miskonsepsi Umum

❌ **"Saat menghitung volume benda putar dengan metode cakram, saya langsung pakai rumus V = π ∫ [f(x)]² dx tanpa memastikan f(x) ≥ 0 pada interval."**
✅ **Benar:** f(x) harus positif (atau setidaknya tidak-negatif) dalam selang integrasi. Kalau f(x) bisa negatif, hasil [f(x)]² tetap positif, tapi interpretasi geometrisnya melenceng. Selalu pastikan kurva di atas atau pada sumbu-x.

---

❌ **"Volume metode cincin adalah V = π ∫ [R(x) − r(x)]² dx."**
✅ **Benar:** Itu rumus luas cincin di 2D, bukan volume di 3D. Rumus volume adalah V = π ∫ {[R(x)]² − [r(x)]²} dx — kuadratkan radius, baru kurangi. Jangan kuadratkan selisih radius.

---

❌ **"Ketika kurva berpotongan berkali-kali, saya gunakan satu integral dengan interval dari titik awal ke titik akhir."**
✅ **Benar:** Kalau kurva berpotongan berkali-kali dalam selang, peran "luar" dan "dalam" bisa berganti. Harus pisahkan interval di tiap titik potong, tentukan radius luar/dalam di tiap sub-interval, dan integral terpisah. Baru jumlahkan.

---

❌ **"Metode cakram dan metode cincin adalah hal yang sama."**
✅ **Benar:** Metode cakram adalah kasus khusus metode cincin — ketika radius dalam r(x) = 0 (tidak ada lubang). Metode cincin lebih umum.

## Koneksi & Aplikasi

**Ke aplikasi dunia nyata:** Volume benda putar digunakan untuk merancang wadah (botol, tangki, corong), poros mesin, dan elemen struktur yang perlu perhitungan presisi.

**Ke dunia nyata:**
- **Teknik Sipil:** Desain tiang, kolom, dan struktur silindris. Volume beton atau material dapat dihitung dengan integral jika bentuk penampangnya bervariasi dengan ketinggian.
- **Manufaktur:** Desain poros, as putar mesin, dan komponen yang terbentuk dari putaran — volume material digunakan untuk menghitung berat dan kekuatan.
- **Geologi/Hidrologi:** Volume akuifer atau reservoir air berbentuk tidak beraturan dapat dihitung dengan integral jika profil kedalaman diketahui.

Contoh konkret: Sebuah tangki penyimpanan air berbentuk parabola putar (dari kurva y² = x diputar mengelilingi sumbu-y). Integral volume memastikan tangki dapat menampung kapasitas yang direncanakan.

## Latihan Mandiri

1. Tentukan volume benda putar jika daerah di bawah y = x² dari x = 0 sampai x = 2 diputar mengelilingi sumbu-x.

2. Hitung volume benda putar dari daerah di bawah y = 3 (garis datar) dari x = 1 sampai x = 4, diputar mengelilingi sumbu-x.

3. Cari volume benda putar dari daerah antara y = √x dan y = x dari x = 0 sampai x = 1, diputar mengelilingi sumbu-x. (Hint: tentukan mana yang luar.)

4. Tentukan volume jika daerah di bawah y = sin x dari x = 0 sampai x = π diputar mengelilingi sumbu-x.

5. Daerah antara y = 2 − x dan y = 0 (sumbu-x) dari x = 0 sampai x = 2 diputar mengelilingi sumbu-x. Hitung volumenya. (Ini adalah kerucut!)

## Kunci Jawaban

1. V = π ∫(0..2) (x²)² dx = π ∫(0..2) x⁴ dx = π · [x⁵/5] dari 0 sampai 2 = π · (32/5) = **32π/5 satuan volume ≈ 20,11**.

2. V = π ∫(1..4) (3)² dx = π ∫(1..4) 9 dx = 9π · [x] dari 1 sampai 4 = 9π · (4 − 1) = **27π satuan volume ≈ 84,82**.
   (Ini adalah tabung dengan jari-jari 3 dan tinggi 3.)

3. Untuk 0 ≤ x ≤ 1: √x > x (uji x = 0,5: √0,5 ≈ 0,707 > 0,5).
   V = π ∫(0..1) {(√x)² − (x)²} dx = π ∫(0..1) {x − x⁴} dx = π · [x²/2 − x⁵/5] dari 0 sampai 1
   = π · (1/2 − 1/5) = π · (5/10 − 2/10) = **3π/10 satuan volume ≈ 0,942**.

4. V = π ∫(0..π) (sin x)² dx = π ∫(0..π) sin² x dx.
   Gunakan identitas sin² x = (1 − cos 2x) / 2:
   V = π ∫(0..π) (1 − cos 2x) / 2 dx = (π/2) · [x − sin 2x / 2] dari 0 sampai π
   = (π/2) · [π − sin 2π / 2 − (0 − sin 0 / 2)] = (π/2) · π = **π²/2 satuan volume ≈ 4,93**.

5. Garis y = 2 − x memotong sumbu-x saat 2 − x = 0 → x = 2 (sesuai batas).
   V = π ∫(0..2) (2 − x)² dx = π ∫(0..2) (4 − 4x + x²) dx = π · [4x − 2x² + x³/3] dari 0 sampai 2
   = π · [8 − 8 + 8/3] = π · (8/3) = **8π/3 satuan volume ≈ 8,38**.
   (Verifikasi kerucut: V = (1/3)πr²h = (1/3)π(2)²(2) = 8π/3 ✓)

## Rangkuman

- **Metode Cakram:** V = π ∫(a..b) [f(x)]² dx — untuk benda putar dengan satu kurva (padat di tengah).
- **Metode Cincin:** V = π ∫(a..b) {[R(x)]² − [r(x)]²} dx — untuk benda putar dengan lubang di tengah (dua kurva).
- **Radius penting:** R(x) adalah jari-jari dari kurva yang lebih jauh dari sumbu putar; r(x) adalah jari-jari dari kurva yang lebih dekat.
- **Interval potong:** Jika kurva berpotongan berkali-kali, pisahkan interval di setiap titik potong dan tentukan R/r untuk tiap sub-interval.
- **Sumbu putar:** Pembahasan di sini untuk sumbu-x. Untuk sumbu-y, rumus serupa tapi variabel x diubah menjadi y.
- **Verifikasi:** Bandingkan hasil integral dengan formula geometris dasar (kerucut, silinder) jika memungkinkan, untuk cek order of magnitude.
