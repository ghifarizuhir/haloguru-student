---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 3
part_title: Hukum II Newton untuk Rotasi
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 3: Hukum II Newton untuk Rotasi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---
# Hukum II Newton untuk Rotasi

## Tujuan Bagian

Di bagian ini kita kupas tuntas "kembaran rotasi" dari ΣF = m·a. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** Στ = I·α bentuknya mirip banget dengan Hukum II Newton biasa — bukan cuma hafal tabelnya.
- Menurunkan sendiri Στ = I·α dari gaya yang bekerja di satu titik massa.
- Menggabungkan rotasi dengan gerak lurus (kasus katrol bermassa) sampai soal HOTS.
- Lolos dari jebakan paling klasik: nganggap katrol nggak punya massa, atau salah pasang torsi.

## Konsep Mendalam: Dari Mana Στ = I·α Datang?

Di ringkasan tadi kamu lihat tabel rapi: gaya ganti torsi, massa ganti momen inersia, percepatan ganti percepatan sudut. Cantik. Tapi pertanyaan yang jarang dijawab: **kenapa** polanya bisa pas banget kayak gitu? Apakah cuma kebetulan rumusnya kembar, atau ada alasannya?

Yuk turunkan sendiri dari nol. Bayangkan satu titik massa kecil m, diikat tali, lagi muter mengelilingi poros dengan jari-jari R. Kita kasih gaya F yang **menyinggung lingkaran** (tegak lurus jari-jari) — gaya inilah yang bikin dia tambah ngebut muter.

Untuk titik massa ini, Hukum II Newton biasa tetap berlaku di arah singgung:

F = m·a

Tapi a di sini adalah percepatan **linear** di tepi. Kamu sudah tahu hubungannya dengan percepatan sudut: a = α·R. Substitusikan:

F = m·(α·R)

Nah sekarang trik kuncinya: **kalikan kedua ruas dengan R**. Kenapa R? Karena kita pengen ngomongin torsi, dan torsi = gaya × lengan = F·R.

F·R = m·α·R·R = m·R²·α

Ruas kiri F·R itu nggak lain adalah **torsi τ**. Dan ruas kanan, m·R², itu persis definisi **momen inersia** satu titik massa, I = m·R². Jadi:

τ = I·α

Itu dia! Στ = I·α **bukan** rumus baru yang turun dari langit — dia cuma ΣF = m·a yang dikali R di kedua sisi, lalu dibungkus ulang pakai bahasa rotasi. Untuk benda nyata (bukan satu titik), tinggal jumlahkan semua titik massanya, dan I = Σm·R² jadi momen inersia totalnya. Polanya kembar karena memang **akarnya sama**.

**Makna fisisnya.** Coba rasakan tiap besaran:
- **Torsi** itu "seberapa kuat kamu memutar". Bukan cuma besar gaya — posisi gaya juga penting. Dorong pintu di dekat engsel vs di gagang: gaya sama, hasil muter beda jauh. Itu efek lengan R.
- **Momen inersia** itu "seberapa malas benda buat berubah putarannya". Makin jauh massa dari poros, makin malas (karena R²-nya gede).
- **α** itu hasilnya: makin gede torsi atau makin kecil I, makin cepat dia tambah ngebut muter.

Satu hal penting soal arah: torsi searah jarum jam dan berlawanan jarum jam itu **lawan tanda**. Kalau ada beberapa torsi, jumlahkan dengan tandanya dulu (Στ) baru bagi I. Salah tanda = jawaban ngawur.

**Perbandingan lengkap besaran translasi dan rotasi:**
| Besaran translasi | Besaran rotasi | Hubungan |
|---|---|---|
| Posisi x | Sudut θ | θ = x/r |
| Kecepatan v | Kecepatan sudut ω | v = ω·r |
| Percepatan a | Percepatan sudut α | a = α·r |
| Massa m | Momen inersia I | I = Σm·r² |
| Gaya F | Torsi τ | τ = F·r·sin θ |
| Hukum II: ΣF = m·a | Hukum II rotasi: Στ = I·α | — |
| Momentum p = m·v | Momentum sudut L = I·ω | — |
| Energi kinetik ½mv² | Energi kinetik rotasi ½Iω² | — |

Tabel ini bukan untuk dihafal, tapi untuk dipahami polanya. Setiap besaran translasi punya kembaran rotasi. Kalau kamu lupa rumus rotasi, ingat saja rumus translasinya lalu ganti m → I, v → ω, F → τ.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Piringan (silinder pejal) massa 4 kg, jari-jari 0,2 m, bebas muter di porosnya. Gaya 6 N ditarik menyinggung tepi, tegak lurus jari-jari. Berapa percepatan sudutnya? (silinder pejal: I = ½·m·R²)

*Pembahasan:*
Cari I dulu: I = ½ · 4 · (0,2)² = ½ · 4 · 0,04 = 0,08 kg·m².
Torsinya gampang, gaya nyinggung di tepi jadi lengannya = R: τ = F·R = 6 · 0,2 = 1,2 N·m.
Tinggal pakai Στ = I·α → α = τ/I = 1,2 / 0,08 = **15 rad/s²**.
Artinya tiap detik kecepatan putarnya nambah 15 rad/s. Selesai — tinggal masukin rumus.

