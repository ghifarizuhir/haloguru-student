---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 3
part_title: Hukum Pascal
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 3: Hukum Pascal"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Hukum Pascal

## Tujuan Bagian

Di bagian ini kita bedah tuntas Hukum Pascal dan sistem hidrolik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** tekanan yang kamu beri ke fluida tertutup diteruskan sama besar ke segala arah — bukan cuma hafal bunyinya.
- Menurunkan sendiri rumus F₁/A₁ = F₂/A₂ dan paham dari mana "keuntungan mekanis" itu muncul.
- Mengerti **harga** yang harus dibayar: gaya bisa dilipatgandakan, tapi tidak ada yang gratis.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), dan lolos dari jebakan yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Gaya Kecil Bisa Jadi Gaya Besar?

Coba pikirkan dulu satu hal aneh ini: di bengkel, seseorang menekan tuas dongkrak pelan-pelan pakai tangan, dan tiba-tiba mobil seberat satu ton terangkat. Dari mana datangnya "kekuatan ekstra" itu? Apa kita melanggar hukum kekekalan energi? Tenang — nggak. Rahasianya ada di satu sifat fluida yang gampang kamu lupakan.

**Mulai dari tekanan.** Ingat, tekanan itu P = F/A — gaya dibagi luas. Nah, fluida (zat cair) punya sifat unik: dia **nggak bisa ditekan** (incompressible) dan **mengalir mengisi ruang**. Kalau kamu kasih tekanan di satu titik fluida yang terkurung dalam ruang tertutup, fluida itu nggak punya tempat kabur. Satu-satunya yang bisa dia lakukan: **meneruskan tekanan itu utuh ke setiap titik dindingnya**, sama besar, ke segala arah. Itulah bunyi Hukum Pascal:

> **Tekanan yang diberikan pada fluida dalam ruang tertutup diteruskan sama besar ke segala arah.**

Kenapa "sama besar"? Karena kalau ada satu titik yang tekanannya lebih kecil, fluida bakal mengalir ke sana sampai tekanannya rata lagi. Fluida itu malas — dia selalu cari setimbang. Jadi pada keadaan diam, tekanan dari gaya luar pasti seragam di seluruh fluida.

**Yuk turunkan rumus hidroliknya sendiri.** Bayangkan tabung berisi minyak dengan dua piston: yang kecil luasnya A₁, yang besar luasnya A₂. Kamu tekan piston kecil dengan gaya F₁.
- Tekanan yang kamu buat di piston kecil: P₁ = F₁ / A₁.
- Hukum Pascal bilang tekanan ini diteruskan utuh ke piston besar: P₂ = P₁.
- Di piston besar: P₂ = F₂ / A₂.

Samakan keduanya:

**F₁ / A₁ = F₂ / A₂  →  F₂ = F₁ × (A₂ / A₁)**

dengan:
- F₁ = gaya pada penampang kecil (N), A₁ = luas penampang kecil
- F₂ = gaya angkat pada penampang besar (N), A₂ = luas penampang besar

Karena A₂ lebih besar dari A₁, faktor (A₂/A₁) bernilai lebih dari 1 — jadi F₂ pasti lebih besar dari F₁. Inilah **keuntungan mekanis** KM = A₂ / A₁. Kalau A₂ = 50 × A₁, gayamu dilipatgandakan 50 kali. Tekanan yang sama, tapi karena luasnya 50 kali lebih besar, gayanya (P × A) ikut 50 kali lebih besar.

> **Tidak ada yang gratis — ini kuncinya.** Kenapa ini bukan melanggar kekekalan energi? Karena yang dilipatgandakan cuma **gaya**, bukan **energi**. Usaha = gaya × jarak harus tetap sama: W₁ = W₂, jadi F₁·d₁ = F₂·d₂. Kalau gayamu naik 50×, maka jaraknya turun 50×. Untuk mengangkat mobil naik 1 cm, kamu harus menekan piston kecil sejauh 50 cm. Fluida tak bisa ditekan, jadi volume yang dipindahkan sama: A₁·d₁ = A₂·d₂. Kamu menukar **jarak** untuk dapat **gaya** — persis seperti tuas atau katrol.

**Syarat berlaku:** fluida harus terkurung penuh dalam ruang tertutup, tak ada gelembung udara (udara bisa ditekan → tekanan bocor), dan kita abaikan beda ketinggian kedua piston (kalau pistonnya beda tinggi banget, ada tambahan tekanan ρgh — tapi untuk soal Fase F biasanya diabaikan).

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah dongkrak hidrolik punya penampang kecil 4 cm² dan penampang besar 200 cm². Piston kecil ditekan gaya 150 N. Berapa gaya angkat maksimum di penampang besar?

*Pembahasan:*
Tinggal pakai rumus — luasnya sama-sama cm², jadi nggak perlu diubah ke m² (yang penting konsisten).
F₂ = F₁ × (A₂/A₁) = 150 × (200/4) = 150 × 50 = **7.500 N**.
Keuntungan mekanisnya 50 kali. Gaya 150 N (setara mengangkat ~15 kg) jadi 7.500 N — cukup angkat mobil. Selesai, masukkan rumus.

