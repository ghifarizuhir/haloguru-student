---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---
# Dinamika Rotasi dan Kesetimbangan Benda Tegar

Halo! Pernahkah kamu memperhatikan mengapa gagang pintu selalu dipasang jauh dari engselnya? Atau kenapa pesenam tiba-tiba berputar lebih cepat saat merapatkan tangan ke tubuhnya? Semua itu bisa dijelaskan dengan ilmu yang akan kita pelajari di bab ini: **dinamika rotasi** dan **kesetimbangan benda tegar**.

Sampai sekarang, kamu sudah belajar bagaimana gaya membuat benda bergerak lurus (Hukum Newton). Sekarang kita perluas: bagaimana gaya bisa membuat benda **berputar**, dan apa syaratnya supaya sebuah benda tetap **diam dan stabil** meski banyak gaya bekerja padanya. Yuk kita mulai!

---

## 1. Torsi (Momen Gaya): Penyebab Benda Berputar

Kalau gaya (F) adalah penyebab benda bergerak lurus, maka **torsi** (lambang τ, dibaca "tau") adalah penyebab benda **berputar** terhadap suatu poros. Torsi disebut juga **momen gaya**.

Besar torsi tidak hanya bergantung pada besar gaya, tapi juga pada **seberapa jauh** gaya itu bekerja dari poros, dan **arah** gaya tersebut. Rumusnya:

τ = F · d = F · r · sin θ

dengan:
- F = besar gaya (satuan N / newton)
- r = jarak titik kerja gaya ke poros (m)
- θ = sudut antara arah gaya dan lengan r
- d = r · sin θ = **lengan gaya**, yaitu jarak tegak lurus dari poros ke garis kerja gaya

Satuan torsi adalah **newton·meter (N·m)**.

**Analogi sederhana:** bayangkan kamu membuka pintu. Kalau kamu mendorong di dekat engsel, pintu susah terbuka. Tapi kalau kamu mendorong di tepi yang jauh dari engsel (r besar) dan tegak lurus (sin θ = 1), pintu terbuka dengan mudah. Itulah kenapa gagang pintu selalu dipasang di tepi yang jauh dari engsel — supaya torsinya maksimal!

**Catatan penting:**
- Torsi **maksimum** saat gaya tegak lurus lengan (θ = 90°, sin 90° = 1).
- Torsi **nol** saat gaya searah lengan (θ = 0°, sin 0° = 0) — benda tidak berputar sama sekali.

Torsi juga punya arah. Kesepakatannya:
- Torsi yang memutar benda **berlawanan arah jarum jam** = **positif (+)**
- Torsi yang memutar benda **searah jarum jam** = **negatif (−)**

### Contoh Soal 1

Sebuah gaya 50 N bekerja pada ujung sebuah tuas sepanjang 0,4 m. Hitung torsi terhadap poros jika gaya: (a) tegak lurus tuas, dan (b) membentuk sudut 30° terhadap tuas.

**Pembahasan:**

(a) Gaya tegak lurus, berarti θ = 90°:
τ = F · r · sin 90° = 50 · 0,4 · 1 = **20 N·m**

(b) Gaya membentuk sudut 30°:
τ = F · r · sin 30° = 50 · 0,4 · 0,5 = **10 N·m**

Lihat, torsinya menjadi setengahnya! Ini karena hanya komponen gaya yang tegak lurus yang efektif memutar benda. Makanya, kalau ingin memutar sesuatu, doronglah tegak lurus.

---

## 2. Momen Inersia: "Massa" dalam Gerak Berputar

Pada gerak lurus, **massa** menunjukkan seberapa sulit sebuah benda diubah gerakannya. Pada gerak berputar, perannya digantikan oleh **momen inersia** (lambang I).

Momen inersia adalah ukuran kelembaman benda terhadap perubahan gerak rotasi. Bedanya dengan massa: momen inersia tidak hanya bergantung pada **berapa banyak massa**, tapi juga pada **bagaimana massa itu tersebar** terhadap poros.

Untuk satu titik massa:

I = m · r²

Untuk benda tegar (banyak titik massa), momen inersia adalah jumlah seluruhnya: I = Σ m · r². Intinya: **semakin jauh massa dari poros, semakin besar momen inersianya** — dan semakin sulit diputar atau dihentikan putarannya.

Setiap bentuk benda punya rumus momen inersia bakunya sendiri (dengan massa m dan jari-jari R):

