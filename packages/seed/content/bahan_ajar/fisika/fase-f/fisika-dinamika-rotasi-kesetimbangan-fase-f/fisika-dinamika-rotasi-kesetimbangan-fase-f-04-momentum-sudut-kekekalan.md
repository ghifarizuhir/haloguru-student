---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 4
part_title: Momentum Sudut dan Hukum Kekekalannya
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 4: Momentum Sudut dan Hukum Kekekalannya"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---

# Momentum Sudut dan Hukum Kekekalannya

## Tujuan Bagian

Di bagian ini kita kupas tuntas momentum sudut dan hukum kekekalannya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** peseluncur es bisa mempercepat putarannya tanpa didorong siapa pun.
- Menurunkan sendiri rumus L = I·ω dari momentum linear yang sudah kamu kenal — bukan cuma hafal.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), termasuk kasus dua benda yang menempel.
- Lolos dari jebakan klasik: mengira putaran makin cepat berarti energinya juga kekal.

## Konsep Mendalam: Dari Mana Datangnya L = I·ω?

Di ringkasan kamu sudah dengar momentum sudut itu L = I·ω. Tapi coba pikirkan: **dari mana** rumus itu, dan kenapa dia "betah" alias kekal?

Mulai dari yang sudah kamu kuasai — momentum linear, p = m·v. Bayangkan satu titik massa m yang muter di lingkaran berjari-jari r dengan laju v. Momentum liniernya p = m·v, arahnya menyinggung lingkaran. Nah, ukuran "seberapa kuat dia memutari poros" itu kita definisikan sebagai p dikali lengan r:

L = r · p = r · m · v

Ingat hubungan v = ω·r di gerak melingkar. Substitusikan:

L = r · m · (ω·r) = m·r² · ω

Lihat bagian m·r² itu — itu kan persis **momen inersia** I untuk satu titik massa! Jadi:

L = I · ω

Keren kan? Momentum sudut ternyata cuma versi-rotasi dari p = m·v: ganti m jadi I, ganti v jadi ω. Pola ini bakal terus muncul di rotasi — semua rumus translasi punya kembaran rotasi.

**Sekarang, kenapa L kekal?** Ingat lagi sahabat kita Hukum II Newton versi rotasi:

Στ = I · α = I · (Δω/Δt) = Δ(I·ω)/Δt = ΔL/Δt

Baca pelan-pelan: torsi total itu sama dengan **laju perubahan momentum sudut**. Jadi kalau **tidak ada torsi luar** (Στ = 0), maka ΔL/Δt = 0 → L **tidak berubah** sama sekali. Inilah hukum kekekalan momentum sudut:

**I₁ · ω₁ = I₂ · ω₂** (selama Στ = 0)

Pesannya jelas: kalau kamu ubah cara massa tersebar (I berubah), ω **wajib** menyesuaikan supaya hasil kali I·ω tetap. Bukan sihir, cuma matematika yang taat aturan.

**Analogi dengan momentum linear:** Bayangkan pemain skateboard melaju sambil membawa barbel. Merentangkan barbel ke samping meningkatkan I — karena Στ = 0, L = I·ω tetap. I naik, ω turun. Menarik barbel ke dada, I turun, ω naik. Persis seperti peseluncur es. Analog dengan kekekalan p = m·v: saat massa berubah (orang naik/turun kereta), v menyesuaikan agar p tetap.

**Aplikasi dalam teknologi:** Gyroscope pada smartphone menggunakan prinsip kekekalan momentum sudut. Saat ponsel diputar, giroskop mempertahankan orientasinya dan sensor mendeteksi perubahan sudut. Inilah yang memungkinkan layar ponsel otomatis berputar saat kamu memiringkan ponsel. Gyroscope yang lebih besar digunakan di kapal dan pesawat untuk navigasi — rotor besar berputar cepat dan "ngotot" mempertahankan arahnya, memberikan referensi orientasi yang stabil. Satelit menggunakan reaction wheel — memutar roda dalam satu arah membuat satelit berputar ke arah sebaliknya tanpa perlu bahan bakar roket.

