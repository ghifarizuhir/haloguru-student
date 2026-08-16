---
source_slug: fisika-arus-bolak-balik-fase-f
part: 5
part_title: Resonansi pada Rangkaian RLC
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 5: Resonansi pada Rangkaian RLC"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Resonansi pada Rangkaian RLC

## Tujuan Bagian

Di bagian ini kita kupas tuntas satu kondisi paling istimewa di rangkaian RLC: resonansi. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** saat X_L = X_C rangkaian tiba-tiba "membuka pintu" buat arus.
- Menurunkan sendiri rumus f_r = 1/(2π√(LC)) — bukan cuma hafal dari buku.
- Ngerti makna fisis di balik impedansi minimum, arus maksimum, dan φ = 0.
- Ngerjain soal dari yang santai sampai HOTS, dan lolos dari jebakan yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Kok Arus Bisa Tiba-tiba Maksimum?

Di ringkasan kamu sudah dengar kalimatnya: resonansi terjadi saat **X_L = X_C**. Tapi pertanyaan yang jarang dijawab — **kenapa** dua hal yang sama besar itu bikin arus malah meledak jadi paling besar? Bukannya sama besar artinya saling tahan?

Nah, kuncinya ada di **arah**, bukan cuma besar. Di rangkaian AC, tegangan pada induktor dan tegangan pada kapasitor itu **berlawanan fase 180°** — satu mendahului arus 90°, satunya tertinggal 90°. Bayangin dua orang tarik tambang ke arah berlawanan. Kalau tenaga mereka sama persis, tambangnya **diam** — seolah nggak ada yang narik sama sekali. Persis itu yang terjadi pada V_L dan V_C saat resonansi: mereka tetap ada, masih besar, tapi efek ke rangkaian total **saling habis**.

Coba lihat dari impedansinya. Impedansi total seri RLC itu:

Z = √(R² + (X_L − X_C)²)

Selama X_L ≠ X_C, ada "ongkos tambahan" (X_L − X_C)² yang bikin Z gede, jadi arus kecil. Tapi pas X_L pas-pasan sama X_C, suku itu jadi **nol**, dan Z mengecil sampai sisa **R doang**. Z paling kecil → arus I = V/Z paling besar. Itu sebabnya resonansi = arus maksimum. Induktor dan kapasitor seakan jadi **transparan**, kawat lurus tanpa hambatan.

**Yuk turunkan frekuensinya sendiri.** Syaratnya cuma satu, X_L = X_C. Ingat X_L = ω·L dan X_C = 1/(ω·C):

ω·L = 1/(ω·C)

Kalikan silang ω ke kiri:

ω²·L·C = 1
ω² = 1/(L·C)
**ω_r = 1/√(L·C)**

Karena ω = 2π·f, tinggal bagi 2π:

**f_r = 1/(2π·√(L·C))**

Perhatikan: f_r cuma bergantung pada **L dan C** — nggak ada R, nggak ada tegangan sumber. R cuma nentuin seberapa "tajam" puncaknya, bukan di mana letaknya. Inilah frekuensi alami rangkaian, frekuensi favorit yang dia "suka" banget.

> **Makna fisis yang sering kelewat:** di resonansi, energi nggak hilang bolak-balik antara medan magnet induktor dan medan listrik kapasitor secara percuma — keduanya saling tukar energi mulus, dan sumber AC cuma perlu nutup rugi panas di R. Faktor daya cos φ = 1, jadi **seluruh daya kepakai efisien**, nggak ada daya reaktif yang nganggur.

## Contoh Bertingkat

**Contoh 1 — Santai.** Rangkaian seri RLC punya L = 0,5 H dan C = 2 μF (= 2 × 10⁻⁶ F). Hitung frekuensi resonansinya. (π ≈ 3,14)

*Pembahasan:*
Tinggal masukin rumus.
L·C = 0,5 × 2 × 10⁻⁶ = 1 × 10⁻⁶
√(L·C) = √(10⁻⁶) = 10⁻³ s
f_r = 1/(2π·10⁻³) = 1/(6,28 × 10⁻³) ≈ **159 Hz**.
Di 159 Hz inilah arus paling deras.

**Contoh 2 — Mulai mikir.** Rangkaian di atas (R = 50 Ω, L = 0,5 H, C = 2 μF) dihubungkan ke sumber AC 220 V yang frekuensinya **pas** di resonansi. Berapa arus maksimum, dan berapa tegangan di induktor saat itu?

*Pembahasan:*
Di resonansi Z = R = 50 Ω, jadi arus efektif:
I = V/Z = 220/50 = **4,4 A**.
Sekarang yang menarik: tegangan induktor. Dulu hitung X_L di f_r = 159 Hz.
ω_r = 1/√(LC) = 1/10⁻³ = 1000 rad/s.
X_L = ω_r·L = 1000 × 0,5 = 500 Ω.
V_L = I·X_L = 4,4 × 500 = **2200 V**.
Lho, kok bisa 2200 V padahal sumber cuma 220 V? Itu bukan salah hitung — di resonansi V_L dan V_C bisa **jauh lebih besar** dari tegangan sumber, tapi keduanya berlawanan fase jadi saling batal. Inilah "penguatan tegangan" yang dipakai banyak rangkaian.

