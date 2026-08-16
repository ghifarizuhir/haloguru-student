---
source_slug: fisika-fluida-statis-dinamis-fase-f
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Fluida Statis dan Dinamis

Halo! Pernahkah kamu bertanya-tanya mengapa telinga terasa sakit saat menyelam terlalu dalam, mengapa kapal baja yang sangat berat bisa terapung, atau bagaimana pesawat yang beratnya ratusan ton bisa terbang? Jawaban semua pertanyaan itu ada di bab ini: **fluida**.

Fluida adalah zat yang dapat mengalir, yaitu zat cair dan gas. Kita akan mempelajari dua sisi fluida:
- **Fluida statis** — fluida yang diam (air di kolam, oli di dongkrak).
- **Fluida dinamis** — fluida yang bergerak/mengalir (air di selang, udara di sekitar sayap pesawat).

Yuk kita mulai dari konsep paling dasar: tekanan.

---

## 1. Tekanan

**Tekanan** menyatakan seberapa "terpusat" sebuah gaya menekan suatu permukaan. Secara matematis:

- **P = F / A**

dengan:
- P = tekanan, satuannya **pascal (Pa)**, di mana 1 Pa = 1 N/m²
- F = gaya tekan tegak lurus permukaan (newton, N)
- A = luas bidang yang ditekan (m²)

### Ide intinya

Untuk gaya yang sama, **semakin kecil luas tekan, semakin besar tekanannya**. Itulah sebabnya:
- Pisau diasah **tajam** dan paku dibuat **runcing** — ujung yang kecil menghasilkan tekanan besar sehingga mudah menembus benda.
- Sebaliknya, kaki gajah yang **lebar** membuat tekanannya kecil walau gajah sangat berat, sehingga tidak mudah terbenam di tanah.

### Jangan tertukar: gaya vs tekanan

> **Gaya** (N) adalah dorongan/tarikan total. **Tekanan** (Pa) adalah gaya yang tersebar pada tiap satuan luas.
>
> Bayangkan kamu memakai sepatu hak runcing — beratmu ringan, tetapi karena luas tumitnya sangat kecil, tekanannya besar sampai bisa membuat lubang di lantai kayu. Gajah lebih berat darimu, tapi karena kakinya lebar, tekanannya justru lebih kecil!

---

## 2. Tekanan Hidrostatis

Pernah merasakan telinga "berdenyut" saat menyelam? Itu karena zat cair memberi tekanan akibat **beratnya sendiri**. Tekanan ini disebut **tekanan hidrostatis**, yaitu tekanan pada suatu titik di dalam fluida diam akibat kolom fluida di atasnya:

- **P = ρ · g · h**

dengan:
- ρ (dibaca "rho") = massa jenis fluida (kg/m³)
- g = percepatan gravitasi (≈ 10 m/s²)
- h = kedalaman titik dari permukaan fluida (m)

### Fakta menarik

Tekanan hidrostatis **hanya bergantung pada kedalaman**, bukan pada bentuk atau lebar wadahnya. Air di gelas sempit dan air di kolam lebar memberi tekanan hidrostatis yang sama asalkan kedalamannya sama. Fenomena ini disebut **paradoks hidrostatis**.

Inilah alasan **bendungan dibuat lebih tebal di bagian bawah** — karena makin dalam, makin besar tekanan air yang harus ditahan.

Kalau kita juga ikut memperhitungkan tekanan udara di permukaan (P₀), maka **tekanan total** (tekanan mutlak) pada kedalaman h adalah:

- **P_total = P₀ + ρ · g · h**

### Contoh Soal 1

Hitung tekanan hidrostatis pada seorang penyelam di kedalaman 3 m di dalam air (ρ = 1000 kg/m³, g = 10 m/s²). Berapa pula tekanan totalnya jika tekanan udara di permukaan 100.000 Pa?

