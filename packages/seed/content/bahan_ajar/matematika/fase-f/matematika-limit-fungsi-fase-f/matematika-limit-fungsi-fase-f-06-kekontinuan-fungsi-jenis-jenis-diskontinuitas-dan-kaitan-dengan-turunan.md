---
source_slug: matematika-limit-fungsi-fase-f
part: 6
part_title: Kekontinuan Fungsi, Jenis-Jenis Diskontinuitas, dan Kaitan dengan Turunan
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 6: Kekontinuan Fungsi, Jenis-Jenis Diskontinuitas, dan Kaitan dengan Turunan"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Kekontinuan Fungsi, Jenis-Jenis Diskontinuitas, dan Kaitan dengan Turunan

## Tujuan Bagian

Setelah bagian ini, kamu bakal bisa:
- Memahami **definisi formal kekontinuan** di satu titik dengan tiga syarat dan **intuisi geometrisnya**
- Membedakan **tiga jenis diskontinuitas**: lubang (removable), lompatan (jump), tak hingga (infinite)
- Menentukan **jenis diskontinuitas** dari fungsi tertentu dan menganalisisnya
- Memahami **kaitan erat** antara kekontinuan dan turunan (turunan hanya ada di titik kontinu)
- Menggunakan kekontinuan untuk **simplifikasi masalah** dalam kalkulus lanjutan

## Konsep Mendalam

Apa itu fungsi kontinu? Secara intuitif: **Grafik yang bisa digambar tanpa mengangkat pena dari kertas** — tidak ada lompatan, tidak ada lubang, tidak ada putus.

Secara formal, f **kontinu di titik x = a** jika memenuhi **tiga syarat sekaligus**:

1. **f(a) terdefinisi** — nilai fungsi ada di titik itu
2. **lim(x→a) f(x) ada** — limit kiri = limit kanan
3. **lim(x→a) f(x) = f(a)** — nilai limit sama dengan nilai fungsi

Jika **salah satu** syarat gagal, fungsi **diskontinu (tidak kontinu)** di titik itu.

**Mengapa tiga syarat?** Masing-masing mewakili satu aspek:
- Syarat 1: Ada titik referensi.
- Syarat 2: "Tren" dari sekitar titik itu konsisten (kiri = kanan).
- Syarat 3: "Tren" itu harus cocok dengan nilai aktual di titik itu.

**Tiga jenis diskontinuitas:**

| Jenis | Syarat Gagal | Deskripsi | Contoh |
|-------|-------------|----------|--------|
| **Lubang (Removable)** | 1 atau 3 | f(a) tidak ada, atau ada tapi ≠ limit. Limit **ada**. | (x²−1)/(x−1) di x=1 |
| **Lompatan (Jump)** | 2 | Limit kiri ≠ limit kanan. | Fungsi piecewise dengan "step" |
| **Tak Hingga (Infinite)** | 2 (limit → ±∞) | Fungsi menuju ±∞ saat x → a. | 1/(x−2) di x=2 |

**Jenis khusus: Removable vs Non-removable**
- **Removable**: Bisa "diperbaiki" dengan mendefinisikan (atau mengubah) f(a) = lim(x→a) f(x). Lubang tertutup.
- **Non-removable**: Tidak bisa diperbaiki dengan satu titik — ada lompatan atau asimtot vertikal.

**Kaitan dengan Turunan:**

Turunan f'(a) didefinisikan sebagai:

f'(a) = lim(h→0) [f(a+h) − f(a)] / h

Untuk limit ini ada dan terdefinisi, **f harus kontinu di a**. Mengapa?

Jika f tidak kontinu di a, maka f(a) mungkin tidak ada atau f(a+h) "melompat" saat h → 0, sehingga rasio [f(a+h) − f(a)] / h tidak punya limit yang konsisten.

**Jadi: Turunan ⟹ Kontinuitas. Tapi Kontinuitas ⇏ Turunan.**

Contoh: f(x) = |x| kontinu di x = 0, tapi tidak punya turunan di x = 0 (karena kemiringan dari kiri ≠ dari kanan).

## Contoh Bertingkat

