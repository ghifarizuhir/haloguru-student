---
source_slug: fisika-vektor-kinematika-fase-f
part: 5
part_title: Gerak Melingkar Beraturan (GMB)
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar · Bag. 5: Gerak Melingkar Beraturan (GMB)"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Gerak Melingkar Beraturan (GMB)

## Tujuan Bagian

Di bagian ini kita kupas tuntas gerak melingkar beraturan. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** benda yang lajunya tetap tetap saja punya percepatan — ini bagian yang paling sering bikin bingung.
- Menurunkan sendiri rumus aₛ = v²/R, bukan cuma hafal jadinya.
- Membedakan kecepatan sudut (ω) dan kecepatan linear (v), dan tahu kapan pakai yang mana.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS).

## Konsep Mendalam: Laju Tetap Kok Ada Percepatan?

Di ringkasan kamu sudah dengar kalimat yang kelihatannya aneh: benda di GMB lajunya tetap, **tapi** dia tetap punya percepatan. Coba pikirkan dulu — biasanya "percepatan" itu artinya "tambah ngebut" kan? Nah di sini kuncinya: percepatan bukan cuma soal **cepat atau lambat**, tapi soal **perubahan kecepatan** — dan kecepatan itu **vektor**, punya besar *dan* arah.

Bayangkan kamu naik motor menikung pelan-pelan, speedometer mentok di 40 km/jam terus. Lajunya konstan, betul. Tapi badanmu terlempar ke luar tikungan, kan? Sesuatu jelas sedang "menarik" kecepatanmu. Yang berubah bukan **besar** kecepatan, tapi **arah**-nya. Setiap saat arah gerakmu menyinggung lingkaran (tangen), dan tangen itu terus muter. Arah berubah = vektor kecepatan berubah = **ada percepatan**. Gampang kok kalau kamu pegang "vektor punya arah".

**Yuk turunkan ke mana arah percepatannya.** Ambil dua titik berdekatan di lintasan, jaraknya selang waktu Δt kecil. Di titik 1 kecepatannya v₁ (tangen), di titik 2 jadi v₂ (tangen juga, tapi sudah muter sedikit). Besarnya sama (|v₁| = |v₂| = v), cuma arahnya beda sudut Δθ. Perubahan kecepatan Δv = v₂ − v₁. Kalau kamu gambar dua panah ini ekor-ketemu-ekor, panah selisihnya (Δv) menunjuk **ke dalam**, ke arah pusat lingkaran. Itu sebabnya percepatannya dinamai **sentripetal** — artinya "mencari pusat".

**Sekarang asal rumus aₛ = v²/R.** Perhatikan ada dua segitiga yang **sebangun**:
- Segitiga posisi: dua jari-jari R dengan sudut Δθ di antaranya, sisi busurnya ≈ v·Δt (jarak tempuh).
- Segitiga kecepatan: dua vektor v dengan sudut Δθ yang sama, sisi seberangnya = Δv.

Karena sebangun, perbandingan sisinya sama:
Δv / v = (v·Δt) / R

Tinggal pindah ruas: Δv / Δt = v² / R. Padahal Δv/Δt itu kan **percepatan**. Jadi **aₛ = v² / R**.

Dan karena v = ω·R, kamu bisa tulis ulang jadi **aₛ = ω²·R**. Dua bentuk, satu rumus — pilih yang datanya kamu punya.

> **Catat baik-baik:** percepatan sentripetal **tidak** mengubah laju. Tugasnya cuma membelokkan arah. Dia tegak lurus terhadap kecepatan setiap saat, jadi nggak pernah "menambah" atau "mengurangi" kelajuan — cuma memutar arahnya. Inilah alasan laju bisa tetap walau percepatan terus ada.

**Soal hubungan besaran.** Satu putaran = keliling 2πR ditempuh dalam satu periode T, jadi v = 2πR/T. Satu putaran juga = sudut 2π radian dalam waktu T, jadi ω = 2π/T = 2πf. Gabungkan keduanya: v = ωR. Ingat beda pentingnya — **ω sama untuk semua titik** pada benda kaku yang berputar (tepi dan tengah komidi putar muter bareng), tapi **v makin besar makin ke tepi** (R besar). Itu sebabnya orang di tepi komidi putar serasa lebih "ngebut".

