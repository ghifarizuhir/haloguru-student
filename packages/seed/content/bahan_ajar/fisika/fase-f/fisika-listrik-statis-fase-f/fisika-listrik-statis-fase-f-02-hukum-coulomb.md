---
source_slug: fisika-listrik-statis-fase-f
part: 2
part_title: Hukum Coulomb
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar · Bag. 2: Hukum Coulomb"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Hukum Coulomb

## Tujuan Bagian

Di bagian ini kita bedah tuntas Hukum Coulomb — bukan cuma hafal rumusnya, tapi paham
isi perutnya. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** gaya listrik mengikuti pola "kuadrat jarak", bukan sekadar membaca r² di rumus.
- Membaca arti tiap simbol (k, q, r) dan tahu apa yang terjadi kalau salah satunya kamu utak-atik.
- Menggabungkan beberapa gaya dengan **superposisi vektor**, bukan asal jumlah angka.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan yang paling sering bikin teman-temanmu salah.

## Konsep Mendalam: Membongkar F = k·q₁·q₂ / r²

Di ringkasan kamu sudah ketemu rumusnya. Sekarang yuk kita pelototi satu per satu, biar
rumus ini terasa **masuk akal**, bukan turun dari langit.

**Kenapa gaya sebanding dengan q₁ DAN q₂ (perkalian, bukan penjumlahan)?**
Bayangin muatan q₁ itu "memancarkan pengaruh" ke ruang sekitarnya, makin besar muatannya
makin kuat pengaruhnya — itu sebanding q₁. Tapi pengaruh itu baru jadi **gaya** kalau ada
muatan kedua yang merasakannya, dan makin besar q₂ makin kuat ia merasakan — itu sebanding
q₂. Karena dua-duanya harus ada barengan, efeknya **dikali**, bukan ditambah. Gandakan q₁
jadi 2×, gaya jadi 2×. Gandakan **dua-duanya**, gaya jadi 4×.

**Kenapa r², bukan r biasa?**
Ini bagian paling penting. Bayangin q₁ menyebarkan "garis pengaruh" ke segala arah, merata
ke seluruh permukaan bola yang membungkusnya. Luas permukaan bola = 4π·r². Makin jauh kamu
(r makin besar), garis-garis yang sama itu tersebar di permukaan yang **luasnya tumbuh
sebagai r²**. Jadi kerapatannya — alias kekuatan yang dirasakan — turun sebagai 1/r². Inilah
**hukum kuadrat terbalik** (*inverse square law*), pola yang sama persis dengan gravitasi
Newton dan dengan cahaya lampu yang meredup saat kamu menjauh. Bukan kebetulan: apa pun yang
menyebar merata dari satu titik ke ruang 3 dimensi akan ikut pola ini.

Konsekuensinya tajam: jarak **2×** lipat → gaya jadi **1/4** (bukan 1/2!); jarak **3×** →
gaya **1/9**; jarak **½** → gaya **4×**. Gaya Coulomb itu manja sama jarak — sedikit menjauh,
langsung lemas.

**Apa itu k, si konstanta 9 × 10⁹?**
k = 1/(4π·ε₀), dengan ε₀ = permitivitas ruang hampa. Angkanya yang gede banget
(9 miliar!) memberi tahu kita satu hal penting: gaya listrik itu **sangat kuat**. Sebagai
gambaran, gaya Coulomb antara dua elektron triliunan-triliunan kali lebih kuat dari gaya
gravitasi di antara mereka. Yang bikin dunia kelihatan "netral" bukan karena listrik lemah,
tapi karena muatan + dan − hampir selalu seimbang dan saling menutupi.

**Syarat berlaku — jangan dilupakan.** Rumus F = k·q₁·q₂ / r² ini berlaku rapi untuk
**muatan titik** (atau bola bermuatan merata, diukur dari pusat ke pusat) di ruang hampa/udara.
Untuk benda berbentuk aneh yang berdekatan, atau di dalam bahan lain, ceritanya lebih rumit.

> **Catatan arah:** rumus di atas hanya memberi **besar** gaya. Arahnya kamu tentukan dari
> jenis muatan — sejenis (+ +, atau − −) saling **tolak**, tak sejenis (+ −) saling **tarik**.
> Dan ingat Hukum III Newton: gaya q₁ ke q₂ selalu **sama besar** dengan gaya q₂ ke q₁,
> walau muatannya beda jauh. Si kecil menarik si besar sekuat si besar menarik si kecil.

## Contoh Bertingkat

