---
source_slug: fisika-usaha-energi-daya-fase-f
part: 2
part_title: Usaha oleh Gaya Berubah
label: "Fisika - Usaha, Energi & Daya (Fase F) — Bahan Ajar · Bag. 2: Usaha oleh Gaya Berubah"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Usaha, Energi, dan Daya
difficulty: Sedang
---
# Usaha oleh Gaya Berubah

## Tujuan Bagian

Di bagian ini kita kupas usaha ketika gayanya **nggak tetap** — naik-turun sepanjang lintasan. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** rumus W = F·s·cos θ tiba-tiba "rusak" begitu gayanya berubah.
- Menurunkan sendiri kenapa **usaha = luas di bawah grafik F–s**, bukan sekadar hafal.
- Menurunkan rumus pegas W = ½·k·x² dari nol, bukan menelannya bulat-bulat.
- Mengerjakan soal dari yang santai sampai yang bikin mikir (HOTS), dan lolos dari jebakan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Rumus Lama Ngambek?

Coba ingat lagi rumus andalanmu: W = F · s · cos θ. Rapi, gampang. Tapi ada satu syarat tersembunyi yang sering dilupakan — **F harus tetap** sepanjang perjalanan. Pertanyaannya: kalau gayanya berubah, F yang mana yang kamu masukkan? Yang di awal? Di akhir? Rata-ratanya?

Bayangkan kamu menarik karet gelang. Di awal, narik gampang banget — gayanya kecil. Makin jauh ditarik, makin berat, gayanya makin besar. Kalau kamu paksa pakai satu nilai F, hasilnya pasti salah: kekecilan kalau pakai F awal, kegedean kalau pakai F akhir.

**Nah, ide kuncinya begini.** Kalau dalam potongan yang **sangat pendek** — sebut saja Δs — gayanya nyaris nggak sempat berubah. Di potongan sependek itu, F boleh kita anggap konstan, jadi usaha kecilnya:

ΔW = F · Δs

Tinggal kita iris seluruh lintasan jadi ribuan potongan mungil, hitung F·Δs di tiap potongan, lalu jumlahkan semua:

W = Σ F · Δs

Sekarang perhatikan: F·Δs itu **tinggi × lebar** — alias luas satu batang tipis di bawah grafik F terhadap s. Menjumlahkan semua batang tipis itu = **luas total di bawah grafik F–s**. Itulah kenapa:

> **Usaha = luas daerah di bawah grafik gaya (F) terhadap perpindahan (s).**

Inilah versi "dewasa" dari W = F·s. Kalau grafiknya datar (gaya konstan), luasnya persegi panjang dan kamu balik lagi ke rumus lama. Rumus lama itu cuma **kasus khusus** dari yang ini.

**Yuk pakai geometri biasa.** Selama bentuk grafiknya bisa kamu kenali, kamu nggak butuh kalkulus — cukup rumus luas SD:

- **Gaya konstan** → grafik **persegi panjang**: W = s × F. (ini W = F·s yang itu-itu juga)
- **Gaya naik lurus dari nol** (khas pegas) → grafik **segitiga**: W = ½ × s × F_maks.
- **Gaya naik lurus dari F₁ ke F₂** → grafik **trapesium**: W = ½ × (F₁ + F₂) × s.

**Sekarang turunkan rumus pegas.** Pegas patuh pada Hukum Hooke: makin jauh diregangkan dari posisi setimbang, makin besar gaya yang melawan — F = k·x, dengan k konstanta pegas (N/m). Karena F naik lurus dari 0 (saat x = 0) sampai k·x (saat simpangan x), grafiknya **segitiga** dengan alas x dan tinggi k·x. Jadi:

W = ½ × alas × tinggi = ½ × x × (k·x) = **½ · k · x²**

Lihat kan? Rumus W = ½·k·x² itu bukan turun dari langit — dia cuma luas segitiga. Dan angka inilah energi yang **tersimpan** di pegas, yang nanti bisa dilepas lagi (kita bahas di bagian energi potensial).

**Gaya yang berubah tidak linear.** Kalau grafiknya melengkung (bukan garis lurus), luas di bawah kurva tetap bisa dihitung dengan membagi kurva jadi trapesium-trapesium kecil — metode numerik. Tapi di fisika SMA, kamu cukup tahu: untuk bentuk melengkung, luasnya lebih kecil dari segitiga dengan tinggi yang sama.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah gaya bekerja pada benda dan naik lurus dari 0 N saat s = 0 sampai 40 N saat s = 6 m. Hitung usaha totalnya.

*Pembahasan:*
Grafik F–s naik lurus dari nol → bentuknya **segitiga**, alas 6 m, tinggi 40 N.
W = ½ × alas × tinggi = ½ × 6 × 40 = **120 J**. Selesai, tinggal luas segitiga.

