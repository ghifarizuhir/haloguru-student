---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 4
part_title: Hukum Archimedes
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 4: Hukum Archimedes"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Hukum Archimedes

## Tujuan Bagian

Di bagian ini kita bedah tuntas kenapa benda bisa terasa ringan, terapung, atau malah tenggelam di air. Setelah selesai, kamu bakal bisa:
- Menjelaskan **dari mana** gaya apung itu muncul — bukan cuma menghafal F_A = ρ·g·V.
- Menurunkan sendiri rumus gaya apung dari beda tekanan, lalu paham kenapa volume **tercelup** yang dipakai, bukan volume total.
- Menentukan terapung / melayang / tenggelam dan menghitung berat semu serta fraksi tercelup.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah (gaya apung katanya tergantung kedalaman, dll).

## Konsep Mendalam: Gaya Apung Itu Cuma Selisih Tekanan

Di ringkasan kamu sudah dengar bunyinya: "benda yang tercelup dapat gaya ke atas sebesar berat fluida yang dipindahkan." Tapi pertanyaan yang jarang dijawab: **kenapa** ada gaya ke atas sama sekali? Air kan nggak punya tangan buat ngedorong.

Coba ingat satu hal dari bagian tekanan hidrostatis: **makin dalam, tekanan makin besar** (P = ρ·g·h). Sekarang bayangkan sebuah balok tercelup di air. Sisi **atas** balok ada di kedalaman dangkal, sisi **bawah** ada di kedalaman lebih dalam. Artinya air menekan sisi bawah **lebih kuat** daripada sisi atas.

Tekanan dari samping? Kiri dan kanan saling meniadakan — sama dalam, sama kuat, dorongnya berlawanan, hasilnya nol. Yang nggak imbang cuma atas-bawah. Dorongan dari bawah menang. **Itulah gaya apung** — sekadar selisih dorongan air bawah dan atas. Nggak ada yang ajaib.

**Yuk turunkan rumusnya sendiri.** Misal baloknya luas alas A, tinggi h, sisi atas di kedalaman h₁ dan sisi bawah di kedalaman h₂ (jadi h₂ − h₁ = h):
- Gaya tekan ke bawah di permukaan atas: F_atas = P₁·A = ρ·g·h₁·A.
- Gaya tekan ke atas di permukaan bawah: F_bawah = P₂·A = ρ·g·h₂·A.
- Gaya apung = selisihnya: F_A = F_bawah − F_atas = ρ·g·(h₂ − h₁)·A = ρ·g·h·A.

Nah, h·A itu apa? Itu **volume balok yang tercelup** (V_cel). Jadi:

**F_A = ρ·g·V_cel**

dengan ρ = massa jenis **fluida** (bukan benda!), g = percepatan gravitasi, V_cel = volume bagian benda yang **tercelup**. Sekarang jelas kenapa rumusnya begitu — dan kenapa yang dipakai volume **tercelup**, karena cuma bagian itu yang "dipeluk" air.

> **Makna fisis "berat fluida yang dipindahkan":** ρ·V_cel itu massa air yang tadinya menempati ruang yang sekarang diisi benda. Kali g → jadi beratnya. Jadi kalimat Archimedes dan rumus beda-tekanan tadi **isinya sama persis**, cuma beda sudut pandang.

**Dari sini lahir tiga keadaan.** Bandingkan gaya apung maksimum (saat benda tercelup penuh) dengan berat benda w = ρ_b·g·V:
- Kalau ρ_b < ρ_f → berat kalah dari gaya apung penuh → benda naik sampai sebagian muncul → **terapung**.
- Kalau ρ_b = ρ_f → pas imbang di mana saja → **melayang**.
- Kalau ρ_b > ρ_f → gaya apung penuh pun kalah → **tenggelam**.

**Bonus rumus terapung — fraksi tercelup.** Saat benda terapung, ia diam, jadi gaya apung = berat: ρ_f·g·V_cel = ρ_b·g·V_total. Coret g, atur ulang → **V_cel / V_total = ρ_b / ρ_f**. Inilah kenapa es batu (ρ ≈ 920 kg/m³) nongol cuma sedikit di air (ρ ≈ 1000): 920/1000 = 0,92 tercelup, jadi cuma **8%** yang muncul di permukaan. "Puncak gunung es" itu beneran cuma 1/10-an.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Benda bermassa 3 kg dan volume 0,002 m³ dicelupkan **seluruhnya** ke air (ρ_air = 1000 kg/m³, g = 10 m/s²). Berapa gaya apungnya, dan benda ini tenggelam atau terapung?

*Pembahasan:*
Tercelup penuh, jadi V_cel = volume benda = 0,002 m³.
F_A = ρ·g·V_cel = 1000 · 10 · 0,002 = **20 N**.
Berat benda: w = m·g = 3 · 10 = 30 N.
Karena w (30 N) > F_A (20 N), gaya apung penuh pun kalah → benda **tenggelam**.
Cek lewat massa jenis: ρ_b = m/V = 3/0,002 = 1500 kg/m³. Karena 1500 > 1000 → tenggelam. Konsisten.

