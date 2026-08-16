---
source_slug: fisika-listrik-statis-fase-f
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Listrik Statis (Elektrostatika)

Pernahkah kamu menggosok penggaris plastik ke rambut, lalu mendekatkannya ke
potongan kertas kecil? Kertasnya seketika tertarik dan menempel. Atau saat melepas
sweater di ruang gelap, terlihat percikan kecil dan terdengar bunyi "kresek". Itu
semua adalah gejala **listrik statis** — listrik yang muatannya "diam" pada suatu
benda, bukan mengalir seperti pada baterai.

Di bab ini kita akan belajar mengapa benda bisa bermuatan, bagaimana muatan saling
menarik dan menolak, lalu menghitungnya dengan rumus. Kita juga akan mengenal medan
listrik, potensial listrik, dan kapasitor — komponen yang menyimpan muatan di hampir
semua perangkat elektronik yang kamu pakai sehari-hari.

Siapkan alat hitungmu, karena fisika ini banyak melibatkan angka. Tapi tenang, kita
akan kerjakan langkah demi langkah.

---

## 1. Muatan Listrik dan Interaksinya

Semua benda tersusun dari atom. Setiap atom punya **inti bermuatan positif** (di
dalamnya ada proton) dan **elektron bermuatan negatif** yang bergerak mengelilinginya.
Dalam keadaan normal, jumlah muatan positif dan negatif seimbang, sehingga benda
bersifat netral (tidak bermuatan).

Lalu bagaimana benda bisa bermuatan? Kuncinya ada pada **perpindahan elektron**:

- Benda yang **kehilangan** elektron → kelebihan muatan positif → menjadi **positif**.
- Benda yang **menerima** elektron → kelebihan muatan negatif → menjadi **negatif**.

Perhatikan: yang berpindah selalu elektron, bukan proton. Proton terkunci di inti
atom dan tidak mudah lepas.

### Aturan tarik-menarik dan tolak-menolak

Ada satu aturan sederhana yang harus kamu hafal:

- Muatan **sejenis tolak-menolak** (positif dengan positif, negatif dengan negatif).
- Muatan **tak sejenis tarik-menarik** (positif dengan negatif).

Analoginya seperti magnet: kutub yang sama saling menolak, kutub berbeda saling
menarik. Inilah sebabnya potongan kertas (yang muatannya tertata ulang) tertarik ke
penggaris yang sudah digosok.

### Satuan dan cara memberi muatan

Satuan muatan dalam SI adalah **coulomb (C)**. Muatan sekecil-kecilnya yang bisa
dimiliki sebuah partikel adalah **muatan elementer**, yaitu muatan satu elektron atau
satu proton:

e = 1,6 × 10⁻¹⁹ C

Angka ini sangat kecil — artinya 1 coulomb itu setara dengan muatan miliaran triliun
elektron. Karena itu dalam soal kita sering memakai satuan mikrocoulomb (μC), di mana
1 μC = 10⁻⁶ C.

Ada tiga cara membuat benda bermuatan:

1. **Penggosokan (gesekan)** — seperti penggaris digosok ke rambut.
2. **Konduksi (kontak langsung)** — benda bermuatan menyentuh benda netral.
3. **Induksi (didekatkan tanpa menyentuh)** — kehadiran benda bermuatan membuat muatan
   pada benda lain tertata ulang.

### Konduktor vs isolator

Ada dua jenis bahan yang penting dibedakan:

- **Konduktor** (contoh: logam) mudah menghantarkan muatan karena punya banyak
  **elektron bebas** yang gampang bergerak.
- **Isolator** (contoh: plastik, kaca, karet) sulit menghantarkan muatan karena
  elektronnya terikat erat.

Satu fakta menarik: pada konduktor bermuatan yang sudah setimbang, semua muatan
berlebih berkumpul di **permukaan**, dan medan listrik di bagian dalamnya **nol**.
Konsep ini akan kembali muncul nanti di Hukum Gauss.

---

## 2. Hukum Coulomb

Sekarang kita ubah "tarik-menarik dan tolak-menolak" menjadi angka. Seberapa besar
sih gaya antara dua muatan?

Ilmuwan bernama Charles Coulomb menemukan bahwa **gaya** antara dua muatan titik:

