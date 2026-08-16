---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 2
part_title: Tekanan Hidrostatis
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 2: Tekanan Hidrostatis"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Tekanan Hidrostatis

## Tujuan Bagian

Di bagian ini kita kupas tuntas tekanan yang muncul di dalam zat cair yang diam. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** tekanan dalam fluida makin besar saat makin dalam — bukan cuma hafal P = ρgh.
- Menurunkan sendiri rumus P = ρ·g·h dari berat kolom air, jadi kamu paham asal-usulnya.
- Membedakan tekanan **gauge** (hidrostatis) dan tekanan **mutlak** (total), serta tahu kapan pakai yang mana.
- Lolos dari jebakan klasik: "wadah lebih lebar pasti tekanannya lebih besar" (padahal nggak).

## Konsep Mendalam: Kenapa Makin Dalam Makin Nyesek?

Coba bayangkan kamu berdiri paling bawah di tumpukan orang main "gulung-gulungan". Yang paling bawah paling sesak, kan? Karena dia nahan **berat semua orang di atasnya**. Nah, satu titik di dalam air persis seperti itu — dia menahan berat **kolom air** yang ada di atasnya. Makin dalam titiknya, makin tinggi kolom air di atas, makin berat, makin besar tekanannya. Itu intinya.

**Yuk turunkan rumusnya sendiri.** Tekanan itu definisinya gaya per luas: P = F / A. Sekarang kita cari gaya apa yang menekan satu titik di kedalaman h.

Bayangkan sebuah kolom air khayalan: alasnya luas A, tingginya h (dari permukaan sampai titik itu). Gaya yang menekan ke bawah di dasar kolom = **berat air** di dalam kolom itu, yaitu w = m·g.

- Massa air dalam kolom: m = ρ · V, dan volume kolom V = A · h. Jadi m = ρ · A · h.
- Berat kolom: w = m·g = ρ · A · h · g.
- Tekanan di dasar kolom: P = w / A = (ρ · A · h · g) / A.

Lihat — **A-nya saling coret!** Luasnya hilang. Yang tersisa:

**P = ρ · g · h**

dengan ρ = massa jenis fluida (kg/m³), g = percepatan gravitasi (≈ 10 m/s²), dan h = kedalaman titik dari permukaan (m). Satuan tekanan: pascal (Pa), dan 1 Pa = 1 N/m².

Coret-coretnya A tadi penting banget — **itulah alasan tekanan nggak peduli seberapa lebar wadahnya.** Mau kolomnya kurus kayak sedotan atau lebar kayak kolam, asalkan h-nya sama, P-nya sama. Kita bahas lagi nanti di miskonsepsi.

**Kenapa tekanan menekan ke segala arah, bukan cuma ke bawah?** Air itu fluida — partikelnya bebas bergeser. Kalau ada tekanan di satu titik, dia "diteruskan" ke semua arah: ke bawah, ke samping, bahkan ke atas. Makanya dinding kapal selam ditekan dari samping, dan telapak tanganmu di dasar ember kerasa didorong dari segala penjuru. Yang menentukan besarnya cuma satu: **kedalaman h**, bukan arah.

**Tekanan gauge vs tekanan mutlak.** Rumus P = ρgh tadi cuma menghitung tekanan dari air-nya saja — ini disebut tekanan **gauge** (atau tekanan terukur). Tapi di permukaan air kan sudah ada udara yang menekan dari atas, namanya tekanan atmosfer P₀ (≈ 100.000 Pa atau 1 atm). Kalau kamu mau tekanan **mutlak** (total) yang benar-benar dialami sebuah titik:

**P_mutlak = P₀ + ρ · g · h**

Kapan pakai yang mana? Kalau soal nanya "tekanan hidrostatis" → cukup ρgh. Kalau nanya "tekanan total/mutlak yang dirasakan penyelam" → tambahkan P₀. Hati-hati baca soalnya.

## Contoh Bertingkat

**Contoh 1 — Santai.** Seorang penyelam berada di kedalaman 3 m dalam air (ρ = 1000 kg/m³, g = 10 m/s²). Berapa tekanan hidrostatisnya, dan berapa tekanan totalnya jika tekanan udara di permukaan 100.000 Pa?

*Pembahasan:*
Tekanan hidrostatis tinggal masukkan rumus:
P = ρ·g·h = 1000 × 10 × 3 = **30.000 Pa**.
Tekanan total tambahkan atmosfer:
P_total = P₀ + ρgh = 100.000 + 30.000 = **130.000 Pa**.
Artinya penyelam itu kena tekanan 1,3 kali tekanan udara normal. Makin dalam, makin nyesek — termasuk gendang telingamu.

**Contoh 2 — Mulai mikir.** Sebuah tabung diisi minyak (ρ = 800 kg/m³) setinggi 50 cm, dan di atasnya ada lapisan air (ρ = 1000 kg/m³) setinggi 20 cm. Berapa tekanan hidrostatis di dasar tabung? (g = 10)

