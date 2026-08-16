---
source_slug: matematika-turunan-fase-f
part: 5
part_title: Turunan Fungsi Trigonometri
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 5: Turunan Fungsi Trigonometri"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami **mengapa** turunan sin x adalah cos x dan turunan cos x adalah −sin x — bukan hanya hafal
- Menguasai turunan fungsi trigonometri dasar (sin, cos, tan, csc, sec, cot)
- Dapat menerapkan aturan rantai pada fungsi trigonometri komposisi
- Memahami hubungan geometris antara sin, cos, dan turunannya (perubahan fase 90°)
- Menghindari kesalahan umum tentang domain, radian, dan tanda minus

## Konsep Mendalam

### Mengapa Turunan sin x adalah cos x?

Perhatikan grafik y = sin x. Di mana garis singgungnya paling curam (gradien terbesar)? **Di x = 0**, di mana sin x = 0 dan turunannya harus maksimal. Dan nilai maksimal cos 0 = 1. Di x = π/2, sin x mencapai puncak, jadi gradien = 0 — dan memang cos(π/2) = 0.

Hubungan ini **bukan kebetulan** — ini adalah konsekuensi dari cara sin dan cos didefinisikan pada lingkaran satuan.

Secara formal, mari kita buktikan dari definisi limit:

$$(\sin x)' = \lim_{h \to 0} \frac{\sin(x+h) - \sin x}{h}$$

Gunakan identitas jumlah: $\sin(x+h) = \sin x \cos h + \cos x \sin h$

$$= \lim_{h \to 0} \frac{\sin x \cos h + \cos x \sin h - \sin x}{h}$$

$$= \lim_{h \to 0} \frac{\sin x (\cos h - 1) + \cos x \sin h}{h}$$

$$= \sin x \cdot \lim_{h \to 0} \frac{\cos h - 1}{h} + \cos x \cdot \lim_{h \to 0} \frac{\sin h}{h}$$

Dua limit penting (buktikan dari definisi atau grafik):
- $\lim_{h \to 0} \frac{\sin h}{h} = 1$
- $\lim_{h \to 0} \frac{\cos h - 1}{h} = 0$

Jadi:
$$(\sin x)' = \sin x \cdot 0 + \cos x \cdot 1 = \cos x$$

Selesai! Turunan sin x adalah cos x — bukan semata hafalan, tapi hasil dari identitas trigonometri dan limit.

### Fase Pergeseran 90°

Perhatikan hubungan geometris:
- sin x mencapai puncak di x = π/2
- Turunannya, cos x, mencapai puncak 90° **lebih awal** (di x = 0)

Secara umum: grafik cos x adalah grafik sin x yang "digeser mundur" 90°. Ini menunjukkan bahwa laju perubahan sin x **mendahului** sin x sendiri sebesar π/2 radian.

Ini bukan hanya sifat sin-cos, tapi pola umum: turunan selalu "mendahului" fungsi aslinya (dalam fase).

### Tabel Turunan Fungsi Trigonometri

Ingat: **x harus dalam radian**, bukan derajat.

| Fungsi | Turunan |
|---|---|
| sin x | cos x |
| cos x | −sin x |
| tan x | sec² x |
| cot x | −csc² x |
| sec x | sec x · tan x |
| csc x | −csc x · cot x |

**Catatan tanda minus:** Turunan cos x, cot x, dan csc x semuanya negatif. Ini karena ketiga fungsi tersebut sedang "menurun" saat sinus/tangen mereka sedang "naik" — fase berlawanan.

### Kombinasi dengan Aturan Rantai

Saat ada komposisi, gunakan aturan rantai:

$$\frac{d}{dx}[\sin(g(x))] = \cos(g(x)) \cdot g'(x)$$

$$\frac{d}{dx}[\cos(g(x))] = -\sin(g(x)) \cdot g'(x)$$

$$\frac{d}{dx}[\tan(g(x))] = \sec^2(g(x)) \cdot g'(x)$$

