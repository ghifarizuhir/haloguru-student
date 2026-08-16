---
source_slug: matematika-matriks-transformasi-fase-f
part: 7
part_title: Komposisi Transformasi dan Aplikasi dalam Grafika Komputer
label: "Matematika - Matriks dan Transformasi Geometri (Fase F) — Bahan Ajar · Bag. 7: Komposisi Transformasi dan Aplikasi dalam Grafika Komputer"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "11"
bab_title: Matriks dan Transformasi Geometri
difficulty: Sedang
---
# Komposisi Transformasi dan Aplikasi dalam Grafika Komputer

## Tujuan Bagian

Setelah selesai bagian ini, kamu bisa:
- Memahami apa itu komposisi transformasi dan bagaimana merepresentasikannya dengan matriks.
- Menerapkan beberapa transformasi berurutan dan menentukan bayangan akhir.
- Menjelaskan **urutan penting**: transformasi pertama ditulis di sebelah kanan, kedua di tengah, dst.
- Menganalisis komposisi transformasi dan menentukan matriks gabungannya.
- Memahami aplikasi komposisi transformasi dalam grafika komputer, animasi, dan pemodelan 3D.

## Konsep Mendalam

### Apa itu Komposisi Transformasi?

Dalam praktik, objek jarang hanya mengalami satu transformasi tunggal. Biasanya, beberapa transformasi dilakukan secara berurutan. Misalnya:
1. Pertama, putar karakter 45°.
2. Kedua, skalakan (perbesar) 2×.
3. Ketiga, geser (translasi) ke posisi layar baru.

Penggabungan transformasi-transformasi ini disebut **komposisi transformasi**.

### Matriks Komposisi dan Urutan Penulisan

Jika kita punya transformasi T₁ (matriks M₁) dilanjutkan dengan transformasi T₂ (matriks M₂), maka **matriks komposisi** adalah:

**M = M₂ · M₁**

Perhatikan urutan: **T₁ dikerjakan pertama, ditulis di kanan (M₁). T₂ dikerjakan kedua, ditulis di kiri (M₂).**

Bayangan akhir titik P setelah komposisi T₁ → T₂:
**P'' = M₂ · (M₁ · P) = (M₂ · M₁) · P = M · P**

di mana M = M₂ · M₁ adalah matriks komposisi.

### Contoh Urutan Penting

Bayangkan titik awal (1, 0):
- **Skenario A**: Rotasi 90° (R), lalu refleksi sumbu-y (F)
  - M = M_F · M_R menghasilkan bayangan (0, 1)

- **Skenario B**: Refleksi sumbu-y (F), lalu rotasi 90° (R)
  - M = M_R · M_F menghasilkan bayangan (0, −1)

Hasil berbeda! **Urutan transformasi sangat penting.**

### Komposisi Lebih dari Dua Transformasi

Jika ada tiga transformasi T₁ → T₂ → T₃ dengan matriks M₁, M₂, M₃:

**M = M₃ · M₂ · M₁**

**Aturan: selalu tulis transformasi pertama di paling kanan, kemudian semakin ke kiri seiring urutan transformasi.**

### Aplikasi dalam Grafika Komputer

Dalam grafika komputer 2D, setiap frame animasi melibatkan:
1. **Transformasi model**: Posisi, rotasi, skala setiap obyek di world space.
2. **Transformasi kamera**: Rotasi dan translasi kamera.
3. **Transformasi proyeksi**: Mengubah koordinat 3D ke 2D layar.

Alih-alih menerapkan masing-masing transformasi satu per satu (lambat), matriks-matriks dikalikan terlebih dahulu (off-line) untuk mendapatkan satu matriks gabungan. Kemudian, setiap titik hanya dikalikan sekali dengan matriks gabungan ini. Ini jauh lebih cepat untuk ribuan atau jutaan titik.

### Komposisi dengan Translasi

Translasi **tidak punya matriks 2×2**, sehingga komposisi dengan translasi perlu perlakuan khusus. Urutan penulisan tetap diikuti, tapi translasi dioperasikan sebagai penjumlahan vektor.

Contoh: Rotasi 90° (R), lalu translasi (2, 1):
```
P' = R · P (rotasi)
P'' = P' + (2, 1) (translasi)

Gabungan: P'' = R · P + (2, 1)
```

Ini tidak bisa ditulis sebagai satu matriks 2×2 murni. Butuh koordinat homogen (matriks 3×3).

## Contoh Bertingkat

### Contoh 1 (Mudah): Komposisi Dua Rotasi

Titik P(1, 0) dirotasi 90°, kemudian dirotasi lagi 90°.

M komposisi = M₂ · M₁ = ⎡0  −1⎤ · ⎡0  −1⎤ = ⎡−1  0⎤ (rotasi 180°)
                        ⎣1   0⎦   ⎣1   0⎦   ⎣0  −1⎦

P'' = ⎡−1  0⎤ · ⎡1⎤ = ⎡−1⎤
      ⎣0  −1⎦   ⎣0⎦   ⎣0⎦

**Hasil: P''(−1, 0)** (dua rotasi 90° = rotasi 180°)

