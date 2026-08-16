---
source_slug: matematika-sistem-persamaan-pertidaksamaan-linear-fase-e
part: 6
part_title: Pertidaksamaan Linear Dua Variabel — Dari Garis ke Daerah
label: "Matematika - Sistem Persamaan dan Pertidaksamaan Linear (Fase E) — Bahan Ajar · Bag. 6: Pertidaksamaan Linear Dua Variabel — Dari Garis ke Daerah"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Sistem Persamaan dan Pertidaksamaan Linear
difficulty: Sedang
---
# Pertidaksamaan Linear Dua Variabel — Dari Garis ke Daerah

## Tujuan Bagian

- Memahami **perbedaan fundamental** antara persamaan (garis) dan pertidaksamaan (daerah).
- Menentukan **garis batas** dan kapan memakai garis penuh vs garis putus-putus.
- Menggunakan **titik uji** untuk menentukan sisi mana yang diarsir.
- Mengatasi **jebakan tanda** dalam pertidaksamaan (terutama melibatkan negatif).

## Konsep Mendalam

Sejauh ini kita bekerja dengan persamaan — hubungan "sama dengan" yang menghasilkan garis. Sekarang kita masuk ke dunia baru: **pertidaksamaan** — hubungan "lebih dari" atau "kurang dari" yang menghasilkan **daerah**.

Inilah perubahan mindset paling penting:

> **Persamaan → mencari TITIK. Pertidaksamaan → mencari DAERAH.**

Mengapa daerah? Karena ketika kita bilang 2x + y ≤ 6, yang kita cari bukan satu pasangan (x, y), melainkan **semua pasangan** yang membuat pernyataan itu benar. Dan pasangan-pasangan itu membentuk sebuah wilayah — bukan sekedar garis.

**Garis Batas (Boundary Line):**

Setiap pertidaksamaan memiliki garis batas, yaitu garis yang terbentuk jika tanda pertidaksamaan diganti dengan tanda "=".

Ada dua jenis garis batas:
- **Garis penuh** (solid line) untuk ≤ atau ≥ — titik-titik pada garis juga termasuk penyelesaian.
- **Garis putus-putus** (dashed line) untuk < atau > — titik pada garis tidak termasuk penyelesaian.

**Teknik Titik Uji (Test Point):**

Setelah menggambar garis batas, dunia terbelah menjadi dua sisi (setengah bidang). Sisi mana yang memenuhi? Caranya:

1. Ambil satu titik **yang tidak terletak pada garis**. Titik asal (0, 0) adalah pilihan favorit karena paling mudah dihitung.
2. Masukkan koordinat titik ke pertidaksamaan.
3. Jika pernyataan **benar** → daerah yang memuat titik itu adalah daerah penyelesaian. Jika **salah** → daerah sebaliknya.

**Peringatan Penting:** Titik uji tidak boleh terletak pada garis batas. Jika (0, 0) kebetulan berada di garis (misalnya x + y = 0), pilih titik lain seperti (1, 0) atau (0, 1).

**Kasus Khusus — Koefisien Negatif:**

Perhatikan pertidaksamaan −2x + y > 4. Jika kamu memilih titik uji (0, 0): 0 > 4? Salah. Tapi jangan langsung simpulkan — pertidaksamaan dengan koefisien negatif sering menjebak. Alternatif: kalikan kedua ruas dengan −1 (jangan lupa balik tanda!). −2x + y > 4 → kalikan −1 → 2x − y < −4. Sekarang lebih jelas.

## Contoh Bertingkat

**Contoh 1 (Mudah): Pertidaksamaan Sederhana**

Gambarlah daerah penyelesaian dari x + y ≤ 4.

*Pembahasan:*

**Langkah 1 — Gambar garis batas:** x + y = 4.
- Titik potong sumbu-x: y = 0 → x = 4 → (4, 0)
- Titik potong sumbu-y: x = 0 → y = 4 → (0, 4)
- Tanda ≤ → garis **penuh**.

**Langkah 2 — Uji titik (0, 0):** 0 + 0 ≤ 4 → 0 ≤ 4 (benar).

**Langkah 3 — Arsir:** daerah yang memuat (0, 0), yaitu di bawah/kiri garis.

Selesai! Daerah yang diarsir mencakup semua titik (x, y) di mana jumlah x dan y tidak lebih dari 4.

---

