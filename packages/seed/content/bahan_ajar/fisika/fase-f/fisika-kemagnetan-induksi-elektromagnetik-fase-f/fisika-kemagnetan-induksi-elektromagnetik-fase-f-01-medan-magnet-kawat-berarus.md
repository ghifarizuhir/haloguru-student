---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
part: 1
part_title: Medan Magnet di Sekitar Kawat Berarus
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar · Bag. 1: Medan Magnet di Sekitar Kawat Berarus"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Medan Magnet di Sekitar Kawat Berarus

## Tujuan Bagian

Di ringkasan tadi kamu sudah tahu *bahwa* arus listrik bikin medan magnet. Di sini kita bedah
*kenapa* dan *seberapa*. Setelah selesai, kamu bakal bisa:
- Menjelaskan kenapa medan magnet kawat lurus **melingkar**, bukan menyebar lurus seperti
  medan listrik — dan dari mana faktor 2π, 2R, atau n itu muncul.
- Pakai kaidah tangan kanan dengan benar di tiga bentuk: kawat lurus, lingkaran, solenoida —
  termasuk membaca simbol titik (·) dan silang (×).
- Menghitung B dari yang santai sampai soal HOTS dua kawat yang medannya saling tambah/kurang.
- Lolos dari jebakan satuan dan jebakan "menambah B sebagai skalar".

## Konsep Mendalam: Kenapa Medannya Melingkar?

Coba bandingkan dulu dengan yang sudah kamu kenal. Muatan diam bikin **medan listrik** yang
memancar lurus keluar seperti duri landak — menjauh radial. Nah, arus (muatan yang bergerak)
bikin **medan magnet** yang melingkar mengelilingi kawat, seperti lingkaran-lingkaran air yang
muncul saat kamu celupkan jari ke kolam. Kenapa beda? Karena magnet tidak punya "muatan
magnet" tunggal untuk jadi titik awal-akhir garis. Garis medan magnet **selalu tutup** —
membentuk lingkaran — dan satu-satunya pola tertutup yang masuk akal di sekitar kawat lurus
adalah lingkaran konsentris yang memeluk kawat.

**Arahnya — kaidah tangan kanan.** Acungkan ibu jari kanan searah arus I, empat jari yang
menggenggam menunjukkan arah putar B. Gampang kok. Yang sering bikin teman-temanmu pusing
adalah simbol arah keluar/masuk kertas:
- **·** (titik) = arah **keluar** dari kertas, menuju kamu (bayangkan ujung panah mendekat).
- **×** (silang) = arah **masuk** ke kertas (bayangkan ekor panah menjauh).

Kalau arus mengalir ke atas di papan tulis, sisi kiri kawat medannya keluar kertas (·) dan
sisi kanannya masuk kertas (×). Coba praktikkan dengan tangan kananmu sekarang.

**Yuk lihat dari mana rumusnya datang.** Untuk kawat lurus panjang, ambil satu lingkaran khayal
berjari-jari a yang memeluk kawat. Karena medannya seragam besarnya di sepanjang lingkaran itu
(simetri!), "jumlah medan keliling lingkaran" = B × (keliling) = B × 2πa. Hukum Ampère bilang
jumlah ini sebanding dengan arus yang dipeluk: B × 2πa = μ₀ · I. Tinggal bagi:

B = μ₀ · I / (2π · a)

Itulah asal **2π** — ia keliling lingkaran tempat kita "mengukur". Makin jauh (a besar),
medan dibagi keliling yang lebih besar, jadi makin **lemah** — turun seperti 1/a, bukan 1/a².

Konstantanya **permeabilitas ruang hampa**:

μ₀ = 4π × 10⁻⁷ T·m/A

Untuk **kawat melingkar** berjari-jari R, N lilitan, di pusatnya: setiap potong kawat
menyumbang medan ke pusat, dan karena pusat jaraknya R dari semua sisi, sumbangannya menumpuk
rapi jadi

B = μ₀ · N · I / (2R)

Perhatikan: di sini pembaginya **2R**, bukan 2πa — beda geometri, beda rumus. Jangan ketuker.

Untuk **solenoida** (kumparan panjang, n lilitan per meter), medan di dalamnya seragam dan
kuat karena lingkaran-lingkaran medan dari tiap lilitan saling memperkuat di sumbu dan saling
meniadakan di luar:

B = μ₀ · n · I

