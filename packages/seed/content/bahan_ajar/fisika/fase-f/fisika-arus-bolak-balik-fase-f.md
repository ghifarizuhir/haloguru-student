---
source_slug: fisika-arus-bolak-balik-fase-f
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Arus Bolak-Balik (AC)

Halo! Pernahkah kamu memperhatikan tulisan "220 V" pada stopkontak di rumah? Atau bertanya-tanya bagaimana radio bisa memilih satu stasiun saja di antara puluhan siaran? Jawaban dari pertanyaan-pertanyaan itu ada di bab ini: **Arus Bolak-Balik (AC)**.

Bab ini memang menantang karena banyak hitungan, tetapi tenang saja — kita akan mengupasnya pelan-pelan, lengkap dengan contoh dari kehidupan sehari-hari. Siapkan kalkulator dan semangatmu!

## Apa yang Akan Kamu Pelajari

- Apa itu arus bolak-balik dan kenapa bentuknya seperti gelombang
- Beda nilai maksimum, efektif, dan rata-rata
- Bagaimana resistor, induktor, dan kapasitor bereaksi terhadap arus AC
- Cara menghitung impedansi rangkaian RLC
- Rahasia resonansi (kunci kerja radio!)
- Daya dan faktor daya pada listrik AC

---

## 1. Apa Itu Arus Bolak-Balik?

**Arus bolak-balik (AC, *alternating current*)** adalah arus listrik yang besar dan arahnya **berubah-ubah secara berulang** terhadap waktu. Ini berbeda dengan **arus searah (DC, *direct current*)** seperti pada baterai, yang nilainya tetap dan arahnya selalu sama.

Bayangkan begini: arus DC seperti air sungai yang mengalir tenang ke satu arah. Sedangkan arus AC seperti air laut yang ombaknya bolak-balik maju-mundur ke pantai. Nilainya naik-turun, arahnya berbalik berulang kali.

Kenapa bentuknya seperti gelombang? Karena listrik AC dihasilkan oleh **generator** yang memutar kumparan kawat di dalam medan magnet. Putaran yang berulang inilah yang menghasilkan tegangan berbentuk **sinusoidal** (mengikuti pola fungsi sinus).

### Persamaan Sinusoidal

Tegangan dan arus AC dituliskan dengan persamaan:

- Tegangan: **v = V_maks · sin(ω·t)**
- Arus: **i = I_maks · sin(ω·t)**

Arti tiap simbol:

- **V_maks, I_maks** = nilai puncak (paling tinggi) tegangan dan arus
- **ω** (omega) = frekuensi sudut, satuannya rad/s, dengan ω = 2π·f
- **f** = frekuensi (Hz) = berapa kali gelombang berulang dalam 1 detik
- **T** = periode (s) = waktu untuk satu gelombang penuh, dengan f = 1/T

> **Tahukah kamu?** Listrik PLN di Indonesia punya frekuensi f = 50 Hz. Artinya dalam satu detik, gelombang berulang 50 kali, dan arah arus berbalik sebanyak 100 kali! Karena begitu cepat, kita tidak menyadarinya — lampu tetap terlihat menyala terus.

---

## 2. Nilai Maksimum, Efektif, dan Rata-rata

Karena nilai arus AC terus berubah setiap saat, kita butuh cara untuk menyebut "nilai khasnya". Ada tiga macam:

**Nilai maksimum (V_maks, I_maks)**
Ini adalah nilai puncak — titik tertinggi gelombang.

**Nilai efektif (rms = *root mean square*)**
Ini adalah nilai AC yang memberikan **efek panas yang sama** seperti tegangan/arus DC pada hambatan yang sama. Inilah nilai yang ditunjukkan voltmeter atau amperemeter AC. Jadi kalau kamu mengukur listrik rumah dan dapat angka 220 V, itu adalah nilai efektif.

**Nilai rata-rata**
Rata-rata nilai gelombang selama setengah periode.

### Rumus Hubungannya

Nilai efektif dan maksimum:

- **V_ef = V_maks / √2 ≈ 0,707 · V_maks**
- **I_ef = I_maks / √2 ≈ 0,707 · I_maks**

Nilai rata-rata (setengah periode) dan maksimum:

