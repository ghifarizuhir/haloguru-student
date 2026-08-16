---
source_slug: fisika-listrik-arus-searah-fase-f
part: 6
part_title: Daya dan Energi Listrik
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 6: Daya dan Energi Listrik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Daya dan Energi Listrik

## Tujuan Bagian

Di bagian ini kita bedah tuntas daya dan energi listrik — bukan cuma rumusnya, tapi
**kenapa** rumus itu bentuknya begitu. Setelah selesai, kamu bakal bisa:
- Menjelaskan beda **daya** (P) dan **energi** (W) — dua kata yang sering ketuker padahal beda jauh.
- Menurunkan sendiri ketiga bentuk rumus daya dari satu sumber, biar nggak perlu hafal mati.
- Menghitung tagihan listrik PLN dari nol, lengkap dengan kWh dan rupiahnya.
- Lolos dari jebakan klasik: "lampu 100 W lebih terang berarti hambatannya lebih besar" (salah!).

## Konsep Mendalam: Daya Itu Laju, Energi Itu Total

Coba bayangkan keran air. **Energi** itu seperti **total air** yang sudah keluar (liter).
**Daya** itu seperti **seberapa deras** airnya mengalir (liter per detik). Keran kecil yang
dibuka semalaman bisa menghabiskan air lebih banyak daripada keran besar yang dibuka 5 detik.
Nah, listrik persis begitu: alat berdaya kecil yang nyala lama bisa makan energi lebih banyak
daripada alat boros yang nyala sebentar. Ingat baik-baik beda ini — separuh kesalahan soal
daya-energi berasal dari nyampur dua hal ini.

**Yuk turunkan rumus dayanya.** Daya itu energi per waktu: P = W/t. Dari bab sebelumnya kamu
tahu energi yang dilepas muatan saat melewati beda potensial V adalah W = q·V. Jadi:

P = W/t = q·V / t

Tapi q/t itu kan tak lain adalah **kuat arus** I (muatan per detik). Maka:

**P = V · I**

Inilah rumus induknya. Maknanya enak dibaca: V = energi per muatan, I = muatan per detik,
dikali jadi energi per detik = daya. Masuk akal kan?

Dua bentuk lainnya cuma "menyamar". Tinggal masukkan hukum Ohm V = I·R:
- Ganti V → P = (I·R)·I = **I²·R**
- Ganti I → P = V·(V/R) = **V²/R**

Jadi ketiganya **satu keluarga**, bukan tiga rumus terpisah yang harus dihafal. Yang kamu
pilih tergantung data apa yang dikasih soal: tahu V dan I pakai yang pertama, tahu arus dan
hambatan pakai yang kedua, tahu tegangan dan hambatan pakai yang ketiga.

**Energi listrik** tinggal balik logikanya. Kalau daya = energi/waktu, maka energi = daya × waktu:

**W = P · t = V · I · t**

Satuannya joule (J), tapi joule itu kekecilan buat rumah tangga. Coba: kipas 50 W nyala
sehari = 50 × 86400 = 4.320.000 J. Angkanya bikin pusing. Makanya PLN pakai **kilowatt-jam (kWh)**:
daya dalam kilowatt, waktu dalam jam. 1 kWh = 1000 W × 3600 s = **3,6 × 10⁶ J**.

> **Trik penting buat tagihan:** kalau P sudah dalam **kW** dan t dalam **jam**, maka W
> langsung keluar dalam **kWh** — tanpa konversi ke joule sama sekali. Ini yang bikin hitungan
> tagihan jadi gampang. Jangan malah dibawa ke joule dulu, buang-buang waktu.

**Satu makna fisis yang sering dilewat:** daya P = I²·R menjelaskan kenapa kabel jadi panas.
Energi listrik berubah jadi panas (efek Joule) sebanding dengan I². Itu sebabnya jaringan
PLN mengirim listrik pada **tegangan tinggi** — biar arusnya kecil (ingat P = V·I, kalau V
besar maka I kecil untuk daya yang sama), sehingga rugi panas I²·R di kabel ditekan habis-habisan.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah resistor 10 Ω dialiri arus 3 A. Berapa daya yang diserap resistor?

