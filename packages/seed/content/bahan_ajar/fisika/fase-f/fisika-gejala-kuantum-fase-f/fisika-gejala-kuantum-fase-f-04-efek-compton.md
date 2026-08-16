---
source_slug: fisika-gejala-kuantum-fase-f
part: 4
part_title: Efek Compton
label: "Fisika - Gejala Kuantum (Fase F) — Bahan Ajar · Bag. 4: Efek Compton"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Gejala Kuantum
difficulty: Menantang (HOTS)
---
# Efek Compton

## Tujuan Bagian

Di bagian ini kita kupas tuntas tumbukan paling terkenal di fisika kuantum: foton vs elektron. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** panjang gelombang sinar-X bisa bertambah setelah memantul — bukan cuma hafal "frekuensinya turun".
- Memahami dari mana rumus pergeseran Compton Δλ = λ_C·(1 − cos θ) berasal, dan kenapa massa elektron muncul di situ.
- Mengerjakan soal dari yang santai sampai HOTS yang menggabungkan kekekalan energi dan momentum.
- Lolos dari jebakan klasik yang bikin teman-temanmu salah hitung.

## Konsep Mendalam: Kenapa Cahaya Bisa "Menumbuk"?

Di ringkasan kamu sudah dengar: efek Compton itu tumbukan foton dengan elektron, dan panjang gelombang foton jadi lebih panjang. Tapi pertanyaan yang jarang dijawab: **kenapa harus begitu? Kok gelombang bisa "menumbuk" seperti bola?**

Coba pikirkan dulu apa yang aneh di sini. Kalau cahaya itu murni gelombang, harusnya yang terjadi sederhana: gelombang datang menggoyang elektron, elektron ikut bergetar dengan frekuensi yang **sama**, lalu memancarkan ulang gelombang dengan frekuensi yang **sama** juga. Tidak ada alasan panjang gelombang berubah. Tapi kenyataannya berubah — dan makin miring arah pantulnya, makin besar perubahannya. Gelombang murni tidak bisa menjelaskan ini.

Nah, Compton ambil langkah berani: anggap saja foton itu **partikel betulan**, seperti bola biliar yang punya energi *dan* momentum. Momentum foton:

> **p = E/c = h/λ**

Dari mana p = E/c? Dari relativitas: untuk partikel tak bermassa seperti foton, energi dan momentum terikat oleh E = p·c. Lalu energi foton kita sudah tahu dari efek fotolistrik, E = h·f = h·c/λ. Gabungkan: p = E/c = h·c/(λ·c) = **h/λ**. Jadi makin pendek panjang gelombang (sinar-X, gamma), makin besar momentum foton — itu sebabnya Compton pakai sinar-X, bukan cahaya tampak. Foton sinar-X cukup "berat pukulannya" untuk menendang elektron secara terukur.

**Sekarang intinya: kenapa λ bertambah?** Bayangkan bola biliar cepat (foton) menabrak bola diam (elektron). Setelah tumbukan, bola penabrak pasti **kehilangan sebagian energi** ke bola yang ditabrak — ini hukum kekekalan energi, mau tumbukan apa pun begitu. Foton kehilangan energi berarti E_akhir < E_awal. Karena E = h·c/λ, energi turun ⟺ λ **naik**. Itulah pergeseran Compton. Foton tidak bisa "pelan" seperti bola (kecepatannya selalu c), jadi satu-satunya cara dia membawa energi lebih sedikit adalah dengan **memperpanjang panjang gelombangnya**.

**Yuk lihat dari mana rumus Δλ datang.** Tuliskan dua kekekalan untuk tumbukan 2 dimensi foton (datang, lalu terhambur sudut θ) dan elektron (awalnya diam):
- Kekekalan energi: h·c/λ + m_e·c² = h·c/λ' + E_elektron
- Kekekalan momentum (dua komponen): momentum foton awal = momentum foton akhir + momentum elektron.

Kalau kamu selesaikan aljabarnya secara relativistik (ini di luar Fase F, tapi alurnya: kuadratkan persamaan momentum, gabungkan dengan energi, eliminasi besaran elektron), semua suku elektron lenyap dan tersisa hasil yang elegan:

> **Δλ = λ' − λ = (h / (m_e·c)) · (1 − cos θ)**

Perhatikan tiga hal penting dari rumus ini:
- **Massa elektron (m_e) di penyebut**, bukan massa atom. Compton berinteraksi dengan elektron *bebas/lemah terikat*. Kalau foton menumbuk seluruh atom (jauh lebih berat), Δλ jadi ribuan kali lebih kecil — praktis nol.
- Faktor **(1 − cos θ)** mengatur seberapa "miring" tumbukan. Tabrakan serempet (θ kecil) → transfer energi kecil → Δλ kecil. Tabrakan adu kepala (θ → 180°) → transfer maksimum.
- **Δλ tidak bergantung pada λ awal!** Pergeserannya selalu sebesar itu, mau sinar-X-nya keras atau lunak. Yang berubah adalah seberapa *terasa* pergeseran itu secara relatif.

