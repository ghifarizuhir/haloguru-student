---
source_slug: matematika-distribusi-peluang-fase-f
part: 2
part_title: Nilai Harapan dan Variansi: Makna & Derivasi
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar · Bag. 2: Nilai Harapan dan Variansi: Makna & Derivasi"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Nilai Harapan dan Variansi: Makna & Derivasi

## Tujuan Bagian

Kamu sudah tahu rumusnya: E(X) = Σ x·P(x) dan σ² = Σ(x − μ)²·P(x). Tapi *kenapa* rumus itu bekerja? Apa yang sebenarnya dihitung? Setelah bagian ini, kamu akan:
- Memahami arti "harapan" secara intuitif — mengapa disebut "harapan" dan bukan "rata-rata".
- Mengerti variansi bukan sekadar "penyebaran", tapi ukuran seberapa jauh hasil yang mungkin dari pusat.
- Melihat cara alternatif menghitung variansi: σ² = E(X²) − (E(X))² dan kapan menggunakannya.
- Mengenali kesalahan khas dan cara menghindarinya.

---

## Konsep Mendalam: "Harapan" yang Sebenarnya

Mengapa disebut "nilai harapan" (expectation), bukan sekadar "rata-rata"? Mari kita masuk dunia interpretasi statistik yang lebih dalam.

**Interpretasi Jangka Panjang:**

Bayangkan kamu bermain permainan dadu. Jika kamu melempar dadu adil satu kali, hasilnya bisa 1, 2, 3, 4, 5, atau 6 dengan peluang sama 1/6 masing-masing. "Nilai harapan"nya adalah:

E(X) = 1·(1/6) + 2·(1/6) + 3·(1/6) + 4·(1/6) + 5·(1/6) + 6·(1/6) = 3,5

Perhatikan: **kamu tidak akan pernah mendapat 3,5 dalam satu lemparan**. Tapi jika kamu melempar dadu 600 kali dan jumlahkan hasilnya, rata-rata itu mendekati 3,5. Ini adalah hukum bilangan besar — semakin banyak percobaan, rata-rata empiris semakin dekat ke E(X). Jadi "harapan" bukan prediksi satu kali, tapi **prediksi rata-rata jangka panjang**.

**Interpretasi Pusat Berat:**

Bayangkan setiap nilai x adalah titik pada garis bilangan, dan setiap P(x) adalah "massa" di titik itu. E(X) adalah **pusat berat** sistem itu — titik seimbang jika kamu gantung sistem di keseimbangan. Jika lebih banyak massa di titik 5 daripada titik 1, pusat beratnya geser ke kanan.

**Interpretasi Keadilan Permainan:**

Jika dalam permainan judi kamu menang X rupiah dengan peluang P(x), nilai harapan adalah **pendapatan fair per permainan** dalam jangka panjang. Jika E(X) > 0, permainan menguntungkan kamu; jika E(X) < 0, menguntungkan pihak lain; jika E(X) = 0, permainan adil.

**Variansi: Ukuran Ketidakpastian**

Sekarang mari kita pikirkan variansi lebih dalam. Rumus σ² = Σ(x − μ)²·P(x) adalah rata-rata kuadrat jarak dari mean. Kenapa kuadrat? Karena jarak bisa positif atau negatif; mengkuadratkan membuat semua positif dan menghukum deviasi besar lebih parah.

**Contoh perbandingan:**

- Distribusi A: nilai 10 atau 10 dengan P = 0,5 masing-masing. Mean = 10, Variansi = 0. (Pasti terjadi nilai 10 — tidak ada ketidakpastian.)
- Distribusi B: nilai 0 atau 20 dengan P = 0,5 masing-masing. Mean = 10, Variansi = 100. (Hasil jauh berbeda dari mean — ada ketidakpastian besar.)

Variansi 0 vs 100 menangkap perbedaan ketidakpastian ini. Distribusi dengan variansi kecil → hasil "konsisten"; variansi besar → hasil "liar dan tidak terduga".

**Rumus Alternatif: σ² = E(X²) − [E(X)]²**

Rumus ini sering lebih mudah dihitung: daripada hitung (x − μ)² untuk setiap x, cukup hitung x² terlebih dahulu, lalu kurangi dengan E(X) kuadrat. Kedua rumus memberikan hasil sama, tapi yang kedua kadang lebih efisien (terutama ketika μ adalah desimal).

---

## Contoh Bertingkat

**Contoh 1 (Mudah): E(X) dan Variansi Langsung**

Variabel acak X adalah hasil melempar dadu adil. Hitung E(X) dan Var(X).

*Pembahasan:*

P(X = 1) = P(X = 2) = ... = P(X = 6) = 1/6.

