---
source_slug: matematika-limit-fungsi-fase-f
part: 3
part_title: Teknik Mengatasi Bentuk Tak Tentu 0/0: Perkalian Sekawan (Conjugate Multiplication)
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 3: Teknik Mengatasi Bentuk Tak Tentu 0/0: Perkalian Sekawan (Conjugate Multiplication)"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Teknik Mengatasi Bentuk Tak Tentu 0/0: Perkalian Sekawan (Conjugate Multiplication)

## Tujuan Bagian

Setelah bagian ini, kamu bakal bisa:
- Memahami **kapan** faktorisasi biasa tidak cukup, dan **kenapa** perkalian sekawan diperlukan (khususnya saat ada akar)
- Menguasai teknik **perkalian sekawan** untuk menghilangkan akar di pembilang atau penyebut
- Menjelaskan identitas (√A − B)(√A + B) = A − B² dan mengaplikasikannya dengan fleksibel
- Mengatasi bentuk 0/0 yang melibatkan akar kuadrat, akar kubik, dan kombinasi polinomial-akar
- Mengenal kapan perlu kombinasi perkalian sekawan + faktorisasi untuk soal kompleks

## Konsep Mendalam

Faktorisasi adalah senjata dahsyat untuk bentuk 0/0 yang melibatkan polinomial. Tapi bagaimana kalau ada **akar**?

Coba perhatikan: lim(x→0) (√(1+x) − 1)/x. Substitusi langsung: 0/0. Faktorisasi... sulit! Kita tidak bisa dengan mudah memfaktorkan (√(1+x) − 1) seperti polinomial.

Di sini, **perkalian sekawan** menjadi alat andalan.

**Ide inti:** Kalau kita punya bentuk (√A − B), kita kalikan pembilang **dan** penyebut dengan **bentuk sekawan** (√A + B). Mengapa? Karena:

**(√A − B)(√A + B) = A − B²** ← Akar hilang! Tersisa bentuk aljabar biasa.

Mari turunkan rumus ini:
(√A − B)(√A + B) = √A · √A + √A · B − B · √A − B · B
                  = A + B√A − B√A − B²
                  = A − B²

Indah, kan? Istilah "sekawan" berasal dari ini: bentuk yang "partner" dengan √A − B adalah √A + B — mereka sekawan (teman pasangan) karena saat dikalikan, hasilnya polinomial biasa.

**Strategi umum:**
1. Identifikasi akar di pembilang atau penyebut yang menyebabkan 0/0
2. Tentukan bentuk sekawan: jika (√A − B), sekawannya (√A + B); jika (√A + B), sekawannya (√A − B)
3. Kalikan pembilang **dan** penyebut dengan sekawan itu
4. Setelah akar hilang, biasanya ada faktor yang bisa dicoret
5. Lakukan substitusi

**Poin penting:** Jangan lupa kalikan penyebut juga! Sering kali siswa hanya kalikan pembilang, lalu bingung mengapa tidak berhasil.

## Contoh Bertingkat

### Contoh 1: Mudah — Akar di Pembilang, Polinomial di Penyebut

Hitung lim(x→0) (√(x+1) − 1)/x.

**Pembahasan:**
Substitusi langsung: (√1 − 1)/0 = 0/0. Bentuk tak tentu.

Bentuk sekawan dari (√(x+1) − 1) adalah (√(x+1) + 1).

Kalikan pembilang dan penyebut:
[(√(x+1) − 1) / x] · [(√(x+1) + 1) / (√(x+1) + 1)]

Pembilang: (√(x+1))² − 1² = (x + 1) − 1 = x

Penyebut: x · (√(x+1) + 1)

Jadi:
= x / [x · (√(x+1) + 1)]

Coret x untuk x ≠ 0:
= 1 / (√(x+1) + 1)

Substitusi x = 0:
= 1 / (√1 + 1) = 1 / 2 = **1/2**

### Contoh 2: Menengah — Akar di Penyebut, Polinomial di Pembilang

Hitung lim(x→4) (x − 4)/(√x − 2).

**Pembahasan:**
Substitusi langsung: 0/0. Bentuk tak tentu.

Bentuk sekawan dari (√x − 2) adalah (√x + 2).

Kalikan pembilang dan penyebut:
[(x − 4) / (√x − 2)] · [(√x + 2) / (√x + 2)]

Pembilang: (x − 4)(√x + 2)

Penyebut: (√x)² − 2² = x − 4

Jadi:
= [(x − 4)(√x + 2)] / (x − 4)

Coret (x − 4) untuk x ≠ 4:
= √x + 2

Substitusi x = 4:
= √4 + 2 = 2 + 2 = **4**

**Insight HOTS:** Di sini, akar ada di penyebut, bukan pembilang. Tekniknya sama: perkalian sekawan untuk menghilangkan akar. Setelah akar hilang, faktor (x−4) muncul di penyebut dan pembilang — saling coret.

### Contoh 3: Menantang — Dua Akar (Sekawan Berlapis)

Hitung lim(x→0) (√(1+2x) − √(1+3x)) / x.

