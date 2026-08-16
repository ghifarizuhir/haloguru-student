---
source_slug: fisika-fisika-inti-radioaktivitas-fase-f
part: 4
part_title: Hukum Peluruhan dan Waktu Paruh
label: "Fisika - Fisika Inti & Radioaktivitas (Fase F) — Bahan Ajar · Bag. 4: Hukum Peluruhan dan Waktu Paruh"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Fisika Inti dan Radioaktivitas
difficulty: Sedang
---
# Hukum Peluruhan dan Waktu Paruh

## Tujuan Bagian

Di bagian ini kita bedah tuntas gimana inti radioaktif "menghilang" pelan-pelan. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** peluruhan yang acak per-inti malah menghasilkan kurva yang super rapi kalau intinya banyak.
- Menurunkan sendiri rumus N = N₀·(½)^(t/T½) dari satu ide sederhana — bukan cuma hafal.
- Mengerjakan soal dari yang tinggal colok angka sampai yang harus muter otak (HOTS), termasuk waktu yang **bukan** kelipatan T½.
- Lolos dari jebakan klasik: "habis 2 waktu paruh berarti habis", dan teman-temannya.

## Konsep Mendalam: Kok Acak Malah Jadi Teratur?

Di ringkasan kamu sudah baca: satu inti meluruh secara acak, tapi rame-rame mereka bikin kurva eksponensial. Pertanyaan yang jarang dijawab: **kenapa** dua hal yang kelihatan bertolak belakang ini bisa bener dua-duanya?

Coba pikirkan satu inti tunggal. Dia nggak punya "jam" di dalamnya, nggak nuaan, nggak makin "tua". Yang ada cuma satu fakta: **dalam selang waktu kecil Δt, peluang dia meluruh selalu sama**, katakan λ·Δt. Angka λ ini disebut **konstanta peluruhan** — semacam "kerapuhan" khas tiap isotop. Inti yang baru lahir dan inti yang sudah nunggu sejuta tahun punya peluang meluruh yang **persis sama** menit ini. Aneh? Justru di situ kuncinya.

Nah, sekarang bukan satu inti, tapi N inti sekaligus. Kalau tiap inti punya peluang λ·Δt untuk meluruh, maka **jumlah** inti yang meluruh dalam Δt itu rata-ratanya:

  ΔN = −λ · N · Δt

Tanda minus karena N berkurang. Baca pelan kalimat ini: **laju berkurangnya sebanding dengan jumlah yang masih ada.** Makin banyak inti tersisa, makin banyak yang luruh per detik; makin sedikit sisa, makin pelan turunnya. Ini ciri khas semua proses eksponensial — sama persis kayak saldo bunga, cuma arahnya turun.

**Yuk turunkan kurvanya.** Tulis ΔN/Δt = −λN. Yang fungsinya turunan-nya = dirinya sendiri dikali konstanta cuma satu: eksponensial. Hasilnya:

  N = N₀ · e^(−λt)

Di sini e ≈ 2,718, dan N₀ jumlah inti di t = 0. Bentuk ini yang "asli" dari fisika.

**Dari sini ke waktu paruh.** Waktu paruh T½ itu definisinya: waktu pas N tinggal setengahnya, N = N₀/2. Masukin:

  N₀/2 = N₀ · e^(−λT½)  →  ½ = e^(−λT½)  →  λT½ = ln 2 ≈ 0,693

Jadi **T½ = ln 2 / λ = 0,693 / λ**. Konstanta peluruhan dan waktu paruh itu dua sisi koin yang sama — satu cepat luruh (λ besar, T½ kecil), satu awet (λ kecil, T½ besar).

**Kenapa bentuk (½)^(t/T½) lebih enak dipakai?** Karena tiap lewat satu T½, sisa-nya dikali ½, dua T½ dikali ½ dua kali, dan seterusnya. Secara aljabar:

  N = N₀ · e^(−λt) = N₀ · (e^(−λT½))^(t/T½) = N₀ · (½)^(t/T½)

Persis. Jadi **N = N₀·(½)^(t/T½)** dan **A = A₀·(½)^(t/T½)** bukan rumus baru — itu rumus e yang sama, ditulis biar gampang dipakai siswa. Pakai mana saja boleh.

**Makna fisis aktivitas.** Aktivitas A = banyaknya peluruhan per detik = λN. Karena A ikut N, dia juga meluruh dengan kurva dan T½ yang **sama**. Satuannya **becquerel (Bq)** = 1 peluruhan/detik. Inilah yang sebenarnya kamu "rasakan" dari sumber radioaktif — bukan jumlah intinya (nggak kelihatan), tapi seberapa rame dia meluruh.

