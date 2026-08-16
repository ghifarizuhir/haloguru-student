---
source_slug: matematika-vektor-fase-e
label: "Matematika - Vektor (Fase E) — Bahan Ajar"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Vektor pada Bidang
difficulty: Sedang
---
# Vektor pada Bidang

Halo! Pernahkah kamu bermain game yang karakternya bergerak ke berbagai arah? Atau melihat aplikasi peta yang menunjukkan rute dari titik A ke titik B? Atau bertanya-tanya bagaimana pilot pesawat bisa menerbangkan pesawat ke kota yang tepat meskipun ada angin? Semua itu melibatkan satu konsep matematika yang sangat kuat: **vektor**.

Di bab ini kita tidak hanya belajar rumus — kita akan melihat bagaimana vektor adalah "bahasa" yang dipakai matematika dan fisika untuk berbicara tentang arah. Siapkan pensilmu, dan mari kita mulai!

## Apa yang Akan Kamu Pelajari

- Apa perbedaan besaran yang punya arah (vektor) dan yang tidak (skalar)
- Cara menulis dan membaca notasi vektor
- Bagaimana menyatakan vektor dalam bentuk komponen (a₁, a₂)
- Cara menjumlahkan, mengurangkan, dan mengalikan vektor dengan bilangan
- Cara menghitung panjang (besar) suatu vektor
- Apa itu vektor satuan dan cara menentukannya
- Perkalian skalar (dot product) dua vektor
- Cara menentukan sudut antara dua vektor
- Aplikasi nyata: perpindahan, gaya, dan navigasi

---

## 1. Vektor vs. Skalar: Besar Saja atau Besar dan Arah?

Bayangkan kamu menerima dua instruksi berbeda dari seorang teman:

- **"Jalan sejauh 5 km."**
- **"Jalan 5 km ke arah utara."**

Instruksi pertama tidak cukup — kamu bisa berakhir di mana saja, karena tidak ada arahnya. Instruksi kedua jauh lebih informatif karena menyertakan **arah**.

Inilah inti perbedaan antara **besaran skalar** dan **besaran vektor**.

**Besaran skalar** hanya memiliki nilai (besar) tanpa arah. Contohnya: panjang 5 m, massa 3 kg, suhu 30°C, waktu 2 jam. Untuk menyebutnya, cukup angkanya saja.

**Besaran vektor** memiliki nilai **dan** arah sekaligus. Contohnya: perpindahan 5 m ke utara, gaya 10 N ke kanan, kecepatan 60 km/jam ke barat. Menyebut angkanya saja tidak cukup — arahnya juga wajib disebutkan.

Secara geometris, vektor digambarkan sebagai **anak panah**:
- **Panjang** anak panah = besar (nilai) vektor
- **Arah** anak panah = arah vektor

> **Tahukah kamu?** Banyak orang mencampuradukkan "kecepatan" dan "kelajuan". Kelajuan (*speed*) adalah skalar — cukup angkanya, misal 80 km/jam. Kecepatan (*velocity*) adalah vektor — harus disertai arah, misal 80 km/jam ke timur. Itulah kenapa speedometer hanya menunjukkan kelajuan, bukan kecepatan!

Berikut contoh-contoh di kehidupan nyata:

| Besaran Skalar | Besaran Vektor |
| --- | --- |
| Jarak tempuh 100 m | Perpindahan 100 m ke timur |
| Massa buku 500 g | Gaya dorong 5 N ke atas |
| Suhu air 40°C | Kecepatan angin 20 km/jam dari selatan |
| Waktu 2 menit | Percepatan 9,8 m/s² ke bawah |

---

## 2. Notasi Vektor dan Vektor Posisi

Karena vektor punya dua sifat (nilai dan arah), kita perlu cara penulisan khusus agar tidak tertukar dengan bilangan biasa.

**Notasi vektor:**
- Huruf kecil bercetak tebal: **a**, **b**, **v**, **F**
- Huruf dengan tanda panah di atas: a⃗, b⃗, v⃗
- Vektor dari titik A ke titik B ditulis: AB⃗

Tanda panah mengingatkan kita bahwa vektor punya arah. Titik pangkal (ekor panah) = posisi awal; titik ujung (kepala panah) = posisi akhir.

