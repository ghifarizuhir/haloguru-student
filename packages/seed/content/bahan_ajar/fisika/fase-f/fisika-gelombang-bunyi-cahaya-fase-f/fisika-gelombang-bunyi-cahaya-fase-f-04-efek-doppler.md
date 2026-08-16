---
source_slug: fisika-gelombang-bunyi-cahaya-fase-f
part: 4
part_title: Efek Doppler
label: "Fisika - Gelombang, Bunyi & Cahaya (Fase F) — Bahan Ajar · Bag. 4: Efek Doppler"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Gelombang, Bunyi, dan Cahaya (Optik)
difficulty: Sedang
---
# Efek Doppler

## Tujuan Bagian

Di ringkasan kamu sudah tahu sirine ambulans berubah nada saat mendekat lalu menjauh.
Di bagian ini kita bedah sampai ke akarnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** frekuensi berubah — dari muka gelombang, bukan cuma hafal "mendekat naik".
- Menurunkan sendiri rumus Doppler dan paham **dari mana** tiap tanda ± muncul.
- Menentukan tanda yang benar tanpa nebak, lewat satu kalimat pegangan.
- Lolos dari jebakan yang paling sering bikin teman sekelasmu salah pasang tanda.

## Konsep Mendalam: Dari Mana ± Itu Datang?

Tabel tanda di ringkasan itu enak dipakai, tapi kalau kamu cuma hafal tabelnya, sekali soal
dibalik kamu langsung bingung. Yuk kita bangun rumusnya dari nol, biar tandanya muncul
sendiri dan kamu nggak perlu hafal apa pun.

**Inti masalahnya:** frekuensi itu sebenarnya cuma *"berapa puncak gelombang lewat telingamu
tiap detik"*. Ada dua cara mengubah angka itu — geser sumbernya, atau geser telinganya.
Keduanya beda mekanisme, makanya beda rumus. Kita pisah dulu.

**Kasus 1 — sumber bergerak, pendengar diam.**
Gelombang merambat di udara dengan laju v yang **tetap** (udara nggak peduli siapa yang
bergerak). Dalam satu periode T = 1/f, gelombang menempuh satu panjang gelombang λ = v·T.
Tapi selama waktu T itu, sumbernya sendiri sudah maju sejauh v_s·T ke arah pendengar. Jadi
puncak berikutnya dipancarkan dari posisi yang lebih dekat. Akibatnya panjang gelombang di
depan sumber **mampat**:

λ' = λ − v_s·T = v·T − v_s·T = (v − v_s)·T

Pendengar yang diam menerima gelombang itu dengan laju v, jadi frekuensi yang dia dengar:

f' = v / λ' = v / ((v − v_s)·T) = (v / (v − v_s)) · f

Nah, **tanda minus di penyebut bukan hafalan** — dia muncul karena sumber mendekat memendekkan
λ. Kalau sumber menjauh, λ malah meregang, jadi v_s ganti tanda → penyebut jadi (v + v_s).

**Kasus 2 — pendengar bergerak, sumber diam.**
Di sini λ di udara **nggak berubah** (sumber diam, gelombangnya rapi). Yang berubah: seberapa
cepat telingamu "menabrak" puncak-puncak itu. Kalau kamu diam, kamu disapu puncak dengan laju
v. Kalau kamu lari mendekati sumber dengan laju v_p, kamu dan gelombang saling menyongsong,
jadi laju relatif puncak menabrakmu = v + v_p. Frekuensi yang kamu rasakan:

f' = (v + v_p) / λ = (v + v_p) / (v/f) = ((v + v_p) / v) · f

Lagi-lagi **plus di pembilang bukan hafalan** — itu karena kamu menyongsong gelombang, jadi
ketemunya lebih sering. Menjauh? Kamu "kabur" dari gelombang, laju temunya v − v_p.

**Gabung keduanya** jadi rumus lengkap yang sudah kamu lihat di ringkasan:

> **f' = ((v ± v_p) / (v ∓ v_s)) · f**

Sekarang kamu paham strukturnya: **pendengar urus pembilang, sumber urus penyebut.** Dan satu
kalimat pegangan yang ngalahin semua tabel: *saling mendekat → f' harus NAIK; saling menjauh →
f' harus TURUN.* Pilih tanda yang bikin pecahan bergerak ke arah itu. Pembilang naik = pecahan
naik; penyebut turun = pecahan naik. Itu saja.

