---
source_slug: matematika-limit-fungsi-fase-f
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Limit Fungsi

Halo! Pernahkah kamu bertanya-tanya, berapa tepatnya kecepatan sebuah mobil pada detik ke-5 perjalanannya — bukan kecepatan rata-rata selama 10 menit, tetapi tepat pada satu saat itu? Atau, mengapa harga barang per unit semakin turun ketika pabrik memproduksi dalam jumlah sangat banyak, tetapi tidak pernah benar-benar nol?

Pertanyaan-pertanyaan seperti inilah yang mendorong lahirnya konsep **limit fungsi** — salah satu ide paling elegan dalam matematika. Limit bukan tentang mencapai suatu nilai, melainkan tentang **mendekatinya**. Seperti bayangan yang mendekat tanpa pernah menyentuhmu, atau antrian kasir yang tampaknya makin pendek tanpa pernah benar-benar habis.

Bab ini adalah pintu masuk ke dunia kalkulus. Setelah kamu memahami limit, konsep turunan (kecepatan sesaat) dan integral akan terasa jauh lebih masuk akal. Jadi, ayo pelajari pelan-pelan — langkah demi langkah, dengan banyak contoh!

## Apa yang Akan Kamu Pelajari

- Apa itu limit fungsi dan mengapa konsep "mendekati" itu penting
- Cara membaca dan menulis notasi limit dengan benar
- Sifat-sifat limit yang membantu menyederhanakan perhitungan
- Teknik substitusi langsung untuk fungsi yang kontinu
- Cara mengatasi bentuk tak tentu 0/0 dengan faktorisasi
- Cara mengatasi bentuk tak tentu 0/0 yang melibatkan akar dengan perkalian sekawan
- Perilaku fungsi saat x menuju tak hingga dan hubungannya dengan asimtot
- Dua limit baku trigonometri yang sangat berguna
- Tiga syarat kekontinuan fungsi pada suatu titik

---

## 1. Konsep Limit Fungsi

Bayangkan kamu berjalan mendekati sebuah tembok. Kamu terus melangkah makin dekat — satu meter, setengah meter, sepuluh sentimeter — tetapi **belum** menyentuhnya. Pertanyaan: di mana posisimu menuju? Jawabannya jelas: **ke arah tembok itu**, meski kamu belum benar-benar di sana.

Begitu pula cara kerja limit. **Limit** sebuah fungsi menggambarkan nilai yang **didekati** oleh f(x) ketika variabel x mendekati suatu nilai tertentu — **tanpa harus x mencapai nilai itu**.

Notasi standarnya ditulis:

**lim(x→a) f(x) = L**

dibaca: *"limit f(x) untuk x mendekati a sama dengan L"*. Artinya, saat x makin dekat ke nilai a (baik dari sebelah kiri maupun kanan), nilai f(x) makin dekat ke L.

Mari lihat contoh nyata. Perhatikan fungsi f(x) = (x² − 1)/(x − 1). Kalau kamu coba substitusi x = 1, penyebutnya menjadi nol — fungsi ini **tidak terdefinisi** di x = 1! Tetapi cobalah isi tabel berikut:

| x | 0,9 | 0,99 | 0,999 | **→ 1 ←** | 1,001 | 1,01 | 1,1 |
|---|-----|------|-------|-----------|-------|------|-----|
| f(x) | 1,9 | 1,99 | 1,999 | **→ 2 ←** | 2,001 | 2,01 | 2,1 |

Lihat polanya? Nilai f(x) **mendekati 2** ketika x mendekati 1 dari kedua arah — meski f(1) sendiri tidak ada. Maka kita simpulkan: **lim(x→1) f(x) = 2**.

> **Tahukah kamu?** Perbedaan terbesar antara "nilai fungsi" dan "nilai limit" adalah ini: nilai fungsi f(a) bertanya "berapa nilai fungsi **tepat di** x = a?", sedangkan limit bertanya "nilai berapa yang **didekati** fungsi ketika x **mendekati** a?". Keduanya bisa berbeda — dan itulah yang membuat limit begitu menarik!

### Limit Kiri dan Limit Kanan

Pendekatan ke nilai a bisa datang dari dua arah:

- **Limit kiri**: lim(x→a⁻) f(x) — x mendekati a dari arah kiri (x < a)
- **Limit kanan**: lim(x→a⁺) f(x) — x mendekati a dari arah kanan (x > a)