*Pembahasan:*
Hati-hati — ini dua lapisan fluida beda. Tekanan di dasar = jumlah tekanan dari **tiap lapisan**, karena masing-masing nyumbang berat kolomnya sendiri.
Ingat: air ada di **atas** (massa jenis lebih kecil mengapung? bukan — soal sudah menentukan susunannya, ikuti saja). Air setinggi 0,2 m, minyak setinggi 0,5 m.
- Dari air: P₁ = 1000 × 10 × 0,2 = 2.000 Pa.
- Dari minyak: P₂ = 800 × 10 × 0,5 = 4.000 Pa.
- Total di dasar: P = 2.000 + 4.000 = **6.000 Pa**.
Triknya: kalau fluida bertingkat, jumlahkan ρgh tiap lapisan. Jangan pukul rata satu ρ saja.

**Contoh 3 — Menantang (HOTS).** Dua bejana terhubung di bawah (pipa U). Sisi kiri diisi air (ρ = 1000 kg/m³), sisi kanan diisi minyak (ρ = 800 kg/m³) yang belum tercampur. Ternyata permukaan minyak lebih tinggi 5 cm dari permukaan air. Berapa selisih ketinggian itu seharusnya jika diukur dari bidang batas? Buktikan kenapa minyak lebih tinggi. Anggap kolom minyak setinggi h_m diukur dari batas, dan kolom air h_a.

*Pembahasan:*
Kuncinya: di **bidang batas terbawah** yang sama (titik di dasar tempat kedua cairan ketemu), tekanan dari kiri dan kanan harus **sama** — kalau nggak, fluida bakal mengalir sampai seimbang.
Jadi: P_kiri = P_kanan → ρ_air · g · h_a = ρ_minyak · g · h_m.
g-nya coret: 1000 · h_a = 800 · h_m → h_a / h_m = 800/1000 = 0,8.
Artinya **h_m > h_a**: kolom minyak harus lebih tinggi untuk menghasilkan tekanan yang sama, karena minyak lebih ringan (massa jenis kecil). Masuk akal kan — cairan ringan butuh kolom lebih tinggi biar "beratnya" sebanding.
Kalau h_a = 20 cm, maka h_m = h_a / 0,8 = 25 cm → selisihnya 5 cm. Cocok dengan data soal. Inilah dasar cara mengukur massa jenis pakai pipa U.

## Miskonsepsi Umum

- ❌ "Wadah yang lebih lebar/banyak airnya pasti tekanan dasarnya lebih besar." → ✅ Tekanan cuma bergantung **kedalaman h**, bukan lebar atau volume. Ingat A coret saat menurunkan rumus. Ember lebar dan gelas kurus dengan tinggi air sama → tekanan dasar **sama**. Ini paradoks hidrostatis.
- ❌ "Tekanan hidrostatis cuma menekan ke bawah." → ✅ Fluida menekan ke **segala arah** sama besar di kedalaman yang sama — ke bawah, samping, dan atas. Makanya dinding bendungan bagian dalam pun terdorong.
- ❌ "Tekanan hidrostatis dan tekanan total itu sama saja." → ✅ Beda. Hidrostatis (gauge) = ρgh, cuma dari fluida. Total (mutlak) = P₀ + ρgh, sudah termasuk tekanan udara di atas permukaan. Salah pilih bikin jawaban meleset 1 atm.
- ❌ "h itu jarak total dari dasar wadah." → ✅ h adalah kedalaman titik **diukur dari permukaan fluida ke bawah**, bukan dari dasar ke atas. Titik di permukaan punya h = 0 (tekanan hidrostatisnya nol).

## Koneksi & Aplikasi

