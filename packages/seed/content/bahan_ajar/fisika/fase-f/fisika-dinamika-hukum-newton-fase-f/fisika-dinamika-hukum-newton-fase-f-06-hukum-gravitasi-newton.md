---
source_slug: fisika-dinamika-hukum-newton-fase-f
part: 6
part_title: Hukum Gravitasi Newton
label: "Fisika - Dinamika Gerak: Hukum Newton & Gravitasi (Fase F) — Bahan Ajar · Bag. 6: Hukum Gravitasi Newton"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Gerak: Hukum Newton dan Gravitasi
difficulty: Sedang
---

# Hukum Gravitasi Newton

## Tujuan Bagian

Di bagian ini kita kupas tuntas satu rumus yang dipakai dari apel di kebun sampai galaksi. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gaya gravitasi ikut 1/r² — bukan 1/r, bukan 1/r³ — dan apa makna fisisnya.
- Membedakan **gaya gravitasi (F)** dan **medan gravitasi (g)**, dua hal yang sering ketuker.
- Menurunkan sendiri kecepatan orbit satelit dari "gravitasi = gaya sentripetal".
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kok Bisa 1/r², sih?

Coba mulai dari satu pengamatan jujur: kenapa apel jatuh ke bumi, tapi bulan nggak? Jawaban Newton yang bikin merinding: **bulan juga jatuh** — terus-menerus — cuma dia bergerak menyamping cukup cepat, jadi sambil "jatuh", permukaan bumi melengkung pergi di bawahnya. Hasilnya: dia muter, nggak pernah mendarat. Itulah orbit. Dan gaya yang narik apel sama persis dengan gaya yang narik bulan. Satu hukum, semesta.

Rumusnya begini:

**F = G · m₁ · m₂ / r²**

dengan:
- F = gaya tarik antara dua benda (N)
- G = tetapan gravitasi umum = 6,67 × 10⁻¹¹ N·m²/kg²
- m₁, m₂ = massa masing-masing benda (kg)
- r = jarak antar **pusat** kedua benda (m) — bukan permukaan ke permukaan, ingat baik-baik.

Sekarang bagian yang jarang dijelasin: **kenapa r dikuadratkan?** Bayangkan bumi "memancarkan" pengaruh gravitasi ke segala arah, kayak cahaya dari lampu. Pengaruh itu menyebar di permukaan bola khayalan yang makin jauh makin gede. Luas permukaan bola = 4π·r². Jadi kalau jarak jadi 2×, "pengaruh" yang sama tadi harus dibagi ke permukaan **4× lebih luas** (karena 2² = 4) → tiap titik cuma kebagian ¼-nya. Itulah asal-usul **hukum kuadrat terbalik**: bukan rumus hafalan, tapi konsekuensi geometri ruang 3 dimensi. Jarak 3× → 1/9. Jarak 10× → 1/100. Gaya melemah cepat banget.

**Soal massa**, gampangnya begini: F berbanding lurus dengan m₁ **dan** m₂. Makanya kamu nempel kuat ke bumi (massanya 6 × 10²⁴ kg), tapi dua bola besi di lab cuma tarik-menarik dengan gaya yang nyaris nggak keukur. Gravitasi itu gaya paling lemah di antara gaya-gaya alam — dia baru "berasa" kalau salah satu bendanya **masif**.

**Sekarang bedakan dua hal yang sering ketuker:** gaya (F) dan medan (g). Medan gravitasi itu gaya **per satuan massa** — seberapa kuat suatu titik di ruang "menarik" tiap kilogram yang lewat:

**g = F / m = G · M / r²**

Perhatikan: di rumus g, massa benda kecil (m) **hilang**. Artinya percepatan gravitasi di suatu titik **nggak peduli** seberat apa benda yang kamu taruh di situ — bulu dan batu jatuh dengan g yang sama (kalau nggak ada udara). g inilah "percepatan gravitasi" yang kamu pakai sehari-hari. Di permukaan bumi: M ≈ 6 × 10²⁴ kg, r ≈ 6,4 × 10⁶ m → g ≈ 9,8 m/s² (sering dibulatkan 10 buat soal). Kalau kamu naik pesawat di ketinggian 10 km, g cuma turun sedikit — karena r bertambah dari 6.400 km jadi 6.410 km, perubahan tak signifikan. Tapi begitu kamu ke orbit 400 km, g sudah turun ke sekitar 8,7 m/s².

