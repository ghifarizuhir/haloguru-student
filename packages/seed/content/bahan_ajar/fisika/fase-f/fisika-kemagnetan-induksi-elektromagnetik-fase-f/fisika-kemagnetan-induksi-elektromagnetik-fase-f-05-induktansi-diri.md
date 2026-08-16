---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
part: 5
part_title: Induktansi Diri
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar · Bag. 5: Induktansi Diri"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Induktansi Diri

## Tujuan Bagian

Di bagian ini kita bedah tuntas kenapa sebuah kumparan bisa "melawan dirinya sendiri".
Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** arus yang berubah di satu kumparan menginduksi GGL pada kumparan itu juga — bukan cuma hafal "ada induktansi diri".
- Menurunkan sendiri rumus ε = −L·(ΔI/Δt) dan W = ½·L·I² dari konsep fluks dan energi.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), termasuk hitung L dari geometri kumparan.
- Lolos dari jebakan klasik: nyangka L bergantung pada arus, atau salah baca arah GGL lawan.

## Konsep Mendalam: Arus Berubah → Fluks Berubah → Kumparan Kaget Sendiri

Di ringkasan parent kamu sudah dengar kalimatnya: arus yang berubah menginduksi GGL pada
kumparannya sendiri. Tapi pertanyaan yang jarang dijawab: **kenapa bisa begitu, dan kenapa
GGL-nya melawan?**

Yuk rangkai pelan-pelan. Ingat tiga fakta yang sudah kamu punya dari bagian sebelumnya:
1. Arus yang mengalir di kumparan **menghasilkan medan magnet** (dan jumlah fluksnya makin
   besar kalau arusnya makin besar) — jadi Φ sebanding dengan I.
2. Kalau fluks yang menembus kumparan **berubah**, muncul GGL induksi (hukum Faraday):
   ε = −N·(ΔΦ/Δt).
3. Arah GGL itu selalu **melawan perubahan** yang menyebabkannya (hukum Lenz).

Nah gabungkan saja. Kalau arus I berubah → medan magnetnya berubah → fluks Φ berubah →
**ada GGL induksi**. Dan karena fluks itu kumparan sendiri yang bikin, GGL-nya muncul di
kumparan itu juga. Itulah "induktansi diri": kumparan menginduksi *dirinya sendiri*.

**Yuk turunkan rumusnya.** Karena Φ sebanding dengan I, kita bisa tulis fluks gandeng total
(N lilitan) sebagai N·Φ = L·I, di mana **L** kita pakai sebagai konstanta pembanding —
namanya **induktansi diri**, satuan **henry (H)**. Sekarang masukkan ke hukum Faraday:

ε = −N·(ΔΦ/Δt) = −(Δ(N·Φ)/Δt) = −(Δ(L·I)/Δt) = **−L·(ΔI/Δt)**

Itu dia rumus andalannya. Baca pelan: GGL induksi diri sebanding dengan **seberapa cepat
arus berubah** (ΔI/Δt), bukan seberapa besar arusnya. Arus konstan 100 A? ΔI/Δt = 0, jadi
ε = 0 — adem ayem. Tapi arus kecil yang berubah mendadak bisa bikin ε raksasa.

**Makna tanda minus.** Sama persis dengan Lenz di bagian lain: tandanya bilang GGL ini
selalu **melawan arah perubahan arus**. Arus mau naik? Kumparan bikin GGL yang menahan
kenaikan. Arus mau turun (misal saklar diputus)? Kumparan bikin GGL yang berusaha
**mempertahankan** arus — kadang sampai memuncak jadi percikan di saklar.

**Analogi inersia.** Bayangkan gerobak berat. Susah didorong dari diam, susah juga
dihentikan setelah melaju. Induktor itu "gerobak berat"-nya arus listrik: L berperan
seperti massa m. Makin besar L, makin "malas" arusnya berubah. Masuk akal kan kalau nanti
rumus energinya pun mirip energi kinetik.

**L itu murni soal geometri.** Ini bagian yang sering kelewat: L **tidak** bergantung pada
arus atau tegangan. L cuma ditentukan oleh bentuk fisik kumparan — jumlah lilitan, luas
penampang, panjang, dan bahan intinya. Untuk solenoida panjang:

L = μ₀ · N² · A / ℓ

