---
source_slug: fisika-listrik-statis-fase-f
part: 4
part_title: Fluks Listrik dan Hukum Gauss
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar · Bag. 4: Fluks Listrik dan Hukum Gauss"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Fluks Listrik dan Hukum Gauss

## Tujuan Bagian

Di bagian ini kita kupas tuntas fluks listrik dan Hukum Gauss. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** fluks itu cuma "hitungan garis gaya yang nembus", lengkap dengan peran cos θ.
- Memahami dari mana Hukum Gauss berasal dan **kenapa** total fluks cuma bergantung pada muatan di dalam — bukan ukuran permukaan.
- Memakai Hukum Gauss buat menurunkan medan bola, kawat, dan keping tanpa integral Coulomb yang berat.
- Lolos dari jebakan klasik: fluks vs medan, muatan di luar, dan "medan dalam konduktor nol".

## Konsep Mendalam: Menghitung Garis yang Menembus

Coba bayangkan kamu lagi hujan-hujanan sambil megang raket nyamuk. Pertanyaannya sederhana: **berapa banyak tetes hujan yang nembus jaring raketmu per detik?** Nah, itulah ide **fluks** — bukan seberapa deras hujannya, tapi seberapa banyak yang benar-benar **lewat menembus** bidang itu.

Dalam listrik, "hujan"-nya adalah **garis-garis medan E**, dan "raket"-nya adalah sebuah permukaan luas A. Kalau medan nembus tegak lurus permukaan:

Φ = E · A

Tapi sekarang miringkan raketnya. Kalau kamu putar raket sampai sejajar arah hujan, tetes yang nembus jadi **nol** — hujannya cuma menyamping lewat tepi jaring. Makin miring, makin sedikit yang nembus. Itulah kenapa muncul cos θ:

Φ = E · A · cos θ

dengan θ diukur dari **garis normal** (garis tegak lurus permukaan), bukan dari permukaannya. Ingat baik-baik patokan ini, karena di sinilah banyak orang kebalik:
- θ = 0° → medan tegak lurus permukaan → cos 0° = 1 → fluks **maksimum**.
- θ = 90° → medan sejajar permukaan → cos 90° = 0 → fluks **nol** (garis cuma menyinggung, nggak nembus).

Satuannya N·m²/C. Perhatikan: fluks itu **skalar** — dia punya tanda (+/−), bukan arah. Garis yang **keluar** permukaan dihitung positif, yang **masuk** dihitung negatif.

**Yuk turunkan Hukum Gauss-nya sendiri.** Ambil satu muatan titik +q, lalu kelilingi dengan permukaan khayalan berbentuk bola berjari-jari r, q tepat di pusatnya. Kenapa bola? Karena dari pusat, medan satu muatan **selalu radial** (lurus keluar) dan **sama besar** di seluruh permukaan bola — simetri sempurna.

- Besar medan di kulit bola (rumus Coulomb): E = k·q / r² = q / (4πε₀·r²).
- Di setiap titik, E menembus permukaan **tegak lurus** (radial), jadi θ = 0 → cos θ = 1.
- Luas seluruh kulit bola: A = 4π·r².

Tinggal kalikan:

Φ = E · A = [ q / (4πε₀·r²) ] · 4π·r²

Lihat keajaibannya — **r² di atas dan di bawah saling coret**. Yang tersisa:

Φ_total = q / ε₀

Inilah **Hukum Gauss**: total fluks menembus permukaan tertutup = muatan total di dalam dibagi ε₀.

Φ_total = Σq / ε₀

dengan ε₀ = permitivitas ruang hampa = 8,85 × 10⁻¹² C²/(N·m²), dan hubungannya dengan k: k = 1 / (4πε₀).

**Makna fisis yang sering kelewat:** karena r₀ tadi lenyap, fluks total **nggak peduli** seberapa besar permukaanmu, bentuknya bola atau gentong sekalipun, atau di mana persis muatannya di dalam. Yang menentukan **cuma jumlah muatan yang terkurung**. Intuisinya: setiap garis gaya yang keluar dari muatan **pasti** menembus permukaan yang melingkupinya — entah lewat sisi mana, dia harus keluar. Muatan di **luar** permukaan? Garisnya masuk di satu sisi dan keluar di sisi lain → sumbangan fluksnya saling meniadakan → nol total.

