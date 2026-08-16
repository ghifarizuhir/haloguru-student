---
source_slug: matematika-distribusi-peluang-fase-f
part: 3
part_title: Distribusi Binomial: Logika Kombinatorial
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar · Bag. 3: Distribusi Binomial: Logika Kombinatorial"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Distribusi Binomial: Logika Kombinatorial

## Tujuan Bagian

Rumus binomial P(X = k) = nCk · pᵏ · (1−p)ⁿ⁻ᵏ terlihat menakutkan pertama kali. Bagian ini akan membongkar setiap bagian dan menunjukkan alasan di balik setiap simbol. Setelah selesai, kamu akan:
- Memahami *mengapa* rumus binomial berbentuk seperti itu — dari logika kombinatorial, bukan sekadar hafal.
- Mengidentifikasi dengan percaya diri apakah sebuah situasi adalah percobaan binomial atau bukan.
- Menghitung peluang binomial dengan lancar dan memahami apa yang dihitung.
- Menggunakan konsep "cara susunan" (kombinasi) untuk menjelaskan komponen nCk.

---

## Konsep Mendalam: Anatomis Rumus Binomial

Mari kita mulai dari pertanyaan sederhana. Kamu melempar koin adil 3 kali dan ingin tahu peluang muncul tepat 2 angka. Bagaimana cara menghitungnya?

**Langkah 1: Tuliskan Semua Kemungkinan**

Ruang sampel: {AAG, AGA, AGG, GAA, GAG, GGA, GGG, AAA} — 8 total.

Mana yang punya tepat 2 angka? {AAG, AGA, GAA}. Ada 3 kemungkinan. Jadi P(X = 2) = 3/8.

**Langkah 2: Ulangi Logika Tanpa Mencatat Semua**

Sekarang bayangkan 100 lemparan — tidak praktis mencatat semua kemungkinan. Mari kita berpikir abstrak.

Untuk mendapat tepat 2 angka dari 3 lemparan:
- Kita perlu **memilih 2 posisi dari 3** untuk letakkan angka. Sisanya otomatis gambar.
- Peluang angka di posisi yang dipilih = (1/2)² (dua angka).
- Peluang gambar di posisi sisa = (1/2)¹ (satu gambar).

Banyak cara memilih 2 dari 3 = C(3,2) = 3!/(2!·1!) = 3.
Setiap susunan (contoh: A di posisi 1 dan 2, G di posisi 3) punya peluang = (1/2)² · (1/2)¹ = 1/8.
Total peluang = 3 · 1/8 = 3/8. ✓

**Langkah 3: Generalisasi ke n Lemparan, k Sukses**

- Banyak cara memilih k posisi sukses dari n posisi = nCk.
- Peluang sukses di k posisi yang dipilih = pᵏ (p adalah peluang sukses satu lemparan).
- Peluang gagal di (n − k) posisi sisa = (1 − p)ⁿ⁻ᵏ.
- Karena semua susunan punya peluang sama (independen), total peluang = nCk · pᵏ · (1 − p)ⁿ⁻ᵏ.

Inilah rumus binomial. **Tidak ada magik — hanya logika kombinatorial yang terstruktur.**

**Mengapa Harus Independen?**

Persyaratan binomial mensyaratkan setiap percobaan independen. Artinya, hasil percobaan ke-1 tidak boleh mempengaruhi peluang percobaan ke-2. Contoh yang melanggar: mengambil kartu dari dek tanpa pengembalian. Kartu pertama yang diambil mengubah komposisi dek untuk kartu kedua — tidak independen.

---

## Contoh Bertingkat

**Contoh 1 (Mudah): Identifikasi Binomial, Hitung Langsung**

"Seorang siswa mengikuti ujian pilihan ganda 5 soal. Setiap soal punya 4 pilihan. Siswa menebak random. Hitung peluang siswa menjawab tepat 3 soal dengan benar."

*Pembahasan:*

Cek syarat binomial:
1. Jumlah percobaan tetap: 5 soal. ✓
2. Dua hasil: benar atau salah. ✓
3. Peluang sukses tetap: p = 1/4 (random dari 4 pilihan). ✓
4. Independen: jawaban satu soal tidak pengaruhi soal lain. ✓

Ini adalah binomial dengan n = 5, k = 3, p = 1/4, q = 3/4.

C(5,3) = 5!/(3!·2!) = (5·4)/(2·1) = 10

P(X = 3) = C(5,3) · (1/4)³ · (3/4)²
= 10 · 1/64 · 9/16
= 10 · 9 / (64 · 16)
= 90 / 1024
≈ **0,088** atau **8,8%**

