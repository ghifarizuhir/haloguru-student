---
source_slug: fisika-relativitas-khusus-fase-f
part: 3
part_title: Dilatasi Waktu
label: "Fisika - Relativitas Khusus (Fase F) — Bahan Ajar · Bag. 3: Dilatasi Waktu"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Relativitas Khusus
difficulty: Menantang (HOTS)
---
# Dilatasi Waktu

## Tujuan Bagian

Di bagian ini kita kupas tuntas kenapa jam yang ngebut berdetak lebih lambat. Setelah selesai, kamu bakal bisa:
- Menurunkan sendiri rumus Δt = γ·Δt₀ dari satu eksperimen pikiran sederhana — bukan cuma nerima rumus jadi.
- Membedakan dengan tegas mana **waktu diri (Δt₀)** dan mana waktu pengamat luar (Δt), plus tahu siapa yang mengukur yang mana.
- Mengerjakan soal dari yang santai sampai HOTS, termasuk yang melibatkan muon dan paradoks kembar.
- Lolos dari jebakan klasik: "siapa yang sebenarnya melambat?" dan "kok bisa dua-duanya merasa yang lain lebih lambat?"

## Konsep Mendalam: Dari Mana γ Itu Muncul?

Di ringkasan kamu sudah dengar kalimatnya: jam bergerak berdetak lebih lambat, Δt = γ·Δt₀. Tapi pertanyaan yang bikin penasaran: **kenapa** harus begitu? Kok bukan jamnya yang rusak, tapi waktunya sendiri yang meregang? Yuk kita turunkan pelan-pelan — dan kamu cuma butuh Pythagoras, sumpah.

Kuncinya satu hal yang sudah kamu pelajari di bagian sebelumnya: **laju cahaya c sama buat semua pengamat**, tidak peduli siapa yang bergerak. Pegang erat-erat fakta ini, karena dari sinilah semuanya mengalir.

**Bikin "jam cahaya".** Bayangkan sebuah jam aneh: dua cermin berjarak L, dengan satu kilatan cahaya yang memantul naik-turun di antaranya. Sekali pantulan pulang-pergi = satu "tik". Sederhana.

Sekarang taruh jam ini di pesawat yang melaju kencang dengan laju v.

**Menurut penumpang di dalam pesawat (yang ikut bergerak bareng jam):** cahaya cuma naik lurus ke cermin atas lalu turun lagi, total jarak 2L. Waktu satu tik:

Δt₀ = 2L / c

Ini **waktu diri** — diukur oleh orang yang diam relatif terhadap jamnya. Camkan: jam dan pengamat sama-sama "diam bareng".

**Menurut kamu yang diam di bumi melihat pesawat melintas:** selama cahaya naik-turun, pesawatnya sudah pindah ke samping. Jadi buat kamu, cahaya nggak naik lurus — dia menempuh lintasan **zig-zag miring**, jelas lebih panjang dari 2L. Tapi — ini bagian ajaibnya — laju cahayanya tetap c yang sama! Jarak lebih panjang ditempuh dengan laju yang sama, berarti **butuh waktu lebih lama**. Itulah dilatasi waktu.

**Yuk hitung lintasan miringnya.** Misal satu tik menurut kamu butuh waktu Δt. Selama itu pesawat bergeser sejauh v·Δt (mendatar), sementara tinggi cermin tetap L. Cahaya menempuh sisi miring segitiga. Pakai Pythagoras buat setengah perjalanan (naik saja):

(c·Δt/2)² = L² + (v·Δt/2)²

Bongkar pelan-pelan:
- c²·Δt²/4 = L² + v²·Δt²/4
- c²·Δt²/4 − v²·Δt²/4 = L²
- Δt²·(c² − v²)/4 = L²
- Δt² = 4L² / (c² − v²)
- Δt = 2L / √(c² − v²)

Ingat Δt₀ = 2L/c, jadi L = c·Δt₀/2. Substitusi:

Δt = 2·(c·Δt₀/2) / √(c² − v²) = c·Δt₀ / √(c² − v²)

Bagi atas-bawah dengan c (keluarkan c dari akar: √(c² − v²) = c·√(1 − v²/c²)):

**Δt = Δt₀ / √(1 − v²/c²) = γ · Δt₀**

Nah itu dia! Faktor **γ = 1/√(1 − v²/c²)** muncul sendiri dari geometri, bukan dari langit. Karena v selalu lebih kecil dari c, isi akar selalu antara 0 dan 1, jadi γ selalu ≥ 1. Artinya Δt selalu ≥ Δt₀: **pengamat luar selalu mengukur waktu lebih panjang**, jam yang bergerak selalu tampak lebih lambat.

