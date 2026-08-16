---
source_slug: fisika-usaha-energi-daya-fase-f
part: 1
part_title: Usaha oleh Gaya Konstan
label: "Fisika - Usaha, Energi & Daya (Fase F) — Bahan Ajar · Bag. 1: Usaha oleh Gaya Konstan"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Usaha, Energi, dan Daya
difficulty: Sedang
---
# Usaha oleh Gaya Konstan

## Tujuan Bagian

Di bagian ini kita kupas tuntas apa itu **usaha** dalam arti fisika — yang ternyata jauh
beda dari "kerja keras" sehari-hari. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** rumus usaha pakai cos θ, bukan cuma hafal W = F·s·cos θ.
- Membaca tanda usaha (positif, nol, negatif) cuma dari arah gaya — tanpa hitung panjang.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), termasuk usaha total
  beberapa gaya sekaligus.
- Lolos dari jebakan klasik: "capek tapi usahanya nol".

## Konsep Mendalam: Kenapa Harus Ada cos θ?

Coba mulai dari satu pertanyaan jujur: kamu mendorong tembok sekuat tenaga sampai
keringetan, tembok nggak gerak seujung rambut pun. Capek nggak? Capek banget. Tapi kata
fisika, **usaha yang kamu lakukan ke tembok = nol**. Kok bisa?

Kuncinya: dalam fisika, usaha itu bukan soal "seberapa capek", tapi soal **gaya yang
benar-benar memindahkan benda**. Dua syarat harus jalan **bareng**:
1. ada gaya yang bekerja, **dan**
2. benda berpindah sejauh s.

Hilang salah satu, usahanya nol. Tembok nggak pindah → s = 0 → W = 0, mau sekuat apa pun
dorongannya.

**Nah, dari mana datangnya cos θ?** Bayangkan kamu narik koper di bandara pakai gagang yang
miring ke atas-belakang. Gayamu F miring sebesar sudut θ dari lantai, tapi kopernya jalan
**mendatar** ke depan. Pertanyaannya: dari gaya miring itu, bagian mana yang **beneran**
nyeret koper maju?

Yuk pecah gayanya jadi dua komponen tegak lurus:
- Komponen **mendatar** (searah gerak): F·cos θ — ini yang nyeret koper maju.
- Komponen **tegak** (ke atas): F·sin θ — ini cuma ngangkat dikit, **nggak** bikin koper
  maju ke depan.

Karena cuma komponen searah gerak yang memindahkan benda di arah perpindahan, usaha
dihitung dari **komponen itu saja**:

**W = (F·cos θ) · s = F · s · cos θ**

Jadi cos θ itu bukan rumus dari langit — dia **penyaring**, ngambil cuma bagian gaya yang
sejalan sama perpindahan. Komponen yang tegak lurus? Dibuang, karena nggak nyumbang
perpindahan ke arahnya.

**Satuannya** newton·meter, dan 1 N·m kita kasih nama sendiri: **1 joule (J)**. Jadi 1 J =
gaya 1 N yang memindahkan benda 1 m searah gaya itu.

Sekarang yang asyik — **tanda usaha langsung kebaca dari θ**, tanpa hitung angka:

| θ | cos θ | Usaha | Artinya |
|---|---|---|---|
| 0° | +1 | positif **maksimum** | gaya searah gerak, full membantu (dorong kereta lurus) |
| antara 0°–90° | + (0..1) | positif sebagian | gaya miring, cuma sebagian membantu (tarik koper) |
| 90° | 0 | **nol** | gaya tegak lurus gerak (gaya angkat tas saat jalan datar) |
| antara 90°–180° | − | negatif | gaya melawan gerak, mengerem |
| 180° | −1 | negatif **maksimum** | gaya lawan arah penuh (gesekan murni) |

Perhatikan baris θ = 90°: kamu jinjing tas berat sambil jalan mendatar. Gaya angkatmu ke
**atas**, kopernya pindah ke **depan** — tegak lurus. cos 90° = 0, jadi usaha pada tas =
**nol**, walau lenganmu pegel. Aneh? Iya. Tapi konsisten sama definisi: nggak ada komponen
gaya di arah gerak.

