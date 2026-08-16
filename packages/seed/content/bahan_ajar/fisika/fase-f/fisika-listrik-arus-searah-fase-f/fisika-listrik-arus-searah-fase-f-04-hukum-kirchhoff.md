---
source_slug: fisika-listrik-arus-searah-fase-f
part: 4
part_title: Hukum Kirchhoff
label: "Fisika - Listrik Arus Searah (Fase F) — Bahan Ajar · Bag. 4: Hukum Kirchhoff"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Arus Searah (DC)
difficulty: Sedang
---
# Hukum Kirchhoff

## Tujuan Bagian

Di bagian ini kita bongkar tuntas dua Hukum Kirchhoff — alat utama buat rangkaian yang nggak bisa diselesaikan cuma pakai "seri-paralel". Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** kedua hukum ini benar — bukan dari rumus, tapi dari kekekalan muatan dan kekekalan energi.
- Memasang aturan tanda KVL dengan benar, biar nggak ketuker plus-minus (ini sumber error nomor satu).
- Menyusun dan menyelesaikan sistem persamaan untuk rangkaian dua-loop dua-baterai.
- Ngeles dari jebakan klasik yang bikin temanmu salah tanda atau salah arah arus.

## Konsep Mendalam: Dua Aturan, Satu Akar yang Sama

Coba pikir dulu: kenapa Hukum Ohm aja nggak cukup? Hukum Ohm (V = I·R) cuma ngomongin **satu** resistor. Begitu ada percabangan dan dua baterai dorong-dorongan dari arah berbeda, kamu nggak tahu arus mana yang lewat mana. Kita butuh dua aturan tambahan yang ngomongin **hubungan antar cabang** dan **hubungan dalam satu lintasan**. Itulah Kirchhoff.

**Hukum I (Kirchhoff Current Law / KCL) — soal titik cabang.**

Bayangin titik percabangan (disebut *node* atau simpul) sebagai pertigaan jalan. Mobil yang masuk pertigaan dalam semenit harus sama dengan yang keluar — nggak ada mobil hilang ditelan aspal. Muatan listrik persis begitu: di sebuah simpul, muatan nggak numpuk dan nggak lenyap. Jadi:

**ΣI_masuk = ΣI_keluar**

Atau kalau kamu kasih tanda (masuk = +, keluar = −), totalnya nol: **ΣI = 0**. Ini bukan aturan yang dibuat-buat — ini **kekekalan muatan**. Muatan yang masuk per detik harus keluar per detik, titik. Kalau nggak, di simpul itu muatan bakal menumpuk dan medan listriknya meledak — jelas nggak terjadi.

**Hukum II (Kirchhoff Voltage Law / KVL) — soal satu loop.**

Sekarang bayangin kamu naik tangga melingkar yang akhirnya balik ke lantai awal. Berapa pun naik-turunnya, begitu balik ke titik start, total perubahan ketinggianmu = **nol**. Tegangan itu mirip "ketinggian" buat muatan (namanya potensial). Kalau satu muatan jalan keliling satu loop tertutup dan balik ke titik awal, total perubahan potensialnya wajib nol:

**ΣE + Σ(I·R) = 0** (dengan aturan tanda di bawah)

Kenapa nol? Karena ini **kekekalan energi**. Baterai ngasih energi ke muatan (naik potensial), resistor ngambil energi jadi panas (turun potensial). Sekali keliling balik ke awal, energi yang dikasih = energi yang diambil. Nggak ada energi gratis yang muncul dari ketiadaan.

**Aturan tanda KVL — pelan-pelan di sini, ini yang sering bikin salah.** Pertama, tebak arah arus di tiap cabang (bebas — kalau salah, hasilnya nanti negatif, dan itu nggak masalah). Lalu pilih arah keliling loop (searah jarum jam atau lawan, bebas). Sambil keliling:
- Lewat baterai dari **− ke +** → potensial **naik** → tulis **+E**.
- Lewat baterai dari **+ ke −** → potensial **turun** → tulis **−E**.
- Lewat resistor **searah** arus → potensial **turun** → tulis **−I·R**.
- Lewat resistor **berlawanan** arus → potensial **naik** → tulis **+I·R**.

Trik biar nggak bingung: ikuti arah keliling, dan tiap kali ketemu komponen tanya "muatan ini naik apa turun potensialnya?". Naik tulis +, turun tulis −. Jumlahkan semua, samakan dengan nol.