**Contoh 1 — Santai.** Dua muatan q₁ = +4 μC dan q₂ = +9 μC terpisah 30 cm
(k = 9 × 10⁹). Berapa besar gaya, dan ke mana arahnya?

*Pembahasan:*
Ubah dulu ke SI: q₁ = 4 × 10⁻⁶ C, q₂ = 9 × 10⁻⁶ C, r = 0,3 m.
F = (9 × 10⁹ · 4 × 10⁻⁶ · 9 × 10⁻⁶) / (0,3)²
F = (9 × 10⁹ · 36 × 10⁻¹²) / 0,09 = (324 × 10⁻³) / 0,09 = **3,6 N**.
Dua-duanya positif → sejenis → gaya **tolak-menolak**. Selesai, tinggal masukkan rumus.

**Contoh 2 — Mulai mikir.** Dengan dua muatan yang sama persis seperti Contoh 1, kamu
ubah jaraknya jadi **10 cm** (sepertiga semula). Tanpa menghitung ulang dari nol, berapa
gayanya sekarang?

*Pembahasan:*
Di sinilah feeling "kuadrat terbalik" kepakai. Jarak jadi 1/3 → gaya jadi (1/3)⁻² = **9×**
semula. Jadi F = 3,6 × 9 = **32,4 N**. Cek cepat kalau ragu: F = (324 × 10⁻³)/(0,1)² =
(324 × 10⁻³)/0,01 = 32,4 N. Cocok. Pelajaran: begitu kamu tahu gaya di satu jarak, gaya di
jarak lain cukup dikali rasio kuadrat — nggak perlu hitung dari awal.

**Contoh 3 — Menantang (HOTS).** Tiga muatan di garis lurus: A = +2 μC di x = 0,
B = +3 μC di x = 40 cm, dan di tengah-tengahnya (x = 20 cm) ada muatan uji q = +1 μC.
Berapa gaya total pada q, dan ke mana? (k = 9 × 10⁹)

*Pembahasan:*
Ini soal **superposisi** — hitung dua gaya terpisah, baru gabung **sebagai vektor**.
Jarak q ke A = 0,2 m; jarak q ke B = 0,2 m (sama).
Gaya dari A (A positif, q positif → tolak → dorong q ke **kanan**, menjauhi A):
F_A = (9×10⁹ · 2×10⁻⁶ · 1×10⁻⁶)/(0,2)² = (18×10⁻³)/0,04 = **0,45 N** ke kanan.
Gaya dari B (B positif → tolak → dorong q ke **kiri**, menjauhi B):
F_B = (9×10⁹ · 3×10⁻⁶ · 1×10⁻⁶)/(0,2)² = (27×10⁻³)/0,04 = **0,675 N** ke kiri.
Arah berlawanan → **kurangkan**: F = 0,675 − 0,45 = **0,225 N ke kiri** (menuju A).
Masuk akal: B mendorong lebih kuat (muatannya lebih besar), jadi q terdorong menjauhi B.
⚠️ Kalau ketiganya tak segaris, kamu harus pecah tiap gaya ke komponen x dan y dulu, baru
jumlahkan — persis seperti menjumlah vektor di bab kinematika.

## Miskonsepsi Umum

- ❌ "Jarak digandakan, gayanya jadi setengah." → ✅ Jadi **seperempat**. Yang ada di
  penyebut itu **r²**, bukan r. Gandakan jarak → bagi gaya dengan 2² = 4. Ini kesalahan
  nomor satu di ujian.
- ❌ "Muatan yang lebih besar menarik lebih kuat daripada ia ditarik." → ✅ Gaya pada
  keduanya **sama besar** (Hukum III Newton). Di rumus, q₁ dan q₂ dikali bareng — hasilnya
  satu angka gaya yang dirasakan dua-duanya. Yang beda cuma percepatannya (massa beda),
  bukan gayanya.
- ❌ "Gaya Coulomb adalah vektor, jadi kalau ada tiga muatan tinggal dijumlah angkanya." →
  ✅ Jumlahkan sebagai **vektor**, perhatikan arah. Dua gaya 0,45 N yang berlawanan arah
  menghasilkan 0, bukan 0,9 N. Searah baru ditambah, berlawanan dikurang, menyudut dipecah
  komponen.
- ❌ "k itu cuma angka pelengkap, boleh diabaikan." → ✅ k = 9 × 10⁹ menentukan **skala**
  seluruh gaya. Tanpa memasukkannya, hasilmu meleset 9 miliar kali. Dan jangan campur: kalau
  pakai k, satuan wajib SI (C dan meter).
