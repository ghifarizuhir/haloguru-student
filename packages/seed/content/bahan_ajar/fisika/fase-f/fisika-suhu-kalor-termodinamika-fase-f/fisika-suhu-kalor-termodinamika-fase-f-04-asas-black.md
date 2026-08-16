---
source_slug: fisika-suhu-kalor-termodinamika-fase-f
part: 4
part_title: Asas Black
label: "Fisika - Suhu, Kalor & Termodinamika (Fase F) — Bahan Ajar · Bag. 4: Asas Black"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Suhu, Kalor, dan Termodinamika
difficulty: Menantang (HOTS)
---
# Asas Black

## Tujuan Bagian

Di bagian ini kita bedah tuntas Asas Black — bukan cuma rumus "kalor lepas = kalor terima",
tapi dari mana asalnya dan kapan dia bisa "bocor". Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** kalor pasti pindah dari panas ke dingin sampai suhunya ketemu.
- Menurunkan sendiri rumus suhu campuran, sampai versi rata-rata berbobotnya.
- Mengerjakan soal dari dua-air-biasa sampai yang ada perubahan wujud (HOTS).
- Lolos dari jebakan satuan, tanda selisih, dan "wadah ikut nyerap kalor".

## Konsep Mendalam: Kenapa Suhunya Selalu Ketemu di Tengah?

Di ringkasan kamu sudah dengar: kalor yang dilepas benda panas = kalor yang diterima benda
dingin. Tapi pertanyaan yang jarang dijawab: **kenapa** harus begitu, dan kenapa suhu
akhirnya nggak pernah lewat dari salah satu benda?

Coba pikirkan satu hal saja: **kalor itu pindah ke mana?** Hukum kekekalan energi bilang
energi nggak bisa hilang. Kalau wadahnya **terisolasi** (nggak ada kalor lari ke udara atau
ke gelasnya), maka tiap joule yang dilepas air panas **harus** mendarat di air dingin —
nggak ada tempat lain. Jadi:

Q_lepas = Q_terima

bukan rumus hafalan, itu cuma **kekekalan energi** yang dibungkus ulang. Sekarang kenapa
selalu berhenti di tengah? Selama masih ada beda suhu, kalor terus ngalir dari yang panas
ke yang dingin (ingat: kalor mengalir karena beda suhu, persis kayak air ngalir karena beda
ketinggian). Begitu suhunya sama, "tekanan termal"-nya hilang — nggak ada lagi alasan kalor
pindah. Itulah **kesetimbangan termal**, dan suhu akhir T_a pasti nyangkut di antara T₁ dan
T₂.

**Yuk turunkan rumusnya sendiri.** Tiap benda yang berubah suhu nyimpen/lepas kalor sebesar
Q = m·c·ΔT. Air panas (T₁) turun ke T_a, jadi melepas:

Q_lepas = m₁·c₁·(T₁ − T_a)

Air dingin (T₂) naik ke T_a, jadi menerima:

Q_terima = m₂·c₂·(T_a − T₂)

Perhatikan: kedua selisih ditulis biar **positif** — yang panas dipakai (besar − kecil),
yang dingin (besar − kecil) juga. Kalor itu besaran positif; kita yang atur tandanya lewat
urutan kurang. Samakan keduanya:

m₁·c₁·(T₁ − T_a) = m₂·c₂·(T_a − T₂)

> **Yang menarik kalau dibongkar:** kalau kamu jabarkan dan selesaikan untuk T_a, hasilnya
> T_a = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂). Lihat bentuknya — ini **rata-rata berbobot**
> suhu, dengan bobot = m·c (disebut **kapasitas kalor**). Artinya benda dengan m·c lebih
> besar "menang tarik-menarik": suhu akhir condong ke dia. Makanya nyemplungin satu es batu
> ke kolam renang nggak bikin kolam jadi dingin — kapasitas kalor kolam raksasa.

Kalau kebetulan kedua benda zat yang sama (c₁ = c₂), c bisa **dicoret** di dua ruas dan
rumus ringkas jadi cuma soal massa. Hati-hati: ini cuma boleh kalau zatnya sama persis.

## Contoh Bertingkat

**Contoh 1 — Mudah.** 200 g air panas 80 °C dicampur 300 g air dingin 20 °C di wadah
terisolasi (c air = 4.200 J/kg°C). Berapa suhu akhirnya?

