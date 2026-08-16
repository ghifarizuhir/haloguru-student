---
source_slug: fisika-listrik-statis-fase-f
part: 5
part_title: Potensial Listrik dan Energi Potensial
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar · Bag. 5: Potensial Listrik dan Energi Potensial"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Potensial Listrik dan Energi Potensial

## Tujuan Bagian

Di bagian ini kita kupas tuntas "sisi energi" dari listrik statis. Selama ini kamu mikir
soal **gaya** dan **medan**; sekarang kita lihat hal yang sama dari sudut **energi**. Setelah
selesai, kamu bakal bisa:
- Menjelaskan **kenapa** potensial itu skalar padahal medan itu vektor — dan kenapa itu kabar
  bagus buat kamu pas ngitung.
- Menurunkan sendiri hubungan W = q·V dan E = V/d, bukan cuma hafal rumus jadi.
- Membedakan **energi potensial** (milik sepasang muatan) dari **potensial** (milik satu titik
  di ruang) — dua hal yang sering ketuker.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), dan lolos dari jebakan
  tanda + / − yang paling sering bikin salah.

## Konsep Mendalam: Dari Gaya ke Energi

Coba pikirkan satu hal sederhana. Kamu pegang dua muatan positif, lalu kamu dorong pelan-pelan
biar makin dekat. Terasa kan, ada yang **melawan**? Kamu mesti kerja keras. Nah, kerja yang
kamu keluarkan itu nggak hilang — dia **disimpan**, persis kayak kamu menekan per. Lepas
pegangan, kedua muatan langsung melesat menjauh. Energi simpanan itulah **energi potensial
listrik**.

**Kenapa kita repot-repot bikin konsep energi padahal sudah punya gaya dan medan?** Karena
gaya itu vektor — punya arah, ribet dijumlahkan. Energi itu **skalar** — cuma angka, tinggal
ditambah. Buat soal dengan banyak muatan, mikir lewat energi sering jauh lebih hemat tenaga.

**Bedakan dua hal yang sering ketuker:**
- **Energi potensial (Ep)** itu milik **sepasang** muatan. Nggak ada artinya ngomong "energi
  potensial satu muatan sendirian" — butuh dua biar ada interaksi. Rumusnya:

  Ep = k · q₁ · q₂ / r

- **Potensial (V)** itu sifat **satu titik di ruang**, nggak peduli ada muatan uji di situ atau
  nggak. Dia jawab pertanyaan: "kalau aku taruh muatan +1 C di sini, berapa Ep per coulomb yang
  dia dapat?" Makanya definisinya V = Ep / q, dan dari muatan sumber q jadi:

  V = k · q / r

