---
source_slug: matematika-turunan-fase-f
label: "Matematika - Turunan (Diferensial) (Fase F) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
# Turunan (Diferensial)

Halo! Pernah kepikiran bagaimana sebuah perusahaan tahu berapa banyak produk yang harus dibuat supaya untungnya maksimal? Atau bagaimana insinyur mendesain kaleng minuman sehingga bahan yang dipakai sesedikit mungkin tapi volumenya tetap besar? Jawabannya ada di bab ini: **Turunan (Diferensial)**.

Turunan adalah salah satu ide paling brilian dalam sejarah matematika — ditemukan secara terpisah oleh Newton dan Leibniz pada abad ke-17. Dengan turunan, kamu bisa mengukur "seberapa cepat sesuatu berubah" di setiap saat. Itulah yang membuat turunan menjadi alat serbaguna: dari menghitung kecepatan sesaat sebuah mobil, memprediksi laju penyebaran penyakit, hingga membuat algoritma kecerdasan buatan yang belajar dari data.

Bab ini memang menantang dan butuh konsentrasi, tapi kamu sudah punya bekal yang cukup: konsep limit, gradien garis, dan fungsi aljabar. Kita akan membangun turunan di atas pondasi itu, langkah demi langkah. Siapkan pensil, kalkulator, dan semangatmu!

## Apa yang Akan Kamu Pelajari

- Apa itu turunan dan bagaimana cara mendefinisikannya dari konsep limit
- Aturan-aturan ringkas untuk menghitung turunan tanpa harus kembali ke definisi setiap saat
- Cara menggunakan aturan perkalian, pembagian, dan aturan rantai untuk fungsi yang lebih kompleks
- Turunan fungsi trigonometri dasar
- Cara menemukan persamaan garis singgung sebuah kurva di suatu titik
- Cara menentukan di mana fungsi naik, turun, atau mencapai titik puncak/lembah
- Cara memakai turunan untuk memecahkan masalah nyata — dari optimasi biaya hingga gerak benda

---

## 1. Apa Itu Turunan? Ide dari Garis yang Makin Rapat

Bayangkan kamu mengendarai mobil dan melirik speedometer: angka yang tertera adalah **kecepatan sesaat** — yaitu seberapa cepat posisimu berubah **tepat di saat itu**, bukan rata-rata kecepatanmu selama perjalanan. Turunan adalah alat matematika yang mengukur hal persis seperti itu: **laju perubahan sesaat**.

Secara geometris, turunan di sebuah titik adalah **gradien garis singgung** kurva di titik tersebut. Untuk memahaminya, mari kita mulai dari cara yang lebih sederhana: gradien tali busur.

Misalnya kamu punya kurva y = f(x). Ambil dua titik di kurva: titik A = (x, f(x)) dan titik B = (x + h, f(x + h)), di mana h adalah jarak horizontal antara keduanya. Garis yang menghubungkan A dan B disebut **tali busur**, dan gradiennya adalah:

$$\text{gradien tali busur} = \frac{f(x + h) - f(x)}{h}$$

Sekarang, bayangkan titik B digeser makin dekat ke A — artinya h makin kecil mendekati 0. Tali busur itu pelan-pelan berubah menjadi **garis singgung**. Gradien garis singgung ini adalah definisi turunan:

$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

Turunan f′(x) dibaca "f aksen x" (atau "f prima x"). Notasi lain yang sering kamu temui adalah y′, dy/dx, atau Df(x) — semuanya berarti hal yang sama.

> **Tahukah kamu?** Notasi dy/dx (baca: "de-y per de-x") pertama kali diperkenalkan oleh Gottfried Wilhelm Leibniz pada tahun 1675. Notasi ini sangat intuitif karena menggambarkan perbandingan perubahan kecil dy terhadap dx. Sementara Isaac Newton memakai titik di atas variabel (ẏ) — notasi yang masih dipakai fisikawan sampai sekarang.

### Contoh Soal 1

