---
source_slug: fisika-gelombang-bunyi-cahaya-fase-f
part: 5
part_title: Intensitas dan Taraf Intensitas Bunyi
label: "Fisika - Gelombang, Bunyi & Cahaya (Fase F) — Bahan Ajar · Bag. 5: Intensitas dan Taraf Intensitas Bunyi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Gelombang, Bunyi, dan Cahaya (Optik)
difficulty: Sedang
---
# Intensitas dan Taraf Intensitas Bunyi

## Tujuan Bagian

Di bagian ini kita kupas tuntas seberapa "keras" sebuah bunyi — dari sisi fisikanya, bukan cuma rasa di telinga. Setelah selesai, kamu bakal bisa:
- Membedakan **intensitas** (besaran fisik, W/m²) dari **taraf intensitas** (skala dB yang dipakai telinga).
- Menjelaskan **kenapa** intensitas turun mengikuti 1/r² — dan kenapa kita malah pakai logaritma buat ngukurnya.
- Menurunkan sendiri rumus selisih dB karena jarak dan karena jumlah sumber — tanpa hafal mati.
- Lolos dari jebakan dB yang paling sering bikin teman-temanmu keliru (10·log vs 20·log, dB nggak bisa ditambah biasa).

## Konsep Mendalam: Kenapa Telinga Butuh Logaritma?

Coba pikirkan satu hal dulu: kamu menyalakan satu speaker, lalu nambah jadi sepuluh. Apakah kedengarannya jadi **sepuluh kali lebih keras**? Nggak juga, kan — kedengarannya cuma "agak lebih keras". Padahal energi yang keluar jelas sepuluh kali lipat. Nah, kesenjangan antara **energi fisik** dan **rasa keras di telinga** inilah yang bikin kita butuh dua besaran berbeda.

**Besaran pertama: intensitas (I).** Ini murni fisika energi. Intensitas adalah **daya bunyi yang lewat tiap satuan luas**, tegak lurus arah rambat:

**I = P / A** (satuan: watt per meter persegi, W/m²)

Bayangkan sumber bunyi sebagai titik yang memancar ke segala arah dengan rata. Energinya menyebar membentuk **kulit bola** yang makin lama makin besar. Luas permukaan bola berjari-jari r adalah A = 4π·r². Jadi:

**I = P / (4π·r²)**

Perhatikan: daya P-nya tetap (sumbernya itu-itu juga), tapi penyebut 4π·r² makin gede saat kamu menjauh. Energi yang sama dibagi ke luas yang makin lebar → tiap meter persegi kebagian makin sedikit. Dari sini muncul **aturan kuadrat terbalik**:

**I ∝ 1 / r²**

Maknanya tegas: **jarak dua kali lipat → intensitas tinggal seperempat** (bukan setengah!). Jarak 3 kali → tinggal 1/9. Makanya konser yang menggelegar dari panggung, begitu kamu mundur 50 meter, langsung terasa jauh lebih kalem. Yuk buktikan: kalau r jadi 2r, maka I baru = P/(4π·(2r)²) = P/(4π·4r²) = ¼ · I lama. Pas.

**Besaran kedua: taraf intensitas (TI).** Masalahnya, telinga kita ini sensornya luar biasa. Bunyi paling lemah yang masih kedengaran sekitar 10⁻¹² W/m², sedangkan bunyi yang sudah menyakitkan sekitar 1 W/m². Itu rentang **sepuluh triliun kali lipat** (10¹²)! Kalau dipaksa pakai skala lurus, angkanya nggak kepakai — kayak ngukur jarak rumahmu ke warung dan jarak bumi ke galaksi pakai penggaris yang sama.

Telinga kita sendiri ternyata "berpikir" secara **perbandingan**, bukan selisih. Naik dari 1 ke 10 satuan terasa sama dengan naik dari 10 ke 100 — yang penting **rasionya** ×10. Sifat "yang penting rasio" inilah ciri khas **logaritma**. Maka kita definisikan:

**TI = 10 · log (I / I₀)** (satuan: desibel, dB)

dengan **I₀ = 10⁻¹² W/m²** = ambang pendengaran, yaitu bunyi terlemah yang masih kedengaran. I₀ ini patokan nol-nya: kalau I = I₀, maka I/I₀ = 1, dan log 1 = 0 → TI = 0 dB. Jadi 0 dB **bukan** "tidak ada bunyi", tapi "bunyi paling pelan yang masih bisa kamu dengar".

**Yuk turunkan dua rumus turunan yang paling kepakai.** Ini intinya cuma sifat logaritma: log(a/b) = log a − log b.