**Vektor posisi** adalah vektor yang berpangkal di titik asal O(0, 0) dan berujung di titik tertentu. Vektor posisi titik P(x, y) ditulis:

OP⃗ = (x, y)

Misalnya, titik P(3, 5) memiliki vektor posisi OP⃗ = (3, 5), artinya bergerak 3 satuan ke kanan dan 5 satuan ke atas dari pusat koordinat.

**Vektor antara dua titik:** Jika diketahui titik A(x₁, y₁) dan B(x₂, y₂), maka vektor dari A ke B adalah:

AB⃗ = (x₂ − x₁, y₂ − y₁)

Cara mudah mengingatnya: koordinat **ujung** dikurangi koordinat **pangkal**.

> **Penting!** Urutan pengurangan tidak boleh terbalik. Vektor AB⃗ berbeda dengan vektor BA⃗ — keduanya punya besar sama tetapi arah berlawanan. AB⃗ = −BA⃗.

**Contoh:** Titik A(1, 2) dan B(5, 6). Maka:
- AB⃗ = (5 − 1, 6 − 2) = (4, 4) → bergerak 4 satuan kanan dan 4 satuan atas
- BA⃗ = (1 − 5, 2 − 6) = (−4, −4) → arah sebaliknya

---

## 3. Komponen Vektor

Cara paling praktis menyatakan vektor pada bidang adalah dengan **komponen**, yaitu dua bilangan yang menyatakan seberapa jauh vektor itu "melangkah" ke arah horizontal (kanan-kiri) dan vertikal (atas-bawah).

Vektor **a** = (a₁, a₂) artinya:
- **a₁** = komponen horizontal (arah sumbu-x) — positif berarti ke kanan, negatif ke kiri
- **a₂** = komponen vertikal (arah sumbu-y) — positif berarti ke atas, negatif ke bawah

Misalnya, **a** = (3, 4) berarti: geser 3 satuan ke kanan dan 4 satuan ke atas.

**Dua vektor dikatakan sama** jika dan hanya jika kedua komponennya sama persis: a₁ = b₁ dan a₂ = b₂. Posisi pangkalnya boleh berbeda — yang penting besar dan arahnya sama.

> **Tahukah kamu?** Komponen vektor pada dasarnya adalah cara kita "memecah" satu perpindahan diagonal menjadi dua langkah sederhana: ke kiri/kanan dulu, lalu ke atas/bawah (atau sebaliknya). Pilot pesawat menggunakan konsep ini setiap hari — angin dari samping dipecah jadi komponen yang mempengaruhi kecepatan maju dan menyimpang ke samping.

**Vektor khusus:**
- **Vektor nol**: **0** = (0, 0) — tidak punya besar maupun arah
- **Vektor negatif**: −**a** = (−a₁, −a₂) — besar sama, arah berlawanan

---

## 4. Operasi Vektor: Penjumlahan, Pengurangan, dan Perkalian Skalar

Vektor bisa dijumlahkan, dikurangkan, dan dikalikan dengan bilangan. Operasinya sangat teratur dan mudah dipahami melalui komponen.

### Penjumlahan Vektor

Untuk **a** = (a₁, a₂) dan **b** = (b₁, b₂):

**a** + **b** = (a₁ + b₁, a₂ + b₂)

Cukup tambahkan komponen yang bersesuaian. Secara geometris, ini seperti meletakkan dua anak panah berturut-turut — ekor panah kedua disambung ke ujung panah pertama, dan vektornya adalah garis lurus dari pangkal pertama ke ujung kedua (disebut **aturan segitiga**).

### Pengurangan Vektor

**a** − **b** = (a₁ − b₁, a₂ − b₂)

Pengurangan adalah penjumlahan dengan kebalikannya: **a** − **b** = **a** + (−**b**).

### Perkalian dengan Skalar

Mengalikan vektor **a** = (a₁, a₂) dengan bilangan (skalar) k:

k · **a** = (k · a₁, k · a₂)

Efeknya: besar vektor berubah jadi |k| kali semula. Arahnya tetap jika k > 0, dan **berbalik** jika k < 0.