- **V_rata = (2 · V_maks) / π ≈ 0,637 · V_maks**
- **I_rata = (2 · I_maks) / π ≈ 0,637 · I_maks**

> **Penting banget!** Tegangan PLN "220 V" itu adalah nilai **efektif**, bukan nilai maksimum. Nilai maksimum sebenarnya jauh lebih tinggi:
> V_maks = 220 · √2 ≈ **311 V**
> Inilah jawaban dari pertanyaan "kenapa tertulis 220 V padahal puncaknya bisa lebih dari 300 V?"

Kenapa nilai efektif lebih kecil dari maksimum? Karena gelombang AC tidak selalu berada di puncaknya — sebagian besar waktu nilainya di bawah puncak, bahkan sempat nol. Jadi "rata-rata efeknya" lebih kecil daripada nilai puncak.

### Contoh Soal 1

Sebuah sumber AC memiliki persamaan v = 311·sin(100π·t) volt. Tentukan nilai maksimum, nilai efektif, frekuensi sudut, dan frekuensinya.

**Penyelesaian:**
Bandingkan dengan bentuk umum v = V_maks · sin(ω·t):

- V_maks = **311 V**
- V_ef = V_maks/√2 = 311/1,414 ≈ **220 V**
- ω = **100π rad/s**
- f = ω/(2π) = 100π/(2π) = **50 Hz**

Lihat? Ini persis nilai listrik PLN di rumahmu!

---

## 3. Resistor pada Rangkaian AC

Sekarang kita lihat bagaimana tiga komponen utama bereaksi terhadap arus AC. Yang pertama: **resistor**.

Pada resistor murni, tegangan dan arus **sefase** — artinya beda fasenya 0°. Keduanya naik dan turun bersamaan, mencapai puncak di saat yang sama, dan nol di saat yang sama juga. Mereka kompak seperti dua teman yang berjalan beriringan.

Berlaku Hukum Ohm seperti biasa:

- **V_R = I · R**

Yang menarik: hambatan R **tidak bergantung pada frekuensi**. Berapa pun frekuensi sumbernya, nilai R tetap sama. Daya pada resistor selalu berubah menjadi panas (itulah cara kerja setrika dan pemanas air).

---

## 4. Induktor pada Rangkaian AC

Komponen kedua: **induktor** (kumparan kawat).

Pada induktor murni, tegangan **mendahului** arus sebesar 90°. Artinya arus selalu "terlambat" dibanding tegangan. Kenapa? Karena induktor melawan setiap perubahan arus — ia seperti orang yang lambat bereaksi terhadap perintah.

Perlawanan induktor terhadap arus AC disebut **reaktansi induktif (X_L)**:

- **X_L = ω·L = 2π·f·L**

dengan L = induktansi (satuan henry, H).

Ciri penting: reaktansi induktif **sebanding dengan frekuensi**. Makin tinggi frekuensi, makin besar X_L (makin sulit arus mengalir). Tegangan pada induktor: V_L = I · X_L.

### Contoh Soal 2

Sebuah induktor dengan induktansi 0,5 H dihubungkan ke sumber AC berfrekuensi sudut ω = 100 rad/s. Hitung reaktansi induktifnya, lalu tentukan arus efektif bila tegangan efektif sumber 100 V.

**Penyelesaian:**
- X_L = ω·L = 100 · 0,5 = **50 Ω**
- I_ef = V_ef / X_L = 100/50 = **2 A**

---

## 5. Kapasitor pada Rangkaian AC

Komponen ketiga: **kapasitor** (dua keping penyimpan muatan).

Kapasitor adalah kebalikan dari induktor. Di sini, arus **mendahului** tegangan sebesar 90° (tegangannya yang terlambat). 

Perlawanan kapasitor terhadap arus AC disebut **reaktansi kapasitif (X_C)**:

- **X_C = 1 / (ω·C) = 1 / (2π·f·C)**

dengan C = kapasitansi (satuan farad, F).

Ciri penting: reaktansi kapasitif **berbanding terbalik dengan frekuensi**. Makin tinggi frekuensi, makin **kecil** X_C (makin mudah arus mengalir) — kebalikan dari induktor! Tegangan pada kapasitor: V_C = I · X_C.

### Contoh Soal 3

