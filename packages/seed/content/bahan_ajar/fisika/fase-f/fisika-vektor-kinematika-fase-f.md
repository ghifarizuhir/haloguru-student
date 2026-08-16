---
source_slug: fisika-vektor-kinematika-fase-f
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Vektor dan Kinematika Gerak

Halo! Pernahkah kamu memperhatikan lintasan bola basket yang melengkung indah sebelum masuk ke dalam ring? Atau bertanya-tanya mengapa jalan di tikungan tajam sering dibuat sedikit miring? Di balik semua peristiwa itu ada fisika yang seru untuk dipelajari. Di bab ini kita akan belajar **vektor** sebagai alat untuk menggambarkan gerak yang punya arah, lalu menggunakannya untuk menganalisis dua jenis gerak yang menarik: **gerak parabola** (seperti lintasan bola) dan **gerak melingkar** (seperti gerak di tikungan).

Sebelum mulai, ingat kembali pelajaran gerak lurus dari kelas sebelumnya — jarak, perpindahan, kecepatan, dan percepatan. Semua itu akan kita pakai lagi di sini, hanya saja sekarang kita melangkah ke dua dimensi (gerak di bidang, bukan cuma garis lurus). Siap? Ayo mulai!

---

## 1. Besaran Skalar dan Besaran Vektor

Dalam fisika, kita mengenal dua jenis besaran.

**Besaran skalar** adalah besaran yang **hanya memiliki nilai (besar)** saja, tanpa arah. Contohnya:
- jarak (misal: 5 km)
- kelajuan (misal: 60 km/jam)
- massa (misal: 3 kg)
- waktu (misal: 10 detik)
- suhu (misal: 28 °C)

**Besaran vektor** adalah besaran yang **memiliki nilai DAN arah**. Contohnya:
- perpindahan (misal: 5 km ke timur)
- kecepatan (misal: 60 km/jam ke utara)
- percepatan
- gaya (misal: 10 N ke kanan)

Perhatikan bedanya: kalau kamu bilang "saya berjalan 5 km", itu informasi skalar (jarak). Tapi kalau kamu bilang "saya berjalan 5 km ke arah barat", itu informasi vektor (perpindahan), karena ada arahnya.

### Cara menggambar vektor

Sebuah vektor digambarkan sebagai **anak panah**:
- **Panjang** anak panah menyatakan besar (nilai) vektor — makin panjang, makin besar.
- **Arah** anak panah menyatakan arah vektor.

Dalam penulisan, vektor biasanya ditulis dengan huruf tebal, misalnya **A**, atau dengan tanda panah kecil di atas huruf. Sedangkan besar (panjang) vektor saja ditulis |**A**| atau cukup A.

### Jarak vs Perpindahan — jangan tertukar!

Ini sering bikin bingung, jadi mari kita perjelas:
- **Jarak** (skalar) = panjang seluruh lintasan yang ditempuh.
- **Perpindahan** (vektor) = perubahan posisi dari titik awal ke titik akhir, beserta arahnya.

**Analogi:** Bayangkan kamu berlari mengelilingi lapangan satu putaran penuh dan kembali ke titik start.
- Jarak yang kamu tempuh = keliling lapangan (besar, misalnya 400 m).
- Perpindahanmu = **nol**! Karena titik awal dan titik akhirmu sama persis. Kamu tidak "berpindah" ke mana-mana.

Menarik, bukan? Dua besaran yang terlihat mirip ternyata bisa memberi jawaban yang sangat berbeda.

---

## 2. Operasi Vektor

Karena vektor punya arah, menjumlahkannya tidak bisa asal "5 + 3 = 8". Arah harus ikut diperhitungkan. Ada dua cara: cara gambar (grafis) dan cara hitung (analitis).

### a. Menjumlahkan Vektor dengan Gambar (Metode Grafis)

**Metode poligon (sambung-menyambung):**
Letakkan pangkal vektor kedua tepat di ujung vektor pertama. Kalau ada vektor ketiga, sambung lagi di ujung vektor kedua, dan seterusnya. **Resultan** (hasil penjumlahan) adalah anak panah yang ditarik dari pangkal vektor pertama langsung ke ujung vektor terakhir.

**Metode jajargenjang:**
Gambar dua vektor dari satu titik pangkal yang sama. Bentuk jajargenjang dengan kedua vektor sebagai sisinya. Resultannya adalah **diagonal** jajargenjang yang ditarik dari titik pangkal tadi.

Cara grafis bagus untuk membayangkan, tapi kurang teliti kalau butuh angka pasti. Untuk itu kita pakai cara analitis.

### b. Menguraikan Vektor ke Komponen (Metode Analitis)

Ide kuncinya: setiap vektor miring bisa kita "pecah" menjadi dua bagian yang saling tegak lurus — bagian mendatar (sumbu-x) dan bagian tegak (sumbu-y). Bagian-bagian ini disebut **komponen vektor**.

Jika sebuah vektor **A** membentuk sudut θ terhadap sumbu-x mendatar, maka:
- Komponen mendatar: **Aₓ = A · cos θ**
- Komponen tegak: **A_y = A · sin θ**