| Benda | Momen Inersia (terhadap pusat) |
| --- | --- |
| Cincin / silinder tipis berongga | I = m·R² |
| Silinder pejal / piringan | I = ½·m·R² |
| Bola pejal | I = (2/5)·m·R² |
| Bola berongga tipis | I = (2/3)·m·R² |
| Batang (poros di tengah) | I = (1/12)·m·L² |
| Batang (poros di ujung) | I = (1/3)·m·L² |

**Coba bandingkan:** kalau cincin dan bola pejal punya massa dan jari-jari yang sama, mana yang lebih besar momen inersianya? Jawabannya **cincin**, karena seluruh massanya berada jauh di tepi. Bola pejal punya momen inersia terkecil karena massanya terkumpul dekat poros. Ingat ini — nanti penting saat kita bicara benda menggelinding!

---

## 3. Hukum II Newton untuk Rotasi

Kamu sudah hafal Hukum II Newton untuk gerak lurus: ΣF = m·a. Nah, untuk gerak berputar ada versinya sendiri yang bentuknya mirip:

Στ = I · α

dengan α = percepatan sudut (satuan rad/s²).

Perhatikan polanya yang sangat mirip:
- Gaya (F) → diganti **torsi (τ)**
- Massa (m) → diganti **momen inersia (I)**
- Percepatan (a) → diganti **percepatan sudut (α)**

Jadi kalau kamu sudah paham ΣF = m·a, kamu otomatis mengerti Στ = I·α. Cukup ganti besarannya dengan "versi rotasi".

### Contoh Soal 2

Sebuah piringan (silinder pejal) bermassa 4 kg dan jari-jari 0,2 m dapat berputar bebas pada porosnya. Sebuah gaya 6 N dikerjakan menyinggung tepi piringan secara tegak lurus. Hitung percepatan sudut piringan.

**Pembahasan:**

Langkah 1 — cari momen inersia (silinder pejal, I = ½·m·R²):
I = ½ · 4 · (0,2)² = ½ · 4 · 0,04 = 0,08 kg·m²

Langkah 2 — cari torsi (gaya tegak lurus di tepi, jadi lengan = R):
τ = F · R = 6 · 0,2 = 1,2 N·m

Langkah 3 — gunakan Στ = I·α, lalu cari α:
α = τ / I = 1,2 / 0,08 = **15 rad/s²**

---

## 4. Momentum Sudut dan Hukum Kekekalannya

Pada gerak lurus ada momentum (p = m·v). Pada gerak berputar, ada saudaranya yang disebut **momentum sudut** (lambang L):

L = I · ω

dengan ω (omega) = kecepatan sudut (rad/s), dan satuan L adalah kg·m²/s.

Ada hukum penting: **jika tidak ada torsi luar yang bekerja** pada sistem (Στ = 0), maka momentum sudut selalu **tetap (kekal)**:

I₁ · ω₁ = I₂ · ω₂

**Inilah rahasia pesenam dan peseluncur es!** Saat mereka merapatkan tangan ke tubuh, momen inersia (I) mengecil. Karena momentum sudut harus tetap, kecepatan sudut (ω) otomatis membesar — jadilah mereka berputar lebih cepat. Sebaliknya, saat tangan direntangkan, putaran melambat. Coba praktikkan sendiri di kursi putar sambil memegang dua botol air!

### Contoh Soal 3

Seorang peseluncur es berputar dengan momen inersia 5 kg·m² dan kecepatan sudut 3 rad/s. Ia merentangkan tangan sehingga momen inersianya menjadi 7,5 kg·m². Hitung kecepatan sudut barunya.

**Pembahasan:**

Karena tidak ada torsi luar, momentum sudut kekal:
I₁ · ω₁ = I₂ · ω₂
5 · 3 = 7,5 · ω₂
15 = 7,5 · ω₂
ω₂ = 15 / 7,5 = **2 rad/s**

Kecepatan putarnya berkurang dari 3 menjadi 2 rad/s saat tangan direntangkan. Masuk akal, kan?

---

## 5. Energi Kinetik Rotasi dan Benda Menggelinding

Benda yang berputar menyimpan energi, namanya **energi kinetik rotasi**:

EK_rotasi = ½ · I · ω²

(Mirip sekali dengan EK translasi = ½·m·v², hanya m diganti I dan v diganti ω.)

