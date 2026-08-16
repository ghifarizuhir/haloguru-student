---
source_slug: matematika-turunan-fase-f
part: 1
part_title: Definisi Turunan dari Limit
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 1: Definisi Turunan dari Limit"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah mempelajari bagian ini, kamu akan:
- Memahami **mengapa** turunan didefinisikan melalui limit dan intuisi geometrisnya yang mendalam
- Menjelaskan proses "tali busur menjadi garis singgung" dan hubungannya dengan nilai h yang semakin kecil
- Menghitung turunan dari berbagai fungsi **langsung dari definisi limit** (bukan memakai aturan)
- Memahami kaitan antara kontinuitas dan diferensiabilitas — dan kapan fungsi tidak punya turunan
- Mengenali miskonsepsi umum tentang limit yang menghalangi pemahaman turunan

## Konsep Mendalam

### Mengapa Limit? Intuisi Garis Singgung

Coba bayangkan kamu sedang di puncak bukit yang berbentuk parabola. Kamu ingin tahu: **seberapa curam tanjakan di tempat saya berdiri sekarang?** Jawaban pertama yang mungkin muncul: hitung gradien garis yang menghubungkan titik saya ke titik lain di kurva. Tapi masalahnya, gradien garis itu tergantung pilihan titik kedua — berbeda titik, berbeda gradien!

Solusinya genius: ambil titik kedua yang semakin dan semakin dekat dengan titik saya. Semakin dekat, garis penghubung itu semakin mewakili "kemiringan sesaat". Pada batasnya (ketika jarak mendekati nol), garis itu menjadi **garis singgung** — inilah definisi turunan!

Secara formal, turunan f′(x) adalah:

$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

Mari kita pahami notasi ini:
- **f(x+h) − f(x)** = perubahan nilai fungsi (naik atau turun)
- **h** = perubahan input (jarak horizontal antara dua titik)
- **[f(x+h) − f(x)] / h** = gradien tali busur
- **lim(h→0)** = ambil jarak mendekati nol

Perhatian: limit di sini **penting sekali**. Kita tidak benar-benar menghitung untuk h = 0 (karena itu akan jadi 0/0), melainkan melihat apa yang terjadi saat h mendekati nol dari kedua arah (dari kanan maupun kiri).

### Dua Interpretasi Turunan

**Interpretasi geometris:** Turunan f′(a) adalah gradien garis singgung kurva y = f(x) di titik (a, f(a)).

**Interpretasi laju:** Turunan f′(a) adalah laju perubahan sesaat fungsi f saat x = a. Kalau f menyatakan posisi vs waktu, f′ adalah kecepatan. Kalau f adalah suhu vs kedalaman, f′ adalah gradien suhu.

Kedua perspektif ini **sama benar** — cuma dilihat dari sudut berbeda.

### Diferensiabilitas vs Kontinuitas

Penting diingat:
- Jika fungsi **diferensiabel** (punya turunan) di suatu titik, maka dia juga **kontinyu** di titik itu.
- Sebaliknya TIDAK berlaku: kontinyu bukan berarti diferensiabel.

Contoh fungsi kontinyu tapi TIDAK diferensiabel: f(x) = |x| di x = 0. Grafiknya berlanjut tanpa putus, tetapi di x = 0 ada "sudut tajam" — garis singgung tidak terdefinisi karena slope dari kiri (−1) berbeda dari slope dari kanan (+1).

## Contoh Bertingkat

### Contoh Mudah: Fungsi Linear

Tentukan turunan f(x) = 2x + 3 menggunakan definisi limit.

*Pembahasan:*

$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

Substitusikan f(x) = 2x + 3:

$$= \lim_{h \to 0} \frac{[2(x+h) + 3] - [2x + 3]}{h}$$

$$= \lim_{h \to 0} \frac{2x + 2h + 3 - 2x - 3}{h}$$

$$= \lim_{h \to 0} \frac{2h}{h}$$

$$= \lim_{h \to 0} 2 = 2$$

Hasil: f′(x) = 2. Ini masuk akal karena garis y = 2x + 3 punya gradien konstan 2 di mana pun.

### Contoh Menengah: Fungsi Kuadrat