E(X) = 1·(1/6) + 2·(1/6) + ... + 6·(1/6) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = **3,5**

Untuk variansi, gunakan rumus alternatif:
E(X²) = 1²·(1/6) + 2²·(1/6) + ... + 6²·(1/6) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 ≈ 15,167

Var(X) = E(X²) − [E(X)]² = 15,167 − 3,5² = 15,167 − 12,25 = **2,917** ≈ **35/12**

---

**Contoh 2 (Menengah): Perbandingan Dua Distribusi**

Seorang pabrik memproduksi bola lampu. Lampu merek A punya masa pakai dengan distribusi: 500 jam (P = 0,3), 1000 jam (P = 0,4), 1500 jam (P = 0,3). Lampu merek B: 900 jam (P = 0,5), 1100 jam (P = 0,5). Hitung E(X) dan Var(X) untuk masing-masing dan bandingkan.

*Pembahasan:*

**Merek A:**
E(X) = 500·0,3 + 1000·0,4 + 1500·0,3 = 150 + 400 + 450 = **1000 jam**

E(X²) = 500²·0,3 + 1000²·0,4 + 1500²·0,3 = 75.000 + 400.000 + 675.000 = 1.150.000
Var(X) = 1.150.000 − 1000² = 1.150.000 − 1.000.000 = **150.000**
σ = √150.000 ≈ **387 jam**

**Merek B:**
E(X) = 900·0,5 + 1100·0,5 = 450 + 550 = **1000 jam**

E(X²) = 900²·0,5 + 1100²·0,5 = 405.000 + 605.000 = 1.010.000
Var(X) = 1.010.000 − 1000² = **10.000**
σ = √10.000 = **100 jam**

**Interpretasi:** Kedua merek punya mean sama (1000 jam), tapi merek B jauh lebih konsisten — simpangan bakunya 100 jam vs 387 jam merek A. Kalau kamu ingin lampu yang andal, pilih merek B. Kalau kamu takut lampunya "mati tiba-tiba" di tengah saja, merek A risikonya lebih tinggi.

---

**Contoh 3 (Menantang/HOTS): Sifat Linearitas E(X)**

Diketahui X adalah variabel acak dengan E(X) = 50 dan Var(X) = 100. Definisikan Y = 3X + 10. Hitung E(Y) dan Var(Y).

*Pembahasan:*

Ini adalah sifat penting dari ekspektasi dan variansi:
- E(aX + b) = a·E(X) + b (ekspektasi adalah linear)
- Var(aX + b) = a²·Var(X) (konstanta b tidak mempengaruhi variansi, tapi a dipangkatkan)

Jadi:
E(Y) = E(3X + 10) = 3·E(X) + 10 = 3·50 + 10 = 150 + 10 = **160**

Var(Y) = Var(3X + 10) = 3²·Var(X) = 9·100 = **900**

σ_Y = √900 = **30**

*Mengapa Var(aX + b) = a²·Var(X)?* Karena variansi mengukur penyebaran. Menambah konstanta b hanya menggeser semua nilai ke kanan — penyebaran tidak berubah. Tapi mengalikan dengan 3 membesar penyebaran 3 kali lipat, dan dalam variansi (kuadrat penyebaran), efeknya 3² = 9 kali.

---

## Miskonsepsi Umum

❌ **"E(X) adalah nilai yang paling sering muncul (modus)."**
✅ Tidak. E(X) adalah rata-rata teoretis jangka panjang, bukan nilai paling mungkin. Dalam contoh dadu, E(X) = 3,5, tapi tidak ada nilai 3,5 sama sekali — semua nilai 1–6 sama-sama mungkin muncul dengan peluang 1/6. Nilai yang "paling sering" adalah modus, berbeda dengan mean.

❌ **"Variansi dan simpangan baku itu sama — cuma nama berbeda."**
✅ Tidak. Var(X) = σ² adalah kuadrat simpangan baku. Mereka punya dimensi berbeda: jika X dalam satuan km, σ juga dalam km, tapi σ² dalam km². Simpangan baku lebih mudah diinterpretasi (karena satuan sama dengan X), tapi variansi lebih mudah dalam perhitungan teoritis.

❌ **"Kalau E(X) = E(Y), distribusi X dan Y pasti sama."**
✅ Tidak. Contoh lawan: merek lampu A dan B di atas punya E sama tapi distribusi berbeda (B lebih konsisten). Mean hanya menangkap "pusat" — tidak mengcapture keseluruhan bentuk distribusi.