Dan baris negatif itu makna fisisnya penting: usaha negatif = gaya **mengambil** energi dari
benda (mengerem). Usaha positif = gaya **memberi** energi (mempercepat). Ini bekal kita ke
teorema usaha-energi nanti.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah peti ditarik gaya 80 N membentuk sudut 30° terhadap lantai
mendatar, dan berpindah 5 m searah lantai. Hitung usaha gaya itu. (cos 30° ≈ 0,87)

*Pembahasan:*
Langsung pakai W = F·s·cos θ.
W = 80 · 5 · cos 30° = 80 · 5 · 0,87 = **348 J**.
Positif, karena θ = 30° < 90° (ada komponen gaya searah gerak). Selesai — tinggal colok
rumus.

**Contoh 2 — Menengah.** Balok 2 kg didorong gaya mendatar 12 N sejauh 4 m di lantai kasar.
Gesekan yang melawan = 5 N. Hitung (a) usaha gaya dorong, (b) usaha gesekan, (c) usaha
**total** pada balok. (g tidak dibutuhkan di sini)

*Pembahasan:*
Ada dua gaya yang nyumbang usaha. Hitung satu-satu, lalu jumlahkan (perhatikan tanda!).
(a) Dorong searah gerak, θ = 0°: W_dorong = 12 · 4 · cos 0° = 12 · 4 · 1 = **+48 J**.
(b) Gesek selalu lawan arah gerak, θ = 180°: W_gesek = 5 · 4 · cos 180° = 5 · 4 · (−1) =
**−20 J**.
(c) Usaha total = jumlah aljabar semua usaha:
W_total = (+48) + (−20) = **+28 J**.
Tanda positif berarti secara bersih balok dapat tambahan energi → dia makin cepat. (Berat
dan gaya normal? Keduanya tegak lurus gerak, θ = 90°, jadi usahanya 0 — nggak ikut dihitung.)

**Contoh 3 — Menantang (HOTS).** Kamu menurunkan kardus 10 kg pelan-pelan (kecepatan
tetap) dari ketinggian dengan menahannya, sehingga kardus turun 1,5 m. Berapa usaha yang
**kamu** lakukan pada kardus? (g = 10 m/s²)

*Pembahasan:*
Hati-hati — ini jebakan tanda. "Pelan-pelan, kecepatan tetap" artinya gaya tahanmu pas
mengimbangi berat: F_tahan = m·g = 10 · 10 = 100 N, arahnya **ke atas**.
Tapi kardus **turun** (perpindahan ke bawah). Jadi gaya tahanmu **berlawanan** arah
perpindahan → θ = 180°.
W_kamu = 100 · 1,5 · cos 180° = 100 · 1,5 · (−1) = **−150 J**.
Usahamu **negatif**: kamu justru **menyerap** energi dari kardus (kalau nggak, dia bakal
makin cepat jatuh). Banyak yang refleks jawab +150 J karena "kan ngangkat" — padahal
geraknya ke bawah. Selalu cek arah gaya **vs** arah perpindahan, bukan arah gaya doang.

## Miskonsepsi Umum

- ❌ "Capek = melakukan usaha besar." → ✅ Usaha fisika butuh **perpindahan**. Dorong tembok
  10 menit sampai basah keringat, s = 0, maka W = 0. Capekmu itu kerja internal ototmu
  (kontraksi bolak-balik), bukan usaha yang dipindah ke tembok.
- ❌ "Ngangkat tas sambil jalan datar = melakukan usaha pada tas." → ✅ Gaya angkat ke
  **atas**, perpindahan ke **depan** → θ = 90°, cos 90° = 0, jadi usaha pada tas = **nol**.
  Yang bikin pegel cuma menahan beban, bukan memindahkannya searah gaya.