**Contoh 2 (Menengah): Pertidaksamaan dengan Dua Batasan**

Gambarlah daerah penyelesaian sistem: 2x + y ≥ 5 dan x ≥ 0, y ≥ 0.

*Pembahasan:*

Sistem ini punya tiga pertidaksamaan. Daerah penyelesaian adalah **irisan** dari ketiganya.

**Pertidaksamaan 1:** 2x + y ≥ 5
- Garis batas: 2x + y = 5. Titik potong: (0, 5) dan (2.5, 0). Tanda ≥ → garis penuh.
- Uji (0, 0): 0 ≥ 5? Salah. Jadi arsir daerah **tidak memuat** (0, 0) — yaitu di atas/kanan garis.

**Pertidaksamaan 2:** x ≥ 0 → daerah di kanan sumbu-y (termasuk sumbu-y sendiri). Garis penuh.

**Pertidaksamaan 3:** y ≥ 0 → daerah di atas sumbu-x (termasuk sumbu-x). Garis penuh.

**Daerah penyelesaian (irisan):** daerah di kuadran I yang berada di atas garis 2x + y = 5.

Perhatikan bahwa daerah ini **tidak terbatas** (unbounded) — ia meluas ke kanan dan ke atas tanpa batas. Ini wajar untuk sistem yang hanya terdiri dari tiga pertidaksamaan.

---

**Contoh 3 (Menantang/HOTS): Garis Putus-putus dan Pertidaksamaan Ganda**

Gambarlah daerah penyelesaian dari: x + 2y < 6, y > x, x ≥ 0.

*Pembahasan:*

**Pertidaksamaan 1:** x + 2y < 6
- Garis batas: x + 2y = 6. Titik potong: (6, 0) dan (0, 3). Tanda < → garis **putus-putus**.
- Uji (0, 0): 0 < 6 → benar. Arsir daerah memuat (0, 0) — di bawah garis.

**Pertidaksamaan 2:** y > x
- Garis batas: y = x. Garis ini melalui (0, 0) dan (1, 1). Tanda > → garis **putus-putus**.
- Hati-hati: (0, 0) terletak pada garis, jadi tidak bisa dipakai sebagai titik uji!
- Uji titik (1, 0): 0 > 1? Salah. Jadi arsir daerah **tidak memuat** (1, 0) — yaitu daerah di **atas** garis y = x.

**Pertidaksamaan 3:** x ≥ 0 → garis penuh, daerah di kanan sumbu-y (termasuk sumbu-y).

**Daerah penyelesaian (irisan):** irisan dari ketiga daerah:
- Di bawah garis x + 2y = 6 (putus-putus)
- Di atas garis y = x (putus-putus)
- Di kanan sumbu-y (penuh)

Daerah ini berbentuk segitiga tak beraturan dengan batas-batas di sumbu-y, garis y = x, dan garis x + 2y = 6.

**Pertanyaan refleksi:** Berapa titik pojok daerah ini? Coba cari perpotongan garis-garis batas yang membatasinya.

## Miskonsepsi Umum

- ❌ **"Pertidaksamaan itu seperti persamaan, cuma tanda ≤ atau ≥."** → ✅ Secara aljabar mirip, tapi secara geometris sangat berbeda: persamaan menghasilkan garis, pertidaksamaan menghasilkan daerah (setengah bidang). Mindsetnya harus berbeda.

- ❌ **"Kalau garis putus-putus, arsirnya juga harus putus-putus."** → ✅ Tidak ada hubungan. Garis putus-putus hanya menandakan titik pada garis tidak termasuk penyelesaian. Daerah yang diarsir tetap full — hanya garis batasnya yang putus.

- ❌ **"Titik uji (0, 0) selalu bisa dipakai."** → ✅ Hanya jika (0, 0) tidak terletak pada garis batas. Jika kebetulan garis melewati (0, 0) (misalnya y = x atau x + y = 0), pilih titik lain seperti (1, 0).

- ❌ **"Makin banyak pertidaksamaan, makin besar daerah penyelesaiannya."** → ✅ Justru sebaliknya! Setiap pertidaksamaan baru membatasi daerah (irisan). Makin banyak pertidaksamaan, makin kecil (atau tetap) daerah penyelesaian.

## Koneksi & Aplikasi

Konsep daerah penyelesaian adalah fondasi untuk **program linear** (file berikutnya) dan **optimasi** secara umum.