**Yuk turunkan kecepatan orbit sendiri.** Buat satelit yang muter bumi pada jari-jari r, gaya gravitasilah yang berperan sebagai **gaya sentripetal** (gaya yang membelokkan ke pusat). Jadi tinggal samakan dua rumus:

F_gravitasi = F_sentripetal
G · M · m / r² = m · v² / r

m-nya hilang dari dua sisi (satelit berat atau ringan, kecepatan orbitnya sama!), r di kanan tinggal satu:

**v = √(G·M / r)**

Lihat pola pentingnya: makin **jauh** orbitnya (r besar), makin **lambat** satelit. Makanya satelit GPS yang tinggi geraknya lebih santai daripada ISS yang ngebut di orbit rendah. Masuk akal kan — makin jauh, tarikan bumi makin lemah, jadi nggak butuh kecepatan segede itu buat tetap dibelokkan. ISS di ketinggian ~400 km (r ≈ 6.800 km) punya v ≈ 7,7 km/s; satelit geostasioner di 36.000 km punya v ≈ 3 km/s.

**Satu hal lagi: periode orbit.** Dari v = 2πr/T, kita bisa turunkan T² = (4π²/GM)·r³ — ini Hukum III Kepler. Makin jauh orbit, periodenya naik dengan pangkat 3/2 dari r. Satelit geostasioner sengaja ditaruh di r yang bikin T = 24 jam. Bulan punya periode 27,3 hari pada jarak ~384.000 km — cocok dengan rumus ini.

**Gravitasi di dalam bumi — sesuatu yang menarik:** Kalau kamu masuk ke dalam bumi (misal di terowongan menuju pusat bumi), gaya gravitasi yang kamu rasakan **tidak** bertambah besar. Sebaliknya, ia berkurang secara linear karena massa bumi di atas "kepalamu" menarik ke arah berlawanan. Di pusat bumi, gaya gravitasi total = 0 — kamu akan melayang, meski tekanan dari segala arah sangat besar. Ini konsekuensi dari teorema kulit (shell theorem) Newton.

**Hukum Kepler dan gerak planet:** Sebelum Newton, Johannes Kepler sudah merumuskan tiga hukum gerak planet berdasarkan data pengamatan Tycho Brahe. Hukum I: planet bergerak dalam lintasan elips dengan Matahari di salah satu fokus. Hukum II: garis khayal dari Matahari ke planet menyapu luas area yang sama dalam waktu yang sama. Hukum III: T² ∝ r³. Newton kemudian membuktikan bahwa semua hukum Kepler ini adalah konsekuensi logis dari hukum gravitasi dan Hukum II Newton — menyatukan fisika Bumi dan fisika langit.

**Pasang surut air laut — bukti gravitasi bekerja setiap hari:** Gravitasi bulan menarik air laut di sisi bumi yang menghadap bulan lebih kuat daripada di sisi sebaliknya. Perbedaan gaya tarik inilah yang menyebabkan air laut naik (pasang) di kedua sisi bumi secara bergantian. Pasang tertinggi (spring tide) terjadi saat bumi, bulan, dan matahari segaris — gravitasi matahari dan bulan bekerja bersama. Pasang terendah (neap tide) terjadi saat posisi bulan dan matahari saling tegak lurus terhadap bumi. Fakta menarik: bumi juga menarik bulan dengan gaya yang sama besarnya (Hukum III Newton), hanya saja efeknya pada bulan adalah membuat orbitnya tetap melingkar, bukan mengubah bentuknya.

