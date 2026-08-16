---
source_slug: matematika-limit-fungsi-fase-f
part: 1
part_title: Konsep Limit Fungsi, Limit Kiri-Kanan, dan Perbedaan dengan Nilai Fungsi
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 1: Konsep Limit Fungsi, Limit Kiri-Kanan, dan Perbedaan dengan Nilai Fungsi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Konsep Limit Fungsi, Limit Kiri-Kanan, dan Perbedaan dengan Nilai Fungsi

## Tujuan Bagian

Setelah menyelesaikan bagian ini, kamu bakal bisa:
- Membedakan dengan tegas antara nilai fungsi f(a) dan nilai limit lim(x→a) f(x), serta memahami **kenapa** keduanya bisa sangat berbeda
- Menjelaskan intuisi mendalam tentang arah pendekatan: kenapa limit punya "dua sisi" (kiri-kanan) dan apa artinya saat keduanya tidak sama
- Membaca dan menulis notasi limit dengan benar, termasuk limit kiri lim(x→a⁻) f(x) dan limit kanan lim(x→a⁺) f(x)
- Memahami inti konsep limit: **pendekatan tanpa harus mencapai**

## Konsep Mendalam

Mari kita mulai dengan pertanyaan paling fundamental: **apa bedanya f(a) dan lim(x→a) f(x)?**

Fungsi f(a) bertanya: "Berapa nilai yang diberikan fungsi **tepat di titik x = a**?" Ini adalah pertanyaan tentang **keadaan sesaat di satu titik spesifik**. Fungsi bisa terdefinisi, tidak terdefinisi, atau memberikan nilai tertentu.

Limit, sebaliknya, bertanya: "Nilai berapa yang **didekati** f(x) ketika x **mendekati** (tapi belum sampai) titik x = a?" Ini adalah pertanyaan tentang **tren atau perilaku di sekitar titik itu**, bukan tepat di titik itu. Perbedaan ini sangat-sangat penting.

Bayangkan kamu seorang pengamat yang berdiri jauh dari toko es krim. Saat matahari berubah warna saat matahari terbenam (suhu turun), kamu lihat antrian pembeli es krim **mendekati nol** — semakin sedikit orang beli. Pertanyaan limit adalah: "Nilai berapa yang didekati jumlah pembeli?" Jawab: mendekati nol. Tapi pada detik **tepat** saat matahari menghilang, mungkin masih ada satu-dua pembeli terakhir. Itu nilai f(a) — keadaan sesaat. Yang penting di sini adalah **tren**: orang terus hilang sampai hampir tidak ada.

Sekarang, kenapa bisa ada lubang? Perhatikan f(x) = (x² − 1)/(x − 1). Saat x = 1, pembilang = 0 dan penyebut = 0, jadi f(1) **tidak ada** — fungsi tidak terdefinisi di titik itu. Tapi perhatikan tabel:

| x | 0,9 | 0,99 | 0,999 | **1** | 1,001 | 1,01 | 1,1 |
|---|-----|------|-------|-------|-------|------|-----|
| f(x) | 1,9 | 1,99 | 1,999 | — | 2,001 | 2,01 | 2,1 |

Dari kiri dan kanan, nilai f(x) **mendekati 2** — meski titik x = 1 itu sendiri tidak ada. Inilah "lubang": limit **ada** (= 2), tapi f(1) **tidak ada**. Itulah keunikan limit!

Sekarang mari kita tulis ini secara formal (tapi masih intuitif). Kita tulis:

**lim(x→a) f(x) = L**

artinya: *"Saat x semakin dekat ke a (dari kedua arah, namun x ≠ a), nilai f(x) semakin dekat ke L."*

Penting dicatat: x mendekati a, tapi **x tidak boleh sama dengan a**. Inilah yang membedakan limit dari substitusi langsung.

### Limit Kiri dan Limit Kanan: Dua Arah Pendekatan

Sekarang, ada hal halus: pendekatan bisa terjadi dari dua arah. Dari sebelah kiri (x < a, tapi makin dekat), atau dari sebelah kanan (x > a, tapi makin dekat).

Kita tulis:
- **lim(x→a⁻) f(x) = L₁** — limit kiri: x mendekati a dari arah kiri, nilai f(x) mendekati L₁
- **lim(x→a⁺) f(x) = L₂** — limit kanan: x mendekati a dari arah kanan, nilai f(x) mendekati L₂

