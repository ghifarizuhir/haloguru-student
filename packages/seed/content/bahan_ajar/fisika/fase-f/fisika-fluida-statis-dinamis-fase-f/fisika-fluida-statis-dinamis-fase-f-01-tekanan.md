---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 1
part_title: Tekanan
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 1: Tekanan"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Tekanan

## Tujuan Bagian

Di bagian ini kita kupas konsep tekanan sampai ke akarnya — bukan cuma hafal P = F/A. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gaya yang sama bisa terasa beda banget tergantung luasnya.
- Memahami arti fisis "pascal" dan kenapa satuannya N/m², bukan sekadar rumus.
- Membedakan dengan tegas mana yang **gaya** dan mana yang **tekanan** — dua hal yang sering ketuker.
- Menyelesaikan soal dari yang santai sampai yang bikin mikir, termasuk yang melibatkan dua bidang tekan berbeda.

## Konsep Mendalam: Kenapa Luas Ikut Menentukan?

Coba pikirkan satu pengalaman yang pasti pernah kamu rasain. Kalau kamu menekan telapak tangan ke meja sekuat tenaga, tangannya nggak kenapa-kenapa. Tapi kalau gaya yang **sama persis** itu kamu salurkan lewat ujung paku, paku itu bisa nembus kayu. Gayanya sama. Yang beda cuma satu: **luas tempat gaya itu mendarat.**

Nah dari sini muncul pertanyaan: kenapa luas ngaruh? Intuisinya begini — gaya itu kayak "porsi makanan" yang harus dibagi ke seluruh permukaan yang ditekan. Kalau permukaannya luas, tiap titik cuma kebagian sedikit. Kalau permukaannya sempit, tiap titik kebagian banyak. **Tekanan itu ukuran "jatah gaya per satuan luas"**, bukan total gayanya.

Makanya rumusnya disusun begini:

- **P = F / A**

dengan:
- P = tekanan, satuannya **pascal (Pa)**, di mana 1 Pa = 1 N/m²
- F = komponen gaya yang **tegak lurus** permukaan (newton, N)
- A = luas bidang yang ditekan (m²)

Perhatikan baik-baik kata "tegak lurus" itu. Yang bikin tekanan cuma gaya yang **menekan masuk** ke permukaan. Kalau kamu menggeser tangan menyamping di meja, gaya itu nggak nambah tekanan — itu gesekan, arahnya sejajar permukaan, bukan menekan.

**Yuk maknai satuannya.** Kenapa pascal = N/m²? Karena pascal itu literally "berapa newton yang ditanggung tiap satu meter persegi". Jadi 500 Pa artinya: bayangin permukaan seluas 1 m², dan di atasnya nempel beban yang menekan dengan 500 N. Satuan ini "menceritakan" definisinya sendiri — begitu kamu lihat N/m², kamu langsung tahu ini gaya dibagi luas.

Satu hal penting yang sering kelewat: dalam P = F/A, **F dan A harus pasangan yang cocok**. F adalah gaya yang menekan bidang tertentu, dan A adalah luas bidang **yang ditekan F itu** — bukan luas sembarang. Salah pasangin keduanya, hasilnya ngaco. Ini sumber error paling sering, jadi simpan baik-baik.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah kotak bermassa 10 kg diletakkan di atas meja. Alas kotak berukuran 0,5 m × 0,4 m. Hitung tekanan kotak pada meja (g = 10 m/s²).

*Pembahasan:*
Cari dulu gaya tekannya. Yang menekan meja itu **berat** kotak:
F = m·g = 10 · 10 = 100 N.
Luas alas: A = 0,5 · 0,4 = 0,2 m².
P = F/A = 100 / 0,2 = **500 Pa**.
Artinya tiap 1 m² meja menanggung tekanan setara 500 N. Selesai — tinggal pasang rumus.

**Contoh 2 — Mulai mikir.** Kotak yang sama (10 kg) sekarang kamu **dirikan** sehingga yang nempel ke meja cuma sisi sempitnya, 0,5 m × 0,2 m. Berapa tekanannya sekarang, dan berapa kali lipat dibanding posisi tidur tadi?