### Contoh 1: Mudah — Fungsi Polinomial (Selalu Kontinu)

Apakah f(x) = x² − 3x + 2 kontinu di x = 1?

**Pembahasan:**
Syarat 1: f(1) = 1 − 3 + 2 = 0 ✓ Ada.

Syarat 2: Fungsi polinomial selalu kontinu (limit ada di mana saja). lim(x→1) (x²−3x+2) = 0 ✓

Syarat 3: lim(x→1) f(x) = 0 = f(1) ✓

**Kesimpulan: f kontinu di x = 1** (dan sebenarnya di mana saja).

Intuisi: Grafik parabola halus tanpa putus.

### Contoh 2: Menengah — Lubang (Removable Discontinuity)

Tentukan jenis diskontinuitas f(x) = (x² − 1)/(x − 1) di x = 1.

**Pembahasan:**
Syarat 1: f(1) = 0/0 ✗ **Tidak terdefinisi**. Syarat 1 gagal.

Meski begitu, cek limit:
lim(x→1) (x−1)(x+1)/(x−1) = lim(x→1) (x+1) = 2 ✓ **Limit ada = 2**.

Syarat 3: lim(x→1) f(x) = 2 ≠ f(1) (karena f(1) tidak ada) ✗

**Jenis diskontinuitas: Lubang (removable discontinuity)** — ada lubang di titik (1, 2).

**Cara "memperbaiki"**: Definisikan ulang f(1) = 2. Selesai, fungsi jadi kontinu.

Intuitif: Grafik parabola y = x + 1 dari semua titik kecuali x = 1. Ada "lubang" di (1, 2).

### Contoh 3: Menantang (HOTS) — Kombinasi Lompatan dan Diskusi Turunan

Diberikan:
```
f(x) = { x² + 1,      jika x < 2
       { x + 4,       jika x ≥ 2
```

Tentukan jenis diskontinuitas di x = 2. Apakah fungsi punya turunan di x = 2?

**Pembahasan:**
Syarat 1: f(2) = 2 + 4 = 6 ✓ Ada.

Syarat 2: 
- lim(x→2⁻) f(x) = lim(x→2⁻) (x² + 1) = 4 + 1 = 5
- lim(x→2⁺) f(x) = lim(x→2⁺) (x + 4) = 6

**Limit kiri ≠ limit kanan** (5 ≠ 6) ✗ Syarat 2 gagal.

**Jenis diskontinuitas: Lompatan (jump discontinuity)** — grafik melompat dari 5 ke 6 saat x = 2.

**Apakah ada turunan di x = 2?** 
Tidak! Karena f tidak kontinu di x = 2, turunan tidak bisa ada. (Turunan butuh kontinuitas.)

**Intuisi geometris**: Grafik memiliki "sudut tajam" (lompatan) di x = 2. Garis singgung tidak terdefinisi dengan baik.

## Miskonsepsi Umum

- ❌ "Kalau f(a) terdefinisi, fungsi pasti kontinu di a." → ✅ Tidak! Harus semua tiga syarat terpenuhi. f(a) ada tidak cukup.

- ❌ "Diskontinuitas berarti fungsi punya "asimtot" atau "lubang"." → ✅ Asimtot vertikal (diskontinuitas tak hingga) adalah satu jenis. Lubang (removable) dan lompatan (jump) juga diskontinuitas, tapi beda karakternya.

- ❌ "Semua diskontinuitas bisa diperbaiki dengan mendefinisikan ulang f(a)." → ✅ Hanya diskontinuitas removable yang bisa. Lompatan dan tak hingga tidak bisa diperbaiki dengan satu titik.

- ❌ "Fungsi kontinu di a pasti punya turunan di a." → ✅ Tidak! Kontinuitas adalah **syarat perlu** tapi bukan **syarat cukup** untuk turunan. Contoh: f(x) = |x| kontinu di 0, tapi tidak ada turunan di 0.

## Koneksi & Aplikasi

Kekontinuan adalah **jembatan** dari limit ke turunan dan integral:

