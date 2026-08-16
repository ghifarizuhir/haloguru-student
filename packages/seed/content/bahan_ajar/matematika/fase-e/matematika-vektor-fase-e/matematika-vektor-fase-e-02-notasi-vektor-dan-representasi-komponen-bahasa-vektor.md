---
source_slug: matematika-vektor-fase-e
part: 2
part_title: Notasi Vektor dan Representasi Komponen — Bahasa Vektor
label: "Matematika - Vektor (Fase E) — Bahan Ajar · Bag. 2: Notasi Vektor dan Representasi Komponen — Bahasa Vektor"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Notasi Vektor dan Representasi Komponen — Bahasa Vektor

## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan bisa:
- Membaca dan menulis vektor dalam **berbagai notasi** — tidak bingung lagi dengan panah, huruf tebal, atau simbol apa pun.
- Memahami **mengapa kita pakai komponen** dan bagaimana komponen mewakili vektor sepenuhnya.
- Menentukan vektor antara dua titik dengan cepat dan akurat, tanpa lagi salah urutan pengurangan.
- Menyadari bahwa **vektor adalah "lokasi-independen"** — dua vektor sama meski pangkalnya di tempat berbeda, selama arah dan panjangnya sama.

## Konsep Mendalam

### Notasi Vektor: Berbagai Bahasa, Satu Makna

Vektor bisa ditulis dalam berbagai cara. Walaupun simbol beda, semua mewakili hal yang sama: besaran dengan besar dan arah.

**Notasi 1: Huruf kecil cetak tebal**
- **a**, **b**, **v**, **F**
- Paling sering dipakai di buku teks dan papan tulis.
- Contoh: **a** = vektor bernama a.

**Notasi 2: Huruf dengan panah di atas (atau tanda garis)**
- a⃗, b⃗, v⃗ atau ā
- Sering dipakai saat menulis tangan (di buku catatan).
- Panah atau garis itu "mengingatkan" bahwa ada arah.

**Notasi 3: Vektor sebagai perpindahan antara dua titik**
- AB⃗
- Maksudnya: vektor dari titik A (pangkal) ke titik B (ujung).
- Contoh: jika A = (1, 2) dan B = (5, 7), maka AB⃗ adalah vektor "dari A ke B".

**Notasi 4: Komponen (bentuk paling praktis)**
- **a** = (a₁, a₂)
- Dua angka yang mewakili pergeseran horizontal dan vertikal.
- Contoh: **v** = (3, −2) berarti pergeser 3 satuan ke kanan, 2 satuan ke bawah.

Semua notasi di atas mewakili **hal yang sama**. Hanya bahasa yang berbeda — pilih mana yang paling nyaman untuk situasimu, tapi **pahami semuanya** agar tidak bingung saat membaca buku atau soal dari sumber berbeda.

### Komponen: Memecah Vektor Jadi Dua "Langkah"

Bayangkan kamu di sudut ruangan (pusat O). Untuk sampai ke sudut ruangan lain (titik P), kamu bisa berjalan langsung secara diagonal. Tapi cara yang lebih mudah? Langsung ke kanan/kiri sampai selaras horizontalnya, lalu langsung ke atas/bawah sampai selaras vertikalnya.

**Itulah idenya komponen vektor.**

Vektor **v** = (v₁, v₂) artinya:
- v₁ = komponen horizontal (sumbu-x)
  - Positif = ke kanan
  - Negatif = ke kiri
- v₂ = komponen vertikal (sumbu-y)
  - Positif = ke atas
  - Negatif = ke bawah

Vektor asli **v** adalah diagonal — hasil "menyatukan" kedua langkah itu. Ini mirip dengan Teorema Pythagoras, yang akan kita gunakan nanti untuk menghitung panjang vektor.

### Keistimewaan Komponen

Mengapa kita pakai komponen? Beberapa alasan:

**Pertama, mudah dioperas.** Penjumlahan vektor jadi sederhana: cukup jumlahkan komponen-komponen yang bersesuaian. Tidak perlu gambar-gambar rumit.