**Contoh 2 — Mulai mikir.** Pada dongkrak yang sama (A₁ = 4 cm², A₂ = 200 cm²), kamu mau mengangkat mobil **setinggi 2 cm**. Berapa jauh kamu harus menekan piston kecil, dan berapa kali?

*Pembahasan:*
Volume minyak yang dipindahkan sama di kedua sisi: A₁·d₁ = A₂·d₂.
d₁ = d₂ × (A₂/A₁) = 2 cm × (200/4) = 2 × 50 = **100 cm = 1 meter**.
Jadi untuk naik 2 cm, piston kecil harus turun total 1 m. Kalau sekali tekan cuma bisa 5 cm, kamu perlu 100/5 = **20 kali pompa**. Inilah harga keuntungan mekanis: gaya enteng, tapi kamu memompa berkali-kali. Energinya tetap kekal.

**Contoh 3 — Menantang (HOTS).** Dua piston hidrolik, kecil (A₁) dan besar (A₂ = 80 cm²). Di piston besar diletakkan beban 400 N. Ternyata untuk menahannya, di piston kecil cukup diberi gaya 25 N, **tapi** piston kecil posisinya 0,5 m lebih **tinggi** dari piston besar. Minyak berdensitas 800 kg/m³, g = 10 m/s². Berapa luas A₁ sebenarnya?

*Pembahasan:*
Jangan asal pakai F₁/A₁ = F₂/A₂ — di sini kedua piston beda tinggi, jadi ada tambahan tekanan hidrostatik. Karena piston kecil lebih tinggi, kolom minyak setinggi h menambah tekanan di piston bawah (besar).
Setimbang tekanan di dasar:  P₁ + ρgh = P₂
F₁/A₁ + ρgh = F₂/A₂
Hitung tekanan hidrostatik: ρgh = 800 × 10 × 0,5 = 4.000 Pa.
Tekanan piston besar: P₂ = F₂/A₂ = 400 / (80×10⁻⁴ m²) = 400 / 0,008 = 50.000 Pa.
Maka P₁ = P₂ − ρgh = 50.000 − 4.000 = 46.000 Pa.
A₁ = F₁ / P₁ = 25 / 46.000 ≈ **5,4 × 10⁻⁴ m² ≈ 5,4 cm²**.
Kalau beda tinggi diabaikan (cara polos), kamu dapat A₁ = 25/50.000 = 5 cm² — meleset. Beda tinggi itu yang bikin soal ini HOTS.

## Miskonsepsi Umum

- ❌ "Dongkrak hidrolik menciptakan energi/tenaga ekstra dari ketiadaan." → ✅ Tidak ada energi baru. Yang dilipatgandakan cuma **gaya**, dengan menukar **jarak**: gaya naik 50×, jarak tempuh piston turun 50×. Usaha masuk = usaha keluar.
- ❌ "Tekanan diteruskan makin besar ke penampang yang lebih luas." → ✅ Yang sama besar di mana-mana adalah **tekanan** (P₁ = P₂). Yang jadi besar adalah **gaya** (F = P × A), karena luasnya yang besar — bukan tekanannya.
- ❌ "Satuan luas harus selalu diubah ke m² dulu." → ✅ Karena A₁ dan A₂ saling dibagi (rasio), satuannya boleh tetap cm² **asalkan keduanya sama**. Tapi kalau menghitung tekanan (P = F/A) dalam Pascal, A wajib m².
- ❌ "Kalau diameter piston jadi 2 kali, gayanya juga 2 kali." → ✅ Gaya ikut **luas**, dan luas ∝ diameter². Diameter 2× → luas 4× → gaya **4×**. Hati-hati membedakan jari-jari/diameter dengan luas.

## Koneksi & Aplikasi