Interpretasi: Hanya ada 8,8% peluang siswa yang menebak random menjawab tepat 3 dari 5 soal benar. Kemungkinannya kecil — karena itu ujian pilihan ganda tidak terlalu rentan terhadap tebakan random jika jumlah soal cukup banyak.

---

**Contoh 2 (Menengah): Membedakan Binomial dari Non-Binomial**

Manakah situasi berikut yang merupakan percobaan binomial?

(a) Melempar dadu 6 kali, menghitung berapa kali muncul angka 6.
(b) Mengambil 5 kartu dari dek 52 kartu tanpa pengembalian, menghitung kartu merah.
(c) Melakukan ujian medis berulang kali pada pasien hingga didiagnosis penyakit atau dinyatakan sehat, menghitung berapa kali ujian dilakukan.

*Pembahasan:*

(a) **Binomial.** n = 6 tetap, sukses = muncul 6, peluang p = 1/6 tetap, independen. ✓

(b) **Bukan binomial.** Setiap pengambilan kartu, jumlah kartu merah di dek berkurang. Peluang sukses berubah: P(merah pertama) = 26/52, P(merah kedua | merah pertama) = 25/51 ≠ 26/52. Ini adalah distribusi hipergeometrik, bukan binomial.

(c) **Bukan binomial.** Jumlah percobaan tidak tetap — terus berlanjut sampai didiagnosis. Ini adalah distribusi geometrik atau negatif binomial.

---

**Contoh 3 (Menantang/HOTS): Rumus nCk dan Interpretasi Kombinatorial**

"Peluang seorang pemain basket memasukkan lemparan bebas adalah 0,7. Dalam 10 lemparan bebas, berapa peluang memasukkan minimal 8 (yaitu 8, 9, atau 10)?"

*Pembahasan:*

Ini adalah binomial: n = 10, p = 0,7, hitung P(X ≥ 8) = P(X=8) + P(X=9) + P(X=10).

**P(X = 8):**
C(10,8) = 10!/(8!·2!) = (10·9)/(2·1) = 45
P(X=8) = 45 · (0,7)⁸ · (0,3)² = 45 · 0,0576 · 0,09 ≈ 0,233

**P(X = 9):**
C(10,9) = 10
P(X=9) = 10 · (0,7)⁹ · (0,3)¹ = 10 · 0,0403 · 0,3 ≈ 0,121

**P(X = 10):**
C(10,10) = 1
P(X=10) = 1 · (0,7)¹⁰ · (0,3)⁰ = 0,0282 ≈ 0,028

P(X ≥ 8) ≈ 0,233 + 0,121 + 0,028 ≈ **0,382** atau **38,2%**

*Interpretasi kombinatorial:* 45 cara memilih 8 posisi sukses dari 10 lemparan. Masing-masing susunan (contoh: memasukkan lemparan 1-8, gagal 9-10) punya peluang (0,7)⁸·(0,3)². Karena 45 susunan sama-sama mungkin dengan peluang sama, total peluang adalah 45 kali peluang satu susunan.

---

## Miskonsepsi Umum

❌ **"nCk adalah jumlah cara *mengurutkan* k dari n — jadi urutan penting."**
✅ Salah. Kombinasi C(n,k) *tidak peduli* urutan. Yang terpenting adalah *himpunan* k elemen yang dipilih. Contoh: C(3,2) = 3 karena ada {A,B}, {A,C}, {B,C} — tapi {A,B} dan {B,A} dihitung sebagai satu, bukan dua. Kalau urutan penting, itu permutasi P(n,k) = n!/(n−k)!, yang nilainya lebih besar.

❌ **"Rumus binomial P(X = k) = nCk · pᵏ · (1−p)ⁿ⁻ᵏ hanya berlaku untuk koin (p = 0,5)."**
✅ Tidak. p bisa nilai apa saja antara 0 dan 1. p = 0,5 hanya kasus khusus koin adil. Contoh: p = 0,8 untuk benih berkecambah, p = 0,05 untuk produk cacat. Rumus universal.

❌ **"Jika saya tidak mencatat semua susunan, saya tidak bisa menghitung peluangnya — harus tau semua kombinasi."**
✅ Tidak perlu mencatat. Rumus nCk langsung memberikan berapa banyak susunan. Kalkulator atau rumus faktorial C(n,k) = n!/(k!·(n−k)!) sudah cukup.

❌ **"Bilangan binomial C(n,k) bisa lebih dari 1; jadi itu bukan peluang."**
✅ Benar, C(n,k) sendiri bukan peluang — itu jumlah cara (bilangan). Peluang adalah C(n,k) dikalikan dengan pᵏ·(1−p)ⁿ⁻ᵏ, yang nilainya antara 0 dan 1.

---

## Koneksi & Aplikasi

