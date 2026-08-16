---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 3
part_title: Metode Eliminasi - Teknik & Strategi Operasi Baris
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 3: Metode Eliminasi - Teknik & Strategi Operasi Baris"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Metode Eliminasi - Teknik & Strategi Operasi Baris

## Tujuan Bagian

- Memahami **logika eliminasi**: mengapa menjumlahkan atau mengurangkan dua persamaan "diizinkan" dan menghasilkan persamaan baru yang valid.
- Menentukan **kapan gunakan operasi penjumlahan vs pengurangan** untuk menghilangkan variabel.
- Menjalankan **strategi pengalian** agar koefisien variabel yang ingin dihilangkan menjadi sama (atau berlawanan).
- Menghindari **kesalahan tanda** dan manipulasi aljabar dalam operasi eliminasi.

## Konsep Mendalam

Jika metode substitusi terasa seperti "memasukkan" sesuatu, metode eliminasi terasa seperti **"menjumlahkan"** kedua persamaan untuk menghilangkan satu variabel.

Idenya sederhana: jika dua persamaan sama-sama benar, maka **jumlah kedua persamaan juga benar**. Artinya, jika A = B dan C = D, maka A + C = B + D juga berlaku. Begitu pula A − C = B − D. Prinsip ini membuat kita bisa menjumlahkan atau mengurangkan kedua persamaan tanpa mengubah kebenaran sistem.

**Triknya:** kita atur agar koefisien salah satu variabel sama besar tapi berlawanan tanda (untuk penjumlahan) atau sama besar dan sama tanda (untuk pengurangan). Dengan begitu, variabel tersebut "saling menghilangkan" saat dioperasikan.

**Penjumlahan vs Pengurangan:**

- **Penjumlahan** dipakai ketika koefisien variabel yang ingin dihilangkan sudah **berlawanan tanda** (misal +3y dan −3y). Jumlahkan kedua persamaan → 3y + (−3y) = 0 → y hilang.
- **Pengurangan** dipakai ketika koefisien variabel yang ingin dihilangkan sudah **sama tanda** (misal +2x dan +2x). Kurangkan persamaan kedua dari pertama → 2x − 2x = 0 → x hilang.

**Strategi Pengalian:**

Ketika koefisien belum sama, kita harus mengalikan salah satu (atau kedua) persamaan dengan bilangan tertentu. Tujuannya: membuat koefisien variabel target menjadi sama atau berlawanan.

Cara praktis: untuk mengeliminasi x, hitung KPK dari kedua koefisien x, lalu kalikan setiap persamaan dengan bilangan yang membuat koefisien x menjadi KPK tersebut.

Misalnya, untuk 3x + 2y = 12 dan 5x − 3y = 1, jika ingin eliminasi x: KPK dari 3 dan 5 adalah 15. Kalikan persamaan 1 dengan 5 dan persamaan 2 dengan 3 → koefisien x menjadi 15 dan 15 → kurangkan (sama tanda).

## Contoh Bertingkat

**Contoh 1 (Mudah): Koefisien Sudah Berlawanan**

Selesaikan SPLDV: 2x + 3y = 13 dan 4x − 3y = 5.

*Pembahasan:*

Koefisien y adalah +3 dan −3 (berlawanan). Jumlahkan langsung:
(2x + 3y) + (4x − 3y) = 13 + 5
6x = 18
x = 3

Substitusikan x = 3 ke persamaan pertama:
2(3) + 3y = 13
6 + 3y = 13
3y = 7
y = 7/3

Jadi solusinya adalah **(x, y) = (3, 7/3)**.

Perhatikan betapa cepatnya! Hanya satu kali penjumlahan, satu variabel langsung lenyap.

---

**Contoh 2 (Menengah): Perlu Pengalian Satu Persamaan**

Selesaikan SPLDV: 2x + 5y = 19 dan 3x + 2y = 12.

*Pembahasan:*

Mau eliminasi x dulu. Koefisien x adalah 2 dan 3 (KPK = 6). Kalikan persamaan 1 dengan 3, persamaan 2 dengan 2:
- 3 × (2x + 5y) = 3 × 19 → 6x + 15y = 57
- 2 × (3x + 2y) = 2 × 12 → 6x + 4y = 24

Sekarang koefisien x sama-sama 6. Kurangkan (sama tanda):
(6x + 15y) − (6x + 4y) = 57 − 24
11y = 33
y = 3

Substitusikan y = 3 ke persamaan awal (pilih yang paling sederhana):
2x + 5(3) = 19
2x + 15 = 19
2x = 4
x = 2

Jadi solusinya adalah **(x, y) = (2, 3)**.

---

**Contoh 3 (Menantang/HOTS): Eliminasi Dua Kali — Menghindari Substitusi**

Selesaikan SPLDV: 5x − 2y = 17 dan 3x + 4y = 5.

*Pembahasan:*

Kita bisa menyelesaikan dengan eliminasi murni tanpa substitusi. Caranya: eliminasi salah satu variabel untuk mendapat nilai variabel lain, lalu eliminasi lagi (dengan cara berbeda) untuk mendapat variabel satunya. Atau eliminasi satu variabel lalu substitusi — tapi di sini kita coba eliminasi dua kali.

**Eliminasi y:** koefisien y adalah −2 dan 4. KPK = 4. Kalikan persamaan 1 dengan 2:
- 2 × (5x − 2y) = 2 × 17 → 10x − 4y = 34
- Persamaan 2 tetap: 3x + 4y = 5

Koefisien y sekarang −4 dan +4 (berlawanan). Jumlahkan:
(10x − 4y) + (3x + 4y) = 34 + 5
13x = 39
x = 3

