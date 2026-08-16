---
source_slug: matematika-turunan-fase-f
part: 4
part_title: Aturan Rantai dan Fungsi Komposisi
label: "Matematika - Turunan (Diferensial) (Fase F) — Sub Bahan Ajar · Bag. 4: Aturan Rantai dan Fungsi Komposisi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Turunan (Diferensial)
difficulty: Menantang (HOTS)
---
## Tujuan Bagian

Setelah selesai, kamu akan:
- Memahami struktur fungsi komposisi dan alasan aturan rantai **bekerja seperti mengupas bawang**
- Dapat mengidentifikasi "kulit luar" dan "isi dalam" fungsi komposisi
- Menerapkan aturan rantai untuk fungsi berlapis satu, dua, atau lebih
- Menghindari kesalahan umum: "lupa turunan isi dalam" atau "salah urutan pengupasan"
- Menggabungkan aturan rantai dengan aturan lain (perkalian, pembagian, dll)

## Konsep Mendalam

### Intuisi Rantai: Mengupas Bawang

Bayangkan kamu punya **fungsi di dalam fungsi** — seperti lapisan bawang. Contoh: y = (3x² − 1)⁴. Di sini:
- Kulit luar: pangkat 4 — f(u) = u⁴
- Isi dalam: 3x² − 1 — u(x) = 3x² − 1

Untuk mencari dy/dx, pertanyaannya adalah: **berapa cepat y berubah terhadap x?**

Jawaban: kamu perlu tahu (1) berapa cepat y berubah terhadap u (dy/du), dan (2) berapa cepat u berubah terhadap x (du/dx). Kalikan keduanya!

$$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$$

Ini adalah **aturan rantai**, dan notasi dy/du · du/dx menunjukkan bahwa du "saling membatalkan" — nama "rantai" karena perubahan tersambung dari x → u → y seperti mata rantai.

### Pola Praktis: Turunkan Kulit Luar, Kalikan Turunan Isi Dalam

Untuk y = [g(x)]ⁿ:

$$y' = n \cdot [g(x)]^{n-1} \cdot g'(x)$$

Langkah-langkahnya:
1. **Identifikasi:** Kulit luar apa? Isi dalam apa?
2. **Turunkan kulit luar:** Biarkan isi dalam tetap sama, turunkan pangkat/fungsi luar.
3. **Kalikan turunan isi dalam:** Kalikan dengan g′(x).

Contoh: y = (5x + 2)³
- Kulit luar: u³ → turunannya 3u²
- Isi dalam: u = 5x + 2 → turunannya 5
- Hasil: y′ = 3(5x + 2)² · 5 = 15(5x + 2)²

### Aturan Rantai Berlapis (Chain Rule untuk Komposisi Ganda)

Kalau ada lebih dari dua lapisan, aturan rantai tetap berlaku — cuma diaplikasikan berkali-kali.

Contoh: y = sin((2x + 1)⁵)
- Lapisan 1 (paling luar): sinus
- Lapisan 2 (tengah): pangkat 5
- Lapisan 3 (paling dalam): 2x + 1

Turunkan dari luar ke dalam:

$$y' = \cos((2x+1)^5) \cdot 5(2x+1)^4 \cdot 2$$

$$= 10(2x+1)^4 \cos((2x+1)^5)$$

Perhatikan: kita terapkan aturan rantai dua kali (satu kali untuk sinus, satu kali untuk pangkat 5).

### Mengapa Aturan Rantai Bekerja? (Derivasi Intuitif)

Jika y = f(u) dan u = g(x), dan baik f maupun g diferensiabel, maka:

$$\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x}$$

Tapi kita bisa tulis:
$$\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u} \cdot \frac{\Delta u}{\Delta x}$$

(asumsikan Δu ≠ 0)

Ambil limit saat Δx → 0 (yang mengakibatkan Δu → 0):

$$\frac{dy}{dx} = \lim_{\Delta u \to 0} \frac{\Delta y}{\Delta u} \cdot \lim_{\Delta x \to 0} \frac{\Delta u}{\Delta x} = \frac{dy}{du} \cdot \frac{du}{dx}$$

Ini adalah aturan rantai!

## Contoh Bertingkat

### Contoh Mudah: Satu Lapisan

Tentukan turunan f(x) = (4x − 7)⁵.

*Pembahasan:*

**Identifikasi:**
- Kulit luar: u⁵
- Isi dalam: u = 4x − 7, u′ = 4

**Terapkan aturan rantai:**
$$f'(x) = 5(4x - 7)^4 \cdot 4 = 20(4x - 7)^4$$

### Contoh Menengah: Rantai Perkalian dan Pembagian

Tentukan turunan g(x) = [(3x + 1)⁴ · (x² − 2)] / (2x + 5).