**Makna fisisnya:** waktu diri Δt₀ adalah selang waktu **terpendek** yang bisa diukur untuk sepasang peristiwa — dan cuma satu jam yang berhak mengklaimnya, yaitu jam yang hadir **di kedua peristiwa** (berangkat dan tiba di tempat yang sama menurut dirinya). Semua pengamat lain yang melihat jam itu bergerak akan dapat angka lebih besar.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah pesawat melaju 0,6c. Pilot menyalakan stopwatch selama 8 detik menurut jamnya. Berapa lama menurut pengamat di bumi? (γ untuk 0,6c)

*Pembahasan:*
Hitung γ dulu: v²/c² = 0,6² = 0,36.
γ = 1/√(1 − 0,36) = 1/√0,64 = 1/0,8 = **1,25**.
Stopwatch pilot = waktu diri, Δt₀ = 8 s (pilot diam relatif ke jamnya).
Δt = γ·Δt₀ = 1,25 × 8 = **10 s**. Bagi pengamat bumi, 10 detik berlalu — jam pilot melambat.

**Contoh 2 — Mulai mikir (Muon).** Muon meluruh rata-rata setelah 2,2 × 10⁻⁶ s **menurut jam dirinya sendiri**. Sebuah muon melesat 0,998c. Berapa lama muon "hidup" menurut kita di bumi, dan sejauh apa ia menempuh? (Bandingkan dengan hitungan klasik 658 m.)

*Pembahasan:*
2,2 μs itu waktu diri (diukur oleh "jam internal" muon yang ikut bergerak), jadi Δt₀ = 2,2 × 10⁻⁶ s.
v²/c² = 0,998² = 0,996. γ = 1/√(1 − 0,996) = 1/√0,004 ≈ 1/0,0632 ≈ **15,8**.
Menurut kita di bumi: Δt = 15,8 × 2,2 × 10⁻⁶ ≈ **34,8 × 10⁻⁶ s**.
Jarak tempuh menurut kita: d = v·Δt = 0,998 × 3×10⁸ × 34,8×10⁻⁶ ≈ **10.400 m ≈ 10,4 km**.
Lihat bedanya: klasik cuma 658 m (lenyap di langit), tapi dengan dilatasi jadi ~10 km — cukup menembus atmosfer sampai ke tanah. Persis yang teramati di detektor!

**Contoh 3 — Menantang (HOTS, Paradoks Kembar).** Kembar A naik pesawat 0,8c menuju bintang sejauh 4 tahun-cahaya (menurut bumi), lalu balik dengan laju sama. Kembar B tinggal di bumi. Berapa umur yang dicatat masing-masing saat A kembali, dan kenapa B yang lebih tua padahal "gerak itu relatif"?

*Pembahasan:*
Menurut bumi (kembar B): jarak pergi-pulang = 2 × 4 = 8 tahun-cahaya, laju 0,8c, jadi total waktu = 8 / 0,8 = **10 tahun**. B menua 10 tahun.
γ untuk 0,8c = 1/√(1 − 0,64) = 1/0,6 ≈ 1,67.
Bagi kembar A, jam dirinya adalah waktu diri: Δt₀ = Δt/γ = 10 / 1,67 ≈ **6 tahun**. A cuma menua 6 tahun.
Jadi saat ketemu lagi, A **lebih muda 4 tahun**.
Kenapa nggak simetris? Karena A **berbalik arah** di bintang — dia mengalami percepatan (ganti kerangka acuan), sedangkan B tidak pernah. Yang "lompat kerangka" itulah yang menua lebih lambat. Inilah pemecah paradoksnya: situasinya tidak benar-benar simetris.

## Miskonsepsi Umum

- ❌ "Jamnya cuma kelihatan lambat karena cahayanya butuh waktu sampai ke mata kita." → ✅ Dilatasi waktu **bukan** soal keterlambatan sinyal. Setelah kamu koreksi waktu tempuh cahaya, jam itu memang benar-benar berdetak lebih lambat. Ini sifat waktu, bukan ilusi optik.
- ❌ "Waktu diri itu waktu yang diukur pengamat di bumi (yang diam)." → ✅ Waktu diri Δt₀ diukur oleh jam yang **diam relatif terhadap peristiwa** — yaitu jam yang ikut bergerak bersama benda, hadir di titik berangkat sekaligus titik tiba. Dalam kasus pesawat, justru jam **di pesawat** yang mencatat waktu diri, bukan jam bumi.
- ❌ "Kalau A lihat jam B lambat, berarti B juga melihat jam A lambat — kontradiksi!" → ✅ Justru benar dua-duanya, dan **tidak** kontradiksi selama keduanya bergerak lurus beraturan: masing-masing melihat yang lain melambat. Paradoks baru "pecah" saat salah satu berbalik (mengalami percepatan) — yang berbalik itulah yang akhirnya lebih muda.
- ❌ "Dilatasi waktu cuma terjadi pada laju mendekati c." → ✅ Terjadi di **semua** laju, cuma di laju rendah γ ≈ 1 sehingga efeknya sangat kecil. Buktinya: jam atom di pesawat penumpang biasa pun terukur melambat beberapa nanodetik — dan jam GPS wajib dikoreksi tiap hari.