> **Catatan penting yang sering kelewat:** peluruhan **nggak pernah benar-benar nol.** Tiap T½ cuma membelah dua, jadi secara matematis selalu ada sisa kecil. "Dianggap habis" itu kesepakatan praktis (biasanya setelah ~10 T½ tersisa < 0,1%), bukan karena intinya beneran nol.

## Contoh Bertingkat

**Contoh 1 — Santai.** Suatu radioisotop punya T½ = 8 hari dan aktivitas awal A₀ = 800 Bq. Berapa aktivitasnya setelah 24 hari?

*Pembahasan:*
Cek dulu: 24 itu kelipatan rapi dari 8? Iya → n = t/T½ = 24/8 = 3.
A = A₀·(½)³ = 800·(1/8) = **100 Bq**.
Kalau ragu, tinggal belah bertahap: 800 → 400 (8 hari) → 200 (16 hari) → 100 (24 hari) ✓. Selesai, tinggal colok.

**Contoh 2 — Mulai mikir.** Sampel mengandung 6,0 × 10²² inti dan T½ = 5 jam. Setelah 15 jam, berapa inti yang **sudah meluruh** (bukan yang tersisa)?

*Pembahasan:*
Hati-hati baca soal: yang ditanya **yang meluruh**, jebakan klasik.
n = 15/5 = 3 → sisa = N₀·(½)³ = 6,0×10²² · ⅛ = 0,75×10²² = 7,5×10²¹ inti.
Yang meluruh = N₀ − N = 6,0×10²² − 0,75×10²² = **5,25 × 10²² inti**.
Jadi yang hilang justru ⅞ dari awal, bukan ⅛. Selalu tanya: ditanya "sisa" atau "yang luruh"?

**Contoh 3 — Menantang (HOTS).** Sebuah fosil tulang mengandung C-14 tinggal **12,5%** dari kadar saat organisme itu masih hidup. T½ karbon-14 = 5.730 tahun. (a) Berapa umur fosil itu? (b) Fosil lain ternyata C-14-nya tinggal 20% — pakai logaritma, taksir umurnya.

*Pembahasan:*
(a) 12,5% = ⅛ = (½)³ → berarti sudah lewat **3 waktu paruh** → t = 3 × 5.730 = **17.190 tahun**. Untungnya 12,5% jatuh pas di kelipatan, jadi nggak perlu log.
(b) 20% bukan kelipatan rapi, jadi balik ke rumus dan logaritma:
  0,20 = (½)^(t/T½)
Ambil log dua sisi: log 0,20 = (t/T½)·log 0,5
  t/T½ = log 0,20 / log 0,5 = (−0,699)/(−0,301) ≈ 2,32
  t = 2,32 × 5.730 ≈ **13.300 tahun**.
Masuk akal: 20% itu antara 25% (2 T½) dan 12,5% (3 T½), jadi umurnya pun antara 2 dan 3 waktu paruh. Cek kewajaran selalu menyelamatkan.

## Miskonsepsi Umum

- ❌ "Habis 2 waktu paruh, zat radioaktifnya habis." → ✅ Setelah 2 T½ masih tersisa **¼ (25%)**. Tiap T½ cuma membelah dua, jadi selalu ada sisa — habis total itu cuma idealisasi, nggak pernah benar-benar nol.
- ❌ "Inti yang sudah lama belum meluruh berarti 'sudah waktunya', sebentar lagi pasti luruh." → ✅ Inti **nggak punya memori**. Peluang meluruh menit ini sama saja buat inti baru maupun inti tua. Tidak ada yang "menumpuk jatah".
- ❌ "Waktu paruh bisa dipercepat dengan dipanaskan, ditekan, atau direaksikan kimia." → ✅ T½ itu sifat **inti**, hampir mutlak tak terpengaruh suhu, tekanan, atau ikatan kimia. Beda total dengan laju reaksi kimia biasa yang naik kalau dipanasin.
- ❌ "Kalau t bukan kelipatan T½, rumus (½)^(t/T½) nggak berlaku, harus pakai trik lain." → ✅ Rumusnya **tetap berlaku untuk t berapa pun** — n = t/T½ boleh pecahan (mis. 2,32). Yang berubah cuma cara hitungnya: pakai logaritma, bukan belah-dua di kepala.

## Koneksi & Aplikasi