*Pembahasan:*

Ini adalah pembagian, jadi aturan pembagian. Tapi pembilangnya adalah perkalian, jadi kita perlu aturan perkalian. Dan di pembilang ada (3x + 1)⁴, jadi aturan rantai juga!

Misalkan u = (3x + 1)⁴ · (x² − 2) dan v = 2x + 5.

**Hitung u′ menggunakan aturan perkalian:** u = p · q di mana p = (3x + 1)⁴ dan q = x² − 2.

- p′: Gunakan aturan rantai → p′ = 4(3x + 1)³ · 3 = 12(3x + 1)³
- q′ = 2x
- u′ = p′q + pq′ = 12(3x + 1)³(x² − 2) + (3x + 1)⁴ · 2x

**Hitung v′:** v′ = 2

**Terapkan aturan pembagian:**
$$g'(x) = \frac{u' \cdot v - u \cdot v'}{v^2}$$

Pembilang:
$$[12(3x+1)^3(x^2-2) + (3x+1)^4 \cdot 2x](2x+5) - [(3x+1)^4(x^2-2)] \cdot 2$$

Ini cukup kompleks, jadi faktorkan (3x + 1)³ dari pembilang:
$$= (3x+1)^3 [12(x^2-2)(2x+5) + 2x(3x+1)(2x+5) - 2(3x+1)(x^2-2)]$$

Penyederhanaan lebih lanjut tergantung konteks (bisa dibiarkan dalam bentuk ini atau dikembangkan lebih jauh).

### Contoh Menantang (HOTS): Berlapis Tiga

Tentukan turunan h(x) = √[(x² + 1)³] = [(x² + 1)³]^(1/2) = (x² + 1)^(3/2).

*Pembahasan:*

**Metode 1 — Menggunakan aturan rantai secara bertahap:**

Identifikasi lapisan:
- Lapisan luar: u^(1/2) di mana u = (x² + 1)³
- Lapisan dalam u: v³ di mana v = x² + 1
- Lapisan paling dalam v: x² + 1

**Turunkan lapisan luar terhadap u:**
$$\frac{d}{du}[u^{1/2}] = \frac{1}{2}u^{-1/2} = \frac{1}{2\sqrt{u}}$$

**Turunkan u = v³ terhadap v:**
$$\frac{du}{dv} = 3v^2$$

**Turunkan v = x² + 1 terhadap x:**
$$\frac{dv}{dx} = 2x$$

**Kalikan rantai:**
$$h'(x) = \frac{1}{2\sqrt{(x^2+1)^3}} \cdot 3(x^2+1)^2 \cdot 2x$$

$$= \frac{3 \cdot 2x (x^2+1)^2}{2(x^2+1)^{3/2}}$$

Sederhanakan: $(x^2 + 1)^{3/2} = (x^2+1) \cdot (x^2+1)^{1/2}$, jadi:

$$= \frac{3x(x^2+1)^2}{(x^2+1)^{3/2}} = \frac{3x(x^2+1)^2}{(x^2+1)(x^2+1)^{1/2}} = \frac{3x(x^2+1)}{\sqrt{x^2+1}}$$

$$= 3x\sqrt{x^2+1}$$

**Metode 2 — Langsung menggunakan aturan pangkat komposisi:**

h(x) = (x² + 1)^(3/2), jadi dengan aturan rantai bentuk [g(x)]ⁿ:

$$h'(x) = \frac{3}{2}(x^2+1)^{3/2-1} \cdot 2x = \frac{3}{2}(x^2+1)^{1/2} \cdot 2x = 3x\sqrt{x^2+1}$$

Lebih cepat!

## Miskonsepsi Umum

**❌ Miskonsepsi 1:** "Turunan (3x + 1)⁴ adalah 4(3x + 1)³ — selesai."

✅ **Benar:** Kamu terlupakan turunan isi dalam! Hasil yang benar adalah 4(3x + 1)³ · 3 = 12(3x + 1)³. Lupa mengalikan turunan isi dalam adalah kesalahan paling sering di aturan rantai.

**❌ Miskonsepsi 2:** "Aturan rantai hanya untuk fungsi dalam fungsi saja, tidak untuk pangkat."

✅ **Benar:** Pangkat y = (u)ⁿ adalah komposisi! Kulit luarnya adalah pangkat n, isi dalam adalah u. Jadi aturan rantai tetap berlaku: y′ = n(u)^(n-1) · u′.

**❌ Miskonsepsi 3:** "Kalau ada tiga lapisan, saya harus terapkan aturan rantai tiga kali terpisah."