*Pembahasan:*
Yang dikasih: arus dan hambatan. Jadi pilih bentuk yang pakai I dan R:
P = I²·R = 3² × 10 = 9 × 10 = **90 W**.
Selesai — tinggal cocokkan rumus dengan data yang ada.

**Contoh 2 — Mulai mikir.** Sebuah AC bertanda "900 W" dipakai 8 jam per hari selama 30 hari.
Tarif listrik Rp1.500/kWh. Berapa biayanya? Bandingkan dengan lampu LED 10 W pada pemakaian sama.

*Pembahasan:*
Ubah daya ke kilowatt dulu: 900 W = 0,9 kW.
Energi per hari: W = P·t = 0,9 × 8 = 7,2 kWh.
Energi 30 hari: 7,2 × 30 = 216 kWh.
Biaya: 216 × Rp1.500 = **Rp324.000**.
Sekarang LED: 10 W = 0,01 kW → 0,01 × 8 × 30 = 2,4 kWh → 2,4 × 1.500 = **Rp3.600**.
Selisihnya hampir 100 kali lipat! Bukan karena LED nyala lebih sebentar (waktunya sama
persis), tapi karena **dayanya** jauh lebih kecil. Inilah kenapa ganti lampu itu efektif.

**Contoh 3 — Menantang (HOTS).** Sebuah lampu bertanda "220 V / 100 W" dipasang ke sumber
yang tegangannya cuma 110 V. Anggap hambatan filamen tetap. Berapa daya nyata lampu sekarang,
dan kira-kira lampunya jadi terang atau redup?

*Pembahasan:*
Hati-hati di sini — "100 W" itu daya **hanya kalau** dipasang di 220 V. Begitu tegangan beda,
dayanya beda. Yang tetap adalah **hambatan filamen**, jadi kita cari R dulu dari kondisi nominal:
R = V²/P = 220² / 100 = 48.400 / 100 = 484 Ω.
Sekarang tegangan jadi 110 V. Pakai P = V²/R lagi:
P = 110² / 484 = 12.100 / 484 = **25 W**.
Perhatikan: tegangan turun jadi **setengah**, tapi daya turun jadi **seperempat** — karena
P ikut V². Lampunya jadi **jauh lebih redup**, cuma 25% dari terang aslinya. Inilah kenapa
listrik yang "drop" bikin lampu rumah meredup drastis, bukan cuma sedikit.

## Miskonsepsi Umum

- ❌ "Daya dan energi itu sama saja, cuma beda istilah." → ✅ Beda total. **Daya** = laju
  pakai energi (watt), **energi** = total yang terpakai (joule/kWh). Alat 5 W yang nyala
  10 jam (50 Wh) makan energi lebih banyak daripada alat 500 W yang nyala 5 menit (≈42 Wh).
- ❌ "Lampu yang wattnya lebih besar pasti punya hambatan lebih besar." → ✅ Justru sebaliknya
  pada tegangan sama. Dari P = V²/R, kalau V tetap maka makin besar P berarti makin **kecil** R.
  Lampu 100 W punya filamen ber-hambatan lebih kecil daripada lampu 25 W.
- ❌ "Alat tertulis 350 W berarti selalu menyerap 350 W." → ✅ Angka itu daya **pada tegangan
  nominalnya** (biasanya 220 V). Pasang di tegangan lebih rendah, dayanya turun (ikut V²/R).
- ❌ "1 kWh sama dengan 1.000 joule." → ✅ Jauh lebih besar: 1 kWh = 1.000 W × 3.600 s =
  **3,6 × 10⁶ joule**. Jangan lupa kalikan waktunya dalam detik kalau mau ke joule.

## Koneksi & Aplikasi

