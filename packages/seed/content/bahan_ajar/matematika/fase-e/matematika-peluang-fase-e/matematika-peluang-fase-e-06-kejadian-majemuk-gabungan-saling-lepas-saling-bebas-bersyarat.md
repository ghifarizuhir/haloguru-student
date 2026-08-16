---
source_slug: matematika-peluang-fase-e
part: 6
part_title: Kejadian Majemuk — Gabungan, Saling Lepas, Saling Bebas, Bersyarat
label: "Matematika - Peluang (Fase E) — Bahan Ajar · Bag. 6: Kejadian Majemuk — Gabungan, Saling Lepas, Saling Bebas, Bersyarat"
mata_pelajaran: Matematika
fase: Fase E
tingkat: "10"
bab_title: Peluang
difficulty: Sedang
---
# Kejadian Majemuk — Gabungan, Saling Lepas, Saling Bebas, Bersyarat

## Tujuan Bagian

Bagian ini adalah "puncak" sebelum frekuensi harapan — mengajarkan **interaksi antar kejadian**. Setelah selesai, kamu bakal bisa:
- Membedakan **kejadian saling lepas** vs **kejadian saling bebas** dari intuisi, bukan hafalan.
- Menerapkan rumus peluang gabungan P(A ∪ B) tanpa ribet.
- Mengerti **peluang bersyarat** P(A|B) sebagai "ruang sampel yang dipersempit".
- Mengenali kata kunci di soal: "atau", "dan", "jika", "diberikan", "diketahui".

## Konsep Mendalam

**Peluang Gabungan: A "atau" B**

Peluang bahwa kejadian A **atau** kejadian B (atau keduanya) terjadi:

**P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**

Mengapa kurangi P(A ∩ B)? Karena saat kita hitung P(A) + P(B), bagian yang terjadi **baik A maupun B** (yaitu A ∩ B) dihitung **dua kali**. Jadi kita perlu "koreksi" dengan menguranginya sekali.

Analogi: kalau ada 3 orang di ruangan A, 4 orang di ruangan B, dan 2 orang di **kedua ruangan** (overlap), berapa total orang yang berada di ruangan A **atau** B? Bukan 3 + 4 = 7, tapi 3 + 4 − 2 = **5** (karena 2 orang overlap jangan dihitung dua kali).

Diagram Venn:

```
      A           B
    ┌───┐       ┌───┐
    │ a │       │ b │
    └───┴───┬───┴───┘
        │ c │
        └───┘
   (a = A saja, c = A ∩ B, b = B saja)
```

P(A ∪ B) = P(a) + P(c) + P(b) = P(A) + P(B) − P(c)

**Kejadian Saling Lepas (Disjoint)**

Dua kejadian **saling lepas** jika **tidak mungkin keduanya terjadi bersamaan**. Artinya:

**A ∩ B = ∅** (tidak ada irisan), sehingga **P(A ∩ B) = 0**.

Rumus gabungan menjadi lebih sederhana:

**P(A ∪ B) = P(A) + P(B)**

Contoh: pada satu lemparan dadu, kejadian "muncul 2" dan "muncul 5" adalah saling lepas — tidak mungkin sekaligus muncul 2 dan 5.

Jebakan: "saling lepas" ≠ "independen". Keduanya berbeda konsep!

**Kejadian Saling Bebas (Independent)**

Dua kejadian **saling bebas** jika **terjadinya satu kejadian tidak memengaruhi peluang kejadian lainnya**. Artinya:

**P(A ∩ B) = P(A) × P(B)**

Contoh: melempar koin dan melempar dadu — hasilnya independen, tidak ada hubungan.

Contoh yang **tidak** independen: mengambil 2 kartu dari tumpukan **tanpa pengembalian**. Kartu pertama yang terambil memengaruhi pool kartu kedua.

**Ciri-ciri Independen dari Soal:**
- Dua percobaan yang **terpisah** (koin + dadu, lemparan pertama + lemparan kedua **dengan pengembalian**).
- Soal bilang "dengan pengembalian" atau "percobaan independen".

**Perbedaan Saling Lepas vs Independen (PENTING!)**

|  | Saling Lepas | Saling Bebas |
|---|---|---|
| Arti | Tidak bisa terjadi bersamaan | Satu tidak memengaruhi yang lain |
| Rumus | A ∩ B = ∅ | P(A ∩ B) = P(A) × P(B) |
| Hubungan | Jika A terjadi, B pasti tidak terjadi (negatif kuat) | Jika A terjadi, B tetap punya peluang yang sama |
| Contoh | Dadu: muncul 2 vs muncul 5 | Koin + dadu |

