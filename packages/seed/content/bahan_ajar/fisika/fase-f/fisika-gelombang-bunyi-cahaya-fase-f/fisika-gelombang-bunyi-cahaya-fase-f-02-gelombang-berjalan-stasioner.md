---
source_slug: fisika-gelombang-bunyi-cahaya-fase-f
part: 2
part_title: Gelombang Berjalan dan Gelombang Stasioner
label: "Fisika - Gelombang, Bunyi & Cahaya (Fase F) — Bahan Ajar · Bag. 2: Gelombang Berjalan dan Gelombang Stasioner"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Gelombang, Bunyi, dan Cahaya (Optik)
difficulty: Sedang
---
# Gelombang Berjalan dan Gelombang Stasioner

## Tujuan Bagian

Di bagian ini kita bedah dua "wajah" gelombang sampai ke akarnya. Setelah selesai, kamu bakal bisa:
- Membaca persamaan gelombang berjalan y = A·sin(ωt − kx) dan tahu **arti tiap simbol** — bukan cuma menghafal.
- Menjelaskan **kenapa** dua gelombang berlawanan arah bisa bikin pola yang kelihatan diam.
- Menemukan posisi simpul dan perut, dan mengerti kenapa jaraknya ½λ.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah soal.

## Konsep Mendalam: Dari Getaran Satu Titik ke Gelombang yang Berjalan

Yuk mulai dari pertanyaan sederhana: kalau ujung tali kamu goyang naik-turun, kenapa titik di sebelahnya ikut bergerak, tapi **telat**?

Bayangkan kamu pegang ujung tali panjang lalu menggetarkannya naik-turun mengikuti pola sinus. Titik di ujung (x = 0) bergetar duluan: y = A·sin(ωt). Di sini ω = 2π/T disebut **frekuensi sudut** — seberapa cepat satu titik menyelesaikan satu getaran penuh.

Tapi titik yang ada di jarak x dari ujung **tidak langsung ikut**. Getaran butuh waktu untuk menjalar ke sana. Kalau cepat rambatnya v, maka titik di posisi x baru "menerima kabar" getaran setelah selang waktu Δt = x/v. Artinya gerak titik x = gerak titik ujung, tapi **tertinggal** sejauh x/v:

y = A·sin(ω(t − x/v))

Nah, biar lebih rapi kita kenalkan **bilangan gelombang** k = ω/v = 2π/λ. Substitusi, dan jadilah bentuk bakunya:

y = A·sin(ωt − kx)

Coba rasakan maknanya. Tanda **minus** di depan kx itu bukan kebetulan — itu yang bikin gelombang bergerak ke **kanan** (arah x positif). Kalau tandanya plus (ωt + kx), gelombangnya jalan ke kiri. Kenapa? Karena buat melihat "puncak yang sama", saat t bertambah maka x juga harus bertambah supaya isi sinus tetap. Puncak bergeser ke kanan seiring waktu — itulah merambat.

Dua hal penting yang harus kamu pisahkan baik-baik:
- **ω = 2π/T** mengatur gerak dalam **waktu** (seberapa sering naik-turun).
- **k = 2π/λ** mengatur gerak dalam **ruang** (seberapa rapat puncak-puncaknya).

Dan keduanya dihubungkan oleh: **v = λ/T = ω/k**. Inilah jembatan antara waktu dan ruang pada gelombang.

**Sekarang gelombang stasioner.** Apa jadinya kalau gelombang yang sama dipantulkan dan ketemu dirinya sendiri yang datang dari arah berlawanan? Kita jumlahkan keduanya (asas superposisi):

y = A·sin(ωt − kx) + A·sin(ωt + kx)

Pakai identitas sin(P) + sin(Q) = 2·sin((P+Q)/2)·cos((P−Q)/2). Hitung pelan-pelan: (P+Q)/2 = ωt dan (P−Q)/2 = −kx. Hasilnya:

y = 2A·cos(kx)·sin(ωt)