## Contoh Bertingkat

**Contoh 1 — Mudah (satu loop, satu baterai).** Baterai GGL 12 V (hambatan dalam diabaikan) seri dengan R₁ = 4 Ω dan R₂ = 8 Ω. Cari arus dan tegangan tiap resistor.

*Pembahasan:*
Cuma satu loop, jadi cuma butuh KVL. Keliling searah arus, mulai dari kutub − baterai:
+12 − I·4 − I·8 = 0 (naik 12 lewat baterai, turun di tiap resistor karena searah arus).
12 = I·(4 + 8) = 12·I → **I = 1 A**.
V₁ = I·R₁ = 1·4 = **4 V**; V₂ = 1·8 = **8 V**.
Cek: 4 + 8 = 12 V = GGL. Pas — total turun di resistor = total naik di baterai. Inilah KVL secara nyata.

**Contoh 2 — Menengah (KCL + GGL berhadapan).** Dua baterai dipasang **berhadapan** dalam satu loop: E₁ = 12 V dan E₂ = 6 V (kutub + nya saling berlawanan arah), dengan total hambatan loop 3 Ω. Berapa arusnya dan ke arah mana?

*Pembahasan:*
Karena dua baterai dorong dari arah berlawanan, yang menang adalah yang lebih besar. Tebak arus searah dorongan E₁. Keliling searah arus mulai dari E₁:
+E₁ − E₂ − I·R = 0 (E₁ ngedorong = naik; E₂ dilawan, kita lewat dari + ke − nya = turun).
+12 − 6 − I·3 = 0 → 6 = 3·I → **I = 2 A**.
Hasilnya positif, jadi tebakan arah benar: arus mengalir searah dorongan baterai 12 V. Perhatikan E₂ malah **dicas** (arus masuk lewat kutub +) — ini yang terjadi di power bank waktu diisi.

**Contoh 3 — Menantang (HOTS, dua loop dua baterai).** Rangkaian: baterai E₁ = 18 V seri R₁ = 2 Ω di cabang kiri; baterai E₂ = 12 V seri R₂ = 3 Ω di cabang kanan; resistor tengah R₃ = 6 Ω di cabang tengah. Ketiga cabang ketemu di dua simpul (atas A, bawah B). Cari arus tiap cabang.

*Pembahasan:*
Misalkan arus I₁ turun lewat cabang kiri (A→B), I₂ turun lewat cabang kanan (A→B), dan I₃ naik lewat cabang tengah (B→A).
**KCL di simpul A:** yang masuk A = I₁ + I₂, yang keluar = I₃. Jadi **I₁ + I₂ = I₃**.
**KVL loop kiri** (E₁–R₁–R₃), keliling searah I₁:
+18 − I₁·2 − I₃·6 = 0 → 18 = 2I₁ + 6I₃. … (i)
**KVL loop kanan** (E₂–R₂–R₃), keliling searah I₂:
+12 − I₂·3 − I₃·6 = 0 → 12 = 3I₂ + 6I₃. … (ii)
Substitusi I₃ = I₁ + I₂:
(i): 18 = 2I₁ + 6(I₁+I₂) = 8I₁ + 6I₂.
(ii): 12 = 3I₂ + 6(I₁+I₂) = 6I₁ + 9I₂.
Selesaikan: dari (i) ×3 dan (ii) ×2 → 54 = 24I₁ + 18I₂ dan 24 = 12I₁ + 18I₂. Kurangi: 30 = 12I₁ → **I₁ = 2,5 A**. Masuk ke (i): 18 = 20 + 6I₂ → I₂ = −2/6 ≈ **−0,33 A**. Tanda minus artinya I₂ sebenarnya **berlawanan** tebakan — baterai 12 V malah lagi dicas oleh baterai 18 V. **I₃ = I₁ + I₂ = 2,5 − 0,33 ≈ 2,17 A**. Inilah kekuatan Kirchhoff: tebakan arah boleh salah, matematikanya yang membetulkan.

## Miskonsepsi Umum