**Aturan emas**: Limit lim(x→a) f(x) **ada dan sama dengan L** **jika dan hanya jika** limit kiri = limit kanan = L.

Jika L₁ ≠ L₂, maka limit tidak ada — karena "tren" dari kiri berbeda dengan "tren" dari kanan. Fungsi tidak tahu mau "selesai" di mana!

Contoh konkret: bayangkan kamu melompat dari kiri ke kanan melalui sebuah jurang. Saat kamu mendekati dari kiri, kamu turun perlahan. Saat dari kanan, kamu naik perlahan. Di titik jurang itu, kamu tidak bisa mengatakan ada satu "tren" — ada dua arah yang berbeda. Itulah lompatan (jump discontinuity).

## Contoh Bertingkat

### Contoh 1: Mudah — Lubang Sederhana

Tentukan lim(x→3) f(x) di mana f(x) = (2x − 6)/(x − 3).

**Pembahasan:**
Coba substitusi x = 3: f(3) = (6 − 6)/(0) = 0/0 — tidak terdefinisi.

Tapi coba buat tabel:

| x | 2,9 | 2,99 | 2,999 | **→3←** | 3,001 | 3,01 | 3,1 |
|---|-----|------|-------|---------|-------|------|-----|
| f(x) | 2 | 2 | 2 | — | 2 | 2 | 2 |

Dari kedua sisi, f(x) mendekati 2. Jadi **lim(x→3) f(x) = 2** — meski f(3) tidak ada.

Intuisi: Faktor pembilang 2(x − 3) dan penyebut (x − 3) saling membatalkan untuk x ≠ 3. Sisanya: f(x) = 2 untuk x ≠ 3. Tren jelas: nilai mendekati 2.

### Contoh 2: Menengah — Lompatan (Jump Discontinuity)

Tentukan lim(x→2) f(x) untuk fungsi piecewise:
```
f(x) = { x + 1,  jika x < 2
       { x² − 1, jika x ≥ 2
```

**Pembahasan:**
Hitung limit kiri: saat x mendekati 2 dari kiri, kita pakai rumus f(x) = x + 1.
lim(x→2⁻) f(x) = 2 + 1 = 3

Hitung limit kanan: saat x mendekati 2 dari kanan, kita pakai rumus f(x) = x² − 1.
lim(x→2⁺) f(x) = 2² − 1 = 3

Oh! Limit kiri = limit kanan = 3. Jadi **lim(x→2) f(x) = 3**.

Catatan: f(2) = 2² − 1 = 3 (karena x = 2 masuk ke aturan kedua). Jadi di sini, limit = nilai fungsi. Fungsi kontinu di x = 2!

### Contoh 3: Menantang (HOTS) — Lompatan Nyata

Tentukan limit kiri dan limit kanan untuk f(x) = |x|/x di x = 0.

**Pembahasan:**
Pertama, uraikan nilai mutlak:
```
|x|/x = { x/x = 1,   jika x > 0
        { −x/x = −1, jika x < 0
```

Limit kiri (x → 0⁻, artinya x < 0):
lim(x→0⁻) |x|/x = lim(x→0⁻) (−1) = **−1**

Limit kanan (x → 0⁺, artinya x > 0):
lim(x→0⁺) |x|/x = lim(x→0⁺) (1) = **1**

Karena limit kiri ≠ limit kanan (−1 ≠ 1), **limit lim(x→0) f(x) tidak ada**.

Intuisi: Dari kiri, nilai selalu "tertanam" di −1. Dari kanan, selalu di 1. Tidak ada titik pertemuan — grafik "melompat".

## Miskonsepsi Umum

- ❌ "Limit itu nilai fungsi di titik itu, cuma ditulis beda." → ✅ Limit adalah nilai yang **didekati**, bukan nilai di titik itu. Bisa berbeda drastis! Bisa f(a) tidak ada tapi limitnya ada (lubang), atau keduanya ada tapi nilainya beda.

- ❌ "Limit kiri dan limit kanan itu hal yang sama, hanya istilah beda." → ✅ Keduanya bisa **sangat** berbeda! Limit kiri hanya lihat x dari arah kiri, limit kanan hanya dari kanan. Jika tidak sama, limitnya tidak ada.

- ❌ "Kalau f(a) tidak ada, pasti limitnya juga tidak ada." → ✅ Salah! Bisa saja f(a) tidak terdefinisi, tapi limitnya ada. Contoh: (x² − 1)/(x − 1) di x = 1. Itulah "lubang".

