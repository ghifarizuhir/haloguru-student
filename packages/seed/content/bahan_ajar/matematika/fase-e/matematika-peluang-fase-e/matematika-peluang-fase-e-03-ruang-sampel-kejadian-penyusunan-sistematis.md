---
source_slug: matematika-peluang-fase-e
part: 3
part_title: Ruang Sampel & Kejadian — Penyusunan Sistematis
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 3: Ruang Sampel & Kejadian — Penyusunan Sistematis"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Ruang Sampel & Kejadian — Penyusunan Sistematis

## Tujuan Bagian

Bagian ini mengajarkan cara yang benar dan sistematis untuk **mendaftar** semua hasil yang mungkin dari percobaan. Setelah selesai, kamu bakal bisa:
- Membedakan ruang sampel dari kejadian dari sudut pandang himpunan.
- Menyusun ruang sampel dengan **diagram pohon, tabel, atau aturan perkalian** tanpa kesalahan.
- Menghindari hasil yang terlupakan atau terduplikasi.
- Menangani percobaan multi-tahap dengan ruang sampel besar.

## Konsep Mendalam

**Definisi Formal (dan Intuisinya)**

Percobaan adalah proses yang hasilnya **tidak bisa dipastikan sebelumnya**. Contoh: melempar dadu, mengambil kartu dari tumpukan, memilih bilangan acak.

**Ruang sampel (S)** adalah himpunan **lengkap** dari semua hasil yang mungkin. "Lengkap" berarti tidak boleh ada hasil yang terlewat.

**Kejadian (A)** adalah himpunan *bagian* dari ruang sampel — kumpulan hasil yang kita minati.

**Titik sampel** adalah setiap anggota dari S (satu hasil individual).

Contoh: Melempar dadu 6-sisi sekali.
- Percobaan: "lempar dadu"
- Ruang sampel: S = {1, 2, 3, 4, 5, 6}, **n(S) = 6**
- Kejadian "muncul angka ganjil": A = {1, 3, 5}, **n(A) = 3**
- Kejadian "muncul angka lebih dari 4": B = {5, 6}, **n(B) = 2**

**Mengapa Penyusunan Sistematis Penting?**

Kalau ruang sampelnya kecil (dadu 1 kali), mendata satu-satu masih gampang. Tapi kalau percobaan berlapis (dua koin, dua dadu, dsb), **sangat mudah** untuk lupa satu hasil atau menghitung dua kali. Cara sistematis membuat kita yakin tidak ada yang terlewat.

**Metode 1: Diagram Pohon**

Diagram pohon adalah alat visual terbaik untuk percobaan berlapis. Setiap cabang mewakili satu pilihan di tahap itu.

Contoh: Lempar 2 koin (koin 1 dan koin 2), masing-masing bisa Angka (A) atau Gambar (G).

```
Koin 1         Koin 2          Hasil
               ├─ A  ──  (A, A)
        ├─ A ──┤
        |      └─ G  ──  (A, G)
        |
        |      ├─ A  ──  (G, A)
        └─ G ──┤
               └─ G  ──  (G, G)
```

Ujung-ujung pohon adalah semua titik sampel: S = {(A,A), (A,G), (G,A), (G,G)}, **n(S) = 4**.

Keuntungan diagram pohon:
- **Visual** — mudah melihat struktur dan menghitung total.
- **Lengkap** — karena setiap cabang terbuka penuh, tidak mudah lupa.
- **Fleksibel** — bisa menangani percobaan yang tidak seragam (misalnya cabang pertama punya 3 pilihan, cabang kedua punya 2 pilihan).

**Metode 2: Tabel (untuk 2 dimensi)**

Kalau percobaan hanya 2 tahap (atau 2 variabel), tabel sering lebih ringkas.

Contoh: Lempar 1 dadu (baris 1–6) dan 1 koin (kolom A atau G).

|  | Angka (A) | Gambar (G) |
|---|-----------|----------|
| 1 | (1, A) | (1, G) |
| 2 | (2, A) | (2, G) |
| 3 | (3, A) | (3, G) |
| 4 | (4, A) | (4, G) |
| 5 | (5, A) | (5, G) |
| 6 | (6, A) | (6, G) |

Setiap sel mewakili satu hasil. **n(S) = 6 × 2 = 12**. Tabel otomatis mencegah duplikasi karena setiap sel adalah unik.

**Metode 3: Aturan Perkalian (Langsung, Tanpa Pendataan)**

Kalau ruang sampelnya sangat besar, kita **tidak perlu** mendata satu per satu. Cukup gunakan aturan perkalian.

