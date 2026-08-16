---
source_slug: fisika-gejala-kuantum-fase-f
part: 3
part_title: Efek Fotolistrik
label: "Fisika - Gejala Kuantum (Fase F) — Bahan Ajar · Bag. 3: Efek Fotolistrik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Gejala Kuantum
difficulty: Menantang (HOTS)
---
# Efek Fotolistrik

## Tujuan Bagian

Di bagian ini kita bedah satu eksperimen yang bikin fisika klasik bertekuk lutut — dan
yang bikin Einstein dapat Nobel (bukan relativitasnya, lho!). Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** cahaya redup berfrekuensi tinggi bisa melepas elektron, tapi cahaya
  super terang berfrekuensi rendah malah nggak — sesuatu yang mustahil kalau cahaya cuma gelombang.
- Menurunkan dan memaknai persamaan Einstein Ek = h·f − W₀, bukan sekadar hafal.
- Membaca grafik Ek vs f: kenapa gradiennya h dan potongan sumbunya f₀.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan klasik "lebih terang = elektron lebih kencang".

## Konsep Mendalam: Kenapa Gelombang Gagal, Foton Menang

Coba bayangkan kamu di tepi pantai. Ombak besar (intensitas tinggi) datang pelan-pelan,
lama-lama bisa nyeret batu di pinggir. Dalam pandangan **gelombang**, cahaya juga begitu:
makin terang (makin besar amplitudo), makin banyak energi yang ditumpuk ke logam, jadi
cepat atau lambat elektron pasti kelepas — tinggal sabar nunggu energinya numpuk cukup.

Tapi eksperimen bilang: **salah total.** Ada tiga fakta nakal yang nggak mau nurut teori gelombang:

1. **Ada frekuensi ambang f₀.** Kalau frekuensi cahaya di bawah f₀, elektron **nggak lepas sama
   sekali** — mau kamu terangin pakai laser sejuta watt pun percuma. Gelombang nggak bisa
   jelasin ini: harusnya cukup terang = cukup energi, kan?
2. **Tidak ada jeda waktu.** Begitu frekuensinya pas, elektron lepas **seketika** (orde
   nanodetik), bahkan untuk cahaya redup. Padahal teori gelombang meramalkan harus nunggu
   energi "numpuk" dulu — bisa hitungan detik sampai menit.
3. **Energi kinetik elektron cuma bergantung frekuensi, bukan kecerahan.** Naikin kecerahan
   cuma nambah **jumlah** elektron, bukan kecepatannya. Mau lebih kencang? Naikin frekuensinya.

Nah, kenapa sih bisa begini? Di sinilah ide gila Einstein (1905) masuk. Dia bilang: cahaya
itu nggak datang sebagai aliran energi yang mulus, tapi sebagai **butiran-butiran energi**
yang disebut **foton**. Tiap foton bawa energi sebesar:

> **E = h · f**

dengan h = konstanta Planck = 6,63×10⁻³⁴ J·s. Perhatikan: energi tiap butir cuma ditentukan
**frekuensi**, bukan banyaknya butir.

Sekarang semuanya jadi masuk akal. Bayangin melepas elektron itu kayak **menjatuhkan satu
boneka dari rak lewat lemparan koin** — satu elektron cuma boleh ditabrak satu foton (tabrakan
satu-lawan-satu). Kalau koinmu terlalu ringan (foton energi rendah / frekuensi rendah), mau
kamu lempar sejuta koin pun bonekanya nggak akan jatuh. Tapi satu koin berat (frekuensi tinggi)
langsung berhasil. **Kecerahan = banyaknya koin**; **frekuensi = berat tiap koin.** Itu sebabnya
terang nambah jumlah elektron, frekuensi nambah energinya.

**Yuk turunkan rumusnya.** Untuk nyopot satu elektron dari cengkeraman logam, foton harus
"bayar ongkos" minimum dulu. Ongkos ini namanya **fungsi kerja W₀** — energi paling sedikit
buat ngelepas elektron yang paling longgar dari permukaan. Karena tepat di ambang elektron
lepas dengan kecepatan nyaris nol, ongkos itu sama dengan energi foton di frekuensi ambang:

> **W₀ = h · f₀**

Energi foton yang datang dipakai: sebagian buat bayar ongkos W₀, sisanya jadi gerak (energi
kinetik) elektron. Ini cuma hukum kekekalan energi:

> energi foton = ongkos lepas + energi gerak elektron
> h·f = W₀ + Ek

Susun ulang, dapat persamaan andalan Einstein:

> **Ek(maks) = h·f − W₀ = h·(f − f₀)**

Kenapa ada label "maks"? Karena W₀ itu ongkos **paling murah** (elektron terluar). Elektron
yang lebih dalam butuh ongkos lebih besar, jadi keluarnya lebih lambat. Yang punya Ek tertinggi
adalah yang bayar ongkos termurah → makanya Ek **maksimum**. Dan kalau h·f < W₀? Energi fotonnya
nggak cukup bayar ongkos → **nol elektron lepas**, titik.

