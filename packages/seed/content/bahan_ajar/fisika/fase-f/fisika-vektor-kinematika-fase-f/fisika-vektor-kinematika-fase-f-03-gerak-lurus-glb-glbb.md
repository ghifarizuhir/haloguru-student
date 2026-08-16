---
source_slug: fisika-vektor-kinematika-fase-f
part: 3
part_title: Mengingat Kembali Gerak Lurus (GLB dan GLBB)
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar · Bag. 3: Mengingat Kembali Gerak Lurus (GLB dan GLBB)"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Mengingat Kembali Gerak Lurus (GLB dan GLBB)

## Tujuan Bagian

Sebelum lompat ke gerak parabola dan melingkar, kita rapikan dulu fondasinya: gerak lurus. Setelah bagian ini kamu bakal bisa:
- Membedakan GLB dan GLBB bukan dari hafalan rumus, tapi dari **apa yang terjadi pada kecepatannya**.
- Menurunkan sendiri ketiga rumus GLBB dari satu ide sederhana — supaya nggak perlu hafal mati.
- Memilih rumus yang tepat secepat kilat lewat trik "besaran yang hilang".
- Menaklukkan gerak vertikal (lempar ke atas / jatuh bebas) tanpa ketipu soal tanda + dan −.

## Konsep Mendalam: Kecepatan yang Diam vs Kecepatan yang Bergerak

Coba pikirkan satu pertanyaan dasar dulu: kalau kamu lagi naik motor, apa sih bedanya "jalan santai konstan 40 km/jam" sama "ngebut nambah gas"? Bedanya bukan di posisi — bedanya di **apakah kecepatanmu berubah atau tidak**. Itulah seluruh inti bab ini. Dua jenis gerak lurus dibedakan cuma dari satu hal: nasib kecepatan.

**GLB — kecepatan adem, nggak berubah.** Kalau v tetap, percepatan a = 0 (percepatan kan laju perubahan kecepatan; kalau kecepatan nggak berubah, ya nol). Perpindahan tinggal kecepatan dikali waktu:

s = v · t

Kenapa segampang itu? Karena tiap detik kamu nambah jarak yang **sama persis**. Detik ke-1 maju 20 m, detik ke-2 maju 20 m lagi, dan seterusnya. Di grafik v–t, GLB itu garis **datar**, dan jarak = luas persegi panjang di bawahnya (v × t). Masuk akal kan?

**GLBB — kecepatan berubah, tapi sopan.** "Berubah beraturan" artinya kecepatan naik (atau turun) dengan **takaran yang sama tiap detik**. Takaran itu namanya percepatan a. Kalau a = 2 m/s², berarti tiap detik kecepatan nambah 2 m/s: dari 0 → 2 → 4 → 6. Teratur, bisa diramal.

**Yuk turunkan ketiga rumusnya — biar nggak cuma hafal.**

Rumus pertama langsung dari definisi a. Percepatan = (kecepatan akhir − kecepatan awal) / waktu, jadi a = (v − v₀)/t. Tinggal dibalik:

> **(1) v = v₀ + a · t**

Rumus kedua dari ide jarak = luas di bawah grafik v–t. Pada GLBB grafiknya garis miring, dan luasnya = persegi panjang (v₀ · t) + segitiga di atasnya (½ · alas · tinggi = ½ · t · (a·t)):

> **(2) s = v₀ · t + ½ · a · t²**

Rumus ketiga buat kasus "waktunya nggak diketahui". Ambil rumus (1), keluarkan t = (v − v₀)/a, lalu sumpalkan ke rumus (2). Setelah dirapikan, t-nya hilang dan muncul:

> **(3) v² = v₀² + 2 · a · s**

Lihat? Ketiganya bukan tiga benda asing — mereka satu keluarga dari satu ide: percepatan yang tetap. Kalau lupa, kamu bisa bangun ulang sendiri.

**Trik memilih rumus (besaran yang hilang).** Tiap rumus pas "buta" satu besaran:
- Rumus (1) tidak memuat s → pakai kalau s tidak diketahui & tidak ditanya.
- Rumus (2) tidak memuat v (kecepatan akhir) → pakai kalau v tak terlibat.
- Rumus (3) tidak memuat t → pakai kalau waktu tak diketahui & tak ditanya.