**Black hole dan batas gravitasi ekstrem:** Jika suatu benda bermassa sangat besar dikompresi ke volume sangat kecil (misal bintang raksasa yang runtuh), gravitasi di permukaannya luar biasa kuat sehingga kecepatan lepasnya (v_escape = √(2GM/R)) melebihi kecepatan cahaya. Karena tidak ada yang bisa bergerak lebih cepat dari cahaya, benda itu menjadi lubang hitam — bahkan cahaya tidak bisa lolos. Radius tempat kecepatan lepas = c disebut radius Schwarzschild. Meskipun konsep ini melampaui Fase F, menarik untuk tahu bahwa gravitasi Newton masih menjadi langkah pertama untuk memahaminya.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Dua benda 5 kg dan 10 kg terpisah 2 m. Berapa gaya tarik di antara keduanya? (G = 6,67 × 10⁻¹¹)

*Pembahasan:*
Tinggal masukkan ke rumus, hati-hati di pangkat 10:
F = G · m₁·m₂ / r² = 6,67 × 10⁻¹¹ × (5 × 10) / 2²
F = 6,67 × 10⁻¹¹ × 50 / 4 = 6,67 × 10⁻¹¹ × 12,5
F ≈ **8,3 × 10⁻¹⁰ N**.
Kecil banget — segini nggak akan bikin dua benda itu nempel. Gravitasi baru "menggigit" kalau ada massa raksasa.

**Contoh 2 — Menengah.** Jarak dua benda dijadikan 3× semula. Gimana gayanya? Lalu, di ketinggian berapa (dari pusat bumi) percepatan gravitasi tinggal ¼ dari nilai permukaan?

*Pembahasan:*
Bagian pertama pakai kuadrat terbalik: r jadi 3× → gaya jadi 1/3² = **1/9 semula**.
Bagian kedua: g ∝ 1/r². Mau g jadi ¼, berarti 1/r² harus jadi ¼ → r² jadi 4× → **r jadi 2×** jari-jari bumi. Jadi di jarak 2R dari pusat (yaitu 1 jari-jari bumi **di atas** permukaan), g tinggal seperempat. Perhatiin bedanya: "2× jarak dari pusat" itu cuma 1R di atas tanah, bukan 2R di atas tanah.

**Contoh 3 — Menantang (HOTS).** Sebuah planet punya massa 2× massa bumi dan jari-jari 2× jari-jari bumi. Berapa percepatan gravitasi di permukaannya dibanding bumi? Lalu, kalau kamu berdiri di permukaannya, beratmu jadi berapa kali berat di bumi?

*Pembahasan:*
Jangan ketipu "semuanya 2× jadi sama saja". Kita pakai g = G·M/r² dan bandingkan rasionya:
g_planet / g_bumi = (M_planet/M_bumi) · (r_bumi/r_planet)² = (2) · (1/2)² = 2 · ¼ = **½**.
Jadi g di planet itu cuma **setengah** g bumi (≈ 4,9 m/s²). Karena berat = m·g dan massamu nggak berubah, **beratmu jadi ½** berat di bumi. Pelajarannya: jarak (yang dikuadratkan) menang melawan massa (yang cuma pangkat satu) — gandain dua-duanya, yang menang justru efek jarak.

**Contoh 4 — HOTS orbit.** Sebuah satelit mengorbit bumi pada ketinggian 400 km (R_bumi = 6.400 km, M_bumi = 6 × 10²⁴ kg, G = 6,67 × 10⁻¹¹). Berapa kecepatan orbitnya? Bandingkan dengan satelit geostasioner di ketinggian 36.000 km.

*Pembahasan:*
Hitung r dari pusat bumi: r = 6.400 + 400 = 6.800 km = 6,8 × 10⁶ m.
v = √(G·M/r) = √(6,67 × 10⁻¹¹ · 6 × 10²⁴ / 6,8 × 10⁶) = √(4 × 10¹⁴ / 6,8 × 10⁶) = √(5,88 × 10⁷) ≈ **7.670 m/s ≈ 7,67 km/s**.
Untuk satelit geostasioner di r = 42.400 km: v = √(G·M/r) ≈ √(4 × 10¹⁴ / 4,24 × 10⁷) = √(9,43 × 10⁶) ≈ **3.070 m/s**. Orbit yang lebih tinggi = kecepatan lebih rendah, konsisten dengan rumus v ∝ 1/√r. Periode orbit juga berbeda: ISS mengelilingi Bumi dalam ~90 menit, satelit geostasioner 24 jam.