Tentukan turunan f(x) = x² − 4x di x = 1 menggunakan definisi limit.

*Pembahasan:*

$$f'(1) = \lim_{h \to 0} \frac{f(1+h) - f(1)}{h}$$

Hitung f(1 + h):
$$f(1+h) = (1+h)^2 - 4(1+h) = 1 + 2h + h^2 - 4 - 4h = h^2 - 2h - 3$$

Hitung f(1):
$$f(1) = 1^2 - 4(1) = 1 - 4 = -3$$

Maka:
$$f'(1) = \lim_{h \to 0} \frac{(h^2 - 2h - 3) - (-3)}{h} = \lim_{h \to 0} \frac{h^2 - 2h}{h}$$

$$= \lim_{h \to 0} \frac{h(h - 2)}{h} = \lim_{h \to 0} (h - 2) = -2$$

Jadi turunan f(x) = x² − 4x di x = 1 adalah f′(1) = −2.

### Contoh Menantang (HOTS): Fungsi dengan Akar

Tentukan turunan f(x) = √(2x) di x = 2 menggunakan definisi limit.

*Pembahasan:*

$$f'(2) = \lim_{h \to 0} \frac{f(2+h) - f(2)}{h}$$

Hitung f(2 + h) dan f(2):
$$f(2+h) = \sqrt{2(2+h)} = \sqrt{4 + 2h}$$
$$f(2) = \sqrt{2 \cdot 2} = \sqrt{4} = 2$$

Maka:
$$f'(2) = \lim_{h \to 0} \frac{\sqrt{4 + 2h} - 2}{h}$$

Di sini langsung substitusi h = 0 memberi 0/0 (bentuk tak tentu). Kita perlu **rasionalisasi** pembilang — kalikan dengan konjugat:

$$= \lim_{h \to 0} \frac{\sqrt{4 + 2h} - 2}{h} \cdot \frac{\sqrt{4 + 2h} + 2}{\sqrt{4 + 2h} + 2}$$

$$= \lim_{h \to 0} \frac{(4 + 2h) - 4}{h(\sqrt{4 + 2h} + 2)}$$

$$= \lim_{h \to 0} \frac{2h}{h(\sqrt{4 + 2h} + 2)}$$

$$= \lim_{h \to 0} \frac{2}{\sqrt{4 + 2h} + 2}$$

Sekarang h = 0 aman:
$$= \frac{2}{\sqrt{4} + 2} = \frac{2}{2 + 2} = \frac{2}{4} = \frac{1}{2}$$

Jadi f′(2) = 1/2.

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Turunan di x = a adalah nilai f′(a) ketika h tepat sama dengan 0."

✅ **Benar:** Turunan di x = a adalah nilai yang didekati [f(x+h) − f(x)] / h saat h mendekati 0 — bukan nilai di h = 0. Kalau h benar-benar 0, pembilang juga 0, jadi dapat 0/0 yang tak terdefinisi. Limit menangani ini dengan melihat "nilai batas" saat h semakin dekat tanpa pernah sama dengan 0.

**❌ Miskonsepsi 2:** "Semua fungsi kontinyu pasti bisa diturunkan."

✅ **Benar:** Diferensiabilitas lebih ketat daripada kontinuitas. Fungsi y = |x| adalah kontinyu di semua tempat, tapi di x = 0 tidak diferensiabel (ada sudut tajam). Limit kiri dan kanan turunannya berbeda, jadi turunan tidak ada.

**❌ Miskonsepsi 3:** "Ketika menurunkan dari definisi, saya harus langsung substitusi h = 0 ke hasil akhir."

✅ **Benar:** Jangan substitusi h = 0 terlalu cepat! Itu memberi 0/0. Lakukan penyederhanaan aljabar terlebih dahulu (faktorisasi, rasionalisasi, dll) hingga bentuk 0/0 hilang, baru ambil limitnya.

**❌ Miskonsepsi 4:** "Turunan hanya mengukur seberapa curam gradien, tidak ada hubungan dengan laju perubahan."

✅ **Benar:** Turunan adalah laju perubahan sesaat — secara geometris tampil sebagai gradien, tapi maknanya mencakup segala laju: kecepatan, akselerasi, pertumbuhan, dll. Interpretasi berbeda, tapi esensinya sama.