Contoh: Melempar 2 dadu. Tidak perlu bikin tabel 6×6 (yang hasilnya 36 sel) — cukup bilang:
- Dadu 1: 6 hasil
- Dadu 2: 6 hasil
- **n(S) = 6 × 6 = 36**

Atau: membuat PIN 3-digit dari angka 0–9 dengan pengulangan.
- Digit 1: 10 pilihan
- Digit 2: 10 pilihan
- Digit 3: 10 pilihan
- **n(S) = 10 × 10 × 10 = 1.000**

**Asal-usul Aturan Perkalian Melalui Diagram Pohon**

Ingat dari Part 1? Diagram pohon *adalah* penyebab aturan perkalian. Setiap cabang di tahap 1 bercabang lagi di tahap 2. Jadi total ujung = (jumlah cabang tahap 1) × (jumlah cabang tahap 2).

**Membedakan Ruang Sampel dari Kejadian**

Jebakan umum: siswa mengacaukan "Berapa ruang sampel?" dengan "Berapa kejadian?"

- **Ruang sampel S** adalah semua hasil yang mungkin. (selalu 1, tapi isi S berubah tergantung konteks percobaan)
- **Kejadian A** adalah himpunan bagian dari S yang kita minati. (bisa ada banyak kejadian berbeda dari S yang sama)

Contoh: Lempar 1 dadu.
- S = {1, 2, 3, 4, 5, 6}
- Kejadian A "muncul angka ganjil" = {1, 3, 5}
- Kejadian B "muncul angka > 3" = {4, 5, 6}
- Kejadian C "muncul angka 2" = {2}

Semua kejadian itu berasal dari **satu ruang sampel yang sama**, tapi mereka berbeda karena konteks pertanyaan berbeda.

## Contoh Bertingkat

**Contoh 1: Mudah — Satu Tahap, Diagram Pohon Sederhana**

Kamu mengambil 1 kartu dari 3 kartu yang tersedia: kartu merah (M), kartu biru (B), dan kartu kuning (K). Tuliskan ruang sampel dan tentukan kejadian "kartu bukan merah".

*Pembahasan:*

Percobaan: "ambil 1 kartu dari 3".

Ruang sampel (diagram pohon atau langsung): S = {M, B, K}, **n(S) = 3**.

Kejadian "kartu bukan merah": A = {B, K}, **n(A) = 2**.

(Sederhana, tapi ini prototipe untuk masalah yang lebih kompleks.)

**Contoh 2: Menengah — Dua Tahap, Tabel**

Kamu melempar 2 koin berturut-turut (koin 1 lalu koin 2). Tuliskan ruang sampel dengan tabel, lalu tentukan kejadian "minimal satu Angka".

*Pembahasan:*

Percobaan: "lempar 2 koin".

Ruang sampel (tabel):

|  | Koin 2: A | Koin 2: G |
|---|-----------|----------|
| Koin 1: A | (A, A) | (A, G) |
| Koin 1: G | (G, A) | (G, G) |

S = {(A,A), (A,G), (G,A), (G,G)}, **n(S) = 4**.

Kejadian "minimal satu Angka" (artinya: bukan (G,G)):
A = {(A,A), (A,G), (G,A)}, **n(A) = 3**.

**Contoh 3: Menantang (HOTS) — Tiga Tahap, Aturan Perkalian**

Kamu akan membuat password yang terdiri dari: 1 angka (dari 0–9), 1 huruf kecil (dari a–z), 1 huruf besar (dari A–Z). Berapa besar ruang sampel? Jika kamu mencoba password secara acak 1 per detik, berapa lama waktu yang dibutuhkan untuk menjamin kamu masuk (worst-case)?

*Pembahasan:*

Percobaan: "pilih password dengan struktur tertentu".

Tahap 1: Angka 0–9 → 10 pilihan
Tahap 2: Huruf kecil a–z → 26 pilihan
Tahap 3: Huruf besar A–Z → 26 pilihan

Ruang sampel (menggunakan aturan perkalian): **n(S) = 10 × 26 × 26 = 6.760 password berbeda**.

Worst-case (harus mencoba semua): **6.760 detik = 112 menit ≈ 1,87 jam**.

(Dalam praktik, hacker tidak mencoba satu-satu — mereka pakai teknik lain. Tapi ini menunjukkan mengapa password yang lebih panjang jauh lebih aman!)

## Miskonsepsi Umum

- ❌ "Ruang sampel berubah tergantung kejadian yang ditanyakan." → ✅ Ruang sampel **tetap sama** untuk satu percobaan — yang berubah adalah **sub-himpunan** (kejadian) yang kita pilih dari S.