> **Kenapa beda?** Sumber bergerak mengubah **panjang gelombang** (fisik, di udara). Pendengar
> bergerak nggak mengubah λ sama sekali — dia cuma mengubah **laju ketemu**. Beda mekanisme,
> makanya kalau v_s = v_p efeknya tetap sedikit beda. Ini yang sering kelewat.

## Contoh Bertingkat

**Contoh 1 — Santai.** Ambulans membunyikan sirine 600 Hz sambil mendekati kamu yang berdiri
diam, lajunya 20 m/s. Cepat rambat bunyi 340 m/s. Berapa frekuensi yang kamu dengar?

*Pembahasan:*
Pendengar diam → v_p = 0. Sumber **mendekat** → harus bikin f' naik → penyebut harus mengecil →
pakai (v − v_s).
f' = (340 / (340 − 20)) · 600 = (340/320) · 600 = 1,0625 · 600 = **637,5 Hz**.
Lebih tinggi dari 600 Hz — cocok sama yang telingamu rasakan. Tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Kamu naik motor 25 m/s **menjauhi** sebuah klakson pabrik yang diam
berbunyi 700 Hz. Bunyi merambat 340 m/s. Frekuensi yang kamu dengar?

*Pembahasan:*
Sekarang yang gerak **pendengar**, sumber diam → main di **pembilang**, v_s = 0.
Kamu **menjauh** → kabur dari gelombang → f' harus turun → pembilang mengecil → pakai (v − v_p).
f' = ((340 − 25) / 340) · 700 = (315/340) · 700 ≈ 0,9265 · 700 ≈ **648,5 Hz**.
Turun dari 700 Hz, sesuai dugaan. Perhatikan: di sini yang berubah cuma seberapa sering kamu
nabrak puncak, λ-nya tetap.

**Contoh 3 — Menantang (HOTS).** Dua kereta saling **mendekat** di rel sejajar. Kereta A
(sumber) membunyikan peluit 500 Hz dan melaju 30 m/s. Kereta B (tempat pendengar) melaju
20 m/s ke arah A. Ada angin bertiup 10 m/s searah gerak A (dari A menuju B). Bunyi di udara
diam 340 m/s. Berapa frekuensi yang didengar penumpang B?

*Pembahasan:*
Jebakannya: **angin mengubah cepat rambat efektif**. Bunyi merambat di udara; kalau udaranya
ikut bergerak, laju bunyi relatif tanah berubah. Angin bertiup dari A ke B (searah rambat
bunyi yang menuju B), jadi bunyi terbantu → v_efektif = 340 + 10 = 350 m/s.
Sekarang pasang Doppler dengan v = 350. Keduanya saling mendekat → f' harus naik → pembilang
plus (pendengar mendekat) dan penyebut minus (sumber mendekat):
f' = ((v + v_p) / (v − v_s)) · f = ((350 + 20) / (350 − 30)) · 500 = (370/320) · 500
= 1,15625 · 500 = **578,1 Hz**.
Jauh lebih tinggi dari 500 Hz — masuk akal, dua-duanya menyongsong **dan** angin mempercepat
bunyi. Kalau kamu lupa angin dan pakai v = 340, hasilnya beda (≈ 580,6 Hz). Selalu benahi v
dulu sebelum pasang ± .

## Miskonsepsi Umum

- ❌ "Kalau sumber dan pendengar sama-sama diam tapi anginnya kencang, ada efek Doppler." →
  ✅ **Tidak ada**. Doppler butuh **gerak relatif** sumber–pendengar. Angin cuma mengubah v
  (cepat rambat), bukan f. Kalau dua-duanya diam, λ dan laju temunya nggak berubah → f' = f.
- ❌ "Sumber gerak dan pendengar gerak itu sama saja, asal lajunya sama hasilnya sama." →
  ✅ **Beda mekanisme, beda hasil.** Sumber gerak mengubah λ (penyebut); pendengar gerak
  mengubah laju temu (pembilang). Coba v_s = v_p = 20: sumber mendekat kasih
  340/320 = 1,0625; pendengar mendekat kasih 360/340 ≈ 1,0588. Mirip, tapi nggak persis sama.
- ❌ "Sumber menjauh berarti bunyinya pelan, makanya frekuensinya turun." →
  ✅ Jangan campur **frekuensi** (tinggi-rendah nada) dengan **amplitudo** (keras-lemah).
  Doppler mengubah **nada**, bukan volume. Bunyi yang menjauh memang lebih lemah, tapi itu
  karena energinya menyebar — beda urusan dengan turunnya frekuensi.