**Frekuensi dan periode.** Periode T adalah waktu untuk satu putaran penuh (detik). Frekuensi f adalah jumlah putaran tiap detik (Hz = s⁻¹). Hubungannya: f = 1/T dan T = 1/f. Kalau soal ngasih "putaran per menit" (rpm), bagi 60 dulu: 120 rpm = 2 Hz.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah benda bergerak melingkar beraturan, R = 0,5 m, periode T = 2 s (π ≈ 3,14). Cari kecepatan linear dan percepatan sentripetalnya.

*Pembahasan:*
v = 2πR/T = (2 · 3,14 · 0,5) / 2 = 3,14 / 2 = **1,57 m/s**.
aₛ = v²/R = 1,57² / 0,5 = 2,46 / 0,5 ≈ **4,93 m/s²** (mengarah ke pusat). Selesai — tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Ban sepeda berjari-jari 0,35 m berputar 120 putaran per menit. Berapa kecepatan sudut ω dan laju sepeda di jalan?

*Pembahasan:*
Ubah dulu frekuensi ke satuan benar: 120 putaran/menit = 120/60 = 2 putaran/detik → f = 2 Hz.
ω = 2πf = 2 · 3,14 · 2 = **12,56 rad/s**.
Laju sepeda = laju titik di tepi ban = v = ωR = 12,56 · 0,35 ≈ **4,4 m/s** (sekitar 16 km/jam).
⚠️ Hati-hati: yang harus disamakan dulu satuannya — "per menit" wajib jadi "per detik" sebelum masuk rumus.

**Contoh 3 — Menantang (HOTS).** Bola bermassa 0,2 kg diikat tali 1 m dan diputar mendatar. Tali putus kalau tegangannya melebihi 50 N. Berapa laju maksimum bola sebelum tali putus? Lalu, kalau tepat di laju itu kamu pendekkan tali jadi 0,5 m (laju dijaga sama), apa yang terjadi?

*Pembahasan:*
Di putaran mendatar, gaya sentripetal disuplai oleh tegangan tali: Fₛ = mv²/R.
Tali putus saat Fₛ = 50 N. Cari v: 50 = 0,2 · v² / 1 → v² = 250 → v = √250 ≈ **15,8 m/s**.
Bagian kedua: dengan v tetap tapi R dipendekkan jadi 0,5 m, gaya yang dibutuhkan jadi Fₛ = 0,2 · 250 / 0,5 = **100 N** — dua kali lipat! Padahal tali cuma kuat 50 N. Jadi **tali langsung putus**. Pelajarannya: makin kecil R (tikungan makin tajam), makin besar gaya sentripetal yang dituntut pada laju yang sama.

**Contoh 4 — HOTS: Tikungan miring.** Sebuah mobil melaju di tikungan dengan jari-jari 100 m. Agar mobil tidak bergantung pada gesekan sama sekali, berapa sudut kemiringan jalan yang diperlukan untuk laju 20 m/s? (g = 10)

*Pembahasan:*
Pada tikungan miring ideal, komponen horizontal gaya normal menyuplai gaya sentripetal: N·sin θ = mv²/R. Komponen vertikal: N·cos θ = mg. Bagikan persamaan pertama dengan kedua: tan θ = v²/(gR) = 20²/(10·100) = 400/1000 = 0,4. Jadi **θ = arctan(0,4) ≈ 21,8°**. Inilah prinsip superelevasi jalan: sudut kemiringan ini membuat mobil bisa menikung dengan aman bahkan di jalan licin, karena sama sekali tidak mengandalkan gesekan.

## Miskonsepsi Umum

