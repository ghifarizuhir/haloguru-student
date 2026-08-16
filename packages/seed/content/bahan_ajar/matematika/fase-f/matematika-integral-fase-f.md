---
source_slug: matematika-integral-fase-f
label: "Matematika - Integral (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Integral

Halo! Pernahkah kamu bertanya-tanya: kalau kita tahu kecepatan mobil setiap detiknya, bagaimana cara menghitung total jarak yang sudah ditempuhnya? Atau kalau punya gambar tepi danau yang berkelok-kelok, bagaimana cara menghitung luasnya dengan tepat? Jawaban dari pertanyaan-pertanyaan itu ada di bab ini: **Integral**.

Integral adalah pasangan tak terpisahkan dari turunan yang sudah kamu pelajari. Kalau turunan memecah sesuatu menjadi laju perubahan sesaat, integral justru **mengumpulkan** kembali potongan-potongan kecil itu menjadi akumulasi total. Bersama turunan, keduanya membentuk kalkulus — alat paling powerful yang dipakai fisikawan, insinyur, ekonom, dan ilmuwan komputer setiap hari.

Bab ini memang termasuk menantang, tapi kita akan membedahnya satu per satu, lengkap dengan analogi dan contoh nyata. Siapkan pensil dan semangatmu!

## Apa yang Akan Kamu Pelajari

- Apa itu integral tak tentu dan kenapa selalu ada "+C" di ujungnya
- Cara menggunakan aturan integral pangkat untuk menyelesaikan berbagai bentuk fungsi
- Cara mengintegralkan fungsi aljabar dan trigonometri
- Makna integral tentu sebagai luas daerah dan akumulasi
- Teknik substitusi untuk menyelesaikan integral yang lebih rumit
- Cara menghitung luas daerah di bawah kurva dan di antara dua kurva
- Cara menghitung volume benda yang terbentuk dari putaran kurva
- Aplikasi integral untuk menghitung jarak dari data kecepatan

---

## 1. Integral Tak Tentu: Kebalikan dari Turunan

Bayangkan kamu sedang bermain puzzle terbalik. Dalam turunan, kamu diberikan sebuah fungsi dan diminta mencari "laju perubahannya". Dalam **integral tak tentu**, kamu diberikan "laju perubahannya" dan diminta mencari kembali fungsi asalnya. Itulah kenapa integral sering disebut **antiturunan** — anti berarti kebalikan.

Secara formal: jika F′(x) = f(x), maka **antiturunan** dari f(x) adalah F(x). Kita tulis:

∫ f(x) dx = F(x) + C

Simbol ∫ adalah tanda integral (mirip huruf "S" memanjang, singkatan dari *summa* — penjumlahan). Fungsi f(x) disebut **integran**, dx menunjukkan variabel integrasi, dan **C** adalah **konstanta integrasi**.

Lalu, kenapa harus selalu ada **+C**? Ini pertanyaan yang bagus. Coba pikirkan: turunan dari x², x² + 5, dan x² − 100 semuanya adalah 2x. Jadi kalau kamu diberikan 2x dan diminta mencari antiturunannya, ada tak terhingga kemungkinan fungsi yang jawabannya benar! Semua fungsi x² + C (dengan C sembarang bilangan real) sama-sama punya turunan 2x. Karena itu, kita harus selalu menuliskan +C untuk "mewakili" semua kemungkinan itu.

> **Tahukah kamu?** Lupa menulis +C adalah kesalahan paling umum dalam soal integral tak tentu. Selalu periksa: apakah jawabanmu sudah dilengkapi dengan +C?

**Cara memverifikasi jawaban:** mau tahu apakah antiturunanmu benar? Cukup turunkan hasilnya. Kalau turunannya sama dengan integran semula, berarti jawabanmu sudah benar!

---

## 2. Aturan Integral Pangkat