Sebuah kapasitor 50 μF (= 50 × 10⁻⁶ F) dihubungkan ke sumber AC dengan ω = 200 rad/s. Hitung reaktansi kapasitifnya.

**Penyelesaian:**
- X_C = 1/(ω·C) = 1 / (200 · 50 × 10⁻⁶) = 1 / 0,01 = **100 Ω**

### Ringkas: Beda Tiga Komponen

| Komponen | Beda fase V vs I | Pengaruh frekuensi |
| --- | --- | --- |
| Resistor (R) | Sefase (0°) | Tidak terpengaruh |
| Induktor (L) | V mendahului I 90° | Frekuensi naik → X_L naik |
| Kapasitor (C) | I mendahului V 90° | Frekuensi naik → X_C turun |

---

## 6. Rangkaian Seri RLC dan Impedansi

Apa yang terjadi kalau resistor, induktor, dan kapasitor kita rangkai **seri** ke sumber AC?

Karena seri, arus yang mengalir **sama** di setiap komponen. Tetapi tegangannya berbeda fase: V_L mendahului dan V_C tertinggal — keduanya saling berlawanan sehingga saling mengurangi.

Hambatan total gabungan ketiganya disebut **impedansi (Z)**:

- **Z = √(R² + (X_L − X_C)²)**

Tegangan total: V = I · Z. Beda fase antara tegangan dan arus:

- **tan φ = (X_L − X_C) / R**

Sifat rangkaian tergantung mana yang lebih besar:

- Jika **X_L > X_C** → rangkaian bersifat **induktif** (tegangan mendahului arus)
- Jika **X_L < X_C** → rangkaian bersifat **kapasitif** (arus mendahului tegangan)
- Jika **X_L = X_C** → rangkaian **resonansi** (bersifat resistif murni)

> **Tips menghitung Z:** rumusnya mirip mencari sisi miring segitiga siku-siku (Teorema Pythagoras)! Sisi tegaknya (X_L − X_C), sisi datarnya R, dan sisi miringnya Z. Kalau kamu ingat Pythagoras, kamu ingat impedansi.

### Contoh Soal 4

Rangkaian seri RLC memiliki R = 30 Ω, X_L = 80 Ω, dan X_C = 40 Ω. Sumber AC bertegangan efektif 200 V. Hitung impedansi, arus efektif, dan beda fasenya.

**Penyelesaian:**
- Z = √(R² + (X_L − X_C)²) = √(30² + (80 − 40)²) = √(900 + 1600) = √2500 = **50 Ω**
- I_ef = V_ef / Z = 200/50 = **4 A**
- tan φ = (X_L − X_C)/R = (80 − 40)/30 = 40/30 = 1,33 → φ ≈ **53°**

Karena X_L > X_C, rangkaian ini bersifat **induktif**.

---

## 7. Resonansi: Rahasia Radio

Inilah bagian yang paling seru. **Resonansi** terjadi ketika reaktansi induktif sama persis dengan reaktansi kapasitif (**X_L = X_C**).

Pada keadaan resonansi, hal-hal istimewa terjadi:

- Impedansi menjadi **minimum** dan sama dengan hambatan saja: Z = R
- Arus mencapai nilai **maksimum**
- Tegangan dan arus kembali **sefase** (φ = 0)

Frekuensi saat resonansi terjadi disebut **frekuensi resonansi**, diperoleh dari syarat X_L = X_C, yaitu ω·L = 1/(ω·C):

- **ω_r = 1 / √(L·C)**
- **f_r = 1 / (2π·√(L·C))**

### Kenapa Radio Bisa Memilih Stasiun?

Ingat pertanyaan di awal bab? Jawabannya ada di sini! Di dalam radio terdapat rangkaian RLC dengan **kapasitor variabel** (bisa diubah-ubah). Saat kamu memutar tombol tuning, kamu mengubah nilai C, sehingga frekuensi resonansi rangkaian berubah.

Ketika frekuensi resonansi radio **cocok** dengan frekuensi siaran sebuah stasiun, arus pada frekuensi itu menjadi maksimum — sinyal stasiun itu "diperkuat" dan kita dengar dengan jelas. Stasiun lain yang frekuensinya tidak cocok, sinyalnya lemah dan teredam. Cerdas, ya?

### Contoh Soal 5

