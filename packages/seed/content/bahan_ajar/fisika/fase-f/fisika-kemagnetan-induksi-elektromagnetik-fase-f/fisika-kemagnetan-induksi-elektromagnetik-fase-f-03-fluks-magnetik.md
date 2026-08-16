---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
part: 3
part_title: Fluks Magnetik
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar · Bag. 3: Fluks Magnetik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Fluks Magnetik

## Tujuan Bagian

Bagian ini sengaja dibikin "kalem" — fluks itu bukan rumus seram, dia cuma alat hitung
sebelum kamu masuk ke bagian paling keren: magnet bikin listrik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** fluks dihitung pakai cos θ, bukan sin θ atau yang lain.
- Membaca arti tiap huruf di Φ = B · A · cos θ dan tahu mana yang lagi berubah di sebuah soal.
- Mengerjakan soal fluks dari yang santai sampai yang HOTS (fluks pada bidang miring & kumparan N lilitan).
- Lolos dari jebakan sudut θ yang paling sering bikin teman-temanmu salah pasang.

## Konsep Mendalam: Kenapa Harus cos θ?

Di ringkasan kamu sudah tahu **fluks magnetik Φ** itu "berapa banyak garis medan yang
nembus sebuah bidang", satuannya **weber (Wb)**. Tapi pertanyaan yang jarang dijawab:
kok rumusnya pakai **cos θ**, dan kenapa θ diukur dari **garis normal**, bukan dari
permukaannya langsung?

Yuk pelan-pelan. Bayangkan medan magnet seragam B nembus sebuah bingkai kawat seluas A.

Kalau medannya **tegak lurus** bidang (nembus lurus dari depan), semua garis lewat penuh —
fluksnya maksimal. Logis. Sekarang miringkan bingkainya. Begitu miring, bingkai itu "terlihat
lebih sempit" dari sudut pandang garis medan. Yang penting buat fluks bukan luas asli A,
tapi **luas bayangan** bidang itu kalau diproyeksikan tegak lurus terhadap medan. Dan luas
bayangan itu = A · cos θ. Jadi:

Φ = B · (A cos θ) = **B · A · cos θ**

Nah, **θ-nya diukur dari mana?** Di sinilah sumber kebingungan nomor satu. θ itu sudut antara
arah **B** dan **garis normal** bidang (garis khayal yang tegak lurus permukaan). Kenapa dari
normal? Karena "nembus paling penuh" = "searah normal". Saat B sejajar normal (θ = 0°),
nembusnya sempurna, cos 0° = 1, fluks maksimal. Masuk akal kan?

Ekstrem yang lain: kalau B **sejajar** permukaan bidang, garis medan cuma menyusur lewat,
nggak nembus sama sekali. Di kondisi itu B **tegak lurus** terhadap normal → θ = 90° →
cos 90° = 0 → fluks nol. Persis seperti yang seharusnya.

> **Inti yang harus nempel:** θ = 0° artinya medan **tegak lurus bidang** (fluks maksimal),
> θ = 90° artinya medan **sejajar bidang** (fluks nol). Kebalik dari intuisi pertama
> kebanyakan orang — makanya banyak yang salah. Pegang baik-baik.

**Kalau kumparannya banyak lilitan.** Sering kawatnya digulung jadi N lilitan. Tiap lilitan
"merasakan" fluks yang sama, jadi total fluks yang dirasakan kumparan:

Φ_total = N · B · A · cos θ

Kadang ditulis sebagai NΦ dan disebut **fluks gandeng** (flux linkage). Ini yang nanti
dipakai di hukum Faraday — makanya N sering nongol di rumus GGL induksi.

**Cek satuan biar nggak ngapal buta:** weber = tesla × meter². Jadi 1 Wb = 1 T·m².
Kalau hasil hitunganmu satuannya bukan T·m², berarti ada yang kebalik.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah bingkai kawat persegi sisi 20 cm berada di medan magnet
seragam 0,5 T. Berapa fluks jika medan tegak lurus bidang? (gunakan satuan SI)