Perhatikan B solenoida **tidak bergantung jari-jari** — selama panjang ≫ diameter. Itu sebabnya
solenoida jadi elektromagnet andalan: nyala-mati lewat saklar, kuat, dan medannya rata.

> **Catatan n vs N:** di solenoida, n = N/L (lilitan **per meter**), sedangkan di kawat
> melingkar N itu jumlah lilitan total. Salah baca dua huruf ini = salah jawaban.

## Contoh Bertingkat

**Contoh 1 — Santai.** Kawat lurus panjang dialiri arus 5 A. Berapa B pada jarak 10 cm dari
kawat? (μ₀ = 4π × 10⁻⁷)

*Pembahasan:*
Ubah satuan dulu — ini langkah yang paling sering kelupaan: a = 10 cm = 0,1 m.
B = μ₀ · I / (2π · a) = (4π × 10⁻⁷ · 5) / (2π · 0,1).
Faktor π di atas-bawah saling coret: = (4 × 5 × 10⁻⁷) / (2 × 0,1) = (20 × 10⁻⁷) / 0,2.
B = 100 × 10⁻⁷ = **1 × 10⁻⁵ T**. Selesai. Perhatikan π hilang sendiri — manis kan.

**Contoh 2 — Mulai mikir.** Sebuah kumparan datar 50 lilitan berjari-jari 4 cm dialiri arus
2 A. Berapa B di pusatnya? (μ₀ = 4π × 10⁻⁷)

*Pembahasan:*
Ini bentuk **lingkaran**, jadi pakai B = μ₀ · N · I / (2R), bukan rumus kawat lurus.
R = 4 cm = 0,04 m, N = 50, I = 2.
B = (4π × 10⁻⁷ · 50 · 2) / (2 · 0,04) = (400π × 10⁻⁷) / 0,08.
B = 5000π × 10⁻⁷ = 5π × 10⁻⁴ ≈ 3,14 · 5 × 10⁻⁴ ≈ **1,57 × 10⁻³ T**.
Bandingkan dengan Contoh 1 — jauh lebih kuat, karena 50 lilitan menumpuk medannya.

**Contoh 3 — Menantang (HOTS).** Dua kawat lurus sejajar berjarak 20 cm. Kawat kiri dialiri
4 A ke atas, kawat kanan 6 A. Cari B di titik **tepat di tengah** keduanya (10 cm dari
masing-masing) untuk dua kasus: (a) arus kanan juga ke atas (searah), (b) arus kanan ke bawah
(berlawanan). (μ₀ = 4π × 10⁻⁷)

*Pembahasan:*
Hitung dulu besar tiap medan di titik tengah, a = 0,1 m:
B_kiri = (4π × 10⁻⁷ · 4)/(2π · 0,1) = 8 × 10⁻⁶ T = 0,8 × 10⁻⁵ T.
B_kanan = (4π × 10⁻⁷ · 6)/(2π · 0,1) = 12 × 10⁻⁶ T = 1,2 × 10⁻⁵ T.
Sekarang **arahnya** — ini inti soalnya. Pakai tangan kanan di titik tengah:
(a) **Searah (dua-duanya ke atas):** kawat kiri bikin medan **masuk** kertas (×) di titik
tengah, kawat kanan bikin medan **keluar** kertas (·) di titik tengah. Arah berlawanan, jadi
**dikurang**: B = 1,2 − 0,8 = **0,4 × 10⁻⁵ T = 4 × 10⁻⁶ T**, arah keluar kertas (ikut yang
lebih besar).
(b) **Berlawanan (kanan ke bawah):** sekarang kawat kanan ke bawah → di titik tengah medannya
 jadi **masuk** kertas (×), sama dengan kawat kiri. Searah, jadi **dijumlah**: B = 0,8 + 1,2 =
**2 × 10⁻⁵ T**, arah masuk kertas.
Pelajarannya: B itu vektor — kamu wajib cek arah dulu sebelum tambah/kurang. Jangan asal jumlah.

## Miskonsepsi Umum

- ❌ "Dua kawat, tinggal jumlahkan B-nya jadi B_total = B₁ + B₂." → ✅ B itu **vektor**.
  Jumlahkan hanya kalau arahnya sama; kalau berlawanan justru dikurang; kalau menyiku, pakai
  Pythagoras. Cek arah pakai tangan kanan **dulu**, hitung belakangan.