Kenapa cos untuk x dan sin untuk y? Ingat segitiga siku-siku: sisi yang "menempel" pada sudut (mendatar) pakai cos, sisi yang "di depan" sudut (tegak) pakai sin.

Setelah semua vektor diuraikan, kita jumlahkan komponen-komponennya:
- Total komponen-x: **Rₓ = jumlah semua Aₓ**
- Total komponen-y: **R_y = jumlah semua A_y**

Lalu gabungkan lagi menjadi resultan utuh:
- Besar resultan: **R = √(Rₓ² + R_y²)**  (ini Teorema Pythagoras!)
- Arah resultan: **tan θ = R_y / Rₓ**

### Contoh Soal 1

Dua gaya bekerja pada satu titik: F₁ = 3 N ke arah timur dan F₂ = 4 N ke arah utara. Tentukan besar dan arah resultannya.

**Pembahasan:**
Karena timur dan utara saling tegak lurus (90°), kita bisa langsung pakai Pythagoras:

R = √(F₁² + F₂²) = √(3² + 4²) = √(9 + 16) = √25 = **5 N**

Arahnya:
tan θ = F₂ / F₁ = 4 / 3 → θ = 53° (diukur dari arah timur, condong ke utara)

**Jadi resultannya 5 N pada arah 53° ke timur-laut.** Perhatikan: 3 + 4 bukan 7, melainkan 5 — karena keduanya saling tegak lurus, bukan searah!

---

## 3. Mengingat Kembali Gerak Lurus

Sebelum melompat ke gerak dua dimensi, mari segarkan ingatan tentang gerak lurus. Konsep ini jadi bahan bangunan untuk gerak parabola nanti.

**GLB (Gerak Lurus Beraturan)** — kecepatan tetap, tidak ada percepatan:
- s = v · t

**GLBB (Gerak Lurus Berubah Beraturan)** — percepatan tetap:
- v = v₀ + a · t
- s = v₀ · t + ½ · a · t²
- v² = v₀² + 2 · a · s

Keterangan: s = jarak/perpindahan, v = kecepatan akhir, v₀ = kecepatan awal, a = percepatan, t = waktu.

**Penting:** Gerak benda naik-turun secara vertikal (jatuh bebas atau dilempar ke atas) adalah **GLBB** dengan percepatan sama dengan percepatan gravitasi, a = g ≈ 10 m/s² (mengarah ke bawah).

---

## 4. Gerak Parabola

Sekarang bagian seru: gerak parabola, yaitu gerak benda yang dilempar miring sehingga lintasannya melengkung seperti bola yang ditendang. Kelihatannya rumit, tapi ada rahasia sederhana di baliknya.

**Rahasianya:** gerak parabola sebenarnya adalah **gabungan dua gerak yang berjalan bersamaan namun saling bebas (tidak saling memengaruhi):**
- **Arah mendatar (sumbu-x): GLB** — kecepatannya tetap, vₓ = v₀ · cos θ. Tidak ada yang memperlambat atau mempercepat ke samping (kita abaikan gesekan udara).
- **Arah tegak (sumbu-y): GLBB** — dipengaruhi gravitasi yang menarik ke bawah, sehingga v_y = v₀ · sin θ − g · t. Benda melambat saat naik, berhenti sesaat di puncak, lalu makin cepat saat turun.

Bayangkan begini: bola yang ditendang seolah bergerak lurus ke depan dengan kecepatan tetap, sementara pada saat yang sama "jatuh" ke bawah seperti benda yang dijatuhkan. Gabungan keduanya menghasilkan lintasan melengkung yang indah itu.

### Rumus-rumus penting gerak parabola

Dengan sudut elevasi θ (sudut lemparan dari tanah), kecepatan awal v₀, dan percepatan gravitasi g:

- Waktu mencapai titik tertinggi: **t_puncak = (v₀ · sin θ) / g**
- Tinggi maksimum: **H = (v₀ · sin θ)² / (2 · g)**
- Waktu total di udara (sampai kembali ke ketinggian awal): **t_total = 2 · v₀ · sin θ / g**
- Jarak terjauh / jangkauan mendatar: **X = (v₀² · sin 2θ) / g**

**Fakta menarik:** Jangkauan terjauh dicapai saat **θ = 45°**. Mengapa? Karena pada rumus jangkauan ada sin 2θ, dan nilai sinus paling besar (= 1) terjadi saat sudutnya 90°, yang berarti 2θ = 90°, jadi θ = 45°. Inilah sebabnya atlet tolak peluru atau pelempar lembing berusaha melempar di sekitar sudut 45° untuk hasil terjauh.

### Contoh Soal 2

Sebuah bola ditendang dengan kecepatan awal 20 m/s membentuk sudut 30° terhadap tanah (g = 10 m/s²). Hitung tinggi maksimum dan jarak terjauhnya.

**Pembahasan:**
Pertama, hitung komponen kecepatan tegak:
v₀ · sin θ = 20 · sin 30° = 20 · 0,5 = 10 m/s