- **Nyambung ke Hukum Pascal & bejana berhubungan:** karena tekanan di kedalaman sama selalu sama, permukaan air di bejana berhubungan selalu rata — dan tekanan bisa "diteruskan" lewat fluida (dasar dongkrak hidrolik).
- **Nyambung ke Hukum Archimedes:** gaya apung muncul justru karena tekanan di bagian **bawah** benda lebih besar daripada di atasnya (h lebih dalam) — selisih tekanan inilah yang mendorong benda ke atas.
- **Bendungan:** dindingnya dibuat **lebih tebal di bawah** karena di dasar h paling besar → tekanan paling besar, bukan karena airnya "lebih banyak di bawah".
- **Sehari-hari:** tandon air ditaruh di atas (makin tinggi → makin besar tekanan ke keran di bawah), infus digantung tinggi biar cairan mengalir masuk ke pembuluh, dan telingamu "berdenyut" saat menyelam karena tekanan di luar gendang telinga naik cepat tiap turun beberapa meter.
- **Tekanan hidrostatis pada penyelaman:** setiap turun 10 meter di air, tekanan total bertambah sekitar 1 atm (≈ 100.000 Pa). Pada kedalaman 30 meter, seorang penyelam mengalami tekanan total 4 atm (1 atm atmosfer + 3 atm hidrostatis). Tubuh manusia bisa menyesuaikan hingga batas tertentu, tapi nitrogen dari udara pernapasan mulai larut dalam darah pada tekanan tinggi — inilah penyebab **penyakit dekompresi** jika penyelam naik terlalu cepat. Gelembung nitrogen yang terbentuk di dalam darah bisa menyumbat pembuluh dan menyebabkan sakit parah. Inilah mengapa penyelam harus naik perlahan atau berhenti di kedalaman tertentu (decompression stop) untuk memberi waktu nitrogen keluar dari tubuh secara aman.
- **Bendungan — desain dinding yang lebih tebal di bawah:** dinding bendungan tidak dibuat seragam dari atas ke bawah. Bagian bawah bendungan dibuat jauh lebih tebal karena tekanan hidrostatis paling besar di dasar (h maksimum). Tekanan hidrostatis bertambah linier terhadap kedalaman, sehingga dinding bawah harus menahan gaya dorong air yang jauh lebih besar daripada dinding bagian atas. Jika dinding bendungan dibuat seragam setipis bagian atas, bagian bawah akan retak dan bendungan bisa jebol. Inilah contoh klasik penerapan langsung P = ρgh dalam teknik sipil.
- **Paradoks hidrostatis — bentuk wadah tidak penting:** tekanan di dasar wadah hanya bergantung pada **ketinggian kolom cairan**, bukan pada bentuk wadah atau volume air di dalamnya. Sebuah tabung sempit dan sebuah baskom lebar dengan tinggi air yang sama memiliki tekanan dasar yang identik. Ini disebut **paradoks hidrostatis** karena tampak melawan intuisi — kita cenderung berpikir "lebih banyak air = lebih berat = lebih besar tekanan". Tapi ingat tekanan itu gaya per luas, dan berat total air sudah "disebar" ke dasar dengan luas yang sesuai. Baskom lebar punya air lebih banyak tapi juga dasar lebih luas, sehingga rasio berat/luas (tekanan) tetap sama dengan tabung sempit.
- **Aplikasi dalam kehidupan sehari-hari — tandon air dan water hammer:** tandon air di rumah biasanya diletakkan di atap — makin tinggi tandon, makin besar tekanan air di keran lantai bawah. Namun jika tandon terlalu tinggi, tekanan bisa merusak sambungan pipa. Fenomena **water hammer** (palu air) terjadi ketika katup ditutup tiba-tiba dan gelombang tekanan merambat balik melalui pipa — menghasilkan benturan keras yang bisa memecahkan pipa. Untuk mencegahnya, pipa dilengkapi dengan kantong udara (air chamber) yang bertindak sebagai bantalan yang menyerap lonjakan tekanan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Hitung tekanan hidrostatis pada kedalaman 8 m dalam air laut (ρ = 1030 kg/m³, g = 10).
2. Pada kedalaman berapa tekanan hidrostatis dalam air tawar (ρ = 1000) mencapai 1 atm (100.000 Pa)? (g = 10)
3. Sebuah bak diisi air setinggi 2 m. Berapa tekanan **total** di dasarnya jika tekanan atmosfer 101.000 Pa? (ρ = 1000, g = 10)
4. Tabung berisi air (ρ = 1000) setinggi 30 cm di atas raksa (ρ = 13.600) setinggi 10 cm. Berapa tekanan hidrostatis di dasar? (g = 10)
5. (HOTS) Pipa U berisi air di kiri dan cairan X di kanan. Diukur dari bidang batas, kolom air 16 cm dan kolom X 20 cm dengan tekanan seimbang. Berapa massa jenis cairan X?

### Kunci Jawaban

1. P = 1030 × 10 × 8 = **82.400 Pa**.
2. h = P / (ρg) = 100.000 / (1000 × 10) = **10 m** (jadi tiap 10 m air tawar ≈ 1 atm).
3. P_total = 101.000 + (1000 × 10 × 2) = 101.000 + 20.000 = **121.000 Pa**.
4. Dari air: 1000 × 10 × 0,3 = 3.000 Pa. Dari raksa: 13.600 × 10 × 0,1 = 13.600 Pa. Total = **16.600 Pa**.
5. Seimbang → ρ_air · h_air = ρ_X · h_X → 1000 × 16 = ρ_X × 20 → ρ_X = 16.000/20 = **800 kg/m³**.

## Rangkuman

- Tekanan hidrostatis muncul karena **berat kolom fluida** di atas suatu titik; makin dalam, makin besar.
- Rumusnya **P = ρ·g·h**, diturunkan dari P = berat kolom / luas — luas A coret, makanya tekanan **tak bergantung bentuk/lebar wadah** (paradoks hidrostatis).
- Fluida menekan ke **segala arah** sama besar di kedalaman yang sama; yang menentukan cuma kedalaman h (diukur dari permukaan).
- Tekanan **total/mutlak** = P₀ + ρgh; tekanan **gauge/hidrostatis** = ρgh saja. Baca soal: yang ditanya yang mana.
- Untuk fluida bertingkat, jumlahkan ρgh tiap lapisan. Konsep ini jadi fondasi Pascal, bejana berhubungan, dan Archimedes.