Perhatikan baik-baik bedanya sama medan. Medan E = k·q/**r²**, potensial V = k·q/**r**. Pangkat
penyebutnya beda satu, dan itu bukan kebetulan — secara matematis V itu hasil "menjumlahkan
medan sepanjang jarak". Konsekuensinya: medan punya arah (vektor), potensial cuma angka
(skalar). Kalau ada lima muatan sumber, potensial total di suatu titik = tinggal jumlahkan
V₁ + V₂ + ... + V₅ **secara aljabar** — yang positif ditambah, yang negatif dikurangi. Bandingkan
kalau lewat medan: kamu mesti urai tiap vektor ke komponen x dan y dulu. Capek, kan?

**Yuk turunkan W = q·V.** Bayangkan kamu pindahkan muatan q dari titik A ke titik B. Beda
potensial keduanya kita sebut ΔV = V_B − V_A. Karena V itu "energi per muatan", maka selisih
energi yang muatan q peroleh = q dikali selisih potensial:

W = q · ΔV

Itu sebabnya **1 volt = 1 joule per coulomb (J/C)**. Volt yang kamu lihat di baterai HP-mu (3,7 V)
artinya: tiap 1 coulomb muatan yang lewat dapat jatah 3,7 joule energi. Sesederhana itu.

**Yuk turunkan E = V/d.** Sekarang kasus khusus tapi super penting: medan **seragam** di antara
dua keping sejajar (kapasitor), berjarak d. "Seragam" artinya E sama di mana-mana, arahnya
lurus dari keping + ke keping −. Pindahkan muatan q dari satu keping ke keping lain. Usaha lewat
gaya = gaya × jarak = (q·E) · d. Tapi usaha yang sama lewat potensial = q · V. Karena dua-duanya
usaha yang sama:

q · E · d = q · V  →  **E = V / d**

q-nya coret, dan keluar hubungan paling praktis di bab ini. Dari sini juga ketahuan satuan
**N/C identik dengan V/m** — dua baju beda buat orang yang sama.

> **Catatan tanda yang sering bikin nyasar:** muatan positif "jatuh" dari potensial **tinggi**
> ke **rendah** (kayak bola menggelinding turun bukit), dan saat itu medan yang melakukan usaha
> positif. Muatan negatif kebalikannya — dia "naik" ke potensial tinggi. Selalu cek tanda
> muatan sebelum nyimpulin arah geraknya.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah muatan titik q = +4 nC. Berapa potensial di titik yang berjarak
3 cm darinya? (k = 9 × 10⁹ N·m²/C²)

*Pembahasan:*
Tinggal masuk rumus V = k·q/r. Hati-hati satuan: 4 nC = 4 × 10⁻⁹ C, dan 3 cm = 0,03 m.
V = (9 × 10⁹ · 4 × 10⁻⁹) / 0,03 = 36 / 0,03 = **1200 V**.
Karena muatannya positif, potensialnya positif — masuk akal.

**Contoh 2 — Mulai mikir.** Dua keping sejajar dihubungkan ke beda potensial 60 V dan jaraknya
0,3 m. Sebuah muatan +2 μC dipindahkan dari keping satu ke keping lain. Cari (a) usaha yang
dibutuhkan, dan (b) kuat medan di antara keping.

*Pembahasan:*
(a) Lewat W = q·V. Ingat 2 μC = 2 × 10⁻⁶ C.
W = 2 × 10⁻⁶ · 60 = **1,2 × 10⁻⁴ J** (= 0,12 mJ).
(b) Medan seragam, jadi pakai E = V/d.
E = 60 / 0,3 = **200 V/m** (= 200 N/C).
Perhatikan: kita nggak perlu tahu posisi pasti muatannya buat ngitung W — beda potensial saja
sudah cukup. Itu kekuatan konsep energi.

**Contoh 3 — Menantang (HOTS).** Dua muatan dipasang tetap: q₁ = +5 μC di titik (0, 0) dan
q₂ = −5 μC di titik (8 cm, 0). Cari (a) potensial total di titik tengah (4 cm, 0), dan
(b) energi potensial sistem dua muatan ini. (k = 9 × 10⁹)

*Pembahasan:*
(a) Ingat potensial itu **skalar** — jumlahkan aljabar, perhatikan tanda.
Jarak titik tengah ke tiap muatan sama: 4 cm = 0,04 m.
V₁ = 9 × 10⁹ · (+5 × 10⁻⁶) / 0,04 = +1,125 × 10⁶ V.
V₂ = 9 × 10⁹ · (−5 × 10⁻⁶) / 0,04 = −1,125 × 10⁶ V.
V_total = V₁ + V₂ = **0 V**. ⚠️ Jangan keburu bilang "berarti medannya nol juga"! Potensial nol
bukan berarti medan nol. Di titik tengah ini justru medannya **kuat** (dua muatan sama-sama
ngedorong/narik ke arah yang sama). Potensial dan medan itu dua hal beda.
(b) Energi potensial sistem pakai jarak antar-muatan, yaitu 8 cm = 0,08 m.
Ep = k·q₁·q₂/r = 9 × 10⁹ · (5 × 10⁻⁶) · (−5 × 10⁻⁶) / 0,08
= 9 × 10⁹ · (−25 × 10⁻¹²) / 0,08 = −0,225 / 0,08 = **−2,81 J**.
Tandanya negatif — wajar, dua muatan tak sejenis saling tarik, jadi sistem ini "betah" (perlu
energi dari luar buat memisahkan mereka).

## Miskonsepsi Umum

- ❌ "Potensial nol berarti medan listrik juga nol di titik itu." → ✅ Beda total! Di titik
  tengah dua muatan +q dan −q, potensialnya nol tapi medannya justru maksimum. Potensial = angka
  (skalar), medan = panah (vektor); nol-nya satu nggak memaksa nol-nya yang lain.
- ❌ "Energi potensial itu milik satu muatan." → ✅ Ep selalu milik **pasangan** (atau sistem)
  muatan — butuh minimal dua biar ada interaksi. Yang milik satu titik di ruang itu **potensial
  (V)**, bukan Ep.
- ❌ "Muatan selalu bergerak dari potensial rendah ke tinggi." → ✅ Cuma muatan **negatif** yang
  begitu. Muatan **positif** bergerak dari potensial **tinggi ke rendah** (analoginya bola turun
  bukit). Selalu lihat tanda muatannya dulu.
- ❌ "Rumus E = V/d bisa dipakai buat semua kasus." → ✅ Cuma buat medan **seragam** (antar keping
  sejajar). Buat muatan titik, medannya nggak seragam (berubah ikut 1/r²), jadi E = V/d nggak
  berlaku di situ.

## Koneksi & Aplikasi

- **Nyambung ke Bag. medan listrik:** potensial itu "akumulasi medan sepanjang jarak". Kalau medan
  itu kemiringan jalan, potensial itu ketinggian. Dua keping sejajar yang kamu pelajari di sini
  langsung jadi **kapasitor** di bab berikutnya — V dan d-nya itu jantung rumus kapasitor nanti.
- **Sehari-hari — baterai & charger:** angka "5 V" di charger HP-mu itu beda potensial murni.
  Dia janji ngasih 5 joule energi tiap coulomb muatan yang mengalir ke baterai. Makin tinggi
  voltase, makin "kenceng" dorongan energinya.
- **Teknologi — tabung sinar & CRT:** elektron dipercepat dengan beda potensial ribuan volt.
  Pakai W = q·V kamu bisa hitung berapa energi (dan akhirnya kecepatan) elektron yang nyampe layar.
  Prinsip yang sama dipakai di mesin X-ray rumah sakit.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (k = 9 × 10⁹ N·m²/C²)

1. Muatan +6 nC. Berapa potensial pada jarak 2 cm darinya?
2. Beda potensial dua keping 120 V, jaraknya 0,4 m. Berapa kuat medan di antaranya?
3. Berapa usaha untuk memindahkan muatan −3 μC melalui beda potensial 50 V?
4. Dua muatan +2 μC dan +3 μC berjarak 6 cm. Hitung energi potensial sistemnya. Positif atau
   negatif? Apa artinya?
5. (HOTS) Di titik P, muatan q₁ = +4 μC (jarak 3 cm) dan q₂ = −4 μC (jarak 6 cm) sama-sama
   memberi kontribusi potensial. Hitung potensial total di P. Apakah hasilnya nol? Jelaskan
   kenapa beda dengan kasus dua muatan berjarak sama.

## Kunci Jawaban

1. V = 9 × 10⁹ · 6 × 10⁻⁹ / 0,02 = 54 / 0,02 = **2700 V**.
2. E = V/d = 120 / 0,4 = **300 V/m** (= 300 N/C).
3. W = q·V = (−3 × 10⁻⁶) · 50 = **−1,5 × 10⁻⁴ J**. Tanda negatif: medan yang melakukan usaha
   pada muatan negatif ini, bukan kita.
4. Ep = 9 × 10⁹ · (2 × 10⁻⁶)(3 × 10⁻⁶) / 0,06 = 9 × 10⁹ · 6 × 10⁻¹² / 0,06 = 0,054/0,06 = **+0,9 J**.
   Positif → keduanya sejenis (sama-sama +), saling tolak, butuh energi buat mendekatkan.
5. V₁ = 9 × 10⁹ · 4 × 10⁻⁶ / 0,03 = +1,2 × 10⁶ V. V₂ = 9 × 10⁹ · (−4 × 10⁻⁶) / 0,06 = −0,6 × 10⁶ V.
   V_total = 1,2 × 10⁶ − 0,6 × 10⁶ = **+0,6 × 10⁶ V** (≈ 6 × 10⁵ V). **Tidak nol** — karena
   jaraknya beda (3 cm vs 6 cm), sumbangan positifnya lebih besar dari yang negatif. Beda dengan
   kasus jarak sama yang saling meniadakan jadi nol.

## Rangkuman

- **Potensial (V) = k·q/r** itu sifat satu titik di ruang, besaran **skalar**, satuan volt.
  Banyak sumber? Tinggal jumlahkan aljabar — jauh lebih enteng daripada vektor medan.
- **Energi potensial (Ep) = k·q₁·q₂/r** itu milik **sepasang** muatan: positif kalau sejenis
  (saling tolak, butuh energi mendekatkan), negatif kalau tak sejenis (saling tarik).
- **W = q·V** menghubungkan usaha dengan beda potensial; dari sini **1 volt = 1 J/C**.
- Pada medan **seragam** (keping sejajar): **E = V/d**, dan **N/C = V/m**.
- Hati-hati: potensial nol ≠ medan nol; muatan positif turun ke potensial rendah, negatif naik;
  E = V/d hanya buat medan seragam.