> **Hati-hati di sini — yang kekal cuma L, BUKAN energi.** Pas peseluncur menarik tangan, I mengecil, ω membesar. Tapi energi kinetik rotasi Ek = ½·I·ω². Coba tulis Ek = ½·(I·ω)·ω = ½·L·ω. Karena L tetap tapi ω naik, **Ek malah naik!** Dari mana energinya? Dari **otot peseluncur** yang kerja keras menarik tangan melawan gaya sentrifugal. Ingat baik-baik — ini favoritnya soal HOTS.

**Ringkasan rumus momentum sudut:**
- Momentum sudut: L = I·ω = r × p = m·v·r (kg·m²/s)
- Hukum II rotasi: Στ = ΔL/Δt — laju perubahan L
- Kekekalan: I₁·ω₁ = I₂·ω₂ (jika Στ = 0)
- Energi kinetik rotasi: Ek = ½Iω² = L²/(2I)
- Momentum sudut sistem: L_total = I₁ω₁ + I₂ω₂ + ... (perhatikan arah!)

## Contoh Bertingkat

**Contoh 1 — Santai.** Peseluncur es berputar dengan I = 5 kg·m² dan ω = 3 rad/s. Ia merentangkan tangan sampai I = 7,5 kg·m². Berapa kecepatan sudut barunya?

*Pembahasan:*
Tidak ada torsi luar (gesekan es diabaikan) → L kekal:
I₁·ω₁ = I₂·ω₂ → 5·3 = 7,5·ω₂ → 15 = 7,5·ω₂ → **ω₂ = 2 rad/s**.
Masuk akal: I naik 1,5×, jadi ω turun 1,5×. Tangan direntangkan, putaran melambat.

**Contoh 2 — Mulai mikir.** Sebuah piringan (I = 2 kg·m²) berputar 6 rad/s. Tiba-tiba piringan kedua yang **diam** (I = 4 kg·m²) dijatuhkan tepat di atasnya dan langsung menempel, ikut berputar bareng. Berapa ω gabungannya, dan berapa persen energi kinetik yang hilang?

*Pembahasan:*
Gaya jatuh dan gesekan antar-piringan itu gaya **dalam** sistem — torsi luar tetap nol, jadi L kekal.
L awal = I₁·ω₁ + I₂·ω₂ = 2·6 + 4·0 = 12 kg·m²/s.
Setelah menempel: I_total = 2 + 4 = 6 kg·m². Jadi 12 = 6·ω → **ω = 2 rad/s**.
Sekarang cek energi:
Ek awal = ½·2·6² = 36 J. Ek akhir = ½·6·2² = 12 J.
Hilang 36 − 12 = 24 J, alias 24/36 = **67% energi hilang** (jadi panas/bunyi saat bergesekan). Ini mirip tumbukan tak lenting di gerak lurus — momentum kekal, energi tidak.

**Contoh 3 — Menantang (HOTS).** Bintang berukuran Matahari (jari-jari R, periode rotasi 25 hari) runtuh jadi bintang neutron berjari-jari hanya 1/50.000 kali semula. Anggap bola pejal (I = ⅖mR²) dan massanya tetap. Berapa periode rotasi bintang neutron? Dan kenapa hasilnya segila itu?

*Pembahasan:*
Tidak ada torsi luar di ruang angkasa → L kekal: I₁·ω₁ = I₂·ω₂.
Karena I = ⅖mR² dan m tetap, I sebanding dengan R². Maka:
R₁²·ω₁ = R₂²·ω₂ → ω₂ = ω₁·(R₁/R₂)².
Ingat ω = 2π/T, jadi T berbanding terbalik dengan ω → T₂ = T₁·(R₂/R₁)².
T₂ = 25 hari · (1/50.000)² = 25 · (1/2,5×10⁹) hari = 1×10⁻⁸ hari.
Ubah ke detik: 1×10⁻⁸ · 86.400 s ≈ **8,6×10⁻⁴ s**, alias sekitar **0,9 milidetik per putaran**!
Kenapa segila itu? Karena T ikut **kuadrat** jari-jari. Jari-jari menyusut 50.000×, periodenya menyusut 50.000² = 2,5 miliar kali. Inilah kenapa pulsar bisa berputar ratusan kali per detik — fisika SMA yang sama, skala kosmik.

