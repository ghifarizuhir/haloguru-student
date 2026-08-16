---
source_slug: fisika-vektor-kinematika-fase-f
part: 4
part_title: Gerak Parabola
label: "Fisika - Vektor & Kinematika Gerak (Fase F) — Bahan Ajar · Bag. 4: Gerak Parabola"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Vektor dan Kinematika Gerak
difficulty: Sedang
---
# Gerak Parabola

## Tujuan Bagian

Di bagian ini kita bedah tuntas gerak parabola. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gerak melengkung ini sebenarnya dua gerak sederhana yang jalan bareng.
- Menurunkan sendiri rumus tinggi maksimum, waktu di udara, dan jangkauan — bukan cuma hafal.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS).
- Lolos dari jebakan-jebakan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kok Bisa Dipisah, sih?

Di ringkasan kamu sudah dengar: gerak parabola = GLB (mendatar) + GLBB (tegak). Tapi pertanyaan yang jarang dijawab: **kenapa** dua gerak ini nggak saling ganggu?

Coba pikirkan satu hal saja: **gaya apa yang bekerja** setelah bola lepas dari tanganmu? Kalau kita abaikan gesekan udara, jawabannya cuma satu — **gravitasi**, dan gravitasi itu narik **lurus ke bawah** (sumbu-y). Nggak ada apa pun yang dorong atau tahan bola ke arah samping.

Nah dari situ semuanya jadi masuk akal:
- Arah mendatar (x): nggak ada gaya → nggak ada percepatan → kecepatan **tetap** → ini GLB.
- Arah tegak (y): ada gravitasi → ada percepatan g ke bawah → kecepatan **berubah** → ini GLBB.

Karena gravitasi cuma "megang" arah tegak, gerak mendatarnya jalan terus seolah gravitasi nggak ada. Inilah yang disebut **asas kebebasan sumbu**. Yang menyatukan keduanya cuma satu: **waktu**. Bola yang sama ngalamin gerak-x dan gerak-y di saat yang sama — tapi kita hitung sendiri-sendiri. Ibaratnya kamu jalan ke kanan sambil pelan-pelan jatuh; dua hal beda yang kebetulan terjadi bareng.

**Yuk turunkan rumusnya sendiri.** Misal kecepatan awal v₀ dengan sudut θ dari tanah:
- Pecah dulu: vₓ = v₀·cos θ (ini tetap), v₀ᵧ = v₀·sin θ.
- Di arah-y bola persis kayak dilempar lurus ke atas. Di titik tertinggi, kecepatan-y pasti **nol** sesaat. Jadi v₀·sin θ − g·t = 0 → **t_puncak = v₀·sin θ / g**.
- Tinggi maksimum tinggal masukkan t_puncak ke gerak-y → **H = (v₀·sin θ)² / (2g)**.
- Lintasannya simetris (naik dan turun cermin), jadi waktu di udara = dua kali waktu naik → **t_total = 2·v₀·sin θ / g**.
- Jangkauan? Gampang — itu kan gerak mendatar yang konstan selama bola di udara: X = vₓ · t_total = v₀·cos θ · (2·v₀·sin θ / g). Pakai trik 2·sin θ·cos θ = sin 2θ, jadi **X = v₀²·sin 2θ / g**.

> **Yang menarik dari sin 2θ:** karena jangkauan ikut sin 2θ, nilai terjauh muncul saat 2θ = 90°, alias **θ = 45°**. Efek samping kerennya: sudut **θ dan (90°−θ)** ngasih jangkauan yang **sama persis** (coba 30° dan 60°!). Ingat baik-baik — ini sering jadi kunci soal HOTS.

**Kasus khusus: lemparan mendatar dari ketinggian.** Beda dengan yang standar, di sini θ = 0, v₀ᵧ = 0. Gerak-y cuma jatuh bebas murni: h = ½·g·t². Waktu di udara ditentukan **semata-mata oleh ketinggian**, bukan laju awal. Jadi dua benda yang dijatuhkan dan dilempar mendatar dari ketinggian sama akan tiba di tanah pada waktu yang sama — ini eksperimen klasik yang membuktikan kebebasan sumbu.

