---
source_slug: fisika-usaha-energi-daya-fase-f
part: 6
part_title: Daya dan Efisiensi
label: "Fisika - Usaha, Energi & Daya (Fase F) — Bahan Ajar · Bag. 6: Daya dan Efisiensi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Usaha, Energi, dan Daya
difficulty: Sedang
---
# Daya dan Efisiensi

## Tujuan Bagian

Di bagian ini kita kupas dua hal yang sering ketuker: **seberapa banyak** kerja vs **seberapa cepat** kerja. Setelah selesai, kamu bakal bisa:
- Membedakan usaha dan daya, dan tahu **kenapa** P = W/t bisa berubah jadi P = F·v.
- Menjelaskan **kenapa** tidak ada mesin yang efisiensinya 100% — bukan cuma hafal "selalu ada yang terbuang".
- Mengerjakan soal daya & efisiensi dari yang santai sampai HOTS (mesin bertingkat, daya tagihan listrik).
- Lolos dari jebakan yang paling sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Cepat vs Banyak

Coba bayangkan kamu dan temanmu sama-sama naik tangga ke lantai 3. Tinggi sama, berat badan anggap sama — berarti **usaha** yang kalian lakukan melawan gravitasi juga sama persis. Tapi kamu lari 10 detik, temanmu santai jalan 60 detik. Ada yang beda kan? Yang beda bukan usahanya, tapi **seberapa cepat** usaha itu diselesaikan. Itulah **daya**.

Jadi daya bukan "kerja yang lebih besar", tapi "kerja yang sama dibagi waktu yang lebih singkat":

**P = W / t**

dengan P = daya (watt, W), W = usaha/energi (joule, J), t = waktu (sekon, s). Satu watt itu artinya satu joule tiap sekon — 1 W = 1 J/s. Gampangnya: watt = kecepatan ngabisin energi.

**Yuk turunkan P = F·v.** Ini rumus yang sering bikin bingung, padahal asalnya cuma dari P = W/t. Ingat usaha untuk gaya tetap searah gerak: W = F·s. Masukkan:

P = W/t = (F·s)/t = F·(s/t)

Nah, s/t itu kan **kecepatan** v. Jadi:

**P = F · v**

Lihat, nggak ada rumus baru — cuma W/t yang dirapikan. Maknanya: makin cepat benda bergerak melawan gaya F, makin besar daya yang dibutuhkan. Inilah kenapa mobil butuh tenaga mesin jauh lebih besar untuk ngebut daripada untuk jalan pelan, padahal gaya gesek/hambatannya mirip.

**Sekarang efisiensi — dan kenapa 100% itu mustahil.** Setiap mesin diberi energi masuk (P_masuk), tapi yang keluar sebagai hal berguna (P_keluar) selalu lebih kecil. Kemana sisanya? "Bocor" jadi **panas** karena gesekan, hambatan listrik di kabel, suara, getaran. Efisiensi mengukur berapa persen yang berhasil jadi keluaran berguna:

**η = (energi keluaran berguna / energi masukan) × 100%**

Kalau dibandingkan dalam selang waktu yang sama, bagi atas-bawah dengan t dan jadi versi daya:

**η = (P_keluaran / P_masukan) × 100%**

Kenapa nggak pernah 100%? Karena selalu ada gesekan dan hambatan yang **wajib** mengubah sebagian energi jadi panas — itu hukum alam, bukan soal mesin "kurang bagus". Mesin terbaik di dunia pun cuma menekan kebocoran, bukan menghilangkannya. Jadi η selalu di antara 0% dan 100%, mepet ke 100% tapi nggak pernah nyentuh.

> **Hati-hati satuan:** kalau soal ngasih daya dalam **kilowatt (kW)** atau **horsepower (hp)**, ubah dulu ke watt. 1 kW = 1.000 W, dan 1 hp ≈ 746 W. Angka watt di alat listrik (lampu 10 W, setrika 350 W) itu **laju** konsumsi energi, bukan total energi yang sudah dipakai.

**Daya dan kecepatan.** Saat mobil melaju konstan, gaya dorong = gaya hambat. Daya yang dibutuhkan naik seiring kecepatan. Tapi karena hambatan udara naik kuadratik terhadap kecepatan (F ≈ ½·ρ·C_d·A·v²), daya yang dibutuhkan naik seperti v³. Makanya butuh tenaga sangat besar untuk menaikkan kecepatan tinggi sedikit saja.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah pompa air melakukan usaha 12.000 J untuk menaikkan air dalam waktu 40 s. Berapa dayanya?

*Pembahasan:*
Langsung pakai definisi daya. P = W/t = 12.000 / 40 = **300 watt**. Selesai — daya itu cuma usaha dibagi waktu.

**Contoh 2 — Mulai mikir.** Sebuah mobil melaju dengan kecepatan tetap 20 m/s. Untuk melawan total gaya gesek dan hambatan udara sebesar 600 N, berapa daya yang harus disuplai mesin? Kalau efisiensi mesin 30%, berapa daya bahan bakar yang sebenarnya dikonsumsi?