- **Nyambung ke Tekanan Hidrostatik (bagian sebelumnya):** rumus murni Pascal mengabaikan beda tinggi piston. Begitu pistonnya beda ketinggian, kamu harus tambahkan ρgh — persis konsep tekanan hidrostatik. Dua bagian ini sebenarnya satu cerita tekanan fluida diam.
- **Mirip pengungkit & katrol:** sama-sama "mesin sederhana" yang menukar jarak demi gaya. Keuntungan mekanis hidrolik = A₂/A₁, analog dengan rasio lengan pada tuas.
- **Di dunia nyata:** rem hidrolik mobil (injakan pedal kecil → gaya jepit kampas rem besar di empat roda sekaligus), dongkrak & lift mobil bengkel, kursi dokter gigi, alat berat ekskavator, sampai mesin press hidrolik di pabrik yang bisa memipihkan baja.
- **Rem hidrolik mobil — sistem yang mengandalkan Hukum Pascal:** saat kamu menginjak pedal rem, gaya dari kakimu diteruskan ke master silinder yang berisi minyak rem. Tekanan dari master silinder diteruskan secara merata melalui pipa-pipa rem ke setiap kaliper roda (empat roda sekaligus). Karena luas piston kaliper lebih besar dari luas piston master silinder, gaya jepit di kampas rem menjadi jauh lebih besar daripada gaya injakan kakimu. Inilah yang memungkinkan mobil berton-ton berhenti hanya dengan injakan kaki yang relatif ringan. Sistem ini juga memastikan keempat roda mendapatkan tekanan pengereman yang **sama**, sehingga mobil tidak oleng saat mengerem mendadak.
- **Perbandingan hidrolik dengan sistem mekanis:** sebelum sistem hidrolik ditemukan, rem mobil menggunakan sistem mekanis berupa kabel dan tuas. Sistem mekanis memiliki beberapa kelemahan: gaya tidak terdistribusi merata ke semua roda, kabel bisa kendor atau putus, dan keuntungan mekanis terbatas oleh geometri tuas. Sistem hidrolik mengatasi semua ini karena fluida meneruskan tekanan secara merata ke segala arah, pipa bisa dibelokkan mengikuti sasis mobil, dan keuntungan mekanis hanya ditentukan oleh rasio luas piston — bisa diatur sesuai kebutuhan.
- **Hukum Pascal pada alat berat:** ekskavator, buldoser, dan alat berat lainnya menggunakan sistem hidrolik untuk menggerakkan lengan dan bucket-nya. Pompa hidrolik menekan oli ke dalam silinder, dan katup kontrol mengarahkan oli ke silinder yang diinginkan. Karena luas piston silinder besar, gaya yang dihasilkan mampu mengangkat beban puluhan ton. Keunggulan lain sistem hidrolik adalah kemampuannya memberikan gaya yang sangat halus dan terkontrol — operator ekskavator bisa memecahkan telur tanpa memecahkan kuningnya menggunakan bucket raksasa, berkat kontrol tekanan hidrolik yang presisi.
- **Penerapan dalam pesawat terbang:** sistem kemudi pesawat modern (flight control system) menggunakan aktuator hidrolik untuk menggerakkan flap, rudder, dan aileron. Gaya yang dibutuhkan untuk membelokkan permukaan kontrol di kecepatan tinggi sangat besar — tidak mungkin dilakukan pilot hanya dengan kekuatan otot. Sistem hidrolik menggandakan gaya dari tuas kontrol pilot, memungkinkan satu orang mengendalikan pesawat seberat ratusan ton. Sistem ini dirancang dengan redundansi: biasanya ada tiga sistem hidrolik independen untuk mengantisipasi kebocoran pada salah satu sistem.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Pompa hidrolik punya A₁ = 5 cm² dan A₂ = 250 cm². Gaya 200 N ditekan di piston kecil. Berapa gaya angkat di piston besar dan berapa keuntungan mekanisnya?
2. Sebuah dongkrak harus mengangkat beban 12.000 N, sementara orang hanya mampu menekan 300 N di piston kecil. Berapa perbandingan luas A₂ : A₁ minimal yang diperlukan?
3. Piston kecil berdiameter 2 cm, piston besar berdiameter 10 cm. Jika piston kecil ditekan 50 N, berapa gaya angkat di piston besar? (Hati-hati: pakai luas, bukan diameter.)
4. (HOTS) Pada dongkrak A₁ = 4 cm², A₂ = 100 cm², kamu memompa piston kecil 10 kali, tiap pompa sejauh 8 cm. Berapa tinggi beban di piston besar terangkat? Lalu jelaskan kenapa hasilnya jauh lebih kecil dari 80 cm.

## Kunci Jawaban

1. F₂ = 200 × (250/5) = 200 × 50 = **10.000 N**; KM = 250/5 = **50 kali**.
2. F₂/F₁ = A₂/A₁ → 12.000/300 = **40 : 1**.
3. Luas ∝ diameter². A₂/A₁ = (10/2)² = 25. F₂ = 50 × 25 = **1.250 N**. (Kalau salah pakai diameter langsung 10/2 = 5, dapat 250 N — keliru.)
4. Total tekan piston kecil: d₁ = 10 × 8 = 80 cm. Volume sama: A₁·d₁ = A₂·d₂ → d₂ = d₁ × (A₁/A₂) = 80 × (4/100) = **3,2 cm**. Beban cuma naik 3,2 cm karena luas piston besar 25× lebih besar, jadi minyak yang sama mengangkatnya 25× lebih pendek — gaya besar dibayar dengan jarak kecil.

## Rangkuman

- **Hukum Pascal:** tekanan pada fluida tertutup diteruskan sama besar ke segala arah, karena fluida tak bisa ditekan dan selalu cari setimbang.
- Rumus hidrolik: F₁/A₁ = F₂/A₂ → F₂ = F₁ × (A₂/A₁). Yang seragam itu **tekanan**, yang membesar itu **gaya** (sebab luasnya besar).
- **Keuntungan mekanis** KM = A₂/A₁. Tapi tak ada yang gratis: gaya naik N kali, jarak pompa turun N kali (A₁·d₁ = A₂·d₂) — usaha tetap kekal.
- Gaya ikut **luas**, dan luas ∝ diameter² — diameter 2× berarti gaya 4×.
- Rumus murni Pascal berlaku saat beda tinggi piston diabaikan; kalau pistonnya beda tinggi, tambahkan tekanan hidrostatik ρgh.