**Kenapa ini jalan pintas yang hebat:** kalau distribusi muatan punya **simetri tinggi**, E bisa kamu tarik keluar dari "penjumlahan fluks" karena nilainya seragam di permukaan Gauss. Sisanya tinggal aljabar:
- **Simetri bola** (bola/cangkang bermuatan) → permukaan Gauss bola konsentris → E·(4πr²) = q_dalam/ε₀.
- **Simetri silinder** (kawat panjang, rapat muatan λ per meter) → silinder → E·(2πr·L) = λL/ε₀ → **E = λ / (2πε₀·r)**.
- **Simetri keping** (keping luas tak hingga, rapat σ per m²) → kotak/pil → **E = σ / (2ε₀)**, dan menariknya **nggak bergantung jarak**.

## Contoh Bertingkat

**Contoh 1 — Santai.** Permukaan Gauss berbentuk bola melingkupi muatan total Σq = +5 μC. Berapa fluks total yang menembusnya? (ε₀ = 8,85 × 10⁻¹²)

*Pembahasan:*
Nggak perlu tahu jari-jari bolanya — Hukum Gauss cuma minta muatan di dalam.
Φ = Σq / ε₀ = (5 × 10⁻⁶) / (8,85 × 10⁻¹²) ≈ **5,65 × 10⁵ N·m²/C**.
Ukuran bola diperbesar dua kali lipat pun, hasilnya **sama**.

**Contoh 2 — Mulai mikir.** Medan listrik seragam E = 200 N/C menembus selembar bidang seluas 0,5 m². Hitung fluksnya kalau (a) bidang tegak lurus medan, (b) garis normal bidang membentuk sudut 60° terhadap medan.

*Pembahasan:*
(a) θ = 0 → Φ = E·A·cos 0 = 200 · 0,5 · 1 = **100 N·m²/C**.
(b) θ = 60 → cos 60° = 0,5 → Φ = 200 · 0,5 · 0,5 = **50 N·m²/C**.
Miringkan bidang, fluksnya turun separuh — persis logika "raket dimiringin" tadi. Hati-hati: θ-nya dari garis normal, jadi kalau soal bilang "bidang miring 60° terhadap medan", normalnya justru 30°, dan cos 30° = 0,866.

**Contoh 3 — Menantang (HOTS).** Sebuah kubus diletakkan dalam medan seragam E sejajar sumbu-x. Muatan +q ada di **luar** kubus. Berapa fluks total menembus kubus? Lalu kalau +q dipindah ke **dalam** kubus, berapa fluks menembus **satu** sisi (sisinya simetris)?

*Pembahasan:*
Bagian pertama: muatan di **luar** → menurut Hukum Gauss, Σq_dalam = 0 → **Φ_total = 0**. Garis medan yang masuk lewat sisi kiri keluar lagi lewat sisi kanan; fluks masuk (−) dan keluar (+) batal. Medan seragamnya juga nggak nyumbang karena semua yang masuk pasti keluar.
Bagian kedua: sekarang q di dalam → Φ_total = q/ε₀. Karena q di pusat dan kubus punya **6 sisi yang setara**, simetri membagi rata fluks ke tiap sisi:
Φ_satu sisi = (q/ε₀) / 6 = **q / (6ε₀)**.
Trik "bagi simetri" ini favorit soal olimpiade — kuncinya cuma sadar bahwa Hukum Gauss kasih **total**, lalu simetri yang bagi.

## Miskonsepsi Umum

- ❌ "Fluks besar berarti medan di permukaan itu besar." → ✅ Fluks itu medan **dikali luas dikali cos θ**. Permukaan luas dengan medan lemah bisa punya fluks sama dengan permukaan sempit bermedan kuat. Fluks bukan medan.
- ❌ "Muatan di luar permukaan tetap nyumbang ke fluks total." → ✅ Sumbangan totalnya **nol**. Garisnya masuk di satu sisi, keluar di sisi lain, saling meniadakan. Yang dihitung di Hukum Gauss **hanya** muatan yang terkurung di dalam.
- ❌ "Medan dalam konduktor nol karena nggak ada muatan di sana." → ✅ Muatannya **ada**, tapi semua ngumpul di permukaan. Medan dalamnya nol karena kalau nggak nol, elektron bebas masih akan bergerak — artinya belum setimbang. Justru kesetimbangan yang **memaksa** medan dalam = nol.
- ❌ "Hukum Gauss cuma berlaku buat bentuk simetris." → ✅ Hukum Gauss berlaku **selalu**, untuk permukaan tertutup apa pun. Yang butuh simetri itu cuma **trik menghitung medan E** dengannya. Tanpa simetri, hukumnya tetap benar, cuma jadi nggak praktis buat cari E.

