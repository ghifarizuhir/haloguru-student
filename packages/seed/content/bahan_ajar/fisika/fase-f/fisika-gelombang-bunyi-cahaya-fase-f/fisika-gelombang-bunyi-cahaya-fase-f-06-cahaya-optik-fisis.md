---
source_slug: fisika-gelombang-bunyi-cahaya-fase-f
part: 6
part_title: Cahaya dan Optik Fisis
label: "Fisika - Gelombang, Bunyi & Cahaya (Fase F) — Bahan Ajar · Bag. 6: Cahaya dan Optik Fisis"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Gelombang, Bunyi, dan Cahaya (Optik)
difficulty: Sedang
---
# Cahaya dan Optik Fisis

## Tujuan Bagian

Di bagian ini kita kupas tuntas sisi "gelombang" dari cahaya — yang disebut optik fisis.
Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** interferensi, difraksi, dan polarisasi jadi bukti bahwa cahaya itu gelombang — bukan cuma hafal namanya.
- Menurunkan sendiri rumus pita terang/gelap Young dan tahu dari mana Δy = λL/d berasal.
- Mengerjakan soal celah ganda dan kisi dari yang santai sampai HOTS.
- Lolos dari jebakan satuan dan logika yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Cahaya Harus Gelombang?

Coba pikirkan pertanyaan iseng ini dulu: kalau cahaya itu cuma aliran "peluru" kecil (foton),
apa yang terjadi kalau kamu sorot dua lubang berdekatan? Logika peluru bilang: di belakang
tiap lubang ada satu garis terang, selesai. Tapi kenyataannya yang muncul adalah **banyak**
garis terang-gelap berselang-seling. Peluru nggak bisa bikin pola begitu. **Gelombang bisa.**
Itulah inti optik fisis — gejala yang cuma masuk akal kalau cahaya kita perlakukan sebagai gelombang.

Kuncinya satu kata: **beda lintasan**. Saat dua gelombang berangkat dari dua celah menuju
satu titik di layar, salah satunya nempuh jarak sedikit lebih jauh. Selisih jarak itu kita
sebut beda lintasan, ditulis Δs = d·sin θ (d = jarak antarcelah, θ = sudut titik itu dari garis tengah).

Nah, kapan dua gelombang **saling menguatkan**? Kalau pas tiba mereka sefase — puncak ketemu
puncak. Itu terjadi kalau yang satu ketinggalan tepat **nol, satu, dua, … gelombang penuh**.
Jadi syarat terang:

**d·sin θ = m·λ**, dengan m = 0, 1, 2, …

Kapan saling **meniadakan**? Kalau yang satu ketinggalan **setengah gelombang** (atau 1½, 2½ …) —
puncak ketemu lembah, hilang. Jadi syarat gelap:

**d·sin θ = (m − ½)·λ**, dengan m = 1, 2, 3, …

Yuk turunkan jarak antar-pita Δy. Di layar yang jauh (L jauh lebih besar dari d), sudut θ kecil
banget, sehingga sin θ ≈ tan θ = y/L. Masukkan ke syarat terang:

d·(y/L) = m·λ → y_m = m·λ·L / d

Pita terang ke-(m+1) dikurangi pita terang ke-m:

**Δy = y_(m+1) − y_m = λ·L / d**

Itulah asal-usul rumus terkenal itu. Perhatikan maknanya: Δy makin **besar** kalau λ besar
(cahaya merah lebih lebar polanya dari biru) atau L besar (layar dijauhkan), dan makin **kecil**
kalau d besar (celah dirapatkan jaraknya). Logis kan? Rumus ini bukan jimat — dia cerita.

**Difraksi pada kisi** memakai persamaan yang **sama persis** (d·sin θ = m·λ), bedanya kisi
punya ribuan celah rapat, jadi d sangat kecil → sin θ besar → warna terpisah tajam. Kalau kisi
diberi N garis per cm, jarak antarcelah d = 1/N (jangan lupa konversi cm ke meter).

**Polarisasi** beda cerita. Ini bukti bahwa cahaya gelombang **transversal** (getar tegak lurus
arah rambat), bukan longitudinal. Hanya gelombang transversal yang bisa "disaring arah getarnya".
Cahaya biasa bergetar ke segala arah; lewat polaroid, cuma komponen searah sumbu yang lolos —
intensitas turun jadi sekitar separuh. Bunyi (gelombang longitudinal) nggak bisa dipolarisasi —
itu yang membedakannya.