**Kedua, lokal ke komputer.** Komputer tidak "mengerti" panah. Tapi komputer mudah menyimpan dua angka (v₁, v₂) dan melakukan perhitungan.

**Ketiga, unik dan tunggal.** Setiap vektor punya satu pasangan komponen tertentu (untuk titik pangkal yang sama). Tidak ada ambiguitas.

**Keempat, mudah digambar di koordinat Kartesius.** Tinggal plot titik B = (v₁, v₂) dan tarik panah dari pusat O(0, 0) ke B.

### Vektor Posisi vs Vektor Perpindahan

Dua konsep yang penting dibedakan:

**Vektor Posisi:** Vektor dari pusat koordinat O(0, 0) ke titik P(x, y).
- Notasi: OP⃗ atau hanya **p** (jika konteks jelas)
- Komponen: OP⃗ = (x, y)
- Arti: seberapa jauh titik P dari pusat, dan ke arah mana.

Contoh: Jika P = (3, 5), maka vektor posisi P adalah (3, 5) — artinya titik P terletak 3 satuan ke kanan dan 5 satuan ke atas dari pusat.

**Vektor Perpindahan (Vektor Umum):** Vektor dari satu titik sembarang A ke titik sembarang B.
- Notasi: AB⃗
- Komponen: AB⃗ = B − A = (x_B − x_A, y_B − y_A)
- Arti: berapa pergeseran dari A ke B.

Perbedaan: vektor posisi **selalu** berpangkal di O, sedangkan vektor perpindahan bisa berpangkal di mana saja.

**Poin kritis:** Dua vektor perpindahan AB⃗ dan CD⃗ bisa "sama" (panjang dan arah sama) meski A ≠ C dan B ≠ D. Mengapa? Karena vektor itu "lokasi-independen" — posisi pangkal tidak penting, yang penting cuma besar dan arah.

### Cara Menentukan Vektor Antara Dua Titik

Ini adalah trik paling sering dipakai. Jika diketahui titik A(x₁, y₁) dan B(x₂, y₂), maka vektor dari A ke B adalah:

AB⃗ = (x₂ − x₁, y₂ − y₁)

**Ingat:** komponen = koordinat ujung − koordinat pangkal.

Jangan terbalik! Ini kesalahan paling umum. AB⃗ ≠ BA⃗ (keduanya arah berlawanan).

**Contoh visual:**
- A = (1, 1), B = (4, 5)
- AB⃗ = (4−1, 5−1) = (3, 4) — berjalan 3 ke kanan, 4 ke atas.
- BA⃗ = (1−4, 1−5) = (−3, −4) — berjalan 3 ke kiri, 4 ke bawah (kebalikan!).

Kedua vektor punya **panjang sama** (√(3² + 4²) = 5), tapi arah berlawanan. Hubungannya: BA⃗ = −AB⃗.

## Contoh Bertingkat

### Contoh 1 (Mudah): Menulis Vektor dari Gambar

**Soal:** Di koordinat Kartesius, titik-titik berikut ditandai: O(0,0), P(2, 3), Q(−1, 2), R(3, −2). Tulislah vektor:
a) OP⃗
b) OQ⃗
c) OR⃗

*Pembahasan:*

Vektor posisi dari O ke setiap titik adalah koordinat titik tersebut (karena pangkalnya O).

a) OP⃗ = (2, 3) — P terletak 2 ke kanan, 3 ke atas dari O.

b) OQ⃗ = (−1, 2) — Q terletak 1 ke kiri, 2 ke atas dari O.

c) OR⃗ = (3, −2) — R terletak 3 ke kanan, 2 ke bawah dari O.

---

### Contoh 2 (Menengah): Menentukan Vektor Antara Dua Titik Sembarang

**Soal:** Titik A(1, 2), B(5, 6), dan C(2, −1). Tentukan:
a) AB⃗
b) BA⃗
c) AC⃗
d) BC⃗

*Pembahasan:*

Gunakan rumus: vektor = koordinat ujung − koordinat pangkal.

a) AB⃗ = (5−1, 6−2) = **(4, 4)** — dari A, jalan 4 ke kanan dan 4 ke atas untuk sampai B.