Tinggi maksimum:
H = (v₀ · sin θ)² / (2 · g) = (10)² / (2 · 10) = 100 / 20 = **5 m**

Jarak terjauh:
X = (v₀² · sin 2θ) / g = (20² · sin 60°) / 10 = (400 · 0,866) / 10 ≈ **34,6 m**

Jadi bola mencapai tinggi maksimum 5 meter dan mendarat sejauh sekitar 34,6 meter dari titik tendang.

---

## 5. Gerak Melingkar Beraturan (GMB)

Jenis gerak dua dimensi kedua adalah gerak melingkar. **Gerak Melingkar Beraturan (GMB)** adalah gerak pada lintasan berbentuk lingkaran dengan **kelajuan tetap**.

Ada hal yang menarik di sini: walaupun kelajuannya tetap, **arah** gerak benda terus-menerus berubah (selalu menyinggung lingkaran). Karena kecepatan adalah besaran vektor (punya arah), maka arah yang berubah berarti kecepatan berubah — dan ini berarti ada **percepatan**! Jadi benda dalam GMB selalu dipercepat, meskipun kelajuannya tidak berubah. Aneh tapi benar.

### Besaran-besaran dalam gerak melingkar

- **Periode (T)**: waktu untuk satu putaran penuh, satuannya detik (s).
- **Frekuensi (f)**: jumlah putaran per detik, satuannya hertz (Hz). Hubungannya: **f = 1 / T**.
- **Kecepatan sudut (ω)**: seberapa cepat sudut tersapu, satuannya rad/s.
  - ω = 2π / T = 2π · f
- **Kecepatan linear (v)**: kelajuan benda sepanjang lingkaran, satuannya m/s.
  - v = ω · R = 2π · R / T  (R = jari-jari lingkaran)
- **Percepatan sentripetal (a_s)**: percepatan yang selalu mengarah ke **pusat** lingkaran.
  - a_s = v² / R = ω² · R

### Mengapa ada percepatan ke pusat?

Karena arah benda terus dibelokkan menuju pusat lingkaran, ada percepatan yang menunjuk ke pusat — disebut **percepatan sentripetal** (sentripetal artinya "menuju pusat"). Percepatan ini disebabkan oleh sebuah gaya yang juga menuju pusat, disebut **gaya sentripetal**:

F_s = m · v² / R

Dari mana datangnya gaya ini? Tergantung situasinya:
- Mobil menikung → dari **gaya gesek** antara ban dan jalan.
- Satelit mengorbit Bumi → dari **gaya gravitasi**.
- Bola diikat tali lalu diputar → dari **tegangan tali**.

Inilah jawaban dari pertanyaan di awal bab: jalan tikungan dibuat miring agar membantu menyediakan gaya sentripetal, sehingga kendaraan bisa menikung dengan aman tanpa hanya mengandalkan gesekan ban.

### Contoh Soal 3

Sebuah benda bergerak melingkar beraturan dengan jari-jari 0,5 m dan periode 2 s. Hitung kecepatan linear dan percepatan sentripetalnya (π ≈ 3,14).

**Pembahasan:**
Kecepatan linear:
v = 2π · R / T = (2 · 3,14 · 0,5) / 2 = 3,14 / 2 = **1,57 m/s**

Percepatan sentripetal:
a_s = v² / R = (1,57)² / 0,5 = 2,46 / 0,5 ≈ **4,93 m/s²** (mengarah ke pusat)

---

## 6. Ringkasan

Mari kita rangkum perjalanan kita di bab ini:

- **Besaran skalar** hanya punya nilai; **besaran vektor** punya nilai dan arah.
- **Jarak** bisa besar walaupun **perpindahan** nol (contoh: lari satu putaran penuh).
- Vektor miring bisa **diuraikan** menjadi komponen x (pakai cos) dan y (pakai sin), lalu digabung lagi dengan Pythagoras.
- **Gerak parabola** = gabungan GLB mendatar + GLBB tegak. Jangkauan terjauh pada sudut 45°.
- **Gerak melingkar beraturan**: kelajuan tetap tapi tetap dipercepat karena arah berubah; percepatan sentripetal selalu menuju pusat.

### Tabel Ringkasan Rumus

| Konsep | Rumus |
| --- | --- |
| Komponen vektor | Aₓ = A · cos θ ; A_y = A · sin θ |
| Besar resultan | R = √(Rₓ² + R_y²) |
| GLBB | v = v₀ + a·t ; s = v₀·t + ½·a·t² ; v² = v₀² + 2·a·s |
| Tinggi maks parabola | H = (v₀ · sin θ)² / (2g) |
| Jangkauan parabola | X = (v₀² · sin 2θ) / g |
| Kecepatan sudut | ω = 2π/T = 2π·f |
| Kecepatan linear GMB | v = ω · R |
| Percepatan sentripetal | a_s = v² / R = ω² · R |

Selamat! Sekarang kamu sudah punya alat untuk menganalisis lintasan bola, gerak satelit, hingga tikungan jalan. Konsep vektor dan kinematika ini adalah fondasi penting untuk topik mekanika berikutnya. Teruslah amati gerak di sekitarmu — fisika ada di mana-mana!