**Contoh 2 — Menengah.** Sebuah benda massa 2 kg digantung pakai tali yang dililitkan ke katrol silinder pejal (massa 4 kg, jari-jari 0,1 m). Benda dilepas. Berapa percepatan turunnya benda? (g = 10 m/s²)

*Pembahasan:*
Ini soal gabungan: ada gerak **lurus** (benda turun) dan gerak **rotasi** (katrol muter). Kuncinya bikin dua persamaan, lalu sambungkan.

Benda yang turun (gerak lurus, gaya yang narik = berat dikurangi tegangan tali T):
m·g − T = m·a → 2·10 − T = 2·a → 20 − T = 2a … (1)

Katrol yang muter (gerak rotasi, yang muterin cuma tegangan tali T di tepi):
Στ = I·α → T·R = (½·M·R²)·α
Karena tali nggak slip, a = α·R → α = a/R. Substitusi:
T·R = ½·M·R² · (a/R) = ½·M·R·a → coret R: **T = ½·M·a = ½·4·a = 2a** … (2)

Gabungkan (1) dan (2): 20 − 2a = 2a → 20 = 4a → **a = 5 m/s²**.

Perhatikan: kalau katrolnya dianggap **tak bermassa**, kamu akan dapat a = g = 10 m/s². Tapi katrol bermassa "ikut menyedot" sebagian gaya buat memutar dirinya sendiri, jadi bendanya turun lebih lambat. Masuk akal kan?

**Contoh 3 — Menantang (HOTS).** Sebuah bola pejal (I = ⅖·m·R²) menggelinding tanpa slip menuruni bidang miring dengan kemiringan θ. Buktikan percepatan pusatnya a = (5/7)·g·sin θ, dan jelaskan kenapa lebih kecil dari g·sin θ.

*Pembahasan:*
Gaya di sepanjang bidang: yang narik turun = m·g·sin θ, yang nahan = gaya gesek f (gesek inilah yang justru bikin bola **muter**, bukan slip).

Gerak lurus pusat bola: m·g·sin θ − f = m·a … (1)
Gerak rotasi (yang ngasih torsi cuma gesek f, lengannya R): f·R = I·α = (⅖·m·R²)·(a/R)
→ f·R = ⅖·m·R·a → **f = ⅖·m·a** … (2)

Masukkan (2) ke (1): m·g·sin θ − ⅖·m·a = m·a → g·sin θ = a + ⅖·a = (7/5)·a
→ **a = (5/7)·g·sin θ**. Terbukti.

Kenapa lebih kecil dari g·sin θ (kasus benda yang cuma melorot tanpa muter)? Karena sebagian "tenaga dorong" gravitasi nggak dipakai buat mempercepat turun, tapi disisihkan buat **memutar** bola — menambah kecepatan sudutnya. Benda yang massanya lebih terkonsentrasi di tepi (I lebih besar, misal cincin dengan I = m·R²) bakal turun lebih lambat lagi. Itu sebabnya dalam "lomba menggelinding", bola pejal selalu menang lawan cincin walau massanya sama.

## Miskonsepsi Umum

- ❌ "Katrol kan cuma alat bantu, massanya boleh diabaikan." → ✅ Cuma boleh kalau soalnya bilang "katrol ringan/licin". Kalau katrol punya massa, dia punya momen inersia, jadi **tegangan tali di dua sisi katrol berbeda** dan sistemnya bergerak lebih lambat. Mengabaikannya = jawaban salah.
- ❌ "Percepatan sudut α sama dengan percepatan linear a." → ✅ Beda besaran, beda satuan (rad/s² vs m/s²). Hubungannya a = α·R. Mereka cuma sama angkanya kebetulan kalau R = 1 m.
- ❌ "Torsi cuma soal besar gaya, makin besar gaya makin besar torsi." → ✅ Torsi = gaya × **lengan**. Gaya 100 N tepat di poros (lengan 0) menghasilkan torsi nol — nggak muter sama sekali. Posisi dan arah gaya sama pentingnya.
- ❌ "Στ = I·α cuma untuk benda yang lagi muter." → ✅ Berlaku tiap saat ada torsi resultan, termasuk saat benda **mulai** dari diam. α-nya yang menyatakan dia mulai dipercepat berputar, bukan harus sudah muter dulu.

**Ringkasan rumus penting:**
- Torsi: τ = F·r·sin θ (N·m) — gaya × lengan, dengan sin θ jika tidak tegak lurus
- Hukum II rotasi: Στ = I·α — analog dengan ΣF = m·a
- Hubungan linear-sudut: a = α·R, v = ω·R
- Momen inersia: I = Σm·r² (tabel sesuai bentuk)
- Torsi total pada katrol: Στ = T·R (tali) atau juga τ_gesek jika ada
- Percepatan sistem katrol dengan katrol bermassa: a = (m₂−m₁)g / (m₁+m₂+½M)
- Percepatan menggelinding: a = g·sin θ / (1 + I/(m·R²))