- ❌ "Kalau hasil yang mungkin banyak, harus didaftar semua satu per satu." → ✅ Jika percobaan berstruktur (tahap-tahap independen), gunakan **aturan perkalian** untuk menghitung n(S) tanpa perlu mendaftar.

- ❌ "Diagram pohon dan tabel harus dipakai untuk setiap soal." → ✅ Diagram pohon dan tabel berguna untuk **memahami dan verifikasi**, tapi untuk ruang sampel besar, **aturan perkalian langsung** lebih efisien.

- ❌ "Titik sampel adalah angka n(S)." → ✅ Titik sampel adalah **anggota individual** dari S (misal (A,G) adalah titik sampel, bukan angka 4).

## Koneksi & Aplikasi

Ruang sampel adalah **fondasi dari semua perhitungan peluang**. Tanpa ruang sampel yang benar, perhitungan peluang P(A) = n(A) / n(S) akan salah.

**Aplikasi Dunia Nyata:**

- **Undian Berhadiah:** ruang sampel adalah semua kombinasi kemungkinan undian (berapa banyak tiket yang ada, siapa saja yang bisa menang).
- **Rancangan Eksperimen Ilmiah:** ruang sampel adalah semua kemungkinan hasil eksperimen, membantu perancang eksperimen memahami apa saja yang bisa terjadi.
- **Validasi Sistem:** ketika sistem komputer dirancang, engineer akan memetakan ruang sampel input untuk memastikan tidak ada kasus yang terlewat (security testing).

## Latihan Mandiri

1. Kamu melempar 1 dadu. Tuliskan ruang sampel dan tentukan kejadian "muncul angka kurang dari 4".

2. Kamu mengambil 1 kartu dari tumpukan 52 kartu remi. Tuliskan kejadian "kartu As merah" dan "kartu hati" — apakah keduanya disjoint (tidak overlap)?

3. Kamu memilih 1 angka dari 1–10 secara acak **dua kali** (dengan pengembalian, artinya angka yang sudah pilih bisa pilih lagi). Gunakan tabel untuk menyusun ruang sampel, lalu tentukan kejadian "jumlah kedua angka adalah 10".

4. (HOTS) Password terdiri dari 4 karakter: setiap karakter bisa huruf (26 pilihan) atau angka (10 pilihan). Berapa besar ruang sampel? Jika setiap password yang salah meninggalkan jejak di log sistem (dan sistem blocks setelah 10 upaya), berapa upaya yang tersisa bagi penyerang sebelum account terkunci?

## Kunci Jawaban

1. S = {1, 2, 3, 4, 5, 6}, n(S) = 6. Kejadian "kurang dari 4": A = {1, 2, 3}, n(A) = 3.

2. Kartu As merah: A = {As Hati, As Wajik} (atau A = {A♥, A♦}), n(A) = 2. Kartu hati: B = semua 13 kartu hati termasuk As hati. Keduanya **overlap** di As hati (A ∩ B = {A♥}, bukan ∅). Jadi tidak disjoint.

3. Tabel 10×10 dengan baris dan kolom 1–10. Total n(S) = 10 × 10 = 100. Kejadian "jumlah = 10": A = {(1,9), (2,8), (3,7), (4,6), (5,5), (6,4), (7,3), (8,2), (9,1)}, **n(A) = 9**. (Catatan: (5,5) terhitung sekali, bukan dua kali, karena pemilihan pertama vs kedua berbeda dalam konteks urutan.)

4. n(S) = 36⁴ = (26+10)⁴ = 36⁴ = 1.679.616 password. Setelah 10 upaya gagal, tersisa 1.679.616 − 10 = **1.679.606 upaya** bagi penyerang (tapi account sudah terkunci!). Ini menunjukkan **rate-limiting** sangat penting untuk keamanan.

## Rangkuman

- **Ruang sampel S** adalah himpunan lengkap dari semua hasil yang mungkin; **kejadian A** adalah himpunan bagian dari S yang kita minati.
- **Tiga cara menyusun ruang sampel:** diagram pohon (visual, untuk percobaan berlapis), tabel (ringkas, untuk 2 dimensi), aturan perkalian (efisien, untuk ruang sampel besar).
- Diagram pohon dan tabel membantu **tidak lupa dan tidak duplikasi** — penting saat belajar dan verifikasi.
- **Aturan perkalian** (n(S) = n₁ × n₂ × …) adalah cara cepat untuk percobaan multi-tahap yang independen.
- Ruang sampel **tetap sama** untuk satu percobaan; yang berbeda adalah kejadian (sub-himpunan) yang kita tanyakan.