**Baca grafiknya.** Kalau Ek diplot terhadap f, persamaan Ek = h·f − W₀ itu bentuknya y = mx + c:
- **Gradien = h** (konstanta Planck) — sama untuk SEMUA logam, makanya garisnya selalu sejajar.
- **Potong sumbu-f di f₀** (saat Ek = 0) — beda-beda tiap logam.
- **Potong sumbu-Ek di −W₀** (perpanjang garis ke f = 0).

Elegannya: dari kemiringan garis, Robert Millikan justru mengukur nilai h secara eksperimen
dan cocok persis sama ramalan Einstein. Itulah kenapa efek fotolistrik dianggap bukti paling
telak bahwa cahaya itu butiran.

## Contoh Bertingkat

**Contoh 1 — Santai.** Logam dengan fungsi kerja W₀ = 3,0×10⁻¹⁹ J disinari cahaya berfrekuensi
f = 1,0×10¹⁵ Hz. Berapa energi kinetik maksimum fotoelektronnya? (h = 6,63×10⁻³⁴ J·s)

*Pembahasan:*
Hitung dulu energi tiap foton: E = h·f = 6,63×10⁻³⁴ × 1,0×10¹⁵ = 6,63×10⁻¹⁹ J.
Bayar ongkos W₀, sisanya jadi gerak: Ek = E − W₀ = 6,63×10⁻¹⁹ − 3,0×10⁻¹⁹ = **3,63×10⁻¹⁹ J**.
Cek cepat: E > W₀, jadi elektron memang lepas. Beres.

**Contoh 2 — Mulai mikir.** Logam natrium punya frekuensi ambang f₀ = 5,5×10¹⁴ Hz. Disinari
cahaya ungu berpanjang gelombang λ = 400 nm. Apakah elektron lepas? Kalau ya, berapa Ek-nya?
(c = 3×10⁸ m/s, h = 6,63×10⁻³⁴ J·s)

*Pembahasan:*
Frekuensi cahaya dulu: f = c/λ = 3×10⁸ / (400×10⁻⁹) = 7,5×10¹⁴ Hz.
Bandingkan: f = 7,5×10¹⁴ Hz > f₀ = 5,5×10¹⁴ Hz → **ya, elektron lepas** (frekuensinya di atas ambang).
Pakai bentuk selisih frekuensi biar ringkas: Ek = h·(f − f₀) = 6,63×10⁻³⁴ × (7,5 − 5,5)×10¹⁴
= 6,63×10⁻³⁴ × 2,0×10¹⁴ = **1,33×10⁻¹⁹ J**.

**Contoh 3 — Menantang (HOTS).** Saat logam disinari cahaya berfrekuensi f, fotoelektron
tercepat punya Ek = 2,0 eV. Frekuensinya dinaikkan jadi 2f, ternyata Ek jadi 5,0 eV. Tentukan
fungsi kerja logam (dalam eV) dan berapa Ek kalau frekuensinya dijadikan 3f.

*Pembahasan:*
Tulis dua persamaan dari Ek = h·f − W₀:
- (1) h·f − W₀ = 2,0
- (2) h·(2f) − W₀ = 5,0 → 2h·f − W₀ = 5,0
Kurangkan (2) − (1): (2h·f − h·f) = 5,0 − 2,0 → **h·f = 3,0 eV**.
Masukkan ke (1): 3,0 − W₀ = 2,0 → **W₀ = 1,0 eV**.
Sekarang frekuensi 3f: Ek = h·(3f) − W₀ = 3×(3,0) − 1,0 = 9,0 − 1,0 = **8,0 eV**.
Perhatikan polanya: tiap nambah h·f sebesar 3,0 eV, Ek naik 3,0 eV juga — karena gradiennya
konstan (itu si h). Hubungan Ek–f memang garis lurus.

## Miskonsepsi Umum

- ❌ "Cahaya yang lebih terang bikin elektron keluar lebih kencang." → ✅ Kecerahan cuma nambah
  **jumlah** foton, jadi nambah **jumlah** elektron yang lepas (arusnya naik) — tapi energi tiap
  elektron tetap, sebab itu ditentukan frekuensi tiap foton, bukan banyaknya. Mau lebih kencang?
  Naikin **frekuensi**, bukan kecerahan.
- ❌ "Kalau cahayanya cukup terang, frekuensi rendah pun lama-lama bisa melepas elektron." → ✅
  Tabrakan itu satu foton ke satu elektron. Kalau satu foton energinya < W₀, dia gagal — dan
  sejuta foton lemah tetap masing-masing gagal. Frekuensi di bawah f₀ = **nol** elektron, mau
  seterang apa pun.
- ❌ "Semua elektron yang lepas punya energi kinetik sama, yaitu h·f." → ✅ Yang h·f itu energi
  **foton**, bukan elektron. Elektron masih harus bayar ongkos minimal W₀, dan elektron yang
  lebih dalam bayar lebih mahal. Makanya yang kita hitung adalah Ek **maksimum** (Ek = h·f − W₀),
  energi elektron terluar; sisanya punya Ek lebih kecil.
