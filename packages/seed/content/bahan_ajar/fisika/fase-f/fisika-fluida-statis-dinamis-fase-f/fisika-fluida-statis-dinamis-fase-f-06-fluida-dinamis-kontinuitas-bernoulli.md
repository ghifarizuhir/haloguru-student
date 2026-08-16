---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 6
part_title: Fluida Dinamis — Debit, Kontinuitas, dan Hukum Bernoulli
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 6: Fluida Dinamis — Debit, Kontinuitas, dan Hukum Bernoulli"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Fluida Dinamis — Debit, Kontinuitas, dan Hukum Bernoulli

## Tujuan Bagian

Sampai sini kamu sudah jago soal fluida yang diam. Sekarang kita buat airnya **mengalir** —
dan justru di sinilah fisikanya jadi seru. Setelah bagian ini kamu bakal bisa:
- Mengerti **kenapa** air yang masuk pipa harus sama banyaknya dengan air yang keluar — dan apa konsekuensinya buat kecepatan.
- Menurunkan sendiri persamaan Bernoulli dari ide **kekekalan energi**, bukan sekadar hafal tiga suku.
- Menjawab teka-teki klasik: "kok aliran cepat malah tekanannya kecil?"
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan yang paling sering bikin salah.

## Konsep Mendalam: Dari Air Tak Hilang ke Energi Tak Hilang

Kita pakai dua "aturan main" sederhana untuk fluida ideal (tak termampatkan, tanpa gesekan,
alirannya tunak). Aturan pertama soal **materi yang kekal**, aturan kedua soal **energi yang kekal**. Yuk bedah satu-satu.

### 1. Kontinuitas — karena air tidak bisa ngilang

Bayangkan pipa yang menyempit di tengah. Air masuk dari kiri, keluar di kanan. Pertanyaannya:
dalam 1 detik, kalau 6 liter masuk dari kiri, berapa liter keluar di kanan? **Harus 6 liter juga.**
Kenapa? Karena air tak bisa hilang dan tak bisa numpuk di dalam pipa (tak termampatkan). Volume
masuk = volume keluar. Itu saja idenya.

Sekarang kita ubah jadi rumus. Volume yang lewat satu penampang per detik kita sebut **debit (Q)**.
Dalam waktu t, air bergerak sejauh v·t, jadi volumenya V = A·(v·t). Bagi t:

> **Q = V / t = A · v** — satuan m³/s

Karena debit masuk = debit keluar di pipa yang sama:

> **A₁ · v₁ = A₂ · v₂**

Nah perhatikan baik-baik konsekuensinya. A·v itu **tetap**, jadi kalau A mengecil, v **harus** membesar
supaya hasil kalinya sama. Penampang sempit → aliran kencang. Penampang lebar → aliran pelan.

**Analogi selang:** waktu kamu pencet ujung selang, lubangnya jadi kecil (A kecil), dan air langsung
nyembur jauh (v besar). Debitnya — banyaknya air per detik — sebenarnya sama saja; yang berubah cuma
kecepatannya. Masuk akal kan?

### 2. Bernoulli — kekekalan energi yang disusun ulang

Sekarang aturan kedua, dan ini intinya bab ini. Bernoulli itu **bukan rumus baru dari langit** —
dia cuma hukum kekekalan energi yang ditulis untuk segumpal fluida yang mengalir.

Coba pikirkan: setiap "paket" fluida bergerak punya tiga jenis "tabungan" energi (kita hitung per
satuan volume, biar rapi):
- **Tekanan P** — energi yang didorong fluida di belakangnya. Satuannya Pa = J/m³, jadi P memang energi per volume.
- **Energi kinetik per volume = ½·ρ·v²** — karena energi kinetik ½mv², dan massa per volume itu ρ.
- **Energi potensial per volume = ρ·g·h** — sama, dari mgh dibagi volume.

Karena tidak ada gesekan (fluida ideal), total energi paket itu **tidak berubah** sepanjang aliran:

> **P + ½·ρ·v² + ρ·g·h = konstan**

Atau bandingkan dua titik di sepanjang pipa:

> **P₁ + ½·ρ·v₁² + ρ·g·h₁ = P₂ + ½·ρ·v₂² + ρ·g·h₂**