**Pembahasan:**
Substitusi langsung: (1 − 1) / 0 = 0/0. Bentuk tak tentu.

Strategi: Kelompokkan dua akar, kalikan dengan sekawan dari keseluruhan:

Bentuk sekawan dari (√(1+2x) − √(1+3x)) adalah (√(1+2x) + √(1+3x)).

Kalikan:
= [(√(1+2x) − √(1+3x)) / x] · [(√(1+2x) + √(1+3x)) / (√(1+2x) + √(1+3x))]

Pembilang: (1+2x) − (1+3x) = −x

Penyebut: x · (√(1+2x) + √(1+3x))

Jadi:
= (−x) / [x · (√(1+2x) + √(1+3x))]

Coret x:
= −1 / (√(1+2x) + √(1+3x))

Substitusi x = 0:
= −1 / (√1 + √1) = −1 / 2 = **−1/2**

**Poin HOTS:** Ketika ada dua akar berbeda, kita perlu perkalian sekawan dari **selisih keduanya**, bukan masing-masing. Ini memerlukan pengenalan pola.

## Miskonsepsi Umum

- ❌ "Perkalian sekawan hanya untuk akar kuadrat." → ✅ Bisa juga akar kubik atau pangkat rasional. Idenya sama: kalikan dengan bentuk yang akan menghilangkan akar.

- ❌ "Kalikan hanya pembilangnya, tidak perlu penyebut." → ✅ Salah! Harus kalikan **keduanya** dengan sekawan yang sama. Kalau hanya pembilang, hasilnya bukan limit yang setara.

- ❌ "Setelah perkalian sekawan, langsung selesai." → ✅ Belum! Setelah sekawan, biasanya ada faktor yang bisa dicoret. Jangan lupa langkah ini.

- ❌ "Bentuk sekawan dari (A − B) selalu (A + B)." → ✅ Bergantung konteks. Untuk √A − B, sekawannya √A + B. Untuk ∛A − B, sekawannya ∛A² + ∛A·B + B². Perlu analisis case-by-case.

## Koneksi & Aplikasi

Perkalian sekawan adalah teknik **fundamental dalam kalkulus**, terutama saat turunan:
- **Turunan dari √x**: Kita perlu hitung [√(x+h) − √x]/h. Ini selalu 0/0 — perlu perkalian sekawan.
- **Asimtot dan perilaku fungsi**: Memahami limit dari fungsi berbentuk akar membantu analisis grafik.
- **Fisika**: Jarak, kecepatan melibatkan akar (misalnya, energi kinetik = ½m v² ⟹ v = √(2E/m)). Limit akar muncul saat analisis laju perubahan.

Contoh nyata: Saat x mendekati nilai tertentu, energi dalam sistem berubah dari √x ke bentuk lain. Limitnya penting untuk memahami titik keseimbangan sistem.

## Latihan Mandiri

1. Hitung lim(x→0) (√(4+x) − 2)/x.

2. Hitung lim(x→1) (√x − 1)/(x − 1).

3. Hitung lim(x→9) (√x − 3)/(x − 9).

4. Hitung lim(x→0) (√(1+x) − √(1−x))/x.

5. Hitung lim(x→0) (√(9+x) − 3)/x², jika ada. [Hint: ada dua kali perkalian sekawan, atau arah berbeda.]

## Kunci Jawaban

1. Sekawan: √(4+x) + 2. Hasil: [√(4+x) − 2][√(4+x) + 2] = (4+x) − 4 = x. Jadi x / [x(√(4+x) + 2)] → 1/(√4 + 2) = **1/4**.

2. Sekawan: √x + 1. Hasil: (x − 1) / [(√x − 1)(√x + 1)] = (x − 1) / (x − 1) = 1/(√x + 1) → **1/2**.

3. Sekawan: √x + 3. Hasil: (x − 9) / [(√x − 3)(√x + 3)] = (x − 9) / (x − 9) = 1/(√x + 3) → 1/6. **1/6**

4. Sekawan: √(1+x) + √(1−x). Hasil: [(1+x) − (1−x)] / [x(√(1+x) + √(1−x))] = 2x / [x(...)] = 2 / (√1 + √1) = **1**.

5. lim(x→0) (√(9+x) − 3)/x². Pertama, perkalian sekawan: (x) / [x²(√(9+x) + 3)] = 1 / [x(√(9+x) + 3)] → 1/(0 · 6) = tidak ada (limit menuju ±∞ tergantung arah).

## Rangkuman

- **Perkalian sekawan** adalah teknik menghilangkan akar saat menghadapi bentuk 0/0 yang melibatkan akar.
- **Identitas kunci**: (√A − B)(√A + B) = A − B²; akar hilang, tersisa polinomial.
- **Strategi**: Identifikasi sekawan, kalikan pembilang dan penyebut, setelah akar hilang coret faktor yang sama, substitusi.
- **Jangan hanya kalikan pembilang** — penyebut juga harus dikali dengan sekawan yang sama.
- Perkalian sekawan adalah **dasar turunan** dari fungsi akar.
- Dapat dikombinasikan dengan **faktorisasi** untuk soal berlapis (dua akar, atau akar + polinomial).