*Pembahasan:*
Kecepatan tetap → gaya dorong mesin pas mengimbangi hambatan = 600 N. Karena ada v, pakai P = F·v:
P_keluaran = 600 · 20 = 12.000 W = **12 kW**.
Itu daya berguna (yang benar-benar dipakai gerak). Tapi mesin cuma 30% efisien, jadi P_keluaran cuma 30% dari yang dibakar:
η = P_keluar/P_masuk → 0,30 = 12.000 / P_masuk → P_masuk = 12.000 / 0,30 = **40.000 W = 40 kW**.
Jadi 40 kW dibakar, tapi 28 kW-nya hilang jadi panas mesin. ⚠️ Perhatikan: efisiensi bikin daya masuk **lebih besar**, jadi dibagi η, bukan dikali.

**Contoh 3 — Menantang (HOTS).** Sebuah lift mengangkat beban total 500 kg setinggi 18 m dalam 12 s. Motor lift menarik daya listrik 9.000 W dari jaringan (g = 10 m/s²). Hitung efisiensi lift. Lalu, kalau tarif listrik Rp1.500 per kWh, berapa biaya listrik untuk satu kali angkat ini?

*Pembahasan:*
Usaha berguna = menaikkan beban = m·g·h = 500 · 10 · 18 = 90.000 J.
Daya keluaran berguna = W/t = 90.000 / 12 = 7.500 W.
Efisiensi: η = (7.500 / 9.000) × 100% = **83,3%**.
Sekarang biaya. Energi listrik yang ditarik = P_masuk · t = 9.000 · 12 = 108.000 J. Ubah ke kWh: 1 kWh = 3.600.000 J, jadi 108.000 / 3.600.000 = 0,03 kWh.
Biaya = 0,03 × Rp1.500 = **Rp45**. Murah untuk sekali angkat — tapi kalikan ratusan kali sehari, baru terasa di tagihan. Itulah kenapa lift efisien itu penting.

**Contoh 4 — HOTS: Daya mesin di tanjakan.** Sebuah mobil 1200 kg menanjak dengan kemiringan 10° (sin 10° ≈ 0,174) dengan kecepatan tetap 15 m/s. Hambatan total (gesek + angin) = 400 N. Berapa daya yang harus dikeluarkan mesin? (g = 10)

*Pembahasan:*
Gaya yang harus dilawan: komponen berat ke bawah bidang + hambatan = m·g·sin θ + F_hambat = 1200·10·0,174 + 400 = 2088 + 400 = 2488 N.
Daya = F·v = 2488 · 15 ≈ **37.320 W** = 37,3 kW. Bandingkan dengan jalan datar: cuma 400·15 = 6 kW. Tanjakan bikin daya yang dibutuhkan melonjak drastis.

## Miskonsepsi Umum

- ❌ "Mesin yang dayanya lebih besar pasti lebih efisien." → ✅ Daya dan efisiensi itu **dua hal beda**. Daya = seberapa cepat kerja; efisiensi = seberapa hemat energinya. Mesin 1.000 W bisa saja boros (efisiensi 20%), sedangkan mesin 100 W bisa hemat (efisiensi 90%).
- ❌ "Efisiensi bisa lebih dari 100% kalau mesinnya canggih." → ✅ Mustahil. Keluaran berguna selalu lebih kecil dari masukan karena ada panas yang **wajib** terbuang. η > 100% berarti energi muncul dari ketiadaan — melanggar kekekalan energi.
- ❌ "Untuk cari daya masuk, kalikan daya keluar dengan efisiensi." → ✅ Justru **dibagi**. Karena η = P_keluar/P_masuk, maka P_masuk = P_keluar / η. Masukan selalu lebih besar dari keluaran, jadi membaginya dengan angka < 1 bikin hasilnya membesar — masuk akal kan?
- ❌ "Watt menunjukkan total energi yang sudah dipakai alat." → ✅ Watt itu **laju** (energi per detik), bukan jumlah total. Total energi = daya × waktu (satuannya joule atau kWh). Lampu 10 W menyala 1 jam pakai energi beda dengan yang menyala 5 jam.

## Koneksi & Aplikasi