- ❌ "Usaha selalu positif, namanya juga 'bekerja'." → ✅ Usaha bisa **negatif** kalau gaya
  melawan gerak (gesek, gaya tahan saat menurunkan benda). Negatif = gaya menyerap energi /
  mengerem, bukan berarti "salah".
- ❌ "Kalau ada banyak gaya, pakai gaya yang paling besar saja." → ✅ Usaha total = **jumlah
  aljabar** usaha tiap gaya (lengkap dengan tanda + dan −). Gaya yang tegak lurus gerak
  (berat, normal saat jalan datar) menyumbang 0 dan boleh dilewati — tapi yang melawan harus
  ikut dengan tanda minus.

## Koneksi & Aplikasi

- **Pintu masuk ke energi:** usaha adalah cara energi **berpindah**. Begitu kamu paham
  W = F·s·cos θ, bagian berikutnya (energi kinetik & teorema usaha-energi) tinggal lanjut:
  usaha total = perubahan energi kinetik, W_total = ΔEk. Contoh 2 yang W_total = +28 J tadi
  artinya Ek balok nambah 28 J.
- **Nyambung ke gaya & komponen vektor:** trik "pecah gaya jadi komponen searah dan tegak
  lurus" di sini sama persis dengan yang kamu pakai di bab vektor dan bidang miring. Skill
  yang sama, konteks beda.
- **Dunia nyata:** mesin derek menghitung usaha buat angkat peti kontainer; eskalator
  melakukan usaha melawan gravitasi pada penumpang; rem mobil sengaja melakukan usaha
  **negatif** (gesekan) buat menyerap energi gerak jadi panas. Semua bermuara ke rumus
  sederhana ini.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Gaya 50 N searah gerak memindahkan benda sejauh 8 m. Berapa usahanya?
2. Anak menarik mobil mainan dengan tali bersudut 60° terhadap lantai, gaya 20 N, mainan
   maju 3 m mendatar. Hitung usaha gaya tarik. (cos 60° = 0,5)
3. Sebuah kotak meluncur 6 m di lantai; gesekan 4 N melawan gerak. Berapa usaha gesekan?
4. Balok didorong mendatar 30 N sejauh 10 m, dengan gesekan 12 N. Hitung usaha total pada
   balok.
5. (HOTS) Petugas menahan lift turun pelan dengan kecepatan tetap; gaya tahan kabel 8000 N
   ke atas saat lift turun 5 m. Berapa usaha kabel pada lift, dan apa makna tandanya?

## Kunci Jawaban

1. θ = 0° → W = 50 · 8 · 1 = **400 J**.
2. W = 20 · 3 · cos 60° = 20 · 3 · 0,5 = **30 J** (positif).
3. θ = 180° → W = 4 · 6 · (−1) = **−24 J**.
4. W_dorong = 30 · 10 = +300 J; W_gesek = 12 · 10 · (−1) = −120 J;
   W_total = 300 − 120 = **+180 J**.
5. Gaya kabel ke atas, perpindahan ke bawah → θ = 180°.
   W = 8000 · 5 · (−1) = **−40.000 J**. Negatif: kabel **menyerap** energi gerak lift
   (mengerem) supaya turunnya tetap pelan, bukan menambah kecepatannya.

## Rangkuman

- **Usaha** terjadi hanya kalau ada gaya **dan** perpindahan sekaligus; hilang salah satu →
  W = 0 (ingat dorong tembok).
- **W = F · s · cos θ**, dan cos θ itu **penyaring** yang ngambil cuma komponen gaya searah
  perpindahan (F·cos θ).
- Tanda usaha dibaca dari θ: 0° → positif maks, 90° → nol, 180° → negatif maks. Positif =
  memberi energi, negatif = menyerap/mengerem.
- Banyak gaya? Usaha total = **jumlah aljabar** (dengan tanda) usaha tiap gaya; gaya tegak
  lurus gerak menyumbang 0.
- Satuan usaha: **joule (J)**, dengan 1 J = 1 N·m.