## Koneksi & Aplikasi

- **Nyambung ke kontraksi panjang (bagian berikutnya):** dilatasi waktu dan kontraksi panjang itu dua sisi koin yang sama. Lihat muon dari sudut pandang muon sendiri: jamnya normal (2,2 μs), tapi atmosfernya yang **menyusut** jadi cukup pendek untuk dilewati. Dua kerangka, dua cerita, satu hasil yang sama.
- **GPS tiap hari:** satelit GPS melaju ~3,87 km/s, jamnya melambat akibat dilatasi waktu khusus (plus efek relativitas umum dari gravitasi yang lebih lemah). Tanpa koreksi relativistik, posisimu meleset beberapa **kilometer per hari**. Setiap kali peta di HP-mu akurat, itu relativitas Einstein yang bekerja diam-diam.
- **Akselerator partikel:** partikel berumur sangat pendek (seperti pion, muon) sengaja dipacu mendekati c supaya "hidup lebih lama" menurut lab — cukup untuk diukur dan ditabrakkan. Tanpa dilatasi waktu, banyak eksperimen fisika partikel mustahil dilakukan.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah partikel melaju 0,6c dan hidup 5 μs menurut jam dirinya. Berapa umurnya menurut pengamat lab? (γ = 1,25)
2. Jam di pesawat mencatat 12 jam penerbangan; pengamat bumi mencatat 15 jam. Berapa γ? Apakah laju pesawat mendekati c atau jauh di bawahnya?
3. Astronaut ingin menua hanya **setengah** dari saudara kembarnya selama perjalanan. Berapa γ yang dibutuhkan, dan berapa kira-kira lajunya? (petunjuk: γ = 2 → cari v/c)
4. (HOTS) Sebuah muon 0,99c terdeteksi menempuh 5 km sebelum meluruh menurut pengamat bumi. Buktikan lewat hitungan bahwa menurut jam muon, ini masih konsisten dengan umur dirinya ~2,2 μs. (γ untuk 0,99c ≈ 7,09)

### Kunci Jawaban

1. Δt₀ = 5 μs (waktu diri partikel). Δt = γ·Δt₀ = 1,25 × 5 = **6,25 μs** menurut lab.
2. γ = Δt/Δt₀ = 15/12 = **1,25**. Dari 1,25 = 1/√(1−v²/c²) → v ≈ 0,6c. Cukup tinggi (60% laju cahaya) — penerbangan nyata jauh lebih lambat, ini hipotetis.
3. Astronaut menua setengah → Δt₀ = ½·Δt → γ = Δt/Δt₀ = **2**. Dari 2 = 1/√(1−v²/c²): √(1−v²/c²) = 0,5 → 1 − v²/c² = 0,25 → v²/c² = 0,75 → **v ≈ 0,866c**.
4. Menurut bumi: Δt = d/v = 5000 / (0,99 × 3×10⁸) ≈ 1,68 × 10⁻⁵ s = 16,8 μs. Menurut jam muon: Δt₀ = Δt/γ = 16,8 / 7,09 ≈ **2,37 μs** ≈ 2,2 μs. Konsisten — bagi muon dirinya cuma hidup ~2,2 μs seperti biasa.

## Rangkuman

- **Dilatasi waktu** lahir langsung dari satu fakta: laju cahaya c sama untuk semua pengamat. Jam cahaya + Pythagoras → Δt = γ·Δt₀.
- **γ = 1/√(1 − v²/c²) ≥ 1**, jadi Δt ≥ Δt₀: jam yang bergerak selalu tampak lebih lambat bagi pengamat yang diam.
- **Waktu diri Δt₀** = selang terpendek, diukur oleh jam yang diam bersama peristiwa (ikut bergerak dengan benda). Δt = waktu pengamat luar yang melihat jam itu bergerak.
- Bukti nyata: **muon** menembus atmosfer sampai ke tanah (klasik harusnya lenyap), dan koreksi jam **GPS** tiap hari.
- **Paradoks kembar** tidak simetris karena yang berbalik arah (mengalami percepatan) itulah yang menua lebih lambat — dialah yang pulang lebih muda.