### Contoh 2 (Menengah): Komposisi Refleksi dan Dilatasi dengan Urutan

Titik Q(2, 1) dicerminkan terhadap sumbu-y, kemudian didilatasi dengan faktor 2.

M = M_D · M_F = ⎡2  0⎤ · ⎡−1  0⎤ = ⎡−2  0⎤
                ⎣0  2⎦   ⎣0   1⎦   ⎣0   2⎦

Q'' = ⎡−2  0⎤ · ⎡2⎤ = ⎡−4⎤
      ⎣0   2⎦   ⎣1⎦   ⎣2⎦

**Hasil: Q''(−4, 2)**

### Contoh 3 (Menantang/HOTS): Komposisi Tiga Transformasi

Titik P(1, 1). Tiga transformasi:
1. Translasi T = (1, −1)
2. Rotasi 90°
3. Dilatasi faktor 1/2

a) P' = (2, 0) setelah translasi
   P'' = (0, 2) setelah rotasi
   P''' = (0, 1) setelah dilatasi

b) Matriks komposisi (R dan D saja): M = ⎡0  −1/2⎤
                                         ⎣1/2  0⎦

c) **Mengapa translasi tidak bisa digabung dalam matriks 2×2?**
   Translasi adalah penjumlahan, rotasi/dilatasi adalah perkalian. Saat komposisi:
   P'' = M · (P + T) = M · P + M · T
   
   Istilah M · T adalah konstanta vektor, bukan bagian dari matriks. Untuk menyatukan dalam satu matriks, butuh koordinat homogen (matriks 3×3).

## Miskonsepsi Umum

**❌ Miskonsepsi 1**: "Komposisi M₂ · M₁ berarti T₁ dikerjakan pertama, lalu T₂. Jadi saat menulis, T₂ harus di depan (di kiri)."
**✅ Benar**: Kebalikannya. Transformasi yang dikerjakan **lebih dulu** ditulis di **kanan**.

**❌ Miskonsepsi 2**: "Dua rotasi 90° menghasilkan rotasi 90° juga (pola siklik)."
**✅ Benar**: **Tidak**. Dua rotasi 90° menghasilkan rotasi 180°. Empat rotasi 90° kembali ke identitas.

**❌ Miskonsepsi 3**: "Kalau det(M₁) = 2 dan det(M₂) = 3, maka det(M₂·M₁) = 2 + 3 = 5."
**✅ Benar**: **Tidak**. det(M₂·M₁) = det(M₂) · det(M₁) = 3 · 2 = 6 (hasil kali, bukan jumlah).

**❌ Miskonsepsi 4**: "Translasi bisa digabung dengan rotasi/dilatasi menjadi satu matriks 2×2 jika kita cukup pintar."
**✅ Benar**: **Tidak bisa**, tidak peduli seberapa pintar. Butuh dimensi lebih tinggi (koordinat homogen, matriks 3×3).

## Koneksi & Aplikasi

### Koneksi ke Topik Lain

1. **Aljabar Linier**: Komposisi transformasi adalah perkalian matriks — inti aljabar linier.
2. **Persamaan Diferensial**: Sistem dinamis dinyatakan sebagai deret transformasi diskrit: x_{n+1} = M · x_n.
3. **Grafika 3D**: Komposisi transformasi di 3D menggunakan matriks 4×4 (koordinat homogen).

### Aplikasi Dunia Nyata

**Animasi Karakter di Game**: Setiap bone (tulang) memiliki transformasi lokal. Transformasi global setiap bone dihitung dengan komposisi berurutan dari bone akar.

**Sistem Kamera dalam Grafika 3D**: Matriks View mengubah koordinat world ke koordinat camera. Update view setiap frame mengalikan matriks transformasi baru pada semua titik scene.

**Transformasi di Mobile App**: Zoom, rotate, pan peta atau foto dinyatakan sebagai komposisi transformasi. Setiap gesture mengubah matriks transformasi view.

## Latihan Mandiri & Kunci Jawaban

[Lihat file lengkap untuk latihan dan kunci jawaban]

## Rangkuman

- **Komposisi transformasi** adalah penggabungan beberapa transformasi berurutan. Matriks komposisi M = M_n · M_{n-1} · ... · M₂ · M₁.
- **Urutan penting**: Transformasi pertama (T₁) ditulis di paling kanan. Transformasi yang dikerjakan lebih dulu ditulis lebih ke kanan.
- **Matriks komposisi efisiensi**: Pre-compute matriks gabungan, lalu gunakan pada semua titik (lebih cepat daripada matriks satu per satu).
- **Translasi khusus**: Tidak punya matriks 2×2. Komposisi dengan translasi + rotasi perlu koordinat homogen (3×3).
- **Determinan komposisi**: det(M₂·M₁) = det(M₂) · det(M₁) — produk, bukan jumlah.
- **Aplikasi nyata**: Animasi karakter, sistem kamera 3D, gesture di mobile app — semua menggunakan komposisi transformasi.
- **Grafika komputer modern**: Engine grafis pre-compute matriks transformasi setiap frame untuk menghindari redundansi pada jutaan vertex.