- **Nyambung ke bagian Usaha sebelumnya:** daya itu cuma usaha dilihat dari sisi waktu. Kalau kamu sudah kuasai W = F·s di bagian usaha, daya tinggal tambah "dibagi t" — dan P = F·v lahir langsung dari sana.
- **Tagihan listrik (kWh):** PLN menagih kamu bukan dalam joule, tapi **kilowatt-jam** — yaitu daya alat × lama nyala. Setrika 350 W menyala 2 jam = 0,7 kWh. Itu sebabnya alat berdaya besar yang menyala lama (AC, pemanas air) paling bikin tagihan membengkak.
- **LED vs lampu pijar:** lampu pijar 60 W mengubah hanya ~5% energi jadi cahaya (sisanya panas), sedangkan LED 8 W mengubah ~90% jadi cahaya. LED bukan "lebih ajaib", tapi **lebih sedikit membuang energi sebagai panas** — itulah arti efisiensi tinggi, dan kenapa tagihanmu turun setelah ganti LED.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Seorang atlet menaiki tangga, melakukan usaha 4.500 J dalam 9 s. Berapa daya yang ia hasilkan?
2. Sebuah kereta melaju tetap pada 25 m/s melawan hambatan total 800 N. Berapa daya mesinnya (dalam kW)?
3. Sebuah mesin diberi energi listrik 5.000 J dan menghasilkan usaha berguna 4.000 J. Berapa efisiensinya, dan berapa joule yang terbuang jadi panas?
4. (HOTS) Sebuah pompa harus menaikkan 600 kg air setinggi 10 m dalam 20 s (g = 10). Jika efisiensi pompa 60%, berapa daya listrik (masukan) yang harus disuplai?
5. (HOTS) Lampu LED 8 W menyala 5 jam tiap hari. Berapa kWh energi yang dipakai dalam 30 hari, dan jika tarif Rp1.500/kWh, berapa biayanya?

## Kunci Jawaban

1. P = W/t = 4.500 / 9 = **500 watt**.
2. Kecepatan tetap → gaya dorong = hambatan = 800 N. P = F·v = 800 · 25 = 20.000 W = **20 kW**.
3. η = (4.000/5.000) × 100% = **80%**. Terbuang = 5.000 − 4.000 = **1.000 J** jadi panas.
4. Usaha berguna = m·g·h = 600·10·10 = 60.000 J → P_keluar = 60.000/20 = 3.000 W. P_masuk = P_keluar/η = 3.000/0,60 = **5.000 W**.
5. Energi = daya × waktu = 8 W × (5×30) jam = 8 × 150 = 1.200 Wh = **1,2 kWh**. Biaya = 1,2 × Rp1.500 = **Rp1.800**.

## Rangkuman

- **Daya** = laju melakukan usaha: P = W/t. Satuannya watt (1 W = 1 J/s). Daya itu soal *kecepatan* kerja, bukan *banyak* kerja.
- **P = F · v** lahir langsung dari P = W/t (karena s/t = v) — berguna untuk benda yang melaju kecepatan tetap melawan gaya.
- **Efisiensi** η = (keluaran berguna / masukan) × 100%, dan selalu < 100% karena gesekan/hambatan wajib membuang sebagian energi jadi panas.
- Untuk cari daya **masukan**, P_keluar **dibagi** η (bukan dikali) — masukan selalu lebih besar dari keluaran.
- Tagihan listrik dihitung dalam **kWh** = daya × lama nyala; pilih alat efisien (LED) untuk hemat energi dan biaya.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Daya atlet.** Atlet 70 kg lari naik tangga 5 m dalam 3 detik. (a) Berapa dayanya? (b) Jika efisiensi tubuh 25%, berapa energi metabolik yang terbakar?

*Pembahasan:* (a) W = mgh = 70·10·5 = 3500 J, P = 3500/3 ≈ **1167 W** (~1,6 hp). (b) η = 0,25 = P_keluar/P_masuk → P_masuk = 1167/0,25 = 4667 W. Energi metabolik = 4667·3 = **14.000 J** — 4× lipat dari usaha mekanik. Sisanya jadi panas (makanya atlet berkeringat).

**Eksplorasi 2 — Biaya listrik AC.** AC 1 PK (~750 W) menyala 10 jam/hari, tarif Rp1.500/kWh. Biaya sebulan?

*Pembahasan:* Energi/hari = 0,75×10 = 7,5 kWh. Sebulan = 7,5×30 = 225 kWh. Biaya = 225×Rp1.500 = **Rp337.500**. Bandingkan kipas 60 W: 0,06×10×30×Rp1.500 = **Rp27.000** — 12,5× lebih murah.

## Kaitan dengan Topik Lain

**Usaha (Bag. 1&2):** Daya = usaha/waktu. P = F·v dari W = F·s. **Energi:** Daya adalah laju energi; kWh = daya × waktu. **Efisiensi:** Selalu < 100% karena hukum termodinamika. **Aplikasi:** Tagihan listrik, spesifikasi mesin, LED vs pijar, konsumsi BBM mobil.

### Ringkasan

| Konsep | Rumus | Satuan |
|---|---|---|
| Daya | P = W/t | watt (J/s) |
| Daya & kecepatan | P = F·v | watt |
| Efisiensi | η = (P_keluar/P_masuk)×100% | % |
| Daya masuk | P_masuk = P_keluar / η | watt |
| Energi listrik | E = P·t | kWh |

### Pengecekan Cepat

- P = W/t (usaha per waktu)
- P = F·v (gaya × kecepatan) untuk gerak tetap
- η < 100% selalu (hukum termodinamika)
- Daya masuk = daya keluar / η (dibagi, bukan dikali)
- kWh = kW × jam (bukan watt × detik untuk tagihan)
