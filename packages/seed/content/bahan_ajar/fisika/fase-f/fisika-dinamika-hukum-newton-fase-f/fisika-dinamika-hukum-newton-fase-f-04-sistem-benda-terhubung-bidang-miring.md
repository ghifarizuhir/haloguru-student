---
source_slug: fisika-dinamika-hukum-newton-fase-f
part: 4
part_title: Sistem Benda Terhubung dan Bidang Miring
label: "Fisika - Dinamika Gerak: Hukum Newton & Gravitasi (Fase F) — Bahan Ajar · Bag. 4: Sistem Benda Terhubung dan Bidang Miring"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Gerak: Hukum Newton dan Gravitasi
difficulty: Sedang
---
# Sistem Benda Terhubung dan Bidang Miring

## Tujuan Bagian

Di bagian ini kita naik level: bukan lagi satu benda di lantai datar, tapi dua benda yang
saling tarik lewat tali, dan benda yang meluncur di permukaan miring. Setelah selesai, kamu
bakal bisa:
- Menjelaskan **kenapa** dua benda yang terhubung tali punya percepatan yang sama besar — dan kenapa tegangan tali bukan sekadar "berat benda".
- Menurunkan sendiri rumus percepatan & tegangan mesin Atwood, bukan cuma nyontek hasil akhir.
- Mengurai berat di bidang miring dan paham kenapa muncul sin θ dan cos θ (bukan dibalik!).
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan klasiknya.

## Konsep Mendalam

### Kenapa percepatannya sama? Karena talinya nggak molor

Coba bayangkan dua benda gantung di kiri-kanan katrol, dihubungkan satu tali. Kalau benda
kiri turun 10 cm, benda kanan **pasti** naik 10 cm — nggak mungkin lebih, nggak mungkin
kurang. Kenapa? Karena talinya kita anggap **tak elastis** (panjangnya tetap). Tali nggak
bisa molor atau memendek, jadi kalau satu ujung "makan" tali, ujung satunya melepas tali
dengan jumlah persis sama.

Nah, kalau perpindahannya selalu sama tiap saat, maka kecepatannya sama, dan percepatannya
juga **sama besar** — cuma arahnya beda (satu turun, satu naik). Ini bukan kebetulan, ini
konsekuensi langsung dari tali yang nggak molor. Ingat baik-baik: **satu sistem terhubung,
satu nilai a.**

Terus, kenapa tegangan tali T sama di kedua ujung? Karena talinya kita anggap **tak
bermassa** dan katrolnya **licin**. Tali tanpa massa artinya ΣF di tali = m·a = 0·a = 0,
jadi gaya tarik di kedua ujung harus seimbang → T-nya sama. Kalau katrolnya kasar atau
talinya berat, cerita berubah — tapi untuk Fase F kita pakai idealisasi ini.

### Menurunkan rumus mesin Atwood

Misal m₁ > m₂, jadi m₁ turun dan m₂ naik. Trik intinya: **tiap benda dianalisis sendiri**
dengan diagram bebasnya, baru digabung lewat fakta "a-nya sama".

Untuk m₁ (ambil arah turun = positif, karena dia memang turun):
- m₁·g − T = m₁·a   ...(1)

Untuk m₂ (ambil arah naik = positif):
- T − m₂·g = m₂·a   ...(2)

Perhatikan T muncul di dua persamaan tapi tandanya berlawanan. Kalau kita **jumlahkan** (1)
dan (2), si T langsung lenyap — ini sebabnya kita tulis dua persamaan, biar tegangan yang
belum diketahui itu hilang sendiri:
- m₁·g − m₂·g = (m₁ + m₂)·a
- **a = (m₁ − m₂)·g / (m₁ + m₂)**

Coba resapi bentuknya: pembilangnya **selisih** berat (m₁ − m₂)·g — itulah "gaya penggerak"
bersih sistem. Penyebutnya **total massa** (m₁ + m₂) — karena yang dipercepat itu kedua
benda sekaligus. Jadi rumus ini sebenarnya cuma ΣF = m·a versi sistem: gaya bersih dibagi
massa total.