## Contoh Bertingkat

**Contoh 1 — Santai.** Bola ditendang v₀ = 20 m/s, θ = 30°, g = 10 m/s². Berapa tinggi maksimum dan sejauh apa mendaratnya? (sin 30° = 0,5; sin 60° = 0,866)

*Pembahasan:*
Pecah dulu: v₀·sin θ = 20 · 0,5 = 10 m/s.
H = (10)² / (2·10) = **5 m**.
X = 20²·sin 60° / 10 = 400·0,866/10 ≈ **34,6 m**. Selesai — tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Dari atas tebing 20 m, kamu lempar batu **mendatar** dengan laju 15 m/s (g = 10). Berapa lama batu di udara, dan jatuhnya berapa jauh dari kaki tebing?

*Pembahasan:*
"Mendatar" artinya θ = 0, jadi kecepatan awal arah-y nol — batunya seolah cuma **jatuh bebas** dari 20 m, sambil meluncur ke samping.
Arah-y: 20 = ½·10·t² → t² = 4 → **t = 2 s**.
Arah-x: X = 15 · 2 = **30 m**.
⚠️ Hati-hati: di sini tinggi awal ≠ tinggi mendarat, jadi rumus X = v₀²sin2θ/g **nggak boleh dipakai**. Selalu balik ke gerak-y kalau ketinggiannya beda.

**Contoh 3 — Menantang (HOTS).** Dua bola ditembak dengan laju awal sama dan ternyata mendarat di titik yang sama (tanah datar). Bola A pakai sudut 40°. Berapa sudut bola B, dan bola mana yang lebih lama melayang?

*Pembahasan:*
Jangkauan sama + laju sama → sin 2θ-nya sama → 2θ_B = 180° − 2·40° = 100° → **θ_B = 50°**.
Sekarang soal lama-melayang: waktu di udara ikut sin θ. Karena sin 50° > sin 40°, **bola B yang lebih lama** — masuk akal, sudutnya lebih curam, naiknya lebih tinggi.

**Contoh 4 — HOTS: Menembak sasaran di ketinggian.** Sebuah peluru ditembakkan dari tanah dengan v₀ = 50 m/s, θ = 53° (sin 53° = 0,8, cos 53° = 0,6, g = 10). Apakah peluru bisa mengenai burung yang terbang di titik (x, y) = (120, 45) m?

*Pembahasan:*
Pertama hitung posisi peluru di x = 120 m. vₓ = 50·0,6 = 30 m/s. Waktu sampai x = 120: t = 120/30 = 4 s.
Hitung ketinggian saat t = 4 s: y = v₀ᵧ·t − ½·g·t² = (50·0,8)·4 − 5·16 = 160 − 80 = **80 m**.
Ternyata peluru setinggi 80 m saat x = 120, bukan 45 m. Peluru lewat di atas burung. Peluru bisa mengenai burung kalau waktunya pas — ternyata terlalu tinggi. Untuk ketinggian 45 m, kita bisa hitung t dari y: 45 = 40t − 5t² → t² − 8t + 9 = 0 → t ≈ 1,35 s atau t ≈ 6,65 s. Saat x = 120, t = 4 tidak ada di antara keduanya — jadi **tidak tepat sasaran**.

## Miskonsepsi Umum

- ❌ "Di titik puncak kecepatan bola nol." → ✅ Yang nol cuma kecepatan **naik-turunnya**. Bola tetap meluncur mendatar dengan vₓ = v₀·cos θ. Jadi di puncak bola masih ngebut ke samping, bukan diam.
- ❌ "Makin besar sudut, makin jauh." → ✅ Cuma benar sampai 45°. Lewat itu malah makin dekat (ingat, 60° = 30°).
- ❌ "Rumus X = v₀²·sin2θ/g selalu bisa dipakai." → ✅ Cuma kalau mendaratnya **sama tinggi** dengan titik lempar. Lempar dari tebing atau ke sasaran lebih tinggi? Balik ke gerak-y.
- ❌ "Pas naik percepatannya beda sama pas turun." → ✅ Percepatannya **selalu** g ke bawah, dari awal sampai mendarat. Pas naik dia memperlambat, pas turun mempercepat — orangnya sama, cuma efeknya kelihatan beda.

