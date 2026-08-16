---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 6
part_title: Energi pada Gerak Harmonik Sederhana
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 6: Energi pada Gerak Harmonik Sederhana"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Energi pada Gerak Harmonik Sederhana

## Tujuan Bagian

Di bagian ini kita bedah tuntas soal energi pada gerak harmonik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** beban di pegas bisa naik-turun terus seakan tak capek — dan dari mana energinya.
- Menurunkan sendiri rumus v = ω·√(A² − y²) dari hukum kekekalan energi, bukan cuma hafal.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS).
- Lolos dari jebakan yang paling sering bikin teman-temanmu salah hitung energi.

## Konsep Mendalam: Dua Energi yang Saling "Utang-Piutang"

Coba pikirkan sebentar. Beban di pegas kamu tarik, lalu lepas. Dia meluncur kembali, kelewatan titik tengah, mampat ke sisi lain, balik lagi — terus begitu. Pertanyaannya: **dari mana dia dapat tenaga buat balik?** Kalau diam saja butuh energi, kok ini malah gerak terus?

Kuncinya: energinya **nggak hilang**, cuma **ganti baju**. Ada dua "baju" energi di GHS, dan keduanya saling pinjam-meminjam.

**Baju pertama — Energi Potensial Elastis (E_p).** Ini energi yang "ngumpet" di dalam pegas pas dia diregang atau dimampatkan. Makin jauh kamu tarik, makin banyak yang ngumpet. Bentuknya:

- E_p = ½ · k · y²

Perhatikan ada y² di situ — artinya kalau simpangan kamu lipatkan dua, energi potensialnya jadi **empat kali** lipat, bukan dua. Pegas itu makin "galak" makin jauh ditarik. E_p paling besar pas benda di ujung (y = A), dan **nol** pas benda lewat titik setimbang (y = 0).

**Baju kedua — Energi Kinetik (E_k).** Ini energi gerak, energi karena benda lagi ngebut:

- E_k = ½ · m · v²

E_k paling besar pas benda paling cepat — dan itu terjadi pas dia lewat **titik setimbang**. Aneh kan? Pas pegas nggak menyimpan apa-apa (E_p = 0), justru benda paling kencang. Pas benda berhenti sesaat di ujung (E_k = 0), pegas malah penuh energi. Mereka **bergantian penuh**.

**Nah, ini bagian kerennya.** Kalau nggak ada gesekan, jumlah dua baju ini **selalu sama** di posisi mana pun:

- E_m = E_p + E_k = konstan

Berapa konstantanya? Lihat saja di titik terjauh (y = A). Di situ benda berhenti sesaat, jadi E_k = 0, dan semua energi numpuk jadi potensial: E_m = ½·k·A². Karena ini kekal, **angka itu berlaku di semua posisi**:

- **E_m = ½ · k · A²**

Amplitudo A yang nentuin total tabungan energi. Gandakan amplitudo → energi total jadi **4×**. Ini sebabnya ayunan yang ditarik dua kali lebih jauh nyimpen jauh lebih banyak tenaga.

**Yuk turunkan rumus kecepatan sendiri.** Kita pakai kekekalan tadi:

½·m·v² + ½·k·y² = ½·k·A²

Coret semua ½, lalu pindahkan suku k·y²:

m·v² = k·A² − k·y² = k·(A² − y²)

v² = (k/m)·(A² − y²)

Ingat ω² = k/m (dari bagian sebelumnya), jadi:

- **v = ω · √(A² − y²)**

Lihat maknanya: di y = 0, akarnya jadi √(A²) = A, kecepatan maksimum **v_maks = ω·A**. Di y = A, akarnya nol → benda diam sesaat. Persis seperti yang kita duga, sekarang ada rumusnya.

**Analogi biar nempel.** Bayangkan kelereng menggelinding di dalam mangkuk. Di dasar mangkuk dia paling ngebut (semua energi jadi gerak), di tepi dia berhenti sesaat sebelum balik (semua energi jadi ketinggian). Total energinya sama, cuma pindah-pindah wujud. Pegas persis begitu — cuma "mangkuk"-nya berupa energi pegas, bukan ketinggian.

## Contoh Bertingkat

**Contoh 1 — Santai.** Pegas k = 100 N/m bergetar dengan amplitudo A = 10 cm = 0,1 m. Berapa energi mekanik totalnya, dan berapa E_k pas simpangan y = 6 cm = 0,06 m?

*Pembahasan:*
Total dulu — paling gampang lewat amplitudo:
E_m = ½·k·A² = ½ · 100 · (0,1)² = 0,5 · 100 · 0,01 = **0,5 J**.
Sekarang berapa yang lagi "ngumpet" di pegas pas y = 0,06:
E_p = ½ · 100 · (0,06)² = 0,5 · 100 · 0,0036 = 0,18 J.
Sisanya pasti jadi energi gerak:
E_k = E_m − E_p = 0,5 − 0,18 = **0,32 J**. Selesai, nggak perlu cari kecepatan dulu.

