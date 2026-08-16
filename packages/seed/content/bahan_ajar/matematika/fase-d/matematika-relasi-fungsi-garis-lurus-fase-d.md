---
source_slug: "matematika-relasi-fungsi-garis-lurus-fase-d"
label: "Matematika - Relasi, Fungsi, dan Garis Lurus (Fase D) — Bahan Ajar"
mata_pelajaran: "Matematika"
fase: "Fase D"
tingkat: "8"
bab_title: "Relasi, Fungsi, dan Garis Lurus"
difficulty: "Sedang"
---

# BAHAN AJAR: RELASI, FUNGSI, DAN GARIS LURUS

Halo, kelas 8! Coba tebak: setiap anak di kelas ini pasti punya satu wali kelas, kan? Tapi satu wali kelas bisa punya banyak murid. Nah, hubungan "memiliki wali kelas" ini contoh sempurna dari yang namanya **fungsi** dalam matematika! Seru, kan? Di bab ini kita bakal belajar cara menghubungkan dua himpunan, bikin grafik, dan bahkan ngitung kemiringan garis. Yuk, mulai!

## A. RELASI

### 1. Pengertian Relasi

**Relasi** adalah aturan yang menghubungkan anggota-anggota suatu himpunan dengan anggota-anggota himpunan lain.

**Contoh sehari-hari:**
- Relasi "gemar pelajaran" antara siswa dan mata pelajaran
- Relasi "ibu kota dari" antara negara dan kota
- Relasi "faktor dari" antara bilangan

### 2. Tiga Cara Menyatakan Relasi

**a. Diagram Panah**
Gambar dua himpunan, tarik panah dari anggota yang berelasi.

**Contoh:** A = {2, 3, 4}, B = {2, 4, 6, 8}. Relasi "faktor dari".
- 2 faktor dari 2, 4, 6, 8
- 3 faktor dari 6
- 4 faktor dari 4, 8

```
A       B
2  →    2
3  →    4
4  →    6
        8
```

**b. Himpunan Pasangan Berurutan**
{(a, b) | a ∈ A, b ∈ B, a berelasi dengan b}

Dari contoh: {(2,2), (2,4), (2,6), (2,8), (3,6), (4,4), (4,8)}

**c. Diagram Cartesius**
Sumbu x = himpunan A, sumbu y = himpunan B. Plot setiap pasangan sebagai titik.

### Contoh Soal Relasi

**Contoh 1:** Diketahui A = {1, 2, 3, 4} dan B = {1, 2, 3, 4, 5, 6}. Relasi "setengah dari".

Pasangan berurutan: {(1,2), (2,4), (3,6)}

**Contoh 2 — Kontekstual:** Andi suka Membaca dan Olahraga, Budi suka Membaca, Cici suka Menari dan Membaca, Dina suka Olahraga dan Memasak. Nyatakan relasi "hobi".

Pasangan berurutan: {(Andi, Membaca), (Andi, Olahraga), (Budi, Membaca), (Cici, Menari), (Cici, Membaca), (Dina, Olahraga), (Dina, Memasak)}

## B. FUNGSI

### 1. Pengertian Fungsi

**Fungsi** (pemetaan) adalah relasi khusus yang memasangkan **setiap** anggota domain dengan **tepat satu** anggota kodomain.

**Syarat Fungsi:**
1. Semua anggota domain punya pasangan (nggak boleh ada yang jomblo!)
2. Setiap anggota domain cuma punya **satu** pasangan di kodomain

**Contoh Fungsi:**
- f(x) = 2x + 1 (setiap x dipasangkan dengan 2x + 1)
- Relasi "anak dari" dari anak ke ibu kandung

**Bukan Fungsi:**
- Relasi "gemar pelajaran" kalau Andi gemar > 1 pelajaran
- Relasi "faktor dari" (2 faktor dari banyak bilangan)

### ❌→✅ Miskonsepsi Fungsi

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Semua relasi adalah fungsi" | Hanya relasi yang setiap domain punya tepat satu pasangan yang disebut fungsi |
| "Anggota kodomain harus semuanya terpakai" | Nggak wajib. Yang penting setiap domain punya pasangan |
| "Satu kodomain gak boleh punya dua pasangan dari domain" | Boleh! Cek: {(1,a), (2,a)} — 2 domain ke 1 kodomain, tetap fungsi |

### 2. Domain, Kodomain, Range

| Istilah | Arti | Contoh f(x) = 2x, domain {1,2,3} |
|---------|------|----------------------------------|
| **Domain** | Himpunan asal (input x) | {1, 2, 3} |
| **Kodomain** | Himpunan kawan (nilai yang mungkin) | {1, 2, 3, 4, 5, 6, 7, 8, 9} |
| **Range** | Anggota kodomain yang benar-benar terpakai | {2, 4, 6} |