> **Analogi:** Bayangkan kamu punya instruksi "jalan 3 km ke timur". Kalau dikalikan 2 (k = 2), jadi "jalan 6 km ke timur". Kalau dikalikan −1 (k = −1), jadi "jalan 3 km ke **barat**" — arah berbalik!

### Sifat-sifat Operasi Vektor

Sama seperti bilangan biasa, operasi vektor memiliki sifat komutatif dan asosiatif:
- **a** + **b** = **b** + **a** (komutatif)
- (**a** + **b**) + **c** = **a** + (**b** + **c**) (asosiatif)
- k(**a** + **b**) = k**a** + k**b** (distributif)

### Contoh Soal 1

Diketahui **a** = (3, 4) dan **b** = (1, −2). Tentukan:
a) **a** + **b**
b) **a** − **b**
c) 2**a** − 3**b**

**Penyelesaian:**

a) **a** + **b** = (3 + 1, 4 + (−2)) = **(4, 2)**

b) **a** − **b** = (3 − 1, 4 − (−2)) = **(2, 6)**

c) Hitung dulu 2**a** = (2·3, 2·4) = (6, 8) dan 3**b** = (3·1, 3·(−2)) = (3, −6).
   2**a** − 3**b** = (6 − 3, 8 − (−6)) = **(3, 14)**

---

## 5. Panjang Vektor (Magnitudo)

Seberapa "panjang" sebenarnya sebuah vektor? Ini pertanyaan penting karena besar vektor adalah salah satu informasi paling berguna.

Panjang atau **magnitudo** vektor **a** = (a₁, a₂) dihitung menggunakan **Teorema Pythagoras**:

|**a**| = √(a₁² + a₂²)

Ingat koordinat Kartesius? Vektor (a₁, a₂) membentuk segitiga siku-siku dengan sisi-sisi a₁ (horizontal) dan a₂ (vertikal). Panjang vektor adalah sisi miringnya!

> **Tahukah kamu?** Rumus panjang vektor ini adalah cara kita menghitung jarak antara dua titik dalam koordinat Kartesius. Jarak titik A(x₁, y₁) ke B(x₂, y₂) adalah |AB⃗| = √((x₂−x₁)² + (y₂−y₁)²). Familiar? Ya, ini rumus yang kamu pelajari sejak SMP!

### Contoh Soal 2

Hitung panjang vektor **a** = (5, 12).

**Penyelesaian:**

|**a**| = √(5² + 12²) = √(25 + 144) = √169 = **13**

Kamu bisa cek: 5, 12, 13 adalah tripel Pythagoras yang terkenal!

---

## 6. Vektor Satuan

Kadang kita hanya butuh informasi **arah** sebuah vektor, tanpa peduli seberapa panjangnya. Untuk keperluan ini, kita gunakan **vektor satuan**: vektor yang panjangnya tepat 1, dengan arah yang sama dengan vektor asalnya.

Vektor satuan dari **a** diperoleh dengan membagi vektor tersebut dengan panjangnya:

ê = **a** / |**a**| = (a₁/|**a**|, a₂/|**a**|)

Sifat penting: |ê| = 1 (selalu panjangnya 1, itu mengapa disebut satuan).

**Untuk apa vektor satuan?** Dalam grafika komputer, ketika kita ingin menggerakkan karakter ke suatu arah dengan kecepatan tertentu, kita pertama menentukan vektor satuan arahnya, lalu mengalikannya dengan nilai kecepatan. Jadi arah dan besar bisa diatur secara terpisah!

### Contoh Soal 3

Tentukan vektor satuan dari **a** = (3, 4).

**Penyelesaian:**

Langkah 1 — Hitung panjang **a**:
|**a**| = √(3² + 4²) = √(9 + 16) = √25 = 5

Langkah 2 — Bagi vektor dengan panjangnya:
ê = (3/5, 4/5) = **(0,6 ; 0,8)**

Verifikasi: |ê| = √(0,6² + 0,8²) = √(0,36 + 0,64) = √1 = 1 ✓

---

## 7. Perkalian Skalar (Dot Product)

Sejauh ini kita mengalikan vektor dengan **bilangan** (skalar). Sekarang, bagaimana cara mengalikan dua **vektor** satu sama lain?