✅ **Benar:** Konsepnya benar, tapi dalam praktiknya, penerapannya "tersarang". Kamu turunkan luar ke dalam, dan setiap kali menghadapi komposisi lagi, aturan rantai berlaku. Tidak perlu "tiga kali terpisah", tapi satu kesatuan rantai.

**❌ Miskonsepsi 4:** "Aturan rantai tidak berlaku saat ada operasi perkalian atau pembagian di luar."

✅ **Benar:** Aturan rantai berlaku bersama aturan lain! Jika (uv)′ atau (u/v)′ di mana u atau v adalah komposisi, gunakan aturan perkalian/pembagian terlebih dahulu, lalu aturan rantai untuk setiap turunan u dan v.

## Koneksi & Aplikasi

- **Koneksi ke analisis sensitivitas:** Dalam pemodelan, aturan rantai membantu menghitung bagaimana output berubah terhadap input, melalui variable perantara. Contoh: berapa cepat keuntungan berubah terhadap volume penjualan, melalui harga yang bergantung pada volume?
- **Koneksi ke eksponensial dan logaritma:** Saat nanti kamu belajar (e^x)′ = e^x dan (ln x)′ = 1/x, aturan rantai dipakai untuk komposisi mereka: (e^(f(x)))′ = e^(f(x)) · f′(x) dan (ln(g(x)))′ = g′(x) / g(x).
- **Aplikasi — Laju Perubahan Komposit:** Jika suhu T bergantung pada kedalaman h, dan kedalaman h bergantung pada waktu t (karena kamu turun), maka laju perubahan suhu terhadap waktu adalah dT/dt = (dT/dh) · (dh/dt) — ini aturan rantai dalam aksi!

## Latihan Mandiri

1. Tentukan f′(x) jika f(x) = (2x³ − 5x)⁴.

2. Hitung g′(x) untuk g(x) = (1 + 4x²)^(−2).

3. Diketahui h(x) = [5 / (3x + 2)²]. Tentukan h′(x).

4. Turunkan f(x) = √(x⁴ + 2x²) dan sederhanakan.

5. Jika y = [(x² + 1)(2x − 3)]³, tentukan y′.

## Kunci Jawaban

1. f(x) = (2x³ − 5x)⁴
   Kulit: u⁴; isi: u = 2x³ − 5x, u′ = 6x² − 5
   f′(x) = 4(2x³ − 5x)³ · (6x² − 5) = 4(6x² − 5)(2x³ − 5x)³

2. g(x) = (1 + 4x²)^(−2)
   g′(x) = −2(1 + 4x²)^(−3) · 8x = −16x(1 + 4x²)^(−3) = −16x / (1 + 4x²)³

3. h(x) = 5 / (3x + 2)² = 5(3x + 2)^(−2)
   h′(x) = 5 · (−2)(3x + 2)^(−3) · 3 = −30(3x + 2)^(−3) = −30 / (3x + 2)³

4. f(x) = √(x⁴ + 2x²) = (x⁴ + 2x²)^(1/2)
   f′(x) = (1/2)(x⁴ + 2x²)^(−1/2) · (4x³ + 4x)
   = (4x³ + 4x) / [2√(x⁴ + 2x²)]
   = (4x(x² + 1)) / [2√(x²(x² + 2))]
   = (4x(x² + 1)) / (2x√(x² + 2))
   = (2(x² + 1)) / √(x² + 2)

5. y = [(x² + 1)(2x − 3)]³
   Isi: u = (x² + 1)(2x − 3)
   u′ (aturan perkalian): 2x(2x − 3) + (x² + 1) · 2 = 4x² − 6x + 2x² + 2 = 6x² − 6x + 2
   y′ = 3[(x² + 1)(2x − 3)]² · (6x² − 6x + 2)
   = 3(6x² − 6x + 2)[(x² + 1)(2x − 3)]²

## Rangkuman

- **Aturan Rantai:** Jika y = f(u) dan u = g(x), maka dy/dx = (dy/du) · (du/dx). Untuk y = [g(x)]ⁿ, turunannya adalah n[g(x)]^(n-1) · g′(x).
- **Langkah praktis:** Identifikasi kulit luar dan isi dalam, turunkan kulit luar sambil mempertahankan isi dalam, lalu kalikan dengan turunan isi dalam.
- **Jangan lupa:** Kesalahan paling sering adalah lupa mengalikan turunan isi dalam. Selalu cek: "Apakah saya sudah kalikan turunan argumen terdalam?"
- **Berlapis banyak:** Aturan rantai berlaku berkali-kali, dari luar ke dalam, "mengupas bawang" satu lapisan per lapisan.
- **Kombinasi dengan aturan lain:** Aturan rantai sering digabungkan dengan aturan perkalian, pembagian, atau aturan fungsi khusus (trigonometri, eksponensial, dll).