**Contoh 2 — Mulai mikir.** Pegas punya konstanta k = 200 N/m. Kamu regangkan dari posisi setimbang sampai 10 cm. (a) Berapa usaha yang kamu lakukan? (b) Berapa usaha **tambahan** untuk meregangkan dari 10 cm ke 20 cm?

*Pembahasan:*
Awas satuan: 10 cm = 0,1 m, 20 cm = 0,2 m.
(a) W = ½·k·x² = ½ × 200 × (0,1)² = ½ × 200 × 0,01 = **1 J**.
(b) Trik: hitung total dari 0 sampai 0,2 m, lalu kurangi bagian 0–0,1 m.
W(0→0,2) = ½ × 200 × (0,2)² = ½ × 200 × 0,04 = 4 J.
W tambahan = 4 − 1 = **3 J**.
Perhatikan: jaraknya sama-sama 10 cm, tapi tahap kedua butuh **tiga kali lipat** usaha! Karena pegas makin jauh makin keras — energi pegas naik mengikuti x², bukan x.

**Contoh 3 — Menantang (HOTS).** Sebuah gaya menarik benda sepanjang sumbu-x. Grafik F–s-nya: dari s = 0 sampai s = 4 m gaya tetap +30 N; dari s = 4 m sampai s = 7 m gaya **turun lurus** dari +30 N ke 0; lalu dari s = 7 m sampai s = 9 m gaya jadi **−20 N** (melawan gerak, konstan). Hitung usaha total dari s = 0 sampai s = 9 m.

*Pembahasan:*
Pecah grafik jadi tiga potongan, hitung luas masing-masing, jaga tandanya.
- Potongan 1 (0→4 m): persegi panjang. W₁ = 30 × 4 = +120 J.
- Potongan 2 (4→7 m): segitiga, alas 3 m, tinggi 30 N. W₂ = ½ × 3 × 30 = +45 J.
- Potongan 3 (7→9 m): persegi panjang di bawah sumbu, gaya −20 N sepanjang 2 m. W₃ = −20 × 2 = **−40 J**.
W_total = 120 + 45 − 40 = **+125 J**.
Inti HOTS-nya: luas **di bawah** sumbu dihitung **negatif** karena gaya melawan perpindahan. Usaha bisa positif, nol, atau negatif — grafik mengurus tandanya otomatis kalau kamu jujur soal arah.

**Contoh 4 — HOTS: Dua pegas seri.** Pegas A (k = 200 N/m) dan B (k = 400 N/m) disambung seri, lalu ditarik dengan gaya 50 N. Berapa energi total yang tersimpan?

*Pembahasan:*
Pada pegas seri, gaya yang dialami sama. Pertambahan panjang pegas A: x_A = F/k_A = 50/200 = 0,25 m. Pegas B: x_B = 50/400 = 0,125 m.
Energi total = ½·k_A·x_A² + ½·k_B·x_B² = ½·200·(0,25)² + ½·400·(0,125)² = ½·200·0,0625 + ½·400·0,015625 = 6,25 + 3,125 = **9,375 J**.
Coba cek dengan pegas pengganti: k_total = (1/200 + 1/400)⁻¹ = 133,3 N/m, x_total = 0,375 m, E = ½·133,3·(0,375)² ≈ 9,375 J. Sama!

## Miskonsepsi Umum

- ❌ "Pakai gaya rata-rata aja, (F_awal + F_akhir)/2, selalu beres." → ✅ Itu **cuma** valid kalau gayanya berubah **lurus** (linear). Untuk grafik melengkung, rata-rata ujung-ke-ujung salah; yang selalu benar adalah **luas** sebenarnya di bawah grafik.
- ❌ "Meregangkan pegas dari 10 ke 20 cm butuh usaha sama dengan dari 0 ke 10 cm, kan jaraknya sama." → ✅ Tidak. Karena F = k·x makin besar, energinya ikut x². Tahap kedua butuh **3×** lipat (lihat Contoh 2). Jarak sama ≠ usaha sama saat gaya berubah.
- ❌ "Luas di bawah grafik selalu positif, jadi usaha selalu positif." → ✅ Luas di **bawah sumbu** (gaya berlawanan arah gerak) dihitung **negatif**. Usaha negatif artinya gaya menyerap energi gerak, bukan menambah.
- ❌ "W = ½·k·x² itu rumus baru yang beda dari usaha = luas grafik." → ✅ Sama persis — ½·k·x² **adalah** luas segitiga di bawah grafik F = k·x. Satu prinsip, bukan dua.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** usaha untuk menekan/meregangkan pegas, ½·k·x², itu sendiri menjadi **energi potensial pegas** yang tersimpan. Begitu dilepas, energi itu balik lagi jadi energi kinetik — fondasi hukum kekekalan energi.
- **Nyambung ke teorema usaha–energi:** total usaha semua gaya (= luas grafik gaya total) sama dengan perubahan energi kinetik benda. Jadi grafik F–s ini bukan sekadar trik hitung, tapi jembatan ke seluruh bab energi.
- **Sehari-hari:** suspensi mobil dan motor meredam guncangan dengan menyimpan energi di pegas (½·k·x²); makin dalam tertekan, makin banyak energi terserap. Busur panah juga: tarikan tangan jadi luas grafik F–x, lalu dilempar balik ke anak panah. Bahkan tali bungee dan trampolin pakai prinsip yang sama.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Gaya naik lurus dari 10 N saat s = 0 menjadi 50 N saat s = 8 m. Berapa usaha total? (petunjuk: trapesium)
2. Pegas dengan k = 400 N/m ditekan sejauh 5 cm. Berapa energi yang tersimpan?
3. Sebuah pegas menyimpan 8 J energi saat diregangkan 4 cm. Berapa konstanta pegas k-nya?
4. Grafik F–s: konstan +25 N dari s = 0 sampai 3 m, lalu turun lurus ke 0 N pada s = 6 m. Hitung usaha total dari 0 sampai 6 m.
5. (HOTS) Dua pegas, A dengan k = 100 N/m dan B dengan k = 300 N/m, diregangkan dengan **gaya akhir yang sama** sebesar 30 N. Pegas mana yang menyimpan energi lebih besar, dan berapa kali lipat?