Contoh: f(x) = sin(3x² − 1)
$$f'(x) = \cos(3x^2 - 1) \cdot 6x = 6x \cos(3x^2 - 1)$$

## Contoh Bertingkat

### Contoh Mudah: Turunan Langsung

Tentukan f′(x) jika f(x) = 2 sin x − 3 cos x.

*Pembahasan:*

Gunakan aturan jumlah/selisih:
$$f'(x) = 2 \cdot \cos x - 3 \cdot (-\sin x)$$

$$= 2\cos x + 3\sin x$$

### Contoh Menengah: Aturan Rantai dengan Trigonometri

Tentukan turunan g(x) = sin²(x) = [sin x]².

*Pembahasan:*

Struktur: fungsi dalam adalah sin x, fungsi luar adalah kuadrat.

Gunakan aturan rantai dengan u = sin x:
$$g'(x) = 2 \cdot (\sin x)^1 \cdot \cos x = 2 \sin x \cos x$$

Ini bisa disederhanakan menggunakan identitas ganda sudut sin(2x) = 2 sin x cos x:
$$g'(x) = \sin(2x)$$

### Contoh Menantang (HOTS): Kombinasi Aturan Perkalian dan Rantai

Tentukan turunan h(x) = x · cos(2x) dan evaluasi di x = π/4.

*Pembahasan:*

Ini adalah perkalian u · v di mana:
- u = x, u′ = 1
- v = cos(2x)

Untuk v′, gunakan aturan rantai: v′ = −sin(2x) · 2 = −2 sin(2x)

Terapkan aturan perkalian:
$$h'(x) = 1 \cdot \cos(2x) + x \cdot [-2\sin(2x)]$$

$$= \cos(2x) - 2x\sin(2x)$$

Evaluasi di x = π/4:
$$h'(\pi/4) = \cos(2 \cdot \pi/4) - 2 \cdot \frac{\pi}{4} \sin(2 \cdot \pi/4)$$

$$= \cos(\pi/2) - \frac{\pi}{2} \sin(\pi/2)$$

$$= 0 - \frac{\pi}{2} \cdot 1 = -\frac{\pi}{2}$$

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Turunan sin x adalah sin x — kalau turun 1 kali jadi cos x, turun 2 kali jadi −sin x, jadi pola berulang 4 kali."

✅ **Benar:** Polanya memang berulang setiap 4 turunan (sin x → cos x → −sin x → −cos x → sin x), tapi alas an bukan "berulang otomatis" — setiap turunan adalah kalkulasi yang valid. Turunan 1 kali: cos x. Turunan 2 kali: −sin x. Dan seterusnya. Kalau kamu lupa langkah, pola ini membantu cek.

**❌ Miskonsepsi 2:** "Turunan tan x adalah ... hmm, saya tak hafal, mungkin sesuatu dengan sin atau cos."

✅ **Benar:** Turunan tan x = sec² x. Ingat: tan x = sin x / cos x, jadi pakai aturan pembagian:
$$(\tan x)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x$$

**❌ Miskonsepsi 3:** "Turunan cos(x²) adalah sin(x²) kali dua atau dikali dua?"

✅ **Benar:** Gunakan aturan rantai dengan teliti. Kulit luar: cos(u), turunannya −sin(u). Isi dalam: u = x², turunannya 2x.
$$\frac{d}{dx}[\cos(x^2)] = -\sin(x^2) \cdot 2x = -2x\sin(x^2)$$

**❌ Miskonsepsi 4:** "Turunan sin x bisa dihitung kalau x dalam derajat — hasilnya cos x dengan faktor konversi."

✅ **Benar (semi):** Aturan sin x → cos x **hanya berlaku saat x dalam radian**. Kalau x dalam derajat, ada faktor konversi π/180. Tapi dalam kursu ini dan hampir semua matematika tingkat lanjut, kita selalu pakai radian.

