---
source_slug: fisika-elastisitas-gerak-harmonik-fase-f
part: 5
part_title: Gerak Harmonik Sederhana
label: "Fisika - Elastisitas & Gerak Harmonik Sederhana (Fase F) — Bahan Ajar · Bag. 5: Gerak Harmonik Sederhana"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Elastisitas dan Gerak Harmonik Sederhana
difficulty: Sedang
---
# Gerak Harmonik Sederhana

## Tujuan Bagian

Di bagian ini kita kupas tuntas gerak bolak-balik yang teratur — dari ayunan sampai pegas. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** simpangan GHS bentuknya sinus, bukan asal naik-turun.
- Menurunkan sendiri dari mana v = Aω·cos(ωt) dan a = −ω²y datang — bukan cuma hafal.
- Paham **kenapa** kecepatan maksimum di tengah tapi percepatan maksimum di ujung.
- Mengerjakan soal pegas dan bandul dari yang santai sampai yang bikin mikir (HOTS).
- Lolos dari jebakan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Geraknya Berbentuk Sinus?

Coba bayangkan kamu narik beban di ujung pegas, lalu lepas. Pertanyaannya: kenapa benda itu nggak langsung balik ke tengah lalu diam? Dan kenapa pola naik-turunnya **mulus banget**, bukan patah-patah?

Kuncinya satu kalimat: **gaya pemulih sebanding dengan simpangan**, dan arahnya selalu balik ke titik setimbang. Itu isi dari F = −k·y. Tanda minus itu bukan hiasan — dia bilang "ke mana pun kamu menyimpang, aku tarik ke arah sebaliknya". Simpang ke atas (y positif) → gaya ke bawah. Simpang ke bawah (y negatif) → gaya ke atas. Selalu menentang.

Nah, masukkan ini ke Hukum II Newton (F = m·a):

m·a = −k·y → a = −(k/m)·y

Perhatikan baik-baik: **percepatan sebanding dengan simpangan, tapi arahnya berlawanan.** Makin jauh kamu menyimpang, makin keras benda "dicambuk" balik ke tengah. Sebaliknya, pas lewat titik setimbang (y = 0), nggak ada percepatan sama sekali — benda cuma "meluncur" karena momentumnya.

Kita beri nama angka (k/m) itu **ω²** (omega kuadrat), sehingga:

**a = −ω²·y**

Inilah ciri khas GHS — definisi sebenarnya. Kapan pun kamu lihat percepatan yang bunyinya "minus konstanta kali simpangan", itu pasti GHS.

**Lalu kenapa sinus?** Begini intuisinya. Bayangkan sebuah titik berputar di lingkaran dengan laju tetap. Kalau kamu lihat bayangannya saja di satu sumbu (proyeksinya), bayangan itu bolak-balik mulus — persis GHS. Posisi bayangan terhadap waktu mengikuti kurva **sinus**. Makanya ω disebut "kecepatan **sudut**", walau bendanya cuma maju-mundur lurus: dia mewarisi ritme dari gerak melingkar tersembunyi itu.

Dari proyeksi gerak melingkar itu juga rumus turunannya jatuh sendiri:

- Simpangan: **y = A·sin(ωt)** — A itu amplitudo, simpangan terjauh.
- Kecepatan = seberapa cepat y berubah → **v = A·ω·cos(ωt)**. (Turunan sin jadi cos.)
- Percepatan = seberapa cepat v berubah → **a = −A·ω²·sin(ωt) = −ω²·y**. Cocok dengan yang tadi!

Sekarang lihat trik manisnya. y pakai sin, v pakai cos. Saat sin = 0 (di tengah), cos = 1 (maksimum) — dan sebaliknya. Itu sebabnya **saat simpangan nol, kecepatan justru maksimum**, dan saat simpangan maksimum (di ujung), kecepatan nol. Mereka selalu "gantian".

**Yuk turunkan kecepatan maksimum & percepatan maksimum:**
- v terbesar saat cos(ωt) = 1 → **v_maks = A·ω** (terjadi di y = 0, titik setimbang).
- a terbesar saat |y| = A → **a_maks = A·ω²** (terjadi di titik terjauh, y = A).

Dan satu rumus bonus yang sering nyelametin di soal — kecepatan di sembarang simpangan y (dari identitas sin² + cos² = 1):

**v = ω·√(A² − y²)**

Cek logikanya: kalau y = 0 → v = ωA (maksimum, benar). Kalau y = A → v = 0 (berhenti sesaat di ujung, benar). Mantap.

**Dari mana periode pegas dan bandul?** Ingat ω² = k/m untuk pegas. Karena ω = 2π/T, maka:

T = 2π/ω = 2π·√(m/k)

Untuk bandul, gaya pemulihnya datang dari komponen berat (mg·sin θ ≈ mg·θ untuk sudut kecil), dan kalau kamu kerjakan aljabarnya keluar ω² = g/L, sehingga:

T = 2π·√(L/g)