**Contoh 2 — Mulai mikir.** Beban m = 0,5 kg di pegas k = 200 N/m, amplitudo A = 8 cm = 0,08 m. Berapa kecepatan maksimum benda, dan berapa kecepatannya pas simpangan y = 4 cm?

*Pembahasan:*
Cari ω dulu: ω = √(k/m) = √(200/0,5) = √400 = 20 rad/s.
Kecepatan maksimum di titik setimbang: v_maks = ω·A = 20 · 0,08 = **1,6 m/s**.
Pas y = 0,04 m: v = ω·√(A² − y²) = 20·√(0,08² − 0,04²) = 20·√(0,0064 − 0,0016) = 20·√0,0048 ≈ 20 · 0,0693 ≈ **1,39 m/s**.
Masuk akal — simpangannya separuh amplitudo, tapi kecepatannya masih ~87% dari maksimum, belum separuh.

**Contoh 3 — Menantang (HOTS).** Di posisi mana energi kinetik benda **tepat sama** dengan energi potensialnya? Nyatakan dalam amplitudo A.

*Pembahasan:*
Syaratnya E_k = E_p. Karena keduanya selalu berjumlah E_m, maka masing-masing pas separuhnya:
E_p = ½·E_m → ½·k·y² = ½·(½·k·A²).
Coret ½·k di dua sisi: y² = ½·A² → **y = A/√2 ≈ 0,707·A**.
Jadi titik "fifty-fifty" energi itu **bukan** di tengah-tengah (A/2), tapi di sekitar 71% amplitudo. Kenapa lebih jauh dari dugaan? Karena E_p ikut y² — buat nyumbang separuh energi, simpangan harus lumayan jauh. Ini jebakan favorit di soal ujian.

## Miskonsepsi Umum

- ❌ "Energi kinetik dan energi total itu paling besar di tempat yang sama." → ✅ Salah arah. E_k maksimum di **titik setimbang** (y = 0), justru pas E_p = 0. Energi total memang tetap di mana-mana, tapi *wujud* kinetiknya cuma puncak di tengah.
- ❌ "Pas amplitudo dua kali lipat, energinya juga dua kali lipat." → ✅ Empat kali. E_m = ½·k·A² — ada A², jadi gandakan A berarti kalikan energi dengan 2² = 4.
- ❌ "Di posisi y = A/2, energi kinetiknya separuh dari total." → ✅ Bukan. Di y = A/2, E_p = ½·k·(A/2)² = ¼ dari E_m, jadi E_k justru ¾ E_m. Energi separuh-separuh terjadi di y = A/√2, bukan A/2 — karena energi ikut kuadrat simpangan, bukan simpangan langsung.
- ❌ "Energi mekanik berkurang waktu benda lewat titik setimbang karena pegasnya nggak nyimpan apa-apa." → ✅ Total energi **tetap**. Pas pegas kosong (E_p = 0), seluruh energi pindah jadi E_k — nggak ada yang hilang, cuma ganti baju.

## Koneksi & Aplikasi