- ❌ "Frekuensi ambang f₀ itu sifat cahayanya." → ✅ f₀ itu sifat **logamnya** (lewat W₀ = h·f₀).
  Logam beda punya f₀ beda. Cahaya cuma punya satu frekuensi f; lepas-tidaknya elektron itu hasil
  membandingkan f cahaya dengan f₀ logam.

## Koneksi & Aplikasi

- **Nyambung ke Bag. 1–2 bab ini:** efek fotolistrik adalah lanjutan langsung dari ide kuantum
  Planck (E = h·f). Planck mengkuantisasi energi getaran, Einstein berani bilang cahayanya sendiri
  yang berbutir. Ini juga pasangan dari **efek Compton** — dua-duanya bukti cahaya bersifat partikel,
  dan jadi separuh dari **dualisme gelombang–partikel**.
- **Panel surya (sel fotovoltaik):** foton Matahari melepas elektron di semikonduktor → mengalir
  jadi arus listrik. Itu sebabnya panel surya dirancang menyerap rentang frekuensi tertentu.
- **Sensor kamera (CCD/CMOS):** tiap piksel menghitung foton yang datang dan mengubahnya jadi sinyal
  listrik — makin banyak foton (makin terang), makin besar sinyalnya. Persis prinsip "kecerahan = jumlah foton".
- **Detektor & saklar cahaya:** lampu jalan otomatis, pintu sensor, dan alarm yang nyala saat berkas
  cahaya terputus — semua berdiri di atas efek fotolistrik.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (h = 6,63×10⁻³⁴ J·s, c = 3×10⁸ m/s, 1 eV = 1,6×10⁻¹⁹ J)

1. Logam berfungsi kerja W₀ = 4,0×10⁻¹⁹ J disinari cahaya berfrekuensi 8,0×10¹⁴ Hz. Apakah elektron
   lepas? Kalau ya, berapa Ek maksimumnya?
2. Frekuensi ambang sebuah logam f₀ = 6,0×10¹⁴ Hz. Berapa fungsi kerja logam itu (dalam joule)?
3. Cahaya berpanjang gelombang 500 nm menyinari logam dengan W₀ = 2,0×10⁻¹⁹ J. Hitung Ek maksimum
   fotoelektronnya.
4. Pada grafik Ek (sumbu-y) terhadap f (sumbu-x), sebuah logam menghasilkan garis lurus yang memotong
   sumbu-f di 5,0×10¹⁴ Hz. Berapa fungsi kerja logam itu? Apa makna fisis gradien garisnya?
5. (HOTS) Logam A dan B disinari cahaya yang sama. f₀ logam A lebih kecil daripada f₀ logam B. Untuk
   cahaya berfrekuensi f yang melampaui kedua ambang, logam mana yang fotoelektronnya lebih cepat?
   Jelaskan dari persamaan Einstein.

## Kunci Jawaban

1. E = h·f = 6,63×10⁻³⁴ × 8,0×10¹⁴ = 5,30×10⁻¹⁹ J. Karena E > W₀, elektron lepas.
   Ek = 5,30×10⁻¹⁹ − 4,0×10⁻¹⁹ = **1,30×10⁻¹⁹ J**.
2. W₀ = h·f₀ = 6,63×10⁻³⁴ × 6,0×10¹⁴ = **3,98×10⁻¹⁹ J**.
3. f = c/λ = 3×10⁸ / (500×10⁻⁹) = 6,0×10¹⁴ Hz; E = h·f = 6,63×10⁻³⁴ × 6,0×10¹⁴ = 3,98×10⁻¹⁹ J.
   Ek = 3,98×10⁻¹⁹ − 2,0×10⁻¹⁹ = **1,98×10⁻¹⁹ J**.
4. Potong sumbu-f = f₀ = 5,0×10¹⁴ Hz → W₀ = h·f₀ = 6,63×10⁻³⁴ × 5,0×10¹⁴ = **3,32×10⁻¹⁹ J**.
   Gradiennya = **konstanta Planck h** (sama untuk semua logam).
5. Persamaan Ek = h·(f − f₀). Untuk f yang sama, makin **kecil** f₀ makin **besar** (f − f₀), jadi
   Ek lebih besar. Karena f₀ A < f₀ B (artinya W₀ A < W₀ B), **logam A** yang fotoelektronnya lebih
   cepat — ongkos lepasnya lebih murah, jadi sisa energinya lebih banyak.

## Rangkuman

- Cahaya datang sebagai **butiran foton** berenergi **E = h·f**; tabrakan ke elektron itu
  satu-lawan-satu — itulah kunci semua keanehan efek fotolistrik.
- **Frekuensi ambang f₀** sifat **logam**: kalau f cahaya < f₀, **nol** elektron lepas, seberapa pun terangnya.
- Persamaan Einstein: **Ek(maks) = h·f − W₀ = h·(f − f₀)**, dengan **W₀ = h·f₀** = ongkos minimum lepas.
- **Kecerahan = jumlah foton** → nambah jumlah elektron (arus); **frekuensi** → nentukan energi tiap elektron.
- Grafik Ek vs f = garis lurus: **gradien = h** (sama semua logam), **potong sumbu-f = f₀**, potong sumbu-Ek = −W₀.