Sekarang cari T-nya. Masukkan a ke persamaan (2):
- T = m₂·(g + a)
- **T = 2·m₁·m₂·g / (m₁ + m₂)**

### Cek logika (selalu lakukan ini!)

- Kalau m₁ = m₂ → a = 0. Masuk akal, dua berat sama saling imbang, sistem diam. ✓
- Kalau m₂ = 0 → a = g. Benar, m₁ tinggal jatuh bebas tanpa lawan. ✓
- Tegangan T selalu **di antara** berat m₂·g dan m₁·g. Logis: tali harus lebih kuat dari
  berat benda yang naik (biar bisa angkat), tapi lebih lemah dari berat benda yang turun
  (kalau enggak, yang turun nggak akan bergerak). ✓

### Bidang miring: kenapa sin θ, bukan cos θ?

Ini sumber kebingungan nomor satu. Di bidang miring bersudut θ, berat w = m·g tetap menunjuk
**lurus ke bawah** (gravitasi nggak peduli ada bidang miring atau nggak). Yang kita lakukan
cuma memecah w jadi dua arah yang berguna: **sejajar bidang** (yang bikin meluncur) dan
**tegak lurus bidang** (yang menekan permukaan).

Cara nggak gampang lupa: pikirkan kasus ekstrem. Kalau bidangnya **datar** (θ = 0°), benda
nggak meluncur sama sekali → komponen sejajar harus **nol**. Mana fungsi yang nol di 0°?
**sin 0° = 0.** Jadi komponen sejajar = m·g·sin θ. Sebaliknya pas datar, seluruh berat
menekan lantai → komponen tegak lurus harus penuh = m·g. Mana yang bernilai penuh di 0°?
**cos 0° = 1.** Jadi komponen tegak lurus = m·g·cos θ. Gampang kan, nggak perlu hafal mati.

- Sejajar bidang (menarik turun): **w∥ = m·g·sin θ**
- Tegak lurus bidang (menekan): **w⊥ = m·g·cos θ**

Karena benda nggak menembus bidang, gaya normal mengimbangi komponen tegak lurus:
**N = m·g·cos θ**. Catat: di bidang miring, N **bukan** m·g lagi — ini lebih kecil. Banyak
yang salah di sini waktu menghitung gesekan.

**Bidang licin:** satu-satunya gaya sepanjang bidang cuma w∥, jadi:
- m·g·sin θ = m·a → **a = g·sin θ**

Lihat, massanya **coret**! Berat ringan atau berat, percepatan meluncurnya sama — persis
seperti jatuh bebas. Bidang miring itu cuma "jatuh bebas yang diperlambat" oleh sudut.

**Bidang dengan gesekan kinetis:** muncul gaya gesek f = μk·N = μk·m·g·cos θ yang **melawan
arah gerak**. Kalau benda meluncur turun, gesekan mengarah ke atas bidang:
- m·g·sin θ − μk·m·g·cos θ = m·a → **a = g·(sin θ − μk·cos θ)**

Kalau ternyata sin θ ≤ μk·cos θ, hasilnya a ≤ 0 — artinya benda **nggak meluncur** sama
sekali, ditahan gesekan statis. Jangan dipaksa dapat percepatan negatif; itu sinyal benda
diam.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Dua benda m₁ = 3 kg dan m₂ = 2 kg di mesin Atwood (katrol licin,
g = 10 m/s²). Cari percepatan sistem dan tegangan tali.

*Pembahasan:*
Langsung pakai rumus turunan tadi:
- a = (m₁ − m₂)·g / (m₁ + m₂) = (3 − 2)·10 / (3 + 2) = 10/5 = **2 m/s²**
- T = m₂·(g + a) = 2·(10 + 2) = **24 N**

Cek silang lewat m₁: T = m₁·(g − a) = 3·(10 − 2) = 24 N. ✓ Kalau dua cara ketemu angka
sama, kamu hampir pasti benar.

