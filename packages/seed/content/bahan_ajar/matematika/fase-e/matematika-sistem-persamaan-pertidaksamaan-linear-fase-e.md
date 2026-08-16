---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Sistem Persamaan dan Pertidaksamaan Linear

Bayangkan kamu pergi ke kantin bersama teman. Kamu beli 2 nasi goreng dan 1 es teh, totalnya Rp28.000. Temanmu beli 1 nasi goreng dan 3 es teh, totalnya Rp27.000. Tanpa bertanya langsung ke penjual, bisakah kamu tahu harga masing-masing?

Jawabannya: **bisa!** Itulah kekuatan sistem persamaan linear — kemampuan menemukan nilai yang tidak diketahui dari beberapa informasi yang saling berkaitan.

Lebih dari sekadar harga kantin, matematika ini dipakai oleh manajer pabrik untuk memaksimalkan keuntungan, oleh ahli gizi untuk menyusun menu sehat, dan oleh perencana kota untuk mengalokasikan lahan. Di bab ini, kamu akan menguasai alat berpikir yang sama. Siap?

## Apa yang Akan Kamu Pelajari

- Apa itu sistem persamaan linear dua variabel (SPLDV) dan bagaimana menyusunnya dari masalah nyata
- Tiga metode menyelesaikan SPLDV: substitusi, eliminasi, dan gabungan
- Cara menyelesaikan sistem persamaan linear tiga variabel (SPLTV)
- Apa itu pertidaksamaan linear dan bagaimana menggambar daerah penyelesaiannya
- Cara menentukan daerah feasibel dari sistem pertidaksamaan linear
- Teknik program linear: menemukan nilai optimum dengan uji titik pojok

---

## 1. Mengenal Sistem Persamaan Linear Dua Variabel (SPLDV)

Persamaan linear dua variabel adalah persamaan berbentuk **ax + by = c**, dengan a, b, c adalah bilangan-bilangan tertentu (konstanta), sedangkan x dan y adalah nilai yang belum diketahui (variabel). Jika kamu gambar persamaan ini pada bidang koordinat, ia membentuk **garis lurus** — itulah sebabnya disebut "linear".

**Sistem Persamaan Linear Dua Variabel (SPLDV)** muncul ketika ada dua persamaan seperti itu yang harus dipenuhi sekaligus:

- a₁x + b₁y = c₁
- a₂x + b₂y = c₂

**Penyelesaian** SPLDV adalah pasangan nilai (x, y) yang membuat kedua persamaan bernilai benar secara bersamaan. Secara geometris, ini adalah **titik potong** kedua garis.

Ada tiga kemungkinan yang bisa terjadi:
1. Kedua garis **berpotongan** di satu titik → tepat **satu penyelesaian**
2. Kedua garis **sejajar** (tidak pernah bertemu) → **tidak ada penyelesaian**
3. Kedua garis **berimpit** (sama persis) → **tak hingga penyelesaian**

### Menyusun Model dari Masalah Nyata

Kembali ke contoh kantin tadi. Misalkan harga nasi goreng = x dan harga es teh = y (dalam ribuan rupiah). Dari informasi yang ada:

- Kamu: 2x + y = 28
- Temanmu: x + 3y = 27

Dua persamaan ini membentuk SPLDV. Selanjutnya kita selesaikan dengan tiga metode berbeda.

> **Tahukah kamu?** Matematikawan menggunakan istilah "variabel" karena nilainya bisa "bervariasi" — berbeda tergantung situasinya. Dalam masalah ini, x dan y adalah nilai tetap yang tidak kita ketahui, bukan nilai yang berubah-ubah. Sedikit membingungkan, tapi itulah tradisi penamaan dalam matematika!

---

## 2. Metode Substitusi

Pada **metode substitusi**, strateginya adalah: ubah salah satu persamaan sehingga satu variabel dinyatakan dalam variabel lain, lalu "masukkan" (substitusi) ke persamaan kedua. Hasilnya, persamaan kedua hanya memuat satu variabel — dan itu mudah diselesaikan.

Langkah-langkahnya:
1. Pilih satu persamaan yang paling mudah dimanipulasi.
2. Nyatakan x dalam y (atau y dalam x).
3. Substitusikan ke persamaan yang lain.
4. Selesaikan untuk mendapatkan nilai satu variabel.
5. Substitusikan kembali untuk mendapatkan variabel yang lain.
6. Verifikasi: masukkan jawaban ke kedua persamaan asal.