- ❌ "Ada gaya sentrifugal yang melempar benda keluar." → ✅ Gaya sentrifugal itu **bukan gaya sungguhan**, cuma perasaanmu di dalam kendaraan yang ikut berputar. Yang nyata cuma gaya sentripetal yang menarik **ke dalam**. Saat tali putus, bola nggak melesat radial keluar — dia melesat lurus **menyinggung** lingkaran (tangen), karena gaya ke pusatnya hilang.
- ❌ "Laju tetap berarti percepatan nol." → ✅ Yang nol cuma **percepatan tangensial** (yang mengubah laju). Tetap ada **percepatan sentripetal** v²/R yang mengubah arah. Percepatan ≠ "tambah ngebut".
- ❌ "Titik di tepi dan di pusat roda punya kecepatan sama karena satu benda." → ✅ Yang sama itu **ω** (kecepatan sudut), bukan **v**. v = ωR, jadi makin jauh dari pusat makin besar v. Tepi roda jauh lebih cepat dari porosnya.
- ❌ "Gaya sentripetal itu jenis gaya baru tersendiri." → ✅ Sentripetal cuma **peran/julukan**. Pemerannya gaya yang sudah ada: gesekan ban, tegangan tali, gravitasi, atau gaya listrik — tergantung situasinya.

## Koneksi & Aplikasi

- **Nyambung ke bab Dinamika & Gravitasi:** rumus Fₛ = mv²/R adalah Hukum II Newton (F = ma) yang diterapkan untuk arah radial. Untuk satelit, "F" itu gaya gravitasi Bumi — samakan GMm/r² dengan mv²/r dan kamu langsung dapat laju orbit. Kuasai GMB, bab gravitasi nanti terasa enteng.
- **Di jalan raya:** tikungan dibuat miring (superelevasi) supaya komponen gaya normal ikut menyumbang gaya sentripetal — kendaraan tak sepenuhnya bergantung pada gesekan ban, jauh lebih aman saat jalan basah atau laju tinggi.
- **Sehari-hari:** mesin cuci saat spin (air "terlempar" karena dindingnya nggak bisa lagi menahan baju ke pusat), wahana roller coaster yang loop, sampai elektron yang dimodelkan mengelilingi inti — semuanya butuh gaya menuju pusat.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah roda berputar dengan periode 0,5 s. Sebuah titik berada 0,2 m dari pusat (π ≈ 3,14). Cari ω, v, dan aₛ titik itu.
2. Komidi putar berputar 6 putaran per menit. Andi duduk 3 m dari pusat, Budi 1,5 m dari pusat. Bandingkan ω dan v keduanya.
3. Bola 0,5 kg diputar mendatar dengan tali 0,8 m pada laju 4 m/s. Berapa tegangan talinya?
4. (HOTS) Sebuah mobil menikung dengan jari-jari 50 m. Koefisien gesek maksimum ban–jalan menyediakan percepatan sentripetal maksimum 5 m/s². Berapa laju maksimum mobil agar tidak tergelincir? Jelaskan kenapa di tikungan yang lebih tajam (R lebih kecil) laju amannya turun.
5. (HOTS) Sebuah benda diikat tali 0,6 m dan diputar vertikal. Berapa laju minimum di titik tertinggi agar tali tetap tegang? (g = 10)

## Kunci Jawaban

1. ω = 2π/T = 2·3,14/0,5 = **12,56 rad/s**; v = ωR = 12,56·0,2 = **2,51 m/s**; aₛ = v²/R = 2,51²/0,2 ≈ **31,5 m/s²**.
2. f = 6/60 = 0,1 Hz → ω = 2πf = **0,628 rad/s**, **sama** untuk Andi & Budi (benda kaku). Tapi v Andi = ωR = 0,628·3 = **1,88 m/s**, v Budi = 0,628·1,5 = **0,94 m/s** — Andi dua kali lebih cepat karena R dua kali lebih besar.
3. Fₛ = mv²/R = 0,5·4²/0,8 = 0,5·16/0,8 = **10 N**.
4. aₛ maks = v²/R → v² = aₛ·R = 5·50 = 250 → v = √250 ≈ **15,8 m/s** (sekitar 57 km/jam). Tikungan lebih tajam = R lebih kecil, padahal aₛ maks dari gesekan tetap; karena v = √(aₛ·R), R mengecil bikin v aman ikut mengecil — makanya tikungan tajam wajib pelan.
5. Di titik tertinggi, gaya berat dan tegangan tali sama-sama ke pusat: mg + T = mv²/R. Agar tali tetap tegang (T ≥ 0), minimal mv²/R = mg → v² = gR = 10·0,6 = 6 → v = √6 ≈ **2,45 m/s**. Di bawah laju itu, tali akan kendur dan bola jatuh sebelum mencapai puncak.