**Rumus khusus katrol bermassa:** Untuk katrol silinder pejal massa M, jari-jari R, dengan beban m₁ dan m₂ di kedua sisi: T₁ − T₂ = ½M·a. Karena tali ideal, hubungan a = α·R menghubungkan gerak translasi dan rotasi. Makin besar M, makin besar selisih T₁ dan T₂, dan makin lambat sistem bergerak.

## Koneksi & Aplikasi

- **Nyambung ke momen inersia (Bagian sebelumnya):** Στ = I·α nggak ada gunanya kalau kamu nggak bisa cari I dulu. Makanya pilihan bentuk benda (silinder pejal ½mR², bola pejal ⅖mR², cincin mR²) langsung nentuin hasil α-nya. Dua bab ini satu paket.
- **Nyambung ke energi rotasi (Bagian berikutnya):** percepatan sudut yang kamu dapat di sini bakal nyambung ke energi kinetik rotasi ½·I·ω² nanti.
- **Aplikasi pada mesin dan kendaraan:** Kopling pada mobil menggunakan prinsip torsi untuk menghubungkan dan memutus putaran mesin dari transmisi. Saat pedal kopling ditekan, cakram kopling terlepas, torsi tidak tersalurkan. Saat dilepas, gesekan antara cakram dan flywheel menyalurkan torsi, membuat roda berputar. Pemahaman tentang τ = I·α penting dalam mendesain sistem kopling yang halus.
- **Di dunia nyata:** roda gila (flywheel) di mesin pakai I besar **sengaja** biar putarannya stabil dan susah berubah — meredam guncangan. Sebaliknya, roda sepeda balap dibikin ringan di pelek (I kecil) biar gampang dipercepat saat ngebut. Pesenam yang melipat tubuh (mengecilkan I) otomatis muter lebih cepat — torsi dari gravitasi tetap, I mengecil, α naik.
- **Aplikasi pada elevator dan derek:** Motor listrik pada elevator menggunakan prinsip Στ = I·α. Torsi yang dihasilkan motor harus cukup besar untuk mengatasi torsi beban dan memberikan percepatan sudut yang nyaman pada drum penggulung kabel. Perhitungan yang salah bisa menyebabkan elevator bergerak tersentak-sentak.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Katrol silinder pejal massa 2 kg, jari-jari 0,25 m, diberi torsi total 1 N·m. Berapa percepatan sudutnya?
2. Roda (I = 0,5 kg·m²) yang awalnya diam mencapai 20 rad/s dalam 4 detik. Berapa torsi yang bekerja?
3. Benda 3 kg digantung pada tali yang dililit katrol silinder pejal 6 kg, jari-jari 0,2 m. Cari percepatan benda. (g = 10)
4. (HOTS) Dua silinder identik (massa & jari-jari sama) menggelinding turun dari bidang miring yang sama. Silinder A pejal (I = ½mR²), silinder B berongga/cincin (I = mR²). Mana yang sampai bawah duluan? Jelaskan pakai Στ = I·α.

### Kunci Jawaban

1. α = τ/I, dengan I = ½·2·(0,25)² = 0,0625 kg·m² → α = 1 / 0,0625 = **16 rad/s²**.
2. α = Δω/Δt = 20/4 = 5 rad/s²; τ = I·α = 0,5·5 = **2,5 N·m**.
3. Benda: 30 − T = 3a. Katrol: T = ½·M·a = ½·6·a = 3a. Gabung: 30 − 3a = 3a → 30 = 6a → **a = 5 m/s²**.
4. **Silinder A (pejal) menang.** Pakai a = g·sinθ/(1 + I/mR²): A punya I/mR² = ½ → a = g·sinθ/1,5; B punya I/mR² = 1 → a = g·sinθ/2. Karena penyebut B lebih besar, percepatannya lebih kecil. Massa B lebih terkonsentrasi di tepi (I besar) → lebih "malas" dipercepat berputar → kalah.

## Rangkuman

- **Στ = I·α** adalah Hukum II Newton untuk rotasi: kembaran ΣF = m·a, dan bukan kebetulan — dia turun langsung dari F = m·a yang dikali R di kedua ruas.
- Padanannya: torsi ↔ gaya, momen inersia ↔ massa, percepatan sudut ↔ percepatan linear; penghubung linear–sudut adalah a = α·R.
- Torsi butuh **lengan**: gaya tepat di poros menghasilkan torsi nol. Jumlahkan torsi dengan tanda (searah/berlawanan jarum jam) sebelum bagi I.
- Untuk sistem gabungan (katrol bermassa, benda menggelinding), bikin satu persamaan gerak lurus + satu persamaan rotasi, sambungkan lewat a = α·R.
- Katrol bermassa memperlambat sistem; benda dengan I lebih besar lebih lambat dipercepat berputar — itu sebabnya bola pejal mengalahkan cincin saat menggelinding.
- Rumus umum percepatan benda menggelinding di bidang miring: a = g·sin θ / (1 + I/(m·R²)). Faktor (1 + I/(m·R²)) adalah "faktor kelembaman rotasi" yang selalu > 1, sehingga a < g·sin θ.
