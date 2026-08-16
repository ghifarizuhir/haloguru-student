---
source_slug: fisika-arus-bolak-balik-fase-f
part: 1
part_title: Pengertian Arus Bolak-Balik
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 1: Pengertian Arus Bolak-Balik"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Pengertian Arus Bolak-Balik

## Tujuan Bagian

Di bagian ini kita kupas pelan-pelan apa itu arus bolak-balik (AC). Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** arus AC berbentuk gelombang sinus — bukan cuma menerima "memang begitu".
- Memahami dari mana persamaan v = V_maks·sin(ω·t) berasal, dan apa arti tiap simbol di dalamnya.
- Membaca sebuah persamaan AC dan langsung tahu tegangan puncaknya, frekuensinya, dan periodenya.
- Lolos dari jebakan klasik yang sering bikin teman-temanmu salah hitung soal AC.

## Konsep Mendalam: Dari Putaran Generator ke Gelombang Sinus

Coba pikirkan satu pertanyaan dulu: kenapa sih arus listrik di rumahmu **bolak-balik**, bukan mengalir tenang satu arah seperti dari baterai? Jawabannya ada di **cara listrik itu dibuat**.

Hampir semua listrik PLN lahir dari **generator**: sebuah kumparan kawat yang diputar terus-menerus di dalam medan magnet. Nah, di sinilah keajaibannya. Ingat Hukum Faraday — tegangan yang muncul (GGL induksi) bergantung pada **seberapa cepat fluks magnet berubah** menembus kumparan. Dan ketika kumparan berputar dengan kecepatan tetap, perubahan fluks itu ternyata mengikuti pola **sinus**.

Yuk bayangkan biar masuk akal. Misal kumparan berputar dengan kecepatan sudut ω (rad per detik). Setelah waktu t, kumparan sudah berputar sejauh sudut θ = ω·t. Posisi bidang kumparan terhadap medan magnet menentukan berapa banyak garis medan yang "tertangkap":
- Saat bidang kumparan **sejajar** medan (kumparan membelah garis medan paling cepat), tegangan yang muncul **maksimum**.
- Saat bidang kumparan **tegak lurus** medan, sesaat tidak ada perubahan fluks → tegangan **nol**.

Karena sudutnya terus bertambah θ = ω·t, tegangannya naik-turun mengikuti fungsi sinus dari sudut itu:

**v = V_maks · sin(ω·t)**

Itu dia asal-usulnya. Bukan rumus yang turun dari langit — dia keluar langsung dari geometri kumparan yang berputar. Arus mengikuti bentuk yang sama (selama bebannya resistor murni):

**i = I_maks · sin(ω·t)**

Sekarang kita kenalan dengan istilah-istilahnya. ω disebut **frekuensi sudut**, satuannya rad/s — ini "kecepatan putar" generatornya. Tapi yang biasa kita dengar sehari-hari bukan ω, melainkan **frekuensi f** (satuan Hz), yaitu berapa kali gelombang penuh terjadi dalam satu detik. Hubungannya:

**ω = 2π · f**

Kenapa ada 2π-nya? Gampang kok logikanya: satu putaran penuh kumparan = satu gelombang penuh = sudut 2π radian. Jadi kalau dalam 1 detik terjadi f putaran, total sudut yang ditempuh per detik adalah 2π·f radian per detik — itulah ω. Masuk akal, kan?

Lalu **periode T** adalah waktu untuk satu gelombang penuh. Karena f gelombang terjadi tiap detik, satu gelombang makan waktu:

**T = 1 / f**

Tiga besaran ini — ω, f, T — sebenarnya cuma tiga cara bicara soal hal yang sama: seberapa cepat gelombangnya berulang. Tahu satu, kamu bisa cari dua lainnya.

| Simbol | Nama | Satuan |
|---|---|---|
| V_maks, I_maks | Nilai puncak (amplitudo) | V, A |
| ω | Frekuensi sudut | rad/s |
| f | Frekuensi | Hz |
| T | Periode (1 gelombang penuh) | s |

> **Analogi cepat:** bayangkan jarum jam yang berputar. ω itu seberapa cepat jarum muter (rad/s), f itu berapa putaran per detik, T itu berapa detik untuk satu putaran. Ketiganya cerita yang sama dari sudut pandang beda.