Masih ingat aturan turunan pangkat? Untuk f(x) = xⁿ, turunannya f′(x) = n·xⁿ⁻¹ — pangkat dikalikan ke depan lalu dikurangi satu. Aturan integral pangkat adalah kebalikannya: **pangkat ditambah satu, lalu dibagi dengan pangkat baru**.

∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C   (dengan n ≠ −1)

Syarat n ≠ −1 penting karena kalau n = −1, penyebut (n + 1) menjadi nol — dan pembagian dengan nol tidak terdefinisi.

Beberapa sifat yang memudahkan perhitungan:

- **Kelipatan konstanta:** ∫ a·f(x) dx = a · ∫ f(x) dx (konstanta bisa "dikeluarkan")
- **Penjumlahan/pengurangan:** ∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx
- **Integral konstanta:** ∫ k dx = k·x + C

Contoh cepat: ∫ x³ dx = x⁴/4 + C, dan ∫ 7 dx = 7x + C.

### Contoh Soal 1

Tentukan ∫ (3x² + 4x − 6) dx.

**Penyelesaian:**
Integralkan tiap suku satu per satu menggunakan aturan pangkat:

- ∫ 3x² dx = 3 · x³/3 = x³
- ∫ 4x dx = 4 · x²/2 = 2x²
- ∫ −6 dx = −6x

Jadi: ∫ (3x² + 4x − 6) dx = **x³ + 2x² − 6x + C**

Verifikasi: turunkan x³ + 2x² − 6x + C → 3x² + 4x − 6. Cocok!

---

## 3. Integral Fungsi Aljabar dan Trigonometri

Aturan pangkat berlaku juga untuk pangkat pecahan dan negatif, selama n ≠ −1. Kuncinya adalah mengubah bentuk akar menjadi pangkat pecahan terlebih dahulu sebelum mengintegralkan.

Contoh: √x = x^(1/2) dan 1/x² = x⁻².

Untuk **fungsi trigonometri**, antiturunan diperoleh dengan "membalik" rumus turunan yang sudah kamu hafal:

| Integral | Hasil |
| --- | --- |
| ∫ cos x dx | sin x + C |
| ∫ sin x dx | −cos x + C |
| ∫ sec² x dx | tan x + C |

> **Penting!** Perhatikan tanda minus pada ∫ sin x dx = −cos x + C. Ini wajar karena turunan dari −cos x adalah sin x (tanda minus membatalkan tanda minus). Jangan terbalik!

### Contoh Soal 2

Tentukan ∫ (√x + 2 sin x) dx.

**Penyelesaian:**
Langkah pertama: ubah √x menjadi bentuk pangkat.

√x = x^(1/2)

Sekarang integralkan tiap suku:

- ∫ x^(1/2) dx = x^(3/2) / (3/2) = (2/3) x^(3/2)
- ∫ 2 sin x dx = 2 · (−cos x) = −2 cos x

Jadi: ∫ (√x + 2 sin x) dx = **(2/3)·x^(3/2) − 2 cos x + C**

---

## 4. Integral Tentu: Dari Fungsi Menjadi Angka

Berbeda dengan integral tak tentu yang hasilnya sebuah fungsi, **integral tentu** menghasilkan sebuah **bilangan**. Integral tentu memiliki batas bawah a dan batas atas b:

∫(a..b) f(x) dx

Secara geometris, integral tentu mewakili **luas daerah** di antara kurva f(x) dan sumbu-x pada selang [a, b] (untuk f(x) ≥ 0). Bayangkan kamu mengiris daerah itu menjadi irisan-irisan tipis yang sangat banyak, lalu menjumlahkan seluruh luasnya — itulah ide dasar integral tentu.

Secara praktis, **Teorema Dasar Kalkulus** memberi cara mudah menghitungnya:

∫(a..b) f(x) dx = F(b) − F(a)

di mana F adalah antiturunan dari f. Langkahnya: cari antiturunan F(x), substitusikan batas atas b dan batas bawah a, lalu kurangkan. Konstanta C tidak perlu ditulis karena akan saling menghilangkan.