- ❌ "Notasi x → a⁻ dan x → a⁺ itu hanya simbol, tidak ada arti geometrisnya." → ✅ Ada! a⁻ berarti dari arah kiri (x < a), a⁺ berarti dari arah kanan (x > a). Dua arah, dua perilaku mungkin berbeda.

## Koneksi & Aplikasi

Limit adalah jembatan ke dunia kalkulus. Ketika kita nanti belajar **turunan** (bagian berikutnya), kita akan menghitung:

**f'(a) = lim(h→0) [f(a+h) − f(a)] / h**

Di sini, kita tanyakan: "Saat kita ambil interval yang semakin kecil di sekitar a, apa tren perubahan fungsi?" Itu limit. Tanpa paham limit, turunan akan terasa ajaib.

Contoh nyata: Mobil melaju. Posisinya di waktu t adalah s(t). Kecepatan **sesaat** di waktu t = 5 detik bukan kecepatan rata-rata — itu adalah limit:

**v(5) = lim(Δt→0) [s(5+Δt) − s(5)] / Δt**

Kita lihat: saat interval Δt semakin kecil, rasio perubahan posisi terhadap waktu mendekati nilai apa? Itu kecepatan sesaat. Tanpa limit, kita hanya bisa tahu kecepatan rata-rata.

## Latihan Mandiri

1. Tentukan lim(x→5) f(x) untuk f(x) = (x² − 25)/(x − 5). Apakah f(5) ada? Jelaskan perbedaan.

2. Diberikan:
```
f(x) = { 3x − 2, jika x ≤ 1
       { x² + 1, jika x > 1
```
Hitung lim(x→1⁻) f(x) dan lim(x→1⁺) f(x). Apakah lim(x→1) f(x) ada? Jelaskan.

3. Untuk f(x) = (x² − 4x)/(x), tentukan lim(x→0) f(x). Apakah f(0) terdefinisi? Jika limit ada, jenis ketidakkontinuan apa yang terjadi?

4. Jelaskan dengan bahasa sendiri (bukan definisi formal): kenapa lim(x→1⁻) |x − 1|/(x − 1) = −1 dan lim(x→1⁺) |x − 1|/(x − 1) = 1. Apa makna geometrisnya?

## Kunci Jawaban

1. Substitusi langsung: (25−25)/(5−5) = 0/0. Tabel menunjukkan f(x) → 10 dari kedua sisi. Jadi lim(x→5) f(x) = 10. Tapi f(5) tidak ada. Perbedaan: nilai fungsi bertanya "di titik itu", limit bertanya "didekati dari sekitar titik itu".

2. lim(x→1⁻) f(x) = 3(1)−2 = 1. lim(x→1⁺) f(x) = 1²+1 = 2. Kedua limit berbeda (1 ≠ 2), jadi lim(x→1) f(x) tidak ada. Ini adalah lompatan (jump discontinuity).

3. lim(x→0) f(x) = lim(x→0) x(x−4)/x = lim(x→0) (x−4) = −4. f(0) tidak terdefinisi. Jenis ketidakkontinuan: lubang (removable discontinuity).

4. Saat x mendekati 1 dari kiri (x < 1), |x−1| = −(x−1) = 1−x, jadi f(x) = (1−x)/(x−1) = −1. Dari kanan (x > 1), |x−1| = x−1, jadi f(x) = (x−1)/(x−1) = 1. Geometrisnya: grafik melompat dari −1 ke 1.

## Rangkuman

- **Limit** lim(x→a) f(x) = L berarti: saat x semakin dekat ke a (dari kedua arah, x ≠ a), nilai f(x) semakin dekat ke L.
- **Perbedaan kunci**: f(a) = nilai tepat di titik a; lim(x→a) f(x) = nilai yang didekati dari sekitar titik a. Bisa sama, bisa berbeda.
- **Lubang (removable discontinuity)**: f(a) tidak ada, tapi limit ada. Grafik punya "lubang" di satu titik.
- **Limit kiri lim(x→a⁻)** dan **limit kanan lim(x→a⁺)** harus sama agar limit ada.
- **Jika limit kiri ≠ limit kanan**, maka limit tidak ada — ini adalah lompatan (jump discontinuity).
- Limit adalah konsep tentang **tren** atau **perilaku di sekitar titik**, bukan di titik itu sendiri.