- **Nyambung ke Hukum Ohm (Bag. sebelumnya):** ketiga rumus daya lahir dari V = I·R. Kalau
  Hukum Ohm sudah kamu kuasai, daya tinggal "tempel". Sebaliknya, kalau rumus daya terasa
  sulit, biasanya akar masalahnya di pemahaman Hukum Ohm.
- **Nyambung ke rangkaian seri-paralel:** di rangkaian seri, arus sama untuk semua komponen,
  jadi pakai P = I²·R — yang hambatannya besar justru paling panas. Di paralel, tegangan sama,
  jadi pakai P = V²/R. Memilih bentuk rumus yang tepat itu separuh kunci jawaban.
- **Transmisi listrik PLN:** daya dikirim pada tegangan ratusan ribu volt supaya arus kecil,
  sehingga rugi panas I²·R di sepanjang kabel sangat ditekan. Itu alasan adanya gardu dan
  trafo step-up/step-down.
- **Sehari-hari:** memilih AC inverter, baca label watt kulkas, atur durasi setrika — semua
  keputusan hemat energi di rumahmu sebenarnya soal P × t.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Setrika listrik bekerja pada 220 V dan menyerap arus 2 A. Berapa dayanya? Kalau dipakai
   1,5 jam, berapa energi dalam kWh?
2. Pemanas air punya hambatan 44 Ω dan dipasang pada tegangan 220 V. Berapa daya pemanas itu?
3. Sebuah rumah memakai: 4 lampu 20 W (nyala 10 jam/hari), TV 80 W (5 jam/hari), dan kulkas
   100 W (24 jam/hari). Tarif Rp1.500/kWh. Berapa biaya listrik sebulan (30 hari)?
4. (HOTS) Dua resistor R₁ = 2 Ω dan R₂ = 4 Ω dirangkai **seri** lalu dialiri arus 3 A.
   Resistor mana yang melepas daya lebih besar, dan berapa kali lipat? Jelaskan kenapa
   pakai P = I²·R, bukan P = V²/R, lebih praktis di sini.

### Kunci Jawaban

1. P = V·I = 220 × 2 = **440 W** = 0,44 kW. Energi = 0,44 × 1,5 = **0,66 kWh**.
2. P = V²/R = 220² / 44 = 48.400 / 44 = **1.100 W** (1,1 kW).
3. Lampu: 4 × 20 W = 80 W = 0,08 kW × 10 = 0,8 kWh. TV: 0,08 kW × 5 = 0,4 kWh.
   Kulkas: 0,1 kW × 24 = 2,4 kWh. Total/hari = 0,8 + 0,4 + 2,4 = 3,6 kWh.
   Sebulan = 3,6 × 30 = 108 kWh → 108 × Rp1.500 = **Rp162.000**.
4. Seri → arus sama (3 A) di kedua resistor, jadi P = I²·R paling praktis (nggak perlu cari
   tegangan tiap resistor). P₁ = 3²×2 = 18 W; P₂ = 3²×4 = 36 W. **R₂ melepas 2× lebih besar**
   — karena pada arus sama, P sebanding R. Yang hambatannya besar justru paling panas.

## Rangkuman

- **Daya (P)** = laju pakai energi (watt); **energi (W)** = total energi terpakai (joule/kWh).
  Jangan ketuker: total = laju × waktu.
- Rumus induk daya **P = V·I** lahir dari P = q·V/t; dua bentuk lain **P = I²·R** dan **P = V²/R**
  tinggal substitusi V = I·R. Pilih sesuai data yang diketahui.
- **W = P · t**; untuk tagihan pakai P dalam kW dan t dalam jam → langsung kWh. 1 kWh = 3,6 × 10⁶ J.
- Daya ikut **kuadrat** tegangan (P = V²/R): tegangan turun setengah, daya jadi seperempat.
- Pada tegangan sama, daya besar berarti hambatan **kecil**; pada arus sama (seri), hambatan
  besar justru paling banyak melepas daya (paling panas).