## Contoh Bertingkat

**Contoh 1 — Santai.** Percobaan celah ganda Young: d = 0,2 mm, L = 1 m, λ = 600 nm.
Berapa jarak antara dua pita terang berdekatan?

*Pembahasan:*
Konversi dulu (ini langkah paling rawan salah): d = 0,2 mm = 2 × 10⁻⁴ m; λ = 600 nm = 6 × 10⁻⁷ m.
Δy = λ·L / d = (6 × 10⁻⁷ × 1) / (2 × 10⁻⁴) = 3 × 10⁻³ m = **3 mm**.
Kecil, tapi masih kebaca mata. Selesai — tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Kisi difraksi 5000 garis/cm disinari cahaya λ = 500 nm.
Berapa sudut pita terang orde pertama (m = 1)?

*Pembahasan:*
Cari d dulu: N = 5000 garis/cm = 5000/0,01 = 5 × 10⁵ garis/m → d = 1/N = 2 × 10⁻⁶ m.
Pakai d·sin θ = m·λ → sin θ = (1 · 5 × 10⁻⁷) / (2 × 10⁻⁶) = 0,25.
θ = arcsin 0,25 ≈ **14,5°**.
Catatan: di kisi sudutnya gede, jadi **jangan** pakai aproksimasi sin θ ≈ tan θ di sini — itu cuma buat layar jauh sudut kecil.

**Contoh 3 — Menantang (HOTS).** Cahaya putih (mengandung λ dari 400 nm ungu sampai 700 nm merah)
mengenai kisi yang sama (d = 2 × 10⁻⁶ m). Pada orde pertama, warna mana yang menyimpang paling
jauh dari pusat, dan berapa lebar sudut spektrum orde-1 itu?

*Pembahasan:*
Dari d·sin θ = m·λ, untuk m tetap, makin besar λ makin besar sin θ → makin besar θ. Jadi **merah**
(λ terbesar) menyimpang paling jauh, ungu paling dekat ke pusat. (Hati-hati: ini kebalikan dari
prisma, yang malah membelokkan ungu lebih kuat!)
Ungu: sin θ = (1 · 4 × 10⁻⁷)/(2 × 10⁻⁶) = 0,20 → θ ≈ 11,5°.
Merah: sin θ = (1 · 7 × 10⁻⁷)/(2 × 10⁻⁶) = 0,35 → θ ≈ 20,5°.
Lebar sudut spektrum orde-1 ≈ 20,5° − 11,5° = **9°**. Itu sebabnya kisi memisahkan warna jauh
lebih lebar dan tajam dari sekadar prisma.

## Miskonsepsi Umum

- ❌ "Pita terang pusat (m = 0) juga ikut rumus d·sin θ = m·λ dengan λ tertentu." → ✅ Untuk m = 0,
  beda lintasan = 0 untuk **semua** λ, jadi pita pusat selalu **putih** (kalau pakai cahaya putih)
  dan posisinya sama untuk warna apa pun. Pemisahan warna baru muncul di m = 1 ke atas.
- ❌ "Difraksi prisma dan kisi mengurutkan warna dengan urutan yang sama." → ✅ Justru terbalik.
  Kisi (difraksi) menyimpangkan **merah paling jauh**; prisma (dispersi) membelokkan **ungu paling kuat**.
  Mekanismenya beda: kisi = beda lintasan (λ besar → θ besar), prisma = indeks bias (λ kecil → n besar).
- ❌ "Δy = λL/d boleh dipakai di kisi juga." → ✅ Rumus Δy itu hasil aproksimasi sudut kecil (sin θ ≈ tan θ).
  Di kisi sudutnya besar, aproksimasi gagal — balik ke d·sin θ = m·λ dan hitung sudut langsung.
- ❌ "Polaroid memblokir setengah cahaya jadi setengah foton hilang lenyap." → ✅ Yang lolos
  cuma komponen getar searah sumbu; energinya berkurang karena hanya proyeksi getar yang diteruskan
  (rata-rata ~50% untuk cahaya tak terpolarisasi), bukan karena "foton ditelan begitu saja".