**Contoh 3 — Menantang (HOTS).** Sebuah radio FM perlu di-tune dari 88 MHz ke 108 MHz. Induktornya tetap L. Kalau pada 88 MHz kapasitornya bernilai C₁, berapa nilai C₂ (dalam pecahan C₁) supaya resonansi pindah ke 108 MHz?

*Pembahasan:*
Karena L tetap, dari f_r = 1/(2π√(LC)) kita lihat **f berbanding terbalik dengan √C**, jadi:
f ∝ 1/√C → f²·C = konstan.
Maka f₁²·C₁ = f₂²·C₂.
C₂/C₁ = (f₁/f₂)² = (88/108)² = (0,8148)² ≈ **0,664**.
Jadi C₂ ≈ 0,66·C₁ — buat naikin frekuensi, kapasitor harus **dikecilin** sekitar 34%. Masuk akal: C lebih kecil → √(LC) lebih kecil → f_r lebih tinggi. Inilah yang terjadi pas kamu putar tombol tuning.

## Miskonsepsi Umum

- ❌ "X_L = X_C artinya induktor dan kapasitor mati/nggak ada arusnya." → ✅ Justru sebaliknya — arus paling deras malah lewat keduanya. Yang "nol" cuma **selisih reaktansinya** (X_L − X_C), jadi efek ke impedansi total saling batal. Tegangan V_L dan V_C tetap ada, bahkan bisa raksasa.
- ❌ "Frekuensi resonansi tergantung besar hambatan R." → ✅ f_r = 1/(2π√(LC)) **nggak ada R-nya sama sekali**. R cuma menentukan ketajaman puncak (faktor kualitas Q) dan arus maksimum, bukan letak frekuensinya.
- ❌ "Di resonansi tegangan induktor selalu lebih kecil dari tegangan sumber." → ✅ Bisa **berkali lipat** lebih besar (lihat Contoh 2: 2200 V dari sumber 220 V). Aman karena V_L dan V_C berlawanan fase dan saling meniadakan di total rangkaian.
- ❌ "Faktor daya saat resonansi bisa lebih dari 1." → ✅ Faktor daya **maksimumnya 1** (φ = 0°). Resonansi itu kondisi cos φ = 1 — paling efisien, tapi nggak akan pernah lewat 1.

## Koneksi & Aplikasi

- **Nyambung ke bagian impedansi & beda fase sebelumnya:** resonansi itu kasus spesial dari diagram fasor RLC — saat fasor V_L dan V_C sama panjang dan berlawanan, mereka saling tutup dan yang sisa cuma fasor V_R yang sefase sama arus. Kuasai fasor, resonansi jadi gampang dibaca.
- **Tuner radio/TV:** antena nangkep ratusan sinyal (88,0 MHz, 92,5 MHz, 101,2 MHz, ...). Kapasitor variabel di dalam radio menggeser f_r; pas f_r cocok sama satu stasiun, arus frekuensi itu meledak maksimum dan "diperkuat", sinyal lain tenggelam. Itu sebabnya kamu denger satu stasiun jernih.
- **Sehari-hari:** rangkaian resonansi juga jadi dasar pengisi daya nirkabel (wireless charging), detektor logam di bandara, dan filter pada speaker untuk memisah suara bass/treble.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Rangkaian seri punya L = 2 H dan C = 8 μF. Hitung frekuensi resonansinya. (π ≈ 3,14)
2. Pada resonansi, rangkaian dengan R = 20 Ω dihubungkan ke sumber 120 V. Berapa arus yang mengalir?
3. Sebuah rangkaian beresonansi di 500 Hz. Kalau kapasitornya diganti jadi 4 kali lipat (L tetap), frekuensi resonansi yang baru jadi berapa?
4. (HOTS) Dua rangkaian punya L dan C berbeda tapi resonansi di frekuensi yang sama. Rangkaian A: L = 1 H. Rangkaian B: L = 4 H. Kalau C_A = 100 μF, berapa C_B supaya f_r keduanya sama?

### Kunci Jawaban

1. L·C = 2 × 8 × 10⁻⁶ = 16 × 10⁻⁶ → √(LC) = 4 × 10⁻³. f_r = 1/(2π·4×10⁻³) = 1/(0,02512) ≈ **39,8 Hz**.
2. Di resonansi Z = R = 20 Ω → I = V/R = 120/20 = **6 A**.
3. f ∝ 1/√C. C jadi 4× → √C jadi 2× → f jadi **setengahnya** = **250 Hz**.
4. Syarat f_r sama → L·C harus sama (karena f_r = 1/(2π√(LC))). L_A·C_A = L_B·C_B → 1 × 100 = 4 × C_B → C_B = **25 μF**.

## Rangkuman

- **Resonansi** terjadi saat X_L = X_C; selisih reaktansi jadi nol, jadi efek L dan C ke impedansi total saling batal.
- Di resonansi: Z = R (**minimum**), I = V/R (**maksimum**), φ = 0° → faktor daya = 1 (paling efisien).
- Rumus andalan diturunkan dari ω·L = 1/(ω·C): **ω_r = 1/√(LC)** dan **f_r = 1/(2π√(LC))** — cuma tergantung L dan C, **bukan** R.
- V_L dan V_C bisa jauh lebih besar dari tegangan sumber, tapi aman karena berlawanan fase dan saling meniadakan.
- f berbanding terbalik dengan √C (dan √L) — dasar kerja **tuner radio/TV**: geser C, geser f_r, pilih stasiun.