**Contoh 2 — Menengah.** Balok kayu (ρ = 600 kg/m³) terapung di air. Berapa **persen** volume balok yang berada di bawah permukaan air? Lalu kalau volume baloknya 0,05 m³, berapa gaya apung yang menahannya?

*Pembahasan:*
Pakai rumus fraksi tercelup: V_cel/V = ρ_b/ρ_f = 600/1000 = 0,6 → **60% tercelup** (jadi 40% nongol).
Gaya apung saat terapung = berat balok. Berat = ρ_b·g·V = 600·10·0,05 = **300 N**.
Cek lewat F_A: V_cel = 0,6·0,05 = 0,03 m³ → F_A = 1000·10·0,03 = 300 N. Sama persis — memang harus seimbang, namanya juga terapung diam.

**Contoh 3 — Menantang (HOTS).** Sebuah mahkota beratnya 30 N saat ditimbang di udara, tapi cuma 26 N saat ditimbang sambil tercelup penuh di air (g = 10, ρ_air = 1000). Tentukan massa jenis mahkota, lalu putuskan: ini emas murni (ρ_emas = 19300 kg/m³) atau campuran?

*Pembahasan:*
Selisih berat di udara dan di air = gaya apung: F_A = 30 − 26 = **4 N**.
Dari F_A = ρ_air·g·V → 4 = 1000·10·V → V = 4/10000 = 0,0004 m³. Ini volume mahkota.
Massa mahkota: m = w/g = 30/10 = 3 kg.
ρ_mahkota = m/V = 3/0,0004 = **7500 kg/m³**.
Karena 7500 jauh di bawah 19300, mahkota ini **bukan emas murni** — kemungkinan dicampur logam yang lebih ringan. (Ini persis trik legendaris Archimedes buat ngecek mahkota raja tanpa merusaknya.)

## Miskonsepsi Umum

- ❌ "Makin dalam benda dicelup, makin besar gaya apungnya." → ✅ Selama **volume tercelupnya tetap**, gaya apung **tidak berubah** walau dibawa makin dalam. F_A = ρ·g·V_cel tidak ada h-nya. Yang nambah seiring kedalaman itu tekanan, tapi tambahan di sisi atas dan bawah saling habis — selisihnya tetap.
- ❌ "Benda berat pasti tenggelam, benda ringan pasti terapung." → ✅ Yang menentukan **massa jenis**, bukan berat. Kapal puluhan ribu ton terapung; sekrup kecil beberapa gram tenggelam. Bandingkan ρ_benda vs ρ_fluida.
- ❌ "Di rumus F_A = ρ·g·V, ρ itu massa jenis bendanya." → ✅ ρ di rumus gaya apung adalah massa jenis **fluida**, dan V adalah volume **bagian tercelup**. Massa jenis benda baru dipakai saat membandingkan terapung/tenggelam atau menghitung beratnya.
- ❌ "Benda melayang berarti diam di dasar." → ✅ **Melayang** = berhenti di tengah-tengah fluida tanpa naik atau turun (ρ_b = ρ_f). Yang nempel diam di dasar itu **tenggelam** (ρ_b > ρ_f). Beda keadaan.

## Koneksi & Aplikasi

