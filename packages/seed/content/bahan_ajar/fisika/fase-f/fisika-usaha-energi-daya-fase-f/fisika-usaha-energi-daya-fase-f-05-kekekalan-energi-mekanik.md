---
source_slug: fisika-usaha-energi-daya-fase-f
part: 5
part_title: Hukum Kekekalan Energi Mekanik
label: "Fisika - Usaha, Energi & Daya (Fase F) — Bahan Ajar · Bag. 5: Hukum Kekekalan Energi Mekanik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Usaha, Energi, dan Daya
difficulty: Sedang
---
# Hukum Kekekalan Energi Mekanik

## Tujuan Bagian

Di bagian ini kita bedah tuntas kekekalan energi mekanik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** energi mekanik bisa kekal — bukan cuma hafal "Em awal = Em akhir".
- Menurunkan sendiri kenapa kelajuan benda jatuh cuma bergantung pada **selisih ketinggian**, bukan massa atau lintasan.
- Menyelesaikan soal dari yang santai sampai HOTS, termasuk kasus ada gesekan.
- Lolos dari jebakan klasik yang paling sering bikin teman-temanmu salah hitung.

## Konsep Mendalam: Kok Bisa "Kekal", sih?

Di ringkasan kamu sudah dengar kalimatnya: kalau cuma ada gaya konservatif, **Em = Ek + Ep selalu sama** di tiap titik. Tapi pertanyaan yang jarang dijawab: kenapa sih jumlah dua angka yang masing-masing berubah-ubah ini malah totalnya tetap?

Yuk mulai dari hal yang sudah kamu punya: **teorema usaha-energi**. Usaha total yang dikerjakan ke benda sama dengan perubahan energi kinetiknya, W_total = ΔEk. Nah, kalau satu-satunya gaya yang kerja adalah gravitasi, maka W_total = W_gravitasi.

Sekarang inti triknya. Usaha gravitasi waktu benda turun setinggi Δh ternyata punya bentuk yang manis: W_gravitasi = −ΔEp, dengan Ep = m·g·h. Tanda minusnya penting — pas benda **turun**, h berkurang, Ep berkurang, dan gravitasi melakukan usaha **positif** (mempercepat benda). Gabungkan dua persamaan tadi:

ΔEk = W_gravitasi = −ΔEp
→ ΔEk + ΔEp = 0
→ Δ(Ek + Ep) = 0

Dan kalau perubahan suatu besaran itu **nol**, artinya besaran itu **tetap**. Itulah Em = Ek + Ep yang kekal. Jadi kekekalan energi mekanik bukan hukum baru yang turun dari langit — dia cuma teorema usaha-energi yang dipakai khusus untuk gaya yang usahanya bisa "disimpan" jadi Ep. Itulah arti **gaya konservatif**: usahanya cuma bergantung pada titik awal–akhir, jadi bisa dititipkan ke rumus Ep. Gravitasi dan pegas bisa; gesekan tidak (usahanya ikut panjang lintasan, energinya kabur jadi panas).

**Akibat yang keren — massa hilang.** Coba benda jatuh bebas dari tinggi h:
½·m·v² = m·g·h
m-nya ada di kedua ruas, jadi **coret**:
v = √(2·g·h)

Lihat? Kelajuan saat menyentuh tanah **tidak bergantung massa**. Bulu (kalau tanpa hambatan udara) dan bola besi jatuh dari tinggi sama tiba dengan laju sama. Dan kalau benda meluncur di lintasan melengkung apa pun tanpa gesekan, yang menentukan laju cuma **selisih tinggi** Δh, bukan bentuk jalannya. Ini yang bikin hukum ini begitu ampuh: kamu bisa lompati semua detail gaya dan percepatan, cukup tahu ketinggian awal dan akhir.

> **Cara baca rumus Em₁ = Em₂:** ½·m·v₁² + m·g·h₁ = ½·m·v₂² + m·g·h₂. Kamu **bebas** memilih di mana h = 0 (titik acuan). Yang penting konsisten satu titik acuan untuk kedua sisi — karena yang dipakai hukum ini selalu **selisih** tinggi, bukan tinggi mutlak.

**Energi potensial pegas.** Gaya pegas juga konservatif. Ep_pegas = ½·k·x². Dalam sistem pegas, energi mekanik total = Ek + ½·k·x², dan kekal selama tidak ada gesekan. Bandul pegas berayun dengan Ep dan Ek saling tukar secara periodik.

## Contoh Bertingkat

**Contoh 1 — Santai.** Bola 0,4 kg dijatuhkan dari diam di ketinggian 5 m. Berapa lajunya tepat saat menyentuh tanah? (g = 10 m/s²)

*Pembahasan:*
Karena cuma gravitasi, langsung pakai v = √(2·g·h). Massa? Nggak kepakai.
v = √(2 · 10 · 5) = √100 = **10 m/s**.
Kalau mau cara panjang: Em atas = m·g·h = 0,4·10·5 = 20 J; di tanah semua jadi Ek, jadi ½·0,4·v² = 20 → v² = 100 → v = 10 m/s. Sama persis.

