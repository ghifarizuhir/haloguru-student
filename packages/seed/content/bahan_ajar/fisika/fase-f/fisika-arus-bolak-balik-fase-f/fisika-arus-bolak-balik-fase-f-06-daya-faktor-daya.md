---
source_slug: fisika-arus-bolak-balik-fase-f
part: 6
part_title: Daya dan Faktor Daya
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 6: Daya dan Faktor Daya"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Daya dan Faktor Daya

## Tujuan Bagian

Di bagian ini kita kupas tuntas soal daya pada rangkaian AC — kenapa "daya yang dibayar"
beda sama "daya yang kepakai". Setelah selesai, kamu bakal bisa:
- Menjelaskan **dari mana** rumus P = Vef·Ief·cos φ muncul, bukan cuma hafal.
- Membedakan daya nyata, daya semu, dan daya reaktif — dan tahu kenapa mereka membentuk
  segitiga siku-siku.
- Menghitung faktor daya dan mengerti maknanya sampai ke tagihan listrik pabrik.
- Lolos dari jebakan klasik soal cos φ yang sering bikin teman-temanmu tertukar.

## Konsep Mendalam: Kenapa Ada Daya yang "Hilang"?

Coba mulai dari hal paling sederhana. Pada rangkaian DC, daya itu gampang: P = V·I, titik.
Setiap watt yang masuk jadi panas atau cahaya. Tapi di AC, ada hal aneh — kamu kasih
tegangan dan arus mengalir, tapi sebagian daya seolah **balik lagi** ke sumber tanpa pernah
jadi apa-apa. Kok bisa?

Kuncinya satu kata: **beda fase**. Pada rangkaian AC, tegangan dan arus belum tentu naik-turun
bareng. Kalau ada induktor atau kapasitor, arus jadi "ketinggalan" atau "mendahului" tegangan
sejauh sudut φ. Nah, daya sesaat itu kan p = v·i. Yuk pikirkan: kalau di suatu saat v positif
tapi i sudah negatif (karena ketinggalan fase), maka p = v·i jadi **negatif** — artinya pada
saat itu komponen justru **mengembalikan** energi ke sumber, bukan menyerapnya.

**Yuk turunkan rumusnya.** Tegangan dan arus AC:
- v = Vmaks·sin(ωt)
- i = Imaks·sin(ωt − φ)

Daya sesaat p = v·i = Vmaks·Imaks·sin(ωt)·sin(ωt − φ). Pakai identitas trigonometri
sin A·sin B = ½[cos(A−B) − cos(A+B)], jadi:

p = ½·Vmaks·Imaks·[cos φ − cos(2ωt − φ)]

Perhatikan dua suku itu. Suku **cos(2ωt − φ)** berosilasi cepat (frekuensi 2ω) dan kalau
dirata-rata satu periode hasilnya **nol** — ini bagian daya yang cuma bolak-balik. Yang
tersisa sebagai daya rata-rata cuma suku **cos φ**:

P_rata = ½·Vmaks·Imaks·cos φ

Karena Vef = Vmaks/√2 dan Ief = Imaks/√2, maka ½·Vmaks·Imaks = Vef·Ief. Jadi:

**P = Vef·Ief·cos φ**

Nah, dari sinilah cos φ muncul — dia bukan hiasan rumus, tapi **penjaga** yang nentuin
berapa persen daya yang beneran kepakai. Kalau φ = 0 (resistif murni, v dan i sefase),
cos φ = 1, semua kepakai. Kalau φ = 90° (induktor/kapasitor murni), cos φ = 0, dan
P = 0 — komponennya sama sekali nggak "membakar" energi, cuma numpang lewat.

**Tiga daya, satu segitiga.** Dari sini muncul tiga besaran:
- **Daya nyata P = Vef·Ief·cos φ** (watt, W) — yang beneran jadi kerja, cuma dari resistor.
- **Daya semu S = Vef·Ief** (volt-ampere, VA) — daya total yang "kelihatan" dari sumber,
  cuek sama fase.
- **Daya reaktif Q = Vef·Ief·sin φ** (VAR) — yang dipinjam-balikin induktor & kapasitor.

Kenapa hubungannya **S² = P² + Q²**? Karena P pakai cos φ dan Q pakai sin φ, sedangkan
sin²φ + cos²φ = 1. Coba: P² + Q² = (Vef·Ief)²(cos²φ + sin²φ) = (Vef·Ief)² = S². Persis
Pythagoras — makanya digambar sebagai **segitiga daya** siku-siku, dengan P alas, Q tegak,
S sisi miring, dan sudut antara P dan S itu φ yang sama.