**Limit lim(x→a) f(x) ada jika dan hanya jika limit kiri = limit kanan.** Jika kedua sisi memberikan nilai yang berbeda, limit di titik itu tidak ada.

---

## 2. Sifat-sifat Limit

Kabar baiknya: kamu tidak perlu selalu membuat tabel pendekatan. Ada sifat-sifat limit yang memungkinkan kita **memecah limit yang rumit** menjadi bagian-bagian yang lebih mudah.

Jika lim(x→a) f(x) dan lim(x→a) g(x) keduanya ada, maka berlaku:

- **Penjumlahan/Pengurangan**: lim[f(x) ± g(x)] = lim f(x) ± lim g(x)
- **Perkalian**: lim[f(x) · g(x)] = lim f(x) · lim g(x)
- **Pembagian**: lim[f(x)/g(x)] = lim f(x) / lim g(x), **asalkan** lim g(x) ≠ 0
- **Perkalian konstanta**: lim[k · f(x)] = k · lim f(x)
- **Limit konstanta**: lim(x→a) k = k
- **Limit identitas**: lim(x→a) x = a

Sifat-sifat ini seperti aturan lalu lintas di jalan tol — selama kamu mengikutinya, perjalanan menghitung limit akan lancar.

---

## 3. Menghitung Limit dengan Substitusi Langsung

Cara paling sederhana menghitung limit adalah **substitusi langsung**: tinggal ganti x dengan nilai a-nya.

Cara ini bekerja dengan sempurna bila fungsinya **kontinu di titik x = a** — artinya tidak ada pembagian dengan nol, tidak ada akar dari bilangan negatif, atau keanehan lainnya. Fungsi polinomial (seperti x², 3x + 1, x³ − 2x) selalu bisa disubstitusi langsung.

**Contohnya:** lim(x→2) (x² + 3x) = 2² + 3·2 = 4 + 6 = **10**.

Semudah itu!

### Contoh Soal 1

Hitung lim(x→3) (2x² − x + 5).

**Penyelesaian:**
Fungsi 2x² − x + 5 adalah polinomial — terdefinisi di mana saja dan kontinu di semua titik. Substitusi langsung berlaku:

lim(x→3) (2x² − x + 5) = 2·(3)² − 3 + 5 = 2·9 − 3 + 5 = 18 − 3 + 5 = **20**

---

## 4. Limit Bentuk Tak Tentu 0/0: Faktorisasi

Substitusi langsung tidak selalu mulus. Kadang hasilnya adalah **0/0** — ini yang disebut **bentuk tak tentu**. Jangan panik! Bentuk 0/0 bukan berarti limitnya tidak ada; ia hanya berarti kita perlu sedikit kerja ekstra sebelum bisa menjawab.

Untuk fungsi rasional (bentuk pecahan dengan pembilang dan penyebut polinomial), trik terbaik adalah **faktorisasi**. Ide dasarnya: faktor yang menyebabkan hasil 0/0 biasanya ada di **pembilang sekaligus penyebut**, sehingga bisa kita coret.

> **Penting!** Kita boleh mencoret faktor yang sama karena dalam limit, x **mendekati** a — bukan tepat sama dengan a. Jadi faktor (x − a) ≠ 0, dan pembagian boleh dilakukan.

### Contoh Soal 2

Hitung lim(x→2) (x² − 4)/(x − 2).

**Penyelesaian:**
Coba substitusi langsung: (2² − 4)/(2 − 2) = 0/0. Bentuk tak tentu — perlu faktorisasi.

Faktorkan pembilang menggunakan selisih kuadrat:
x² − 4 = (x − 2)(x + 2)

Maka:
lim(x→2) (x − 2)(x + 2)/(x − 2) = lim(x→2) (x + 2)

Setelah (x − 2) dicoret, tinggal substitusi:
= 2 + 2 = **4**

Mudah kan? Kunci utamanya: temukan faktor yang bisa dicoret.

---

## 5. Limit Bentuk Tak Tentu 0/0: Perkalian Sekawan

Bagaimana jika bentuk tak tentu 0/0 melibatkan **akar**? Faktorisasi biasa sulit karena kita tidak mudah memfaktorkan ekspresi seperti (√(x + 4) − 2). Di sinilah **perkalian sekawan** menjadi senjata andalan.

