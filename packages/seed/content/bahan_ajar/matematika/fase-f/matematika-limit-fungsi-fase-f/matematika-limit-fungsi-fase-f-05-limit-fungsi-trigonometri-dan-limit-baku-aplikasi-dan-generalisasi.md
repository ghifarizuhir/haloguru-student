---
source_slug: matematika-limit-fungsi-fase-f
part: 5
part_title: Limit Fungsi Trigonometri dan Limit Baku: Aplikasi dan Generalisasi
label: "Matematika - Limit Fungsi (Fase F) — Bahan Ajar · Bag. 5: Limit Fungsi Trigonometri dan Limit Baku: Aplikasi dan Generalisasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Limit Fungsi
difficulty: Sedang
---
# Limit Fungsi Trigonometri dan Limit Baku: Aplikasi dan Generalisasi

## Tujuan Bagian

Setelah bagian ini, kamu bakal bisa:
- Memahami **kenapa** lim(x→0) (sin x)/x = 1 dan lim(x→0) (tan x)/x = 1 (intuisi geometris, bukan sekadar daftar rumus)
- Menguasai teknik **menyesuaikan bentuk** untuk menggunakan limit baku secara fleksibel
- Mengaplikasikan limit baku pada bentuk yang lebih kompleks (sin 5x, tan 3x, dsb.)
- Membedakan kapan **x dalam radian vs derajat** dan dampaknya pada limit
- Mengatasi bentuk trigonometri lanjut dengan kombinasi limit baku + teknik lain

## Konsep Mendalam

Limit trigonometri punya karakter unik: tidak bisa disubstitusi langsung saat x → 0 (hasilnya 0/0), tapi limitnya **ada dan bernilai 1** (bukan sekadar bilangan acak).

**Mengapa lim(x→0) (sin x)/x = 1?**

Intuisi geometris: Pertimbangkan lingkaran satuan (jari-jari 1). Saat sudut x (dalam radian) sangat kecil:
- Busur lingkaran ≈ x (panjang busur ≈ radian × jari-jari = 1 · x)
- sin x ≈ x (tali busur hampir sejajar busur untuk sudut kecil)
- Rasio (sin x)/x ≈ 1

Saat x → 0:
- sin x dan x sama-sama menuju 0
- Tapi mereka menuju 0 dengan **kecepatan yang sama**
- Jadi rasionya → 1

**Mengapa harus radian?** Kalau x dalam derajat, misalnya x = 1° = π/180 rad ≈ 0,01745 rad, maka sin(1°) ≈ 0,01745. Rasio: 0,01745 / 1 ≠ 1. Akan ada faktor konversi radian-derajat. Jadi, limit baku **hanya berlaku untuk radian**.

**Limit tan x / x:**
tan x = sin x / cos x, jadi:
(tan x)/x = (sin x / cos x) / x = [(sin x)/x] · [1/cos x]

Saat x → 0:
- (sin x)/x → 1
- cos x → 1
- Jadi (tan x)/x → 1 · 1 = 1

**Generalisasi — Teknik Penyesuaian:**

Jika kita punya lim(x→0) (sin f(x)) / f(x), di mana f(x) → 0 saat x → 0, maka limitnya juga 1 (substitusi f(x) ke dalam limit baku).

Contoh: lim(x→0) (sin 5x) / 5x = 1 (karena bentuknya (sin u)/u dengan u = 5x).

Tapi jika penyebut bukan 5x (misalnya cuma x), kita perlu "sesuaikan" dengan menambah dan mengurangi faktor:

(sin 5x) / x = (sin 5x) / 5x · 5 = 1 · 5 = 5

## Contoh Bertingkat

### Contoh 1: Mudah — Bentuk Baku Langsung

Hitung lim(x→0) (sin 3x) / (2x).

**Pembahasan:**
Substitusi langsung: 0/0. Bentuk trigonometri — pakai limit baku.

Tulis ulang agar muncul bentuk (sin 3x) / 3x:

(sin 3x) / (2x) = (sin 3x) / 3x · 3 / 2

Saat x → 0, bagian (sin 3x) / 3x → 1 (limit baku). Maka:

= 1 · 3/2 = **3/2**

### Contoh 2: Menengah — Kombinasi tan dan Faktorisasi

Hitung lim(x→0) (tan 2x) / (3x).

**Pembahasan:**
Substitusi langsung: 0/0. Tulis ulang:

(tan 2x) / (3x) = (tan 2x) / 2x · 2 / 3

Saat x → 0, (tan 2x) / 2x → 1 (limit baku tan). Maka:

= 1 · 2/3 = **2/3**

### Contoh 3: Menantang (HOTS) — Kombinasi sin + Faktorisasi + Bentuk Tak Tentu Lain

Hitung lim(x→0) (sin x − x cos x) / (x³).

**Pembahasan:**
Substitusi langsung: (0 − 0) / 0 = 0/0. Bentuk tak tentu — tidak ada limit baku langsung.

Teknik: Uraikan sin x dan cos x dengan **deret Taylor** (atau aproksimasi untuk x kecil):
- sin x ≈ x − x³/6 + ...
- cos x ≈ 1 − x²/2 + ...