Tentukan turunan f(x) = x² menggunakan definisi limit.

**Penyelesaian:**

Substitusikan ke definisi turunan:

$$f'(x) = \lim_{h \to 0} \frac{(x + h)^2 - x^2}{h}$$

Ekspansi pembilang:

$$= \lim_{h \to 0} \frac{x^2 + 2xh + h^2 - x^2}{h} = \lim_{h \to 0} \frac{2xh + h^2}{h}$$

Faktorkan h dari pembilang:

$$= \lim_{h \to 0} \frac{h(2x + h)}{h} = \lim_{h \to 0} (2x + h) = \mathbf{2x}$$

Jadi, turunan dari f(x) = x² adalah f′(x) = 2x. Artinya di titik x = 3 misalnya, gradien kurva y = x² adalah f′(3) = 6.

---

## 2. Aturan Pangkat dan Aturan Konstanta

Menghitung turunan dengan definisi limit setiap kali akan sangat melelahkan. Untungnya, para matematikawan telah merumuskan **aturan-aturan pintas** yang bisa kamu pakai langsung.

**Aturan pangkat:** Jika f(x) = xⁿ, maka f′(x) = n · xⁿ⁻¹.

Polanya sederhana: **turunkan pangkat menjadi koefisien, lalu kurangi pangkatnya satu**.

Contoh:
- f(x) = x⁵ → f′(x) = 5x⁴
- f(x) = x³ → f′(x) = 3x²
- f(x) = x → f′(x) = 1 (karena x = x¹, maka turunannya 1·x⁰ = 1)

**Aturan konstanta:** Jika f(x) = c (bilangan tetap), maka f′(x) = 0.

Masuk akal, karena fungsi konstan tidak berubah sama sekali — laju perubahannya adalah nol.

**Aturan kelipatan konstanta:** Jika f(x) = c · xⁿ, maka f′(x) = c · n · xⁿ⁻¹.

Konstanta di depan "tidak tersentuh" oleh proses diferensiasi.

> **Penting!** Aturan pangkat berlaku untuk semua eksponen nyata, bukan hanya bilangan bulat positif. Misalnya: f(x) = x^(1/2) = √x → f′(x) = (1/2)x^(-1/2) = 1/(2√x). Dan f(x) = x⁻¹ = 1/x → f′(x) = −x⁻² = −1/x².

### Contoh Soal 2

Tentukan turunan dari f(x) = 4x³.

**Penyelesaian:**

Gunakan aturan pangkat dan kelipatan konstanta:

f′(x) = 4 · 3 · x³⁻¹ = **12x²**

Ini berarti di titik x = 2, gradien kurva y = 4x³ adalah f′(2) = 12 · 4 = 48.

---

## 3. Aturan Jumlah dan Selisih

Kabar baiknya: turunan bisa didistribusikan ke setiap suku! Jika f(x) = u(x) ± v(x), maka:

$$f'(x) = u'(x) \pm v'(x)$$

Dengan kata lain, **turunkan setiap suku secara terpisah**, lalu jumlahkan atau kurangi hasilnya. Sifat ini memungkinkan kita menurunkan polinomial dengan mudah, suku per suku.

### Contoh Soal 3

Tentukan turunan dari f(x) = 2x³ − 5x² + 4x − 9.

**Penyelesaian:**

Turunkan setiap suku satu per satu:
- Turunan 2x³ = 6x²
- Turunan −5x² = −10x
- Turunan 4x = 4
- Turunan −9 = 0 (konstanta)

Maka: f′(x) = **6x² − 10x + 4**

> **Tahukah kamu?** Polinomial adalah jenis fungsi yang paling mudah diturunkan berkat aturan jumlah/selisih. Turunan polinomial berderajat n selalu menghasilkan polinomial berderajat n − 1. Jadi turunan polinomial derajat 5 adalah polinomial derajat 4, dan seterusnya.

---

## 4. Aturan Perkalian dan Pembagian