**Penyelesaian:**
- Tekanan hidrostatis: P = ρ·g·h = 1000 × 10 × 3 = **30.000 Pa**
- Tekanan total: P_total = P₀ + ρ·g·h = 100.000 + 30.000 = **130.000 Pa**

Artinya, makin dalam penyelam menyelam, makin besar tekanan yang menekan tubuhnya. Itulah mengapa telinga terasa sakit.

---

## 3. Hukum Pascal

**Hukum Pascal** berbunyi: *tekanan yang diberikan pada fluida dalam ruang tertutup diteruskan sama besar ke segala arah.*

Prinsip ini adalah rahasia di balik **dongkrak hidrolik**, **rem hidrolik**, dan **lift mobil di bengkel**. Dengan menekan ringan di satu sisi, kita bisa mengangkat beban berat di sisi lain!

Karena tekanan di kedua penampang sama besar:

- **P₁ = P₂  →  F₁ / A₁ = F₂ / A₂**

Gaya kecil pada penampang **sempit** (A₁) berubah menjadi gaya besar pada penampang **luas** (A₂). Makin besar perbandingan A₂ : A₁, makin besar pula gaya angkat yang dihasilkan. Inilah yang disebut **keuntungan mekanis**.

### Contoh Soal 2

Sebuah dongkrak hidrolik memiliki penampang kecil seluas 4 cm² dan penampang besar 200 cm². Jika penampang kecil ditekan dengan gaya 150 N, berapa gaya angkat maksimum pada penampang besar?

**Penyelesaian:**

F₂ = F₁ × (A₂ / A₁) = 150 × (200 / 4) = 150 × 50 = **7.500 N**

Gaya 150 N (kira-kira menekan seperti mengangkat 15 kg) berubah menjadi 7.500 N — cukup untuk mengangkat mobil! Hebat, kan?

> **Tips satuan:** karena A₁ dan A₂ dibagi satu sama lain, satuannya boleh tetap cm² asalkan sama-sama cm². Tidak wajib diubah ke m².

---

## 4. Hukum Archimedes

Pernah merasa tubuhmu lebih ringan saat berada di dalam air? Itu karena ada **gaya apung**. **Hukum Archimedes** menyatakan: *benda yang tercelup sebagian atau seluruhnya dalam fluida mengalami gaya ke atas (gaya apung) yang besarnya sama dengan berat fluida yang dipindahkan.*

- **F_A = ρ · g · V**

dengan:
- ρ = massa jenis fluida (kg/m³)
- g = percepatan gravitasi (m/s²)
- V = volume bagian benda yang tercelup (m³)

Karena ada gaya apung, berat benda di dalam air terasa lebih kecil. Berat yang terasa ini disebut **berat semu**:

- **w_semu = w_udara − F_A**

### Terapung, Melayang, atau Tenggelam?

Caranya: bandingkan massa jenis benda (ρ_b) dengan massa jenis fluida (ρ_f).

- **Terapung**: ρ_b < ρ_f → sebagian benda muncul di atas permukaan (contoh: gabus di air)
- **Melayang**: ρ_b = ρ_f → benda diam di sembarang kedalaman (contoh: telur di air garam pas)
- **Tenggelam**: ρ_b > ρ_f → benda turun ke dasar (contoh: batu)

### Mengapa kapal baja bisa terapung?

Baja jauh lebih padat daripada air, jadi seharusnya tenggelam. Tapi kapal dibuat **berongga** dan berisi banyak udara. Akibatnya, **massa jenis rata-rata** kapal (baja + udara di dalamnya) menjadi lebih kecil daripada massa jenis air, sehingga kapal terapung. Coba remas kapal menjadi bola padat — pasti langsung tenggelam!

### Contoh Soal 3

Sebuah benda bermassa 3 kg dan volume 0,002 m³ dicelupkan seluruhnya ke dalam air (ρ_air = 1000 kg/m³, g = 10 m/s²). Hitung gaya apungnya dan tentukan apakah benda terapung atau tenggelam.