> **Kenapa massa bandul nggak ngaruh?** Massa muncul dua kali: di gaya pemulih (mg, makin berat makin kuat ditarik) DAN di kelembaman (m, makin berat makin malas bergerak). Keduanya saling **coret**. Jadi yang tersisa cuma L dan g. Itu sebabnya jam bandul kuno bisa berdetak konsisten bertahun-tahun — selama panjang talinya tetap.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah beban 0,5 kg digantung pada pegas k = 200 N/m lalu digetarkan. Hitung periode dan frekuensinya. (π ≈ 3,14)

*Pembahasan:*
Tinggal masuk rumus pegas.
T = 2π·√(m/k) = 6,28·√(0,5/200) = 6,28·√0,0025 = 6,28 × 0,05 = **0,314 s**.
f = 1/T = 1/0,314 ≈ **3,18 Hz**. Artinya beban bergetar sekitar 3 kali tiap detik.

**Contoh 2 — Mulai mikir.** Benda ber-GHS dengan amplitudo A = 10 cm dan ω = 4 rad/s. Berapa kecepatannya saat simpangan y = 6 cm? Dan berapa kecepatan maksimumnya?

*Pembahasan:*
Pakai rumus bonus v = ω·√(A² − y²). Samakan satuan dulu (pakai cm boleh, asal konsisten):
v = 4·√(10² − 6²) = 4·√(100 − 36) = 4·√64 = 4 × 8 = **32 cm/s**.
v_maks = A·ω = 10 × 4 = **40 cm/s** (di titik setimbang).
Masuk akal — di y = 6 cm benda belum sampai tengah, jadi belum ngebut penuh.

**Contoh 3 — Menantang (HOTS).** Sebuah bandul punya periode 2 s di Bumi (g = 10 m/s²). Bandul yang sama dibawa ke planet yang gravitasinya **4 kali** Bumi, lalu talinya juga diperpanjang jadi 4 kali semula. Berapa periodenya sekarang?

*Pembahasan:*
Jangan hitung L dulu — main rasio aja, lebih cepat.
T = 2π·√(L/g). T baru / T lama = √( (L_baru/L_lama) ÷ (g_baru/g_lama) ).
L jadi 4×, g jadi 4× → rasio di dalam akar = 4/4 = 1.
Jadi T_baru = T_lama × √1 = **2 s**. Sama persis!
Pelajaran: memperpanjang tali (memperbesar T) dan memperbesar gravitasi (memperkecil T) di sini saling membatalkan. Selalu cek perubahan **bersama-sama**, bukan satu-satu.

## Miskonsepsi Umum

- ❌ "Di titik setimbang gayanya paling besar karena bendanya paling cepat." → ✅ Justru kebalikannya. Di titik setimbang y = 0, jadi F = −k·y = **0** dan percepatannya nol. Benda cepat di sana bukan karena lagi didorong, tapi karena momentum dari perjalanan sebelumnya. Gaya & percepatan justru **maksimum di ujung**, saat benda sesaat berhenti.
- ❌ "Kecepatan dan percepatan maksimum terjadi di tempat yang sama." → ✅ Nggak pernah. v maksimum di tengah (y = 0), a maksimum di ujung (y = A). Mereka selalu di posisi yang berlawanan — ingat trik sin vs cos.
- ❌ "Periode pegas bergantung pada amplitudo — ditarik makin jauh makin lama." → ✅ Tidak. T = 2π√(m/k) cuma soal massa dan kekakuan. Ditarik lebih jauh bikin benda menempuh jarak lebih panjang, tapi juga melaju lebih kencang — keduanya pas saling imbang, periodenya tetap. Ini disebut **isokron**.
- ❌ "Bandul yang bebannya lebih berat ayunannya lebih lambat." → ✅ Massa beban tidak berpengaruh sama sekali (untuk simpangan kecil). Yang menentukan hanya panjang tali L dan gravitasi g.

## Koneksi & Aplikasi