Kuantitas **λ_C = h/(m_e·c) ≈ 2,43×10⁻¹² m** disebut **panjang gelombang Compton elektron**. Ini semacam "satuan pergeseran" — skala alami sebesar mana foton bisa menggeser λ saat menumbuk elektron.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sinar-X dihamburkan pada sudut θ = 90° oleh elektron bebas. Berapa pergeseran panjang gelombangnya? (λ_C = 2,43×10⁻¹² m)

*Pembahasan:*
Tinggal masukkan ke rumus. cos 90° = 0, jadi:
Δλ = λ_C·(1 − cos 90°) = 2,43×10⁻¹² · (1 − 0) = **2,43×10⁻¹² m**.
Persis satu panjang gelombang Compton. Gampang kok kalau sudutnya 90° — faktornya jadi 1.

**Contoh 2 — Mulai mikir.** Foton sinar-X dengan λ = 1,00×10⁻¹¹ m menumbuk elektron diam dan terhambur ke sudut 60°. Berapa panjang gelombang foton setelah hamburan, dan berapa energi yang diserahkan ke elektron?

*Pembahasan:*
Cari dulu pergeserannya. cos 60° = 0,5, jadi:
Δλ = 2,43×10⁻¹² · (1 − 0,5) = 2,43×10⁻¹² · 0,5 = 1,215×10⁻¹² m.
Panjang gelombang akhir: λ' = λ + Δλ = 1,00×10⁻¹¹ + 0,1215×10⁻¹¹ = **1,12×10⁻¹¹ m**.
Energi yang diserahkan = energi yang hilang dari foton = E − E' = hc/λ − hc/λ'.
hc = 6,63×10⁻³⁴ · 3×10⁸ ≈ 1,989×10⁻²⁵ J·m.
E = 1,989×10⁻²⁵ / 1,00×10⁻¹¹ = 1,989×10⁻¹⁴ J.
E' = 1,989×10⁻²⁵ / 1,12×10⁻¹¹ ≈ 1,776×10⁻¹⁴ J.
E_elektron = E − E' ≈ **2,1×10⁻¹⁵ J**. Itulah energi kinetik yang dibawa kabur elektron.

**Contoh 3 — Menantang (HOTS).** Pada hamburan Compton, kapan elektron mendapat energi kinetik **terbesar**, dan kenapa? Lalu jelaskan kenapa cahaya tampak (λ ≈ 5×10⁻⁷ m) hampir mustahil menunjukkan efek Compton yang terukur, padahal Δλ-nya sama saja dengan sinar-X.

*Pembahasan:*
Bagian pertama: elektron dapat energi terbesar saat foton menyerahkan energi paling banyak, yaitu saat Δλ maksimum. Δλ maksimum terjadi saat (1 − cos θ) maksimum, alias **θ = 180°** (foton berbalik arah, tumbukan adu kepala). Masuk akal — sama seperti bola biliar yang ditabrak lurus dari depan menerima dorongan paling kuat.
Bagian kedua, ini intinya: Δλ memang **selalu** sekitar 2,43×10⁻¹² m, tak peduli λ awal. Tapi yang kita ukur adalah perubahan *relatif* Δλ/λ.
- Untuk sinar-X (λ ~ 10⁻¹¹ m): Δλ/λ ~ 2,4×10⁻¹²/10⁻¹¹ ≈ 0,24 → pergeseran 24%, **jelas terlihat**.
- Untuk cahaya tampak (λ ~ 5×10⁻⁷ m): Δλ/λ ~ 2,4×10⁻¹²/5×10⁻⁷ ≈ 5×10⁻⁶ → pergeseran 0,0005%, **tenggelam, tak terdeteksi**.
Jadi rahasianya bukan di rumus, tapi di skala. Compton butuh foton ber-λ pendek supaya pergeseran tetap itu jadi fraksi besar yang bisa diukur. Inilah kenapa percobaan ini wajib pakai sinar-X.

## Miskonsepsi Umum