**Contoh 4 — tumbukan rotasi.** Piringan A (I = 2 kg·m², ω = 5 rad/s) bertumbukan dengan piringan B diam (I = 3 kg·m²) dan menempel. Cari ω gabungan dan energi yang hilang.

*Pembahasan:*
L kekal: 2·5 + 3·0 = (2+3)·ω → 10 = 5ω → **ω = 2 rad/s**. Ek_awal = ½·2·25 = 25 J; Ek_akhir = ½·5·4 = 10 J; 15 J (60%) hilang jadi panas — analog tumbukan tak lenting.

## Miskonsepsi Umum

- ❌ "Pas peseluncur mempercepat putaran, ada gaya luar yang mendorongnya." → ✅ Tidak ada. Yang berubah cuma **distribusi massa** (I). Gaya tarik tangan itu gaya **dalam** — torsi luar tetap nol, jadi L kekal dan ω naik sendiri.
- ❌ "Kalau L kekal, energi kinetik rotasi juga pasti kekal." → ✅ **Salah besar.** L = I·ω kekal, tapi Ek = ½·I·ω². Saat I mengecil dan ω membesar, Ek justru **naik** (energi dari otot) atau saat dua benda menempel Ek **turun** (jadi panas). L dan Ek itu dua besaran berbeda.
- ❌ "Momen inersia I itu sifat tetap benda, kayak massa." → ✅ I tergantung **di mana** massa berada relatif terhadap poros. Benda yang sama bisa punya I beda kalau bentuk/posisinya diubah — itulah kunci kenapa peseluncur bisa mengatur kecepatannya.
- ❌ "Momentum sudut cuma soal benda yang muter, kayak roda." → ✅ Benda yang **bergerak lurus** pun punya momentum sudut terhadap suatu titik: L = m·v·d, dengan d jarak tegak lurus lintasan ke titik itu.

## Koneksi & Aplikasi