Idenya sederhana: kalikan pembilang dan penyebut dengan **bentuk sekawan** — yaitu bentuk yang sama tetapi tanda di tengah dibalik. Misalnya, sekawan dari (√A − B) adalah (√A + B). Ketika dikalikan, kita memanfaatkan identitas:

**(√A − B)(√A + B) = A − B²**

Akar pun hilang! Setelah itu, biasanya ada faktor yang bisa dicoret, dan kita bisa substitusi.

### Contoh Soal 3

Hitung lim(x→0) (√(x + 4) − 2)/x.

**Penyelesaian:**
Substitusi langsung: (√4 − 2)/0 = 0/0. Bentuk tak tentu — gunakan perkalian sekawan.

Kalikan dengan (√(x + 4) + 2)/(√(x + 4) + 2):

(√(x + 4) − 2)/x · (√(x + 4) + 2)/(√(x + 4) + 2)

= (x + 4 − 4) / [x · (√(x + 4) + 2)]

= x / [x · (√(x + 4) + 2)]

Coret x:
= 1 / (√(x + 4) + 2)

Sekarang substitusi x = 0:
= 1 / (√4 + 2) = 1 / (2 + 2) = **1/4**

> **Tips:** Selalu periksa apakah bentuk sekawan memang menghilangkan akar di pembilang. Kalau benar, berarti kamu ada di jalur yang tepat!

---

## 6. Limit di Tak Hingga: Fungsi Rasional

Sejauh ini kita melihat x mendekati nilai tertentu seperti 0, 1, atau 2. Tapi bagaimana kalau x menjadi sangat, sangat besar — mendekati **tak hingga (∞)**?

Pertanyaan ini penting dalam kehidupan nyata. Misalnya, biaya rata-rata produksi = total biaya / jumlah produksi. Saat pabrik berproduksi dalam skala sangat besar, biaya rata-rata cenderung mendekati angka tertentu (biaya variabel per unit) — bukan terus turun selamanya. Inilah perilaku asimtotik yang bisa dijelaskan dengan limit di tak hingga.

**Teknik utama**: untuk fungsi rasional saat x → ∞, **bagi setiap suku dengan pangkat tertinggi** dari variabel di penyebut. Gunakan fakta bahwa **lim(x→∞) 1/xⁿ = 0** untuk semua n > 0.

**Aturan praktis** untuk lim(x→∞) (axᵐ + …)/(bxⁿ + …):

| Perbandingan pangkat | Hasil limit |
|----------------------|------------|
| Pangkat pembilang **<** pangkat penyebut (m < n) | **0** |
| Pangkat pembilang **=** pangkat penyebut (m = n) | **a/b** (perbandingan koef. tertinggi) |
| Pangkat pembilang **>** pangkat penyebut (m > n) | **∞** (tidak ada limit berhingga) |

### Contoh Soal 4

Hitung lim(x→∞) (3x² + 2x − 1)/(5x² − x + 4).

**Penyelesaian:**
Pangkat tertinggi penyebut adalah x². Bagi setiap suku dengan x²:

lim(x→∞) (3 + 2/x − 1/x²) / (5 − 1/x + 4/x²)

Saat x → ∞, suku 2/x → 0, 1/x² → 0, 1/x → 0, 4/x² → 0. Maka:

= (3 + 0 − 0) / (5 − 0 + 0) = **3/5**

Hasilnya menunjukkan fungsi memiliki **asimtot datar** di y = 3/5 — artinya grafiknya mendatar mendekati garis y = 3/5 saat x sangat besar.

> **Tahukah kamu?** Asimtot datar bukan berarti grafik tidak bisa memotong garis itu. Asimtot hanya menggambarkan perilaku fungsi di "ujung tak hingga". Di dekat asimtot, grafik makin mendekati garis itu tetapi tidak pernah benar-benar menyentuhnya (dalam banyak kasus).

---

## 7. Limit Bentuk Akar di Tak Hingga

Ada satu bentuk khusus yang sering muncul di soal: **selisih akar saat x → ∞**, seperti lim(x→∞) (√(x² + x) − x). Ini menghasilkan bentuk ∞ − ∞ yang tak tentu.

Solusinya: **perkalian sekawan dulu, baru bagi dengan pangkat tertinggi**.