### Contoh Soal 1

Selesaikan SPLDV: x + y = 7 dan 2x − y = 8.

**Penyelesaian:**

Dari persamaan pertama, nyatakan y:

y = 7 − x

Substitusikan ke persamaan kedua:

2x − (7 − x) = 8
2x − 7 + x = 8
3x = 15
x = 5

Masukkan x = 5 ke y = 7 − x:

y = 7 − 5 = 2

Verifikasi: persamaan pertama → 5 + 2 = 7 ✓ ; persamaan kedua → 2(5) − 2 = 8 ✓

Jadi penyelesaiannya adalah **(x, y) = (5, 2)**.

> **Tips:** Metode substitusi paling efisien jika salah satu persamaan sudah memiliki koefisien 1 di depan salah satu variabelnya (seperti x + y = 7 di atas). Kalau semua koefisiennya besar, pertimbangkan metode eliminasi.

---

## 3. Metode Eliminasi

Pada **metode eliminasi**, tujuannya adalah "menghilangkan" (eliminate) satu variabel dengan cara menjumlahkan atau mengurangkan kedua persamaan. Tapi agar variabel bisa hilang, koefisiennya harus sama dulu — kalau belum sama, kalikan salah satu (atau kedua) persamaan dengan bilangan yang tepat.

Langkah-langkahnya:
1. Samakan koefisien variabel yang ingin dihilangkan (dengan mengalikan persamaan).
2. Jumlahkan atau kurangkan kedua persamaan.
3. Selesaikan persamaan satu variabel yang tersisa.
4. Substitusikan kembali untuk mendapat variabel yang lain.

### Contoh Soal 2

Selesaikan SPLDV: 2x + 3y = 13 dan 4x − 3y = 5.

**Penyelesaian:**

Perhatikan koefisien y: sudah berlawanan tanda (+3 dan −3). Jumlahkan langsung:

(2x + 3y) + (4x − 3y) = 13 + 5
6x = 18
x = 3

Substitusikan x = 3 ke persamaan pertama:

2(3) + 3y = 13
6 + 3y = 13
3y = 7
y = 7/3

Jadi penyelesaiannya adalah **(x, y) = (3, 7/3)**.

> **Penting!** Ketika koefisien belum sama, kamu perlu mengalikan persamaan. Contoh: jika ingin mengeliminasi y dari 2x + 3y = 13 dan x + y = 5, kalikan persamaan kedua dengan 3 agar koefisien y menjadi 3. Kemudian kurangkan. Hasilnya: (2x + 3y) − (3x + 3y) = 13 − 15 → −x = −2 → x = 2.

---

## 4. Metode Gabungan dan Sistem Tiga Variabel (SPLTV)

**Metode gabungan** adalah perpaduan cerdas antara eliminasi dan substitusi. Gunakan eliminasi untuk menemukan nilai satu variabel, lalu substitusi untuk yang lain. Metode ini sering paling efisien, terutama untuk sistem yang lebih kompleks.

### Sistem Persamaan Linear Tiga Variabel (SPLTV)

Kadang permasalahan membutuhkan tiga variabel — misalnya harga tiga barang berbeda dari beberapa nota pembelian. SPLTV memiliki bentuk:

- a₁x + b₁y + c₁z = d₁
- a₂x + b₂y + c₂z = d₂
- a₃x + b₃y + c₃z = d₃

Cara menyelesaikannya: **eliminasi bertahap**. Kurangi jumlah variabel dari tiga menjadi dua (hasilkan SPLDV), lalu selesaikan SPLDV tersebut seperti biasa.

Bayangkan seperti mengupas bawang: lapis pertama — hilangkan satu variabel dari pasangan persamaan, hasilkan dua persamaan baru dengan dua variabel. Lapis kedua — selesaikan SPLDV. Lapis ketiga — substitusi kembali.

### Contoh Soal 3

Selesaikan SPLTV: x + y + z = 6 ; x − y + z = 2 ; x + y − z = 0.

**Penyelesaian:**

**Langkah 1:** Eliminasi z dari persamaan (1) dan (2).
(Persamaan 1) − (Persamaan 2):
(x + y + z) − (x − y + z) = 6 − 2
2y = 4
y = 2

**Langkah 2:** Eliminasi z dari persamaan (1) dan (3).
(Persamaan 1) + (Persamaan 3):
(x + y + z) + (x + y − z) = 6 + 0
2x + 2y = 6

