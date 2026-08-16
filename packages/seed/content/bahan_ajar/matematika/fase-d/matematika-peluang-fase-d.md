---
source_slug: "matematika-peluang-fase-d"
label: "Matematika - Peluang (Fase D) — Bahan Ajar"
mata_pelajaran: "Matematika"
fase: "Fase D"
tingkat: "8"
bab_title: "Peluang"
difficulty: "Sedang"
---

# BAHAN AJAR: PELUANG

Hai, kelas 8! Kamu pasti pernah main tebak-tebakan: "Kalau aku lempar koin, kira-kira keluar angka atau gambar?" Atau "Berapa sih peluang aku dapet nilai 100?"

Nah, di matematika, **peluang** itu cara kita ngitung kemungkinan suatu kejadian. Seru banget! Yuk, kita pelajari.

## A. PERCOBAAN, PERISTIWA, DAN RUANG SAMPEL

### Percobaan

**Percobaan** adalah tindakan yang hasilnya nggak bisa dipastiin sebelumnya.

Contoh percobaan:
- Melempar dadu
- Melempar koin
- Mengambil kartu dari tumpukan
- Memutar spinner

### Ruang Sampel (S)

**Ruang sampel** adalah kumpulan SEMUA hasil yang mungkin terjadi. Ditulis S.

**Contoh ruang sampel:**

1. **Melempar 1 dadu:**
   S = {1, 2, 3, 4, 5, 6}
   n(S) = 6

2. **Melempar 1 koin:**
   S = {Angka, Gambar}
   n(S) = 2

3. **Mengambil 1 kartu dari 52 kartu remi:**
   S = {semua 52 kartu}
   n(S) = 52

### Peristiwa / Kejadian

**Peristiwa** adalah himpunan bagian dari ruang sampel yang kita minati.

Contoh:
- Percobaan: lempar dadu
- Peristiwa A: muncul mata genap = {2, 4, 6}
- n(A) = 3

## B. CARA MENENTUKAN RUANG SAMPEL

Ada 4 cara. Pilih yang paling cocok!

### Cara 1: Listing (Daftar)

Yang paling sederhana. Tulis semua hasil.

**Contoh:** 1 dadu → S = {1, 2, 3, 4, 5, 6}

### Cara 2: Tabel

Cocok buat percobaan majemuk (2 percobaan).

**Contoh:** Melempar 2 koin bersama

| Koin 1 | Koin 2 | Hasil |
|--------|--------|-------|
| A | A | AA |
| A | G | AG |
| G | A | GA |
| G | G | GG |

S = {AA, AG, GA, GG}, n(S) = 4

### Cara 3: Diagram Pohon

Cocok buat percobaan berurutan.

**Contoh:** Melempar 1 koin lalu 1 dadu

Mulai → Pilih koin (A/G) → Pilih dadu (1-6)

Hasil: (A,1), (A,2), (A,3), (A,4), (A,5), (A,6)
       (G,1), (G,2), (G,3), (G,4), (G,5), (G,6)
n(S) = 12

### Cara 4: Prinsip Perkalian

Kalau percobaan 1 punya m hasil dan percobaan 2 punya n hasil, maka total hasil = m × n.

**Contoh:** 1 koin (2 hasil) × 1 dadu (6 hasil) = 12 hasil.

### ❌ Kesalahan Umum — Ruang Sampel

❌ **Salah:** Nggak nyantumin semua kemungkinan hasil (ada yang kelewat).
✅ **Benar:** Pakai tabel, diagram pohon, atau prinsip perkalian biar nggak ada yang kelewat.

❌ **Salah:** Nulis hasil yang sama dua kali.
✅ **Benar:** Setiap hasil cuma ditulis 1×. Misal 2 koin: AG dan GA adalah hasil berbeda karena urutan beda.

## C. PELUANG TEORETIS

### Rumus Dasar

P(A) = n(A) / n(S)

Di mana:
- P(A) = peluang kejadian A
- n(A) = banyak hasil yang termasuk A
- n(S) = banyak semua hasil (ukuran ruang sampel)

**Nilai peluang selalu antara 0 dan 1:**
- P(A) = 0 → mustahil terjadi
- 0 < P(A) < 1 → mungkin terjadi
- P(A) = 1 → pasti terjadi

### Contoh Soal Peluang

**Contoh 1:** Peluang dapat mata 3 saat lempar dadu.
S = {1, 2, 3, 4, 5, 6}, n(S) = 6
n(3) = 1
P = 1/6 ≈ 0,167 = 16,7%

**Contoh 2:** Peluang dapat mata genap saat lempar dadu.
n(genap) = {2, 4, 6} → n(A) = 3
P = 3/6 = 1/2 = 0,5 = 50%

**Contoh 3:** Peluang dapat Angka saat lempar koin.
S = {A, G}, n(S) = 2
P(A) = 1/2 = 0,5 = 50%

### Contoh 4: Peluang dengan Diagram Pohon

Lempar 1 dadu + 1 koin. Berapa peluang dapat (ganjil, Angka)?

S = {(1,A), (1,G), (2,A), (2,G), (3,A), (3,G), (4,A), (4,G), (5,A), (5,G), (6,A), (6,G)}
n(S) = 12