Satu hal penting soal **arah arus**. Dalam satu gelombang penuh, sinus naik positif **lalu** turun negatif. Saat positif, elektron mengalir satu arah; saat negatif, arahnya **berbalik**. Jadi dalam satu periode T, arah arus berbalik **dua kali**. Ingat ini — nanti bikin orang sering salah hitung.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Sebuah sumber AC punya persamaan v = 311·sin(100π·t) volt. Tentukan tegangan puncak, frekuensi sudut ω, frekuensi f, dan periode T.

*Pembahasan:*
Tinggal cocokkan dengan pola v = V_maks·sin(ω·t):
- V_maks = **311 V** (angka di depan sin).
- ω = **100π rad/s** ≈ 314 rad/s (angka yang dikali t di dalam sin).
- f = ω / (2π) = 100π / (2π) = **50 Hz**.
- T = 1/f = 1/50 = **0,02 s** (alias 20 milidetik per gelombang).

Persamaan ini persis menggambarkan tegangan PLN di rumahmu.

**Contoh 2 — Menengah.** Tegangan AC punya nilai puncak 100 V dan frekuensi 60 Hz. Tuliskan persamaan v sebagai fungsi waktu, lalu hitung tegangan sesaat pada t = 1/240 detik.

*Pembahasan:*
Cari ω dulu: ω = 2π·f = 2π·60 = **120π rad/s**.
Persamaannya: **v = 100·sin(120π·t)** volt.
Sekarang masukkan t = 1/240:
sudut di dalam sin = 120π · (1/240) = 120π/240 = π/2 rad.
v = 100·sin(π/2) = 100·1 = **100 V**.
Nah, di saat itu tegangannya pas di puncak. Masuk akal — t = 1/240 s adalah seperempat periode (T = 1/60 = 4/240), dan di seperempat gelombang sinus memang mencapai puncak.

**Contoh 3 — Menantang (HOTS).** Arus AC dinyatakan i = 5·sin(100π·t) ampere. Dalam selang waktu 0,03 detik (dari t = 0), **berapa kali** arus melewati nilai nol, dan berapa kali arahnya berbalik?

*Pembahasan:*
Cari periodenya dulu: ω = 100π → f = 50 Hz → T = 1/50 = 0,02 s.
Selang 0,03 s itu = 0,03 / 0,02 = **1,5 periode** (satu setengah gelombang).
Sekarang hati-hati. Dalam **satu** gelombang penuh, sinus menyentuh nol **tiga kali** kalau kita hitung dari t=0: di awal (t=0), di tengah, dan di akhir periode. Tapi yang bikin arus benar-benar **berbalik arah** hanya perlintasan nol yang "menembus" dari positif ke negatif atau sebaliknya.
Mari runut titik nol di 0 ≤ t ≤ 0,03:
sin(100π·t) = 0 saat 100π·t = 0, π, 2π, 3π → t = 0; 0,01; 0,02; 0,03 s.
Jadi arus bernilai nol pada **4 saat** (termasuk ujung-ujungnya).
Perlintasan yang benar-benar membalik arah adalah yang di tengah-tengah: t = 0,01; 0,02; 0,03 → tapi t=0,03 baru menyentuh nol di ujung selang. Yang sudah pasti membalik arah di **dalam** selang ada di t = 0,01 dan 0,02 → ditambah pembalikan di akhir t=0,03 → totalnya **3 kali berbalik arah** dalam 1,5 periode. Pola umumnya: tiap periode penuh = 2 pembalikan, jadi 1,5 periode = 3 pembalikan. Cocok!

## Miskonsepsi Umum