Substitusi y = 2:
2x + 4 = 6
x = 1

**Langkah 3:** Substitusi x = 1, y = 2 ke persamaan (1):
1 + 2 + z = 6
z = 3

Jadi penyelesaiannya adalah **(x, y, z) = (1, 2, 3)**.

> **Tahukah kamu?** SPLTV sering muncul dalam kimia saat menentukan komposisi campuran larutan, atau dalam ekonomi saat menganalisis tiga jenis produk. Konsep yang sama juga menjadi dasar metode penyelesaian sistem persamaan dalam program komputer!

---

## 5. Pertidaksamaan Linear Dua Variabel

Sampai sekarang kita berurusan dengan persamaan (tanda "="). Sekarang kita beralih ke **pertidaksamaan** — yang menggunakan tanda ≤, ≥, <, atau >.

**Pertidaksamaan linear dua variabel** berbentuk ax + by ≤ c (bisa juga dengan tanda <, >, atau ≥). Perbedaan mendasar dari persamaan: penyelesaiannya bukan sebuah titik atau garis, melainkan sebuah **daerah** (area) pada bidang koordinat.

Mengapa berupa daerah? Karena banyak pasangan (x, y) yang bisa memenuhi, misalnya, x + y ≤ 6 — bukan hanya satu nilai!

### Cara Menggambar Daerah Penyelesaian

1. **Gambar garis batas**: ubah tanda pertidaksamaan menjadi "=" dan gambar garisnya.
   - Untuk ≤ atau ≥: garis **penuh** (titik pada garis juga termasuk penyelesaian)
   - Untuk < atau >: garis **putus-putus** (titik pada garis tidak termasuk)

2. **Pilih titik uji**: ambil sembarang titik yang tidak terletak pada garis. Titik asal (0, 0) biasanya paling mudah.

3. **Uji apakah titik memenuhi pertidaksamaan**:
   - Jika ya → arsir daerah yang memuat titik uji itu
   - Jika tidak → arsir daerah di sisi lain garis

**Contoh**: untuk 2x + y ≤ 6, gambar garis 2x + y = 6. Garis ini memotong sumbu-x di titik (3, 0) dan sumbu-y di titik (0, 6). Uji titik (0, 0): 2·0 + 0 = 0 ≤ 6 → benar! Jadi daerah penyelesaian adalah sisi yang memuat titik asal (daerah di bawah/kiri garis).

> **Penting!** Jangan lupa bahwa dalam masalah nyata, sering ada kendala tambahan seperti x ≥ 0 dan y ≥ 0. Ini karena variabel biasanya menyatakan jumlah barang atau kuantitas — yang tidak bisa bernilai negatif. Kendala ini membatasi kita pada **kuadran pertama** bidang koordinat.

---

## 6. Sistem Pertidaksamaan Linear dan Daerah Feasibel

Ketika ada beberapa pertidaksamaan yang harus dipenuhi sekaligus, kita menyebutnya **sistem pertidaksamaan linear**. Daerah penyelesaiannya adalah **irisan** semua daerah yang memenuhi setiap pertidaksamaan — artinya, daerah yang secara bersamaan berada di sisi yang benar untuk semua pertidaksamaan.

Daerah irisan ini disebut **daerah feasibel** (feasible region). Kata "feasibel" artinya "layak" atau "dapat dilakukan" — dalam konteks masalah nyata, ini adalah semua kemungkinan kombinasi yang memenuhi semua batasan yang ada.

Daerah feasibel biasanya berbentuk poligon (segi banyak) yang dibatasi beberapa garis. Titik-titik sudutnya disebut **titik pojok** (corner point), dan inilah titik-titik paling penting dalam program linear.

### Contoh Soal 4

Tentukan titik-titik pojok daerah penyelesaian sistem pertidaksamaan: x + y ≤ 8 ; x ≤ 5 ; x ≥ 0 ; y ≥ 0.

**Penyelesaian:**

**Langkah 1:** Gambar semua garis batas.
- Garis x + y = 8 memotong sumbu-x di (8, 0) dan sumbu-y di (0, 8)
- Garis x = 5 adalah garis vertikal
- Garis x = 0 adalah sumbu-y
- Garis y = 0 adalah sumbu-x