- **Selisih TI karena jarak.** Dari titik r₁ ke r₂, daya sumbernya sama, jadi I ∝ 1/r². Maka:
  TI₂ − TI₁ = 10·log(I₂/I₁) = 10·log((r₁/r₂)²) = **20·log(r₁/r₂)**.
  Perhatikan muncul **20**, bukan 10 — karena r-nya dikuadratkan dan log(x²) = 2·log x. Ini sumber jebakan favorit.

- **TI untuk n sumber identik.** Tambah jadi n sumber sama persis → daya total n×, jadi I total = n·I₁. Maka:
  TI_total = 10·log(n·I₁/I₀) = 10·log n + 10·log(I₁/I₀) = **TI₁ + 10·log n**.
  Inilah kenapa nambah speaker terasa "pelit": 10 speaker cuma nambah 10·log10 = **10 dB**, 100 speaker nambah **20 dB**. Energi naik 100×, tapi telinga cuma "merasa" +20 dB.

### Tabel Referensi Cepat

| Sumber Bunyi | TI (dB) | I (W/m²) |
|---|---|---|
| Ambang pendengaran | 0 dB | 10⁻¹² |
| Bisikan pelan | 30 dB | 10⁻⁹ |
| Percakapan normal | 60 dB | 10⁻⁶ |
| Lalu lintas padat | 80 dB | 10⁻⁴ |
| Konser musik rock | 110 dB | 10⁻¹ |
| Pesawat jet dari dekat | 140 dB | 10² |

Lihat polanya: tiap **+10 dB = intensitas ×10**. Jadi 60 dB itu bukan "dua kali" 30 dB — secara energi ia **1000 kali** lebih kuat (10³). Hati-hati, ini sering disalahpahami.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah mesin punya taraf intensitas 80 dB. Berapa TI kalau 100 mesin identik dinyalakan bareng?

*Pembahasan:*
Pakai rumus n sumber: TI_total = TI₁ + 10·log n.
TI_total = 80 + 10·log 100 = 80 + 10·2 = **100 dB**.
Lihat — 100 mesin "cuma" nambah 20 dB, bukan jadi 8000 dB. Itulah keajaiban skala log: jumlah sumber naik ratusan kali, dB-nya naik sedikit.

**Contoh 2 — Mulai mikir.** Sebuah sumber titik berdaya 6,28×10⁻⁴ W. Berapa intensitas pada jarak 1 m? Ambil π ≈ 3,14, dan I₀ = 10⁻¹². Lalu berapa taraf intensitasnya?

*Pembahasan:*
Intensitas dulu: I = P/(4π·r²) = 6,28×10⁻⁴ / (4·3,14·1²) = 6,28×10⁻⁴ / 12,56 = **5×10⁻⁵ W/m²**.
Sekarang TI: I/I₀ = 5×10⁻⁵ / 10⁻¹² = 5×10⁷.
TI = 10·log(5×10⁷) = 10·(log 5 + 7) = 10·(0,7 + 7) = 10·7,7 = **77 dB**.
Trik yang dipakai: log(5×10⁷) = log 5 + log 10⁷, dan log 5 ≈ 0,7. Pecah angka jadi (sesuatu)×10ⁿ biar log-nya gampang.

**Contoh 3 — Menantang (HOTS).** Di jarak 2 m dari sebuah sumber titik, kamu mengukur 70 dB. Kamu mundur sampai 20 m. Berapa TI sekarang? (sumber tetap, abaikan serapan udara)

*Pembahasan:*
Jangan hitung ulang dari daya — pakai langsung selisih-jarak. Jaraknya dari 2 m ke 20 m, jadi r₂/r₁ = 10.
ΔTI = TI₂ − TI₁ = 20·log(r₁/r₂) = 20·log(2/20) = 20·log(0,1) = 20·(−1) = **−20 dB**.
Maka TI₂ = 70 − 20 = **50 dB**.
Kenapa **20**·log dan bukan 10? Karena intensitas ikut 1/r² — kuadratnya itu yang nyumbang faktor 2 di depan. Kalau kamu keliru pakai 10·log, jawabanmu salah jadi 60 dB. Cek logika: jarak 10× lebih jauh → I tinggal 1/100 → turun 2 "dekade" → 2×10 = 20 dB. Cocok.

## Miskonsepsi Umum