## Koneksi & Aplikasi

- **Koneksi ke aturan diferensiasi:** Semua aturan perkalian, pembagian, rantai, dll pada akhirnya didasarkan pada definisi limit ini. Aturan itu adalah "jalan pintas" supaya kita tidak perlu menghitung limit setiap kali.
- **Koneksi ke integral:** Turunan dan integral adalah dua sisi koin. Jika f′ = g, maka f adalah antiturunan (integral) dari g. Definisi turunan via limit menjadi fondasi untuk memahami hubungan ini.
- **Aplikasi dunia nyata — Kecepatan sesaat:** Jika posisi mobil pada waktu t adalah s(t) = 20t² (meter, t dalam detik), maka kecepatan sesaat di t = 2 adalah turunan s′(2). Itu adalah batas dari [s(2+h) − s(2)] / h saat h mendekati 0 — yaitu kecepatan rata-rata pada interval yang sangat kecil.

## Latihan Mandiri

1. Gunakan definisi limit untuk mencari turunan f(x) = 3x dari definisi (jangan pakai aturan).

2. Tentukan f′(3) jika f(x) = x² + 2x menggunakan definisi limit.

3. Apakah fungsi f(x) = {x², jika x ≥ 0; −x², jika x < 0} diferensiabel di x = 0? Jelaskan dengan limit kiri dan limit kanan.

4. Hitung turunan f(x) = 1/x di x = 2 menggunakan definisi limit. (Hint: gunakan penyebut yang sama saat menyederhanakan pembilang.)

5. Jelaskan perbedaan antara "garis tali busur" dan "garis singgung" dalam konteks limit.

## Kunci Jawaban

1. f(x) = 3x: f′(x) = lim(h→0) [3(x+h) − 3x]/h = lim(h→0) 3h/h = 3.

2. f′(3) untuk f(x) = x² + 2x:
   - f(3+h) = (3+h)² + 2(3+h) = 9 + 6h + h² + 6 + 2h = h² + 8h + 15
   - f(3) = 9 + 6 = 15
   - f′(3) = lim(h→0) (h² + 8h)/h = lim(h→0) (h + 8) = 8

3. Limit kiri: lim(h→0−) [(−h²) − 0]/h = lim(h→0−) −h = 0.
   Limit kanan: lim(h→0+) [h² − 0]/h = lim(h→0+) h = 0.
   Kedua limit sama (= 0), jadi f′(0) = 0 dan fungsi diferensiabel di x = 0.

4. f′(2) untuk f(x) = 1/x:
   - f(2+h) = 1/(2+h)
   - f(2) = 1/2
   - [f(2+h) − f(2)]/h = [1/(2+h) − 1/2]/h = [(2 − (2+h))/[2(2+h)]]/h = [−h/[2(2+h)]]/h = −1/[2(2+h)]
   - lim(h→0) = −1/4

5. Tali busur adalah garis penghubung dua titik pada kurva; gradiennya bergantung pada seberapa jauh kedua titik. Garis singgung adalah garis yang menyentuh kurva di satu titik; gradiennya adalah limit dari gradien tali busur saat jarak kedua titik mendekati nol.

## Rangkuman

- **Turunan f′(x) didefinisikan sebagai limit:** f′(x) = lim(h→0) [f(x+h) − f(x)]/h — ini adalah batas dari gradien tali busur saat jarak mendekati nol.
- Interpretasi geometris: turunan adalah **gradien garis singgung** kurva di suatu titik.
- Interpretasi laju: turunan adalah **laju perubahan sesaat** fungsi.
- **Diferensiabilitas lebih ketat daripada kontinuitas:** fungsi bisa kontinyu tapi tidak diferensiabel (contoh: f(x) = |x| di x = 0).
- Saat menggunakan definisi limit, **jangan substitusi h = 0 langsung** — itu memberi 0/0. Sederhanakan aljabar terlebih dahulu (faktorisasi, rasionalisasi, dll) sampai bentuk tak tentu hilang.
- Semua aturan diferensiasi (perkalian, pembagian, rantai) pada dasarnya adalah "jalan pintas" dari definisi limit ini.