## Miskonsepsi Umum

- ❌ "Di luar angkasa nggak ada gravitasi, makanya astronaut melayang." → ✅ Di orbit ISS (≈ 400 km) g masih sekitar **8,7 m/s²** — hampir sama kuat dengan di tanah! Astronaut melayang bukan karena gravitasi hilang, tapi karena mereka **dan** ISS sama-sama **jatuh bebas** mengelilingi bumi. Jatuh bareng = berasa tanpa berat. Itu yang disebut orbit.
- ❌ "Jarak 2× berarti gaya jadi setengah." → ✅ r ada di **pangkat dua**. Jarak 2× → gaya 1/4, bukan 1/2. Selalu kuadratkan dulu perubahan jaraknya.
- ❌ "Gaya yang bumi tarik ke kamu lebih besar daripada gaya kamu menarik bumi." → ✅ Sama persis besarnya (ini Hukum III Newton). Yang beda cuma **efeknya**: kamu (massa kecil) bergerak jelas, bumi (massa raksasa) percepatannya nyaris nol. Gayanya identik, percepatannya beda jauh.
- ❌ "r itu jarak dari permukaan bumi." → ✅ r selalu dihitung dari **pusat massa**. Buat benda di permukaan, r = jari-jari bumi (≈ 6,4 × 10⁶ m), bukan nol. Salah ambil r → semua hitungan ambruk.

## Koneksi & Aplikasi

- **Nyambung ke gerak melingkar & sentripetal:** kecepatan orbit v = √(G·M/r) itu lahir dari menyamakan gravitasi dengan gaya sentripetal m·v²/r. Kalau bab gerak melingkar sudah kamu kuasai, orbit cuma "kasus khusus" di mana gaya sentripetalnya kebetulan gravitasi.
- **Nyambung ke berat (w = m·g):** "berat" yang kamu kenal itu sebenarnya gaya gravitasi bumi ke kamu. Makanya beratmu beda di bulan (g ≈ 1,6) walau massamu tetap. Massa itu jumlah materi (nggak berubah); berat itu gaya (berubah ikut g).
- **Dunia nyata — satelit komunikasi:** satelit "geostasioner" sengaja ditaruh di jarak r tertentu (≈ 36.000 km di atas tanah) supaya periode orbitnya pas 24 jam, jadi seolah diam di atas satu titik bumi. Posisi parabola TV-mu menghadap ke situ.
- **Dunia nyata — pasang surut:** karena gravitasi melemah dengan jarak, sisi bumi yang dekat bulan ditarik lebih kuat daripada sisi jauh. Selisih tarikan inilah yang bikin air laut "tertarik" — pasang surut.
- **Eksplorasi luar angkasa:** untuk lepas dari gravitasi bumi, roket harus mencapai kecepatan lepas (escape velocity) v_escape = √(2GM/R) ≈ 11,2 km/s. Angka ini 1,4× kecepatan orbit — karena kamu harus mengalahkan gravitasi total, bukan cuma jatuh melingkar.
- **Gravitasi buatan di stasiun luar angkasa:** dalam film fiksi ilmiah, stasiun luar angkasa berputar untuk menciptakan gravitasi buatan. Prinsipnya persis gaya sentripetal: stasiun berputar sehingga dinding luar mendorong penghuni ke dalam (gaya normal yang berperan sebagai sentripetal), dan penghuni "merasa" seperti ada gravitasi ke arah luar. Percepatan "gravitasi" buatan = ω²·R — semakin besar R atau ω, semakin kuat gravitasi buatan yang dirasakan.
- **Medan gravitasi bumi tidak seragam:** karena distribusi massa bumi tidak merata (ada gunung, lembah laut, dan variasi kepadatan batuan), nilai g di permukaan bumi bervariasi antara 9,76 hingga 9,83 m/s². Satelit GRACE milik NASA memetakan variasi ini untuk mempelajari struktur bawah tanah dan pergerakan air tanah. Inilah kenapa g = 10 hanyalah pendekatan — untuk perhitungan presisi tinggi, nilai g lokal harus diukur.

