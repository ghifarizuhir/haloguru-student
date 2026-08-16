---
source_slug: fisika-gejala-kuantum-fase-f
part: 1
part_title: Radiasi Benda Hitam
label: "Fisika - Gejala Kuantum (Fase F) — Bahan Ajar · Bag. 1: Radiasi Benda Hitam"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Gejala Kuantum
difficulty: Menantang (HOTS)
---
# Radiasi Benda Hitam

## Tujuan Bagian

Di ringkasan kamu sudah tahu *apa* itu benda hitam dan *bahwa* fisika klasik gagal. Di
sini kita gali lebih dalam — *kenapa*-nya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** warna benda panas bergeser dari merah ke biru, bukan sekadar hafal "λ·T tetap".
- Paham dari mana "bencana ultraviolet" muncul, dan **trik Planck** yang menyelesaikannya.
- Pakai hukum Wien **dan** Stefan-Boltzmann untuk hitung suhu, panjang gelombang, dan daya pancar.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah baca grafik.

## Konsep Mendalam: Kenapa Warna Ikut Suhu?

Coba pikirkan dulu pertanyaan ini: kalau besi dipanaskan makin lama makin terang, **kenapa
warnanya juga berubah**, bukan cuma makin terang merahnya saja?

Kuncinya: benda panas tidak memancarkan satu warna saja, tapi **seluruh spektrum** sekaligus —
merah, kuning, hijau, biru, semuanya keluar bersamaan. Yang berubah hanya **warna mana yang
paling kuat**. Grafik intensitas terhadap panjang gelombang berbentuk bukit: naik, mencapai
puncak di suatu λ_maks, lalu turun lagi. Yang kita lihat sebagai "warna" benda itu kira-kira
posisi puncak bukit tadi.

Nah, kenapa puncak bergeser? Naikkan suhu, dan seluruh bukit **bergeser ke kiri** (ke panjang
gelombang lebih pendek) sekaligus **naik tinggi**. Inilah dua hukum eksperimen yang merangkum
gerakan bukit itu:

**1. Pergeseran Wien — ke mana puncak bergeser.**
Dari ratusan percobaan, ternyata posisi puncak berbanding terbalik dengan suhu mutlak:

> λ_maks · T = 2,9×10⁻³ m·K  (konstanta Wien, b)

Makin panas (T besar) → λ_maks kecil → puncak geser ke biru. Makin dingin → puncak ke merah.
Itulah kenapa bara dingin merah, dan nyala kompor gas yang lebih panas malah biru.

**2. Stefan-Boltzmann — seberapa total energinya.**
Kalau Wien bicara *warna*, hukum ini bicara *jumlah total*. Daya yang dipancarkan per satuan
luas naik sebagai **pangkat empat** suhu mutlak:

> I = σ·T⁴   dengan σ = 5,67×10⁻⁸ W/m²K⁴

Perhatikan pangkat 4-nya — ini galak. Gandakan suhu mutlak, energinya bukan 2× tapi 2⁴ = **16×**.
Inilah kenapa benda yang sedikit lebih panas memancar jauh lebih dahsyat.

**Lalu di mana bencana itu?** Fisika klasik (Rayleigh-Jeans) menganggap setiap mode gelombang
boleh menampung energi sebanyak apa pun, sebagai aliran kontinu. Karena mode gelombang pendek
(UV) jumlahnya makin banyak, rumus klasik meramal intensitas **melonjak ke tak hingga** di
ujung ultraviolet. Artinya api lilin pun harusnya menyemburkan sinar-X mematikan. Jelas ngawur —
di dunia nyata bukitnya justru **turun** di sisi UV.

**Trik Planck (1900).** Max Planck nekat berasumsi: energi tidak mengalir kontinu, tapi
hanya boleh dalam **paket-paket** kecil sebesar

> E = h·f   (h = 6,63×10⁻³⁴ J·s, f = frekuensi)