- ❌ "Tinggal hafal: mendekat pakai plus, menjauh pakai minus." → ✅ Berbahaya, karena
  pembilang dan penyebut **kebalikan** efeknya. Sumber mendekat justru pakai **minus** di
  penyebut. Pegang prinsipnya: *mendekat → f' naik*, lalu pilih tanda yang mewujudkan itu.

## Koneksi & Aplikasi

- **Nyambung ke gelombang elektromagnetik:** cahaya juga punya Doppler. Bintang yang menjauh
  bikin cahayanya bergeser ke merah (**redshift**) — frekuensi turun, λ memanjang, persis
  logika "sumber menjauh memanjangkan λ" yang tadi kita turunkan. Dari sinilah kita tahu alam
  semesta mengembang.
- **Radar kecepatan polisi:** gelombang dipantulkan mobil yang bergerak. Mobil jadi "sumber
  bergerak" saat memantul, jadi ada **dua kali** pergeseran Doppler. Selisih frekuensi pancar
  dan terima langsung diterjemahkan jadi kelajuan mobilmu.
- **USG aliran darah:** sel darah merah yang mengalir memantulkan ultrasonik dengan frekuensi
  bergeser. Dokter membaca pergeseran itu untuk tahu seberapa cepat darah mengalir — penyumbatan
  pembuluh langsung kelihatan.
- **Sehari-hari:** balapan MotoGP yang lewat depanmu, klakson mobil di tol, sampai dengung
  nyamuk yang lewat dekat kuping — semuanya Doppler.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya. (Pakai v = 340 m/s kecuali disebut lain.)

1. Sumber diam berbunyi 680 Hz. Kamu lari **mendekatinya** dengan laju 34 m/s. Berapa
   frekuensi yang kamu dengar?
2. Sirine kereta 800 Hz **menjauhi** seorang pengamat diam dengan laju 40 m/s. Berapa
   frekuensi yang didengar pengamat?
3. Mobil A (sumber, 540 Hz) dan mobil B (pendengar) saling **menjauh**. A melaju 20 m/s,
   B melaju 15 m/s berlawanan arah. Berapa frekuensi yang didengar penumpang B?
4. (HOTS) Sebuah sumber 600 Hz bergerak mendekati tebing dengan laju 34 m/s. Bunyi memantul
   dari tebing kembali ke sumber. Berapa frekuensi pantul yang didengar oleh **orang yang
   ikut bergerak bersama sumber**? (Petunjuk: tebing jadi "pendengar" lalu jadi "sumber pantul".)

## Kunci Jawaban

1. Pendengar mendekat → pembilang plus: f' = ((340 + 34)/340) · 680 = (374/340) · 680
   = 1,1 · 680 = **748 Hz**.
2. Sumber menjauh → penyebut plus: f' = (340/(340 + 40)) · 800 = (340/380) · 800
   ≈ 0,8947 · 800 ≈ **715,8 Hz**.
3. Saling menjauh → f' harus turun. Pendengar menjauh (pembilang minus), sumber menjauh
   (penyebut plus): f' = ((340 − 15)/(340 + 20)) · 540 = (325/360) · 540 ≈ 0,9028 · 540
   ≈ **487,5 Hz**.
4. Tahap 1 — sumber mendekati tebing (tebing = pendengar diam): f₁ = (340/(340 − 34)) · 600
   = (340/306) · 600 ≈ 666,7 Hz. Tahap 2 — tebing memantul jadi sumber diam, orangnya
   mendekati tebing (pendengar mendekat, v_p = 34): f₂ = ((340 + 34)/340) · 666,7
   = (374/340) · 666,7 ≈ 1,1 · 666,7 ≈ **733,3 Hz**. Naik dua kali — itulah kenapa pantulan
   terdengar makin tinggi.

## Rangkuman

- Efek Doppler = perubahan **frekuensi yang didengar** akibat **gerak relatif** sumber–pendengar;
  butuh gerak relatif, bukan sekadar ada angin.
- **Sumber bergerak mengubah panjang gelombang** (urus penyebut); **pendengar bergerak mengubah
  laju ketemu puncak** (urus pembilang) — beda mekanisme.
- Rumus: **f' = ((v ± v_p) / (v ∓ v_s)) · f**; tanda bukan hafalan, dia muncul dari λ' = (v ∓ v_s)·T.
- Pegangan emas: *saling mendekat → f' NAIK; saling menjauh → f' TURUN.* Pilih tanda yang
  mewujudkannya.
- Angin mengubah **v** (cepat rambat), bukan f — benahi v dulu baru pasang ± . Doppler mengubah
  **nada**, bukan volume.