**Faktor daya** tinggal perbandingannya: cos φ = P/S. Dan karena pada rangkaian RLC seri
cos φ = R/Z (ingat segitiga impedansi dari bagian sebelumnya — bentuknya identik!), kamu
bisa hitung faktor daya cukup dari R dan Z tanpa tahu sudutnya dulu.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Rangkaian AC punya Z = 50 Ω, R = 30 Ω, dan tegangan efektif 100 V.
Cari Ief, cos φ, P, dan S.

*Pembahasan:*
Ief = Vef/Z = 100/50 = **2 A**.
cos φ = R/Z = 30/50 = **0,6**.
P = Vef·Ief·cos φ = 100·2·0,6 = **120 W**.
S = Vef·Ief = 100·2 = **200 VA**.
Jadi dari 200 VA yang "ditarik" sumber, cuma 120 W yang beneran kepakai. Efisiensinya 60%.

**Contoh 2 — Menengah.** Sebuah motor listrik menyerap daya nyata 600 W pada tegangan
220 V dengan faktor daya 0,75. Berapa arus efektif yang ditarik motor, dan berapa daya
reaktifnya?

*Pembahasan:*
Dari P = Vef·Ief·cos φ → Ief = P/(Vef·cos φ) = 600/(220·0,75) = 600/165 ≈ **3,64 A**.
Daya semu S = Vef·Ief = 220·3,64 ≈ 800 VA (cek: P/cos φ = 600/0,75 = 800 VA, cocok).
Daya reaktif Q = √(S² − P²) = √(800² − 600²) = √(640000 − 360000) = √280000 ≈ **529 VAR**.
Perhatikan: arus yang ditarik (3,64 A) lebih besar dari yang "perlu" andai cos φ = 1
(yang cuma butuh 600/220 ≈ 2,73 A). Faktor daya rendah = arus boros.

**Contoh 3 — Menantang (HOTS).** Pabrik menyerap daya nyata 9 kW pada 220 V dengan faktor
daya 0,6 (tertinggal, karena beban induktif). Manajer ingin memperbaiki faktor daya jadi
0,9. Berapa daya reaktif yang harus "dibuang" oleh kapasitor bank, dan kenapa arus jaringan
jadi turun?

*Pembahasan:*
Daya nyata P tetap 9 kW (kapasitor nggak nambah/ngurangin kerja berguna).
Kondisi awal: cos φ₁ = 0,6 → sin φ₁ = √(1−0,6²) = 0,8 → Q₁ = P·tan φ₁ = P·(sin/cos) =
9·(0,8/0,6) = 9·1,333 = **12 kVAR**.
Kondisi target: cos φ₂ = 0,9 → sin φ₂ = √(1−0,81) = √0,19 ≈ 0,436 → tan φ₂ ≈ 0,484 →
Q₂ = 9·0,484 ≈ **4,36 kVAR**.
Kapasitor harus menyuplai selisihnya: Qc = Q₁ − Q₂ = 12 − 4,36 ≈ **7,64 kVAR**.
Kenapa arus turun? Karena S = P/cos φ. Awalnya S₁ = 9/0,6 = 15 kVA → I₁ = 15000/220 ≈ 68 A.
Setelah perbaikan S₂ = 9/0,9 = 10 kVA → I₂ = 10000/220 ≈ 45 A. Daya berguna sama, tapi
arus jaringan turun dari 68 A ke 45 A — kabel adem, rugi-rugi I²R mengecil, tagihan turun.

## Miskonsepsi Umum

- ❌ "Daya semu S itu daya yang terbuang." → ✅ S bukan daya yang terbuang, tapi **total**
  daya yang harus disediakan sumber/kabel (S² = P² + Q²). Yang "terbuang" dari sisi kerja
  adalah bagian reaktif Q — dan itu pun nggak hilang jadi panas, cuma bolak-balik. Tetap
  bikin rugi karena arusnya beneran mengalir di kabel.
- ❌ "Memperbaiki faktor daya menaikkan daya yang kepakai (P)." → ✅ P **tidak berubah**.
  Mesin tetap butuh kerja yang sama. Yang turun adalah daya semu S dan arus jaringan,
  bukan daya nyatanya.
- ❌ "cos φ kecil berarti tegangannya kecil." → ✅ cos φ nggak ada urusannya sama besar
  tegangan. Dia cuma soal **beda fase** v dan i. Tegangan 220 V tetap 220 V; cos φ rendah
  artinya arus ketinggalan jauh dari tegangan.
- ❌ "Kapasitor menghasilkan daya, makanya tagihan turun." → ✅ Kapasitor nggak menghasilkan
  daya nyata. Dia menyimpan dan melepas energi reaktif yang berlawanan fase dengan induktor,
  jadi keduanya saling **meniadakan**. Arus reaktif nggak perlu lagi ditarik dari sumber.