Konsekuensinya halus tapi menyelamatkan: mode frekuensi tinggi (UV) butuh paket energi h·f
yang **besar**. Pada suhu tertentu, energi panas yang tersedia tidak cukup untuk "membeli"
satu paket UV pun, jadi mode itu hampir tak terisi. Bukit pun **turun** di sisi UV — persis
seperti pengamatan. Asumsi paket inilah benih lahirnya **fisika kuantum**. Planck sendiri awalnya
menganggap h cuma trik matematika; ternyata itu konstanta paling mendasar di alam.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah bintang memuncak di λ_maks = 5,8×10⁻⁷ m (kuning-hijau). Perkirakan
suhu permukaannya.

*Pembahasan:*
Pakai Wien langsung: T = b / λ_maks = (2,9×10⁻³) / (5,8×10⁻⁷) = **5.000 K**.
Mirip Matahari kita — masuk akal, Matahari memang tampak kekuningan.

**Contoh 2 — Menengah.** Tungku dipanaskan dari 1.000 K menjadi 2.000 K. (a) Puncak warnanya
geser ke arah mana, dan berapa kali? (b) Berapa kali lipat total daya pancarnya?

*Pembahasan:*
(a) Wien: λ_maks ∝ 1/T. Suhu jadi 2×, jadi λ_maks jadi **setengahnya** — puncak geser ke
panjang gelombang lebih pendek (ke arah biru). Awalnya λ ≈ 2,9×10⁻³/1000 = 2,9 µm (inframerah),
jadi 1,45 µm. Masih inframerah, tapi mendekati cahaya tampak.
(b) Stefan-Boltzmann: I ∝ T⁴. Suhu 2× → daya jadi 2⁴ = **16×** lipat. Naik suhu sekali lipat,
panas yang dipancar membengkak 16 kali. Itulah kenapa tungku panas terasa "menampar".

**Contoh 3 — Menantang (HOTS).** Dua bintang, A dan B, jari-jarinya sama. Bintang A bersuhu
3.000 K (merah), bintang B bersuhu 12.000 K (biru). (a) Berapa perbandingan λ_maks keduanya?
(b) Berapa perbandingan total daya yang dipancarkan seluruh permukaannya (luas sama)?

*Pembahasan:*
(a) λ_maks ∝ 1/T, jadi λ_A/λ_B = T_B/T_A = 12.000/3.000 = **4**. Puncak bintang merah
4× lebih panjang daripada bintang biru — konsisten, merah memang gelombang lebih panjang.
(b) Daya total P = I·Luas = σT⁴·A. Luas sama, jadi P_B/P_A = (T_B/T_A)⁴ = 4⁴ = **256**.
Bintang biru yang seukuran memancar **256 kali** lebih kuat. Pelajaran HOTS-nya: jangan
tertipu kata "cuma 4 kali lebih panas" — karena pangkat 4, selisih dayanya meledak.

## Miskonsepsi Umum

- ❌ "Benda hitam itu benda yang berwarna hitam." → ✅ "Hitam" maksudnya **menyerap semua**
  radiasi yang datang (tidak memantulkan). Saat dipanaskan ia justru **bersinar** terang —
  Matahari pun didekati sebagai benda hitam, dan jelas tidak hitam.
- ❌ "Benda panas hanya memancarkan satu warna sesuai suhunya." → ✅ Ia memancar **seluruh
  spektrum** sekaligus; suhu hanya menentukan warna mana yang **paling kuat** (posisi puncak),
  bukan satu-satunya warna yang keluar.
- ❌ "Makin panas, λ_maks makin besar." → ✅ **Terbalik**. λ_maks ∝ 1/T — makin panas, panjang
  gelombang puncak makin **pendek** (geser ke biru). Yang naik bukan λ, tapi tinggi dan total
  energinya.
- ❌ "Planck bilang gelombang itu sebenarnya partikel." → ✅ Planck cuma bilang **energi
  dipertukarkan dalam paket** E = h·f, bukan menyatakan cahaya itu partikel. Gagasan foton
  sebagai partikel baru datang dari Einstein (efek fotolistrik) — itu bagian berikutnya.

## Koneksi & Aplikasi

- **Nyambung ke efek fotolistrik (bagian berikut):** ide paket energi E = h·f yang dipakai
  Planck di sini persis fondasi yang dipinjam Einstein untuk menjelaskan foton. Kuasai ini,
  dan efek fotolistrik nanti terasa seperti kelanjutan, bukan materi baru.