- semakin **besar** jika muatannya makin besar, dan
- semakin **kecil dengan cepat** jika jaraknya makin jauh (berbanding terbalik dengan
  kuadrat jarak).

Rumusnya:

F = k · q₁ · q₂ / r²

dengan:

- F = gaya Coulomb (newton, N)
- k = konstanta Coulomb = 9 × 10⁹ N·m²/C²
- q₁, q₂ = besar masing-masing muatan (C)
- r = jarak antar muatan (m)

Perhatikan bagian **r²** di penyebut. Karena jaraknya dikuadratkan, kalau jarak
dijadikan 2 kali lipat, gayanya bukan setengah — tapi menjadi seperempat (1/2² = 1/4)!
Inilah jawaban mengapa gaya Coulomb melemah sangat cepat saat jarak diperbesar.

Arah gayanya mengikuti aturan tadi: **tarik-menarik** kalau muatan tak sejenis,
**tolak-menolak** kalau sejenis.

Kalau ada satu muatan yang dikepung beberapa muatan sekaligus, kita hitung gaya dari
tiap muatan satu per satu, lalu jumlahkan **sebagai vektor** (memperhatikan arah).
Ini disebut **prinsip superposisi**.

### Contoh Soal 1

Dua muatan q₁ = +4 μC dan q₂ = +9 μC terpisah sejauh 30 cm. Tentukan besar gaya
Coulomb di antara keduanya (k = 9 × 10⁹ N·m²/C²).

**Langkah 1 — tulis data dan ubah ke satuan SI:**
q₁ = 4 × 10⁻⁶ C
q₂ = 9 × 10⁻⁶ C
r = 30 cm = 0,3 m

**Langkah 2 — masukkan ke rumus:**
F = k · q₁ · q₂ / r²
F = (9 × 10⁹ · 4 × 10⁻⁶ · 9 × 10⁻⁶) / (0,3)²

**Langkah 3 — hitung:**
F = (9 × 10⁹ · 36 × 10⁻¹²) / 0,09
F = (324 × 10⁻³) / 0,09
F = **3,6 N**

Karena kedua muatan positif (sejenis), gayanya **tolak-menolak**.

---

## 3. Medan Listrik dan Garis Gaya

Sekarang bayangkan: bagaimana muatan bisa "merasakan" muatan lain dari jarak jauh
tanpa bersentuhan? Jawabannya adalah **medan listrik** — daerah di sekitar muatan
yang masih dipengaruhi gaya listrik. Setiap muatan menciptakan medan di sekelilingnya,
seperti aroma yang menyebar dari sumbernya.

Kuat medan listrik (E) didefinisikan sebagai gaya yang dialami tiap satuan muatan uji:

E = F / q  (satuan N/C)

Kuat medan oleh sebuah muatan titik q pada jarak r:

E = k · q / r²

Perhatikan, rumus ini mirip Hukum Coulomb tapi hanya melibatkan satu muatan saja
(sumber medannya). Sama seperti gaya Coulomb, medan juga melemah dengan kuadrat jarak.

### Arah medan dan garis gaya

Medan listrik adalah besaran **vektor**, jadi punya arah. Aturannya:

- Medan **menjauhi** muatan positif (seolah memancar keluar).
- Medan **menuju** muatan negatif (seolah tersedot masuk).

Untuk menggambarkan medan, kita pakai **garis-garis gaya** (garis medan):

- Garis keluar dari muatan positif, masuk ke muatan negatif.
- Garis tidak pernah saling berpotongan.
- Makin **rapat** garisnya, makin **kuat** medannya di daerah itu.

### Contoh Soal 2

Tentukan kuat medan listrik pada titik berjarak 20 cm dari muatan +8 μC
(k = 9 × 10⁹ N·m²/C²).

**Data:**
q = 8 × 10⁻⁶ C
r = 20 cm = 0,2 m

**Hitung:**
E = k · q / r² = (9 × 10⁹ · 8 × 10⁻⁶) / (0,2)²
E = (72 × 10³) / 0,04
E = **1,8 × 10⁶ N/C**

Arahnya **menjauhi** muatan, karena muatannya positif.

---

## 4. Fluks Listrik dan Hukum Gauss