- ❌ "Tegangan PLN 220 V berarti puncaknya 220 V." → ✅ Angka 220 V itu nilai **efektif (rms)**, bukan puncak. Puncaknya justru lebih tinggi: V_maks = 220·√2 ≈ **311 V**. Itu sebabnya contoh soal sering pakai 311 — itu angka puncak PLN sungguhan.
- ❌ "Frekuensi 50 Hz berarti arah arus berbalik 50 kali per detik." → ✅ Dalam **satu** gelombang arah berbalik **dua kali** (sekali ke negatif, sekali balik ke positif). Jadi 50 Hz → **100 kali** pembalikan arah per detik.
- ❌ "ω dan f itu sama saja, cuma beda nama." → ✅ Beda satuan dan beda makna. f dihitung dalam putaran/gelombang per detik (Hz); ω dalam radian per detik. Hubungannya ω = 2π·f — selisih faktor 2π, bukan sama.
- ❌ "Karena AC bolak-balik, rata-rata energinya nol jadi nggak bisa menyalakan apa-apa." → ✅ Rata-rata **tegangannya** memang nol selama satu siklus, tapi **dayanya** tidak. Daya bergantung pada v² (atau i²), dan kuadrat selalu positif — makanya AC tetap bisa memanaskan setrika dan menyalakan lampu. Inilah alasan kita pakai nilai rms, nanti kita bahas.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** konsep nilai puncak vs efektif (rms) yang barusan disinggung adalah jembatan ke topik **nilai efektif & rata-rata** — di situ kamu akan paham kenapa V_maks dikali 1/√2.
- **Nyambung ke induksi elektromagnetik:** persamaan sinus ini lahir dari Hukum Faraday yang kamu pelajari sebelumnya. Generator = penerapan langsung GGL induksi. Kuasai bab ini, AC jadi terasa "lanjutan yang wajar", bukan topik asing.
- **Di dunia nyata:** transformator hanya bekerja dengan arus **yang berubah** (AC), karena ia butuh fluks magnet yang naik-turun. Inilah alasan jaringan listrik dunia memakai AC: tegangan gampang dinaikkan ratusan kilovolt untuk dikirim jarak jauh (rugi-rugi kecil), lalu diturunkan jadi 220 V yang aman di rumah. DC dari baterai tidak bisa begitu langsung.
- **Charger ponselmu:** justru mengubah AC 220 V jadi DC 5 V. Jadi gadget-mu makan DC, tapi colokannya AC — adaptor di tengah yang menjembatani.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah tegangan AC dinyatakan v = 200·sin(50π·t) volt. Tentukan V_maks, ω, f, dan T.
2. Arus AC punya nilai puncak 8 A dan frekuensi 25 Hz. Tuliskan persamaan i sebagai fungsi waktu.
3. Listrik di Amerika Serikat berfrekuensi 60 Hz. Berapa kali arah arusnya berbalik dalam satu detik, dan berapa periodenya?
4. Tegangan PLN punya nilai efektif 220 V. Hitung nilai puncaknya (pakai √2 ≈ 1,41).
5. (HOTS) Dua sumber AC: yang pertama v₁ = 100·sin(100π·t), yang kedua v₂ = 100·sin(200π·t). Mana yang frekuensinya lebih tinggi, dan berapa perbandingan periodenya?

## Kunci Jawaban

1. V_maks = **200 V**; ω = **50π rad/s** ≈ 157 rad/s; f = 50π/(2π) = **25 Hz**; T = 1/25 = **0,04 s**.
2. ω = 2π·25 = 50π rad/s → **i = 8·sin(50π·t)** ampere.
3. Satu gelombang = 2 pembalikan → 60 Hz × 2 = **120 kali per detik**; T = 1/60 ≈ **0,0167 s**.
4. V_maks = 220·√2 ≈ 220·1,41 ≈ **310 V** (makanya sering dibulatkan jadi 311 V).
5. ω₂ = 200π > ω₁ = 100π, jadi **v₂ frekuensinya lebih tinggi** (f₂ = 100 Hz, f₁ = 50 Hz). Karena T = 1/f, periode berbanding terbalik: T₁ : T₂ = f₂ : f₁ = **2 : 1** (periode v₁ dua kali lebih panjang).

## Rangkuman

- Arus **AC** berubah nilai **dan arah** secara periodik; bentuknya **sinus** karena lahir dari kumparan generator yang berputar merata (Hukum Faraday).
- Persamaan inti: **v = V_maks·sin(ω·t)** dan **i = I_maks·sin(ω·t)**.
- Tiga besaran satu keluarga: **ω = 2π·f** dan **T = 1/f** — tahu satu, dapat semuanya. ω dalam rad/s, f dalam Hz.
- Dalam satu periode arah arus berbalik **dua kali** → PLN 50 Hz berarti **100 pembalikan per detik**.
- Hati-hati: **220 V itu nilai efektif (rms)**, bukan puncak; puncaknya 220·√2 ≈ 311 V.
- AC dipakai untuk distribusi listrik karena tegangannya gampang diubah lewat transformator — sesuatu yang cuma bisa dengan arus yang berubah.
