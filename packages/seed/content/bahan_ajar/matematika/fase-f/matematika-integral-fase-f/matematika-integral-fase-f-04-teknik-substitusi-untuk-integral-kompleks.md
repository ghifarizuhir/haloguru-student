---
source_slug: matematika-integral-fase-f
part: 4
part_title: Teknik Substitusi untuk Integral Kompleks
label: "Matematika - Integral (Fase F) — Bahan Ajar · Bag. 4: Teknik Substitusi untuk Integral Kompleks"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Integral
difficulty: Menantang (HOTS)
---
# Teknik Substitusi untuk Integral Kompleks

## Tujuan Bagian

Teknik substitusi adalah senjata ampuh untuk mengintegralkan fungsi komposisi yang tidak bisa langsung diselesaikan dengan aturan pangkat. Setelah bagian ini, kamu bisa:
- Mengenali kapan substitusi diperlukan dan memilih u yang tepat.
- Melakukan transformasi variabel dx → du dengan benar dan konsisten.
- Menyelesaikan integral fungsi komposisi — dari tingkat mudah hingga HOTS.
- Memahami intuisi di balik teknik substitusi (chain rule dibalik).
- Menerapkan substitusi pada integral tentu dengan benar — terutama mengubah batas.

## Konsep Mendalam: Substitusi Adalah Chain Rule Dibalik

Coba ingat **chain rule** dari turunan:
d/dx [f(g(x))] = f'(g(x)) · g'(x)

Sekarang balik logika itu: kalau kita punya integral ∫ f'(g(x)) · g'(x) dx, bagaimana cara menyelesaikannya?

Jawabnya: **substitusi**. Kita "buat variabel baru" u = g(x), lalu du = g'(x) dx. Integral berubah menjadi:
∫ f'(g(x)) · g'(x) dx = ∫ f'(u) du = f(u) + C = f(g(x)) + C

Ini adalah chain rule dibalik — itulah mengapa substitusi bekerja.

**Strategi memilih u:**
1. Cari "bagian dalam" yang kompleks (biasanya di dalam tanda kurung, akar, atau eksponensial).
2. Misalkan bagian itu sebagai u.
3. Hitung du = u'(x) dx.
4. Ganti seluruh integral ke dalam u — pastikan **tidak ada sisa variabel x**.
5. Integralkan terhadap u (semoga lebih mudah).
6. Kembalikan hasil ke variabel x semula.

**Kunci sukses:** Setelah substitusi, integral harus **hanya memuat u dan du**, tidak boleh ada x yang tertinggal. Kalau masih ada x, substitusi belum sempurna — perlu coba lagi atau pilih u yang berbeda.

## Contoh Bertingkat

### Mudah: Substitusi Langsung pada Fungsi Polinom Komposisi

**Soal:** Tentukan ∫ (3x + 1)⁴ dx.

*Pembahasan:*
Jika kita mau perluas (3x + 1)⁴ secara manual, akan sangat rumit. Lebih baik pakai substitusi.

Langkah 1: Pilih u.
**u = 3x + 1** (bagian dalam yang kompleks)

Langkah 2: Hitung du.
du = 3 dx → **dx = du/3**

Langkah 3: Ganti ke integral.
∫ (3x + 1)⁴ dx = ∫ u⁴ · (du/3) = (1/3) ∫ u⁴ du

Langkah 4: Integralkan terhadap u.
= (1/3) · u⁵/5 + C = u⁵/15 + C

Langkah 5: Kembalikan ke x.
**= (3x + 1)⁵ / 15 + C**

Verifikasi: d/dx[(3x + 1)⁵/15] = (1/15) · 5(3x + 1)⁴ · 3 = (15/15)(3x + 1)⁴ = (3x + 1)⁴ ✓

---

### Menengah: Substitusi dengan Turunan Integran yang Tersembunyi

**Soal:** Tentukan ∫ 2x · (x² + 5)³ dx.

*Pembahasan:*
Langkah 1: Pilih u.
Bagian kompleks adalah (x² + 5). Tapi perhatikan: ada faktor 2x di depan. 
**u = x² + 5**