**Fluks listrik** (Φ) adalah cara kita menghitung berapa banyak garis gaya yang
"menembus" suatu permukaan. Bayangkan garis-garis medan seperti tetesan hujan, dan
fluks adalah berapa banyak yang masuk melewati sebuah jendela.

Kalau medan E menembus permukaan seluas A secara **tegak lurus**:

Φ = E · A  (satuan N·m²/C)

Kalau medannya miring membentuk sudut θ terhadap garis tegak lurus permukaan (garis
normal), kita kalikan dengan cos θ:

Φ = E · A · cos θ

### Hukum Gauss

**Hukum Gauss** menyatakan: total fluks yang menembus suatu **permukaan tertutup**
sebanding dengan jumlah muatan total di dalamnya.

Φ = Σq / ε₀

dengan ε₀ (permitivitas ruang hampa) = 8,85 × 10⁻¹² C²/(N·m²). Lambang Σq berarti
"jumlahkan semua muatan di dalam permukaan".

Hukum ini sangat membantu untuk menghitung medan pada benda bersimetri (bola,
silinder, keping sejajar). Konsekuensi pentingnya: medan listrik **di dalam konduktor**
yang setimbang bernilai **nol**, sehingga semua muatan berlebih berada di permukaannya
— persis seperti yang sudah disinggung di bagian 1.

---

## 5. Potensial Listrik dan Energi Potensial

Kalau medan listrik berkaitan dengan **gaya**, maka potensial listrik berkaitan
dengan **energi**.

**Potensial listrik** (V) di suatu titik adalah energi potensial yang dimiliki tiap
satuan muatan. Oleh sebuah muatan titik q pada jarak r:

V = k · q / r  (satuan volt, V)

Perhatikan bedanya dengan medan: di sini penyebutnya **r** (bukan r²). Dan yang lebih
penting, potensial adalah besaran **skalar** (tidak punya arah). Jadi kalau ada
beberapa muatan, potensialnya cukup **dijumlahkan biasa** (aljabar), asal tanda muatan
positif/negatif tetap diperhatikan. Ini jauh lebih mudah daripada menjumlahkan vektor!

### Energi potensial dan beda potensial

**Energi potensial listrik** dua muatan yang berjarak r:

E_p = k · q₁ · q₂ / r

**Beda potensial** (V) antara dua titik adalah usaha (W) yang diperlukan untuk
memindahkan muatan q dari satu titik ke titik lain:

V = W / q   sehingga   W = q · V

Untuk medan listrik yang **seragam** (misalnya di antara dua keping sejajar) sejauh d,
ada hubungan praktis antara medan dan beda potensial:

E = V / d

Dari sini terlihat satuan N/C ternyata sama dengan V/m. Dua cara menyatakan hal yang
sama.

---

## 6. Kapasitor

**Kapasitor** adalah komponen yang berfungsi **menyimpan muatan dan energi listrik**.
Komponen ini ada di hampir semua alat elektronik — dari flash kamera, power supply,
sampai layar sentuh HP-mu.

Bentuk dasarnya: dua keping konduktor yang dipisahkan oleh bahan isolator yang disebut
**dielektrik**.

**Kapasitansi** (C) mengukur seberapa banyak muatan yang bisa disimpan kapasitor pada
beda potensial tertentu:

C = Q / V  (satuan farad, F)

Untuk kapasitor **keping sejajar**:

C = ε₀ · A / d

dengan A = luas keping dan d = jarak antar keping. Artinya:

- Makin **luas** keping → kapasitansi makin **besar**.
- Makin **dekat** jarak keping → kapasitansi makin **besar**.
- Menyisipkan bahan dielektrik memperbesar C sebesar faktor εᵣ (permitivitas relatif).

### Susunan kapasitor

Kapasitor bisa disusun dengan dua cara, dan rumusnya justru "terbalik" dibanding
resistor — perhatikan baik-baik:

**Seri** (disambung berderet):
- Muatan tiap kapasitor **sama**.
- Kapasitansi pengganti menjadi lebih **kecil**.

1/C_total = 1/C₁ + 1/C₂ + 1/C₃ + …