- ❌ "Efek Compton membuktikan foton punya energi." → ✅ Yang membuktikan energi foton itu **efek fotolistrik** (E = h·f). Efek Compton membuktikan sesuatu yang *baru*: foton juga punya **momentum** (p = h/λ). Dua percobaan, dua bukti berbeda — jangan tertukar.
- ❌ "Panjang gelombang foton berubah karena elektronnya bergerak menjauhi sumber." → ✅ Ini bukan efek Doppler. λ bertambah karena foton **menyerahkan sebagian energinya** ke elektron saat tumbukan; energi turun memaksa λ naik (E = hc/λ). Murni soal kekekalan energi-momentum, bukan gerak relatif pengamat.
- ❌ "Makin pendek λ sinar-X yang datang, makin besar Δλ-nya." → ✅ Δλ **tidak bergantung pada λ awal** sama sekali — hanya pada sudut θ dan massa elektron. Yang berubah cuma seberapa *terlihat* pergeseran itu secara relatif (Δλ/λ).
- ❌ "Di sudut θ = 0° tidak terjadi tumbukan." → ✅ θ = 0° artinya foton lewat lurus tanpa berbelok, jadi Δλ = 0 — foton praktis tak menyerahkan energi. Bukan berarti tak ada interaksi, tapi transfer energinya nol karena tidak ada "serempetan".

## Koneksi & Aplikasi

- **Nyambung ke efek fotolistrik (Bag. sebelumnya):** fotolistrik kasih E = h·f, Compton kasih p = h/λ. Digabung, foton jadi partikel utuh: punya energi *dan* momentum. Ini batu bata untuk **dualisme gelombang-partikel** dan hipotesis de Broglie (kalau foton bersifat partikel, kenapa elektron tidak bisa bersifat gelombang?).
- **Radioterapi kanker:** saat sinar gamma/sinar-X energi tinggi masuk ke jaringan tubuh, hamburan Compton adalah cara utama radiasi menyerahkan energinya ke sel — dasar perhitungan dosis yang membunuh sel tumor.
- **Astronomi sinar gamma & keamanan:** teleskop Compton dan detektor di bandara/pelabuhan mengandalkan pola hamburan Compton untuk mengenali sumber dan energi radiasi.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (λ_C = 2,43×10⁻¹² m; hc ≈ 1,989×10⁻²⁵ J·m)

1. Sinar-X terhambur pada sudut 180°. Berapa pergeseran panjang gelombangnya?
2. Foton terhambur pada sudut 60°. Berapa Δλ-nya? (cos 60° = 0,5)
3. Sebuah foton ber-λ = 2,40×10⁻¹² m terhambur 90°. Berapa λ' setelah hamburan?
4. Pada sudut hamburan berapa elektron menerima energi kinetik **paling kecil** (selain θ = 0°), dan kenapa?
5. (HOTS) Dua percobaan memakai sudut hamburan sama (90°) tapi λ awal berbeda: percobaan A pakai λ = 2,43×10⁻¹² m, percobaan B pakai λ = 2,43×10⁻¹¹ m. Di percobaan mana *fraksi* energi foton yang hilang lebih besar? Jelaskan.

### Kunci Jawaban

1. cos 180° = −1 → Δλ = λ_C·(1 − (−1)) = 2·λ_C = **4,86×10⁻¹² m** (pergeseran maksimum).
2. Δλ = 2,43×10⁻¹² · (1 − 0,5) = **1,215×10⁻¹² m**.
3. Δλ = λ_C·(1 − 0) = 2,43×10⁻¹² m → λ' = 2,40×10⁻¹² + 2,43×10⁻¹² = **4,83×10⁻¹² m** (λ hampir dua kali lipat — pergeseran besar karena λ awal sangat pendek).
4. Energi terkecil saat Δλ terkecil, yaitu θ paling kecil. Mendekati θ → 0° transfer energi mendekati nol; jadi makin kecil sudut (serempetan tipis), makin sedikit energi yang berpindah ke elektron.
5. Δλ sama di kedua percobaan (90° → 2,43×10⁻¹² m). Tapi fraksi energi hilang ~ Δλ/λ. Percobaan A: 2,43×10⁻¹²/2,43×10⁻¹² = 1 (λ hampir dua kali, energi turun ~50%). Percobaan B: 2,43×10⁻¹²/2,43×10⁻¹¹ = 0,1 (energi turun ~9%). **Percobaan A** kehilangan fraksi energi jauh lebih besar — λ awal yang lebih pendek bikin pergeseran tetap itu terasa lebih besar.

## Rangkuman

- **Efek Compton (1923):** foton sinar-X menumbuk elektron bebas seperti bola biliar; foton terhambur dengan λ **lebih panjang** karena menyerahkan sebagian energi ke elektron.
- Bukti kunci: foton punya **momentum p = h/λ = E/c** — melengkapi efek fotolistrik (yang membuktikan energi foton).
- Rumus pergeseran: **Δλ = (h/m_e·c)·(1 − cos θ) = λ_C·(1 − cos θ)**, dengan λ_C ≈ 2,43×10⁻¹² m.
- Δλ **hanya** bergantung sudut θ (dan massa elektron), **tidak** pada λ awal. Maksimum di θ = 180°, nol di θ = 0°.
- Butuh sinar-X (λ pendek) supaya pergeseran tetap itu jadi fraksi besar yang terukur — cahaya tampak tak menunjukkannya.