## Rangkuman

- GMB = gerak melingkar dengan **laju tetap** tapi **arah terus berubah**, jadi **selalu** ada percepatan sentripetal yang menunjuk ke pusat.
- Percepatan sentripetal mengubah **arah**, bukan laju — itu sebabnya laju bisa konstan walau percepatan ada. Rumusnya aₛ = v²/R = ω²R, lahir dari dua segitiga sebangun.
- Hubungan besaran: T = 1/f, ω = 2π/T = 2πf, v = ωR = 2πR/T. **ω sama** untuk semua titik benda kaku; **v makin besar** makin ke tepi.
- Gaya sentripetal Fₛ = mv²/R cuma **peran** — pemerannya gesekan, tegangan tali, gravitasi, atau gaya listrik.
- Gaya sentrifugal itu **semu**; saat penahan ke pusat hilang, benda melesat lurus menyinggung lingkaran, bukan radial keluar.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — GMBB (Gerak Melingkar Berubah Beraturan).** Benda mulai dari diam dan berputar dengan percepatan sudut α = 2 rad/s² selama 5 s. Hitung kecepatan sudut akhir, jumlah putaran, dan percepatan sentripetal di tepi (R = 0,3 m).

*Pembahasan:*
ω = α·t = 2·5 = **10 rad/s**. Jumlah putaran = θ/(2π) = (½·α·t²)/(2π) = (½·2·25)/(2π) = 25/(2π) ≈ **3,98 putaran**. aₛ = ω²·R = 100·0,3 = **30 m/s²**.

**Eksplorasi 2 — GMB di kehidupan.** Roda sepeda R = 0,35 m. Jika sepeda melaju 5 m/s, berapa ω roda? Saat direm dan berhenti setelah 10 putaran, berapa perlambatan sudut?

*Pembahasan:*
ω = v/R = 5/0,35 ≈ **14,3 rad/s**. θ = 10·2π = 20π rad. ω² = 2·α·θ → α = ω²/(2θ) = 204,5/(40π) ≈ **1,63 rad/s²**.

### Perbandingan GMB vs Gerak Lurus

| Aspek | GLB | GMB |
|---|---|---|
| Laju | Tetap | Tetap |
| Kecepatan | Tetap (vektor) | Berubah (arah) |
| Percepatan | a = 0 | aₛ = v²/R (ke pusat) |
| Gaya | F = 0 | Fₛ = mv²/R |
| Rumus utama | s = v·t | θ = ω·t |

## Kaitan dengan Topik Lain

**Hukum Newton:** GMB adalah contoh di mana Hukum I Newton "benda cenderung bergerak lurus" terus-menerus "dilawan" — butuh gaya Fₛ ke pusat setiap saat untuk membelokkan lintasan. Jika gaya itu hilang (tali putus), benda langsung mematuhi Hukum I dan melesat lurus. **Gravitasi:** Satelit bergerak GMB mengelilingi Bumi dengan gaya gravitasi sebagai sentripetal. Dari sini diturunkan laju orbit dan periode revolusi. **Energi kinetik:** Di GMB murni laju tetap → Ek tetap. Begitu ada percepatan tangensial (GMBB), Ek berubah karena ada usaha dari gaya tangensial. **Kehidupan sehari-hari:** Mesin cuci, komidi putar, sentrifugator laboratorium, sampai gerak planet — semuanya fenomena GMB.

## Rangkuman Rumus

| Besaran | Rumus |
|---|---|
| Frekuensi & Periode | f = 1/T |
| Kecepatan sudut | ω = 2π/T = 2πf |
| Kecepatan linear | v = ωR = 2πR/T |
| Percepatan sentripetal | aₛ = v²/R = ω²R |
| Gaya sentripetal | Fₛ = mv²/R = mω²R |
| Sudut tempuh | θ = ω·t |