Jadi:
sin x − x cos x ≈ (x − x³/6) − x(1 − x²/2)
                = x − x³/6 − x + x³/2
                = (x³/2 − x³/6)
                = x³(1/2 − 1/6)
                = x³ · 1/3

Maka:
lim(x→0) x³ · (1/3) / x³ = **1/3**

**Catatan HOTS:** Ini soal level advanced yang memerlukan pengetahuan deret Taylor atau teknik analisis lanjutan. Untuk kelas reguler, soal ini jarang muncul, tapi penting tahu bahwa limit trigonometri kompleks bisa diselesaikan dengan aproksimasi.

## Miskonsepsi Umum

- ❌ "Limit baku sin x / x = 1 berlaku untuk semua x." → ✅ Hanya saat x → 0 dan x dalam radian. Kalau x = π atau x = 30° (derajat), rumus tidak berlaku.

- ❌ "sin x / x selalu mendekati 1 saat x kecil, terlepas dari satuan." → ✅ Salah! Satuan sangat penting. Derajat vs radian akan beda hasil.

- ❌ "Jika (sin f(x)) / g(x) dan f(x) → 0, pasti hasilnya melibatkan f(x)/g(x)." → ✅ Tergantung bentuk g(x). Perlu disesuaikan agar muncul (sin f(x)) / f(x).

- ❌ "tan baku = sin baku selalu." → ✅ Benar saat bentuknya (tan x)/x, karena tan x ≈ x saat x kecil. Tapi bentuk berbeda (misal (tan x)/x², beda hasil).

## Koneksi & Aplikasi

Limit trigonometri adalah **dasar analisis gerak periodik**:

**Contoh 1 — Pendulum:** Posisi sudut θ(t) dari pendulum memenuhi θ''(t) + (g/L) sin θ(t) = 0. Untuk sudut kecil, sin θ ≈ θ, jadi θ''(t) + (g/L) θ(t) = 0 — osilasi harmonis sederhana. Aproksimasi ini valid karena limit lim(θ→0) (sin θ)/θ = 1.

**Contoh 2 — Gelombang Suara:** Frekuensi dan amplitudo gelombang melibatkan sin dan cos. Analisis limit membantu memahami perilaku gelombang saat frekuensi mendekati nilai kritis.

**Contoh 3 — Rotasi Cepat:** Saat rotor berputar cepat, sudutnya besar, tapi analisis lokal sekecil sudut tertentu melibatkan limit sin θ / θ.

## Latihan Mandiri

1. Hitung lim(x→0) (sin 4x) / x.

2. Hitung lim(x→0) x / (tan 2x).

3. Hitung lim(x→0) (sin 2x − sin 3x) / x. [Hint: pisahkan dua sin, pakai limit baku masing-masing.]

4. Hitung lim(x→0) (tan x) / (sin 3x).

5. Hitung lim(x→0) (1 − cos x) / (x²). [Hint: gunakan identitas 1 − cos x = 2 sin²(x/2), atau deret Taylor.]

## Kunci Jawaban

1. (sin 4x) / x = (sin 4x)/4x · 4 → 1 · 4 = **4**.

2. x / (tan 2x) = 1 / [(tan 2x)/x] = 1 / [(tan 2x)/2x · 2] = 1 / (1 · 2) = **1/2**.

3. (sin 2x)/x − (sin 3x)/x = (sin 2x)/2x · 2 − (sin 3x)/3x · 3 → 2 − 3 = **−1**.

4. (tan x) / (sin 3x) = [x / (sin 3x)] / [x / (tan x)] = [(sin 3x)/3x · 3 · (−1)] / [(sin x)/x · (−1)] = 3 / 1... hmm, perlu hati-hati. Lebih baik: (tan x) / (sin 3x) = (sin x / cos x) / (sin 3x) = (sin x) / [(sin 3x) · cos x]. Untuk x → 0: cos x → 1, jadi ≈ (sin x) / (sin 3x) = [(sin x)/x] / [(sin 3x)/3x · 3] = [1] / [1 · 3] = **1/3**.

5. Gunakan 1 − cos x = 2 sin²(x/2). Jadi lim(x→0) 2 sin²(x/2) / x² = 2 · lim(x→0) [sin(x/2)]² / x² = 2 · [lim(x→0) sin(x/2) / (x/2)]² · (1/4) = 2 · 1² · (1/4) = **1/2**.

## Rangkuman

- **Limit baku trigonometri**: lim(x→0) (sin x)/x = 1 dan lim(x→0) (tan x)/x = 1 — hanya berlaku untuk **x dalam radian**.
- **Intuisi geometris**: sin x dan x menuju 0 dengan kecepatan sama saat x → 0, jadi rasionya → 1.
- **Teknik penyesuaian**: Atur agar bentuk soal cocok dengan limit baku, lalu kalikan dengan faktor kompensasi.
- **Perbedaan radian vs derajat** penting: limit baku tidak berlaku untuk derajat.
- **Kombinasi**: Limit trigonometri kompleks bisa digabung dengan faktorisasi, perkalian sekawan, atau deret Taylor.
- Limit trigonometri adalah **dasar analisis gerak periodik** dan fenomena gelombang.