*Pembahasan:*
Beratnya **nggak berubah** — tetap F = 100 N (massa kotak kan sama, posisi nggak nambah berat).
Yang berubah cuma luas tekan: A = 0,5 · 0,2 = 0,1 m².
P = 100 / 0,1 = **1.000 Pa**.
Dibanding 500 Pa tadi, tekanannya jadi **2 kali lipat**. Masuk akal kan? Luasnya kita pangkas setengah (0,2 → 0,1 m²), gaya tetap, jadi tiap titik kebagian dua kali lebih banyak. Inilah kenapa berdiri satu kaki terasa lebih "menekan" daripada dua kaki.

**Contoh 3 — Menantang (HOTS).** Seekor gajah 4.000 kg berdiri dengan keempat kaki, tiap telapak kaki luasnya 0,1 m². Seorang perempuan 50 kg berdiri satu kaki dengan sepatu hak runcing, luas tumitnya cuma 0,0001 m² (1 cm²). Siapa yang memberi tekanan lebih besar ke lantai? (g = 10)

*Pembahasan:*
Hitung masing-masing — jangan tertipu sama berat.
Gajah: F = 4.000 · 10 = 40.000 N, ditanggung **4 kaki**, jadi total luas A = 4 · 0,1 = 0,4 m².
P_gajah = 40.000 / 0,4 = **100.000 Pa**.
Perempuan: F = 50 · 10 = 500 N, ditumpu **satu** tumit, A = 0,0001 m².
P_perempuan = 500 / 0,0001 = **5.000.000 Pa**.
Hasilnya: tumit hak runcing menekan **50 kali lebih kuat** daripada kaki gajah, padahal gajah 80 kali lebih berat! Rahasianya di luas: tumit itu 1.000 kali lebih sempit dari telapak gajah. Inilah kenapa hak tinggi bisa melubangi lantai kayu, sedangkan gajah enggak.

## Miskonsepsi Umum

- ❌ "Benda yang lebih berat selalu memberi tekanan lebih besar." → ✅ Belum tentu. Tekanan = gaya **dibagi luas**. Gajah jauh lebih berat dari hak sepatu, tapi karena kakinya lebar, tekanannya malah jauh lebih kecil. Berat besar + luas besar bisa kalah sama berat kecil + luas mungil.
- ❌ "Tekanan dan gaya itu sama, cuma beda nama." → ✅ Beda satuan, beda makna. Gaya (N) itu dorongan total; tekanan (Pa) itu gaya per luas. Satu gaya 100 N bisa menghasilkan tekanan apa saja, tergantung disebar ke luas berapa.
- ❌ "Kalau kotak didirikan, beratnya nambah karena lebih tinggi." → ✅ Berat cuma bergantung pada massa, bukan posisi. Didirikan atau ditidurkan, F-nya tetap. Yang berubah cuma A, dan itulah yang mengubah tekanan.
- ❌ "Semua gaya yang mengenai permukaan menambah tekanan." → ✅ Cuma komponen yang **tegak lurus** permukaan. Gaya yang menggeser sejajar permukaan (gesekan) tidak masuk hitungan P = F/A.

## Koneksi & Aplikasi