## Koneksi & Aplikasi

- **Nyambung ke bab Dinamika nanti:** gerak parabola itu contoh paling bersih dari Hukum II Newton dengan gaya tetap (cuma berat). Kuasai ini, bab gaya nanti jauh lebih enteng.
- **Di lapangan:** secara teori tolak peluru/lempar lembing paling jauh di 45°. Tapi karena pelurunya lepas dari ketinggian bahu (bukan dari tanah), sudut terbaik di dunia nyata malah **sedikit di bawah** 45° — persis kasus "mendarat di ketinggian beda" tadi.
- **Sehari-hari:** pancuran air mancur, semprotan selang, sampai lintasan bola basket — semuanya parabola selama gesekan udaranya kecil. Pemain basket yang melempar bola dengan lintasan curam (>45°) sebenarnya memanfaatkan fakta bahwa ring lebih tinggi dari tangan — lintasan curam bikin bola masuk dari atas dengan sudut yang lebih besar sehingga lebih toleran terhadap kesalahan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Peluru ditembak v₀ = 40 m/s, θ = 53° (sin 53° = 0,8; cos 53° = 0,6; g = 10). Cari tinggi maksimum, waktu di udara, dan jangkauan.
2. Bola dilempar mendatar dari meja setinggi 1,25 m dengan laju 3 m/s. Berapa jauh dari kaki meja ia jatuh? (g = 10)
3. Dengan jangkauan dan laju awal yang sama, selain 25° sudut berapa lagi yang mungkin?
4. (HOTS) Kenapa pemain basket menembak dengan sudut cukup curam (>45°), bukan 45° yang "katanya paling jauh"? Hubungkan dengan posisi ring yang lebih tinggi dari tangan.
5. (HOTS) Sebuah bola ditendang dari tanah dengan v₀ = 25 m/s, sudut θ. Ternyata bola mendarat tepat di titik yang sama ketika ditendang dengan sudut (90° − θ). Jika selisih waktu di udara kedua tendangan adalah 1 detik, hitung θ. (g = 10)

## Kunci Jawaban

1. v₀ᵧ = 40·0,8 = 32 → H = 32²/(2·10) = **51,2 m**; t = 2·32/10 = **6,4 s**; X = vₓ·t = (40·0,6)·6,4 = 24·6,4 = **153,6 m**.
2. Arah-y: 1,25 = ½·10·t² → t = 0,5 s; X = 3·0,5 = **1,5 m**.
3. 90° − 25° = **65°** (sin 2θ-nya sama).
4. Ring lebih tinggi dari tangan, jadi bola harus masih cukup tinggi pas sampai ring. Sudut curam bikin bola turun dari atas (lebih gampang masuk) dan cukup tinggi. Aturan "45° paling jauh" cuma berlaku kalau mendaratnya sama tinggi — bukan buat sasaran yang lebih tinggi. Plus, sudut curam memberi margin error lebih besar: sedikit meleset dari sudut optimal tidak terlalu mengubah jangkauan.
5. Waktu total: t₁ = 2·v₀·sin θ/g = 5·sin θ, t₂ = 2·v₀·sin(90°−θ)/g = 5·cos θ. Selisih: |5·sin θ − 5·cos θ| = 1 → sin θ − cos θ = ±0,2. Kuadratkan: sin²θ − 2·sin θ·cos θ + cos²θ = 0,04 → 1 − sin 2θ = 0,04 → sin 2θ = 0,96 → 2θ = 73,7° → **θ ≈ 36,9°**.

## Rangkuman