- **Nyambung ke Hukum Hooke (bagian sebelumnya):** F = −k·y itu Hukum Hooke yang kamu pelajari di elastisitas, cuma sekarang dipakai sebagai **gaya pemulih**. Konstanta pegas k yang sama persis muncul lagi di ω² = k/m. Jadi dua bab ini sebenarnya satu cerita.
- **Nyambung ke gerak melingkar:** ω di GHS adalah ω yang sama di gerak melingkar — karena GHS itu "bayangan" gerak melingkar beraturan. Kalau kamu kuasai satu, yang lain jadi gratis.
- **Sehari-hari:** ayunan taman, senar gitar yang dipetik, bandul jam dinding, sampai sistem suspensi (per + peredam) mobil — semuanya GHS. Bahkan getaran atom dalam kristal pun didekati sebagai pegas-pegas kecil ber-GHS.
- **Mengapa GHS disebut "harmonik"?** Istilah "harmonik" berasal dari musik. Senar gitar yang bergetar menghasilkan nada dasar (frekuensi f₁) dan nada-nada atas (harmonik) pada frekuensi 2f₁, 3f₁, dan seterusnya. Getaran senar ini persis GHS — simpangan tiap titik pada senar mengikuti fungsi sinus, dan superposisi dari beberapa mode getaran (harmonik) inilah yang menghasilkan warna suara (timbre) yang khas dari setiap alat musik. Biola, piano, dan seruling semuanya memanfaatkan GHS untuk menghasilkan nada — perbedaannya hanya pada bentuk gelombang berdiri yang terbentuk.
- **Bandul sederhana dan bandul kerucut:** selain bandul sederhana (ayunan bolak-balik pada bidang datar), ada juga **bandul kerucut** (conical pendulum) di mana beban bergerak melingkar horizontal sementara tali membentuk kerucut. Dalam kasus ini, komponen gaya tegangan tali menyediakan gaya sentripetal untuk gerak melingkar, bukan gaya pemulih untuk GHS. Namun proyeksi gerak bandul kerucut ke salah satu sumbu tetap menunjukkan pola sinus — ini bukti lain bahwa GHS adalah "bayangan" gerak melingkar beraturan yang kamu pelajari di Konsep Mendalam.
- **Getaran pada bangunan saat gempa:** setiap bangunan memiliki frekuensi alami sendiri yang ditentukan oleh massa struktur dan kekakuannya (mirip T = 2π√(m/k) untuk pegas). Saat gempa mengguncang dengan frekuensi yang mendekati frekuensi alami bangunan, terjadi **resonansi** — getaran membesar secara dramatis dan bisa meruntuhkan gedung. Inilah sebabnya bangunan di daerah rawan gempa dirancang dengan frekuensi alami yang sangat berbeda dari frekuensi gempa tipikal, atau dilengkapi peredam massa (tuned mass damper) yang bertindak seperti "bandul raksasa" di dalam gedung untuk menyerap energi getaran.
- **Alat pencatat denyut jantung (EKG) dan gelombang otak (EEG):** sinyal yang direkam oleh EKG dan EEG pada dasarnya adalah superposisi dari banyak osilator harmonik. Denyut jantung yang normal memiliki pola ritmis yang bisa didekati sebagai GHS dengan frekuensi tertentu. Ketika ada gangguan (aritmia), pola sinus yang teratur berubah menjadi tak beraturan — ini adalah contoh **getaran tak harmonik** yang menyimpang dari GHS ideal. Dokter membaca penyimpangan dari pola GHS ini untuk mendiagnosis penyakit.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah beban 2 kg pada pegas bergetar dengan periode 0,5π s. Berapa konstanta pegasnya?
2. Benda ber-GHS punya amplitudo 5 cm dan frekuensi 2 Hz. Hitung kecepatan maksimum dan percepatan maksimumnya. (π ≈ 3,14)
3. Sebuah benda ber-GHS dengan A = 8 cm dan ω = 5 rad/s. Berapa kecepatannya saat simpangan 4 cm?
4. Bandul punya periode 1 s. Berapa panjang talinya harus diubah agar periodenya jadi 2 s? (g tetap)
5. (HOTS) Dua pegas identik (masing-masing k) menahan satu beban m: kalau dipasang **paralel** (berdampingan), ekuivalennya jadi 2k. Apa pengaruhnya ke periode dibanding satu pegas saja — lebih cepat atau lebih lambat, dan berapa kali?

### Kunci Jawaban

1. T = 2π√(m/k) → 0,5π = 2π√(2/k) → √(2/k) = 0,25 → 2/k = 0,0625 → **k = 32 N/m**.
2. ω = 2πf = 2·3,14·2 = 12,56 rad/s. v_maks = A·ω = 0,05·12,56 ≈ **0,628 m/s**; a_maks = A·ω² = 0,05·12,56² ≈ **7,89 m/s²**.
3. v = ω√(A² − y²) = 5·√(8² − 4²) = 5·√(64 − 16) = 5·√48 ≈ 5·6,93 ≈ **34,6 cm/s**.
4. T ∝ √L. Mau T jadi 2× → L harus jadi **4×** panjang semula.
5. k naik jadi 2k. T = 2π√(m/k), jadi T ∝ 1/√k. k naik 2× → T turun jadi 1/√2 ≈ **0,71×** (lebih cepat). Pegas paralel = lebih kaku → getaran lebih rapat.

## Rangkuman

- **GHS** adalah gerak bolak-balik dengan gaya pemulih F = −k·y; ciri sejatinya **a = −ω²·y** (percepatan sebanding simpangan, arah berlawanan).
- Geraknya berbentuk sinus karena itu "bayangan" gerak melingkar beraturan: y = A·sin(ωt), v = Aω·cos(ωt).
- **v maksimum (= Aω) di titik setimbang**; **a maksimum (= Aω²) di titik terjauh** — selalu di posisi berlawanan. Rumus serbaguna: v = ω√(A² − y²).
- **Periode pegas** T = 2π√(m/k); **periode bandul** T = 2π√(L/g). Keduanya **tidak** bergantung amplitudo (isokron).
- Massa bandul tak berpengaruh karena efeknya saling coret di gaya pemulih dan kelembaman.