- **Nyambung ke tekanan hidrostatis (bagian sebelumnya):** gaya apung itu **anak kandung** dari P = ρ·g·h. Kalau kamu kuat di tekanan hidrostatis, Archimedes tinggal "selisih dua tekanan" — bukan rumus baru yang harus dihafal terpisah.
- **Kapal & kapal selam:** kapal baja terapung karena lambungnya **berongga**, bikin massa jenis rata-rata (baja + udara) jatuh di bawah ρ_air. Kapal selam mengatur tangki **ballast**: isi air → ρ naik → menyelam; buang air (isi udara) → ρ turun → naik. Persis main-main dengan ρ_b vs ρ_f.
- **Hidrometer:** alat ukur massa jenis cairan (aki, susu, minuman) bekerja murni dari fraksi tercelup — makin rapat cairan, makin tinggi alat mengapung.
- **Balon udara & jembatan ponton:** balon naik karena udara panas di dalamnya lebih ringan dari udara sekitar (Archimedes berlaku di gas juga!); ponton menopang beban lewat gaya apung air.
- **Mengapa kapal baja bisa terapung:** kapal perang atau kapal kargo terbuat dari baja (ρ ≈ 7.800 kg/m³) — jauh lebih berat dari air. Namun kapal tidak tenggelam karena bentuk lambungnya menyerupai mangkuk raksasa berongga. Bagian dalam kapal berisi udara (ρ ≈ 1,2 kg/m³) yang sangat ringan. Massa jenis **rata-rata** kapal (baja + udara + muatan) lebih kecil dari ρ air (1.000 kg/m³). Volume total kapal yang sangat besar menghasilkan gaya apung yang mampu menopang berat total kapal. Jika lambung bocor dan terisi air, ρ rata-rata naik, kapal bisa tenggelam — inilah yang menenggelamkan Titanic.
- **Kapal selam — naik dan turun dengan ballast:** kapal selam memiliki tangki ballast yang bisa diisi air atau udara. Saat menyelam, tangki diisi air laut — massa total kapal selam naik, ρ rata-rata menjadi lebih besar dari ρ air, kapal tenggelam. Saat ingin naik ke permukaan, air di tangki ballast didorong keluar dengan udara bertekanan — massa total berkurang, ρ rata-rata turun, kapal naik. Dengan mengatur volume air di tangki ballast, kapal selam bisa **melayang** di kedalaman tertentu (ρ_rata-rata = ρ_air) tanpa perlu mesin untuk menahan posisinya.
- **Hidrometer — alat ukur massa jenis cairan:** hidrometer adalah tabung kaca berisi pemberat di bagian bawah sehingga ia mengapung tegak di dalam cairan. Semakin besar massa jenis cairan, semakin kecil fraksi tercelup hidrometer — ia mengapung lebih tinggi. Skala pada hidrometer ditera sehingga pembacaan langsung menunjukkan massa jenis cairan. Peternak susu menggunakan hidrometer (laktometer) untuk memeriksa apakah susu telah diencerkan dengan air — susu murni memiliki massa jenis yang khas; jika massa jenis lebih rendah dari standar, berarti ada penambahan air.
- **Archimedes pada gas — balon udara:** prinsip Archimedes tidak terbatas pada zat cair — ia berlaku untuk semua fluida, termasuk gas. Balon udara panas naik karena udara di dalam balon dipanaskan sehingga memuai dan massa jenisnya menjadi lebih kecil dari udara luar. Gaya apung (ρ_udara·g·V_balon) melebihi berat total balon (keranjang + penumpang + udara panas di dalam). Ketika pemanas dimatikan, udara di dalam balon mendingin, ρ naik, gaya apung berkurang, dan balon turun. Archimedes menjelaskan juga mengapa asap mengepul ke atas dan mengapa helium membuat balon pesta melayang.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (Pakai g = 10 m/s², ρ_air = 1000 kg/m³.)

1. Benda volume 0,004 m³ dicelup **penuh** di air. Berapa gaya apungnya?
2. Sebuah batu beratnya 50 N di udara dan 35 N saat tercelup penuh di air. Berapa volume batu itu, dan berapa massa jenisnya?
3. Es batu (ρ = 900 kg/m³) terapung di air. Berapa persen bagian es yang muncul di atas permukaan?
4. Balok bermassa jenis 800 kg/m³ dan volume 0,02 m³ terapung di air. Berapa gaya apung yang menahannya, dan berapa volume yang tercelup?
5. (HOTS) Benda yang sama kamu celupkan ke air (ρ = 1000) lalu ke minyak (ρ = 800). Di fluida mana gaya apungnya lebih besar bila tercelup penuh, dan kenapa? Apa yang terjadi pada **fraksi tercelup** kalau benda itu ternyata terapung di keduanya?

### Kunci Jawaban

1. F_A = ρ·g·V = 1000·10·0,004 = **40 N**.
2. F_A = 50 − 35 = 15 N → 15 = 1000·10·V → V = **0,0015 m³**. Massa = w/g = 50/10 = 5 kg → ρ = 5/0,0015 ≈ **3333 kg/m³**.
3. V_cel/V = ρ_b/ρ_f = 900/1000 = 0,9 tercelup → muncul = 1 − 0,9 = **10%**.
4. Terapung → F_A = berat = ρ_b·g·V = 800·10·0,02 = **160 N**. V_cel = F_A/(ρ_air·g) = 160/(1000·10) = **0,016 m³** (atau 80% dari volume).
5. Tercelup penuh, V sama → F_A = ρ·g·V, jadi gaya apung **lebih besar di air** karena ρ_air > ρ_minyak. Tapi kalau benda **terapung** di keduanya, fraksi tercelup = ρ_b/ρ_f → di minyak (ρ_f lebih kecil) penyebut mengecil → **fraksi tercelup lebih besar** → benda tenggelam lebih dalam di minyak. Masuk akal: fluida yang kurang rapat butuh "memeluk" volume lebih banyak untuk menahan berat yang sama.

## Rangkuman

- Gaya apung muncul karena **tekanan air di sisi bawah benda > sisi atas** — sekadar selisih dorongan, bukan gaya ajaib.
- **F_A = ρ_f · g · V_cel** dengan ρ_f massa jenis **fluida** dan V_cel volume **tercelup** — nilainya tak bergantung kedalaman selama V_cel tetap.
- **Berat semu** = berat di udara − gaya apung; selisih ini bisa dipakai mengukur volume/massa jenis benda (trik mahkota Archimedes).
- Terapung jika ρ_b < ρ_f, melayang jika ρ_b = ρ_f, tenggelam jika ρ_b > ρ_f.
- Saat terapung, **V_cel/V = ρ_b/ρ_f** — itu sebabnya cuma sebagian kecil es yang nongol di air.