### 3. Fungsi Linear f(x) = ax + b

**Bentuk umum:** f(x) = ax + b, a ≠ 0
- a = koefisien x (gradien)
- b = konstanta (nilai fungsi saat x = 0)

**Contoh 3:** f(x) = 2x + 3
| x | 2x + 3 | f(x) |
|---|--------|------|
| 0 | 2(0)+3 | 3 |
| 1 | 2(1)+3 | 5 |
| 2 | 2(2)+3 | 7 |

**Contoh 4:** f(x) = 3x + 2. Tentukan f(3).
f(3) = 3(3) + 2 = 11

**Contoh 5:** f(x) = 2x + 5. Tentukan x jika f(x) = 17.
2x + 5 = 17 → 2x = 12 → x = 6

### 4. Banyak Pemetaan dan Korespondensi Satu-Satu

**Menghitung Banyak Pemetaan:**
- n(A) = p, n(B) = q
- Pemetaan A→B = qᵖ
- Pemetaan B→A = pᵠ

**Contoh 6:** A = {1, 2}, B = {a, b, c}
Pemetaan A→B = 3² = 9
Pemetaan B→A = 2³ = 8

**Korespondensi Satu-Satu:**
- Syarat: n(A) = n(B)
- Setiap anggota A dan B terpasang tepat satu
- Banyak korespondensi = n!

**Contoh 7:** A = {1, 2, 3}, B = {a, b, c}
n(A) = n(B) = 3
Banyak korespondensi = 3! = 6

### ❌→✅ Miskonsepsi Pemetaan

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Kalau n(A) ≠ n(B), tetap bisa korespondensi satu-satu" | Nggak bisa. Syarat mutlak n(A) = n(B) |
| "Semua fungsi adalah korespondensi satu-satu" | Fungsi bisa many-to-one. Korespondensi satu-satu lebih khusus |

## C. GRADIEN (KEMIRINGAN GARIS)

### 1. Pengertian Gradien

**Gradien (m)** = ukuran kemiringan garis lurus.
m = Δy/Δx = (y₂ − y₁)/(x₂ − x₁)

### Jenis-Jenis Gradien

| Gradien | Arah Garis | Contoh Persamaan |
|---------|-----------|-----------------|
| m > 0 | Naik ke kanan | y = 2x + 1 |
| m < 0 | Turun ke kanan | y = -3x + 2 |
| m = 0 | Horizontal (datar) | y = 4 |
| m tak terdefinisi | Vertikal (tegak) | x = 3 |

### 2. Cara Menentukan Gradien

**a. Dari Grafik (dua titik pada garis)**

**Contoh 8:** Garis melalui (1, 2) dan (4, 8)
m = (8 − 2)/(4 − 1) = 6/3 = 2

**b. Dari Dua Titik**

**Contoh 9:** Gradien melalui A(2, 3) dan B(6, 11).
m = (11 − 3)/(6 − 2) = 8/4 = 2

**Contoh 10:** Gradien melalui P(-2, 5) dan Q(3, -5).
m = (-5 − 5)/(3 − (-2)) = -10/5 = -2

**c. Dari Persamaan Garis**

Kalau y = mx + c → gradien = m.

**Contoh:**
- y = 5x − 2 → m = 5
- y = -2x + 7 → m = -2
- 2x + y = 6 → y = -2x + 6 → m = -2
- 3x − 4y = 8 → y = (3/4)x − 2 → m = 3/4

### ❌→✅ Miskonsepsi Gradien

| ❌ Salah | ✅ Benar |
|---------|---------|
| "m = (x₂ − x₁)/(y₂ − y₁)" | m = (y₂−y₁)/(x₂−x₁). Δy per Δx! |
| "Semakin curam, gradien makin kecil" | Semakin curam, |m| semakin besar |
| "Garis horizontal gradiennya tak terdefinisi" | Garis horizontal m = 0. Garis vertikal yang tak terdefinisi |

## D. PERSAMAAN GARIS LURUS

### Bentuk 1: y = mx + c

Langsung kelihatan gradien (m) dan titik potong sumbu y (c).

**Contoh 11:** y = 2x + 3 → m = 2, potong y di (0, 3)

### Bentuk 2: y − y₁ = m(x − x₁)

Dipake kalau tahu gradien dan satu titik yang dilalui.

**Contoh 12:** Tentukan persamaan garis gradien 2 melalui (3, 5).
y − 5 = 2(x − 3)
y − 5 = 2x − 6
y = 2x − 1