**Yuk maknai, bukan cuma hafal.** Total selalu tetap. Jadi kalau satu suku naik, suku lain harus turun
buat ngimbangin. Inilah jawaban teka-teki tadi: kalau pipa mendatar (h sama), dan di bagian sempit
v naik (kontinuitas!), maka ½·ρ·v² naik — supaya total tetap, **P harus turun**.

> **Inti yang harus nempel di kepala (untuk ketinggian sama):**
> **aliran cepat → tekanan kecil; aliran lambat → tekanan besar.**

Kelihatannya melawan akal sehat — biasanya kita kira "kencang = nekan kuat". Tapi ingat, energinya
dipakai untuk **ngebut**, jadi sisa untuk **menekan dinding** jadi berkurang. Bukan sihir, cuma
energi yang pindah pos.

## Contoh Bertingkat

**Contoh 1 — Mudah (kontinuitas saja).** Air mengalir di pipa berpenampang 10 cm² dengan laju 3 m/s,
lalu masuk ke bagian sempit seluas 2 cm². Berapa kecepatan air di bagian sempit? Berapa debitnya?

*Pembahasan:*
Debit dulu (boleh pakai penampang mana saja, hasilnya sama): Q = A₁·v₁ = 10 cm² · 3 m/s.
Rapikan satuan: 10 cm² = 10×10⁻⁴ m² = 0,001 m², jadi Q = 0,001 · 3 = **0,003 m³/s** (3 liter/s).
Kecepatan di bagian sempit: A₁·v₁ = A₂·v₂ → v₂ = (10 · 3) / 2 = **15 m/s**.
Penampangnya menyempit 5×, jadi airnya 5× lebih cepat. Pas.

**Contoh 2 — Menengah (Bernoulli mendatar).** Pipa mendatar (h₁ = h₂). Di titik 1: v₁ = 2 m/s,
tekanan P₁ = 200.000 Pa. Di titik 2 yang lebih sempit, v₂ = 6 m/s. Hitung P₂ (ρ = 1000 kg/m³).

*Pembahasan:*
Karena mendatar, suku ρ·g·h sama di kedua sisi dan saling coret. Sisanya:
P₁ + ½·ρ·v₁² = P₂ + ½·ρ·v₂²
Susun untuk P₂:
P₂ = P₁ + ½·ρ·(v₁² − v₂²) = 200.000 + ½·1000·(2² − 6²)
P₂ = 200.000 + 500·(4 − 36) = 200.000 + 500·(−32) = 200.000 − 16.000 = **184.000 Pa**.
Di bagian sempit alirannya lebih cepat, jadi tekanannya **turun** — persis kata Bernoulli.

**Contoh 3 — Menantang (HOTS, gabung dua asas + ketinggian).** Air keluar dari keran besar lewat pipa
yang turun. Titik A di atas: A_A = 8 cm², v_A = 1 m/s, P_A = 150.000 Pa, ketinggian h_A = 5 m.
Titik B di bawah dan menyempit: A_B = 2 cm², h_B = 0. Berapa tekanan di B? (ρ = 1000, g = 10)

*Pembahasan:*
Langkah 1 — cari v_B dari kontinuitas dulu (jangan loncat ke Bernoulli sebelum tahu kecepatan!):
A_A·v_A = A_B·v_B → v_B = (8·1)/2 = **4 m/s**.
Langkah 2 — Bernoulli penuh, jangan buang suku ρgh karena ketinggian beda:
P_A + ½ρv_A² + ρg·h_A = P_B + ½ρv_B² + ρg·h_B
150.000 + ½·1000·1² + 1000·10·5 = P_B + ½·1000·4² + 0
150.000 + 500 + 50.000 = P_B + 8.000
200.500 = P_B + 8.000 → **P_B = 192.500 Pa**.
Perhatikan: turun ketinggian **menaikkan** tekanan (suku ρgh berpindah ke P), tapi pengencangan aliran
**menurunkan**nya — dua efek bersaing, dan kamu harus hitung dua-duanya. Itu inti HOTS-nya.

## Miskonsepsi Umum

- ❌ "Aliran cepat itu tekanannya besar, kan dia nyodok kuat." → ✅ Justru kebalikannya untuk ketinggian
  sama. Energi total tetap; kalau dipakai buat ngebut (½ρv² naik), jatah untuk menekan dinding (P) **turun**.