Langkah 2: Hitung du.
du = 2x dx — dan inilah yang istimewa! Faktor 2x di integran **tepat sama** dengan du.

Langkah 3: Ganti ke integral.
∫ 2x · (x² + 5)³ dx = ∫ u³ du

Langkah 4: Integralkan.
= u⁴/4 + C

Langkah 5: Kembalikan ke x.
**= (x² + 5)⁴ / 4 + C**

Kunci di sini: Faktor "2x dx" di depan **bukan kebetulan** — itu adalah turunan dari (x² + 5). Kalau melihat integral bentuk ini, langsung tahu pakai substitusi dengan memilih bagian dalam sebagai u.

---

### Menantang (HOTS): Substitusi pada Integral Tentu dengan Perubahan Batas

**Soal:** Hitung ∫(0..1) x · √(2x² + 1) dx.

*Pembahasan:*
Langkah 1: Pilih u dan cari du.
**u = 2x² + 1** → du = 4x dx → x dx = du/4

Langkah 2: Ubah batas integral.
Ini adalah langkah krusial untuk integral tentu:
- Saat x = 0: u = 2(0)² + 1 = 1
- Saat x = 1: u = 2(1)² + 1 = 3

Langkah 3: Ganti ke integral tentu (perhatikan batas baru).
∫(0..1) x · √(2x² + 1) dx = ∫(1..3) √u · (du/4)
= (1/4) ∫(1..3) u^(1/2) du

Langkah 4: Integralkan terhadap u.
= (1/4) · [u^(3/2) / (3/2)](1..3)
= (1/4) · (2/3) · [u^(3/2)](1..3)
= (1/6) · [u^(3/2)](1..3)

Langkah 5: Evaluasi di batas baru (jangan kembalikan ke x untuk integral tentu!).
= (1/6) · [3^(3/2) − 1^(3/2)]
= (1/6) · [3√3 − 1]
= **(3√3 − 1) / 6**

Verifikasi numerik: 3√3 ≈ 5,196, jadi (5,196 − 1)/6 ≈ 0,7.

**Perhatian:** Untuk integral tentu, setelah substitusi, **jangan kembalikan ke variabel x** — langsung evaluasi dengan batas baru dalam u. Ini menghemat langkah dan menghindari kesalahan.

## Miskonsepsi Umum

❌ **"Saat melakukan substitusi, saya hanya perlu mengubah bagian dalam, tidak perlu mengubah dx."**
✅ **Benar:** Sangat penting mengubah dx menjadi du. Kalau tidak, integral akan punya campuran x dan u — tidak bisa diselesaikan. Contoh keliru: ∫ (3x + 1)⁴ dx, misalkan u = 3x + 1, tapi tetap pakai dx → hasilnya tidak konsisten.

---

❌ **"Setelah substitusi dan mendapat hasil dalam u, saya langsung kembalikan ke x tanpa memverifikasi."**
✅ **Benar:** Selalu verifikasi dengan menurunkan hasil akhir. Kalau turunannya sama dengan integran semula, berarti benar. Kalau tidak, ada kesalahan di langkah substitusi.

---

❌ **"Untuk integral tentu ∫(a..b) f(x) dx, setelah substitusi u = g(x), saya tetap pakai batas a dan b, tapi ubah integran ke u."**
✅ **Benar:** Harus mengubah batas juga! Batas baru adalah u(a) dan u(b). Kalau tidak, hasilnya akan keliru.

Contoh keliru: ∫(0..2) 2x · (x² + 1)² dx. Misalkan u = x² + 1, du = 2x dx.
- Keliru: ∫(0..2) u² du = [u³/3] dari 0 sampai 2 = (2³/3) − (0³/3) = 8/3 (salah!)
- Benar: Ubah batas: x = 0 → u = 1, x = 2 → u = 5. Jadi ∫(1..5) u² du = [u³/3] dari 1 sampai 5 = (125/3) − (1/3) = 124/3 (benar!)

---

