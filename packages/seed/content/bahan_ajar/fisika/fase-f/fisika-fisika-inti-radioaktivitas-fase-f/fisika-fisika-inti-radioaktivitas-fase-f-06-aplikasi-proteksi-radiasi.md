---
source_slug: fisika-fisika-inti-radioaktivitas-fase-f
part: 6
part_title: Aplikasi Fisika Inti dan Proteksi Radiasi
label: "Fisika - Fisika Inti & Radioaktivitas (Fase F) — Bahan Ajar · Bag. 6: Aplikasi Fisika Inti dan Proteksi Radiasi"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Fisika Inti dan Radioaktivitas
difficulty: Sedang
---
# Aplikasi Fisika Inti dan Proteksi Radiasi

## Tujuan Bagian

Di parent kamu sudah berkenalan dengan daftar manfaat fisika inti — PLTN, PET scan, C-14, sterilisasi. Bagus, tapi itu baru "apa"-nya. Di sini kita masuk ke **kenapa dan berapa**. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** menjauh dari sumber radiasi jauh lebih ampuh daripada yang kamu kira — lewat hukum kuadrat terbalik, bukan cuma hafal "1/jarak²".
- Menghitung dosis radiasi pakai tiga tuas ALARA (waktu, jarak, perisai) secara kuantitatif.
- Memahami konsep **lapisan paruh-nilai (HVL)** untuk perisai — adik kandung dari waktu paruh yang sudah kamu kenal.
- Lolos dari miskonsepsi yang bikin orang takut radiasi secara nggak proporsional.

## Konsep Mendalam: Kenapa "Menjauh" Begitu Sakti?

Coba bayangkan kamu pegang lampu di tengah ruangan gelap. Cahayanya nyebar ke segala arah, kan? Sekarang pertanyaannya: kalau kamu mundur dua kali lebih jauh, kenapa ruangan terasa **jauh** lebih gelap, bukan cuma "agak" gelap?

Jawabannya geometri murni. Sumber radiasi (titik kecil) memancar ke **segala arah**, menyebar di permukaan bola khayalan yang makin membesar. Luas permukaan bola = 4·π·r². Energi yang dipancarkan sumber per detik itu **tetap**, tapi dia harus dibagi rata ke luas bola yang makin lebar. Jadi:

  Intensitas = Daya sumber / (4·π·r²)

Karena pembaginya r², bukan r, efeknya **dramatis**. Inilah **hukum kuadrat terbalik**. Bandingkan dua jarak:

  I₁ / I₂ = r₂² / r₁²

Nah dari sini terbukti angka di parent: menjauh **2×** lipat (r₂ = 2·r₁) → intensitas tinggal (1/2)² = **seperempat**. Menjauh **4×** → tinggal (1/4)² = **1/16**. Satu langkah mundur memberi perlindungan yang berlipat — itu sebabnya radiografer pakai penjepit panjang, bukan tangan kosong.

**Tuas kedua: waktu.** Ini paling lurus. Dosis yang kamu terima sebanding dengan laju dosis dikali lama paparan:

  Dosis = Laju dosis × waktu

Setengahin waktu di dekat sumber → setengahin dosis. Tanpa rumus rumit.

**Tuas ketiga: perisai, dan kenalkan HVL.** Saat radiasi (terutama gamma) menembus bahan, ia melemah secara **eksponensial** — persis pola yang sudah kamu lihat di peluruhan! Definisikan **lapisan paruh-nilai (HVL, Half-Value Layer)**: ketebalan bahan yang memotong intensitas jadi **separuh**. Lewati n buah HVL:

  I = I₀ × (½)ⁿ,  dengan n = tebal / HVL

Makna fisisnya: timbal untuk gamma punya HVL kecil (beberapa mm), jadi sedikit timbal sudah memangkas banyak. Itu sebabnya alfa cukup ditahan kertas (HVL-nya super tipis), sedangkan gamma butuh timbal tebal atau beton — daya tembusnya beda jauh.