## Koneksi & Aplikasi

- **Nyambung ke Bag. 3 (medan listrik):** Coulomb dan Gauss itu dua sisi koin yang sama. Coulomb bagus buat muatan titik; Gauss menang telak kalau muatannya tersebar simetris. Medan bola seragam E = kQ/r² di luar bola? Itu hasil Gauss dalam dua baris, bukan integral panjang.
- **Sangkar Faraday:** karena medan dalam konduktor setimbang = nol, ruang di dalam kotak logam **terlindung** dari medan luar. Itu sebabnya kamu relatif aman di dalam mobil saat petir, dan kenapa kabel sensitif dibungkus pelindung logam (shielding).
- **Kapasitor keping sejajar:** rumus E = σ/ε₀ di antara dua keping (gabungan dua keping σ/2ε₀) yang nanti kamu pakai di bab kapasitor — itu turunan langsung Hukum Gauss pada keping.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Muatan +8 μC terkurung permukaan tertutup sembarang. Berapa fluks total menembusnya? (ε₀ = 8,85 × 10⁻¹²)
2. Medan seragam 150 N/C menembus bidang 0,4 m² yang garis normalnya membentuk sudut 53° terhadap medan (cos 53° = 0,6). Hitung fluksnya.
3. Sebuah kawat lurus panjang punya rapat muatan λ = 2 × 10⁻⁶ C/m. Hitung medan listrik di jarak 0,1 m dari kawat. (gunakan E = λ / (2πε₀·r), 2πε₀ ≈ 5,56 × 10⁻¹¹)
4. (HOTS) Dua muatan, +3 μC dan −3 μC, sama-sama berada di dalam sebuah permukaan Gauss. Berapa fluks totalnya? Jelaskan apa artinya secara fisis terhadap garis-garis medan.
5. (HOTS) Muatan titik +q diletakkan tepat di salah satu **sudut** kubus. Berapa fluks yang menembus kubus itu? (petunjuk: kelilingi q dengan kubus utuh dulu, lalu pikirkan berapa kubus berbagi sudut itu)

### Kunci Jawaban

1. Φ = q/ε₀ = (8 × 10⁻⁶)/(8,85 × 10⁻¹²) ≈ **9,04 × 10⁵ N·m²/C**. Bentuk permukaan nggak ngaruh.
2. Φ = E·A·cos θ = 150 · 0,4 · 0,6 = **36 N·m²/C**.
3. E = λ / (2πε₀·r) = (2 × 10⁻⁶) / (5,56 × 10⁻¹¹ · 0,1) = (2 × 10⁻⁶)/(5,56 × 10⁻¹²) ≈ **3,6 × 10⁵ N/C**.
4. Σq di dalam = (+3) + (−3) = 0 → **Φ_total = 0**. Artinya tiap garis yang keluar dari muatan positif berakhir masuk ke muatan negatif di dalam permukaan yang sama — jumlah garis keluar = jumlah garis masuk.
5. Kelilingi q dengan kubus besar 2×2×2 (q di pusatnya) → fluks total q/ε₀ terbagi rata ke 8 kubus kecil yang berbagi titik pusat itu → tiap kubus kecil dapat **q / (8ε₀)**.

## Rangkuman

- **Fluks listrik** Φ = E·A·cos θ = hitungan garis gaya yang **menembus** permukaan; θ diukur dari garis normal, dan fluks itu skalar bertanda.
- **Hukum Gauss** Φ_total = Σq / ε₀: total fluks permukaan tertutup hanya bergantung pada **muatan di dalam**, bukan ukuran/bentuk permukaan, dan **muatan luar = nol** sumbangan.
- Penurunannya: kelilingi muatan dengan bola, r² saling coret → fluks = q/ε₀. Sah untuk permukaan apa pun.
- Dengan **simetri** (bola, silinder, keping), E ditarik keluar → medan dihitung kilat tanpa integral Coulomb.
- Konsekuensi: medan dalam **konduktor setimbang = nol**, muatan berlebih ngumpul di permukaan → dasar sangkar Faraday.