❌ **"Substitusi hanya berguna untuk integral tentu, tidak perlu untuk integral tak tentu."**
✅ **Benar:** Substitusi sama bermanfaatnya untuk kedua jenis. Bahkan integral tak tentu dengan substitusi lebih "aman" karena kita tidak perlu repot mengubah batas — cukup kembalikan ke x di akhir.

## Koneksi & Aplikasi

**Ke Luas Daerah (Part 5) dan Volume (Part 6):** Saat menghitung luas daerah atau volume benda putar, kurva sering berbentuk komposisi (misalnya y = √(x² + 1), y = (2x + 3)³, dsb). Substitusi memungkinkan kita menyelesaikan integral yang muncul dalam perhitungan geometris tersebut.

**Ke dunia nyata:**
- **Fisika/Energi:** Usaha yang dilakukan untuk menarik pegas W = ∫(0..d) F(x) dx, di mana F(x) = k · f(x) (gaya sebanding dengan fungsi komposisi perpindahan). Substitusi membantu menyelesaikan integral ini.
- **Biologi/Farmakologi:** Konsentrasi obat dalam darah C(t) = C₀ · e^(−kt) (eksponensial). Jumlah total obat terakumulasi dalam tubuh adalah ∫ C(t) dt — substitusi dengan u = −kt membuat integral ini mudah diselesaikan.

## Latihan Mandiri

1. Tentukan ∫ (2x − 3)⁶ dx menggunakan substitusi.

2. Cari ∫ 3x² · (x³ − 2)⁵ dx. (Hint: Perhatikan turunan dari (x³ − 2).)

3. Hitung ∫ (0..1) (4x + 1) · (2x² + x)² dx. (Perhatian: ubah batas!)

4. Tentukan ∫ x · sin(x²) dx. (Hint: u = x².)

5. Hitung ∫(π/4..π/2) cos(2x) dx. (Hint: u = 2x.)

## Kunci Jawaban

1. u = 2x − 3 → du = 2 dx → dx = du/2
   ∫ (2x − 3)⁶ dx = ∫ u⁶ · (du/2) = (1/2) · u⁷/7 + C = **(2x − 3)⁷ / 14 + C**

2. u = x³ − 2 → du = 3x² dx
   ∫ 3x² · (x³ − 2)⁵ dx = ∫ u⁵ du = u⁶/6 + C = **(x³ − 2)⁶ / 6 + C**

3. u = 2x² + x → du = (4x + 1) dx
   Batas: x = 0 → u = 0, x = 1 → u = 3
   ∫(0..1) (4x + 1) · (2x² + x)² dx = ∫(0..3) u² du = [u³/3] dari 0 sampai 3 = (27/3) − 0 = **9**

4. u = x² → du = 2x dx → x dx = du/2
   ∫ x · sin(x²) dx = ∫ sin(u) · (du/2) = (1/2) · (−cos u) + C = **−cos(x²) / 2 + C**

5. u = 2x → du = 2 dx → dx = du/2
   Batas: x = π/4 → u = π/2, x = π/2 → u = π
   ∫(π/4..π/2) cos(2x) dx = ∫(π/2..π) cos(u) · (du/2) = (1/2)[sin u] dari π/2 sampai π
   = (1/2)[sin(π) − sin(π/2)] = (1/2)[0 − 1] = **−1/2**

## Rangkuman

- **Substitusi adalah chain rule dibalik:** Pilih u sebagai bagian dalam yang kompleks, ubah du = u'(x) dx, ganti seluruh integral ke u.
- **Pastikan tidak ada sisa x:** Setelah substitusi, integral hanya boleh memuat u dan du — tidak boleh ada x yang tertinggal.
- **Untuk integral tak tentu:** Setelah integralkan u, kembalikan hasil ke variabel x dengan substitusi balik u = ...
- **Untuk integral tentu:** Ubah batas integral sesuai transformasi u. Setelah integralkan, evaluasi di batas baru — tidak perlu kembalikan ke x.
- **Verifikasi:** Turunkan hasil akhir. Kalau turunannya sama dengan integran semula, substitusi berhasil.
- **Kunci memilih u:** Lihat bagian yang paling kompleks atau muncul berulang; turunannya sering kali ada di integran (itulah "coincidence" yang membuat substitusi lancar).