Bagaimana kalau fungsinya berupa **hasil kali** atau **hasil bagi** dua fungsi? Hati-hati — jangan sampai tergoda untuk menurunkan masing-masing lalu mengalikan! Itu keliru. Ada aturan khusus untuk ini.

**Aturan perkalian:** Jika f(x) = u(x) · v(x), maka:

$$f'(x) = u'(x) \cdot v(x) + u(x) \cdot v'(x)$$

Cara mudah mengingatnya: "*turunan yang pertama kali yang kedua, tambah yang pertama kali turunan yang kedua*".

**Aturan pembagian:** Jika f(x) = u(x) / v(x), maka:

$$f'(x) = \frac{u'(x) \cdot v(x) - u(x) \cdot v'(x)}{[v(x)]^2}$$

Cara mudah mengingatnya: "*atas-bawah dikurangi atas-bawah, dibagi bawah kuadrat*" — di mana "atas-bawah" yang pertama berarti turunan atas kali bawah.

> **Penting!** Rumus pembagian menggunakan tanda **kurang** (bukan plus) di pembilang. Ini sering jadi sumber kesalahan. Pastikan selalu turunan pembilang di depan, bukan turunan penyebut.

### Contoh Soal 4

Tentukan turunan dari f(x) = (x² + 1) / (x − 2).

**Penyelesaian:**

Misalkan u = x² + 1 maka u′ = 2x, dan v = x − 2 maka v′ = 1.

Gunakan aturan pembagian:

$$f'(x) = \frac{u' \cdot v - u \cdot v'}{v^2} = \frac{2x \cdot (x - 2) - (x^2 + 1) \cdot 1}{(x - 2)^2}$$

Ekspansi pembilang:

$$= \frac{2x^2 - 4x - x^2 - 1}{(x - 2)^2} = \mathbf{\frac{x^2 - 4x - 1}{(x - 2)^2}}$$

---

## 5. Aturan Rantai

Sekarang kita naik ke level berikutnya: bagaimana menurunkan **fungsi di dalam fungsi** (fungsi komposisi)? Misalnya f(x) = (3x² − 1)⁴ — di sini ada fungsi "kulit luar" (pangkat 4) yang membungkus fungsi "isi dalam" (3x² − 1). Di sinilah **aturan rantai** bekerja.

Jika y = f(u) dan u = g(x), maka:

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$$

Secara praktis untuk y = [g(x)]ⁿ:

$$y' = n \cdot [g(x)]^{n-1} \cdot g'(x)$$

Polanya: **turunkan kulit luar (biarkan isi dalam tetap), lalu kalikan dengan turunan isi dalam**.

Bayangkan seperti mengupas bawang — kamu harus turunkan lapisan demi lapisan dari luar ke dalam.

### Contoh Soal 5

Tentukan turunan dari f(x) = (3x² − 1)⁴.

**Penyelesaian:**

Identifikasi:
- Kulit luar: pangkat 4 → turunannya 4(...)³
- Isi dalam: u = 3x² − 1 → turunannya u′ = 6x

Terapkan aturan rantai:

$$f'(x) = 4 \cdot (3x^2 - 1)^3 \cdot 6x = \mathbf{24x \cdot (3x^2 - 1)^3}$$

> **Tahukah kamu?** Aturan rantai bisa diterapkan berlapis-lapis. Untuk fungsi seperti f(x) = sin((2x + 1)⁵), kamu perlu menerapkan aturan rantai dua kali: sekali untuk fungsi sinus dan sekali lagi untuk pangkat 5 di dalamnya. Semakin banyak "lapisan", semakin panjang rantainya — tapi polanya selalu sama.

---

## 6. Turunan Fungsi Trigonometri

Fungsi trigonometri punya turunan yang elegan dan perlu kamu hafalkan:

- Jika f(x) = **sin x**, maka f′(x) = **cos x**
- Jika f(x) = **cos x**, maka f′(x) = **−sin x** *(perhatikan tanda minus!)*
- Jika f(x) = **tan x**, maka f′(x) = **sec² x**