**Contoh 2 — Mulai mikir.** Sebuah balok meluncur dari puncak perosotan licin (tanpa gesekan) setinggi 1,8 m, dengan laju awal 2 m/s. Berapa lajunya di dasar perosotan? (g = 10)

*Pembahasan:*
Perosotan melengkung — tapi tenang, bentuk lintasan nggak penting selama licin. Yang dipakai cuma Δh.
Em puncak = Em dasar:
½·m·v₁² + m·g·h = ½·m·v₂²   (di dasar h = 0)
Coret m:
½·(2)² + 10·1,8 = ½·v₂²
2 + 18 = ½·v₂²
20 = ½·v₂² → v₂² = 40 → v₂ = √40 ≈ **6,3 m/s**.
Perhatikan: laju awal 2 m/s **tidak** kita abaikan — Ek awalnya ikut dijumlahkan.

**Contoh 3 — Menantang (HOTS).** Balok 2 kg meluncur dari ketinggian 5 m pada lintasan **kasar**. Sampai di dasar lajunya cuma 8 m/s. Berapa energi yang berubah jadi panas akibat gesekan? (g = 10)

*Pembahasan:*
Begitu ada gesekan, Em **tidak** kekal lagi — sebagian kabur jadi panas. Tapi energi total tetap kekal, jadi:
Em_awal = Em_akhir + Q_gesek
Hitung dua Em:
Em_awal = m·g·h = 2·10·5 = 100 J (mulai dari diam, Ek = 0).
Em_akhir = ½·m·v² = ½·2·8² = 64 J.
Q_gesek = 100 − 64 = **36 J** berubah jadi panas.
Kalau lintasannya licin, harusnya v = √(2·10·5) = 10 m/s. Gesekan "memakan" laju dari 10 jadi 8 m/s — selisih energinya itulah yang jadi panas.

**Contoh 4 — HOTS: Pegas dan gravitasi.** Sebuah balok 0,5 kg jatuh dari ketinggian 0,8 m di atas ujung pegas (k = 200 N/m). Berapa pemampatan maksimum pegas? (g = 10)

*Pembahasan:*
Ambil acuan h = 0 di titik pemampatan maksimum pegas.
Em sebelum jatuh (balok diam di h = 0,8 + x): m·g·(0,8 + x).
Em saat pegas termampat maksimum (balok diam, pegas tertekan x): ½·k·x².
Kekal: m·g·(0,8 + x) = ½·k·x²
0,5·10·(0,8 + x) = ½·200·x²
5·(0,8 + x) = 100·x²
4 + 5x = 100x² → 100x² − 5x − 4 = 0
x = (5 ± √(25 + 1600))/200 = (5 ± √1625)/200 = (5 ± 40,31)/200
x positif = 45,31/200 ≈ **0,227 m** = 22,7 cm.
Tanpa kekekalan energi, soal ini ribet: kamu harus hitung kecepatan saat menyentuh pegas, lalu pake F = ma dengan gaya pegas yang berubah — panjang banget.

## Miskonsepsi Umum

- ❌ "Benda lebih berat sampai di tanah lebih cepat." → ✅ Dari v = √(2gh), **massa tercoret**. Tanpa hambatan udara, laju saat tiba cuma bergantung tinggi jatuh — bukan berat.
- ❌ "Lintasan yang lebih panjang/melengkung bikin laju akhir beda." → ✅ Selama tanpa gesekan, yang menentukan laju cuma **selisih tinggi** Δh. Perosotan curam dan landai dari tinggi sama menghasilkan laju dasar yang sama (cuma waktunya beda).
- ❌ "Kalau ada gesekan, energi hilang melanggar kekekalan energi." → ✅ Yang nggak kekal cuma energi **mekanik**. Energi totalnya tetap kekal — yang "hilang" dari Em pindah jadi **panas**, bukan lenyap.
- ❌ "Titik acuan h = 0 harus di tanah." → ✅ Kamu **bebas** taruh h = 0 di mana saja. Hukum ini cuma butuh **selisih** tinggi, jadi pilih titik acuan yang bikin hitunganmu paling gampang.

## Koneksi & Aplikasi

- **Nyambung ke teorema usaha-energi (Bag. sebelumnya):** kekekalan energi mekanik itu sebenarnya teorema usaha-energi yang dirapikan untuk gaya konservatif. Kuasai turunannya, dua bab itu jadi satu kesatuan, bukan dua rumus terpisah yang dihafal.
- **Nyambung ke gerak harmonik (pegas):** di pegas, Ep = ½·k·x². Ek ↔ Ep-pegas bertukar persis pola yang sama — itu sebabnya bandul dan pegas berayun terus kalau gesekannya kecil.
- **Roller coaster & dunia nyata:** kereta dinaikkan tinggi-tinggi di awal (diisi Ep), lalu seluruh lintasan berikutnya cuma menukar Ep ↔ Ek tanpa mesin. PLTA juga begini: air di bendungan (Ep besar) jatuh jadi Ek untuk memutar turbin. Bola basket yang memantul makin rendah tiap pantulan? Itu Em yang bocor jadi panas dan bunyi tiap tumbukan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (g = 10 m/s²)