- ❌ "μC sama saja dengan C, tinggal masukkan angkanya." → ✅ 1 μC = 10⁻⁶ C. Lupa konversi
  ini bikin jawabanmu meleset 10¹² kali lipat. Selalu ubah μC → C dan cm → m **sebelum**
  menghitung.

## Koneksi & Aplikasi

- **Nyambung ke Medan Listrik (bagian berikutnya):** kalau gaya Coulomb pada muatan uji q
  kamu bagi dengan q itu sendiri, yang tersisa adalah **medan listrik** E = k·Q/r² — pengaruh
  satu muatan ke ruang, lepas dari siapa yang merasakannya. Hukum Coulomb adalah fondasinya.
- **Mirip gravitasi Newton:** F = G·m₁·m₂/r² punya bentuk identik. Bedanya gravitasi selalu
  tarik dan jauh lebih lemah; Coulomb bisa tarik atau tolak dan luar biasa kuat. Paham satu,
  paham keduanya.
- **Dunia nyata:** gaya Coulomb yang menahan elektron mengelilingi inti atom, menempelkan
  rambut ke balon yang digosok, menarik kertas kecil ke penggaris plastik, sampai cara kerja
  printer laser dan penyaring debu (electrostatic precipitator) di cerobong pabrik — semua
  bersandar pada rumus yang sama.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. Pakai k = 9 × 10⁹ N·m²/C².

1. Dua muatan +5 μC dan −2 μC terpisah 10 cm. Hitung besar gayanya dan tentukan arahnya
   (tarik/tolak).
2. Gaya antara dua muatan adalah 8 N pada jarak 20 cm. Berapa gayanya kalau jaraknya dijadikan
   40 cm? (Jangan hitung muatannya — pakai pola kuadrat.)
3. Dua muatan identik q saling tolak dengan gaya 0,9 N pada jarak 1 m. Berapa besar tiap
   muatan?
4. (HOTS) Muatan A = +4 μC di x = 0 dan B = +1 μC di x = 3 m. Di titik mana pada sumbu-x
   (di antara keduanya) sebuah muatan uji akan merasakan gaya total **nol**?
5. (HOTS) Tiga muatan +q sama besar di tiga sudut segitiga sama sisi sisi a. Jelaskan arah
   gaya total pada salah satu muatan (cukup arah + alasan, tanpa angka).

## Kunci Jawaban

1. F = (9×10⁹ · 5×10⁻⁶ · 2×10⁻⁶)/(0,1)² = (90×10⁻³)/0,01 = **9 N**. Tak sejenis (+ dan −) →
   **tarik-menarik**.
2. Jarak jadi 2× → gaya jadi 1/4 → F = 8/4 = **2 N**.
3. F = k·q²/r² → 0,9 = 9×10⁹ · q² / 1² → q² = 0,9/(9×10⁹) = 10⁻¹⁰ → q = **10⁻⁵ C = 10 μC**.
4. Titik nol ada di mana |gaya dari A| = |gaya dari B|. Karena A 4× lebih besar dari B, titik
   itu lebih dekat ke B. k·4/d² = k·1/(3−d)² → 4(3−d)² = d² → 2(3−d) = d → 6 = 3d → **d = 2 m**
   dari A (alias 1 m dari B). Cek: lebih dekat ke B yang lebih kecil, masuk akal.
5. Pada satu muatan bekerja dua gaya tolak sama besar (dari dua muatan lain), masing-masing
   menyudut. Resultannya mengarah **keluar menjauhi pusat segitiga**, sepanjang garis dari
   pusat ke muatan itu — karena simetri, komponen yang menyamping saling meniadakan.

## Rangkuman

- **F = k·q₁·q₂ / r²**, k = 9 × 10⁹ N·m²/C². Sebanding dengan **perkalian** kedua muatan,
  berbanding terbalik dengan **kuadrat** jarak.
- r² lahir dari pengaruh muatan yang menyebar merata ke permukaan bola (luas ∝ r²) — sama
  seperti gravitasi dan cahaya. Jarak 2× → gaya 1/4; jarak ½ → gaya 4×.
- Rumus memberi **besar** gaya; arah dari jenis muatan (sejenis tolak, tak sejenis tarik).
  Gaya pada kedua muatan **sama besar** (Hukum III Newton).
- Banyak muatan → **superposisi vektor**: hitung tiap gaya, lalu jumlahkan dengan
  memperhatikan arah (searah ditambah, berlawanan dikurang, menyudut dipecah komponen).
- Selalu konversi ke SI dulu: μC → C (×10⁻⁶), cm → m. Lupa ini = jawaban meleset jutaan kali.