Jadi sebelum corat-coret, tanya: "besaran mana yang nggak muncul di soal?" Itu rumusmu.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah mobil mulai dari diam lalu menambah kecepatan dengan percepatan tetap 3 m/s². Berapa kecepatannya dan sejauh apa ia berjalan setelah 4 detik?

*Pembahasan:*
"Mulai dari diam" → v₀ = 0. Diketahui a = 3, t = 4.
Kecepatan: pakai rumus (1) → v = 0 + 3 · 4 = **12 m/s**.
Jarak: pakai rumus (2) → s = 0 · 4 + ½ · 3 · 4² = ½ · 3 · 16 = **24 m**.
Selesai. Karena kita tahu t dan a, dua rumus pertama cukup.

**Contoh 2 — Menengah.** Kereta melaju 30 m/s lalu mengerem dengan perlambatan tetap dan berhenti setelah menempuh 90 m. Berapa besar perlambatannya?

*Pembahasan:*
"Berhenti" → v = 0. Diketahui v₀ = 30, s = 90, dan **waktu tidak diketahui maupun ditanya** → ini sinyal rumus (3).
v² = v₀² + 2·a·s → 0 = 30² + 2·a·90 → 0 = 900 + 180a → a = −900/180 = **−5 m/s²**.
Tanda minus artinya melambat (berlawanan arah gerak). Jadi perlambatannya 5 m/s². Coba lihat: kalau tadi maksa pakai rumus (1) atau (2), kamu butuh t yang nggak ada — makanya rumus (3) yang pas.

**Contoh 3 — Menantang (HOTS).** Dua mobil berangkat dari titik yang sama. Mobil A berangkat duluan dengan kecepatan **tetap** 20 m/s (GLB). Tepat 5 detik kemudian mobil B menyusul dari titik yang sama, mulai dari diam, dengan percepatan tetap 4 m/s² (GLBB). Pada detik ke berapa (dihitung sejak B berangkat) mobil B menyusul A?

*Pembahasan:*
Kunci HOTS-nya: dua gerak ini punya **jam start beda**, tapi mereka ketemu saat **posisinya sama**. Pakai t = waktu sejak B berangkat.
Saat B berangkat, A sudah jalan 5 detik, jadi A sudah unggul 20 · 5 = 100 m.
Posisi A (diukur dari titik start) setelah t detik lagi: sₐ = 100 + 20·t.
Posisi B: s_B = ½ · 4 · t² = 2t².
Susul = posisi sama: 2t² = 100 + 20t → 2t² − 20t − 100 = 0 → t² − 10t − 50 = 0.
t = (10 + √(100 + 200))/2 = (10 + √300)/2 ≈ (10 + 17,32)/2 ≈ **13,7 detik** (akar negatif dibuang karena waktu nggak boleh minus).
Pelajaran: gabungan GLB + GLBB bukan soal yang lebih rumit, cuma butuh **menyamakan acuan waktu & posisi** dulu.

**Contoh 4 — HOTS Lanjutan.** Sebuah batu dilempar vertikal ke atas dari permukaan tanah dengan kecepatan 30 m/s. Pada saat yang sama, batu lain dijatuhkan dari ketinggian 100 m. Kapan dan di ketinggian berapa keduanya bertemu?

*Pembahasan:*
Ambil ke atas = positif, g = −10 m/s².
Batu A (lempar ke atas): sₐ = 30t − 5t².
Batu B (jatuh dari 100 m, v₀ = 0): s_B = 100 + 0·t − 5t² = 100 − 5t².
Bertemu: sₐ = s_B → 30t − 5t² = 100 − 5t² → 30t = 100 → t = 100/30 ≈ **3,33 s**.
Ketinggian: sₐ = 30·3,33 − 5·3,33² = 100 − 55,4 ≈ **44,6 m**.
Uniknya, suku −5t² saling coret! Itu karena kedua batu sama-sama dipengaruhi gravitasi dengan cara yang sama — percepatan gravitasi tidak peduli benda itu naik atau turun.

## Miskonsepsi Umum