> **Hubungan ke bab sebelumnya:** rumus (½)ⁿ ini identik bentuknya dengan N = N₀·(½)^(t/T½) pada peluruhan. Bedanya cuma "tuas" yang membagi dua: di peluruhan itu **waktu paruh**, di perisai itu **ketebalan paruh-nilai**. Satu pola matematika, dua konteks fisis — kuasai satu, dapat dua.

## Contoh Bertingkat

**Contoh 1 — Santai (jarak).** Seorang teknisi berdiri 1 m dari sumber gamma dan mengukur laju dosis 80 µSv/jam. Kalau dia mundur ke 4 m, berapa laju dosisnya sekarang?

*Pembahasan:*
Pakai I₁/I₂ = r₂²/r₁². Di sini r₁ = 1 m, r₂ = 4 m.
I₂ = I₁ × (r₁/r₂)² = 80 × (1/4)² = 80 × 1/16 = **5 µSv/jam**.
Cuma mundur 3 meter, paparan turun 16 kali lipat. Itulah kekuatan r².

**Contoh 2 — Mulai mikir (waktu + jarak).** Petugas tadi (lihat Contoh 1) harus bekerja sehingga total dosisnya tidak melebihi 20 µSv. Kalau dia bekerja di jarak 4 m (laju 5 µSv/jam), berapa jam maksimal ia boleh di sana? Bandingkan kalau ia nekat bekerja di 1 m.

*Pembahasan:*
Dosis = laju × waktu → waktu = Dosis / laju.
Di 4 m: t = 20 µSv / 5 µSv per jam = **4 jam**.
Di 1 m (laju 80): t = 20 / 80 = 0,25 jam = **15 menit saja**.
Lihat bedanya: dengan menggabungkan jarak + waktu, di 4 m ia punya 4 jam kerja; di 1 m hanya 15 menit. Dua tuas ALARA bekerja sama.

**Contoh 3 — Menantang (HOTS, perisai + jarak digabung).** Laju dosis terukur 64 µSv/jam pada jarak 2 m tanpa perisai. Timbal punya HVL = 12 mm untuk gamma ini. Petugas memasang perisai timbal setebal 48 mm DAN mundur ke 4 m. Berapa laju dosis akhirnya? Berapa kali total ia memperkecil paparan?

*Pembahasan:*
Kerjakan dua tuas terpisah lalu kalikan — efeknya berlipat (independen).
Efek perisai: n = tebal/HVL = 48/12 = 4 lapisan → faktor (½)⁴ = 1/16.
Efek jarak: dari 2 m ke 4 m = 2× lipat → faktor (2/4)² = 1/4.
Laju akhir = 64 × (1/16) × (1/4) = 64 / 64 = **1 µSv/jam**.
Total pengecilan = 16 × 4 = **64 kali**. Inilah inti ALARA: tumpuk beberapa tuas kecil, hasilnya raksasa.

## Miskonsepsi Umum

- ❌ "Menjauh dua kali lipat membuat radiasi tinggal setengah." → ✅ Tinggal **seperempat**, bukan setengah. Yang dibagi dua itu **jaraknya**, tapi intensitas ikut r² — jadi (½)² = ¼. Salah baca ini bikin estimasi dosis meleset jauh.
- ❌ "Benda yang sudah disinari radiasi (makanan iradiasi, alat steril gamma) jadi ikut radioaktif dan berbahaya." → ✅ **Tidak.** Iradiasi gamma hanya *melewati* benda dan membunuh mikroba; ia tidak menanamkan inti radioaktif baru. Makanan iradiasi aman dimakan — sama sekali tidak memancarkan radiasi setelahnya.
- ❌ "Perisai timbal yang lebih tebal akhirnya bisa menahan radiasi 100% sampai nol." → ✅ Karena pelemahannya **eksponensial** (½)ⁿ, secara matematis tidak pernah benar-benar nol — selalu ada sisa kecil. Tujuan proteksi bukan "nol mutlak" tapi **serendah yang wajar** (ALARA), turun ke tingkat aman.
- ❌ "Semua radiasi sama bahayanya, jadi semua butuh perisai timbal tebal." → ✅ Daya tembus beda-beda. **Alfa** justru tak tembus kulit/kertas (bahaya hanya kalau tertelan/terhirup). **Gamma** yang butuh timbal. Salah pilih perisai = boros atau bahaya.