dengan N = jumlah lilitan, A = luas penampang (m²), ℓ = panjang solenoida (m),
μ₀ = 4π × 10⁻⁷ T·m/A. Perhatikan **N²** — gandakan lilitan, induktansi jadi empat kali.
Itu sebabnya induktor besar dililit rapat dan banyak.

**Dari mana W = ½·L·I²?** Untuk menaikkan arus dari 0 ke I, sumber harus terus-menerus
melawan GGL induksi yang menahan. Usaha yang "tertabung" itulah energi medan magnet di
induktor. Kalau dijumlahkan dari nol sampai I (untuk yang sudah belajar luas di bawah grafik:
ini luas segitiga antara fluks dan arus), hasilnya **W = ½·L·I²** — kembar dengan ½·m·v²,
sesuai analogi inersia tadi. Energi ini tersimpan di **medan magnet**, dan dilepas lagi saat
arus diturunkan.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah induktor 0,2 H dialiri arus tetap 3 A. Berapa energi yang
tersimpan?

*Pembahasan:*
Tinggal pasang rumus energi.
W = ½ · L · I² = ½ · 0,2 · 3² = ½ · 0,2 · 9 = **0,9 J**.
Catatan: arus "tetap" jadi ΔI/Δt = 0 → GGL induksi diri **nol**. Yang ditanya energi
tersimpan, dan itu tetap ada selama arus mengalir.

**Contoh 2 — Mulai mikir.** Arus pada kumparan dengan L = 50 mH turun dari 4 A jadi 0 A
dalam waktu 0,01 s saat saklar dibuka. Berapa besar GGL induksi diri yang muncul?

*Pembahasan:*
Ubah dulu satuan: L = 50 mH = 0,05 H.
ΔI = 0 − 4 = −4 A, Δt = 0,01 s.
ε = −L·(ΔI/Δt) = −0,05 · (−4 / 0,01) = −0,05 · (−400) = **+200 V**.
Lihat? Arus cuma 4 A, tapi karena dimatikan **mendadak** (Δt kecil), GGL-nya melonjak jadi
200 V. Inilah kenapa saklar pemutus induktor sering memercik — kumparan ngotot
mempertahankan arusnya.

**Contoh 3 — Menantang (HOTS).** Sebuah solenoida punya 200 lilitan, panjang 0,1 m, dan
luas penampang 5 × 10⁻⁴ m² (inti udara). (a) Hitung induktansinya. (b) Kalau jumlah lilitan
digandakan jadi 400 tanpa mengubah panjang dan luas, berapa L yang baru? (c) Dengan L baru
itu dan arus 2 A, berapa energi tersimpannya? (μ₀ = 4π × 10⁻⁷ ≈ 1,26 × 10⁻⁶ T·m/A)

*Pembahasan:*
(a) L = μ₀·N²·A/ℓ = (1,26 × 10⁻⁶)·(200²)·(5 × 10⁻⁴) / 0,1.
Hitung bertahap: 200² = 40000; 40000 · 5 × 10⁻⁴ = 20; 20 / 0,1 = 200.
L = 1,26 × 10⁻⁶ · 200 ≈ **2,5 × 10⁻⁴ H** (0,25 mH).
(b) L sebanding **N²**. Lilitan dua kali → L jadi **2² = 4 kali** → L ≈ **1,0 × 10⁻³ H**
(1 mH). (Bukan dua kali — ini jebakannya!)
(c) W = ½·L·I² = ½ · 1,0 × 10⁻³ · 2² = ½ · 1,0 × 10⁻³ · 4 = **2,0 × 10⁻³ J** (2 mJ).

## Miskonsepsi Umum

- ❌ "Induktansi L makin besar kalau arusnya makin besar." → ✅ L cuma soal **geometri**
  (jumlah lilitan, luas, panjang, bahan inti). Arus naik bikin energi ½·L·I² naik, tapi L-nya
  sendiri **tetap**. Beda jauh: L itu sifat alat, I itu yang kamu alirkan.
- ❌ "GGL induksi diri bergantung pada besar arus." → ✅ Yang menentukan GGL adalah **laju
  perubahan** arus, ΔI/Δt — bukan nilai I. Arus 1000 A tapi konstan → GGL nol; arus 2 A tapi
  diputus dalam sekejap → GGL bisa ratusan volt.
- ❌ "Tanda minus berarti GGL-nya negatif/kecil." → ✅ Tanda minus itu **arah**, bukan
  besar. Artinya GGL selalu melawan perubahan arus (Lenz). Saat menghitung besar, ambil
  nilai mutlaknya.