**Prosesnya:**

lim(x→∞) (√(x² + x) − x)

Kalikan dengan sekawan (√(x² + x) + x):

= (x² + x − x²) / (√(x² + x) + x)

= x / (√(x² + x) + x)

Bagi dengan x (untuk x > 0, ingat √(x²) = x):

= 1 / (√(1 + 1/x) + 1)

Saat x → ∞, 1/x → 0:

= 1 / (√1 + 1) = 1 / (1 + 1) = **1/2**

---

## 8. Limit Fungsi Trigonometri

Fungsi trigonometri seperti sin x dan cos x punya cara tersendiri dalam urusan limit — terutama saat x → 0 dan menghasilkan bentuk tak tentu 0/0. Di sinilah **dua limit baku** berikut menjadi sangat berharga (x dalam satuan **radian**):

**lim(x→0) (sin x)/x = 1**

**lim(x→0) (tan x)/x = 1**

Dua hasil ini tidak bisa dibuktikan hanya dengan substitusi — butuh argumen geometri atau analisis yang lebih dalam. Tapi sebagai siswa Fase F, kamu cukup menggunakannya sebagai "alat" yang sudah terbukti benar.

**Cara menggunakannya:** sesuaikan bentuk soal agar menyerupai (sin sesuatu)/(sesuatu yang sama). Jika ada sin 5x, pastikan penyebutnya juga ada 5x — bukan cuma x.

### Contoh Soal 5

Hitung lim(x→0) (sin 5x)/(3x).

**Penyelesaian:**
Substitusi langsung: sin(0)/0 = 0/0. Gunakan limit baku — sesuaikan bentuknya.

Tuliskan ulang agar muncul bentuk (sin 5x)/(5x):

(sin 5x)/(3x) = (sin 5x)/(5x) · (5x)/(3x) = (sin 5x)/(5x) · 5/3

Saat x → 0, bagian (sin 5x)/(5x) → 1 (limit baku). Maka:

= 1 · 5/3 = **5/3**

> **Penting!** Limit baku sin x / x = 1 hanya berlaku ketika x **dalam radian**, bukan derajat. Pastikan kamu selalu menggunakan radian saat mengerjakan limit trigonometri.

---

## 9. Kekontinuan Fungsi

Kita sudah banyak bicara soal limit. Sekarang saatnya menghubungkan limit dengan sifat penting sebuah fungsi: **kekontinuan**.

Secara intuitif, fungsi kontinu adalah fungsi yang grafiknya bisa kamu gambar tanpa **mengangkat pena dari kertas** — tidak ada lompatan, tidak ada lubang, tidak ada celah.

Secara formal, fungsi f dikatakan **kontinu di titik x = a** jika memenuhi **tiga syarat sekaligus**:

1. **f(a) terdefinisi** — nilai fungsi di titik itu ada
2. **lim(x→a) f(x) ada** — limit kiri = limit kanan
3. **lim(x→a) f(x) = f(a)** — nilai limit sama dengan nilai fungsi

Jika **salah satu syarat gagal**, fungsi tidak kontinu (diskontinu) di titik itu.

### Tiga Jenis Ketidakkontinuan

| Jenis | Ciri | Contoh |
|-------|------|--------|
| **Lubang (removable)** | Limit ada, tapi f(a) tidak ada atau ≠ limit | (x²−1)/(x−1) di x=1 |
| **Lompatan (jump)** | Limit kiri ≠ limit kanan | Fungsi floor atau fungsi piecewise tertentu |
| **Tak hingga (infinite)** | Fungsi menuju ±∞ | 1/(x−2) di x=2 |

Ketidakkontinuan tipe "lubang" bisa "diperbaiki" dengan mendefinisikan ulang nilai fungsi di titik itu. Yang tipe "lompatan" dan "tak hingga" tidak bisa diperbaiki semudah itu.

### Contoh Soal 6

Tentukan apakah f(x) = (x² − 4)/(x − 2) kontinu di x = 2. Jika tidak, jenis ketidakkontinuan apa yang terjadi?

**Penyelesaian:**
Periksa tiga syarat kekontinuan:

**Syarat 1:** f(2) = (2² − 4)/(2 − 2) = 0/0 → **tidak terdefinisi**. Syarat 1 **gagal**.