**Ringkasan rumus penting gravitasi:**
- Gaya gravitasi: F = G·M·m/r²
- Medan gravitasi: g = G·M/r²
- Kecepatan orbit: v = √(G·M/r)
- Periode orbit: T² = (4π²/GM)·r³
- Kecepatan lepas: v_esc = √(2GM/R)
- Energi potensial gravitasi: Ep = −G·M·m/r (tanda minus menunjukkan gaya tarik)

Perhatikan bahwa kecepatan lepas = √2 × kecepatan orbit pada jarak yang sama. Ini sebabnya roket butuh ~11,2 km/s untuk lepas dari Bumi, sementara kecepatan orbit di permukaan hanya ~7,9 km/s.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Dua bola masing-masing 8 kg dan 12 kg terpisah 4 m. Hitung gaya gravitasinya. (G = 6,67 × 10⁻¹¹)
2. Percepatan gravitasi di permukaan bumi 10 m/s². Berapa g di ketinggian 3R dari pusat bumi (R = jari-jari bumi)?
3. Sebuah satelit mengorbit pada jari-jari r dengan kecepatan v. Kalau dipindah ke orbit 4× lebih jauh, berapa kecepatannya sekarang (dalam v)?
4. (HOTS) Planet X bermassa ½ massa bumi dengan jari-jari ½ jari-jari bumi. Bandingkan g di permukaan Planet X terhadap g bumi. Lebih besar, lebih kecil, atau sama? Jelaskan kenapa.
5. (HOTS Kepler) Dua satelit mengorbit bumi pada jarak berbeda. Satelit A di r, periode T. Satelit B di 8r. Berapa periode B dalam T? (Gunakan Hukum III Kepler: T² ∝ r³)

## Kunci Jawaban

1. F = 6,67 × 10⁻¹¹ × (8 × 12) / 4² = 6,67 × 10⁻¹¹ × 96 / 16 = 6,67 × 10⁻¹¹ × 6 ≈ **4,0 × 10⁻¹⁰ N**.
2. g ∝ 1/r². Di r = 3R → g jadi 1/3² = 1/9 nilai permukaan → 10/9 ≈ **1,1 m/s²**.
3. v = √(G·M/r) → v ∝ 1/√r. r jadi 4× → v jadi 1/√4 = **½ v** (setengah kecepatan semula).
4. g ∝ M/r². Rasio = (½) / (½)² = (½) / (¼) = **2**. Jadi g Planet X justru **2× lebih besar** dari bumi. Walau massanya separuh, jari-jarinya juga separuh — dan karena r dikuadratkan, efek mengecilnya r (yang menaikkan g) menang.
5. Hukum III Kepler: T² ∝ r³ → T ∝ r^(3/2). r_B/r_A = 8 → T_B/T_A = (8)^(3/2) = (√8)³ = (2√2)³ = 8·2√2 = **16√2 ≈ 22,6 T**. Periode satelit B jauh lebih panjang karena orbitnya 8× lebih jauh.

## Rangkuman

- **F = G·m₁·m₂/r²** — setiap dua massa saling tarik; gaya naik dengan perkalian massa, turun dengan **kuadrat** jarak. r diukur dari **pusat ke pusat**.
- **Kenapa kuadrat?** Pengaruh gravitasi menyebar di permukaan bola (4π·r²) — geometri ruang 3D, bukan hafalan. Jarak 2× → gaya 1/4; 3× → 1/9.
- **Medan g = G·M/r²** — gaya per satuan massa; massa benda uji hilang, jadi semua benda jatuh dengan g sama. Ini "percepatan gravitasi" sehari-hari.
- **Orbit:** gravitasi = gaya sentripetal → **v = √(G·M/r)**; makin jauh orbit, makin lambat satelit.
- **Jebakan utama:** di orbit gravitasi belum hilang (astronaut jatuh bebas, bukan tanpa gravitasi); dan gaya tarik bumi↔kamu itu sama besar (Hukum III), cuma efeknya beda.