**Contoh 2 — Menengah.** Balok 3 kg meluncur menuruni bidang miring 37° dengan koefisien
gesek kinetis μk = 0,25. (sin 37° = 0,6; cos 37° = 0,8; g = 10). Cari percepatannya, lalu
berapa gaya gesek yang bekerja?

*Pembahasan:*
- a = g·(sin θ − μk·cos θ) = 10·(0,6 − 0,25·0,8) = 10·(0,6 − 0,2) = 10·0,4 = **4 m/s²**
- Gaya gesek: f = μk·m·g·cos θ = 0,25·3·10·0,8 = **6 N** (mengarah ke atas bidang).

Perhatikan: tanpa gesekan a-nya bakal g·sin θ = 6 m/s². Gesekan "memakan" 2 m/s² dari situ.
Itulah peran μk·cos θ.

**Contoh 3 — Menantang (HOTS).** Balok m₁ = 4 kg ada di atas meja licin, dihubungkan tali
lewat katrol di pinggir meja ke beban gantung m₂ = 2 kg. Sistem dilepas. Cari percepatan
sistem dan tegangan tali. (g = 10)

*Pembahasan:*
Ini gabungan: m₁ bergerak **mendatar** di meja, m₂ bergerak **turun**. Tapi karena terhubung
tali tak molor, a keduanya **sama besar**. Kuncinya: di meja licin, satu-satunya gaya
mendatar pada m₁ adalah T; sedangkan pada m₂ yang menarik turun adalah beratnya dikurangi T.

Diagram bebas tiap benda:
- m₁ (mendatar, arah gerak positif): T = m₁·a   ...(1)
- m₂ (vertikal, arah turun positif): m₂·g − T = m₂·a   ...(2)

Jumlahkan (1) dan (2), T lenyap:
- m₂·g = (m₁ + m₂)·a → a = m₂·g / (m₁ + m₂) = 2·10 / (4 + 2) = 20/6 ≈ **3,33 m/s²**

Tegangan dari (1): T = m₁·a = 4·3,33 = **13,3 N**.

Cek logika: T = 13,3 N lebih kecil dari berat m₂ (20 N). Harus begitu — kalau T = berat m₂,
beban gantung nggak akan bergerak. Karena T < berat, beban turun, dan sistem bergerak. ✓
Pola yang sama berlaku di semua sistem terhubung: **gaya penggerak bersih dibagi total
massa**.

## Miskonsepsi Umum

- ❌ "Tegangan tali = berat benda yang digantung." → ✅ Cuma benar kalau sistemnya **diam**
  (a = 0). Begitu sistem bergerak, T ≠ berat. Pada beban yang **naik** T > beratnya; pada
  beban yang **turun** T < beratnya. Tali yang menarik harus "menang" atau "kalah" tipis dari
  berat supaya ada percepatan.
- ❌ "Komponen berat yang menekan bidang itu m·g·sin θ." → ✅ Kebalik. Yang menekan
  (tegak lurus) adalah **m·g·cos θ**; yang bikin meluncur (sejajar) adalah **m·g·sin θ**.
  Cek lewat bidang datar: θ = 0° harusnya nggak meluncur → pakai sin (sin 0° = 0). ✓
- ❌ "Gaya normal di bidang miring tetap N = m·g." → ✅ Di bidang miring **N = m·g·cos θ**,
  lebih kecil dari m·g. Salah di sini bikin gaya gesek (yang bergantung N) ikut salah.
- ❌ "Benda berat meluncur lebih cepat di bidang licin." → ✅ Di bidang **licin**,
  a = g·sin θ — massa **coret**, jadi semua benda meluncur dengan percepatan sama, persis
  seperti jatuh bebas. Massa baru berpengaruh kalau ada gesekan yang dihitung bersama gaya
  lain.

## Koneksi & Aplikasi