- **Nyambung ke simpangan & kecepatan:** rumus v = ω·√(A² − y²) itu pasangan dari persamaan simpangan y = A·sin(ωt) yang kamu pelajari sebelumnya. Dua-duanya gambarin getaran yang sama, cuma dari sudut pandang berbeda — posisi vs energi.
- **Nyambung ke Hukum Kekekalan Energi (bab usaha-energi):** GHS itu contoh paling rapi dari kekekalan energi mekanik. Nggak ada energi hilang karena kita anggap nggak ada gesekan; begitu ada gesekan, amplitudonya menyusut pelan-pelan — itu yang disebut **getaran teredam**.
- **Sehari-hari:** jam mekanik pakai pegas yang melepas energi sedikit-sedikit, suspensi mobil meredam guncangan dengan menyerap energi getar jadi panas, dan senar gitar yang dipetik makin keras (amplitudo besar) bunyinya makin nyaring karena energinya makin besar.
- **Kekekalan energi dalam bandul sederhana:** ambil bandul yang kamu tarik ke samping lalu lepas. Di titik tertinggi, bandul diam sesaat — semua energi adalah energi potensial gravitasi (E_p = m·g·h, dengan h ketinggian dari titik terendah). Saat meluncur ke bawah, E_p berubah menjadi E_k. Di titik terendah, E_k maksimum dan E_p minimum. Lalu bandul naik ke sisi lain, E_k berganti lagi menjadi E_p. Total E_m = m·g·h₀ (dengan h₀ ketinggian awal) tetap konstan jika tidak ada gesekan. Struktur energinya identik dengan pegas — bedanya "wadah" energi potensialnya: gravitasi vs elastis. Pola ikut h untuk bandul (E_p ∝ y² untuk sudut kecil) dan ikut x² untuk pegas menunjukkan keduanya adalah GHS.
- **Redaman (damping) — ketika energi tidak lagi kekal:** dunia nyata tidak ideal — ada gesekan dan hambatan udara. Energi mekanik GHS berkurang sedikit demi sedikit, menyebabkan amplitudo mengecil secara eksponensial seiring waktu. Fenomena ini disebut **getaran teredam** (damped oscillation). Persamaan geraknya tidak lagi a = −ω²·y, melainkan a = −ω²·y − b·v, dengan b adalah koefisien redaman. Tiga jenis redaman: (1) **underdamped** — amplitudo mengecil berangsur, masih berosilasi, (2) **critically damped** — kembali ke setimbang paling cepat tanpa osilasi (dipakai di suspensi mobil), (3) **overdamped** — kembali lambat tanpa osilasi (pintu hidrolik yang menutup pelan).
- **Resonansi — ketika gaya luar "nambh" energi:** jika kamu mendorong ayunan dengan timing yang tepat (frekuensi dorongan = frekuensi alami ayunan), ayunan akan semakin tinggi. Ini **resonansi** — energi dari gaya luar ditambahkan ke sistem tepat di saat yang paling efektif. Resonansi bisa bermanfaat (memperkuat sinyal radio, menala alat musik) atau berbahaya (meruntuhkan jembatan, memecahkan gelas dengan suara). Dalam konteks energi: pada resonansi, daya yang ditransfer ke sistem maksimum, sehingga E_m (amplitudo) terus bertambah sampai ada redaman yang mengimbangi.
- **Energi getaran dalam kristal dan kapasitas kalor:** getaran atom dalam kristal padat dimodelkan sebagai "fonon" — paket energi getaran yang berperilaku seperti osilator harmonik. Energi rata-rata setiap mode getaran adalah k_B·T (dengan k_B konstanta Boltzmann). Total energi getaran inilah yang menentukan **kapasitas kalor** suatu zat padat. Semakin banyak atom (semakin besar massa benda), semakin banyak "osilator pegas" yang menyimpan energi getaran, dan semakin besar kapasitas kalornya. Inilah jembatan antara GHS (bab ini) dengan kalor (bab sebelumnya) di tingkat mikroskopis.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Pegas k = 400 N/m bergetar dengan amplitudo 5 cm. Hitung energi mekanik totalnya.
2. Beban 0,2 kg di pegas k = 80 N/m, amplitudo 10 cm. Berapa kecepatan maksimum benda?
3. Pada amplitudo A, di simpangan berapa (dalam A) energi potensial benda tepat **seperempat** dari energi total?
4. Sebuah getaran punya E_m = 2 J. Berapa E_k dan E_p saat benda berada di y = A/2?
5. (HOTS) Dua pegas identik (k sama) digetarkan. Pegas P amplitudonya 2 cm, pegas Q amplitudonya 6 cm. Berapa kali lipat energi total Q dibanding P? Jelaskan kenapa.

### Kunci Jawaban

1. E_m = ½·k·A² = ½ · 400 · (0,05)² = 0,5 · 400 · 0,0025 = **0,5 J**.
2. ω = √(80/0,2) = √400 = 20 rad/s; v_maks = ω·A = 20 · 0,1 = **2 m/s**.
3. E_p = ¼·E_m → ½·k·y² = ¼·(½·k·A²) → y² = ¼·A² → **y = A/2**.
4. Di y = A/2: E_p = ½·k·(A/2)² = ¼·(½·k·A²) = ¼·E_m = **0,5 J**; jadi E_k = 2 − 0,5 = **1,5 J**.
5. Energi ikut A², jadi perbandingannya (6/2)² = 3² = **9 kali lipat**. Bukan 3 kali — karena E_m = ½·k·A² bergantung pada kuadrat amplitudo.

## Rangkuman

- Di GHS ada dua energi yang **bergantian penuh**: E_p = ½·k·y² (puncak di ujung) dan E_k = ½·m·v² (puncak di titik setimbang).
- Tanpa gesekan, totalnya kekal: **E_m = E_p + E_k = ½·k·A²** — ditentukan oleh amplitudo, bukan posisi.
- Karena E_m ikut A², gandakan amplitudo → energi jadi **4×**.
- Kecepatan di sembarang posisi: **v = ω·√(A² − y²)**, dengan v_maks = ω·A di titik setimbang dan v = 0 di ujung.
- Energi separuh-separuh (E_k = E_p) terjadi di **y = A/√2 ≈ 0,71·A**, bukan di A/2 — karena energi bergantung pada kuadrat simpangan.