## Kunci Jawaban

1. Trapesium: W = ½ × (10 + 50) × 8 = ½ × 60 × 8 = **240 J**.
2. 5 cm = 0,05 m. W = ½·k·x² = ½ × 400 × (0,05)² = ½ × 400 × 0,0025 = **0,5 J**.
3. 8 = ½ × k × (0,04)² → 8 = ½ × k × 0,0016 = 0,0008·k → k = 8 / 0,0008 = **10.000 N/m**.
4. Persegi panjang (0→3 m): 25 × 3 = 75 J. Segitiga (3→6 m): ½ × 3 × 25 = 37,5 J. Total = **112,5 J**.
5. Gaya akhir sama → F = k·x, jadi x = F/k. Energi = ½·k·x² = ½·k·(F/k)² = F²/(2k). Energi berbanding terbalik dengan k. Karena k_B = 3·k_A, pegas **A menyimpan 3× lebih besar** dari B. (Pegas lebih lembek meregang lebih jauh untuk gaya sama, jadi menyimpan lebih banyak energi.)

## Rangkuman

- Rumus W = F·s·cos θ cuma berlaku saat gaya **konstan** — ia kasus khusus, bukan rumus universal.
- Saat gaya berubah, iris lintasan jadi potongan kecil F·Δs lalu jumlahkan → hasilnya **usaha = luas di bawah grafik F–s**.
- Kenali bentuk grafik: persegi panjang (konstan), segitiga (naik dari nol), trapesium (naik dari F₁ ke F₂); luas di bawah sumbu = usaha **negatif**.
- Pegas patuh F = k·x, grafiknya segitiga, jadi usahanya **W = ½·k·x²** — sama dengan energi yang tersimpan, dan tumbuh mengikuti x² (bukan x).
- Karena ikut x², meregangkan pegas lebih jauh jauh lebih "mahal" energinya — jarak sama belum tentu usaha sama.

## Soal Tantangan Eksplorasi

**Eksplorasi 1 — Pegas paralel vs seri.** Dua pegas identik (k = 300 N/m) disusun paralel dan seri. Bandingkan energi tersimpan jika diregangkan 0,05 m.

*Pembahasan:* Paralel: k = 600 N/m, W = ½·600·0,05² = **0,75 J**. Seri: k = 150 N/m, W = ½·150·0,05² = **0,1875 J**. Paralel simpan 4× energi lebih pada regangan sama — lebih kaku dan butuh gaya lebih besar.

**Eksplorasi 2 — Grafik F–s kompleks.** Gaya dari 0–2 m: F = 10 N; 2–5 m: F = 5 N; 5–7 m: F = −8 N. Hitung W total.

*Pembahasan:* W₁ = 10·2 = 20 J; W₂ = 5·3 = 15 J; W₃ = −8·2 = −16 J. Total = **19 J**. Usaha positif bersih → benda dipercepat. Fase 5–7 m: usaha negatif (gaya melawan).

## Kaitan dengan Topik Lain

**Energi kinetik:** Usaha total = ΔEk. **Energi potensial pegas:** W = ½·k·x² = energi tersimpan. **Hukum Hooke:** F = k·x → grafik segitiga. **Aplikasi:** Suspensi, busur, trampolin, bungee.

### Ringkasan Rumus

| Bentuk Grafik | Usaha | Contoh Gaya |
|---|---|---|
| Persegi panjang | F·s | Gaya konstan |
| Segitiga | ½ × F_maks × s | Pegas (F = kx, mulai 0) |
| Trapesium | ½(F₁+F₂)·s | Gaya naik dari F₁ ke F₂ |
| Di bawah sumbu | Luas negatif | Gaya melawan gerak |