- ❌ "Percepatan besar berarti kecepatannya besar." → ✅ Percepatan itu **seberapa cepat kecepatan berubah**, bukan kecepatan itu sendiri. Sebuah benda bisa lagi melaju 100 m/s tapi a = 0 (GLB, kecepatannya nggak berubah), sementara benda lain baru 2 m/s tapi a = 50 m/s² (lagi ngebut nambah). Cepat ≠ percepatan.
- ❌ "Kalau benda diperlambat, percepatannya nol." → ✅ Justru percepatannya **ada dan berlawanan arah** gerak (bertanda minus). a = 0 cuma kalau kecepatan benar-benar tetap. Mobil mengerem itu GLBB, bukan GLB.
- ❌ "Di rumus s = v₀t + ½at², kalau benda berbalik arah, s = total jarak tempuh." → ✅ s di situ adalah **perpindahan** (posisi akhir − awal), bukan jarak total. Benda yang naik lalu turun balik ke titik awal punya s = 0, walau jaraknya nggak nol. Hati-hati di gerak vertikal.
- ❌ "Di gerak vertikal, pas naik g positif dan pas turun g negatif." → ✅ Percepatan gravitasi **selalu** mengarah ke bawah, tandanya tetap sepanjang gerak (mis. a = −10 m/s² kalau ke atas kita sepakati positif). Yang berubah cuma arah kecepatannya, bukan arah g.

## Koneksi & Aplikasi

- **Gerak vertikal = GLBB spesial.** Benda yang dilempar ke atas atau jatuh bebas cuma GLBB dengan a = g ≈ 10 m/s² ke bawah. Pakai kesepakatan tanda: ambil ke atas = positif, maka jatuh bebas a = −g dan v₀ = 0. Di titik tertinggi v = 0 sesaat (bukan berhenti selamanya, cuma sekejap sebelum balik turun). Galileo dulu membuktikan semua benda jatuh dengan g yang sama tanpa peduli berat — selama gesekan udara diabaikan.
- **Pondasi gerak 2D.** Ingat baik-baik: di bab berikut, gerak parabola adalah **GLB di arah mendatar + GLBB di arah tegak** yang jalan bareng. Jadi semua yang kamu kuasai di sini langsung kepakai. Yang kelihatan rumit di sana sebenarnya cuma dua gerak lurus ini.
- **Dunia nyata.** Rumus pengereman s = v²/(2a) dipakai polisi memperkirakan kecepatan mobil dari panjang bekas rem di aspal. Itu rumus (3) yang dibalik! Teknisi mobil juga menggunakan rumus GLBB untuk menguji jarak pengereman pada berbagai kecepatan, menghitung percepatan rata-rata lewat data video, dan membandingkan performa rem antar kendaraan.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kuncinya ya.

1. Motor melaju 8 m/s lalu menambah kecepatan dengan a = 2 m/s² selama 6 detik. Berapa kecepatan akhir dan jarak tempuhnya?
2. Sebuah benda jatuh bebas dari ketinggian 45 m (g = 10, v₀ = 0). Berapa lama ia sampai tanah, dan berapa kecepatannya saat menyentuh tanah?
3. Bola dilempar vertikal ke atas dengan v₀ = 25 m/s (g = 10). Berapa tinggi maksimumnya dan berapa total waktu sampai kembali ke tangan pelempar?
4. (HOTS) Mobil A bergerak GLB 15 m/s. Dari posisi 100 m di depannya, mobil B bergerak searah mulai dari diam dengan a = 2 m/s². Apakah A bisa menyusul B? Kalau bisa, kapan? Kalau tidak, jelaskan kenapa.
5. (HOTS) Sebuah batu dijatuhkan dari gedung setinggi 80 m. Dua detik kemudian, batu lain dilempar vertikal ke bawah dari ketinggian yang sama dengan laju awal 20 m/s. Mana yang sampai tanah lebih dulu dan berapa selisih waktunya?

## Kunci Jawaban