Rangkaian seri RLC memiliki L = 0,5 H dan C = 2 μF (= 2 × 10⁻⁶ F). Hitung frekuensi resonansinya (π ≈ 3,14).

**Penyelesaian:**
- √(L·C) = √(0,5 · 2 × 10⁻⁶) = √(1 × 10⁻⁶) = 1 × 10⁻³ s
- f_r = 1 / (2π·√(L·C)) = 1 / (2 · 3,14 · 1 × 10⁻³) = 1 / (6,28 × 10⁻³) ≈ **159 Hz**

---

## 8. Daya dan Faktor Daya

Pada rangkaian AC ada hal menarik soal daya. Ternyata **hanya resistor** yang benar-benar memakai energi (mengubahnya jadi panas). Induktor dan kapasitor hanya menyimpan lalu melepas energi bergantian — mereka tidak "menghabiskan" energi.

Karena itu kita kenal beberapa jenis daya:

- **Daya nyata (P)** = daya yang benar-benar terpakai:
  **P = V_ef · I_ef · cos φ**  (satuan watt, W)
- **Daya semu (S)** = daya total yang seolah-olah dipakai:
  **S = V_ef · I_ef**  (satuan VA)
- **Faktor daya** = perbandingan keduanya:
  **cos φ = R / Z**

Faktor daya menunjukkan seberapa **efisien** daya digunakan. Kalau cos φ = 1, berarti seluruh daya benar-benar terpakai (terjadi pada rangkaian resistif murni atau saat resonansi). Kalau cos φ kecil, banyak daya yang "terbuang" bolak-balik.

> **Di dunia nyata:** Pabrik-pabrik sering memasang kapasitor besar untuk memperbaiki faktor daya yang rendah. Dengan faktor daya yang lebih baik, penggunaan listrik jadi lebih hemat dan tagihan lebih murah.

### Contoh Soal 6

Sebuah rangkaian AC memiliki impedansi 50 Ω, hambatan 30 Ω, dan tegangan efektif 100 V. Hitung arus efektif, faktor daya, dan daya disipasinya.

**Penyelesaian:**
- I_ef = V_ef / Z = 100/50 = **2 A**
- cos φ = R/Z = 30/50 = **0,6**
- P = V_ef · I_ef · cos φ = 100 · 2 · 0,6 = **120 W**

---

## 9. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Tegangan/arus sinusoidal | v = V_maks·sin(ω·t) ; i = I_maks·sin(ω·t) |
| Frekuensi sudut | ω = 2π·f = 2π/T |
| Nilai efektif (rms) | V_ef = V_maks/√2 ; I_ef = I_maks/√2 |
| Nilai rata-rata | V_rata = 2·V_maks/π |
| Reaktansi induktif | X_L = ω·L = 2π·f·L |
| Reaktansi kapasitif | X_C = 1/(ω·C) = 1/(2π·f·C) |
| Impedansi seri RLC | Z = √(R² + (X_L − X_C)²) |
| Beda fase | tan φ = (X_L − X_C)/R |
| Frekuensi resonansi | f_r = 1/(2π·√(L·C)) |
| Daya nyata | P = V_ef·I_ef·cos φ |
| Faktor daya | cos φ = R/Z |

---

## Rangkuman Singkat

- **Arus AC** berubah besar dan arahnya secara periodik, berbentuk sinusoidal.
- **Nilai efektif** (yang terbaca alat ukur) = V_maks/√2. Listrik PLN 220 V adalah nilai efektif; puncaknya ≈ 311 V.
- **Resistor**: V dan I sefase. **Induktor**: V mendahului I 90°, X_L naik bila frekuensi naik. **Kapasitor**: I mendahului V 90°, X_C turun bila frekuensi naik.
- **Impedansi** Z = √(R² + (X_L − X_C)²) — mirip Teorema Pythagoras.
- **Resonansi** (X_L = X_C): Z minimum, arus maksimum — kunci kerja tuner radio.
- **Faktor daya** cos φ = R/Z menunjukkan efisiensi penggunaan daya.

Selamat belajar! Setiap kali kamu menyalakan lampu, mengisi daya ponsel, atau mendengar radio — ingatlah bahwa di baliknya bekerja arus bolak-balik yang baru saja kamu pelajari.