Sekarang yang menarik: benda yang **menggelinding** — seperti roda, bola, atau kaleng yang menggelinding di jalan — sebenarnya melakukan **dua gerakan sekaligus**: bergerak maju (translasi) DAN berputar (rotasi). Jadi energi kinetik totalnya adalah jumlah keduanya:

EK_total = ½ · m · v² + ½ · I · ω²

Saat benda menggelinding tanpa tergelincir (tanpa slip), berlaku hubungan: **v = ω · R**.

Karena sebagian energi "tersedot" untuk memutar benda, benda yang menggelinding menuruni bidang miring akan **lebih lambat** dibanding benda yang hanya meluncur tanpa berputar. Dengan hukum kekekalan energi (energi potensial m·g·h berubah menjadi EK_total), kecepatan benda di dasar bidang miring adalah:

v = √( 2·g·h / (1 + I/(m·R²)) )

Bagian penting di rumus ini adalah faktor **I/(m·R²)**. Nilainya:
- Bola pejal: 2/5 = 0,4
- Silinder pejal: ½ = 0,5
- Cincin: 1

**Semakin kecil faktor ini, semakin cepat benda menggelinding.** Jadi kalau ada lomba menggelinding di bidang miring antara bola pejal, silinder, dan cincin — **bola pejal selalu menang!** Karena momen inersianya paling kecil, energinya lebih banyak dipakai untuk maju daripada untuk berputar.

### Contoh Soal 4

Sebuah bola pejal (I = (2/5)·m·R²) bermassa 1 kg menggelinding tanpa slip menuruni bidang miring dari ketinggian 0,7 m (g = 10 m/s²). Hitung kecepatan linearnya saat tiba di dasar bidang.

**Pembahasan:**

Faktor I/(m·R²) untuk bola pejal = 2/5 = 0,4

v = √( 2·g·h / (1 + 0,4) )
v = √( 2 · 10 · 0,7 / 1,4 )
v = √( 14 / 1,4 )
v = √10 ≈ **3,16 m/s**

Sebagai pembanding, kalau bendanya hanya meluncur tanpa berputar:
v = √(2·g·h) = √14 ≈ 3,74 m/s

Benda yang meluncur tanpa berputar lebih cepat, karena seluruh energinya dipakai untuk maju, tidak ada yang "dipinjam" untuk berputar.

---

## 6. Kesetimbangan Benda Tegar dan Titik Berat

Sebuah benda tegar dikatakan berada dalam **kesetimbangan** apabila benda itu tidak mengalami percepatan — baik percepatan gerak lurus maupun percepatan berputar. Supaya itu terjadi, ada **dua syarat** yang harus dipenuhi bersamaan:

1. **Resultan gaya nol:** ΣF = 0 (artinya ΣFₓ = 0 dan ΣF_y = 0) → benda tidak bergerak lurus.
2. **Resultan torsi nol:** Στ = 0 terhadap poros mana pun → benda tidak berputar.

Kedua syarat ini adalah kunci untuk menganalisis jembatan, derek, jungkat-jungkit, dan tangga yang bersandar.

**Titik berat** adalah titik di mana seluruh gaya berat benda seolah-olah bekerja (titik tangkapnya). Untuk benda yang homogen dan simetris (seperti batang lurus atau bola), titik berat ada tepat di **pusat geometrinya**. Untuk benda gabungan, posisi titik berat dihitung dengan rata-rata berbobot:

x_tb = Σ(wᵢ · xᵢ) / Σwᵢ  dan  y_tb = Σ(wᵢ · yᵢ) / Σwᵢ

**Kaitan dengan kestabilan:** semakin **rendah** titik berat sebuah benda dan semakin **lebar** bidang tumpunya, semakin **stabil** benda itu. Itulah kenapa mobil balap dibuat ceper (titik berat rendah) dan kenapa kamu merentangkan kaki saat naik bus yang oleng.

### Contoh Soal 5: Batang Bertumpu Dua Penyangga

Sebuah batang homogen panjang 4 m dan berat 100 N bertumpu pada dua penyangga A (ujung kiri) dan B (ujung kanan). Sebuah beban 200 N digantung 1 m dari A. Tentukan gaya yang ditanggung penyangga A dan B.

**Pembahasan:**

Karena batang homogen, beratnya (100 N) bekerja di titik berat, yaitu di tengah batang = 2 m dari A.