**Aplikasi dunia nyata:**
- **Anggaran belanja**: jika uang saku bulanan maksimal Rp500.000, maka pengeluaran + tabungan ≤ 500.000. Ini pertidaksamaan! Semua kombinasi belanja dan tabungan yang mungkin adalah daerah feasibelnya.
- **Kapasitas produksi**: pabrik dengan kapasitas mesin terbatas menghasilkan pertidaksamaan seperti 2x + 3y ≤ 24 (jam mesin) — daerah penyelesaian adalah semua kombinasi produk yang bisa diproduksi.
- **Diet dan gizi**: kebutuhan kalori minimal (≥) dan maksimal (≤) membentuk sistem pertidaksamaan yang harus dipenuhi oleh menu makanan.

## Latihan Mandiri

1. Gambarkan daerah penyelesaian dari x − y ≤ 2.

2. Gambarkan daerah penyelesaian dari 2x + y > 6 dan x ≥ 0, y ≥ 0.

3. Tentukan daerah penyelesaian sistem: x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0.

4. Seorang pedagang memiliki modal Rp240.000. Ia membeli barang A seharga Rp20.000/pcs dan barang B seharga Rp30.000/pcs. Jika ia membeli x barang A dan y barang B, tuliskan pertidaksamaan yang menggambarkan batasan modalnya. Gambarkan daerah penyelesaiannya.

5. Mengapa (0, 0) tidak bisa dipakai sebagai titik uji untuk pertidaksamaan y < 2x? Titik uji mana yang kamu pilih?

## Kunci Jawaban

1. **x − y ≤ 2**
   - Garis batas: x − y = 2 → y = x − 2. Titik (0, −2) dan (2, 0). Garis penuh.
   - Uji (0, 0): 0 ≤ 2 → benar. Arsir daerah memuat (0, 0) — yaitu di atas garis y = x − 2.

2. **2x + y > 6, x ≥ 0, y ≥ 0**
   - Garis batas 2x + y = 6. Titik (0, 6) dan (3, 0). Garis putus-putus (karena >).
   - Uji (0, 0): 0 > 6? Salah. Arsir di atas/kanan garis.
   - x ≥ 0: kanan sumbu-y (penuh). y ≥ 0: atas sumbu-x (penuh).
   - Daerah: kuadran I, di atas garis 2x + y = 6.

3. **x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0**
   - x + y = 6: titik (0, 6) dan (6, 0). Uji (0, 0): 0 ≤ 6 (benar) → arsir bawah.
   - x = 4: garis vertikal. Uji (0, 0): 0 ≤ 4 (benar) → arsir kiri.
   - x ≥ 0 dan y ≥ 0: kuadran I.
   - Daerah: trapesium dengan titik pojok (0, 0), (4, 0), (4, 2), (0, 6).

4. **Modal pedagang**
   - 20.000x + 30.000y ≤ 240.000 → sederhanakan: 2x + 3y ≤ 24.
   - Juga x ≥ 0, y ≥ 0 (jumlah barang tidak negatif).
   - Garis 2x + 3y = 24: titik (0, 8) dan (12, 0). Uji (0, 0): 0 ≤ 24 (benar).
   - Daerah: segitiga di kuadran I dengan titik (0, 0), (12, 0), (0, 8).

5. **Mengapa (0, 0) tidak bisa?**
   - Karena (0, 0) terletak pada garis batas y = 2x (0 = 0). Titik uji tidak boleh pada garis.
   - Pilih (1, 0): 0 < 2 → benar. Atau (0, 1): 1 < 0 → salah. Jadi pilih titik lain sebarang, misal (1, 0) atau (0, 1).

## Rangkuman

- Pertidaksamaan linear dua variabel menghasilkan **daerah penyelesaian** (setengah bidang), bukan garis.
- **Garis batas**: ubah tanda pertidaksamaan menjadi "=". Garis penuh untuk ≤/≥, putus-putus untuk </>.
- **Titik uji**: ambil titik di luar garis batas (biasanya (0, 0)). Jika memenuhi, arsir sisi tersebut.
- Sistem pertidaksamaan: daerah penyelesaian adalah **irisan** semua daerah masing-masing pertidaksamaan.
- Koefisien negatif perlu perhatian ekstra — kalikan dengan −1 dan balik tanda pertidaksamaan jika perlu.