- **Pondasi buat bab berikutnya:** konsep "gaya per luas" ini adalah fondasi tekanan hidrostatis (P = ρgh) dan Hukum Pascal di bagian-bagian selanjutnya. Kuasai P = F/A dulu, biar pas masuk fluida kamu nggak bingung dari mana datangnya tekanan.
- **Desain sehari-hari:** pisau diasah tajam, jarum suntik diruncingkan, paku dibuat lancip — semua sengaja dibikin **luas kecil** biar tekanannya gede dan gampang menembus. Sebaliknya, ski salju, ban traktor, dan kaki unta dibuat **lebar** biar tekanannya kecil dan nggak amblas di salju/pasir.
- **Keselamatan:** tali ransel yang lebar terasa lebih nyaman daripada tali tipis karena beban yang sama disebar ke luas bahu yang lebih besar — tekanannya turun, pundak nggak sakit.
- **Tekanan dalam tubuh manusia:** paru-paru dan pembuluh darah kita bekerja dengan tekanan yang terukur. Tekanan darah sistolik normal sekitar 120 mmHg (≈ 16.000 Pa) di atas tekanan atmosfer. Alat pengukur tekanan darah (tensimeter) sebenarnya mengukur **tekanan gauge** — selisih tekanan darah terhadap atmosfer. Jika tekanan darah terlalu tinggi, dinding arteri bisa rusak karena menahan tegangan berlebih. Inilah mengapa hipertensi berbahaya: tekanan besar pada luas penampang pembuluh yang sempit menghasilkan tegangan dinding yang bisa merobek arteri.
- **Tekanan pada benda cair vs benda padat:** beda utama fluida dan padat adalah fluida menekan ke **segala arah**, sedangkan padat hanya menekan ke **bawah** (ke arah gaya gravitasi). Inilah sebabnya dinding wadah air juga harus kuat menahan tekanan, tidak hanya dasarnya. Konsep ini akan kamu pakai di bagian tekanan hidrostatis nanti — tekanan dalam fluida diam bekerja ke semua arah dengan besar yang sama pada kedalaman yang sama.
- **Desain pakaian antipeluru:** rompi antipeluru menggunakan prinsip penyebaran tekanan. Saat peluru menghantam rompi, serat Kevlar yang kuat menyebarkan gaya tumbukan ke area yang sangat luas — mengurangi tekanan pada titik tumbukan hingga di bawah ambang batas tembus kulit. Tanpa penyebaran ini, gaya yang terkonsentrasi di ujung peluru yang runcing (luas sangat kecil) akan menghasilkan tekanan raksasa yang mampu menembus jaringan tubuh.
- **Mengapa pisau harus tajam:** pisau yang tajam memiliki mata pisau dengan luas permukaan yang sangat kecil (hampir seperti garis). Saat kamu menekan dengan gaya tertentu, tekanan di ujung pisau menjadi sangat besar sehingga mudah memotong bahan. Inilah alasan yang sama mengapa jarum suntik bisa menembus kulit dengan gaya yang relatif kecil — ujung jarum yang runcing memiliki luas penampang hanya sepersekian milimeter persegi, menghasilkan tekanan jutaan pascal.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah balok memberi gaya 240 N pada lantai lewat alas seluas 0,3 m². Berapa tekanannya?
2. Seorang anak 40 kg berdiri dengan dua kaki, total luas telapak 0,02 m² (g = 10). Berapa tekanan ke lantai? Lalu berapa tekanannya kalau ia berdiri satu kaki?
3. Sebuah meja memberi tekanan 800 Pa lewat empat kaki yang masing-masing luasnya 0,0025 m². Berapa berat total meja?
4. (HOTS) Dua kotak punya berat sama. Kotak A beralas 0,2 m² memberi tekanan 600 Pa. Kotak B memberi tekanan 1.500 Pa. Berapa luas alas kotak B, dan apa artinya secara fisik?

### Kunci Jawaban

1. P = F/A = 240 / 0,3 = **800 Pa**.
2. Dua kaki: F = 40·10 = 400 N; P = 400 / 0,02 = **20.000 Pa**. Satu kaki: luas jadi 0,01 m² → P = 400 / 0,01 = **40.000 Pa** (dua kali lipat).
3. Tiap kaki: F = P·A = 800 · 0,0025 = 2 N. Empat kaki → total berat = 4 · 2 = **8 N** (massa 0,8 kg).
4. Berat sama: F = P·A = 600 · 0,2 = 120 N. Untuk kotak B: A = F/P = 120 / 1.500 = **0,08 m²**. Artinya alas B lebih sempit (0,08 < 0,2 m²), jadi tekanannya lebih besar walau beratnya identik — sekali lagi, luaslah penentunya.

## Rangkuman

- **Tekanan = gaya per satuan luas: P = F/A**, satuannya pascal (Pa) = N/m² — satuan yang sudah "menceritakan" definisinya sendiri.
- Yang dihitung hanya gaya yang **tegak lurus** permukaan, dan A harus luas bidang yang ditekan gaya itu (pasangan F–A harus cocok).
- Gaya sama + luas mengecil → tekanan membesar. Itu sebabnya benda runcing mudah menembus dan benda lebar tidak amblas.
- **Berat besar ≠ tekanan besar.** Bandingkan gajah vs hak sepatu — luas yang menentukan, bukan berat semata.
- Konsep ini fondasi untuk tekanan hidrostatis dan Hukum Pascal di bagian berikutnya.