**Eliminasi x:** koefisien x adalah 5 dan 3. KPK = 15. Kalikan persamaan 1 dengan 3, persamaan 2 dengan 5:
- 3 × (5x − 2y) = 3 × 17 → 15x − 6y = 51
- 5 × (3x + 4y) = 5 × 5 → 15x + 20y = 25

Kurangkan (sama tanda):
(15x − 6y) − (15x + 20y) = 51 − 25
−26y = 26
y = −1

Jadi solusinya adalah **(x, y) = (3, −1)**.

Verifikasi: 5(3) − 2(−1) = 15 + 2 = 17 ✓ ; 3(3) + 4(−1) = 9 − 4 = 5 ✓

## Miskonsepsi Umum

- ❌ **"Eliminasi berarti selalu menjumlahkan."** → ✅ Tidak. Jumlahkan jika koefisien berlawanan tanda; kurangkan jika koefisien sama tanda. Menggunakan operasi yang salah akan menggandakan variabel, bukan menghilangkannya.

- ❌ **"Setelah dikalikan, persamaan jadi berbeda — jadi tidak boleh."** → ✅ Mengalikan kedua ruas persamaan dengan bilangan yang sama tidak mengubah kebenarannya. Persamaan 2x + y = 5 dan 4x + 2y = 10 adalah dua persamaan yang ekuivalen.

- ❌ **"Metode eliminasi selalu lebih cepat dari substitusi."** → ✅ Belum tentu. Jika koefisien besar dan perlu mengalikan kedua persamaan dengan bilangan besar, eliminasi bisa lebih panjang dari substitusi yang cerdas. Pilih metode sesuai situasi.

## Koneksi & Aplikasi

Metode eliminasi adalah cikal bakal dari teknik **operasi baris elementer** (OBE) yang dipakai dalam matriks dan aljabar linear. Di kuliah nanti, kamu akan mengenal metode **Gauss** dan **Gauss-Jordan** yang pada dasarnya adalah eliminasi berskala besar untuk sistem dengan puluhan variabel.

**Aplikasi dunia nyata:**
- **Insinyur sipil**: menghitung gaya pada struktur rangka dengan banyak titik tumpu.
- **Ekonomi**: menganalisis keseimbangan pasar dengan banyak komoditas (model input-output Leontief).
- **Ilmu komputer**: grafika komputer menggunakan eliminasi Gauss untuk transformasi 3D ke 2D.

## Latihan Mandiri

1. Selesaikan dengan eliminasi: x + y = 10 dan x − y = 4.

2. Selesaikan dengan eliminasi: 3x + 2y = 14 dan x + 2y = 6.

3. Selesaikan dengan eliminasi: 4x + 3y = 18 dan 5x − 2y = 11.

4. Jumlah uang Arif dan Budi adalah Rp120.000. Selisih uang mereka adalah Rp20.000 (Arif lebih banyak). Gunakan eliminasi untuk menentukan uang masing-masing.

5. Sebuah SPLDV memiliki koefisien 6x + 4y = 20 dan 9x + 6y = 30. Coba selesaikan dengan eliminasi. Apa yang terjadi? Jelaskan.

## Kunci Jawaban

1. **x + y = 10 dan x − y = 4**
   - Koefisien y berlawanan (+1 dan −1). Jumlahkan: 2x = 14 → x = 7.
   - Substitusi: 7 + y = 10 → y = 3.
   - Solusi: **(7, 3)**.

2. **3x + 2y = 14 dan x + 2y = 6**
   - Koefisien y sama (+2 dan +2). Kurangkan: (3x + 2y) − (x + 2y) = 14 − 6 → 2x = 8 → x = 4.
   - Substitusi: 4 + 2y = 6 → y = 1.
   - Solusi: **(4, 1)**.

3. **4x + 3y = 18 dan 5x − 2y = 11**
   - Eliminasi y: KPK dari 3 dan 2 adalah 6. Kalikan persamaan 1 dengan 2, persamaan 2 dengan 3:
     - 8x + 6y = 36
     - 15x − 6y = 33
   - Koefisien y berlawanan (+6 dan −6). Jumlahkan: 23x = 69 → x = 3.
   - Substitusi: 4(3) + 3y = 18 → 12 + 3y = 18 → y = 2.
   - Solusi: **(3, 2)**.

4. **Uang Arif dan Budi**
   - Misal uang Arif = a, uang Budi = b.
   - a + b = 120, a − b = 20.
   - Jumlahkan: 2a = 140 → a = 70.
   - 70 + b = 120 → b = 50.
   - Jadi Arif Rp70.000, Budi Rp50.000.

5. **6x + 4y = 20 dan 9x + 6y = 30**
   - Kalikan persamaan 1 dengan 3, persamaan 2 dengan 2: 18x + 12y = 60 dan 18x + 12y = 60 → identik.
   - Kedua persamaan sebenarnya sama (persamaan 2 adalah 1,5 kali persamaan 1).
   - Sistem memiliki **tak hingga solusi** (dependent). Semua pasangan yang memenuhi 6x + 4y = 20 adalah solusi.

## Rangkuman

- Metode eliminasi menghilangkan satu variabel dengan menjumlahkan atau mengurangkan kedua persamaan.
- Gunakan **penjumlahan** jika koefisien variabel target **berlawanan tanda**; gunakan **pengurangan** jika **sama tanda**.
- Jika koefisien belum cocok, kalikan persamaan dengan bilangan yang membuat koefisien variabel target menjadi KPK-nya.
- Eliminasi sangat efisien ketika koefisien mudah disamakan atau sudah berlawanan/sama.
- Metode ini menjadi fondasi untuk teknik matriks dan aljabar linear yang dipakai di jenjang lebih tinggi.