**Penyelesaian:**
- Gaya apung: F_A = ρ·g·V = 1000 × 10 × 0,002 = **20 N**
- Berat benda: w = m·g = 3 × 10 = 30 N
- Karena w (30 N) **lebih besar** dari F_A (20 N), benda **tenggelam**.

Cek lewat massa jenis: ρ_b = m/V = 3 / 0,002 = 1500 kg/m³. Karena 1500 > 1000, benda memang tenggelam. Hasilnya konsisten!

---

## 5. Tegangan Permukaan dan Kapilaritas

### Tegangan permukaan

**Tegangan permukaan** adalah kecenderungan permukaan zat cair untuk "menegang" seperti selaput tipis. Penyebabnya adalah gaya tarik-menarik antarmolekul zat cair (disebut **kohesi**) di bagian permukaan.

Akibat tegangan permukaan:
- Tetesan air berbentuk **bulat**.
- Serangga anggang-anggang bisa **berdiri di atas air** tanpa tenggelam.
- Jarum kecil bisa diletakkan **terapung** di permukaan air (padahal logam!).

### Kapilaritas

**Kapilaritas** adalah gejala naik atau turunnya permukaan zat cair dalam pipa yang sangat sempit (pipa kapiler). Ini terjadi karena keseimbangan antara dua gaya:
- **Kohesi**: tarikan antarmolekul zat cair itu sendiri.
- **Adhesi**: tarikan antara zat cair dan dinding pipa.

Aturannya:
- Jika **adhesi > kohesi** (contoh: air dalam pipa kaca) → zat cair **naik**, permukaannya cekung.
- Jika **kohesi > adhesi** (contoh: raksa dalam pipa kaca) → zat cair **turun**, permukaannya cembung.

Kapilaritas ada di mana-mana: naiknya air dari akar ke daun pada tumbuhan, meresapnya minyak ke sumbu kompor, dan basahnya tembok karena menyerap air tanah.

---

## 6. Fluida Dinamis — Debit dan Asas Kontinuitas

Sekarang kita beralih ke fluida yang **mengalir**. Untuk mempermudah, kita anggap fluidanya **ideal**: tidak dapat dimampatkan, tanpa gesekan, dan alirannya tenang (tunak).

**Debit (Q)** menyatakan volume fluida yang mengalir melewati suatu penampang setiap detik:

- **Q = V / t = A · v**

dengan A = luas penampang (m²), v = kecepatan aliran (m/s), satuan Q adalah m³/s.

### Asas Kontinuitas

Bayangkan air mengalir dalam pipa yang lebarnya berubah-ubah. Karena air tidak hilang dan tidak menumpuk, **debit di sepanjang pipa selalu sama**:

- **A₁ · v₁ = A₂ · v₂**

Konsekuensinya:
- Di penampang **sempit** → kecepatan aliran **besar**.
- Di penampang **lebar** → kecepatan aliran **kecil**.

Itulah sebabnya air dari selang menyembur lebih cepat dan jauh saat ujungnya kamu pencet menjadi sempit!

### Contoh Soal 4

Air mengalir dalam pipa dari penampang seluas 10 cm² dengan kecepatan 3 m/s, lalu menuju penampang seluas 2 cm². Hitung kecepatan air pada penampang yang sempit.

**Penyelesaian:**

A₁·v₁ = A₂·v₂

v₂ = (A₁ × v₁) / A₂ = (10 × 3) / 2 = 30 / 2 = **15 m/s**

Karena penampangnya menyempit 5 kali lipat, kecepatan airnya menjadi 5 kali lebih cepat.

---

## 7. Hukum Bernoulli

**Hukum Bernoulli** adalah penerapan hukum kekekalan energi pada fluida yang mengalir. Intinya: jumlah tekanan, energi kinetik per satuan volume, dan energi potensial per satuan volume di sepanjang aliran selalu **tetap (konstan)**:

- **P + ½·ρ·v² + ρ·g·h = konstan**