Kejadian: {(1,A), (3,A), (5,A)} → n(A) = 3

P = 3/12 = 1/4 = 0,25 = 25%

### Contoh 5: Peluang dari Kotak

Dalam kotak ada 4 bola merah, 3 bola biru, dan 2 bola hijau. Diambil 1 bola tanpa lihat.

a. Peluang bola merah: P = 4/(4+3+2) = 4/9
b. Peluang bukan hijau: P = (4+3)/9 = 7/9
c. Peluang biru atau hijau: P = (3+2)/9 = 5/9

### ❌ Kesalahan Umum — Peluang Teoretis

❌ **Salah:** Nulis peluang > 1 kayak "peluangnya 150%".
✅ **Benar:** Peluang maksimal 1 (atau 100%). Kalau lebih, pasti salah hitung.

❌ **Salah:** Pake rumus P = n(A)/n(S) tapi n(S) salah.
✅ **Benar:** Pastikan n(S) dihitung dengan benar. Cek pakai prinsip perkalian atau diagram pohon.

## D. PELUANG EMPIRIS (FREKUENSI RELATIF)

Peluang empiris dihitung berdasarkan **data percobaan nyata**.

**Rumus:**
Peluang Empiris = Frekuensi kejadian / Banyak percobaan

### Contoh Peluang Empiris

Seorang siswa melempar dadu 60 kali. Hasilnya:

| Mata | 1 | 2 | 3 | 4 | 5 | 6 |
|------|---|---|---|---|---|---|
| Frekuensi | 8 | 12 | 10 | 11 | 10 | 9 |

Peluang empiris mata 1: 8/60 = 2/15 ≈ 0,133 = 13,3%
Peluang empiris mata 2: 12/60 = 1/5 = 0,2 = 20%
Peluang empiris mata 3: 10/60 = 1/6 ≈ 0,167 = 16,7%
Peluang empiris mata 4: 11/60 ≈ 0,183 = 18,3%
Peluang empiris mata 5: 10/60 = 1/6 ≈ 0,167 = 16,7%
Peluang empiris mata 6: 9/60 = 0,15 = 15%

**Perbandingan dengan peluang teoretis:** Setiap mata seharusnya 1/6 ≈ 0,167 = 16,7%.

| Mata | Empiris | Teoretis | Selisih |
|------|---------|----------|---------|
| 1 | 13,3% | 16,7% | -3,4% |
| 2 | 20% | 16,7% | +3,3% |
| 3 | 16,7% | 16,7% | 0% |
| 4 | 18,3% | 16,7% | +1,6% |
| 5 | 16,7% | 16,7% | 0% |
| 6 | 15% | 16,7% | -1,7% |

Perbedaan terjadi karena variasi acak. Makin banyak percobaan, makin dekat ke teoretis!

### Contoh 2: Koin 100 Kali

Angka muncul 48 kali, Gambar 52 kali.
P empiris Angka = 48/100 = 48%
P empiris Gambar = 52/100 = 52%
P teoretis = 50% masing-masing.

Selisih cuma 2% — cukup dekat dengan teori!

### Hukum Bilangan Besar

> **"Makin banyak percobaan, peluang empiris makin mendekati peluang teoretis."**

- 10× percobaan: bisa beda jauh
- 100× percobaan: udah mendekati
- 1000× percobaan: hampir sama dengan teori

### ❌ Kesalahan Umum — Peluang Empiris

❌ **Salah:** Pikir peluang empiris harus sama persis dengan teoretis.
✅ **Benar:** Peluang empiris bisa beda karena faktor kebetulan. Makin banyak percobaan, makin mirip.

❌ **Salah:** "Kalau udah muncul Gambar 5× berturut-turut, pasti besok Angka." (Kekeliruan Penjudi)
✅ **Benar:** Setiap lemparan independen. Koin nggak punya ingatan. Peluang tetap 50% tiap kali.

## E. ANALISIS KEADILAN PERMAINAN

Permainan **ADIL** kalau:
1. Semua pemain punya peluang menang sama, ATAU
2. Hadiah disesuaikan dengan peluang (peluang kecil → hadiah besar).

### Studi Kasus 1: Permainan ADIL

Aturan: Lempar 1 dadu.
- A menang kalau ganjil (1, 3, 5)
- B menang kalau genap (2, 4, 6)
- Masing-masing taruh Rp 5.000. Pemenang ambil Rp 10.000.

P(A) = 3/6 = 50%
P(B) = 3/6 = 50%

**Kesimpulan: ADIL karena peluang sama.**

### Studi Kasus 2: Permainan TIDAK ADIL

Aturan: Lempar 1 dadu.
- A menang kalau 1 atau 2
- B menang kalau 3, 4, 5, atau 6
- Masing-masing taruh Rp 5.000. Pemenang ambil Rp 10.000.

P(A) = 2/6 = 33,3%
P(B) = 4/6 = 66,7%

**Kesimpulan: TIDAK ADIL. B lebih untung.**