Ada satu operasi khusus yang disebut **perkalian skalar** atau **dot product** (titik). Hasilnya bukan vektor, melainkan **bilangan (skalar)**.

Untuk **a** = (a₁, a₂) dan **b** = (b₁, b₂):

**a** · **b** = a₁b₁ + a₂b₂

Kalikan komponen-komponen yang bersesuaian, lalu jumlahkan.

**Interpretasi geometris:** Dot product juga bisa dinyatakan melalui panjang kedua vektor dan sudut θ di antara keduanya:

**a** · **b** = |**a**| · |**b**| · cos θ

Ini berarti dot product menangkap "seberapa sejajar" dua vektor tersebut.

**Sifat istimewa:** Jika **a** · **b** = 0 (dan keduanya bukan vektor nol), maka cos θ = 0, artinya θ = 90°. Dua vektor **tegak lurus** satu sama lain!

> **Penting!** Dot product adalah operasi sangat berguna dalam banyak bidang. Dalam fisika, usaha (W) dihitung sebagai W = **F** · **s** — perkalian skalar antara gaya dan perpindahan. Dalam grafika komputer, dot product dipakai untuk menentukan seberapa terang permukaan ketika terkena cahaya. Di sinilah matematika bertemu dunia nyata!

### Contoh Soal 4

Diketahui **a** = (2, 3) dan **b** = (4, −1). Hitung **a** · **b**. Apakah **a** dan **b** tegak lurus?

**Penyelesaian:**

**a** · **b** = (2)(4) + (3)(−1) = 8 − 3 = **5**

Karena **a** · **b** = 5 ≠ 0, maka **a** dan **b** **tidak tegak lurus**.

---

## 8. Sudut Antara Dua Vektor

Salah satu kegunaan paling hebat dari dot product adalah menentukan sudut antara dua vektor. Caranya: gabungkan dua bentuk rumus dot product!

Dari **a** · **b** = |**a**| · |**b**| · cos θ, kita dapat:

cos θ = (**a** · **b**) / (|**a**| · |**b**|) = (a₁b₁ + a₂b₂) / (√(a₁² + a₂²) · √(b₁² + b₂²))

Kemudian θ = arccos(hasil di atas). Kalkulator (atau tabel trigonometri) membantu di sini.

> **Tahukah kamu?** Mesin pencari dan AI menggunakan rumus sudut antar vektor ini! Setiap dokumen teks diubah menjadi vektor (masing-masing kata jadi satu komponen). Dua dokumen yang "serupa" memiliki sudut kecil di antara vektornya — dot productnya besar. Inilah cara komputer menentukan apakah dua artikel membahas topik yang sama!

### Contoh Soal 5

Diketahui **a** = (3, 4) dan **b** = (4, 3). Tentukan sudut antara kedua vektor.

**Penyelesaian:**

Langkah 1 — Hitung dot product:
**a** · **b** = (3)(4) + (4)(3) = 12 + 12 = 24

Langkah 2 — Hitung panjang masing-masing vektor:
|**a**| = √(3² + 4²) = √25 = 5
|**b**| = √(4² + 3²) = √25 = 5

Langkah 3 — Hitung cos θ:
cos θ = 24 / (5 × 5) = 24/25 = **0,96**

Langkah 4 — Hitung sudutnya:
θ = arccos(0,96) ≈ **16,3°**

Kedua vektor ini hampir sejajar — masuk akal karena (3, 4) dan (4, 3) hampir sama arahnya!

---

## 9. Aplikasi: Perpindahan, Gaya, dan Navigasi

Sekarang waktunya melihat vektor beraksi di dunia nyata! Semua konsep yang sudah kamu pelajari tidak tinggal di buku — mereka hidup di sekitar kamu.

### Perpindahan

Perpindahan adalah besaran vektor — menyatakan "seberapa jauh dan ke arah mana" suatu objek berpindah dari posisi awal ke posisi akhir (bukan total jarak yang ditempuh).

Ketika seseorang melakukan beberapa perpindahan berturut-turut, **resultan perpindahan** adalah jumlah semua vektor perpindahannya.

### Resultan Gaya