**Langkah 2:** Tentukan daerah feasibel (irisan semua pertidaksamaan, ambil titik uji (1, 1)):
- x + y ≤ 8 → 1 + 1 = 2 ≤ 8 ✓
- x ≤ 5 → 1 ≤ 5 ✓
- x ≥ 0 ✓ ; y ≥ 0 ✓
Titik (1, 1) memenuhi semua → daerahnya memuat (1, 1).

**Langkah 3:** Cari titik pojok (perpotongan garis-garis batas di sudut daerah feasibel).
- Perpotongan x = 0 dan y = 0 → **(0, 0)**
- Perpotongan x = 5 dan y = 0 → **(5, 0)**
- Perpotongan x = 5 dan x + y = 8: substitusi x = 5 → 5 + y = 8 → y = 3 → **(5, 3)**
- Perpotongan x = 0 dan x + y = 8: substitusi x = 0 → y = 8 → **(0, 8)**

Titik-titik pojok daerah feasibel adalah **(0, 0), (5, 0), (5, 3), dan (0, 8)**.

---

## 7. Program Linear: Menemukan Nilai Terbaik

Ini dia puncak dari bab ini. **Program linear** adalah teknik untuk menentukan nilai **optimum** (maksimum atau minimum) sebuah fungsi dalam kondisi keterbatasan tertentu.

Dalam program linear ada dua komponen utama:
- **Fungsi objektif**: fungsi yang ingin dimaksimalkan atau diminimalkan, biasanya berbentuk f(x, y) = px + qy. Contoh: keuntungan total, biaya produksi, jumlah kalori.
- **Kendala** (constraints): sekumpulan pertidaksamaan yang membatasi nilai x dan y. Contoh: kapasitas mesin, stok bahan baku, anggaran.

### Teorema Titik Pojok

Ada satu teorema yang membuat segalanya lebih mudah:

> **Nilai optimum fungsi objektif selalu dicapai pada salah satu titik pojok daerah feasibel.**

Artinya, kamu tidak perlu memeriksa semua titik dalam daerah feasibel — cukup hitung nilai fungsi objektif di setiap titik pojok, lalu pilih yang terbesar (untuk maksimum) atau terkecil (untuk minimum).

### Langkah-langkah Program Linear

1. **Tentukan variabel**: apa yang menjadi x dan y?
2. **Susun fungsi objektif**: apa yang ingin dimaksimalkan/diminimalkan?
3. **Susun kendala**: batasan-batasan apa yang berlaku?
4. **Gambar daerah feasibel** dan tentukan titik-titik pojoknya.
5. **Hitung nilai fungsi objektif** di setiap titik pojok.
6. **Pilih nilai optimum** dan simpulkan dalam konteks masalah.

### Contoh Soal 5

Sebuah pengrajin membuat dua jenis tas. Tas A memberi keuntungan Rp40.000/buah, tas B memberi keuntungan Rp30.000/buah. Daerah feasibel produksinya dibatasi oleh: x + y ≤ 6 ; x ≤ 4 ; x ≥ 0 ; y ≥ 0. Tentukan berapa tas A dan tas B yang harus dibuat agar keuntungan maksimum.

**Penyelesaian:**

Fungsi objektif: f(x, y) = 40.000x + 30.000y (keuntungan total)

**Langkah 1:** Cari titik-titik pojok.
- Perpotongan x = 0 dan y = 0 → **(0, 0)**
- Perpotongan x = 4 dan y = 0 → **(4, 0)**
- Perpotongan x = 4 dan x + y = 6: substitusi x = 4 → y = 2 → **(4, 2)**
- Perpotongan x = 0 dan x + y = 6: substitusi x = 0 → y = 6 → **(0, 6)**

**Langkah 2:** Hitung f di setiap titik pojok.
- f(0, 0) = 40.000(0) + 30.000(0) = **Rp0**
- f(4, 0) = 40.000(4) + 30.000(0) = **Rp160.000**
- f(4, 2) = 40.000(4) + 30.000(2) = 160.000 + 60.000 = **Rp220.000**
- f(0, 6) = 40.000(0) + 30.000(6) = **Rp180.000**

**Langkah 3:** Nilai maksimum adalah **Rp220.000**, dicapai pada titik **(4, 2)**.

Kesimpulan: pengrajin harus membuat **4 tas A dan 2 tas B** untuk mendapatkan keuntungan maksimum Rp220.000.