*Pembahasan:*
Zatnya sama (dua-duanya air), jadi c langsung dicoret — tinggal main massa.
0,2·(80 − T_a) = 0,3·(T_a − 20)
16 − 0,2T_a = 0,3T_a − 6
22 = 0,5T_a → **T_a = 44 °C**.
Cek: 44 °C ada di antara 20 dan 80 ✓. Condong ke 20 karena air dinginnya lebih banyak
(massa lebih besar = bobot lebih besar). Masuk akal.

**Contoh 2 — Menengah (zat beda).** Bola **logam 0,5 kg** bersuhu 100 °C
(c = 400 J/kg°C) dimasukkan ke **2 kg air** 25 °C (c = 4.200 J/kg°C). Wadah terisolasi.
Berapa suhu akhir?

*Pembahasan:*
Sekarang c **nggak boleh dicoret** — zatnya beda. Pakai m·c sebagai bobot.
Q_lepas logam = Q_terima air:
0,5·400·(100 − T_a) = 2·4.200·(T_a − 25)
200·(100 − T_a) = 8.400·(T_a − 25)
20.000 − 200T_a = 8.400T_a − 210.000
230.000 = 8.600T_a → **T_a ≈ 26,7 °C**.
Lihat: suhu nyaris nggak bergerak dari 25 °C walau logamnya 100 °C. Kenapa? Kapasitas kalor
air (2·4.200 = 8.400) jauh ngalahin logam (0,5·400 = 200). Air "menang telak".

**Contoh 3 — Menantang (HOTS, ada perubahan wujud).** Kamu masukkan **50 g es 0 °C**
ke **200 g air 30 °C** (c air = 4.200 J/kg°C; kalor lebur es L = 334.000 J/kg). Wadah
terisolasi. Apakah es mencair semua, dan berapa suhu akhirnya?

*Pembahasan:*
Jangan langsung pukul rumus campuran — es harus **mencair dulu** sebelum suhunya naik.
Langkah 1: cek "anggaran kalor" yang disediakan air kalau dia turun ke 0 °C.
Q_tersedia = m_air·c·ΔT = 0,2·4.200·(30 − 0) = **25.200 J**.
Langkah 2: kalor yang dibutuh buat **melebur seluruh es** (belum naik suhu):
Q_lebur = m_es·L = 0,05·334.000 = **16.700 J**.
25.200 > 16.700, jadi es **mencair semua**, dan masih ada sisa 25.200 − 16.700 = 8.500 J
buat naikin suhu campuran.
Langkah 3: sekarang baru Asas Black biasa. Air leburan (50 g, di 0 °C) + air awal (200 g)
saling setimbang dengan sisa energi. Tulis dari awal pakai T_a:
Air panas lepas: 0,2·4.200·(30 − T_a)
Es (melebur lalu naik dari 0): 0,05·334.000 + 0,05·4.200·(T_a − 0)
Setarakan:
840·(30 − T_a) = 16.700 + 210·T_a
25.200 − 840T_a = 16.700 + 210T_a
8.500 = 1.050T_a → **T_a ≈ 8,1 °C**.
Cek: di antara 0 dan 30 ✓, dan rendah karena banyak energi "termakan" buat melebur es.

## Miskonsepsi Umum

- ❌ "Suhu akhir = rata-rata biasa dua suhu, jadi (80+20)/2 = 50." → ✅ Cuma benar kalau
  m·c kedua benda **kebetulan sama**. Umumnya T_a itu rata-rata **berbobot** m·c, jadi
  condong ke benda yang kapasitas kalornya lebih besar (Contoh 1 keluar 44, bukan 50).
- ❌ "Kalor lepas dan kalor terima itu dua energi yang beda jenis." → ✅ Sama persis, cuma
  beda arah. Satu joule yang keluar dari air panas itu **joule yang sama** yang masuk ke air
  dingin — ini kekekalan energi, bukan dua hitungan terpisah.
- ❌ "Es 0 °C dimasukin air, langsung pakai m·c·ΔT buat esnya." → ✅ Es harus **melebur
  dulu** (butuh m·L, suhu tetap 0 °C selama mencair), baru airnya naik suhu. Lewatin tahap
  lebur = jawaban ngaco.