*Pembahasan:*
Ubah dulu ke meter: sisi 20 cm = 0,2 m, jadi A = 0,2 × 0,2 = 0,04 m².
"Tegak lurus bidang" → θ = 0° → cos 0° = 1.
Φ = B · A · cos θ = 0,5 · 0,04 · 1 = **0,02 Wb**.
Selesai. Hati-hati cm² → m²: 1 cm² = 0,0001 m², gampang kelewat.

**Contoh 2 — Mulai mikir.** Bingkai yang sama (A = 0,04 m², B = 0,5 T) sekarang dimiringkan
sampai medan membentuk sudut **60° terhadap garis normal** bidang. Berapa fluksnya? Lalu,
berapa sudut **kemiringan bidang terhadap medan** saat itu?

*Pembahasan:*
θ = 60° (sudah relatif normal, tinggal pakai). cos 60° = 0,5.
Φ = 0,5 · 0,04 · 0,5 = **0,01 Wb** — separuh dari Contoh 1.
Pertanyaan kedua jebakannya halus: sudut bidang terhadap medan = 90° − θ = 90° − 60° =
**30°**. Jadi "bidang miring 30° dari arah medan" itu **sama** dengan "medan 60° dari normal".
Kalau soal ngomong "sudut antara bidang dan medan", jangan langsung colok ke cos — konversi
dulu ke sudut-normal.

**Contoh 3 — Menantang (HOTS).** Kumparan **200 lilitan**, tiap lilitan lingkaran
berjari-jari 5 cm, ada di medan 0,8 T. Mula-mula bidang kumparan tegak lurus medan, lalu
diputar 90° sampai bidangnya sejajar medan. (a) Hitung fluks gandeng awal dan akhir.
(b) Berapa **perubahan** fluks gandeng-nya? (π ≈ 3,14)

*Pembahasan:*
Luas satu lilitan: A = π·r² = 3,14 · (0,05)² = 3,14 · 0,0025 = 0,00785 m².
(a) Awal — bidang ⊥ medan → θ = 0° → cos 0° = 1:
Φ_awal = N·B·A·cos θ = 200 · 0,8 · 0,00785 · 1 = **1,256 Wb**.
Akhir — bidang sejajar medan → θ = 90° → cos 90° = 0:
Φ_akhir = 200 · 0,8 · 0,00785 · 0 = **0 Wb**.
(b) Perubahan: ΔΦ = Φ_akhir − Φ_awal = 0 − 1,256 = **−1,256 Wb** (besarnya 1,256 Wb).
Tanda minusnya berarti fluks gandeng **berkurang**. Nah, ΔΦ yang nggak nol inilah yang nanti
bikin arus induksi muncul — bocoran buat bagian berikutnya.

## Miskonsepsi Umum

- ❌ "θ itu sudut antara medan dan permukaan bidang." → ✅ θ diukur dari **garis normal**
  (tegak lurus permukaan), bukan dari permukaannya. Kalau soal kasih sudut "antara medan dan
  bidang" = α, maka θ yang dipakai = **90° − α**. Salah pasang di sini bikin cos jadi sin.
- ❌ "Fluks maksimum saat medan sejajar bidang, soalnya kelihatan 'menyapu' luas." → ✅
  Justru sebaliknya: sejajar bidang = nggak nembus = **fluks nol**. Maksimum saat **tegak
  lurus bidang** (θ = 0°), nembus penuh.
- ❌ "Kalau medannya ada, pasti ada arus induksi." → ✅ Fluks yang **diam** (tetap) nggak
  bikin arus apa pun. Yang menimbulkan arus induksi adalah **perubahan** fluks (ΔΦ/Δt),
  bukan keberadaan fluksnya. Magnet ditempel diam di kumparan? Nol arus.
- ❌ "Satuan fluks itu tesla." → ✅ Tesla itu satuan **medan B**. Fluks Φ satuannya **weber
  (Wb)**, dan 1 Wb = 1 T·m². B = Φ/A makanya tesla juga disebut Wb/m².

## Koneksi & Aplikasi