Satu hal penting: aturan-aturan di atas berlaku ketika x dinyatakan dalam **radian**, bukan derajat.

Digabungkan dengan aturan rantai, kita bisa menurunkan fungsi trigonometri yang lebih kompleks:
- f(x) = sin(g(x)) → f′(x) = cos(g(x)) · g′(x)
- f(x) = cos(g(x)) → f′(x) = −sin(g(x)) · g′(x)

Contoh cepat:
- f(x) = sin(2x) → f′(x) = cos(2x) · 2 = **2cos(2x)**
- f(x) = cos(x²) → f′(x) = −sin(x²) · 2x = **−2x sin(x²)**

> **Penting!** Kenapa turunan cos x bernilai negatif (−sin x), tapi turunan sin x positif (cos x)? Karena fungsi cosinus sedang **menurun** saat sinus sedang naik, dan sebaliknya. Perhatikan grafiknya — keduanya bergerak saling berlawanan fase!

---

## 7. Gradien dan Persamaan Garis Singgung

Ingat kembali: turunan f′(a) adalah **gradien garis singgung** kurva y = f(x) di titik dengan absis x = a. Dengan gradien itu dan titik singgungnya, kita bisa menuliskan persamaan garis singgung menggunakan rumus garis melalui satu titik dengan gradien tertentu:

$$y - f(a) = f'(a) \cdot (x - a)$$

Langkah-langkahnya:
1. Hitung f(a) untuk mendapatkan koordinat titik singgung (a, f(a))
2. Hitung f′(x), lalu substitusikan x = a untuk mendapat gradien m = f′(a)
3. Substitusikan ke rumus di atas dan sederhanakan

### Contoh Soal 6

Tentukan persamaan garis singgung kurva y = x² − 3x di titik dengan x = 2.

**Penyelesaian:**

**Langkah 1 — cari koordinat titik singgung:**

f(2) = (2)² − 3(2) = 4 − 6 = −2

Titik singgung: (2, −2)

**Langkah 2 — cari gradien:**

f′(x) = 2x − 3

m = f′(2) = 2(2) − 3 = 4 − 3 = **1**

**Langkah 3 — tulis persamaan garis:**

y − (−2) = 1 · (x − 2)

y + 2 = x − 2

**y = x − 4**

---

## 8. Fungsi Naik, Turun, dan Titik Stasioner

Salah satu kegunaan turunan yang paling berguna adalah **menganalisis perilaku fungsi** — apakah dia sedang naik, turun, atau di puncak/lembah.

Aturannya:
- Jika **f′(x) > 0** pada suatu selang, fungsi **naik** (nilai fungsi bertambah saat x bertambah)
- Jika **f′(x) < 0** pada suatu selang, fungsi **turun** (nilai fungsi berkurang saat x bertambah)
- Jika **f′(x) = 0**, titik itu disebut **titik stasioner** — grafiknya datar/horizontal di sana

Titik stasioner bisa berupa tiga jenis:
- **Maksimum lokal**: f′ berubah dari positif ke negatif (dari naik ke turun) → puncak bukit
- **Minimum lokal**: f′ berubah dari negatif ke positif (dari turun ke naik) → dasar lembah
- **Titik belok datar**: f′ tidak berganti tanda → bukan puncak maupun lembah

Untuk menentukan jenis titik stasioner, ada dua cara:

**Uji tanda turunan pertama:** amati apakah f′(x) berganti tanda di sekitar titik stasioner.

**Uji turunan kedua:** hitung f″(a) (turunan kedua di titik stasioner):
- f″(a) < 0 → **maksimum** (kurva cekung ke bawah, seperti punggung bukit)
- f″(a) > 0 → **minimum** (kurva cekung ke atas, seperti mangkuk)
- f″(a) = 0 → tidak conclusive, pakai uji tanda