- ❌ "Wadahnya nggak usah dihitung." → ✅ Cuma kalau soal bilang **terisolasi/wadah
  diabaikan**. Kalau kalor jenis wadah/kalorimeter dikasih, dia ikut nyerap kalor —
  masukkan sebagai penerima kalor juga, persis kayak benda dingin.

## Koneksi & Aplikasi

- **Nyambung ke kalor jenis & kalor laten (Bag. sebelumnya):** Asas Black itu cuma "panggung"
  tempat Q = m·c·ΔT dan Q = m·L dipakai bareng. Kuasai dua rumus itu dulu, Asas Black tinggal
  menyetarakan.
- **Kalorimeter:** alat ukur kalor jenis di lab kerjanya persis Asas Black — benda panas
  dicemplungin ke air dingin di wadah terisolasi, suhu akhir diukur, lalu c benda dihitung
  balik. Itu sebabnya bab ini penting buat praktikum.
- **Sehari-hari:** kenapa nuang sedikit air dingin nggak langsung bikin kopi panasmu dingin?
  Kapasitas kalor kopi (massanya lebih besar) menang. Kompres demam pakai air biasa, AC nyerap
  panas ruangan, sampai radiator mobil — semua main di logika "kalor mengalir sampai setimbang".

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. 400 g air 90 °C dicampur 100 g air 40 °C (terisolasi). Berapa suhu akhirnya?
2. Logam 0,3 kg suhu 150 °C (c = 500 J/kg°C) dicelup ke 1 kg air 20 °C (c = 4.200 J/kg°C).
   Cari suhu akhir.
3. Tanpa hitung detail, tebak: 1 kg air panas vs 1 kg minyak panas suhu sama, mana yang lebih
   "kuat" memanaskan air dingin? (c air > c minyak). Jelaskan.
4. (HOTS) 100 g es 0 °C dimasukkan ke 100 g air 20 °C (c air = 4.200; L_es = 334.000 J/kg).
   Apakah es mencair semua? Berapa suhu akhir / berapa es tersisa?

### Kunci Jawaban

1. 0,4·(90 − T_a) = 0,1·(T_a − 40) → 36 − 0,4T_a = 0,1T_a − 4 → 40 = 0,5T_a →
   **T_a = 80 °C** (condong ke 90 karena air panasnya lebih banyak).
2. 0,3·500·(150 − T_a) = 1·4.200·(T_a − 20) → 150·(150 − T_a) = 4.200·(T_a − 20) →
   22.500 − 150T_a = 4.200T_a − 84.000 → 106.500 = 4.350T_a → **T_a ≈ 24,5 °C**
   (air menang, kapasitas kalornya jauh lebih besar).
3. **Air lebih kuat.** Karena c air lebih besar, tiap kg air nyimpen kalor lebih banyak di
   suhu yang sama, jadi punya kapasitas kalor (m·c) lebih besar — suhu akhir condong ke air.
4. Anggaran air kalau turun ke 0: 0,1·4.200·20 = 8.400 J. Kalor lebur semua es:
   0,1·334.000 = 33.400 J. 8.400 < 33.400 → es **tidak** mencair semua. Suhu akhir mentok
   di **0 °C**. Es yang melebur = 8.400/334.000 ≈ 0,025 kg = 25 g, jadi **es tersisa ≈ 75 g**.

## Rangkuman

- **Asas Black** = kekekalan energi dalam wadah terisolasi: Q_lepas = Q_terima, jadi
  m₁c₁(T₁−T_a) = m₂c₂(T_a−T₂) — bukan rumus hafalan, tapi energi yang nggak boleh hilang.
- Suhu akhir T_a = rata-rata **berbobot** (bobot = m·c), selalu nyangkut di antara T₁ dan T₂;
  benda dengan kapasitas kalor besar menang menarik suhu.
- Zat sama → c boleh dicoret; zat beda → c **wajib** ikut, jadi bobot.
- Ada es/uap? Hitung **kalor lebur/uap (m·L)** dulu, cek dia mencair/menguap semua atau
  enggak, baru setarakan suhu. Suhu bisa mentok di titik leburnya.
- Selalu cek hasil: T_a harus di antara dua suhu awal, dan condong ke yang m·c-nya lebih besar.
