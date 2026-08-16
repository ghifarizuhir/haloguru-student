---
source_slug: matematika-eksponen-logaritma-fase-e
label: "Matematika - Eksponen dan Logaritma (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Eksponen dan Logaritma
difficulty: Sedang
---
# Eksponen dan Logaritma

Halo! Pernah tidak kamu penasaran — kalau selembar kertas dilipat 30 kali, kira-kira setebal apa hasilnya? Setinggi meja? Setinggi gedung? Atau mungkin... setinggi Gunung Everest?

Ternyata jawabannya mengejutkan: kertasnya akan lebih tinggi dari jarak Bumi ke Matahari! Itu bukan sulap — itulah **kekuatan eksponen**. Penggandaan yang berulang-ulang, sekecil apapun nilainya, bisa menghasilkan angka yang luar biasa besar dalam waktu singkat.

Bab ini akan membawamu memahami konsep itu — dari cara kerja pangkat dan akar, hingga logaritma yang menjadi "kunci baliknya". Kamu juga akan bisa menghitung bunga tabungan, memprediksi pertumbuhan populasi, dan memahami kenapa para ilmuwan menggunakan skala khusus untuk mengukur gempa bumi atau keasaman larutan. Seru, kan? Mari mulai!

## Apa yang Akan Kamu Pelajari

- Apa itu eksponen dan bagaimana sifat-sifatnya bekerja
- Makna pangkat nol, pangkat negatif, dan pangkat pecahan
- Kaitan antara bentuk akar dan pangkat pecahan, serta cara merasionalkan penyebut
- Bentuk dan perilaku grafik fungsi eksponen
- Apa itu logaritma dan mengapa ia disebut "kebalikan" eksponen
- Sifat-sifat logaritma yang memudahkan perhitungan
- Cara memodelkan pertumbuhan (bunga tabungan, populasi) dan peluruhan (zat radioaktif)

---

## 1. Bilangan Berpangkat (Eksponen)

Kamu pasti sudah akrab dengan perkalian. Nah, **eksponen** atau bilangan berpangkat adalah cara ringkas untuk menulis perkalian yang berulang. Bentuk **aⁿ** artinya bilangan a (disebut **basis**) dikalikan dengan dirinya sendiri sebanyak n kali — dan n itu disebut **pangkat** atau **eksponen**.

Secara formal:

**aⁿ = a × a × a × … × a** (sebanyak n faktor)

Contoh sederhana: 2⁴ = 2 × 2 × 2 × 2 = **16**. Jadi 2⁴ bukan 2 × 4 = 8, melainkan perkalian empat faktor 2 yang menghasilkan 16. Ini kesalahan umum, jadi perhatikan baik-baik!

### Sifat-sifat Eksponen

Ada lima sifat utama yang akan sering kamu gunakan. Hafal ini, dan separuh pekerjaan penyederhanaan eksponen sudah selesai!

| Sifat | Rumus | Contoh |
| --- | --- | --- |
| Perkalian basis sama | aᵐ · aⁿ = aᵐ⁺ⁿ | 2³ · 2² = 2⁵ = 32 |
| Pembagian basis sama | aᵐ / aⁿ = aᵐ⁻ⁿ | 2⁵ / 2² = 2³ = 8 |
| Perpangkatan | (aᵐ)ⁿ = aᵐ·ⁿ | (2³)² = 2⁶ = 64 |
| Perkalian basis beda | (a · b)ⁿ = aⁿ · bⁿ | (2 · 3)² = 4 · 9 = 36 |
| Pembagian basis beda | (a / b)ⁿ = aⁿ / bⁿ | (4/2)³ = 64/8 = 8 |

> **Penting!** Pada sifat (aᵐ)ⁿ, pangkatnya **dikalikan**: (2³)² = 2⁶. Sedangkan pada aᵐ · aⁿ, pangkatnya **dijumlahkan**: 2³ · 2² = 2⁵. Jangan tertukar — ini adalah sumber kesalahan paling umum di soal eksponen!

---

## 2. Pangkat Nol dan Pangkat Negatif

Apa artinya dipangkatkan nol? Atau dipangkatkan angka negatif? Kelihatannya aneh, tapi kamu bisa menemukannya sendiri dari pola!

Coba perhatikan deretan ini:

2⁴ = 16 → 2³ = 8 → 2² = 4 → 2¹ = 2 → 2⁰ = ?