Lihat baik-baik — ini bukan lagi gelombang berjalan! Tidak ada lagi bentuk (ωt − kx) yang menjalar. Yang ada: faktor **sin(ωt)** (semua titik bergetar dengan irama waktu yang sama) dikalikan faktor **2A·cos(kx)** yang **cuma bergantung pada posisi x**. Jadi tiap titik punya "jatah amplitudo" sendiri yang tetap, namanya amplitudo stasioner A_s = 2A·cos(kx).

- Di titik yang cos(kx) = 0 → amplitudonya **nol selamanya** → ini **simpul (node)**. Titik itu diam total.
- Di titik yang cos(kx) = ±1 → amplitudonya **2A**, paling besar → ini **perut (antinode)**.

**Kenapa jarak antar simpul ½λ?** Simpul muncul tiap cos(kx) = 0, yaitu saat kx = π/2, 3π/2, 5π/2, … Selisih antar simpul berdekatan = π pada nilai kx. Karena k = 2π/λ, ubah ke jarak: Δx = π/k = π/(2π/λ) = **λ/2**. Itu sebabnya simpul ke simpul = perut ke perut = ½λ, dan simpul ke perut terdekat = **¼λ**.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah gelombang berjalan dinyatakan y = 0,05·sin(10πt − 2πx) (satuan SI). Tentukan amplitudo, frekuensi, panjang gelombang, dan cepat rambatnya.

*Pembahasan:*
Cocokkan dengan y = A·sin(ωt − kx).
- A = **0,05 m**.
- ω = 10π → f = ω/2π = 10π/2π = **5 Hz**.
- k = 2π → λ = 2π/k = 2π/2π = **1 m**.
- v = λ·f = 1 · 5 = **5 m/s** (atau v = ω/k = 10π/2π = 5 m/s, sama).

**Contoh 2 — Menengah.** Pada gelombang stasioner di tali, jarak antara simpul ke-3 dan simpul ke-7 (berurutan) terukur 60 cm. Frekuensi sumbernya 25 Hz. Cari panjang gelombang dan cepat rambatnya.

*Pembahasan:*
Dari simpul ke-3 ke simpul ke-7 ada 4 selang simpul. Tiap selang = ½λ, jadi:
4 · ½λ = 60 cm → 2λ = 60 → **λ = 30 cm = 0,3 m**.
v = λ·f = 0,3 · 25 = **7,5 m/s**.
Hati-hati menghitung selang: dari ke-3 ke-7 itu (7 − 3) = 4 langkah, bukan 7.

**Contoh 3 — Menantang (HOTS).** Dua pengeras suara identik saling berhadapan memancarkan nada 340 Hz (v_bunyi = 340 m/s), membentuk pola stasioner di udara di antara keduanya. Seorang siswa berjalan lurus dari satu speaker ke speaker lain. Setiap berapa cm ia melewati titik paling sunyi (amplitudo minimum)?

*Pembahasan:*
Titik paling sunyi = simpul (di sini dua gelombang saling meniadakan).
Dulu cari λ: λ = v/f = 340/340 = 1 m.
Jarak antar simpul berdekatan = ½λ = ½ · 1 m = **0,5 m = 50 cm**.
Jadi tiap 50 cm ia kembali melewati titik sunyi. Coba pikirkan: kalau frekuensinya **dinaikkan**, λ mengecil, jarak sunyi makin rapat — titik-titik sunyi makin sering dilewati. Inilah dasar kerja sebagian peredam suara dan pengukur cepat rambat bunyi pakai tabung resonansi.

## Miskonsepsi Umum

- ❌ "Gelombang stasioner tidak membawa energi sama sekali, jadi pasti gelombang yang beda jenis." → ✅ Ia tetap tersusun dari **dua gelombang berjalan biasa** yang berlawanan arah. Energi yang dibawa ke kanan dan ke kiri **saling menetralkan secara rata-rata**, makanya polanya tak menjalar — bukan karena gelombangnya jenis lain.
- ❌ "Di gelombang stasioner semua titik diam." → ✅ Cuma **simpul** yang diam. Titik lain tetap bergetar naik-turun; perut malah bergetar **paling kencang** (amplitudo 2A). Yang "diam" adalah **pola**-nya, bukan tiap titiknya.
- ❌ "Jarak antar simpul sama dengan satu panjang gelombang (λ)." → ✅ Jaraknya **½λ**. Satu λ penuh berisi dua simpul dan dua perut. Simpul ke perut terdekat malah cuma ¼λ.
- ❌ "Tanda minus atau plus di (ωt ∓ kx) cuma soal selera nulis." → ✅ Tanda itu menentukan **arah rambat**: minus → ke kanan (x+), plus → ke kiri (x−). Salah tanda = salah arah gelombang.