❌ **"Rumus σ² = Σ(x − μ)²·P(x) dan σ² = E(X²) − [E(X)]² tidak bisa digunakan bersama — harus pilih satu."**
✅ Kedua rumus selalu memberikan hasil sama. Pilih mana yang lebih mudah untuk kasus Anda. Kalau mean μ adalah bilangan bulat/sederhana, rumus pertama okeh. Kalau μ desimal, rumus kedua lebih praktis.

---

## Koneksi & Aplikasi

- **Ke mean dan variansi binomial:** Distribusi binomial dengan n percobaan dan peluang sukses p punya E(X) = np dan Var(X) = np(1 − p). Rumus ini *bukan kebetulan* — ini adalah konsekuensi dari sifat linearitas E dan Var yang baru saja kita pelajari.
- **Ke distribusi normal:** Distribusi normal didefinisikan sepenuhnya oleh μ dan σ. Jika kamu tahu kedua parameter itu, kamu tahu segalanya tentang distribusi itu. Itu adalah alasan mengapa E(X) dan Var(X) sangat penting.
- **Dunia nyata:** Industri asuransi menghitung premi berdasarkan E(claim) — nilai harapan klaim. Perusahaan manufaktur menggunakan Var sebagai ukuran konsistensi produk — variansi kecil = produk andal.

---

## Latihan Mandiri

1. Variabel acak X punya distribusi: P(X = 2) = 0,2, P(X = 4) = 0,5, P(X = 6) = 0,3. Hitung E(X) dan Var(X) menggunakan kedua rumus untuk memverifikasi.

2. Jika Y = 2X − 5 dan diketahui E(X) = 10, Var(X) = 4, hitung E(Y) dan Var(Y).

3. Seorang pedagang mobil bekas menjual mobil dengan peluang laku sebagai berikut: 10 juta rupiah (P = 0,1), 15 juta (P = 0,3), 20 juta (P = 0,4), 25 juta (P = 0,2). Hitung harga harapan per mobil dan simpangan bakunya.

4. Dua investasi: A memberikan return 10% (P = 0,6) atau −5% (P = 0,4). Investasi B memberikan return 5% (P = 1,0). Bandingkan E(return) dan Var(return) kedua investasi dan jelaskan implikasinya.

---

## Kunci Jawaban

1. E(X) = 2·0,2 + 4·0,5 + 6·0,3 = 0,4 + 2 + 1,8 = **4,2**
   E(X²) = 4·0,2 + 16·0,5 + 36·0,3 = 0,8 + 8 + 10,8 = 19,6
   Var(X) rumus 1: (2−4,2)²·0,2 + (4−4,2)²·0,5 + (6−4,2)²·0,3 = 0,968 + 0,02 + 0,972 = **1,96**
   Var(X) rumus 2: 19,6 − 4,2² = 19,6 − 17,64 = **1,96** ✓

2. E(Y) = 2·10 − 5 = **15**; Var(Y) = 2²·4 = **16**

3. E(harga) = 10·0,1 + 15·0,3 + 20·0,4 + 25·0,2 = 1 + 4,5 + 8 + 5 = **18,5 juta**
   E(harga²) = 100·0,1 + 225·0,3 + 400·0,4 + 625·0,2 = 10 + 67,5 + 160 + 125 = 362,5
   Var = 362,5 − 18,5² = 362,5 − 342,25 = **20,25**; σ ≈ **4,5 juta**

4. Investasi A: E = 0,1·0,6 + (−0,05)·0,4 = 0,06 − 0,02 = **0,04** (4%); Var = 0,01·0,6 + 0,0025·0,4 − 0,04² = 0,006 + 0,001 − 0,0016 = **0,0054**; σ ≈ **7,3%**
   Investasi B: E = **0,05** (5%); Var = **0** (pasti).
   B lebih stabil tapi return lebih rendah. A lebih tinggi return tapi berisiko (variansi besar).

---

## Rangkuman

- **Nilai harapan E(X)** bukan prediksi satu kali — adalah rata-rata jangka panjang jika percobaan diulang berkali-kali. Interpretasi: pusat berat distribusi, pendapatan fair dalam permainan judi.
- **Variansi σ²** mengukur penyebaran (ketidakpastian) di sekitar mean. Variansi 0 = pasti; variansi besar = hasil liar.
- **Dua rumus variansi:** σ² = Σ(x − μ)²·P(x) dan σ² = E(X²) − [E(X)]² selalu sama. Pilih yang lebih praktis.
- **Sifat linearitas:** E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X). Ini fundamental untuk menghitung mean dan variansi distribusi kompleks.
- **Simpangan baku σ** = √(Var) — satuan sama dengan X, lebih mudah diinterpretasi.
- **Jebakan:** Mean tidak menangkap keseluruhan bentuk distribusi. Dua distribusi dengan mean sama bisa sangat berbeda dalam variansi.