Langkah 1 — pilih poros di A, lalu pakai Στ = 0 (berlawanan jarum jam positif, gaya N_B mengarah ke atas):
N_B · 4 − (200 · 1) − (100 · 2) = 0
N_B · 4 = 200 + 200 = 400
N_B = **100 N**

Langkah 2 — pakai syarat ΣF = 0 (ke atas positif):
N_A + N_B = 200 + 100 = 300
N_A = 300 − 100 = **200 N**

Penyangga A menanggung gaya lebih besar karena beban diletakkan lebih dekat ke A. Logis, kan? Yang lebih dekat beban, kerjanya lebih berat.

### Contoh Soal 6: Tangga Bersandar di Dinding

Sebuah tangga homogen panjang 5 m dan berat 200 N bersandar pada dinding licin (tanpa gesekan). Kaki tangga berada 3 m dari dinding di lantai kasar. Tentukan gaya normal dinding (N_d).

**Pembahasan:**

Langkah 1 — cari tinggi sandaran tangga dengan Pythagoras. Tangga 5 m, dasar 3 m:
tinggi = √(5² − 3²) = √(25 − 9) = √16 = 4 m

Langkah 2 — kenali gaya-gaya yang bekerja:
- Berat tangga 200 N di tengah tangga
- Gaya normal lantai (N_l) ke atas
- Gaya gesek lantai (f) mendatar
- Gaya normal dinding (N_d) mendatar

Langkah 3 — pilih poros di kaki tangga, pakai Στ = 0:
N_d · 4 = berat · (½ · dasar) = 200 · 1,5 = 300
N_d = 300 / 4 = **75 N**

Supaya tangga tidak tergelincir, gaya gesek lantai harus cukup besar: f ≥ N_d = 75 N. Inilah kenapa tangga lebih aman di lantai kasar (gesekan besar) daripada di lantai licin.

---

## 7. Analogi Besaran Translasi dan Rotasi

Perhatikan tabel ini baik-baik. Hampir semua rumus rotasi adalah "kembaran" dari rumus gerak lurus yang sudah kamu kenal. Kalau kamu hafal yang kiri, kamu tinggal mengganti istilahnya untuk dapat yang kanan:

| Translasi (gerak lurus) | Rotasi (gerak berputar) |
| --- | --- |
| Massa m | Momen inersia I |
| Gaya F | Torsi τ |
| Percepatan a | Percepatan sudut α |
| Hukum II: ΣF = m·a | Hukum II: Στ = I·α |
| Momentum p = m·v | Momentum sudut L = I·ω |
| EK = ½·m·v² | EK = ½·I·ω² |

---

## 8. Ringkasan Rumus

| Konsep | Rumus |
| --- | --- |
| Torsi (momen gaya) | τ = F·d = F·r·sin θ |
| Momen inersia titik massa | I = m·r² |
| Hukum II Newton rotasi | Στ = I·α |
| Momentum sudut | L = I·ω |
| Kekekalan momentum sudut | I₁·ω₁ = I₂·ω₂ |
| Energi kinetik rotasi | EK = ½·I·ω² |
| Menggelinding tanpa slip | v = ω·R |
| Kecepatan di dasar bidang miring | v = √( 2·g·h / (1 + I/(m·R²)) ) |
| Syarat kesetimbangan | ΣF = 0 dan Στ = 0 |
| Titik berat | x_tb = Σ(wᵢ·xᵢ) / Σwᵢ |

---

## Rangkuman Singkat

- **Torsi (τ = F·r·sin θ)** adalah penyebab benda berputar. Maksimum saat gaya tegak lurus lengan.
- **Momen inersia (I)** adalah "massa" dalam gerak berputar; bergantung pada distribusi massa terhadap poros.
- **Hukum II Newton rotasi:** Στ = I·α — kembaran dari ΣF = m·a.
- **Momentum sudut (L = I·ω)** kekal jika tidak ada torsi luar — menjelaskan pesenam berputar cepat.
- Benda **menggelinding** punya energi translasi + rotasi; bola pejal menggelinding paling cepat.
- Benda **setimbang** jika ΣF = 0 DAN Στ = 0; titik berat yang rendah membuat benda lebih stabil.

Selamat belajar, dan ingat: hampir semua rumus rotasi cuma "versi putar" dari rumus gerak lurus yang sudah kamu kuasai!