- **Nyambung ke momentum linear (kelas 10):** seluruh bab ini adalah kembaran rotasi dari kekekalan momentum p. Tumbukan dua piringan yang menempel = tumbukan tak lenting versi putar. Kuasai analoginya, separuh rumus rotasi langsung kebayang.
- **Nyambung ke momen inersia (Bag. sebelumnya):** kekekalan L baru berguna kalau kamu bisa hitung I. Di sinilah rumus ⅖mR², ½mR², mR² yang sudah kamu pelajari dipakai sungguhan.
- **Di dunia nyata:** roda gyro pada drone dan satelit menjaga arah karena L "ngotot" tetap; helikopter butuh rotor ekor supaya badannya nggak ikut berputar; penyelam merapatkan tubuh untuk menambah salto. Kekekalan L juga menjelaskan mengapa gasing tetap tegak saat berputar kencang.
- **Fenomena alam — mengapa bintang neutron berputar sangat cepat:** ketika bintang masif runtuh menjadi bintang neutron, jari-jarinya menyusut drastis (dari ~700.000 km jadi ~10 km). Karena tak ada torsi luar, momentum sudut kekal. Momen inersia mengecil hingga ~10¹² kali lipat, sehingga ω membesar dengan faktor yang sama. Inilah yang menghasilkan pulsar — bintang neutron yang berputar ratusan kali per detik sambil memancarkan gelombang radio seperti lampu suar kosmik.
- **Aplikasi dalam olahraga:** pesenam dan penyelam memanfaatkan kekekalan L untuk melakukan salto ganda atau trik di udara. Saat lepas landas dengan momentum sudut awal tertentu, mereka merapatkan tubuh (I kecil) sehingga ω besar — cukup untuk menyelesaikan 2–3 putaran sebelum masuk air. Sesaat sebelum masuk, mereka merentangkan tubuh (I besar) sehingga ω mengecil, memudahkan posisi masuk yang rapi tanpa cipratan besar.
- **Reaction wheel pada satelit:** satelit tidak memiliki "udara" untuk didorong oleh baling-baling biasa. Sebagai gantinya, ia menggunakan reaction wheel — roda bermotor yang diputar oleh listrik dari panel surya. Saat roda diputar searah jarum jam, satelit sendiri berputar ke arah berlawanan (kekekalan L). Dengan mengatur kecepatan tiga roda yang saling tegak lurus, satelit bisa mengubah orientasinya di luar angkasa tanpa setetes bahan bakar.
- **Gyroscope dan presesi:** gasing yang berputar tidak mudah jatuh karena momentum sudutnya "ngotot" mempertahankan arah. Saat kamu mencoba memiringkannya, sumbu putar tidak langsung jatuh — ia bergerak melingkar lambat yang disebut **presesi**. Inilah prinsip yang membuat kompas giroskopik di kapal dan pesawat tidak terpengaruh goyangan badan kapal, selalu menunjuk utara sejati.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Pesenam berputar dengan I = 6 kg·m² dan ω = 2 rad/s. Ia merapatkan tubuh sampai I = 3 kg·m². Berapa ω barunya?
2. Komidi putar (I = 500 kg·m²) berputar 4 rad/s. Seorang anak (anggap titik massa, I_anak = 100 kg·m² di posisi itu) melompat naik dan ikut berputar. Berapa ω gabungannya?
3. Pada soal nomor 1, hitung energi kinetik rotasi sebelum dan sesudah. Naik atau turun? Dari mana asal/perginya energi itu?
4. (HOTS) Dua piringan identik (I masing-masing = 0,5 kg·m²). Piringan A berputar 10 rad/s searah jarum jam, piringan B berputar 10 rad/s **berlawanan** arah. Keduanya digabung menempel. Berapa ω gabungannya, dan ke mana perginya seluruh energi kinetik awal?

## Kunci Jawaban

1. L kekal: 6·2 = 3·ω → ω = 12/3 = **4 rad/s**. (I separuh → ω dua kali lipat.)
2. L kekal: 500·4 + 100·0 = (500+100)·ω → 2000 = 600·ω → **ω ≈ 3,33 rad/s**.
3. Ek awal = ½·6·2² = 12 J; Ek akhir = ½·3·4² = 24 J. **Naik 12 J.** Energinya dari **otot pesenam** yang kerja menarik tubuh melawan gaya sentrifugal.
4. Perhatikan arah! L harus dijumlah dengan tanda: ambil searah jarum jam = positif. L_total = (+0,5·10) + (−0,5·10) = **0**. Jadi (1,0)·ω = 0 → **ω = 0**, sistem berhenti total. Seluruh energi awal (½·0,5·10² × 2 = 50 J) berubah jadi **panas dan bunyi** saat keduanya saling menggesek.

## Rangkuman

- **Momentum sudut L = I·ω** adalah kembaran rotasi dari momentum linear p = m·v — turunkan dari L = r·m·v dengan v = ω·r.
- **Hukum kekekalan:** kalau Στ = 0 maka ΔL = 0, sehingga **I₁·ω₁ = I₂·ω₂**. Dasarnya: Στ = ΔL/Δt.
- I mengecil → ω membesar; I membesar → ω mengecil. Gaya internal tidak melanggar kekekalan.
- **L kekal ≠ energi kekal.** Ek = ½·I·ω² bisa naik (kerja otot) atau turun (gesekan jadi panas). Selalu cek keduanya terpisah.
- Saat menjumlah L beberapa benda, **perhatikan arah putar** (searah = +, berlawanan = −).