Atau jika membandingkan dua titik:

- **P₁ + ½·ρ·v₁² + ρ·g·h₁ = P₂ + ½·ρ·v₂² + ρ·g·h₂**

### Inti yang harus diingat

Pada ketinggian yang sama:
> **Di tempat aliran cepat, tekanannya kecil. Di tempat aliran lambat, tekanannya besar.**

Terdengar berlawanan dengan akal sehat, tapi inilah kunci banyak teknologi.

### Penerapan Hukum Bernoulli

- **Gaya angkat sayap pesawat**: sisi atas sayap lebih melengkung, jadi udara mengalir lebih cepat di atas → tekanan di atas lebih kecil daripada di bawah. Selisih tekanan inilah yang mengangkat pesawat.
- **Venturimeter**: alat ukur kecepatan/debit fluida yang memanfaatkan beda tekanan pada pipa berpenampang berbeda.
- **Tabung pitot**: mengukur kelajuan aliran (misalnya kecepatan pesawat terhadap udara).
- **Atap terangkat saat angin kencang**: angin cepat di atas atap menurunkan tekanan di atas, sehingga udara di dalam rumah (tekanan lebih besar) mendorong atap ke atas.

### Contoh Soal 5

Air mengalir mendatar (h₁ = h₂) dalam pipa. Pada titik 1 kecepatannya 2 m/s dengan tekanan 200.000 Pa; pada titik 2 yang lebih sempit kecepatannya menjadi 6 m/s. Hitung tekanan pada titik 2 (ρ = 1000 kg/m³).

**Penyelesaian:**

Karena pipa mendatar, suku ρ·g·h di kedua titik sama dan saling meniadakan, sehingga:

P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂²

P₂ = P₁ + ½·ρ·(v₁² − v₂²)

P₂ = 200.000 + ½ × 1000 × (2² − 6²)

P₂ = 200.000 + 500 × (4 − 36)

P₂ = 200.000 + 500 × (−32) = 200.000 − 16.000 = **184.000 Pa**

Perhatikan: di titik yang lebih sempit, aliran lebih cepat, sehingga tekanannya justru **turun**. Persis seperti yang dikatakan Bernoulli.

---

## 8. Ringkasan Rumus

| Konsep | Rumus |
| --- | --- |
| Tekanan | P = F / A |
| Tekanan hidrostatis | P = ρ·g·h |
| Tekanan total | P_total = P₀ + ρ·g·h |
| Hukum Pascal | F₁ / A₁ = F₂ / A₂ |
| Gaya apung (Archimedes) | F_A = ρ·g·V |
| Berat semu | w_semu = w_udara − F_A |
| Syarat terapung / melayang / tenggelam | ρ_b < ρ_f / ρ_b = ρ_f / ρ_b > ρ_f |
| Debit | Q = V/t = A·v |
| Asas kontinuitas | A₁·v₁ = A₂·v₂ |
| Hukum Bernoulli | P + ½·ρ·v² + ρ·g·h = konstan |

---

## Rangkuman Singkat

- **Tekanan** = gaya per satuan luas; luas kecil → tekanan besar.
- **Tekanan hidrostatis** makin besar seiring kedalaman, dan tidak bergantung bentuk wadah.
- **Hukum Pascal** memperbesar gaya lewat fluida tertutup → dasar sistem hidrolik.
- **Hukum Archimedes** menjelaskan gaya apung; benda terapung/melayang/tenggelam ditentukan oleh massa jenis.
- **Tegangan permukaan & kapilaritas** muncul dari kohesi dan adhesi antarmolekul.
- **Asas kontinuitas**: penampang sempit → aliran cepat.
- **Hukum Bernoulli**: aliran cepat → tekanan kecil, kunci gaya angkat pesawat.

Selamat belajar! Coba perhatikan fluida di sekitarmu — keran air, sedotan minuman, ban yang dipompa — semuanya bekerja dengan prinsip yang baru saja kamu pelajari.