Setiap langkah ke kiri, nilai dibagi 2. Jadi setelah 2¹ = 2, logikanya 2⁰ = 2 ÷ 2 = **1**. Ini bukan kebetulan — berlaku untuk semua basis yang bukan nol.

**Aturan pangkat nol:** a⁰ = 1 untuk semua a ≠ 0.

Lanjut lagi ke kiri: 2⁻¹ = 1 ÷ 2 = ½, lalu 2⁻² = ½ ÷ 2 = ¼, dan seterusnya.

**Aturan pangkat negatif:** a⁻ⁿ = 1/aⁿ

Pangkat negatif berarti kamu membalik (mengambil invers) dari pangkat positifnya. Contoh: 5⁰ = 1 dan 2⁻³ = 1/2³ = **1/8**.

> **Tahukah kamu?** Alasan matematisnya pun elegan. Dari sifat pembagian: aⁿ / aⁿ = aⁿ⁻ⁿ = a⁰. Dan aⁿ / aⁿ jelas sama dengan 1. Maka a⁰ = 1 — bukan hafalan, tapi kesimpulan dari pola!

### Contoh Soal 1

Sederhanakan bentuk berikut: (a³ · a⁻⁵) / a⁻² dengan a ≠ 0.

**Penyelesaian:**

Pertama selesaikan pembilangnya dengan menjumlahkan pangkat:
a³ · a⁻⁵ = a³⁺⁽⁻⁵⁾ = a⁻²

Kemudian bagi dengan a⁻² di penyebut:
a⁻² / a⁻² = a⁻²⁻⁽⁻²⁾ = a⁰ = **1**

---

## 3. Bentuk Akar dan Pangkat Pecahan

Sekarang giliran pangkat pecahan. Apa artinya 9^(1/2)? Atau 27^(1/3)?

Pikirkan begini: kalau aᵐ · aⁿ = aᵐ⁺ⁿ, maka 9^(1/2) · 9^(1/2) = 9^(1/2 + 1/2) = 9¹ = 9. Jadi 9^(1/2) adalah bilangan yang kalau dikuadratkan menghasilkan 9. Bilangan itu adalah... **√9 = 3**!

Itulah hubungannya: **pangkat pecahan adalah bentuk lain dari akar**.

Secara umum berlaku:

- **a^(1/n) = ⁿ√a**
- **a^(m/n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ**

Contoh: 27^(1/3) = ³√27 = 3 dan 27^(2/3) = (³√27)² = 3² = **9**.

### Operasi Bentuk Akar

Tiga sifat penting untuk menghitung dengan bentuk akar:

- **√a · √b = √(a · b)** → contoh: √2 · √8 = √16 = 4
- **√a / √b = √(a/b)** → contoh: √18 / √2 = √9 = 3
- **p√a + q√a = (p + q)√a** → hanya akar **sejenis** yang bisa dijumlahkan (misalnya 3√5 + 2√5 = 5√5, tapi 3√5 + 2√3 tidak bisa disederhanakan lebih lanjut)

### Merasionalkan Penyebut

Penyebut dalam bentuk akar (seperti 6/√3) dianggap belum rapi dalam matematika. Kita "rasionalkan" dengan mengalikan pembilang dan penyebut dengan √3:

6 / √3 = (6/√3) · (√3/√3) = 6√3 / 3 = **2√3**

> **Tahukah kamu?** Cara ini seperti mengalikan dengan 1, karena √3/√3 = 1. Nilai pecahannya tidak berubah, tapi tampilannya menjadi lebih rapi!

### Contoh Soal 2

Hitung nilai 16^(3/4) dan rasionalkan penyebut dari 6/√2.

**Penyelesaian:**

Untuk 16^(3/4): Gunakan rumus a^(m/n) = (ⁿ√a)ᵐ
16^(3/4) = (⁴√16)³ = 2³ = **8**

Untuk 6/√2: Kalikan dengan √2/√2
6/√2 = (6 · √2) / (√2 · √2) = 6√2 / 2 = **3√2**

---

## 4. Fungsi Eksponen

Sekarang kita naik ke level berikutnya: bagaimana kalau pangkatnya bukan bilangan tetap, tapi **variabel**? Itulah **fungsi eksponen**.

Fungsi eksponen berbentuk **f(x) = aˣ** dengan syarat a > 0 dan a ≠ 1.

Perilaku grafiknya sangat bergantung pada nilai basis a:

**Jika a > 1 (pertumbuhan eksponensial):** Grafik naik dari kiri ke kanan. Semakin besar x, semakin besar nilainya — dan kenaikannya semakin cepat. Contoh: 2ˣ, 3ˣ, atau 10ˣ.

**Jika 0 < a < 1 (peluruhan eksponensial):** Grafik turun dari kiri ke kanan. Semakin besar x, semakin kecil nilainya — mendekati nol tapi tidak pernah menyentuhnya. Contoh: (1/2)ˣ atau (0,5)ˣ.

Dua sifat yang selalu berlaku untuk semua fungsi eksponen:
- Grafik memotong sumbu-y di titik **(0, 1)** — karena a⁰ = 1 untuk semua a.
- Nilai f(x) selalu **positif** — grafik tidak pernah menyentuh atau melewati sumbu-x (sumbu-x adalah asimtot mendatar).

> **Tahukah kamu?** Pertumbuhan eksponensial menjelaskan mengapa pandemi bisa menyebar sangat cepat, mengapa investasi berbunga majemuk tumbuh pesat di jangka panjang, dan mengapa komputer menjadi jauh lebih cepat dalam beberapa dekade terakhir. Semua fenomena itu mengikuti pola aˣ!

---

## 5. Logaritma sebagai Invers Eksponen

Kamu sudah tahu bahwa eksponen menjawab pertanyaan: "Berapa hasilnya kalau a dipangkatkan n?" Tapi bagaimana kalau pertanyaannya dibalik: "Pangkat berapa yang harus diberikan ke a supaya hasilnya b?"

Di situlah **logaritma** masuk!

**Definisi logaritma:**

ᵃlog b = c ⟺ aᶜ = b

(dibaca: "logaritma b basis a sama dengan c")

Syarat: a > 0, a ≠ 1, dan b > 0.

Contoh mudah: ²log 8 = ? Artinya: "2 dipangkatkan berapa supaya hasilnya 8?" Jawabannya 3, karena 2³ = 8. Jadi **²log 8 = 3**.

Perhatikan tabel hubungan ini — eksponen dan logaritma hanyalah dua cara membaca informasi yang sama:

| Bentuk Eksponen | Bentuk Logaritma | Dibaca |
| --- | --- | --- |
| 2³ = 8 | ²log 8 = 3 | Log 8 basis 2 sama dengan 3 |
| 10² = 100 | log 100 = 2 | Log 100 (basis 10) sama dengan 2 |
| 5⁰ = 1 | ⁵log 1 = 0 | Log 1 basis 5 sama dengan 0 |
| 3⁴ = 81 | ³log 81 = 4 | Log 81 basis 3 sama dengan 4 |

> **Penting!** Logaritma berbasis 10 cukup ditulis **"log"** (tanpa angka basis), dan logaritma berbasis bilangan e ≈ 2,718 ditulis **"ln"** (logaritma natural). Kamu akan sering melihat kedua notasi ini di kalkulator dan buku sains.

---

## 6. Sifat-sifat Logaritma

Seperti eksponen punya sifat-sifatnya, logaritma pun punya sifat-sifat yang memudahkan perhitungan. Sifat-sifat ini sebenarnya "turunan" dari sifat eksponen.

Untuk a > 0, a ≠ 1, dan semua numerus bernilai positif:

| Sifat | Rumus | Contoh |
| --- | --- | --- |
| Logaritma perkalian | ᵃlog(x · y) = ᵃlog x + ᵃlog y | ²log(4 · 8) = ²log 4 + ²log 8 = 2 + 3 = 5 |
| Logaritma pembagian | ᵃlog(x / y) = ᵃlog x − ᵃlog y | ²log(16/4) = ²log 16 − ²log 4 = 4 − 2 = 2 |
| Logaritma pangkat | ᵃlog xⁿ = n · ᵃlog x | ²log 8³ = 3 · ²log 8 = 3 · 3 = 9 |
| Logaritma basis sendiri | ᵃlog a = 1 | ²log 2 = 1 ; ¹⁰log 10 = 1 |
| Logaritma dari 1 | ᵃlog 1 = 0 | ²log 1 = 0 ; log 1 = 0 |
| Pengubahan basis | ᵃlog b = ᶜlog b / ᶜlog a | ⁴log 8 = ²log 8 / ²log 4 = 3/2 |

Dua sifat terakhir sangat berguna: **ᵃlog a = 1** (basis dengan dirinya sendiri selalu 1) dan **ᵃlog 1 = 0** (logaritma dari 1 selalu 0, karena a⁰ = 1 untuk semua a).

> **Tahukah kamu?** Skala keasaman (pH) menggunakan logaritma: pH = −log[H⁺]. Skala Richter untuk gempa bumi pun logaritmik — gempa berkekuatan 7 sepuluh kali lebih kuat dari gempa berkekuatan 6, bukan hanya satu tingkat lebih kuat. Skala logaritma membantu kita bekerja dengan angka-angka yang rentangnya sangat besar!

### Contoh Soal 3

Hitung nilai dari ²log 32 + ²log 4 − ²log 8.

**Penyelesaian:**

Gunakan sifat penjumlahan (perkalian numerus) dan pengurangan (pembagian numerus) sekaligus:

²log 32 + ²log 4 − ²log 8 = ²log (32 · 4 / 8) = ²log 16

Karena 2⁴ = 16, maka ²log 16 = **4**.

### Contoh Soal 4

Hitung nilai ⁸log 32 dengan menggunakan rumus pengubahan basis.

**Penyelesaian:**

Ubah ke basis 2 (yang paling mudah dihitung):

⁸log 32 = ²log 32 / ²log 8

²log 32 = ²log 2⁵ = 5 dan ²log 8 = ²log 2³ = 3

Jadi ⁸log 32 = 5/3 = **5/3**

Verifikasi: 8^(5/3) = (⁸√8)⁵ = 2⁵ = 32. Benar!

---

## 7. Aplikasi: Pertumbuhan dan Peluruhan Eksponensial

Ini bagian paling seru — melihat eksponen dan logaritma bekerja di dunia nyata!

### Pertumbuhan Eksponensial

Banyak fenomena di alam dan ekonomi tumbuh secara eksponensial: nilai tabungan berbunga majemuk, populasi bakteri, atau pengguna media sosial di tahun-tahun awal. Model umumnya:

**Aₜ = A₀ · (1 + r)ᵗ**

- **A₀** = nilai awal (saat t = 0)
- **r** = laju pertumbuhan per periode (dalam desimal; 5% → r = 0,05)
- **t** = jumlah periode waktu
- **Aₜ** = nilai setelah t periode

### Peluruhan Eksponensial

Sebaliknya, banyak fenomena yang berkurang secara eksponensial: zat radioaktif, obat dalam tubuh, nilai kendaraan bekas. Untuk zat radioaktif dengan konsep **waktu paruh** (T), modelnya:

**Nₜ = N₀ · (½)^(t/T)**

- **N₀** = jumlah awal zat
- **T** = waktu paruh (waktu yang dibutuhkan agar zat berkurang jadi setengahnya)
- **t** = waktu yang telah berlalu
- **Nₜ** = jumlah sisa setelah waktu t

> **Tahukah kamu?** Karbon-14 adalah isotop radioaktif dengan waktu paruh sekitar 5.730 tahun. Para arkeolog menggunakan sifat peluruhan eksponensialnya untuk menentukan usia fosil dan artefak kuno — teknik ini disebut "penanggalan karbon" (carbon dating). Matematika yang kamu pelajari di kelas ini dipakai oleh ilmuwan sungguhan!

### Contoh Soal 5

Tabungan Rp 2.000.000 disimpan di bank dengan bunga majemuk 5% per tahun. Tentukan saldo tabungan setelah 2 tahun.

**Penyelesaian:**

Diketahui: A₀ = 2.000.000, r = 0,05, t = 2

Gunakan rumus pertumbuhan:
A₂ = A₀ · (1 + r)ᵗ = 2.000.000 · (1 + 0,05)² = 2.000.000 · (1,05)²

Hitung (1,05)² = 1,1025

A₂ = 2.000.000 · 1,1025 = **Rp 2.205.000**

Jadi dalam 2 tahun, tabungan bertambah Rp 205.000 dari bunga saja!

### Contoh Soal 6

Suatu isotop radioaktif memiliki waktu paruh 4 tahun. Jika massa awalnya 96 gram, berapa gram sisa yang tersisa setelah 12 tahun?

**Penyelesaian:**

Diketahui: N₀ = 96 g, T = 4 tahun, t = 12 tahun

Pertama hitung t/T = 12/4 = 3 (artinya sudah melewati 3 kali waktu paruh)

N = N₀ · (½)^(t/T) = 96 · (½)³ = 96 · (1/8) = **12 gram**

Cek masuk akal: setelah 4 tahun → 48 g, setelah 8 tahun → 24 g, setelah 12 tahun → 12 g. Tepat!

---

## 8. Menyelesaikan Persamaan Eksponen Sederhana

Persamaan eksponen adalah persamaan di mana variabelnya ada di posisi pangkat. Strategi utamanya: **samakan basisnya!**

Kalau aˣ = aⁿ dan a > 0, a ≠ 1, maka x = n.

Contoh: Selesaikan 2^(x+1) = 32.

Langkah 1: Nyatakan 32 sebagai pangkat 2. Karena 32 = 2⁵, maka:
2^(x+1) = 2⁵

Langkah 2: Samakan pangkatnya karena basisnya sudah sama (2):
x + 1 = 5
x = **4**

Cek: 2^(4+1) = 2⁵ = 32. Benar!

> **Penting!** Tidak semua persamaan eksponen bisa diselesaikan dengan menyamakan basis. Kadang kamu perlu logaritma untuk menemukan nilainya. Misalnya, jika 2ˣ = 10, maka x = ²log 10 (tidak bisa disederhanakan jadi bilangan bulat biasa).

---

## 9. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Definisi eksponen | aⁿ = a × a × … × a (n faktor) |
| Perkalian pangkat | aᵐ · aⁿ = aᵐ⁺ⁿ |
| Pembagian pangkat | aᵐ / aⁿ = aᵐ⁻ⁿ |
| Perpangkatan | (aᵐ)ⁿ = aᵐ·ⁿ |
| Pangkat nol | a⁰ = 1 (a ≠ 0) |
| Pangkat negatif | a⁻ⁿ = 1/aⁿ |
| Pangkat pecahan | a^(m/n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ |
| Merasionalkan penyebut | b/√a = b√a/a |
| Definisi logaritma | ᵃlog b = c ⟺ aᶜ = b |
| Logaritma perkalian | ᵃlog(xy) = ᵃlog x + ᵃlog y |
| Logaritma pembagian | ᵃlog(x/y) = ᵃlog x − ᵃlog y |
| Logaritma pangkat | ᵃlog xⁿ = n · ᵃlog x |
| Logaritma basis sendiri | ᵃlog a = 1 |
| Logaritma dari 1 | ᵃlog 1 = 0 |
| Pengubahan basis | ᵃlog b = ᶜlog b / ᶜlog a |
| Pertumbuhan eksponensial | Aₜ = A₀ · (1 + r)ᵗ |
| Peluruhan eksponensial | Nₜ = N₀ · (½)^(t/T) |

---

## Rangkuman Singkat

- **Eksponen** (aⁿ) menyatakan perkalian berulang. Lima sifat utamanya (perkalian, pembagian, perpangkatan, distribusi ke perkalian, distribusi ke pembagian) adalah fondasi semua penyederhanaan.
- **Pangkat nol** selalu 1 (selama basisnya bukan nol). **Pangkat negatif** berarti invers: a⁻ⁿ = 1/aⁿ.
- **Pangkat pecahan** dan **bentuk akar** adalah dua cara menulis hal yang sama: a^(m/n) = ⁿ√(aᵐ). Merasionalkan penyebut artinya mengalikan dengan bentuk sekawan agar tidak ada akar di penyebut.
- **Fungsi eksponen** f(x) = aˣ: naik jika a > 1 (pertumbuhan), turun jika 0 < a < 1 (peluruhan), dan selalu melewati titik (0, 1).
- **Logaritma** adalah "pertanyaan terbalik" dari eksponen: ᵃlog b = c artinya aᶜ = b. Sifat-sifatnya (penjumlahan, pengurangan, perkalian dengan n) mencerminkan sifat eksponen.
- **Pertumbuhan eksponensial** dimodelkan dengan Aₜ = A₀(1 + r)ᵗ — berguna untuk bunga majemuk dan populasi. **Peluruhan** dimodelkan dengan Nₜ = N₀(½)^(t/T) — berguna untuk zat radioaktif dan proses serupa.
- Logaritma juga muncul di skala pH, skala Richter, dan desibel — setiap kali kita perlu mengukur rentang nilai yang sangat lebar, logaritma hadir sebagai solusi.

Selamat belajar! Setiap kali kamu melihat laporan bunga tabungan, mendengar berita gempa bumi berkekuatan 7,2 SR, atau membaca tentang waktu paruh obat — ingat bahwa di baliknya ada eksponen dan logaritma yang baru saja kamu kuasai.