## Koneksi & Aplikasi

- **Nyambung ke peluruhan (Bag. sebelumnya):** rumus perisai I = I₀(½)^(tebal/HVL) dan penanggalan C-14 N = N₀(½)^(t/T½) adalah pola matematika yang **sama persis**. Kalau kamu sudah jago hitung waktu paruh, kamu otomatis bisa hitung perisai — tinggal ganti "waktu" jadi "ketebalan".
- **Di rumah sakit:** ruang PET/CT didesain dengan dinding beton tebal + pintu timbal (perisai), pasien diminta menunggu sampai radioisotop berumur pendek meluruh (waktu), dan petugas mengatur jarak — ketiga tuas ALARA dipakai sekaligus.
- **PLTN & dosimeter:** pekerja membawa dosimeter yang mengakumulasi Dosis = laju × waktu sepanjang shift; begitu mendekati batas, mereka dirotasi keluar. Di Indonesia batas dosis diawasi **BAPETEN**.
- **Sehari-hari:** sinar matahari pun mengikuti hukum kuadrat terbalik yang sama — itu sebabnya planet jauh dari Matahari jauh lebih dingin.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Laju dosis 100 µSv/jam pada jarak 1 m. Berapa laju dosis pada jarak 5 m?
2. Sebuah sumber memberi laju dosis 12 µSv/jam di posisi kerja. Batas aman dosis sekali tugas adalah 30 µSv. Berapa jam maksimal petugas boleh berada di sana?
3. Gamma tertentu punya HVL = 5 mm pada timbal. Berapa faktor pelemahan kalau dipasang timbal setebal 20 mm? (nyatakan sebagai pecahan)
4. (HOTS) Laju dosis 90 µSv/jam pada 1 m tanpa perisai. Petugas mundur ke 3 m DAN memasang perisai 3 HVL. Berapa laju dosis akhir, dan berapa kali total paparan diperkecil?
5. (HOTS) Jelaskan dengan rumus: kenapa perisai kertas sudah cukup untuk alfa, tapi gamma butuh timbal tebal — kaitkan dengan besar HVL masing-masing.

### Kunci Jawaban

1. I₂ = 100 × (1/5)² = 100/25 = **4 µSv/jam**.
2. t = 30 / 12 = **2,5 jam**.
3. n = 20/5 = 4 → faktor (½)⁴ = **1/16**.
4. Jarak: (1/3)² = 1/9. Perisai: (½)³ = 1/8. Laju akhir = 90 × 1/9 × 1/8 = 10 × 1/8 = **1,25 µSv/jam**. Total pengecilan = 9 × 8 = **72 kali**.
5. Alfa berinteraksi sangat kuat dengan materi → HVL-nya teramat tipis (jauh di bawah 1 mm), jadi selembar kertas saja sudah banyak melewati HVL → (½)ⁿ langsung mendekati nol. Gamma berdaya tembus tinggi → HVL-nya besar (mm timbal), butuh banyak ketebalan agar n cukup besar untuk memangkas intensitas.

## Rangkuman

- Tiga tuas ALARA bisa dihitung, bukan sekadar dihafal: **waktu** (Dosis = laju × waktu), **jarak** (I ∝ 1/r², jadi 2× jauh = ¼ paparan), **perisai** (I = I₀·(½)^(tebal/HVL)).
- Hukum kuadrat terbalik lahir dari geometri: energi tetap menyebar di luas bola 4·π·r² yang makin lebar.
- **HVL** (lapisan paruh-nilai) adalah versi-ketebalan dari waktu paruh — pola (½)ⁿ yang sama, konteks berbeda.
- Tuas-tuas itu **independen dan berlipat**: gabungkan jarak + perisai, faktornya dikalikan, hasilnya bisa puluhan kali lipat.
- Iradiasi gamma tidak membuat benda jadi radioaktif; alfa tak tembus kulit sedangkan gamma butuh timbal — pilih perisai sesuai jenis radiasi.