b) BA⃗ = (1−5, 2−6) = **(−4, −4)** — kebalikan dari AB⃗. Memang BA⃗ = −AB⃗.

c) AC⃗ = (2−1, −1−2) = **(1, −3)** — dari A, jalan 1 ke kanan dan 3 ke bawah untuk sampai C.

d) BC⃗ = (2−5, −1−6) = **(−3, −7)** — dari B, jalan 3 ke kiri dan 7 ke bawah untuk sampai C.

**Cek:** AC⃗ harus sama dengan AB⃗ + BC⃗ (jika A→B→C, total pergeseran = AC⃗).
AB⃗ + BC⃗ = (4, 4) + (−3, −7) = (1, −3) = AC⃗ ✓

---

### Contoh 3 (Menantang / HOTS): Vektor yang Sama, Lokasi Berbeda

**Soal:** Diberikan vektor **u** = (5, 2). Titik A = (1, 1), B = (6, 3), C = (−2, −1). Periksa:
a) Apakah AB⃗ = **u**?
b) Apakah AC⃗ = **u**?
c) Jika **u** berpangkal di titik D(10, 8), ke titik mana ujungnya?

*Pembahasan:*

a) AB⃗ = (6−1, 3−1) = (5, 2) = **u**. ✓ **Ya, AB⃗ sama dengan u.**
   Ini berarti perpindahan dari A ke B sama dengan vektor u — kedua punya besar dan arah identik.

b) AC⃗ = (−2−1, −1−1) = (−3, −2) ≠ **u**. ✗ **Tidak, AC⃗ berbeda.**
   Komponen-kompoenen berbeda, jadi arah/besar beda.

c) Jika **u** = (5, 2) berpangkal di D(10, 8), dan bergeser (5, 2), maka ujungnya:
   E = D + **u** = (10, 8) + (5, 2) = (10+5, 8+2) = **(15, 10)**.
   
   Jadi DE⃗ = (15−10, 10−8) = (5, 2) = **u** ✓

**Poin penting:** Vektor **u** sama di mana pun pangkalnya — A ke B, D ke E, atau di titik lain — asalkan komponen-komponennya sama.

## Miskonsepsi Umum

❌ **"Vektor harus dimulai dari pusat koordinat O(0, 0)."**
✅ **Tidak. Vektor bisa berpangkal di mana saja.** Vektor posisi memang berpangkal di O, tapi vektor umum (perpindahan) bisa berpangkal di titik apa pun. Dua vektor sama asalkan komponen-komponennya sama, terlepas dari di mana pangkalnya.

---

❌ **"AB⃗ dan BA⃗ itu sama, cuma urutan beda."**
✅ **Salah — urutan sangat penting!** AB⃗ ≠ BA⃗. Keduanya punya panjang sama tapi arah berlawanan: BA⃗ = −AB⃗. Urutan huruf menunjukkan "dari mana ke mana", dan itu menentukan arah.

---

❌ **"Komponen vektor itu jarak dan arah."**
✅ **Tidak tepat.** Komponen adalah dua angka yang mewakili pergeseran horizontal dan vertikal. Bukan "jarak" (jarak adalah panjang total), dan bukan "arah" (arah diwakili oleh tanda ± dan kombinasi kedua komponen). Komponen lebih praktis: dua angka sudah cukup untuk mewakili vektor di bidang.

---

❌ **"Vektor (3, 4) berarti panjangnya 3 + 4 = 7."**
✅ **Salah.** Panjang vektor (3, 4) adalah √(3² + 4²) = √25 = 5, bukan 7. Komponen bukan "panjang", melainkan proyeksi ke sumbu-x dan sumbu-y. Panjang dihitung dengan Pythagoras.

## Koneksi & Aplikasi

**Nyambung ke bagian lain:**
- **Operasi vektor** (penjumlahan, pengurangan) jadi sederhana dengan notasi komponen — cukup operasikan komponen-komponen.
- **Panjang vektor** dihitung dari komponen menggunakan Pythagoras.
- **Perkalian skalar (dot product)** juga dikomputasi langsung dari komponen.

**Dunia nyata:**