- **Astronomi:** astronom menebak suhu bintang **cuma dari warnanya** lewat hukum Wien, lalu
  pakai Stefan-Boltzmann + kecerahan untuk memperkirakan ukurannya. Begitulah kita tahu
  Betelgeuse dingin-merah-raksasa dan Rigel panas-biru.
- **Sehari-hari:** kamera termal (CCTV malam, cek demam) "melihat" radiasi inframerah dari
  tubuh — kita memancar di puncak λ ≈ 10 µm sesuai suhu 310 K. Lampu pijar juga benda hitam:
  filamen 2.500 K memuncak di inframerah, makanya boros — kebanyakan energinya jadi panas,
  bukan cahaya tampak.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (b = 2,9×10⁻³ m·K, σ = 5,67×10⁻⁸ W/m²K⁴)

1. Tubuh manusia bersuhu sekitar 310 K. Di panjang gelombang berapa pancaran kita memuncak?
   Termasuk daerah apa (tampak/inframerah/UV)?
2. Permukaan Matahari ≈ 5.800 K. Hitung λ_maks-nya. Cocok tidak dengan warna kuning?
3. Sebuah pelat benda hitam pada 300 K memancarkan daya I₀ per m². Kalau dipanaskan ke 600 K,
   berapa daya pancarnya sekarang dibanding I₀?
4. Bintang X memuncak di λ_maks = 2,9×10⁻⁷ m. Berapa suhunya, dan apakah lebih panas atau
   lebih dingin dari Matahari (5.000 K)?
5. (HOTS) Dua bola logam identik dipanaskan: bola P pada 400 K, bola Q pada 800 K. Bola Q
   tampak jauh lebih terang. Jelaskan **dua** alasan fisis berbeda (pakai Wien dan
   Stefan-Boltzmann) kenapa Q lebih menonjol dilihat mata.

## Kunci Jawaban

1. λ_maks = b/T = 2,9×10⁻³/310 ≈ **9,4×10⁻⁶ m** (≈ 9,4 µm) → **inframerah**. Makanya tubuh
   tak bersinar tampak, tapi terbaca kamera termal.
2. λ_maks = 2,9×10⁻³/5.800 ≈ **5,0×10⁻⁷ m** (500 nm) → daerah hijau-kuning, cocok dengan
   warna Matahari yang kekuningan.
3. I ∝ T⁴. Suhu 2× → daya **16·I₀** (2⁴ = 16).
4. T = b/λ = 2,9×10⁻³/2,9×10⁻⁷ = **10.000 K** → **lebih panas** dari Matahari (puncaknya lebih
   biru/lebih pendek).
5. (a) **Wien:** Q dua kali lebih panas, λ_maks-nya separuh → puncaknya geser ke gelombang
   lebih pendek, masuk lebih dekat ke cahaya tampak, jadi warnanya lebih kentara di mata.
   (b) **Stefan-Boltzmann:** I ∝ T⁴, suhu 2× → daya total **16×** lipat, jadi Q jauh lebih
   terang secara keseluruhan. Dua efek (warna bergeser + daya meledak) bekerja bareng.

## Rangkuman

- Benda hitam memancar **seluruh spektrum** sekaligus; suhu menentukan **puncaknya** (warna
  paling kuat), bukan satu warna tunggal.
- **Wien** (λ_maks·T = 2,9×10⁻³ m·K) → ke mana puncak bergeser: makin panas, makin pendek
  (merah → biru). λ_maks **berbanding terbalik** dengan T.
- **Stefan-Boltzmann** (I = σT⁴) → total daya pancar; karena pangkat 4, suhu 2× berarti
  daya **16×**.
- Fisika klasik meramal **bencana ultraviolet** (intensitas → tak hingga di UV) karena
  menganggap energi kontinu.
- **Planck** menyelamatkannya dengan asumsi energi datang dalam paket **E = h·f** — benih
  lahirnya fisika kuantum yang kita lanjutkan di bagian berikutnya.