- **Nyambung ke Bag. sebelumnya:** λ dan T½ menentukan jenis pemanfaatan isotop. Isotop ber-T½ pendek (mis. Tc-99m, ~6 jam) dipakai untuk pencitraan medis karena cepat hilang dari tubuh; yang T½ panjang dipakai buat penanggalan.
- **Penanggalan radiokarbon:** makhluk hidup terus menyerap C-14; begitu mati, penyerapan berhenti dan C-14 meluruh dengan T½ 5.730 tahun. Dengan mengukur sisa kadarnya (seperti Contoh 3), umur fosil/artefak sampai ~50.000 tahun bisa ditaksir. Lewat itu, sisa C-14 terlalu sedikit untuk diukur akurat — batas ini langsung konsekuensi dari kurva eksponensial.
- **Penanggalan batuan:** untuk umur jutaan–miliaran tahun dipakai pasangan ber-T½ panjang seperti U-238 → Pb-206 (T½ ≈ 4,5 miliar tahun). Prinsipnya identik, cuma "jam"-nya lebih lambat.
- **Keamanan limbah nuklir:** "berapa lama limbah ini berbahaya" = soal berapa banyak T½ sampai aktivitasnya turun ke level aman — alasan kenapa beberapa limbah harus diisolasi puluhan ribu tahun.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sampel punya N₀ = 8,0 × 10²⁰ inti dan T½ = 2 tahun. Berapa inti tersisa setelah 6 tahun?
2. Aktivitas awal sumber 1.600 Bq. Setelah 20 hari aktivitasnya tinggal 100 Bq. Berapa waktu paruhnya?
3. Sebuah radioisotop tersisa 25% dari semula setelah 30 menit. Berapa lagi waktu yang dibutuhkan supaya tinggal 6,25%?
4. (HOTS) Dua sumber A dan B aktivitas awalnya sama. T½ A = 4 hari, T½ B = 12 hari. Setelah 12 hari, berapa **perbandingan** aktivitas A : B? Sumber mana yang lebih "awet" dan kenapa?
5. (HOTS) Sebuah artefak C-14-nya tinggal 40%. Pakai log, taksir umurnya (T½ = 5.730 tahun). Apakah masih dalam jangkauan andal metode radiokarbon?

### Kunci Jawaban

1. n = 6/2 = 3 → N = 8,0×10²⁰ · (½)³ = 8,0×10²⁰ · ⅛ = **1,0 × 10²⁰ inti**.
2. 1.600 → 100 berarti dibagi 16 = (½)⁴ → sudah 4 waktu paruh dalam 20 hari → T½ = 20/4 = **5 hari**.
3. 25% = (½)² dan 6,25% = (½)⁴. Dari 25% ke 6,25% berarti 2 waktu paruh lagi. Dari soal, 30 menit = 2 T½ → T½ = 15 menit → butuh **2 × 15 = 30 menit lagi**.
4. A: n = 12/4 = 3 → sisa (½)³ = ⅛. B: n = 12/12 = 1 → sisa ½. Perbandingan = ⅛ : ½ = **1 : 4**. **B lebih awet** karena T½-nya lebih panjang (λ lebih kecil), jadi turunnya lebih pelan.
5. 0,40 = (½)^(t/T½) → t/T½ = log 0,40 / log 0,5 = (−0,398)/(−0,301) ≈ 1,32 → t ≈ 1,32 × 5.730 ≈ **7.570 tahun**. Masih jauh di bawah ~50.000 tahun, jadi **andal**.

## Rangkuman

- Per-inti peluruhan **acak & tanpa memori** (peluang λ·Δt tetap), tapi karena ΔN = −λN·Δt, rame-rame mereka membentuk kurva **eksponensial** yang rapi.
- Rumus inti: N = N₀·e^(−λt), ditulis ulang jadi **N = N₀·(½)^(t/T½)** dan **A = A₀·(½)^(t/T½)** — semuanya rumus yang sama.
- Hubungan kunci: **T½ = ln 2 / λ ≈ 0,693/λ**. λ besar = cepat luruh = T½ kecil.
- Kelipatan T½ → pakai n = t/T½ lalu (½)ⁿ; t sembarang → tetap rumus yang sama, hitung pakai **logaritma** (n boleh pecahan).
- Setelah 2 T½ masih sisa **25%**, tak pernah benar-benar nol; T½ tak terpengaruh suhu/tekanan/kimia. Satuan aktivitas: **becquerel (Bq)** = 1 peluruhan/detik.