1. Buah kelapa 1,5 kg jatuh dari ketinggian 20 m tanpa kecepatan awal. Berapa lajunya saat menyentuh tanah?
2. Bola dilempar ke atas dengan laju 15 m/s. Pakai kekekalan energi, berapa tinggi maksimum yang dicapainya? (di puncak v = 0)
3. Balok meluncur dari lintasan licin setinggi 3 m dengan laju awal 4 m/s. Berapa lajunya di dasar?
4. Sebuah benda 0,5 kg jatuh dari 4 m dan tiba di tanah dengan laju 6 m/s. Berapa energi yang terbuang jadi panas akibat hambatan udara?
5. (HOTS) Dua perosotan licin sama-sama setinggi 4 m: satu curam pendek, satu landai panjang. Dari mana balok keluar dengan laju lebih besar? Jelaskan pakai kekekalan energi.

## Kunci Jawaban

1. v = √(2·g·h) = √(2·10·20) = √400 = **20 m/s** (massa nggak kepakai).
2. ½·m·v² = m·g·h → h = v²/(2g) = 15²/20 = 225/20 = **11,25 m**.
3. ½·v₁² + g·h = ½·v₂² → ½·16 + 10·3 = ½·v₂² → 8 + 30 = ½·v₂² → v₂² = 76 → v₂ ≈ **8,7 m/s**.
4. Em_awal = m·g·h = 0,5·10·4 = 20 J; Em_akhir = ½·0,5·6² = 9 J; Q = 20 − 9 = **11 J** jadi panas.
5. **Sama besar** (keduanya v = √(2·10·4) ≈ 8,9 m/s). Selama licin, laju dasar cuma bergantung selisih tinggi Δh, bukan bentuk lintasan. Yang beda cuma **waktu** tempuh, bukan laju.

## Rangkuman

- Energi mekanik Em = Ek + Ep = ½·m·v² + m·g·h. Kalau cuma ada gaya **konservatif** (gravitasi/pegas, tanpa gesek): Em **kekal** → Em₁ = Em₂.
- Kekekalan ini turun dari teorema usaha-energi: karena W_gravitasi = −ΔEp, maka Δ(Ek + Ep) = 0.
- Untuk jatuh bebas, v = √(2·g·h) — **massa tercoret**; laju cuma bergantung selisih tinggi, bukan massa atau bentuk lintasan.
- Titik acuan h = 0 bebas dipilih; yang dipakai selalu **selisih** tinggi.
- Ada gesekan? Em **tidak** kekal — pakai Em_awal = Em_akhir + Q_panas. Energi totalnya tetap kekal, cuma berubah bentuk.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Loop roller coaster.** Kereta mulai dari ketinggian H pada lintasan tanpa gesekan. Berapa H minimum agar kereta bisa melewati loop lingkaran vertikal berjari-jari R tanpa jatuh? (Petunjuk: di puncak loop, gaya normal ≥ 0 → v² ≥ gR)

*Pembahasan:* Kekekalan energi: mgH = mg·2R + ½mv². Di puncak: v² = gR (minimum). Jadi mgH = 2mgR + ½mgR = 2,5mgR → **H = 2,5R**. Tanpa kekekalan energi, soal ini ribet — harus hitung gaya dan percepatan di tiap titik.

**Eksplorasi 2 — Bandul sederhana.** Bola 0,2 kg, tali 1 m, disimpangkan 60° lalu dilepas. Berapa laju di titik terendah? (g = 10)

*Pembahasan:* h = L(1−cos60°) = 0,5 m. mgh = ½mv² → v = √(2·10·0,5) = √10 ≈ **3,16 m/s**. Tanpa perlu tegangan tali atau percepatan.

## Kaitan dengan Topik Lain

**Teorema usaha-energi:** Kekekalan energi mekanik adalah teorema usaha-energi yang dirapikan untuk gaya konservatif. **Gerak harmonik (pegas):** Ep = ½·k·x² — Ek dan Ep saling tukar periodik. **Roller coaster:** Ep awal diisi di puncak, lalu Ek ↔ Ep tanpa mesin. **PLTA:** Air bendungan (Ep) jatuh jadi Ek, putar turbin → listrik. **Massa tercoret:** v = √(2gh) — laju jatuh bebas hanya tergantung tinggi.

### Ringkasan

| Kondisi | Hukum yang berlaku | Rumus |
|---|---|---|
| Tanpa gesekan | Em kekal | ½mv₁² + mgh₁ = ½mv₂² + mgh₂ |
| Ada gesekan | Em tidak kekal | Em₁ = Em₂ + Q |
| Pegas (licin) | Em kekal | ½mv² + ½kx² = konstan |
| Jatuh bebas | v = √(2gh) | Massa tidak penting |