- **Ke mean dan variansi:** Formula μ = np dan σ² = np(1−p) *derived* dari logika binomial yang sama. Nilai harapan dari n percobaan Bernoulli (sukses/gagal) adalah n dikali peluang sukses satu percobaan.
- **Ke kombinatorika:** nCk muncul di banyak tempat — tidak hanya binomial. Distribusi hipergeometrik, multinomial, dan distribusi probabilitas lain juga menggunakan kombinasi.
- **Dunia nyata:** Kontrol kualitas di pabrik menggunakan binomial untuk mengestimasi berapa banyak produk cacat dalam batch. Ahli epidemiologi menggunakan binomial untuk modeling penyebaran penyakit ("berapa banyak orang dari 1000 yang terinfeksi jika rate infeksi 2%?").

---

## Latihan Mandiri

1. Identifikasi apakah situasi berikut binomial atau bukan. Jika binomial, tentukan n, k, p.
   (a) Melempar 2 dadu sekaligus 8 kali, menghitung berapa kali jumlah dadu = 7.
   (b) Dalam sebuah kantong ada 8 bola merah dan 2 bola putih. Ambil 5 bola berturut-turut tanpa pengembalian, hitung bola merah.
   (c) Kemungkinan hujan setiap hari selama seminggu masing-masing 60%, hitung berapa hari diharapkan turun hujan.

2. Hitung C(7,3) dan jelaskan artinya dalam konteks "memilih 3 dari 7 soal untuk dijawab".

3. Peluang sebuah lampu bertahan lebih dari 1000 jam adalah 0,8. Jika dipasang 4 lampu, berapa peluang minimal 3 lampu bertahan?

4. Coba tunjukkan (atau argumen logis) mengapa rumus binomial memastikan ΣP(X = k) untuk k = 0 hingga n sama dengan 1.

---

## Kunci Jawaban

1. (a) **Binomial**: n = 8, k = ?, p = P(jumlah = 7) = 6/36 = 1/6. (Kontrol kualitas binomial — 8 percobaan independen, dua hasil: jumlah 7 atau bukan, p tetap.)
   (b) **Bukan binomial**: tanpa pengembalian → peluang berubah (hipergeometrik).
   (c) **Bukan binomial** untuk "berapa hari hujan" jika tanya eksak — ini adalah nilai harapan binomial (np = 7·0,6 = 4,2 hari), bukan menanyakan peluang k spesifik. Kalau tanya "peluang tepat 5 hari hujan", itu binomial.

2. C(7,3) = 7!/(3!·4!) = (7·6·5)/(3·2·1) = 210/6 = **35**. Berarti ada 35 cara berbeda untuk memilih 3 soal dari 7 soal (urutan tidak penting).

3. n = 4, p = 0,8, P(X ≥ 3) = P(X=3) + P(X=4).
   C(4,3) = 4; P(X=3) = 4·(0,8)³·(0,2)¹ = 4·0,512·0,2 = 0,4096
   C(4,4) = 1; P(X=4) = 1·(0,8)⁴·(0,2)⁰ = 0,4096
   P(X ≥ 3) = 0,4096 + 0,4096 = **0,8192** atau **81,92%**

4. Sifat binomial menjamin ΣP(X = k) = 1 karena: ΣP(X = k) = Σ nCk · pᵏ · (1−p)ⁿ⁻ᵏ untuk k = 0 hingga n. Ini adalah ekspansi binomial dari (p + (1−p))ⁿ = 1ⁿ = 1 (teorema binomial Newton). Setiap titik sampel dalam ruang sampel punya peluang total 1, dan distribusi binomial mencakup semua kemungkinan k, jadi jumlah peluangnya harus 1.

---

## Rangkuman

- **Distribusi binomial** adalah peluang jumlah sukses dalam n percobaan independen, masing-masing dengan peluang sukses p.
- **Rumus P(X = k) = nCk · pᵏ · (1−p)ⁿ⁻ᵏ** memiliki tiga bagian yang saling terhubung logis:
  - nCk = banyak cara menyusun k sukses dalam n percobaan.
  - pᵏ = peluang k sukses berturut-turut.
  - (1−p)ⁿ⁻ᵏ = peluang (n−k) gagal berturut-turut.
- **Syarat binomial:** jumlah percobaan tetap, dua hasil, peluang sukses tetap, independen. Tanpa salah satu, gunakan distribusi lain.
- **Kombinasi nCk** adalah fundamental — menghitung susunan tanpa memperhatikan urutan.
- **Mean dan variansi** binomial adalah μ = np dan σ² = np(1−p), langsung dari logika percobaan independen.
- **Jebakan:** Tidak perlu mencatat semua susunan — rumus sudah menghitung untuk kita.