## Koneksi & Aplikasi

- **Nyambung ke bab Bunyi & resonansi (Bag. berikutnya):** senar gitar dan pipa organa hanya "menyala" pada frekuensi yang bikin pola simpul-perut **pas** di ujungnya. Itulah kenapa satu senar hanya menghasilkan deret nada tertentu (nada dasar + harmonik), bukan sembarang frekuensi.
- **Nyambung ke gelombang berjalan:** stasioner = dua berjalan yang ditumpuk. Kalau kamu kuat di superposisi, bab interferensi cahaya nanti (pola gelap-terang) terasa seperti cerita yang sama.
- **Dunia nyata:** alat musik gesek dan tiup, microwave (makanan panas tak merata karena ada simpul-perut gelombang berdiri di dalamnya — pelat putar dipakai untuk menyiasatinya), sampai jembatan dan gedung yang harus dihindari dari frekuensi resonansinya.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Gelombang berjalan y = 0,2·sin(4πt − 0,5πx) (SI). Tentukan A, f, λ, dan v.
2. Pada tali, jarak antara sebuah simpul dan perut yang berdekatan adalah 5 cm. Berapa panjang gelombangnya?
3. Dua gelombang identik berlawanan arah punya λ = 80 cm. Berapa jarak antar dua simpul berdekatan, dan berapa jarak antar tiga simpul berurutan (simpul ke-1 ke ke-3)?
4. Gelombang stasioner berbentuk y = 0,1·cos(2πx)·sin(20πt) (SI). Berapa amplitudo titik di x = 0, dan apakah titik di x = 0,25 m simpul atau perut?
5. (HOTS) Pada percobaan Melde, frekuensi dijaga tetap lalu tegangan tali dinaikkan sehingga cepat rambat naik. Apa yang terjadi pada jarak antar simpul, dan kenapa?

## Kunci Jawaban

1. A = **0,2 m**; ω = 4π → f = **2 Hz**; k = 0,5π → λ = 2π/0,5π = **4 m**; v = λf = 4·2 = **8 m/s**.
2. Simpul ke perut terdekat = ¼λ. Jadi ¼λ = 5 cm → λ = **20 cm**.
3. Antar simpul berdekatan = ½λ = **40 cm**. Simpul ke-1 ke ke-3 = 2 selang = 2·½λ = **80 cm** (= satu λ).
4. Amplitudo = |0,1·cos(2πx)|. Di x = 0: cos0 = 1 → A = **0,1 m** (perut). Di x = 0,25: cos(2π·0,25) = cos(π/2) = 0 → A = 0 → **simpul**.
5. Frekuensi tetap, v naik → λ = v/f **membesar** → jarak antar simpul (½λ) **melebar**. Pola simpul jadi makin renggang karena gelombangnya jadi lebih panjang.

## Rangkuman

- Gelombang berjalan y = A·sin(ωt − kx): tiap titik di posisi x mengulang gerak ujung tapi **tertinggal** x/v; tanda di depan kx menentukan arah rambat.
- Tiga penghubung kunci: ω = 2π/T, k = 2π/λ, dan **v = λ/T = ω/k**.
- Stasioner = superposisi dua berjalan berlawanan arah → y = 2A·cos(kx)·sin(ωt): amplitudo tiap titik tetap, ditentukan posisi.
- **Simpul** (cos kx = 0) diam selamanya; **perut** (cos kx = ±1) bergetar maksimum 2A.
- Jarak simpul–simpul = perut–perut = **½λ**; simpul–perut terdekat = **¼λ**. Inilah fondasi resonansi dan nada alat musik.