- Gerak parabola = gerak mendatar (GLB) yang **cuek** sama gerak tegak (GLBB); penghubungnya cuma **waktu**, karena gravitasi kerja di arah tegak doang.
- Empat rumus andalan: t_puncak = v₀sinθ/g, H = (v₀sinθ)²/2g, t_total = 2v₀sinθ/g, X = v₀²sin2θ/g.
- Di puncak: kecepatan tegaknya nol, tapi mendatarnya jalan terus — jadi **nggak** diam.
- Terjauh di 45°; sudut θ dan (90°−θ) sejangkauan.
- Rumus jangkauan baku cuma buat mendarat di ketinggian sama; selain itu, balik ke gerak-y.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Bidikan.** Sebuah meriam di tanah datar menembak dengan v₀ = 100 m/s. Berapa jangkauan maksimum? Dengan sudut yang sama, berapa jangkauan kalau meriam dinaikkan ke puncak bukit setinggi 50 m?

*Pembahasan:*
Jangkauan maks di tanah datar: θ = 45°, X = 100²·sin 90°/10 = 10000/10 = **1000 m**.
Dari bukit 50 m: waktu di udara dicari dari y = h + v₀ᵧ·t − ½gt² = 0 (tanah). v₀ᵧ = 100·sin 45° ≈ 70,7 m/s. 50 + 70,7t − 5t² = 0 → t² − 14,14t − 10 = 0 → t ≈ 14,8 s. X = vₓ·t = 70,7·14,8 ≈ **1046 m**. Hanya naik 4,6% — efek ketinggian awal tidak terlalu besar untuk sudut curam.

**Eksplorasi 2 — Gerak parabola dengan hambatan udara (kualitatif).** Kalau ada gesekan udara, bagaimana bentuk lintasan, jangkauan, dan tinggi maksimum dibanding tanpa gesekan?

*Pembahasan:* Gesekan udara mengurangi kecepatan di kedua sumbu. Lintasan tidak lagi parabola simetris — sisi turun lebih curam dari sisi naik. Jangkauan berkurang drastis (terutama benda ringan/lambat). Tinggi maksimum juga berkurang. Peluru artileri berat mendekati parabola ideal; bola pingpong tidak.

### Ringkasan Rumus Cepat

| Besaran | Rumus | Syarat |
|---|---|---|
| Pecah v₀ | vₓ = v₀·cos θ, v₀ᵧ = v₀·sin θ | θ dari horizontal |
| Waktu puncak | t_p = v₀·sin θ / g | vᵧ = 0 |
| Tinggi maksimum | H = (v₀·sin θ)² / (2g) | dari titik lempar |
| Waktu total | t_tot = 2·v₀·sin θ / g | landing sama tinggi |
| Jangkauan | X = v₀²·sin 2θ / g | landing sama tinggi |
| Beda tinggi | X = vₓ·t (t dari gerak-y) | landing beda tinggi |
| Sudut komplementer | θ dan 90°−θ → X sama | sin 2θ = sin(180°−2θ) |

## Kaitan dengan Topik Lain

**Kinematika vektor:** Aplikasi langsung penjumlahan vektor di dua sumbu. **GLB & GLBB:** Keduanya jalan bareng tanpa ganggu — asas kebebasan sumbu. **Hukum Newton:** Gravitasi satu-satunya gaya → percepatan cuma di sumbu-y. **Energi:** Di puncak Ek min (vᵧ=0), Ep maks — kekekalan energi mekanik.

### Tabel Rumus Cepat

| Besaran | Rumus | Syarat |
|---|---|---|
| Pecah v₀ | vₓ = v₀·cosθ, v₀ᵧ = v₀·sinθ | θ dari horizontal |
| Waktu puncak | t = v₀·sinθ / g | vᵧ = 0 |
| Tinggi maks | H = (v₀·sinθ)²/(2g) | dari titik lempar |
| Waktu total | t = 2·v₀·sinθ / g | landing sama tinggi |
| Jangkauan | X = v₀²·sin2θ / g | landing sama tinggi |
| Beda tinggi | X = vₓ·t (t dari gerak-y) | landing beda tinggi |
| Komplementer | θ dan 90°−θ → X sama | sin2θ = sin(180°−2θ) |