## Koneksi & Aplikasi

- **Koneksi ke identitas trigonometri:** Banyak identitas (seperti sin²x + cos²x = 1) bisa diverifikasi dengan diferensiasi. Contoh: diferensiasi kedua sisi sin²x + cos²x = 1 menghasilkan 2 sin x cos x − 2 cos x sin x = 0. ✓
- **Koneksi ke gerakan harmonik:** Jika posisi y = A sin(ωt + φ) (gerakan harmonik: ayunan, gelombang suara, osilasi), maka kecepatan adalah v = dy/dt = Aω cos(ωt + φ). Percepatan adalah a = dv/dt = −Aω² sin(ωt + φ) = −ω²y. Ini persamaan diferensial yang menggambarkan semua osilasi!
- **Aplikasi — Gerak Benda Berputar:** Sebuah benda bergerak melingkar dengan posisi sudut θ(t) = 3t² (radian). Kecepatan sudut adalah ω = dθ/dt = 6t. Percepatan sudut adalah α = dω/dt = 6. Konsep ini berlaku untuk semua rotasi — dari roda mobil hingga planet.

## Latihan Mandiri

1. Tentukan f′(x) jika f(x) = 5 sin x − 2 cos x + x.

2. Hitung turunan g(x) = sin(3x + 1).

3. Diketahui h(x) = cos²(x). Tentukan h′(π/6).

4. Turunkan f(x) = (tan x) / (1 + sin x).

5. Jika y = x sin x, tentukan y′ dan y″ (turunan kedua).

## Kunci Jawaban

1. f(x) = 5 sin x − 2 cos x + x
   f′(x) = 5 cos x − 2(−sin x) + 1 = 5 cos x + 2 sin x + 1

2. g(x) = sin(3x + 1)
   g′(x) = cos(3x + 1) · 3 = 3 cos(3x + 1)

3. h(x) = cos²(x) = [cos x]²
   h′(x) = 2 cos x · (−sin x) = −2 sin x cos x = −sin(2x)
   h′(π/6) = −sin(π/3) = −√3/2

4. f(x) = (tan x) / (1 + sin x)
   u = tan x, u′ = sec² x; v = 1 + sin x, v′ = cos x
   f′(x) = [sec² x · (1 + sin x) − tan x · cos x] / (1 + sin x)²
   = [sec² x + sec² x sin x − sin x] / (1 + sin x)²
   (Bisa disederhanakan lebih lanjut dengan substitusi sec x = 1/cos x, tapi bentuk ini sudah valid)

5. y = x sin x
   y′ = 1 · sin x + x · cos x = sin x + x cos x (aturan perkalian)
   y″ = cos x + (1 · cos x + x · (−sin x)) = cos x + cos x − x sin x = 2 cos x − x sin x

## Rangkuman

- **Turunan fungsi trigonometri dasar:**
  - (sin x)′ = cos x
  - (cos x)′ = −sin x
  - (tan x)′ = sec² x
  - (cot x)′ = −csc² x
  - (sec x)′ = sec x tan x
  - (csc x)′ = −csc x cot x
- **Penting:** Semua aturan di atas berlaku saat **x dalam radian**, bukan derajat.
- **Hubungan fase:** Turunan sin x adalah cos x, yang adalah sin x yang "digeser mundur" 90°. Ini menunjukkan laju perubahan mendahului fungsi asli.
- **Kombinasi dengan aturan lain:** Turunan fungsi trigonometri sering digabungkan dengan aturan rantai (saat ada komposisi), aturan perkalian/pembagian, atau aturan lain.
- **Pola turunan berulang:** Turunan sin x berulang setiap 4 kali (sin → cos → −sin → −cos → sin). Berguna untuk cek turunan tingkat tinggi.
- **Identitas trigonometri berguna:** sin 2x = 2 sin x cos x, cos 2x = cos² x − sin² x, dan lainnya dapat menyederhanakan hasil turunan.