**Paralel** (disambung berdampingan):
- Beda potensial tiap kapasitor **sama**.
- Kapasitansi tinggal **dijumlahkan**.

C_total = C₁ + C₂ + C₃ + …

### Energi tersimpan

Energi yang disimpan kapasitor bisa dihitung dengan tiga rumus yang setara (pilih yang
datanya paling lengkap):

W = ½ · C · V² = ½ · Q · V = Q² / (2·C)

### Contoh Soal 3 (Paralel)

Tiga kapasitor C₁ = 2 μF, C₂ = 3 μF, dan C₃ = 6 μF disusun **paralel** lalu
dihubungkan ke beda potensial 12 V. Hitung kapasitansi pengganti, muatan total, dan
energi yang tersimpan.

**Kapasitansi pengganti (paralel → dijumlahkan):**
C_total = C₁ + C₂ + C₃ = 2 + 3 + 6 = **11 μF**

**Muatan total:**
Q = C_total · V = 11 × 10⁻⁶ · 12 = **1,32 × 10⁻⁴ C** (atau 132 μC)

**Energi tersimpan:**
W = ½ · C · V² = ½ · 11 × 10⁻⁶ · (12)²
W = ½ · 11 × 10⁻⁶ · 144 ≈ **7,92 × 10⁻⁴ J**

### Contoh Soal 4 (Seri)

Dua kapasitor C₁ = 4 μF dan C₂ = 12 μF disusun **seri** pada tegangan 24 V. Hitung
kapasitansi pengganti dan muatan pada tiap kapasitor.

**Kapasitansi pengganti (seri → pakai kebalikan):**
1/C_total = 1/4 + 1/12 = 3/12 + 1/12 = 4/12
C_total = 12/4 = **3 μF**

**Muatan tiap kapasitor** (pada seri, muatannya sama dengan muatan total):
Q = C_total · V = 3 × 10⁻⁶ · 24 = **7,2 × 10⁻⁵ C** (72 μC pada tiap kapasitor)

---

## 7. Ringkasan Rumus

Simpan tabel ini untuk belajar cepat menjelang ulangan:

| Konsep | Rumus |
| --- | --- |
| Gaya Coulomb | F = k·q₁·q₂ / r² |
| Kuat medan listrik | E = F/q = k·q / r² |
| Fluks listrik | Φ = E·A·cos θ |
| Hukum Gauss | Φ = Σq / ε₀ |
| Potensial listrik | V = k·q / r |
| Energi potensial | E_p = k·q₁·q₂ / r |
| Beda potensial & medan | V = W/q ; E = V/d |
| Kapasitansi | C = Q/V ; C = ε₀·A/d |
| Kapasitor seri | 1/C = 1/C₁ + 1/C₂ + … |
| Kapasitor paralel | C = C₁ + C₂ + … |
| Energi kapasitor | W = ½·C·V² = ½·Q·V = Q²/(2C) |

Konstanta penting: k = 9 × 10⁹ N·m²/C², e = 1,6 × 10⁻¹⁹ C,
ε₀ = 8,85 × 10⁻¹² C²/(N·m²).

---

## Rangkuman Singkat

- Benda bermuatan karena **perpindahan elektron**; sejenis tolak-menolak, tak sejenis
  tarik-menarik.
- **Hukum Coulomb** (F = k·q₁·q₂/r²) menghitung gaya antar muatan — gaya melemah dengan
  **kuadrat jarak**.
- **Medan listrik** (E = k·q/r²) adalah besaran vektor; arahnya menjauhi muatan positif,
  menuju muatan negatif. Digambarkan dengan garis gaya.
- **Fluks dan Hukum Gauss** menghubungkan medan dengan muatan dalam permukaan tertutup.
- **Potensial listrik** (V = k·q/r) adalah besaran skalar, cukup dijumlahkan aljabar.
- **Kapasitor** menyimpan muatan; ingat rumus seri (kebalikan) dan paralel (dijumlahkan)
  yang berkebalikan dengan resistor.

Listrik statis ini adalah fondasi untuk bab berikutnya: Listrik Dinamis dan rangkaian
arus searah. Kuasai dulu konsep muatan, medan, dan potensial di sini, maka bab
selanjutnya akan terasa jauh lebih mudah. Selamat belajar!