- ❌ "Arus pasti mengalir dari + baterai dan tinggal ikut, nggak perlu ditebak." → ✅ Di rangkaian banyak baterai, arah arus tiap cabang belum tentu searah baterai terdekat — bisa jadi satu baterai malah dicas. Tebak dulu, biarkan tanda hasil yang memutuskan.
- ❌ "Kalau arus tebakanku negatif, berarti aku salah dan harus hitung ulang." → ✅ Nggak usah ulang. Tanda negatif **sudah** jawaban yang benar: besarnya betul, cuma arah aslinya berlawanan tebakan. Itu fitur, bukan bug.
- ❌ "Tanda −I·R atau +I·R tergantung arah baterai." → ✅ Tanda di resistor cuma tergantung **arah keliling vs arah arus**, sama sekali nggak peduli baterai. Searah arus → turun (−), lawan arus → naik (+).
- ❌ "ΣE + Σ(I·R) = 0 berarti jumlah semua GGL pasti sama dengan nol." → ✅ Yang nol adalah **jumlah aljabar** dengan tanda — GGL ada yang + ada yang −, drop resistor juga. Bukan tiap suku nol, tapi totalnya yang nol.

## Koneksi & Aplikasi

- **Nyambung ke seri-paralel:** rangkaian seri sebenarnya cuma kasus khusus KVL satu loop, dan paralel cuma KCL satu simpul. Kuasai Kirchhoff, dan semua rumus seri-paralel jadi konsekuensi otomatis, bukan hafalan terpisah.
- **Ke hambatan dalam baterai (r):** di rangkaian nyata baterai punya r, dan di KVL ia muncul sebagai drop −I·r di dalam loop. Itu sebabnya tegangan terminal baterai turun saat ditarik arus besar.
- **Dunia nyata:** setiap simulator rangkaian (SPICE), desain PCB, sampai analisis instalasi listrik rumah, mesinnya menyelesaikan sistem persamaan Kirchhoff. Charger HP yang mengisi baterai sambil HP dipakai = persis kasus Contoh 2 — satu sumber mengisi sumber lain.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Di sebuah simpul masuk arus 4 A dan 3 A, lalu keluar 2 A lewat satu cabang. Berapa arus di cabang keluar yang satunya lagi?
2. Satu loop: E = 9 V tanpa hambatan dalam, seri dengan R₁ = 2 Ω dan R₂ = 4 Ω. Cari arus dan tegangan tiap resistor.
3. Dua baterai berhadapan dalam satu loop: E₁ = 10 V dan E₂ = 4 V (berlawanan arah), total hambatan 2 Ω. Cari besar dan arah arus, dan tentukan baterai mana yang sedang dicas.
4. (HOTS) Pada rangkaian dua-loop, kamu tebak arus cabang tengah I₃ ke atas dan dapat hasil I₃ = −1,5 A. Apa arti fisis tanda minus itu, dan berapa arus sebenarnya plus arahnya?

### Kunci Jawaban

1. ΣI_masuk = ΣI_keluar → 4 + 3 = 2 + I → **I = 5 A** (keluar).
2. +9 − I·2 − I·4 = 0 → I = 9/6 = **1,5 A**; V₁ = 1,5·2 = **3 V**, V₂ = 1,5·4 = **6 V** (cek 3+6 = 9 ✓).
3. +10 − 4 − I·2 = 0 → I = 6/2 = **3 A**, searah dorongan baterai 10 V; baterai **4 V yang sedang dicas** (arus masuk lewat kutub +).
4. Minusnya berarti arah arus asli **berlawanan** tebakan — jadi I₃ sebenarnya mengalir **ke bawah** sebesar **1,5 A**. Besarnya tetap benar; cuma arah tebakannya yang dibalik.

## Rangkuman

- **KCL (Hukum I):** ΣI_masuk = ΣI_keluar di tiap simpul — ini kekekalan **muatan**.
- **KVL (Hukum II):** ΣE + Σ(I·R) = 0 keliling tiap loop — ini kekekalan **energi**.
- Aturan tanda KVL: baterai +E kalau dilalui − ke +; resistor −I·R kalau **searah arus**, +I·R kalau lawan arus. Tanda resistor tergantung arah keliling vs arus, **bukan** baterai.
- Tebak arah arus bebas; hasil **negatif** = besarnya benar, arah aslinya berlawanan tebakan. Jangan dihitung ulang.
- Rangkaian n cabang → susun KCL + KVL jadi sistem persamaan, lalu selesaikan. Kirchhoff jalan buat rangkaian sesederhana atau serumit apa pun.