- ❌ "80 dB ditambah 80 dB jadi 160 dB." → ✅ dB **tidak bisa** dijumlah langsung, karena ia skala logaritmik. Dua sumber 80 dB identik → 80 + 10·log2 ≈ **83 dB**, naik cuma ~3 dB. Yang boleh dijumlah itu intensitasnya (W/m²), bukan desibelnya.
- ❌ "Jarak 2× lebih jauh, bunyinya tinggal setengah." → ✅ Intensitas tinggal **seperempat** (1/r², bukan 1/r). Yang berbanding lurus 1/r itu amplitudo/tekanan, tapi yang kita ukur di sini intensitas — selalu kuadrat terbalik.
- ❌ "Selisih dB karena jarak pakai 10·log(r₁/r₂)." → ✅ Pakai **20·log(r₁/r₂)**. Faktornya 20 karena I ∝ 1/r² dan log(x²) = 2·log x. Salah pakai 10 → jawaban meleset separuh.
- ❌ "0 dB artinya benar-benar sunyi, tidak ada bunyi." → ✅ 0 dB = **ambang pendengaran** (I = I₀ = 10⁻¹²), bunyi paling lemah yang masih kedengaran. Bunyi lebih lemah dari itu malah ber-TI **negatif** — ada, tapi nggak kamu dengar.

## Koneksi & Aplikasi

- **Nyambung ke energi gelombang:** intensitas itu sebanding dengan **kuadrat amplitudo** (I ∝ A²). Jadi nada yang amplitudonya dua kali lipat membawa energi empat kali — ini ngejelasin kenapa intensitas selalu "kuadrat", baik terhadap amplitudo maupun jarak.
- **Kesehatan pendengaran:** paparan **di atas 85 dB** dalam waktu lama bisa merusak sel rambut di telinga bagian dalam secara **permanen** — dan sel itu tidak tumbuh lagi. Inilah alasan pekerja bandara, pabrik, dan konstruksi wajib pakai pelindung telinga. Tips nyata: jaga volume earphone di bawah ~60% maksimum, dan ikut "aturan 60/60" — maksimal 60% volume, maksimal 60 menit, lalu istirahat.
- **Dunia nyata:** insinyur akustik pakai prinsip 1/r² ini untuk menata jarak speaker di stadion, dan ahli lingkungan memetakan "kontur kebisingan" di sekitar jalan tol — tiap mundur dua kali lipat, hitung minus beberapa dB.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sumber titik berdaya 1,256×10⁻³ W (π ≈ 3,14). Berapa intensitas pada jarak 10 m?
2. Sebuah bunyi punya intensitas I = 10⁻⁸ W/m². Berapa taraf intensitasnya? (I₀ = 10⁻¹²)
3. 1000 burung berkicau identik menghasilkan total 80 dB. Berapa TI **satu** ekor burung?
4. Di jarak 4 m dari mesin terukur 90 dB. Berapa TI di jarak 40 m? (abaikan serapan udara)
5. (HOTS) Dua mesin tak identik: mesin A 60 dB, mesin B 60 dB juga, dinyalakan bareng. Lalu ada yang bilang "berarti totalnya 120 dB". Tunjukkan hitungan yang benar dan jelaskan letak salahnya.

### Kunci Jawaban

1. I = P/(4π·r²) = 1,256×10⁻³ / (4·3,14·10²) = 1,256×10⁻³ / 1256 = **10⁻⁶ W/m²**.
2. TI = 10·log(10⁻⁸/10⁻¹²) = 10·log(10⁴) = 10·4 = **40 dB**.
3. TI_total = TI₁ + 10·log n → 80 = TI₁ + 10·log1000 = TI₁ + 30 → TI₁ = **50 dB**.
4. r₂/r₁ = 10 → ΔTI = 20·log(4/40) = 20·log(0,1) = −20 dB → TI₂ = 90 − 20 = **70 dB**.
5. dB tak bisa dijumlah langsung. Dua sumber identik: TI = 60 + 10·log2 = 60 + 3 = **63 dB**. Salahnya: ia menambah desibel padahal yang boleh ditambah cuma intensitas (energi) — log skala, bukan linear.

## Rangkuman

- **Intensitas I = P/A**; untuk sumber titik I = P/(4π·r²), sehingga **I ∝ 1/r²** (jarak 2× → I seperempat).
- **Taraf intensitas TI = 10·log(I/I₀)**, dengan I₀ = 10⁻¹² W/m² = ambang pendengaran; tiap **+10 dB = intensitas ×10**.
- Kita pakai skala log karena rentang pendengaran sangat lebar (10¹²) dan telinga berpikir secara **rasio**, bukan selisih.
- Selisih karena jarak: **ΔTI = 20·log(r₁/r₂)** (ada faktor 20, dari r²). Untuk n sumber identik: **TI_total = TI₁ + 10·log n**.
- dB **tidak boleh** dijumlah langsung; gabungkan lewat intensitas dulu. Paparan >85 dB berkepanjangan merusak pendengaran permanen.