Karena syarat pertama sudah gagal, fungsi ini **tidak kontinu** di x = 2. Namun, kita masih bisa cek limitnya:

lim(x→2) (x² − 4)/(x − 2) = lim(x→2) (x − 2)(x + 2)/(x − 2) = lim(x→2) (x + 2) = **4**

Limitnya ada (= 4), tetapi f(2) tidak ada. Ini adalah **ketidakkontinuan lubang (removable)** — ada lubang di grafik tepat di titik (2, 4). Jika kita definisikan f(2) = 4, fungsi menjadi kontinu.

> **Tahukah kamu?** Konsep kekontinuan ini adalah fondasi turunan (bab berikutnya). Kecepatan sesaat sebuah benda bisa dihitung hanya jika fungsi posisinya kontinu — itulah mengapa fisika dan matematika bergandengan tangan di sini!

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
|--------|-------|
| Definisi limit | lim(x→a) f(x) = L (f(x) mendekati L saat x → a) |
| Syarat limit ada | lim(x→a⁻) f(x) = lim(x→a⁺) f(x) |
| Sifat penjumlahan | lim[f(x) ± g(x)] = lim f(x) ± lim g(x) |
| Sifat perkalian | lim[f(x) · g(x)] = lim f(x) · lim g(x) |
| Sifat pembagian | lim[f(x)/g(x)] = lim f(x) / lim g(x), lim g(x) ≠ 0 |
| Substitusi langsung | lim(x→a) f(x) = f(a) (jika f kontinu di a) |
| Limit di tak hingga (m < n) | lim(x→∞) (axᵐ+…)/(bxⁿ+…) = 0 |
| Limit di tak hingga (m = n) | lim(x→∞) (axⁿ+…)/(bxⁿ+…) = a/b |
| Limit di tak hingga (m > n) | lim(x→∞) = ∞ (tidak ada limit berhingga) |
| Limit dasar tak hingga | lim(x→∞) 1/xⁿ = 0 |
| Limit baku trigonometri | lim(x→0) (sin x)/x = 1 |
| Limit baku trigonometri | lim(x→0) (tan x)/x = 1 |
| Asimtot datar | lim(x→±∞) f(x) = c ⟹ garis y = c adalah asimtot datar |
| Syarat kontinu di x = a | f(a) ada; lim(x→a) f(x) ada; lim(x→a) f(x) = f(a) |

---

## Rangkuman Singkat

- **Limit** adalah nilai yang **didekati** oleh f(x) ketika x mendekati suatu nilai — bukan nilai fungsi tepat di titik itu. Notasi: lim(x→a) f(x) = L.
- **Limit ada** jika dan hanya jika limit kiri = limit kanan.
- **Sifat-sifat limit** memungkinkan kita memecah limit yang rumit menjadi bagian lebih sederhana.
- **Substitusi langsung** berlaku untuk fungsi polinomial dan fungsi kontinu. Jika hasilnya 0/0, gunakan teknik lain.
- **Faktorisasi** mengatasi bentuk 0/0 pada fungsi rasional — cari dan coret faktor yang sama di pembilang dan penyebut.
- **Perkalian sekawan** mengatasi bentuk 0/0 yang melibatkan akar — kalikan dengan (√A + B) untuk menghilangkan akar, lalu coret faktor yang tersisa.
- **Limit di tak hingga**: bagi dengan pangkat tertinggi. Hasilnya bergantung pada perbandingan pangkat tertinggi pembilang vs penyebut — sama berarti a/b, lebih kecil berarti 0.
- **Limit baku trigonometri**: lim(x→0) (sin x)/x = 1 dan lim(x→0) (tan x)/x = 1 — hafal ini, karena kamu akan memakainya berkali-kali!
- **Fungsi kontinu** di x = a: f(a) ada, limit ada, dan keduanya sama. Tiga jenis ketidakkontinuan: lubang, lompatan, tak hingga.
- Limit adalah **fondasi kalkulus** — turunan (kecepatan sesaat) dan integral semuanya berakar dari ide mendekati nilai tanpa harus mencapainya.

Selamat belajar! Setiap kali kamu menghitung kecepatan, melihat grafik yang mendatar di kejauhan, atau menganalisis bagaimana sesuatu berubah perlahan — di baliknya ada konsep limit yang baru saja kamu kuasai.