> **Tahukah kamu?** Turunan kedua f″(x) tidak hanya berguna untuk uji titik stasioner — ia juga menggambarkan **kecekungan** (concavity) kurva. Saat f″(x) > 0, kurva melengkung ke atas seperti mangkuk; saat f″(x) < 0, melengkung ke bawah seperti topi. Titik di mana kecekungan berubah disebut **titik belok** (inflection point).

### Contoh Soal 7

Tentukan titik stasioner f(x) = x³ − 3x² dan jenisnya (maksimum/minimum lokal).

**Penyelesaian:**

**Langkah 1 — cari titik stasioner:**

f′(x) = 3x² − 6x = 3x(x − 2)

Titik stasioner saat f′(x) = 0:

3x(x − 2) = 0 → x = 0 atau x = 2

**Langkah 2 — hitung nilai fungsi:**

f(0) = 0³ − 3(0)² = **0** → titik (0, 0)

f(2) = 2³ − 3(2)² = 8 − 12 = **−4** → titik (2, −4)

**Langkah 3 — uji turunan kedua:**

f″(x) = 6x − 6

- f″(0) = 6(0) − 6 = **−6 < 0** → titik (0, 0) adalah **maksimum lokal**
- f″(2) = 6(2) − 6 = **6 > 0** → titik (2, −4) adalah **minimum lokal**

Jadi kurva y = x³ − 3x² naik menuju puncak di (0, 0), lalu turun menuju lembah di (2, −4), lalu naik lagi.

---

## 9. Aplikasi: Nilai Optimum dan Laju Perubahan

Inilah bagian yang paling menarik — tempat turunan bertemu dengan dunia nyata.

### Optimasi

Banyak masalah kehidupan nyata mengharuskan kita mencari nilai **terbesar** atau **terkecil** dari sesuatu: keuntungan maksimum, biaya minimum, volume terbesar dengan bahan paling sedikit. Turunan adalah kuncinya.

**Langkah umum optimasi:**
1. Nyatakan besaran yang ingin dioptimalkan sebagai fungsi satu variabel
2. Turunkan fungsi tersebut
3. Samakan turunan dengan nol dan selesaikan (titik stasioner)
4. Uji apakah titik stasioner itu maksimum atau minimum

### Laju Perubahan dalam Kinematika

Jika posisi sebuah benda pada waktu t dinyatakan sebagai s(t), maka:
- **Kecepatan**: v(t) = s′(t) — laju perubahan posisi terhadap waktu
- **Percepatan**: a(t) = v′(t) = s″(t) — laju perubahan kecepatan terhadap waktu

Benda **berhenti sesaat** ketika v(t) = 0. Benda **bergerak maju** ketika v(t) > 0, dan **bergerak mundur** ketika v(t) < 0.

> **Tahukah kamu?** Konsep turunan sebagai laju perubahan adalah dasar dari **gradient descent** — algoritma yang dipakai untuk melatih jaringan saraf tiruan (neural network) dalam kecerdasan buatan. Algoritma ini "menuruni lereng" fungsi kesalahan menggunakan informasi turunan untuk mencari titik minimum, sama persis seperti yang sedang kamu pelajari di sini!

### Contoh Soal 8

Posisi sebuah benda dinyatakan s(t) = t³ − 6t² + 9t (dalam meter, t dalam detik). Tentukan kecepatan saat t = 1 detik dan waktu-waktu ketika benda berhenti sesaat.

**Penyelesaian:**

**Kecepatan:**

v(t) = s′(t) = 3t² − 12t + 9

Saat t = 1: v(1) = 3(1)² − 12(1) + 9 = 3 − 12 + 9 = **0 m/s**

Ternyata pada t = 1 detik, benda sedang berhenti sesaat!

**Waktu ketika benda berhenti sesaat (v(t) = 0):**

3t² − 12t + 9 = 0

t² − 4t + 3 = 0

(t − 1)(t − 3) = 0

t = 1 detik atau **t = 3 detik**