- ❌ "Debit beda di tiap penampang karena pipanya menyempit." → ✅ Debit Q = A·v justru **sama** di semua
  penampang (itulah kontinuitas). Yang berubah cuma pembagian antara A dan v.
- ❌ "Kalau pipanya naik/turun, suku ρgh boleh diabaikan biar gampang." → ✅ Cuma boleh dicoret kalau
  h₁ = h₂ (mendatar). Begitu ada beda tinggi, ρgh wajib ikut — sering jadi sumber salah di soal.
- ❌ "Bernoulli berlaku untuk semua fluida nyata." → ✅ Syaratnya fluida **ideal**: tak termampatkan,
  tanpa gesekan, aliran tunak. Untuk oli kental atau aliran turbulen, ada koreksi gesekan yang bikin energi berkurang.

## Koneksi & Aplikasi

- **Nyambung ke tekanan hidrostatis (bagian sebelumnya):** kalau fluidanya **diam** (v = 0 di mana-mana),
  Bernoulli langsung menyusut jadi P + ρgh = konstan — itu persis rumus tekanan hidrostatis. Jadi
  hidrostatis cuma kasus khusus Bernoulli saat tidak ada yang mengalir. Rapi, kan?
- **Gaya angkat sayap pesawat:** sisi atas sayap lebih melengkung, udara di atas mengalir lebih cepat →
  tekanan atas lebih kecil daripada bawah → ada gaya angkat ke atas.
- **Venturimeter & tabung pitot:** mengukur kecepatan/debit fluida dari beda tekanan antara penampang lebar dan sempit.
- **Sehari-hari:** atap seng terangkat saat angin kencang (angin cepat di atas menurunkan tekanan luar,
  udara dalam mendorong atap), penyemprot parfum/cat, dan tirai kamar mandi yang "nyedot" ke dalam saat shower nyala.

## Latihan Mandiri

Kerjakan sendiri dulu, baru intip kunci ya.

1. Air mengalir di pipa 12 cm² dengan laju 2 m/s lalu menuju penampang 3 cm². Hitung debit (m³/s) dan kecepatan di penampang sempit.
2. Pipa mendatar: titik 1 punya v₁ = 3 m/s dan P₁ = 180.000 Pa; titik 2 lebih lebar sehingga v₂ = 1 m/s. Hitung P₂ (ρ = 1000).
3. Jelaskan dengan kalimatmu sendiri kenapa di pipa mendatar bagian yang **lebih lebar** justru bertekanan **lebih besar**.
4. (HOTS) Air turun dari titik P (h = 4 m, v = 2 m/s, A = 6 cm², tekanan 160.000 Pa) ke titik Q (h = 0, A = 2 cm²). Hitung v_Q lalu P_Q. (ρ = 1000, g = 10)

### Kunci Jawaban

1. Q = A₁·v₁ = 12×10⁻⁴ · 2 = **2,4×10⁻³ m³/s**; v₂ = (12·2)/3 = **8 m/s**.
2. P₂ = P₁ + ½ρ(v₁² − v₂²) = 180.000 + 500·(9 − 1) = 180.000 + 4.000 = **184.000 Pa**.
3. Di bagian lebar, v kecil (kontinuitas), jadi ½ρv² kecil. Karena total energi tetap dan h sama, sisa untuk tekanan P jadi besar → tekanan lebih tinggi.
4. v_Q dari kontinuitas: (6·2)/2 = **6 m/s**. Bernoulli: 160.000 + ½·1000·2² + 1000·10·4 = P_Q + ½·1000·6². → 160.000 + 2.000 + 40.000 = P_Q + 18.000 → 202.000 = P_Q + 18.000 → **P_Q = 184.000 Pa**.

## Rangkuman

- **Debit Q = A·v** (m³/s) adalah volume fluida yang melewati penampang per detik.
- **Kontinuitas A₁·v₁ = A₂·v₂** lahir dari "air tak hilang": penampang sempit → aliran cepat, dan sebaliknya.
- **Bernoulli P + ½ρv² + ρgh = konstan** hanyalah kekekalan energi per satuan volume untuk fluida ideal.
- Untuk ketinggian sama: **aliran cepat → tekanan rendah** — kunci gaya angkat pesawat dan venturimeter.
- Coret suku ρgh **hanya** kalau h₁ = h₂; begitu ada beda tinggi, hitung kontinuitas dulu untuk v, baru Bernoulli penuh.