Beberapa sifat integral tentu yang berguna:

- ∫(a..a) f(x) dx = 0 (batas sama, luas nol)
- ∫(a..b) f(x) dx = − ∫(b..a) f(x) dx (batas dibalik, nilai bertanda balik)
- ∫(a..b) f(x) dx = ∫(a..c) f(x) dx + ∫(c..b) f(x) dx (interval bisa dipecah)

> **Analogi:** Integral tentu seperti menghitung total jalan kaki dari pos A ke pos B. Kamu tahu laju berjalanmu setiap menit — integral menjumlahkan semua langkah kecil itu menjadi total jarak. Teorema Dasar Kalkulus adalah "jalan pintas" yang menghemat perhitungan jutaan langkah kecil itu menjadi satu operasi sederhana.

### Contoh Soal 3

Hitung integral tentu ∫(1..3) (2x + 1) dx.

**Penyelesaian:**
Cari antiturunan: F(x) = x² + x.

Terapkan Teorema Dasar Kalkulus:

F(3) − F(1) = (3² + 3) − (1² + 1) = (9 + 3) − (1 + 1) = 12 − 2 = **10**

Jadi luas daerah di bawah kurva y = 2x + 1 dari x = 1 sampai x = 3 adalah 10 satuan luas.

---

## 5. Teknik Substitusi

Tidak semua integral bisa langsung diselesaikan dengan aturan pangkat biasa. Perhatikan ekspresi seperti ∫ (x² + 1)⁵ · 2x dx — pangkat limanya sangat besar untuk diperluas satu per satu. Di sinilah **teknik substitusi** datang sebagai penyelamat.

Ide dasarnya: kita "menyamarkan" bagian yang rumit dengan variabel baru u, sehingga integral berubah menjadi bentuk yang lebih sederhana.

Langkah teknik substitusi:

1. Identifikasi "bagian dalam" yang rumit, misalkan sebagai **u**
2. Hitung **du/dx**, lalu nyatakan **du = u′ · dx**
3. Ganti seluruh ekspresi integral ke dalam variabel u
4. Integralkan terhadap u (biasanya lebih mudah)
5. Kembalikan hasilnya ke variabel x semula

Bentuk umum: ∫ f(g(x)) · g′(x) dx = ∫ f(u) du, dengan u = g(x).

> **Kunci sukses substitusi:** pastikan setelah substitusi, seluruh bagian integral (termasuk dx) sudah berhasil diganti ke variabel u — tidak boleh ada sisa variabel x yang tertinggal.

### Contoh Soal 4

Tentukan ∫ 2x·(x² + 1)⁴ dx menggunakan teknik substitusi.

**Penyelesaian:**
Bagian dalam yang rumit adalah (x² + 1). Misalkan:

**u = x² + 1** → du = 2x dx

Perhatikan: faktor 2x dx di integran tepat sama dengan du, sehingga substitusi sempurna:

∫ 2x·(x² + 1)⁴ dx = ∫ u⁴ du = u⁵/5 + C

Kembalikan ke variabel x:

= **(x² + 1)⁵ / 5 + C**

Cek dengan turunan: d/dx [(x² + 1)⁵ / 5] = (5/5)·(x² + 1)⁴·2x = 2x·(x² + 1)⁴. Benar!

---

## 6. Luas Daerah di Bawah Kurva dan Antara Dua Kurva

Sekarang kita masuk ke salah satu aplikasi paling visual dari integral tentu: menghitung **luas daerah**.

**Luas di bawah satu kurva:** jika f(x) ≥ 0 pada selang [a, b], luas daerah yang dibatasi kurva y = f(x) dan sumbu-x adalah:

L = ∫(a..b) f(x) dx

**Luas antara dua kurva:** jika f(x) ≥ g(x) untuk seluruh x pada [a, b] (artinya f(x) selalu berada di atas g(x)), luas daerah di antara kedua kurva adalah:

L = ∫(a..b) [f(x) − g(x)] dx

Langkah penting sebelum menghitung:
1. Sketsa kedua kurva (tidak harus sempurna, asal gambar kasar sudah cukup)
2. Tentukan titik potong dengan menyelesaikan f(x) = g(x) — titik potong ini menjadi batas integral
3. Pastikan kamu tahu kurva mana yang "atas" dan mana yang "bawah"

> **Tahukah kamu?** Teknik integral untuk menghitung luas daerah digunakan para insinyur untuk menghitung luas penampang jembatan atau sayap pesawat yang bentuknya tidak beraturan — tidak mungkin pakai rumus luas persegi panjang atau segitiga biasa!

### Contoh Soal 5

Tentukan luas daerah yang dibatasi kurva y = x², sumbu-x, dari x = 0 sampai x = 3.

**Penyelesaian:**
Karena y = x² ≥ 0 pada selang [0, 3], langsung gunakan integral tentu:

L = ∫(0..3) x² dx = [x³/3] dari 0 sampai 3

L = (3³/3) − (0³/3) = 27/3 − 0 = **9 satuan luas**

---

## 7. Volume Benda Putar

Bayangkan kamu mengambil daerah di bawah kurva y = f(x) dari x = a sampai x = b, lalu memutar daerah itu mengelilingi sumbu-x seperti memutar adonan. Hasilnya adalah sebuah **benda putar** — seperti mangkuk, guci, atau kerucut yang permukaannya dibentuk oleh kurva itu.

Cara menghitung volumenya: bayangkan benda itu diiris-iris menjadi keping tipis sejajar (seperti mengiris mentimun). Setiap keping berbentuk cakram (lingkaran penuh) dengan jari-jari f(x) dan ketebalan tipis dx. Volume satu keping ≈ π·[f(x)]²·dx. Integral menjumlahkan semua keping itu:

**Metode Cakram** — daerah di bawah y = f(x) diputar mengelilingi sumbu-x:

V = π ∫(a..b) [f(x)]² dx

**Metode Cincin (Washer)** — ketika ada dua kurva, daerah antara y = f(x) (luar) dan y = g(x) (dalam) diputar mengelilingi sumbu-x:

V = π ∫(a..b) ([f(x)]² − [g(x)]²) dx

> **Analogi:** Metode cakram seperti menghitung volume tabung dari tumpukan koin. Setiap koin adalah cakram tipis — kamu jumlahkan volume semua koin untuk mendapat total volume.

### Contoh Soal 6

Tentukan volume benda putar jika daerah di bawah kurva y = x untuk 0 ≤ x ≤ 2 diputar mengelilingi sumbu-x.

**Penyelesaian:**
Gunakan metode cakram dengan f(x) = x:

V = π ∫(0..2) (x)² dx = π ∫(0..2) x² dx = π · [x³/3] dari 0 sampai 2

V = π · (2³/3 − 0) = π · (8/3) = **(8π/3) satuan volume**

Kalau dibulatkan: V ≈ 8,38 satuan volume.

---

## 8. Aplikasi Nyata: Jarak dari Kecepatan dan Akumulasi

Ini adalah bagian yang menunjukkan kenapa integral begitu berharga di dunia nyata.

Kamu tahu bahwa kecepatan v(t) adalah **turunan** dari posisi s(t). Artinya, kalau kita punya data kecepatan dan ingin tahu posisi (atau jarak tempuh), kita tinggal **membalik prosesnya** — yaitu mengintegralkan kecepatan!

Jarak yang ditempuh dari waktu t = a sampai t = b:

s = ∫(a..b) v(t) dt

Prinsip yang sama berlaku luas untuk berbagai bentuk **akumulasi**:

- Total biaya produksi = integral dari biaya marginal terhadap jumlah produksi
- Total pertumbuhan populasi = integral dari laju pertumbuhan terhadap waktu
- Total pendapatan = integral dari laju pendapatan terhadap waktu