Gaya juga besaran vektor. Bila beberapa gaya bekerja pada satu benda, efek totalnya ditentukan oleh **resultan gaya** — jumlah vektor semua gaya tersebut. Benda bergerak mengikuti arah dan besar resultan gaya, bukan mengikuti gaya terbesarnya saja.

### Navigasi

Dalam navigasi, posisi dan pergerakan dinyatakan sebagai vektor. Pilot atau kapten kapal memperhitungkan vektor kecepatan kendaraan dan vektor kecepatan angin/arus untuk menentukan arah terbang/berlayar yang tepat agar sampai di tujuan yang benar.

### Contoh Soal 6

Seorang pendaki berjalan 6 km ke timur, kemudian berjalan lagi 8 km ke utara. Tentukan:
a) Besar perpindahan total (jarak dari titik awal ke titik akhir)
b) Sudut arah perpindahan total terhadap arah timur

**Penyelesaian:**

Misalkan timur = arah sumbu-x positif dan utara = arah sumbu-y positif.

Perpindahan pertama: **p₁** = (6, 0) (6 km ke timur)
Perpindahan kedua: **p₂** = (0, 8) (8 km ke utara)

a) Resultan: **r** = **p₁** + **p₂** = (6 + 0, 0 + 8) = (6, 8)

Besar perpindahan total:
|**r**| = √(6² + 8²) = √(36 + 64) = √100 = **10 km**

b) Sudut terhadap arah timur:
tan θ = 8/6 = 4/3 ≈ 1,333
θ = arctan(4/3) ≈ **53° ke utara dari timur**

Jadi pendaki itu berada 10 km dari titik awal, ke arah ± 53° utara-timur.

---

## Ringkasan Rumus

Simpan tabel ini untuk belajar cepat sebelum ulangan!

| Konsep | Rumus |
| --- | --- |
| Vektor dari A ke B | AB⃗ = (x₂ − x₁, y₂ − y₁) |
| Komponen vektor | **a** = (a₁, a₂) |
| Penjumlahan vektor | **a** + **b** = (a₁ + b₁, a₂ + b₂) |
| Pengurangan vektor | **a** − **b** = (a₁ − b₁, a₂ − b₂) |
| Perkalian dengan skalar k | k · **a** = (k · a₁, k · a₂) |
| Panjang vektor | \|**a**\| = √(a₁² + a₂²) |
| Vektor satuan | ê = **a** / \|**a**\| |
| Dot product (komponen) | **a** · **b** = a₁b₁ + a₂b₂ |
| Dot product (geometris) | **a** · **b** = \|**a**\| · \|**b**\| · cos θ |
| Sudut antara dua vektor | cos θ = (**a** · **b**) / (\|**a**\| · \|**b**\|) |
| Syarat tegak lurus | **a** · **b** = 0 |

---

## Rangkuman Singkat

- **Vektor** memiliki nilai **dan** arah, berbeda dengan **skalar** yang hanya punya nilai. Contoh vektor: gaya, perpindahan, kecepatan. Contoh skalar: massa, suhu, waktu.
- Vektor dinyatakan dalam **komponen** (a₁, a₂) — bilangan pertama menyatakan pergeseran horizontal, bilangan kedua pergeseran vertikal.
- **Penjumlahan dan pengurangan** vektor: jumlahkan atau kurangkan komponen yang bersesuaian. **Perkalian dengan skalar k**: kalikan setiap komponen dengan k.
- **Panjang vektor** |**a**| = √(a₁² + a₂²) — langsung dari Teorema Pythagoras.
- **Vektor satuan** ê = **a**/|**a**| selalu punya panjang 1, hanya menyatakan arah.
- **Dot product** **a** · **b** = a₁b₁ + a₂b₂ menghasilkan bilangan (bukan vektor). Jika hasilnya nol, dua vektor itu tegak lurus.
- **Sudut antara dua vektor**: gunakan cos θ = (**a** · **b**) / (|**a**| · |**b**|).
- Vektor dipakai luas dalam navigasi, fisika (gaya, perpindahan), dan grafika komputer.

Selamat belajar! Setiap kali kamu melihat anak panah di peta, merasakan angin, atau bermain game — ingatlah bahwa di baliknya bekerja vektor yang baru saja kamu pelajari. Matematika memang ada di mana-mana!