- ❌ "Lubang dibuat makin lebar biar polanya makin jelas." → ✅ Justru celah harus **sempit** dan
  **berdekatan**; kalau celah lebar atau d besar, pola interferensi malah rapat/hilang dan susah diamati.

## Koneksi & Aplikasi

- **Nyambung ke gelombang (Bag. awal bab ini):** syarat sefase/berlawanan fase di interferensi cahaya
  itu konsep yang **sama** dengan interferensi pada tali atau bunyi (pelayangan). Cuma di sini medianya
  gelombang elektromagnetik. Kuasai satu, yang lain ikut.
- **Spektroskop:** kisi memisahkan cahaya bintang jadi spektrum garis — itulah cara astronom tahu
  bintang jauh terbuat dari unsur apa, tanpa pernah ke sana. Tiap unsur punya "sidik jari" λ sendiri.
- **CD/DVD warna-warni:** lekukan data yang rapat bertindak sebagai kisi difraksi mini → kilau pelangi.
- **Kacamata & layar:** kacamata polaroid memblokir silau pantulan (yang terpolarisasi horizontal);
  layar LCD HP/laptop mengatur cahaya lewat polarisasi kristal cair. Coba miringkan HP sambil pakai
  kacamata polaroid — di sudut tertentu layar bisa menghitam total. Itu polarisasi beraksi.
- **Pelangi:** tetes hujan jadi jutaan prisma kecil (dispersi), memisahkan cahaya matahari jadi spektrum.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (Anggap g tak relevan; pakai λ dan satuan SI.)

1. Celah ganda d = 0,5 mm, layar L = 2 m, λ = 500 nm. Berapa jarak antar pita terang berdekatan?
2. Pada percobaan yang sama (soal 1), berapa jarak pita terang **orde ke-3** dari pusat?
3. Kisi 4000 garis/cm disinari λ = 600 nm. Berapa sin θ pita terang orde pertama? Apakah orde kedua masih mungkin muncul?
4. Cahaya tak terpolarisasi intensitas I₀ melewati satu polaroid. Berapa kira-kira intensitas yang lolos, dan kenapa?
5. (HOTS) Dua percobaan Young identik, satu pakai cahaya merah, satu cahaya biru, dengan d dan L sama.
   Pola mana yang pita-pitanya lebih renggang, dan jelaskan pakai rumus.

### Kunci Jawaban

1. Δy = λL/d = (5 × 10⁻⁷ × 2)/(5 × 10⁻⁴) = **2 × 10⁻³ m = 2 mm**.
2. y₃ = 3·λL/d = 3 × 2 mm = **6 mm** dari pusat (pita terang ke-m ada di m·Δy).
3. d = 1/N = 1/(4 × 10⁵) = 2,5 × 10⁻⁶ m. sin θ = (1 · 6 × 10⁻⁷)/(2,5 × 10⁻⁶) = **0,24**.
   Orde 2: sin θ = 0,48 < 1 → **masih mungkin** (muncul di θ ≈ 28,7°).
4. ≈ **I₀/2**. Cahaya tak terpolarisasi punya getar ke segala arah; rata-rata komponen searah sumbu polaroid adalah separuhnya.
5. **Merah** lebih renggang. Δy = λL/d dan λ_merah > λ_biru, jadi dengan d, L sama, Δy merah lebih besar → pita lebih berjauhan.

## Rangkuman

- Interferensi, difraksi, dan polarisasi cuma masuk akal kalau cahaya **gelombang** — itu buktinya.
- Inti interferensi = **beda lintasan** d·sin θ: kelipatan λ → terang, kelipatan setengah-ganjil λ → gelap.
- Δy = λL/d **hanya** untuk layar jauh sudut kecil; di **kisi** (d kecil, sudut besar) selalu balik ke d·sin θ = m·λ.
- Pita pusat m = 0 selalu putih; kisi menyebar **merah paling jauh** (kebalikan prisma yang membelokkan ungu terkuat).
- Polarisasi membuktikan cahaya **transversal**; polaroid meneruskan ~½ intensitas cahaya tak terpolarisasi. Aplikasi: spektroskop, kacamata polaroid, layar LCD, pelangi.