1. v = 8 + 2·6 = **20 m/s**; s = 8·6 + ½·2·6² = 48 + 36 = **84 m**.
2. Pakai s = ½g·t² → 45 = ½·10·t² → t² = 9 → t = **3 s**; v = g·t = 10·3 = **30 m/s** (atau v² = 2·10·45 = 900 → v = 30 m/s).
3. H pakai rumus (3): 0 = 25² − 2·10·H → H = 625/20 = **31,25 m**; waktu naik = 25/10 = 2,5 s, total = 2× = **5 s**.
4. Posisi A: sₐ = 15t. Posisi B (dari titik 100 m): s_B = 100 + ½·2·t² = 100 + t². Susul: 15t = 100 + t² → t² − 15t + 100 = 0. Diskriminan = 225 − 400 = −175 < 0 → **tidak ada solusi**, A **tidak akan pernah menyusul**. Sebab B keburu makin ngebut (kecepatannya terus naik) sebelum A sempat mengejar selisih 100 m.
5. Batu 1 (jatuh bebas): 80 = 5t² → t₁ = 4 s. Batu 2 (lempar ke bawah, start t=2): 80 = 20·(t₂−2) + 5·(t₂−2)² → misalkan τ = t₂−2: 80 = 20τ + 5τ² → τ² + 4τ − 16 = 0 → τ = (−4 + √80)/2 ≈ 2,47 s. Jadi t₂ = 2 + 2,47 = 4,47 s. **Batu 1 sampai lebih dulu**, selisih 0,47 s.

## Rangkuman

- **GLB**: kecepatan tetap, a = 0, satu rumus → s = v · t (luas persegi panjang di grafik v–t).
- **GLBB**: percepatan tetap, kecepatan berubah teratur. Tiga rumus satu keluarga: v = v₀ + at ; s = v₀t + ½at² ; v² = v₀² + 2as — semuanya turun dari ide percepatan konstan.
- Pilih rumus lewat **besaran yang hilang**: tak ada s → (1), tak ada v → (2), tak ada t → (3).
- Cepat ≠ percepatan; melambat tetap punya percepatan (bertanda minus); s adalah perpindahan, bukan jarak total.
- Gerak vertikal = GLBB dengan a = g ke bawah (tanda g tetap sepanjang gerak); di puncak v = 0 sesaat. Ini fondasi langsung buat gerak parabola di bab berikut.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Grafik.** Gambar grafik v–t untuk gerak: (a) GLB dengan v = 5 m/s, (b) GLBB dengan v₀ = 2 m/s dan a = 1,5 m/s², (c) GLBB dengan v₀ = 10 m/s dan a = −2 m/s². Untuk (b) dan (c), hitung jarak tempuh setelah 6 detik dari luas grafik.

*Pembahasan:* (a) garis datar di v = 5; luas = 5·6 = 30 m. (b) garis lurus naik dari (0,2) ke (6,11); luas trapesium = ½·(2+11)·6 = 39 m. (c) garis turun dari (0,10) ke (6,−2); luas = ½·(10+10−12)·6 = 24 m — benda berhenti di t = 5 s lalu berbalik.

**Eksplorasi 2 — Aplikasi.** Rem mobil butuh jarak 30 m untuk berhenti dari laju 15 m/s. Berapa jarak berhenti dari laju 30 m/s dengan perlambatan yang sama? Hubungannya kuadratik.

*Pembahasan:* a = v²/(2s) = 15²/(2·30) = 3,75 m/s². Dari 30 m/s: s = 30²/(2·3,75) = 900/7,5 = **120 m** — empat kali lipat! Inilah kenapa kecepatan ganda bikin jarak berhenti 4× lipat.

## Kaitan dengan Topik Lain

**Kinematika vektor:** Gerak lurus adalah kasus khusus gerak 2D di mana arah gerak tidak berubah. **Dinamika:** GLB terjadi saat resultan gaya nol (Hukum I Newton); GLBB terjadi saat resultan gaya tetap (Hukum II Newton). **Energi kinetik:** Perubahan Ek pada GLBB dijelaskan oleh teorema usaha-energi. **Penerapan:** Rumus GLBB dipakai di desain sistem pengereman, perencanaan lalu lintas, olahraga (lari, renang), dan analisis kecelakaan.

### Ringkasan Rumus GLBB

| Rumus | Besaran yang hilang | Kapan dipakai |
|---|---|---|
| v = v₀ + at | s (jarak) | t dan a diketahui, cari v |
| s = v₀t + ½at² | v (kecepatan akhir) | t dan a diketahui, cari s |
| v² = v₀² + 2as | t (waktu) | t tidak diketahui |