1. **Grafika komputer / Game:** Setiap karakter atau objek punya posisi (vektor posisi) dan kecepatan (vektor perpindahan). Komputer menyimpan keduanya sebagai pasangan angka (x, y) dan melakukan operasi dengan cepat.

2. **Navigasi drone:** Drone terbang dengan kecepatan vektor (v_x, v_y). Jika ada angin (w_x, w_y), kecepatan sebenarnya = (v_x + w_x, v_y + w_y). Hanya dengan komponen, pilot bisa menghitung efek angin dengan cepat.

3. **Fisika gerak:** Posisi benda (x, y) dan kecepatannya (v_x, v_y) dinyatakan sebagai komponen. Persamaan gerak lalu hanya mengoperasikan angka-angka ini.

## Latihan Mandiri

1. **Soal Mudah:** Titik P(3, 5) dan Q(7, 2). Tentukan:
   - Vektor posisi P dari O
   - Vektor posisi Q dari O
   - Vektor PQ⃗

2. **Soal Menengah:** Diketahui A(−1, 4), B(2, 0), C(5, 3). Tentukan:
   - AB⃗ + BC⃗ (jumlah dua vektor)
   - Apakah AB⃗ + BC⃗ = AC⃗? (verifikasi)
   - Panjang vektor AB⃗

3. **Soal HOTS:** Sebuah robot dimulai dari pusat O(0, 0). Robot melakukan gerakan:
   - Gerakan pertama: ke titik P(4, 3)
   - Gerakan kedua: bergeser vektor (−2, 5) dari P
   
   Tentukan:
   - Posisi akhir robot
   - Vektor perpindahan total dari O ke posisi akhir
   - Apakah vektor OP⃗ + perpindahan = vektor posisi akhir?

4. **Soal Aplikasi:** Di peta, kota A terletak di (100, 200) km dan kota B di (400, 500) km (dari pusat peta). Tentukan:
   - Vektor perpindahan dari A ke B
   - Jarak lurus antara A dan B

## Kunci Jawaban

1. OP⃗ = (3, 5), OQ⃗ = (7, 2), PQ⃗ = (7−3, 2−5) = **(4, −3)**.

2. AB⃗ = (2−(−1), 0−4) = (3, −4). BC⃗ = (5−2, 3−0) = (3, 3).
   - AB⃗ + BC⃗ = (3, −4) + (3, 3) = **(6, −1)**
   - AC⃗ = (5−(−1), 3−4) = (6, −1) = AB⃗ + BC⃗ ✓
   - |AB⃗| = √(3² + (−4)²) = √(9 + 16) = √25 = **5**

3. Posisi akhir = P + (−2, 5) = (4, 3) + (−2, 5) = **(2, 8)**.
   - Vektor perpindahan total O ke posisi akhir = (2, 8) − (0, 0) = **(2, 8)** atau O → (2, 8)
   - OP⃗ + (−2, 5) = (4, 3) + (−2, 5) = (2, 8) ✓ Ya, sama dengan vektor posisi akhir.

4. AB⃗ = (400−100, 500−200) = **(300, 300)** km.
   - Jarak = |AB⃗| = √(300² + 300²) = √(90000 + 90000) = √180000 = 300√2 ≈ **424,3 km**.

## Rangkuman

- **Vektor bisa ditulis dalam berbagai notasi:** huruf tebal (**a**), panah di atas (a⃗), notasi titik (AB⃗), atau komponen (a₁, a₂). Semua mewakili hal yang sama.
- **Komponen vektor** (a₁, a₂) = pergeseran horizontal dan vertikal. Ini cara paling praktis untuk bekerja dengan vektor.
- **Vektor posisi** berpangkal di O(0, 0) dan ujungnya di titik P → OP⃗ = (x, y).
- **Vektor perpindahan** antara A dan B: AB⃗ = (x_B − x_A, y_B − y_A). Jangan terbalik urutan!
- **Vektor adalah lokasi-independen:** dua vektor sama asalkan komponen-komponennya sama, terlepas dari di mana pangkalnya.
- Dengan komponen, operasi vektor jadi sederhana — cukup operasikan angka-angka, dan komputer pun bisa mengerjakannya dengan cepat.