Jadi benda berhenti sesaat dua kali: pada t = 1 detik dan t = 3 detik.

---

## Ringkasan Rumus

Simpan tabel ini sebagai referensi cepat saat belajar dan mengerjakan soal!

| Konsep | Rumus |
| --- | --- |
| Definisi turunan | f′(x) = lim(h→0) [f(x + h) − f(x)] / h |
| Aturan pangkat | f(x) = xⁿ → f′(x) = n · xⁿ⁻¹ |
| Aturan konstanta | f(x) = c → f′(x) = 0 |
| Kelipatan konstanta | f(x) = c · xⁿ → f′(x) = c · n · xⁿ⁻¹ |
| Jumlah / selisih | (u ± v)′ = u′ ± v′ |
| Aturan perkalian | (u · v)′ = u′ · v + u · v′ |
| Aturan pembagian | (u/v)′ = (u′ · v − u · v′) / v² |
| Aturan rantai | y = f(u), u = g(x) → dy/dx = (dy/du) · (du/dx) |
| Aturan rantai (bentuk praktis) | y = [g(x)]ⁿ → y′ = n · [g(x)]ⁿ⁻¹ · g′(x) |
| Turunan sin x | (sin x)′ = cos x |
| Turunan cos x | (cos x)′ = −sin x |
| Turunan tan x | (tan x)′ = sec² x |
| Gradien garis singgung | m = f′(a) |
| Persamaan garis singgung | y − f(a) = f′(a) · (x − a) |
| Fungsi naik | f′(x) > 0 |
| Fungsi turun | f′(x) < 0 |
| Titik stasioner | f′(x) = 0 |
| Uji turunan kedua — maks | f″(a) < 0 |
| Uji turunan kedua — min | f″(a) > 0 |
| Kecepatan sesaat | v(t) = s′(t) |
| Percepatan sesaat | a(t) = v′(t) = s″(t) |

---

## Rangkuman Singkat

- **Turunan** f′(x) mengukur laju perubahan sesaat fungsi f di titik x — secara geometris, ini adalah gradien garis singgung kurva di titik tersebut.
- Turunan didefinisikan melalui **limit hasil bagi selisih**: f′(x) = lim(h→0) [f(x+h) − f(x)] / h.
- **Aturan pangkat** (f(x) = xⁿ → nxⁿ⁻¹), **aturan konstanta** (f(x) = c → 0), dan **aturan kelipatan konstanta** adalah dasar dari semua perhitungan turunan.
- **Aturan jumlah/selisih** memungkinkan kita menurunkan polinomial suku per suku.
- **Aturan perkalian** (u·v)′ = u′v + uv′ dan **aturan pembagian** (u/v)′ = (u′v − uv′)/v² dipakai saat fungsinya berupa hasil kali atau pembagian dua fungsi.
- **Aturan rantai** dipakai untuk fungsi komposisi: turunkan kulit luar, pertahankan isi dalam, lalu kalikan dengan turunan isi dalam.
- Turunan fungsi trigonometri: (sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = sec² x.
- **Gradien garis singgung** kurva y = f(x) di x = a adalah m = f′(a); persamaan garisnya y − f(a) = f′(a)(x − a).
- Tanda turunan menentukan perilaku fungsi: f′(x) > 0 → naik, f′(x) < 0 → turun, f′(x) = 0 → titik stasioner.
- **Uji turunan kedua**: f″(a) < 0 → maksimum lokal; f″(a) > 0 → minimum lokal.
- Dalam kinematika: **kecepatan** v(t) = s′(t) dan **percepatan** a(t) = s″(t); benda berhenti sesaat saat v(t) = 0.

Selamat belajar! Setiap kali kamu menemukan titik optimal sebuah masalah, menganalisis kecepatan benda, atau bahkan mendengar tentang kecerdasan buatan yang belajar dari data — ingatlah bahwa di baliknya ada turunan yang baru saja kamu kuasai.