- **Nyambung ke gaya gesek (Bag. sebelumnya):** bidang miring adalah panggung terbaik untuk
  gesekan. Sudut saat benda **tepat mau meluncur** memberi μs = tan θ — ini dipakai mengukur
  koefisien gesek di lab cukup dengan busur derajat.
- **Nyambung ke energi (bab berikutnya):** benda meluncur di bidang miring nanti kamu tinjau
  ulang lewat energi (mgh berubah jadi ½mv²). Dua sudut pandang, satu jawaban — bukti
  Hukum Newton dan kekekalan energi konsisten.
- **Di dunia nyata:** lift dan timbangan bagasi pakai prinsip mesin Atwood (counterweight
  bikin motor kerja ringan). Jalan tanjakan, conveyor pabrik, sampai eskalator — semua soal
  bidang miring: makin curam, makin besar m·g·sin θ yang harus dilawan mesin atau rem.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Mesin Atwood dengan m₁ = 5 kg dan m₂ = 3 kg, katrol licin (g = 10). Cari percepatan dan
   tegangan talinya.
2. Balok 4 kg meluncur di bidang miring licin bersudut 30° (g = 10). Cari percepatannya dan
   gaya normal N.
3. Balok 2 kg di bidang miring 53° dengan μk = 0,5 (sin 53° = 0,8; cos 53° = 0,6; g = 10).
   Cari percepatan meluncurnya.
4. Balok di bidang miring θ = 30° dengan μk = 0,7 (cos 30° ≈ 0,87; g = 10). Apakah balok
   meluncur? Buktikan dengan hitungan.
5. (HOTS) m₁ = 6 kg di meja licin terhubung tali lewat katrol ke beban gantung m₂ = 4 kg
   (g = 10). Cari percepatan dan tegangan tali. Lalu jelaskan kenapa T lebih kecil dari
   berat m₂.

## Kunci Jawaban

1. a = (5 − 3)·10/(5 + 3) = 20/8 = **2,5 m/s²**; T = m₂·(g + a) = 3·(10 + 2,5) = **37,5 N**.
2. a = g·sin 30° = 10·0,5 = **5 m/s²**; N = m·g·cos 30° = 4·10·0,87 ≈ **34,8 N**.
3. a = g·(sin θ − μk·cos θ) = 10·(0,8 − 0,5·0,6) = 10·(0,8 − 0,3) = 10·0,5 = **5 m/s²**.
4. Bandingkan sin θ vs μk·cos θ: sin 30° = 0,5; μk·cos 30° = 0,7·0,87 ≈ 0,61. Karena
   0,5 < 0,61, gaya penahan > gaya pendorong → **balok tidak meluncur** (a ≤ 0, ditahan
   gesekan).
5. a = m₂·g/(m₁ + m₂) = 4·10/(6 + 4) = 40/10 = **4 m/s²**; T = m₁·a = 6·4 = **24 N**.
   T (24 N) < berat m₂ (40 N) karena kalau T = berat, beban gantung setimbang dan diam;
   supaya beban **turun** dipercepat, tali harus menarik lebih lemah dari beratnya.

## Rangkuman

- Benda terhubung tali tak molor → **percepatan sama besar**; tali tak bermassa di katrol
  licin → **tegangan sama** di kedua ujung.
- Mesin Atwood: a = (m₁ − m₂)·g / (m₁ + m₂) (gaya bersih ÷ massa total); T = 2·m₁·m₂·g/(m₁ + m₂).
  Tegangan selalu **di antara** kedua berat.
- Bidang miring: pecah berat jadi **sejajar = m·g·sin θ** (penggerak) dan **tegak lurus =
  m·g·cos θ** (penekan); gaya normal **N = m·g·cos θ**, bukan m·g.
- Licin: a = g·sin θ (massa coret). Dengan gesekan: a = g·(sin θ − μk·cos θ); kalau hasilnya
  ≤ 0, benda diam.
- Resep universal sistem kompleks: **diagram bebas tiap benda → ΣF = m·a per benda →
  gabungkan**, dan tegangan lenyap saat persamaan dijumlahkan.