Kedua konsep ini **bukan lawan** — mereka berbicara tentang hal berbeda!

**Peluang Bersyarat: A "diberikan" B**

Peluang kejadian A terjadi, **dengan syarat** kejadian B sudah diketahui terjadi:

**P(A | B) = P(A ∩ B) / P(B)**

Intuisinya: kondisi B "mempersempit" ruang sampel — kita hanya perhatikan hasil yang memenuhi B, lalu dari subset itu, berapa fraksi yang juga memenuhi A?

Contoh: dari 52 kartu, ambil 1. "Berapa peluang kartu itu As **diberikan kartu itu hati**?"
- Diketahui: kartu itu hati (13 kartu hati).
- Dari 13 kartu hati itu, berapa As? 1 (As hati).
- P(As | hati) = 1/13.

Tanpa kondisi: P(As) = 4/52 = 1/13. Tapi dengan kondisi "hati", peluangnya juga 1/13 — dalam kasus ini, keduanya sama! Itu karena As dan hati adalah **independen** (dalam konteks ini).

## Contoh Bertingkat

**Contoh 1: Mudah — Saling Lepas**

Kamu mengambil 1 kartu dari 52 kartu. Berapa peluang terambil **Raja atau Ratu**?

*Pembahasan:*

Kejadian A "Raja": n(A) = 4, P(A) = 4/52.
Kejadian B "Ratu": n(B) = 4, P(B) = 4/52.

Apakah saling lepas? Ya — satu kartu tidak mungkin sekaligus Raja dan Ratu.

P(A ∪ B) = P(A) + P(B) = 4/52 + 4/52 = 8/52 = **2/13 ≈ 0,154 (15,4%)**.

**Contoh 2: Menengah — Tidak Saling Lepas (Harus Kurangi Irisan)**

Kamu mengambil 1 kartu dari 52 kartu. Berapa peluang terambil **As atau hati**?

*Pembahasan:*

Kejadian A "As": P(A) = 4/52.
Kejadian B "hati": P(B) = 13/52.

Apakah saling lepas? Tidak — ada 1 kartu yang sekaligus As dan hati (As ♥).

P(A ∩ B) = 1/52.

P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 4/52 + 13/52 − 1/52 = 16/52 = **4/13 ≈ 0,308 (30,8%)**.

Cek: tanpa pengurangan, kita dapat 17/52 — kelihatannya 1/52 lebih besar dari yang seharusnya. Itu karena As hati sudah dihitung di P(A) dan P(B) — kita kurangi sekali untuk koreksi.

**Contoh 3: Menantang (HOTS) — Kombinasi Bersyarat + Independen**

Sebuah kotak berisi 3 bola merah, 2 bola biru. Kamu mengambil 2 bola **tanpa pengembalian**. Berapa peluang bola pertama merah **dan** bola kedua biru?

*Pembahasan:*

Ini adalah kejadian **bersyarat** (bola kedua bergantung pada bola pertama).

P(merah 1 dan biru 2) = P(merah 1) × P(biru 2 | merah 1)

P(merah 1) = 3/5 (ada 3 merah dari 5 total).

P(biru 2 | merah 1) = ? Diberikan bola pertama merah, sisa ada 2 merah + 2 biru = 4 bola. Dari 4 itu, 2 adalah biru.
Jadi P(biru 2 | merah 1) = 2/4 = 1/2.

P(merah 1 dan biru 2) = (3/5) × (1/2) = **3/10 = 0,3 (30%)**.

Catatan: ini **tidak** independen — jika tanpa kondisi, P(biru) = 2/5. Tapi dengan syarat merah sudah diambil, P(biru | merah) = 2/4 = 1/2. Berbeda! Itu karena pengambilan tanpa pengembalian.

## Miskonsepsi Umum

- ❌ "Saling lepas dan saling bebas adalah hal yang sama." → ✅ Berbeda. Saling lepas berbicara tentang **kebetulan** (bisa terjadi bersamaan?). Saling bebas berbicara tentang **pengaruh** (satu memengaruhi yang lain?).

- ❌ "Jika A dan B independen, maka P(A ∩ B) = 0." → ✅ Tidak. Independen berarti P(A ∩ B) = P(A) × P(B). Itu biasanya ≠ 0 (kecuali P(A) atau P(B) memang 0). Yang P(A ∩ B) = 0 adalah saling lepas.