**Contoh 13:** Tentukan persamaan garis melalui (1, -2) dan (3, 4).
m = (4 − (-2))/(3 − 1) = 6/2 = 3
y − (-2) = 3(x − 1)
y + 2 = 3x − 3
y = 3x − 5

**Verifikasi:** (3, 4) → 3(3) − 5 = 9 − 5 = 4 ✓

### Bentuk 3: ax + by = c

Bentuk implisit. Ubah ke y = mx + c.

**Contoh 14:** 3x + 2y = 6 → 2y = -3x + 6 → y = (-3/2)x + 3
m = -3/2, potong y di (0, 3)

### Menggambar Grafik Garis Lurus

1. Tentukan minimal 2 titik (bisa pake tabel)
2. Plot titiknya
3. Tarik garis lurus

**Contoh 15:** Gambar y = 2x − 4.

| x | y = 2x − 4 | Titik |
|---|-----------|-------|
| 0 | -4 | (0, -4) |
| 2 | 0 | (2, 0) |
| 3 | 2 | (3, 2) |

Plot (0, -4) dan (2, 0), tarik garis.

**Cara Cepat (Titik Potong):**
Untuk ax + by = c:
- Titik potong sumbu x: y = 0 → x = c/a
- Titik potong sumbu y: x = 0 → y = c/b

**Contoh 16:** 2x + 3y = 6
- Potong x: y=0 → 2x = 6 → x = 3 → (3, 0)
- Potong y: x=0 → 3y = 6 → y = 2 → (0, 2)
Garis melalui (3, 0) dan (0, 2).

## E. HUBUNGAN DUA GARIS

### 1. Garis Sejajar

Dua garis sejajar jika **gradiennya sama**: m₁ = m₂

**Contoh:**
- y = 2x + 3 dan y = 2x − 7 → sejajar (m₁ = m₂ = 2)
- y = -3x + 1 dan y = -3x + 4 → sejajar (m₁ = m₂ = -3)

**Menentukan Garis Sejajar:**
Tentukan persamaan garis sejajar y = 2x + 1 melalui (0, 5).
m = 2 (sama)
y − 5 = 2(x − 0)
y = 2x + 5

### 2. Garis Tegak Lurus

Dua garis tegak lurus jika **hasil kali gradien = -1**: m₁ × m₂ = -1

Atau m₂ = -1/m₁ (negatif kebalikan)

**Contoh:**
- y = 2x + 1 dan y = (-1/2)x + 3 → tegak lurus. Cek: 2 × (-1/2) = -1 ✓
- y = 4x − 2 dan y = (-1/4)x + 7 → tegak lurus. Cek: 4 × (-1/4) = -1 ✓

**Menentukan Garis Tegak Lurus:**
Tentukan persamaan garis tegak lurus y = 3x + 2 melalui (0, -1).
m₁ = 3, maka m₂ = -1/3
y − (-1) = (-1/3)(x − 0)
y + 1 = (-1/3)x
y = (-1/3)x − 1

### ❌→✅ Miskonsepsi Hubungan Garis

| ❌ Salah | ✅ Benar |
|---------|---------|
| "Garis sejajar harus punya konstanta c yang sama" | Hanya gradien yang harus sama. c boleh beda — kalau sama namanya berimpit |
| "Tegak lurus kalau m₁ = -m₂" | m₁ × m₂ = -1. m₁ = -m₂ cuma berlaku kalau m = 1 atau -1 |
| "Semua garis berpotongan pasti tegak lurus" | Tegak lurus khusus sudut 90° |

### Tabel Ringkasan Hubungan Dua Garis

| Hubungan | Syarat Gradien | Visual |
|----------|---------------|--------|
| Sejajar | m₁ = m₂ | Nggak pernah ketemu |
| Tegak lurus | m₁ × m₂ = -1 | Potong 90° |
| Berimpit | m₁ = m₂ dan c₁ = c₂ | Garis sama |
| Berpotongan | m₁ ≠ m₂ | Potong di satu titik |

## F. APLIKASI FUNGSI LINEAR

### 1. Tarif Taksi

**Soal:** Taksi "Maju Jaya" tarif Rp 6.000 (buka pintu) + Rp 3.500/km.
a. Fungsi tarif: f(x) = 3.500x + 6.000
b. Tarif 8 km: f(8) = 3.500(8) + 6.000 = Rp 34.000
c. Bayar Rp 34.500: 3.500x + 6.000 = 34.500 → 3.500x = 28.500 → x = 8,14 km

| Jarak (km) | Tarif (Rp) |
|-----------|-----------|
| 0 | 6.000 |
| 2 | 13.000 |
| 5 | 23.500 |
| 10 | 41.000 |

### 2. Biaya Produksi dan Titik Impas