- **Nyambung langsung ke Bagian 4 (Hukum Faraday):** GGL induksi ε = −N·ΔΦ/Δt. Lihat Φ-nya?
  Itu fluks yang kamu pelajari di sini. Tanpa fluks, hukum Faraday cuma simbol kosong. Kuasai
  bagian ini dulu, bagian induksi jadi tinggal "turunan terhadap waktu".
- **Generator listrik:** kumparan diputar terus di dalam medan magnet, sudut θ berubah-ubah
  ikut waktu (θ = ωt), jadi Φ = B·A·cos(ωt) naik-turun seperti gelombang. Perubahan fluks
  inilah yang melahirkan listrik bolak-balik (AC) di PLN.
- **Sehari-hari:** kartu e-toll/ATM, dinamo sepeda, sampai pengisi daya HP nirkabel —
  semuanya kerja karena fluks magnet yang menembus kumparan berubah-ubah.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Bidang persegi sisi 10 cm di medan 0,4 T, medan tegak lurus bidang. Hitung fluksnya.
2. Bidang lingkaran jari-jari 7 cm (pakai π = 22/7) di medan 0,2 T. Medan membentuk sudut
   60° terhadap **garis normal**. Hitung fluksnya.
3. Sebuah bidang seluas 0,02 m² ditembus medan 0,5 T dengan sudut **30° antara medan dan
   permukaan bidang**. Hitung fluksnya. (hati-hati: ini sudut dari permukaan!)
4. (HOTS) Kumparan 50 lilitan luas 0,01 m² di medan 0,6 T diputar dari posisi tegak lurus
   (θ = 0°) ke posisi θ = 60° dalam 0,2 detik. Hitung perubahan fluks gandeng ΔΦ, lalu
   perkirakan besar GGL rata-rata pakai ε = N·ΔΦ_satu lilitan/Δt... atau lebih mudah,
   ε = |Δ(NΦ)|/Δt. Berapa hasilnya?

### Kunci Jawaban

1. A = 0,1 × 0,1 = 0,01 m²; θ = 0°. Φ = 0,4 · 0,01 · 1 = **0,004 Wb**.
2. A = (22/7)·(0,07)² = (22/7)·0,0049 = 0,0154 m²; cos 60° = 0,5.
   Φ = 0,2 · 0,0154 · 0,5 = **0,00154 Wb** (≈ 1,54 × 10⁻³ Wb).
3. Sudut 30° dari **permukaan** → sudut dari normal θ = 90° − 30° = 60°; cos 60° = 0,5.
   Φ = 0,5 · 0,02 · 0,5 = **0,005 Wb**. (Kalau langsung cos 30° → salah, dapat 0,00866.)
4. Φ_awal = N·B·A·cos 0° = 50 · 0,6 · 0,01 · 1 = 0,3 Wb;
   Φ_akhir = 50 · 0,6 · 0,01 · cos 60° = 0,3 · 0,5 = 0,15 Wb.
   ΔΦ = 0,15 − 0,3 = **−0,15 Wb** (besarnya 0,15 Wb).
   ε = |ΔΦ|/Δt = 0,15 / 0,2 = **0,75 volt**.

## Rangkuman

- **Fluks magnetik Φ** (satuan weber, 1 Wb = 1 T·m²) = banyaknya garis medan yang menembus
  bidang. Rumus inti: **Φ = B · A · cos θ**.
- **θ diukur dari garis normal** bidang, bukan dari permukaannya. Kalau soal kasih sudut dari
  permukaan = α, pakai θ = 90° − α.
- Fluks **maksimal** saat medan tegak lurus bidang (θ = 0°, cos = 1); **nol** saat medan
  sejajar bidang (θ = 90°, cos = 0).
- Untuk kumparan N lilitan, pakai **fluks gandeng** Φ_total = N·B·A·cos θ.
- Yang melahirkan arus/GGL induksi bukan fluksnya, tapi **perubahan** fluks (ΔΦ) — bekal
  langsung buat hukum Faraday di bagian berikutnya.