- ❌ "Peluang bersyarat P(A | B) tidak mungkin lebih besar dari P(A)." → ✅ Bisa. Contoh: kartu hati vs As. P(As) = 1/13, tapi P(As | hati) = 1/13 (sama dalam contoh ini, tapi bisa beda di soal lain). Atau P(asuransi | rumit berubah) bisa lebih besar dari P(asuransi) jika peristiwa lain memperbesar konteksnya.

- ❌ "Untuk soal 'A dan B', selalu gunakan perkalian." → ✅ Perkalian berlaku **jika independen**. Jika tidak (tanpa pengembalian, dll), gunakan peluang bersyarat: P(A ∩ B) = P(A) × P(B | A).

## Koneksi & Aplikasi

Kejadian majemuk adalah alat untuk analisis **sistem kompleks** — ketika ada banyak faktor atau tahap yang saling terkait atau terpisah. Dari sini, konsep berkembang ke peluang bersyarat, yang menjadi **fondasi dari Teorema Bayes** dan **machine learning**.

**Aplikasi Dunia Nyata:**

- **Sistem Keandalan:** Dua pompa air independen. P(pompa 1 hidup) = 0,9, P(pompa 2 hidup) = 0,9. Berapa P(sistem hidup) = P(pompa 1 atau pompa 2 hidup)? Gunakan: 1 − P(kedua mati) = 1 − (0,1 × 0,1) = 0,99. (Redundansi meningkatkan keandalan!)

- **Diagnosis Medis:** Dokter punya test untuk penyakit. P(test positif | punya penyakit) = 0,95 (sensitifitas), P(test positif | tidak punya) = 0,05 (false positive rate). Pasien test positif — berapa peluang pasien benar-benar sakit? **Gunakan Teorema Bayes** (varian dari peluang bersyarat).

## Latihan Mandiri

1. Melempar dadu 1 kali. Berapa peluang muncul **angka 2 atau angka genap**?

2. Mengambil 1 kartu dari 52. Berapa peluang kartu itu **Raja atau Spade** (sekop)?

3. Melempar dua dadu. Berapa peluang dadu 1 muncul 3 **dan** dadu 2 muncul genap? Apakah kedua kejadian itu independen?

4. (HOTS) Sebuah kotak berisi 5 bola merah dan 3 bola hijau. Kamu ambil 2 bola **dengan pengembalian**. Berapa peluang bola pertama merah **dan** bola kedua merah?

## Kunci Jawaban

1. Kejadian "2" dan "genap" **tidak** saling lepas — karena 2 adalah genap, ada irisan. P(2 ∪ genap) = P(2) + P(genap) − P(2 ∩ genap) = 1/6 + 3/6 − 1/6 = 3/6 = **1/2 (50%)**. (Cek: {2, 4, 6} adalah genap = 1/2 ✓)

2. P(Raja ∪ Spade) = P(Raja) + P(Spade) − P(Raja Spade) = 4/52 + 13/52 − 1/52 = 16/52 = **4/13 ≈ 0,308**.

3. P(dadu1 = 3 dan dadu2 = genap) = P(dadu1 = 3) × P(dadu2 = genap) = 1/6 × 3/6 = 1/6 × 1/2 = **1/12 ≈ 0,083**. Ya, independen — karena hasil dadu 1 tidak memengaruhi dadu 2.

4. P(merah 1 dan merah 2) = P(merah 1) × P(merah 2) = 5/8 × 5/8 = **25/64 ≈ 0,391**. (Dengan pengembalian, peluang merah tetap 5/8 di lemparan ke-2, jadi independen.)

## Rangkuman

- **Peluang gabungan P(A ∪ B) = P(A) + P(B) − P(A ∩ B)** — kurangi irisan untuk hindari penghitungan ganda.
- **Saling lepas:** A dan B tidak bisa terjadi bersamaan → P(A ∩ B) = 0 → P(A ∪ B) = P(A) + P(B).
- **Saling bebas:** A dan B tidak saling memengaruhi → P(A ∩ B) = P(A) × P(B). Bukan lo sama dengan saling lepas!
- **Peluang bersyarat P(A | B) = P(A ∩ B) / P(B)** — ruang sampel "dipersempit" ke B, lalu cari fraksi yang juga A.
- Kata kunci soal: "atau" (gabungan), "dan" (irisan), "diberikan/diketahui" (bersyarat).