> **Tahukah kamu?** Speedometer di mobil menunjukkan kecepatan sesaat. GPS yang menghitung total jarak perjalananmu pada dasarnya melakukan "integrasi numerik" ribuan kali per detik — menjumlahkan produk kecepatan dan selang waktu sangat kecil, persis seperti yang baru kamu pelajari!

### Contoh Soal 7

Sebuah benda bergerak dengan kecepatan v(t) = 3t² + 2 meter per detik. Tentukan jarak yang ditempuh dari t = 0 hingga t = 2 detik.

**Penyelesaian:**
Jarak tempuh adalah integral kecepatan terhadap waktu:

s = ∫(0..2) (3t² + 2) dt

Cari antiturunan: F(t) = t³ + 2t.

Terapkan Teorema Dasar Kalkulus:

s = F(2) − F(0) = (2³ + 2·2) − (0 + 0) = (8 + 4) − 0 = **12 meter**

Benda tersebut menempuh jarak 12 meter dalam 2 detik pertama.

---

## Ringkasan Rumus

Simpan tabel ini sebagai catatan belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Integral pangkat | ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ −1 |
| Integral konstanta | ∫ k dx = kx + C |
| Kelipatan konstanta | ∫ a·f(x) dx = a · ∫ f(x) dx |
| Penjumlahan/pengurangan | ∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx |
| Integral cos x | ∫ cos x dx = sin x + C |
| Integral sin x | ∫ sin x dx = −cos x + C |
| Integral sec² x | ∫ sec² x dx = tan x + C |
| Teorema Dasar Kalkulus | ∫(a..b) f(x) dx = F(b) − F(a) |
| Substitusi | ∫ f(g(x))·g′(x) dx = ∫ f(u) du, u = g(x) |
| Luas di bawah kurva | L = ∫(a..b) f(x) dx |
| Luas antara dua kurva | L = ∫(a..b) [f(x) − g(x)] dx |
| Volume cakram | V = π ∫(a..b) [f(x)]² dx |
| Volume cincin | V = π ∫(a..b) ([f(x)]² − [g(x)]²) dx |
| Jarak dari kecepatan | s = ∫(a..b) v(t) dt |

---

## Rangkuman Singkat

- **Integral tak tentu** adalah kebalikan dari turunan — mencari fungsi asal dari turunannya. Hasilnya selalu berupa fungsi ditambah konstanta integrasi C, karena konstanta apapun hilang saat diturunkan.
- **Aturan integral pangkat:** ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C — pangkat naik satu, lalu bagi. Berlaku juga untuk pangkat pecahan dan negatif (selama n ≠ −1).
- **Fungsi trigonometri:** ∫ cos x = sin x + C dan ∫ sin x = −cos x + C. Perhatikan tanda minus!
- **Integral tentu** memiliki batas dan hasilnya berupa bilangan. Dengan Teorema Dasar Kalkulus, ∫(a..b) f(x) dx = F(b) − F(a) — tidak perlu menulis +C.
- **Teknik substitusi** menyederhanakan integral fungsi komposisi: misalkan u = bagian dalam, ubah seluruh integral ke u, integralkan, kembalikan ke x.
- **Luas daerah** = integral tentu dari kurva atas dikurangi kurva bawah pada selang yang ditentukan. Selalu sketsa dahulu untuk menentukan urutan kurva.
- **Volume benda putar** = π × integral kuadrat jari-jari (metode cakram). Bayangkan mengiris benda menjadi keping-keping tipis berbentuk lingkaran.
- **Akumulasi dari laju** — jarak = integral kecepatan, total biaya = integral biaya marginal. Ini adalah jembatan langsung integral ke dunia nyata.

Selamat belajar! Setiap kali kamu melihat grafik kecepatan GPS, mengukur luas lahan, atau melihat rancangan tangki yang bentuknya unik — di balik semuanya ada integral yang sedang bekerja diam-diam.