## Koneksi & Aplikasi

- **Nyambung ke segitiga impedansi:** segitiga daya (P, Q, S) itu kembaran segitiga impedansi
  (R, X, Z) dari bagian rangkaian RLC. Sudut φ-nya sama persis. Kalau kamu sudah paham yang
  satu, yang lain langsung kebuka — tinggal kali Vef·Ief.
- **Saat resonansi:** di frekuensi resonansi, XL = XC, sehingga Q induktor dan kapasitor
  saling habis → φ = 0 → cos φ = 1. Seluruh daya semu jadi daya nyata, efisiensi 100%.
- **Di dunia nyata:** perusahaan listrik (PLN) men-denda pelanggan industri yang cos φ-nya
  di bawah ambang (biasanya 0,85) lewat tagihan kVARh. Makanya pabrik wajib pasang kapasitor
  bank — bukan karena baik hati, tapi karena dompet. Di rumah, banyak beban resistif (setrika,
  pemanas) jadi cos φ-mu sudah dekat 1; makanya rumahan nggak kena urusan ini.

## Latihan Mandiri

Kerjakan dulu sendiri ya, baru intip kunci.

1. Rangkaian AC: Vef = 120 V, Ief = 5 A, cos φ = 0,8. Hitung P, S, dan Q.
2. Sebuah lampu pijar (resistif murni) 100 W dipasang pada 220 V AC. Berapa faktor dayanya,
   dan berapa daya semunya?
3. Motor menyerap S = 1000 VA dengan faktor daya 0,5. Berapa daya nyata yang dipakai, dan
   berapa daya reaktifnya?
4. (HOTS) Dua beban dipasang paralel pada sumber yang sama: beban A menyerap P = 800 W,
   Q = 600 VAR; beban B menyerap P = 1200 W, Q = 1600 VAR. Berapa daya semu total dan
   faktor daya total sistem? (petunjuk: jumlahkan P dan Q dulu, baru hitung S)
5. (HOTS) Kenapa pada beban induktif murni (cos φ = 0) sumber tetap harus mengalirkan arus,
   padahal P = 0 dan "tidak ada kerja"? Jelaskan dengan bahasa daya reaktif.

## Kunci Jawaban

1. P = 120·5·0,8 = **480 W**; S = 120·5 = **600 VA**; Q = √(600²−480²) = √(360000−230400)
   = √129600 = **360 VAR** (atau Q = S·sin φ = 600·0,6 = 360 VAR).
2. Resistif murni → φ = 0 → **cos φ = 1**; karena cos φ = 1, S = P = **100 VA**.
3. P = S·cos φ = 1000·0,5 = **500 W**; Q = √(1000²−500²) = √750000 ≈ **866 VAR**.
4. P_total = 800+1200 = 2000 W; Q_total = 600+1600 = 2200 VAR; S = √(2000²+2200²) =
   √(4.000.000+4.840.000) = √8.840.000 ≈ **2973 VA**; cos φ = P/S = 2000/2973 ≈ **0,67**.
   (Catatan: daya nyata dijumlah biasa, tapi daya semu TIDAK boleh dijumlah langsung —
   harus lewat P dan Q dulu.)
5. Pada induktor arus tetap mengalir untuk mengisi medan magnet tiap seperempat siklus, lalu
   energinya dikembalikan ke sumber seperempat siklus berikutnya. Jadi arus nyata mengalir
   bolak-balik (daya reaktif Q ≠ 0) walau rata-ratanya nol kerja. Sumber & kabel tetap
   "merasakan" arus itu — itulah kenapa daya reaktif tetap merepotkan meski P = 0.

## Rangkuman

- Pada AC, beda fase φ bikin sebagian daya cuma bolak-balik; rata-rata daya = ½Vmaks·Imaks·cos φ
  = **Vef·Ief·cos φ**. Dari sinilah faktor daya muncul.
- Tiga daya: **P = Vef·Ief·cos φ** (W, kerja berguna), **S = Vef·Ief** (VA, total), dan
  **Q = Vef·Ief·sin φ** (VAR, reaktif). Hubungannya **S² = P² + Q²** — segitiga daya.
- **Faktor daya cos φ = P/S = R/Z**; nilainya 0–1, makin dekat 1 makin efisien.
- Memperbaiki faktor daya (kapasitor bank) menurunkan S dan arus jaringan, **bukan** P —
  mesin tetap butuh kerja yang sama, tapi kabel jadi lebih hemat.
- Saat resonansi cos φ = 1 → seluruh daya semu jadi daya nyata; daya semu beban paralel
  TIDAK boleh dijumlah langsung — jumlahkan P dan Q dulu, baru hitung S.