- ❌ "Energi induktor tersimpan di kawatnya seperti panas." → ✅ Energinya tersimpan di
  **medan magnet** di sekitar/dalam kumparan, dan bisa **dikembalikan** ke rangkaian saat
  arus turun. Panas di kawat (resistansi) itu hal terpisah yang justru hilang.

## Koneksi & Aplikasi

- **Nyambung ke kapasitor (bab listrik):** induktor adalah "pasangan cermin" kapasitor.
  Kapasitor simpan energi di **medan listrik** (W = ½·C·V², melawan perubahan **tegangan**);
  induktor simpan di **medan magnet** (W = ½·L·I², melawan perubahan **arus**). Gabungan
  L dan C bikin rangkaian **resonansi LC** — jantung penala radio dan TV yang memilih satu
  frekuensi siaran.
- **Nyambung ke transformator (bagian lain bab ini):** induktansi diri adalah dasar
  induktansi *bersama* antar dua kumparan trafo. Paham yang ini dulu, trafo jadi enteng.
- **Sehari-hari:** lonjakan GGL saat induktor diputus dimanfaatkan di **koil pengapian
  mobil/motor** — arus 12 V diputus mendadak, GGL induksi melonjak jadi ribuan volt untuk
  memantik busi. Sebaliknya, sifat "menjaga arus stabil" dipakai di **adaptor/charger** dan
  filter daya supaya arus keluarannya halus.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah induktor 0,4 H dialiri arus yang berubah dari 2 A jadi 6 A dalam 0,2 s. Berapa GGL
   induksi diri yang timbul?
2. Berapa energi yang tersimpan dalam induktor 0,5 H saat dialiri arus 4 A?
3. Sebuah solenoida 100 lilitan, panjang 0,2 m, luas penampang 4 × 10⁻⁴ m², inti udara.
   Hitung induktansinya (μ₀ = 1,26 × 10⁻⁶ T·m/A).
4. (HOTS) Dua induktor dibuat dari kawat yang sama. Induktor B punya jumlah lilitan dua kali
   induktor A, tapi panjangnya juga dua kali (luas sama). Bandingkan L_B terhadap L_A.
5. (HOTS) Kenapa memutus saklar pada rangkaian berinduktor besar bisa menghasilkan percikan
   api di saklar, padahal sumbernya cuma baterai 12 V? Jelaskan pakai ε = −L·(ΔI/Δt).

## Kunci Jawaban

1. ΔI = 6 − 2 = 4 A; Δt = 0,2 s. ε = −0,4·(4/0,2) = −0,4·20 = **−8 V**
   (besarnya 8 V, melawan kenaikan arus).
2. W = ½·0,5·4² = ½·0,5·16 = **4 J**.
3. L = μ₀·N²·A/ℓ = 1,26×10⁻⁶ · 100² · 4×10⁻⁴ / 0,2 = 1,26×10⁻⁶ · (10000·4×10⁻⁴/0,2)
   = 1,26×10⁻⁶ · 20 ≈ **2,5 × 10⁻⁵ H** (25 μH).
4. L sebanding N²/ℓ. N dua kali → N² jadi 4×; ℓ dua kali → bagi 2. Total: 4/2 = **2×**, jadi
   L_B = 2·L_A.
5. Saat saklar diputus, arus dipaksa turun ke nol dalam Δt sangat kecil. ΔI/Δt jadi raksasa,
   sehingga ε = −L·(ΔI/Δt) melonjak jauh di atas 12 V — cukup tinggi untuk mengionkan udara
   di celah saklar → muncul percikan. Kumparan "ngotot" mempertahankan arusnya.

## Rangkuman

- **Induktansi diri (L, henry)** muncul karena arus berubah → fluks sendiri berubah → GGL
  terinduksi di kumparan itu juga; arahnya selalu **melawan** perubahan arus (Lenz).
- Rumus GGL: **ε = −L·(ΔI/Δt)** — yang menentukan besar GGL adalah **laju perubahan** arus,
  bukan besar arusnya.
- **L itu geometri**, bukan arus: L = μ₀·N²·A/ℓ untuk solenoida; perhatikan **N²**.
- Energi tersimpan di **medan magnet**: **W = ½·L·I²**, kembar dengan energi kinetik ½·m·v²
  (L berperan seperti massa).
- Induktor = "inersia arus": pasangan cermin kapasitor, dasar rangkaian LC, koil pengapian,
  dan filter daya.