- ❌ "Medan magnet kawat lemah seperti gravitasi, turun 1/a²." → ✅ Untuk kawat lurus B turun
  **1/a** (linear terhadap 1/jarak), bukan 1/a². Jarak dua kali lipat → medan setengah, bukan
  seperempat.
- ❌ "Rumus B = μ₀nI butuh jari-jari solenoidanya." → ✅ Tidak. B di dalam solenoida panjang
  **tidak bergantung jari-jari** — hanya arus dan kerapatan lilitan n = N/L. Yang penting
  solenoidanya panjang dibanding diameter.
- ❌ "n dan N itu sama saja, jumlah lilitan." → ✅ Beda. N = jumlah lilitan **total**
  (dipakai di rumus lingkaran), n = lilitan **per meter** = N/L (dipakai di solenoida). Salah
  pilih huruf = salah rumus.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** kawat berarus *menghasilkan* B; nanti kamu lihat
  kebalikannya — kawat berarus yang *diletakkan* di dalam B akan mengalami **gaya Lorentz**
  (F = BIL). Dua kawat sejajar di Contoh 3 tadi sebenarnya saling tarik (kalau searah) atau
  tolak (kalau berlawanan) gara-gara gaya ini — itulah definisi resmi 1 ampere.
- **Sehari-hari:** bel listrik, kunci pintu elektrik, dan relay mobil semua pakai
  **solenoida** sebagai elektromagnet nyala-mati. Speaker dan motor listrik pun berawal dari
  medan kawat berarus ini.
- **Teknologi besar:** MRI di rumah sakit memakai solenoida superkonduktor raksasa untuk B
  yang sangat kuat dan seragam — persis prinsip B = μ₀nI, tinggal n dan I dibikin ekstrem.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya. (μ₀ = 4π × 10⁻⁷ T·m/A di semua soal)

1. Kawat lurus panjang dialiri 10 A. Berapa B pada jarak 5 cm?
2. Solenoida panjang 25 cm berisi 500 lilitan dialiri arus 3 A. Berapa B di dalamnya?
3. Pada jarak berapa dari kawat berarus 8 A medannya bernilai 2 × 10⁻⁵ T?
4. (HOTS) Dua kawat sejajar berjarak 8 cm, masing-masing 3 A dengan arah **berlawanan**.
   Cari B di titik tengah (4 cm dari tiap kawat). Searah/berlawananah dua medannya di situ?

### Kunci Jawaban

1. B = (4π × 10⁻⁷ · 10)/(2π · 0,05) = (40 × 10⁻⁷)/0,1 = **4 × 10⁻⁵ T**.
2. n = N/L = 500/0,25 = 2000 lilitan/m. B = μ₀nI = 4π × 10⁻⁷ · 2000 · 3 =
   24000π × 10⁻⁷ ≈ **7,54 × 10⁻³ T**.
3. Dari B = μ₀I/(2πa) → a = μ₀I/(2πB) = (4π × 10⁻⁷ · 8)/(2π · 2 × 10⁻⁵) =
   (16 × 10⁻⁷)/(2 × 10⁻⁵) = **0,08 m = 8 cm**.
4. Tiap medan: B = (4π × 10⁻⁷ · 3)/(2π · 0,04) = (6 × 10⁻⁷)/0,04 = 1,5 × 10⁻⁵ T. Karena arus
   berlawanan, di titik tengah kedua medan **searah** (sama-sama masuk atau sama-sama keluar
   kertas) → **dijumlah**: B = 2 × 1,5 × 10⁻⁵ = **3 × 10⁻⁵ T**.

## Rangkuman

- Arus bikin medan magnet yang **melingkar** memeluk kawat (garis B selalu tutup), arah lewat
  **kaidah tangan kanan**; · = keluar kertas, × = masuk kertas.
- Tiga rumus, tiga geometri: lurus B = μ₀I/(2πa), lingkaran B = μ₀NI/(2R), solenoida
  B = μ₀nI dengan n = N/L. Jangan ketuker pembaginya.
- Kawat lurus: B turun **1/a** (bukan 1/a²); solenoida: B **tak bergantung jari-jari**.
- B adalah **vektor** — di soal banyak kawat, tentukan arah pakai tangan kanan dulu, baru
  jumlah/kurang/Pythagoras.
- Prinsip ini fondasi elektromagnet, relay, speaker, motor, sampai MRI — dan pintu masuk ke
  gaya Lorentz di bagian berikutnya.