> **Tahukah kamu?** Teknik program linear (linear programming) dikembangkan secara formal oleh matematikawan George Dantzig pada tahun 1947. Ia menciptakan **Metode Simpleks** — sebuah algoritma efisien untuk menyelesaikan program linear dengan banyak variabel. Metode ini kini dipakai di hampir semua industri besar, dari maskapai penerbangan (penjadwalan rute) hingga supermarket (manajemen stok).

### Contoh Soal 6

Seorang pedagang menjual apel dan jeruk. Ia membeli 2 kg apel dan 3 kg jeruk seharga Rp80.000, serta 3 kg apel dan 1 kg jeruk seharga Rp85.000. Tentukan harga per kg apel dan harga per kg jeruk.

**Penyelesaian:**

Misalkan harga apel = x (per kg) dan harga jeruk = y (per kg), dalam ribuan rupiah.

Model SPLDV:
- 2x + 3y = 80 ... (1)
- 3x + y = 85 ... (2)

Dari persamaan (2): y = 85 − 3x ... (*)

Substitusi (*) ke persamaan (1):
2x + 3(85 − 3x) = 80
2x + 255 − 9x = 80
−7x = −175
x = 25

Substitusi x = 25 ke (*):
y = 85 − 3(25) = 85 − 75 = 10

Verifikasi:
- Persamaan (1): 2(25) + 3(10) = 50 + 30 = 80 ✓
- Persamaan (2): 3(25) + 10 = 75 + 10 = 85 ✓

Jadi harga apel adalah **Rp25.000/kg** dan harga jeruk adalah **Rp10.000/kg**.

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus / Prinsip |
| --- | --- |
| Bentuk SPLDV | a₁x + b₁y = c₁ ; a₂x + b₂y = c₂ |
| Penyelesaian SPLDV | Pasangan (x, y) yang memenuhi kedua persamaan (titik potong dua garis) |
| Metode substitusi | Nyatakan satu variabel dalam yang lain, lalu substitusikan ke persamaan kedua |
| Metode eliminasi | Samakan koefisien satu variabel, lalu jumlahkan atau kurangkan kedua persamaan |
| Metode gabungan | Eliminasi untuk satu variabel, substitusi untuk variabel lain |
| Bentuk SPLTV | Tiga persamaan tiga variabel; selesaikan dengan eliminasi bertahap |
| Pertidaksamaan linear dua variabel | ax + by ≤ c (atau <, >, ≥); penyelesaian berupa daerah (setengah bidang) |
| Menggambar daerah pertidaksamaan | Gambar garis batas → pilih titik uji → arsir daerah yang memenuhi |
| Daerah feasibel | Irisan semua daerah penyelesaian pertidaksamaan dalam sistem |
| Titik pojok | Titik sudut daerah feasibel; hasil perpotongan garis-garis batas |
| Fungsi objektif | f(x, y) = px + qy (yang ingin dimaksimalkan atau diminimalkan) |
| Teorema titik pojok | Nilai optimum f selalu dicapai di salah satu titik pojok daerah feasibel |

---

## Rangkuman Singkat

- **SPLDV** adalah dua persamaan linear yang berlaku bersamaan; penyelesaiannya adalah titik potong kedua garis.
- **Metode substitusi**: nyatakan satu variabel → substitusikan → selesaikan. Efisien jika ada koefisien 1.
- **Metode eliminasi**: samakan koefisien → jumlah/kurangkan → selesaikan. Efisien jika koefisien mudah disamakan.
- **Metode gabungan**: kombinasi eliminasi dan substitusi — fleksibel untuk berbagai jenis soal.
- **SPLTV**: tiga variabel, tiga persamaan; eliminasi bertahap mengurangi menjadi SPLDV lalu selesaikan.
- **Pertidaksamaan linear**: penyelesaiannya berupa daerah (bukan garis). Gunakan titik uji untuk menentukan sisi mana yang diarsir.
- **Daerah feasibel**: irisan semua pertidaksamaan dalam suatu sistem; berbentuk poligon dengan titik-titik pojok.
- **Program linear**: cari nilai optimum fungsi objektif dengan menghitung nilainya di setiap titik pojok — ambil yang terbesar (maks) atau terkecil (min).

Setiap kali kamu melihat dua fakta yang saling berkaitan tentang dua hal yang belum diketahui — harga, banyaknya barang, komposisi campuran — ingatlah bahwa sistem persamaan linear adalah alatmu. Dan ketika ada batasan-batasan yang harus dipatuhi sekaligus kamu perlu memaksimalkan sesuatu, program linear siap membantumu menemukan jawaban terbaik!