**Cara memperbaiki:**
Opsi 1: Ubah hadiah. Kalau A menang, dapat Rp 20.000. B menang, dapat Rp 10.000.
Opsi 2: Ubah aturan. A menang kalau > 3 (4, 5, 6). B menang kalau ≤ 3 (1, 2, 3).

## F. FREKUENSI HARAPAN

Frekuensi harapan = Peluang × Banyak percobaan

### Contoh Frekuensi Harapan

**Soal 1:** Dadu dilempar 300 kali. Berapa kali diharapkan muncul mata 5?
P(5) = 1/6
Frekuensi harapan = 1/6 × 300 = 50 kali

**Soal 2:** Koin dilempar 200 kali. Berapa kali diharapkan muncul Angka?
P(A) = 1/2
Frekuensi harapan = 1/2 × 200 = 100 kali

## G. LATIHAN SOAL

### Level Dasar

1. Tentukan ruang sampel untuk:
   a. Melempar 1 dadu
   b. Melempar 1 koin
   c. Melempar 2 koin

2. Hitung peluang:
   a. Mata 5 pada dadu
   b. Angka pada koin
   c. Mata > 4 pada dadu

### Level Menengah

3. Dua dadu dilempar bersama. Hitung:
   a. Peluang jumlah mata = 7
   b. Peluang jumlah mata = 10
   c. Peluang mata pertama = mata kedua

4. Dalam kotak: 4 bola merah, 3 biru, 3 kuning. Ambil 1 bola. Hitung:
   a. Peluang merah
   b. Peluang bukan kuning
   c. Peluang biru atau merah

5. Dadu dilempar 120 kali. Berapa kali diharapkan muncul mata genap?

### Level Tinggi

6. Analisis keadilan permainan:
   A menang kalau dadu ≤ 3, B menang kalau dadu > 3.
   Mereka masing-masing bertaruh Rp 10.000 dan pemenang mendapat Rp 20.000.
   a. Apakah permainan adil?
   b. Kalau tidak adil, bagaimana cara memperbaikinya?

7. Lempar 1 dadu dan 1 koin bersama. Hitung peluang mendapat:
   a. (mata ganjil, Angka)
   b. (mata genap, Gambar)
   c. (mata prima, Angka)

8. Dari 1 set kartu remi (52 kartu), ambil 1 kartu. Hitung peluang:
   a. Kartu As
   b. Kartu merah (hati atau wajik)
   c. Kartu bergambar (J, Q, K)

### Kunci Jawaban

**Soal 1:**
a. S = {1, 2, 3, 4, 5, 6}, n(S) = 6
b. S = {Angka, Gambar}, n(S) = 2
c. S = {AA, AG, GA, GG}, n(S) = 4

**Soal 2:**
a. P(5) = 1/6
b. P(A) = 1/2
c. P(>4) = P(5,6) = 2/6 = 1/3

**Soal 3:** n(S) = 36 (6 × 6)
a. Jumlah 7: {(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)} → 6/36 = 1/6
b. Jumlah 10: {(4,6), (5,5), (6,4)} → 3/36 = 1/12
c. Sama: {(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)} → 6/36 = 1/6

**Soal 4:** Total = 10 bola
a. P(merah) = 4/10 = 2/5
b. P(bukan kuning) = (4+3)/10 = 7/10
c. P(biru atau merah) = (4+3)/10 = 7/10

**Soal 5:** P(genap) = 3/6 = 1/2. Frekuensi harapan = 1/2 × 120 = 60 kali.

**Soal 6:**
a. P(A) = 3/6 = 50%, P(B) = 3/6 = 50%. ADIL.
(Kalau soalnya A menang ≤ 3 dan B > 3 maka 3 lawan 3, jadi adil)

**Soal 7:** n(S) = 12
a. (ganjil, A): {(1,A), (3,A), (5,A)} → 3/12 = 1/4
b. (genap, G): {(2,G), (4,G), (6,G)} → 3/12 = 1/4
c. (prima, A): prima = {2,3,5} → {(2,A), (3,A), (5,A)} → 3/12 = 1/4

**Soal 8:** n(S) = 52
a. P(As) = 4/52 = 1/13
b. P(merah) = 26/52 = 1/2
c. P(bergambar) = 12/52 = 3/13 (4 Jack + 4 Queen + 4 King)

## H. RINGKASAN

| Konsep | Rumus / Definisi |
|--------|-----------------|
| Ruang Sampel (S) | Semua hasil yang mungkin |
| Kejadian | Bagian dari ruang sampel |
| Peluang Teoretis | P(A) = n(A)/n(S) |
| Peluang Empiris | Frekuensi / Total percobaan |
| Prinsip Perkalian | m × n hasil untuk 2 percobaan |
| Frekuensi Harapan | P(A) × banyak percobaan |
| Permainan Adil | Semua pemain punya peluang sama |

Peluang itu ada di mana-mana! Dari ramalan cuaca ("peluang hujan 70%") sampai iklan undian ("1 dari 1000 peserta menang"). Sekarang kamu udah bisa hitung sendiri: realistis atau cuma gimmick?

Selamat belajar, dan ingat — peluang nggak pernah 100% gagal, kecuali kamu nggak nyoba!