**Soal:** Kios kue. Biaya tetap Rp 50.000, biaya per kue Rp 2.000, jual Rp 5.000/kue.
- Biaya: C(x) = 2.000x + 50.000
- Pendapatan: R(x) = 5.000x
- Titik impas: 2.000x + 50.000 = 5.000x → 50.000 = 3.000x → x ≈ 17 kue
- Untung 30 kue: R(30) − C(30) = 150.000 − 110.000 = Rp 40.000

### 3. Konversi Suhu

F = (9/5)C + 32 atau C = (5/9)(F − 32)

**Soal:** 50°F = ?°C
C = (5/9)(50 − 32) = (5/9)(18) = 10°C

**Soal Tantangan:** Pada suhu berapa °C = °F?
C = F = x: x = (9/5)x + 32 → -(4/5)x = 32 → x = -40
Jadi -40°C = -40°F.

## G. LATIHAN SOAL

### Level Dasar

1. Tentukan relasi "faktor dari" dari A = {2, 3, 5} ke B = {2, 3, 4, 5, 6, 10, 15} dalam pasangan berurutan.
2. f(x) = 5x − 3. Tentukan f(4).
3. Tentukan gradien garis y = 7x − 2.
4. Tentukan gradien melalui (0, 0) dan (4, 12).

### Level Sedang

5. Diketahui f(x) = 3x − 4. Tentukan f(0) + f(2) dan nilai x jika f(x) = 11.
6. Tentukan persamaan garis melalui (-1, 2) dan (3, 10).
7. Tentukan persamaan garis sejajar y = 4x − 1 melalui (2, 7).
8. Tentukan persamaan garis tegak lurus y = 2x + 3 melalui (-1, 4).

### Level HOTS

9. Tiga titik A(1, 3), B(3, 7), dan C(k, 13) segaris. Tentukan k.
10. Dua garis y = (a+1)x + 3 dan y = 4x − 5 tegak lurus. Tentukan a.
11. Pak Andi jual jus. Biaya tetap Rp 30.000, biaya per gelas Rp 3.000, jual Rp 7.000/gelas. Tentukan titik impas dan untung jika jual 25 gelas.
12. Garis g melalui (-2, 1) dan (4, 7). Garis h tegak lurus g melalui (3, -1). Tentukan persamaan h dan titik potong g dan h.

### Kunci Jawaban

1. {(2,2), (2,4), (2,6), (2,10), (3,3), (3,6), (3,15), (5,5), (5,10), (5,15)}
2. 17
3. 7
4. 3
5. f(0)+f(2) = -2; x = 5
6. y = 2x + 4
7. y = 4x − 1
8. y = (-1/2)x + 7/2
9. k = 6
10. a = -5/4
11. Titik impas ≈ 17 gelas; untung 25 gelas = Rp 70.000
12. h: y = -x + 2; titik potong (-0,5; 2,5)

## H. VOCABULARY BANK

| Istilah | Arti |
|---------|------|
| Relasi | Aturan yang menghubungkan dua himpunan |
| Fungsi | Relasi khusus: setiap domain tepat satu pasangan |
| Domain | Himpunan asal (input x) |
| Kodomain | Himpunan kawan (nilai yang mungkin) |
| Range | Himpunan nilai yang terpakai |
| Fungsi linear | f(x) = ax + b, grafiknya garis lurus |
| Gradien | Ukuran kemiringan garis (m) |
| Sejajar | Dua garis dengan gradien sama (m₁ = m₂) |
| Tegak lurus | Dua garis dengan m₁ × m₂ = -1 |
| Korespondensi satu-satu | Fungsi dengan setiap kodomain terpasang tepat satu |

## I. RANGKUMAN

1. **Relasi** = hubungan anggota dua himpunan. Bisa dinyatakan dengan diagram panah, pasangan berurutan, atau diagram Cartesius.
2. **Fungsi** = relasi khusus di mana setiap domain punya tepat satu pasangan.
3. **Domain** = input, **kodomain** = nilai yang mungkin, **range** = nilai yang benar-benar terpakai.
4. **Fungsi linear**: f(x) = ax + b. Grafiknya garis lurus.
5. **Gradien**: m = (y₂−y₁)/(x₂−x₁). Positif = naik, negatif = turun, nol = datar, tak terdefinisi = vertikal.
6. **Persamaan garis**: y = mx + c atau y − y₁ = m(x − x₁).
7. **Garis sejajar**: m₁ = m₂. **Garis tegak lurus**: m₁ × m₂ = -1.
8. **Aplikasi fungsi linear**: tarif taksi, biaya produksi, konversi suhu — semuanya f(x) = ax + b.