**1. Turunan (Calculus I):**
Setiap kali kita hitung turunan, kita implisit mengasumsikan fungsi kontinu di titik itu. Soal "Tentukan di mana f punya turunan?" selalu diawali "Tentukan di mana f kontinu?"

**2. Integral (Calculus II):**
Fungsi kontinu pada interval [a, b] **pasti integrable** (punya integral tentu). Ini adalah teorema fundamental.

**3. Aplikasi Fisika:**
- Posisi objek biasanya kontinu (tidak mungkin "melompat" dari satu titik ke titik lain tanpa melalui titik di antaranya dalam waktu kontinu).
- Tapi **kecepatan** bisa diskontinu (lompatan tiba-tiba saat terjadi tabrakan).
- Akselerasi sering diskontinu pada momen perubahan gaya mendadak.

**4. Ekonomi:**
Harga barang biasanya kontinu terhadap kuantitas. Tapi utilitas (kepuasan) konsumen bisa melompat saat mencapai kuantitas tertentu (misalnya, diskon bulk).

## Latihan Mandiri

1. Apakah f(x) = (x³ − 8)/(x − 2) kontinu di x = 2? Jika tidak, jenis diskontinuitas apa?

2. Diberikan:
```
f(x) = { sin x / x,  jika x ≠ 0
       { 1,          jika x = 0
```
Apakah f kontinu di x = 0? Jelaskan ketiga syarat.

3. Tentukan nilai k sehingga fungsi berikut kontinu di x = 3:
```
f(x) = { x² − 9,     jika x ≠ 3
       { k,          jika x = 3
```

4. Analisis kekontinuan f(x) = 1/(x − 1) di x = 1. Jenis diskontinuitas apa? Bisakah diperbaiki?

5. Fungsi f(x) = |x − 2| kontinu di x = 2 tapi tidak punya turunan di sana. Jelaskan mengapa tidak ada turunan (berdasarkan definisi turunan sebagai limit).

## Kunci Jawaban

1. Pembilang: x³ − 8 = (x−2)(x²+2x+4). Penyebut: x − 2. Coret: f(x) = x²+2x+4 untuk x ≠ 2. lim(x→2) f(x) = 4+4+4 = 12. Tapi f(2) tidak ada. **Jenis: Lubang (removable discontinuity)** di (2, 12).

2. Syarat 1: f(0) = 1 ✓. Syarat 2: lim(x→0) (sin x)/x = 1 ✓. Syarat 3: lim(x→0) f(x) = 1 = f(0) ✓. **f kontinu di x = 0** (ini adalah definisi standar untuk memperpanjang f secara kontinu).

3. Pembilang: x²−9 = (x−3)(x+3). Untuk x ≠ 3, f(x) = x+3. lim(x→3) f(x) = 6. Jadi **k = 6**.

4. lim(x→1) 1/(x−1) = ±∞ (tergantung arah). **Jenis: Diskontinuitas tak hingga (infinite discontinuity)** — ada asimtot vertikal. **Tidak bisa diperbaiki** dengan mendefinisikan f(1).

5. Turunan: f'(2) = lim(h→0) [|2+h−2| − |0|]/h = lim(h→0) |h|/h. Saat h → 0⁺, |h|/h = 1. Saat h → 0⁻, |h|/h = −1. Limit kiri ≠ limit kanan. **Turunan tidak ada** karena rasio [f(a+h)−f(a)]/h tidak punya limit tunggal.

## Rangkuman

- **Kekontinuan di x = a** butuh tiga syarat: f(a) ada, limit ada, keduanya sama.
- **Tiga jenis diskontinuitas**: lubang (limit ada, tapi f(a) beda/tidak ada), lompatan (limit kiri ≠ kanan), tak hingga (limit → ±∞).
- **Removable discontinuity** bisa "diperbaiki" dengan mendefinisikan f(a) = limit. Non-removable tidak bisa.
- **Kontinuitas → Turunan**, tapi Turunan ⟹ Kontinuitas (implikasi satu arah).
- **Aplikasi**: Turunan, integral, fisika, ekonomi — semua bergantung pada pemahaman kekontinuan.
- Kekontinuan adalah **jembatan antara limit dan kalkulus**.
