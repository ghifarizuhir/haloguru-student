---
source_slug: fisika-listrik-statis-fase-f
part: 6
part_title: Kapasitor
label: "Fisika - Listrik Statis (Fase F) — Bahan Ajar · Bag. 6: Kapasitor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Listrik Statis (Elektrostatika)
difficulty: Sedang
---
# Kapasitor

## Tujuan Bagian

Di bagian ini kita kupas tuntas kapasitor — bukan cuma hafal rumus, tapi paham kenapa rumusnya begitu. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** memperluas keping atau mendekatkan jaraknya bikin kapasitor lebih "haus" muatan.
- Menurunkan sendiri rumus C = ε₀·A/d dan rumus energi W = ½·C·V² — bukan cuma menampung dari papan tulis.
- Menghitung susunan seri dan paralel tanpa ketukar sama resistor (jebakan klasik!).
- Lolos dari miskonsepsi yang paling sering bikin teman sekelasmu kehilangan poin.

## Konsep Mendalam: Kenapa Kapasitor "Lapar" Muatan?

Di ringkasan kamu sudah dengar kapasitor = dua keping + dielektrik, dan C = Q/V. Tapi coba pikirkan pertanyaan yang jarang dijawab: **kapasitansi itu sebenarnya mengukur apa?**

Bayangkan kamu lagi ngepump ban sepeda. Kalau bannya besar (volume gede), kamu bisa masukin banyak udara sebelum tekanannya naik tinggi. Ban kecil? Baru dipompa dikit tekanannya udah jebol. Nah, **kapasitor itu kayak "ban" buat muatan**: kapasitansi C besar artinya kamu bisa jejalin banyak muatan Q tanpa tegangan V-nya naik tinggi. Makanya C = Q/V — banyak muatan per satuan "tekanan listrik".

Sekarang, **kenapa C = ε₀·A/d?** Yuk turunkan logikanya, jangan ditelan mentah.

Pas kapasitor diisi, keping-kepingnya jadi pelat muatan +Q dan −Q yang berhadapan. Di antara dua pelat itu muncul medan listrik seragam. Untuk pelat luas, medannya:

E = σ / ε₀ = Q / (ε₀·A)

dengan σ = Q/A itu **rapat muatan** (muatan per luas). Beda potensial antar keping = medan dikali jarak:

V = E·d = Q·d / (ε₀·A)

Tinggal masukkan ke definisi C = Q/V:

C = Q / V = Q / (Q·d / (ε₀·A)) = **ε₀·A / d**

Lihat, Q-nya coret! Itu petunjuk penting: **kapasitansi sama sekali nggak tergantung berapa muatan yang kamu kasih**. Dia cuma soal *geometri* — seberapa luas kepingnya (A), seberapa dekat (d), dan diisi bahan apa (dielektrik). Dari sini dua hal jadi masuk akal:
- Keping makin **luas** (A naik) → lebih banyak "lahan parkir" buat muatan → C naik.
- Keping makin **dekat** (d kecil) → keping +Q dan −Q saling tarik lebih kuat, muatan lebih betah nempel, jadi gampang menampung lebih banyak → C naik.

**Peran dielektrik.** Kalau celahnya kita isi bahan isolator (kertas, keramik, plastik), molekul-molekulnya **terpolarisasi** — kutubnya jejer-jejer melawan medan, jadi medan totalnya melemah sebesar faktor εᵣ. Medan lebih lemah → V lebih kecil untuk Q yang sama → C naik:

C = εᵣ · ε₀ · A / d

Itulah kenapa kapasitor asli nggak dibikin dengan udara doang — dielektrik bikin kapasitansinya berkali lipat lebih besar di ukuran fisik yang sama.

**Dari mana energi ½·C·V²?** Hati-hati di sini, kenapa ada angka ½? Soalnya ngisi kapasitor itu nggak sekali tendang. Muatan pertama masuk gampang (V masih 0), muatan terakhir masuk susah (V udah penuh). Tegangan naik **linear** dari 0 sampai V seiring muatan bertambah, jadi yang dipakai adalah tegangan **rata-rata** = ½V. Energi total:

W = Q · V_rata = Q · (½V) = **½·Q·V**

Karena Q = C·V, kamu tinggal substitusi dan dapat tiga wajah rumus yang sama:

W = ½·Q·V = ½·C·V² = Q² / (2·C)

Pilih yang datanya paling pas — ketiganya kembar identik, bukan rumus beda.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Kapasitor 4 μF dihubungkan ke baterai 12 V. Berapa muatan tersimpan dan berapa energinya?

*Pembahasan:*
Langsung pakai definisi: Q = C·V = 4×10⁻⁶ · 12 = **4,8×10⁻⁵ C (48 μC)**.
Energi: W = ½·C·V² = ½ · 4×10⁻⁶ · 12² = ½ · 4×10⁻⁶ · 144 = **2,88×10⁻⁴ J**. Selesai — tinggal colok rumus.

**Contoh 2 — Menengah.** C₁ = 4 μF dan C₂ = 12 μF disusun **seri** pada 24 V. Cari kapasitansi pengganti, muatan tiap kapasitor, dan tegangan di masing-masing.

*Pembahasan:*
Seri, jadi rumusnya kebalikan resistor — yang dijumlah malah 1/C:
1/C_total = 1/4 + 1/12 = 3/12 + 1/12 = 4/12 → C_total = 12/4 = **3 μF**.
Perhatikan: C pengganti (3 μF) lebih **kecil** dari C terkecilnya (4 μF). Itu ciri khas seri.
Pada seri, muatan tiap kapasitor **sama** (muatan ngalir lewat satu jalur):
Q = C_total · V = 3×10⁻⁶ · 24 = **7,2×10⁻⁵ C (72 μC)**.
Tegangan tiap kapasitor beda — yang kapasitansinya kecil dapat tegangan besar:
V₁ = Q/C₁ = 72/4 = **18 V**; V₂ = Q/C₂ = 72/12 = **6 V**. Cek: 18 + 6 = 24 V. ✓

**Contoh 3 — Menantang (HOTS).** Kapasitor keping sejajar diisi penuh oleh baterai 100 V lalu **diputus** dari baterai. Setelah itu jarak antar kepingnya kamu **tarik jadi dua kali lipat**. Apa yang terjadi pada muatan, kapasitansi, tegangan, dan energi tersimpannya? Energi tambahannya dari mana?

*Pembahasan:*
Kunci soal ini satu kata: kapasitor sudah **diputus**, jadi muatan Q **terkunci** — nggak ada jalan keluar masuk. Q tetap.
Kapasitansi C = ε₀·A/d. Jarak d jadi 2 kali → **C jadi setengahnya**.
Tegangan: V = Q/C. Q tetap, C setengah → **V jadi dua kali lipat (200 V)**.
Energi paling enak pakai bentuk yang Q-nya tetap: W = Q²/(2C). C setengah → **energi jadi dua kali lipat**.
Lho, energinya nambah dari mana? Dari **kerja tanganmu**. Keping +Q dan −Q itu saling tarik; buat menjauhkannya kamu harus menarik melawan gaya tarik itu. Usaha ototmu tadi yang berubah jadi tambahan energi listrik. Nggak ada yang gratis — kekekalan energi tetap berlaku.

## Miskonsepsi Umum

- ❌ "Kapasitor menyimpan arus listrik." → ✅ Kapasitor menyimpan **muatan** dan **energi** dalam medan listrik, bukan arus. Arus cuma lewat sesaat pas mengisi/mengosongkan; setelah penuh, arusnya berhenti (dielektrik kan isolator).
- ❌ "Kapasitansi tergantung berapa muatan atau tegangan yang dikasih." → ✅ C cuma soal **geometri + dielektrik** (A, d, εᵣ). Kamu kasih Q dua kali lipat, V-nya ikut dua kali lipat, C-nya **tetap**. Ingat, di rumus C = ε₀·A/d nggak ada Q maupun V.
- ❌ "Susunan seri/paralel kapasitor sama aturannya dengan resistor." → ✅ Justru **kebalikan**! Pada kapasitor, **paralel** yang langsung dijumlah (C_total = C₁+C₂+…) dan **seri** yang pakai 1/C. Pada resistor sebaliknya. Logikanya: paralel = kepingnya seolah melebar (A naik) → C naik.
- ❌ "Pada susunan seri, tegangan tiap kapasitor sama." → ✅ Yang **sama pada seri itu muatannya** (Q), bukan tegangan. Tegangan terbagi, dan kapasitor terkecil malah kena tegangan terbesar. Yang tegangannya sama itu susunan **paralel**.

## Koneksi & Aplikasi

- **Nyambung ke medan listrik (bagian sebelumnya):** rumus C = ε₀·A/d itu lahir langsung dari konsep medan seragam E = σ/ε₀ antar dua pelat. Kalau bab medan listrik kamu kuat, kapasitor terasa kayak lanjutan logisnya, bukan topik baru.
- **Nyambung ke energi & rangkaian:** energi ½CV² adalah jembatan ke listrik dinamis — kapasitor yang dilepas bisa menyemburkan energi dalam waktu singkat (daya besar).
- **Di dunia nyata:** *flash kamera* mengisi kapasitor pelan-pelan dari baterai kecil, lalu melepaskannya seketika ke lampu xenon — itulah kenapa ada jeda "ngecas" sebelum bisa jepret lagi. *Layar sentuh* HP-mu mendeteksi jarimu lewat perubahan kapasitansi kecil saat jari (konduktor!) mendekat. *Defibrilator* jantung di rumah sakit menyimpan energi besar di kapasitor lalu melepasnya dalam milidetik.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya. (ε₀ = 8,85×10⁻¹² F/m)

1. Kapasitor 5 μF dipasang pada tegangan 20 V. Hitung muatan dan energi tersimpannya.
2. C₁ = 2 μF, C₂ = 3 μF, C₃ = 6 μF disusun **paralel** pada 12 V. Cari C_total, muatan total, dan energi total.
3. Tiga kapasitor 6 μF disusun **seri**. Berapa kapasitansi penggantinya?
4. Kapasitor keping sejajar, luas keping 0,02 m², jarak 1 mm, celah udara (εᵣ = 1). Hitung kapasitansinya.
5. (HOTS) Kapasitor diisi baterai lalu **tetap terhubung** ke baterai. Lalu disisipkan dielektrik εᵣ = 3 di antara kepingnya. Apa yang terjadi pada C, V, dan Q? (Beda dari Contoh 3 — di sini baterai TIDAK diputus.)

## Kunci Jawaban

1. Q = C·V = 5×10⁻⁶ · 20 = **1×10⁻⁴ C (100 μC)**; W = ½·C·V² = ½ · 5×10⁻⁶ · 400 = **1×10⁻³ J (1 mJ)**.
2. Paralel → C_total = 2+3+6 = **11 μF**; Q = 11×10⁻⁶ · 12 = **1,32×10⁻⁴ C (132 μC)**; W = ½ · 11×10⁻⁶ · 144 ≈ **7,92×10⁻⁴ J**.
3. Seri, semua sama: 1/C_total = 3 × (1/6) = 1/2 → C_total = **2 μF** (lebih kecil dari tiap kapasitornya).
4. C = ε₀·A/d = 8,85×10⁻¹² · 0,02 / 0,001 = 8,85×10⁻¹² · 20 = **1,77×10⁻¹⁰ F (177 pF)**.
5. Baterai masih nyambung → **V terkunci** (tetap). C = εᵣ·(C lama) → C jadi **3 kali lipat**. Karena Q = C·V dan V tetap, **Q juga jadi 3 kali lipat** (baterai memompa muatan tambahan masuk). Bandingkan Contoh 3: di sana Q yang terkunci, di sini V yang terkunci — perhatikan siapa yang "dipegang".

## Rangkuman

- Kapasitor = "ban" penyimpan muatan; **kapasitansi C = Q/V** mengukur seberapa banyak muatan yang muat per satuan tegangan.
- C = ε₀·A/d (×εᵣ kalau ada dielektrik) — kapasitansi cuma soal **geometri + bahan**, **bukan** soal Q atau V yang diberikan.
- Energi: W = ½·C·V² = ½·Q·V = Q²/(2·C); angka ½ muncul karena tegangan naik dari 0 ke V saat mengisi.
- **Paralel**: C_total = C₁+C₂+… (makin besar, tegangan tiap kapasitor **sama**). **Seri**: 1/C_total = 1/C₁+1/C₂+… (makin kecil, muatan tiap kapasitor **sama**).
- Aturan seri/paralel kapasitor **kebalikan** resistor — ini jebakan favorit ujian, jangan ketukar.
- Saat menganalisis perubahan: cek dulu kapasitor **diputus** (Q terkunci) atau **tetap terhubung** baterai (V terkunci) — itu menentukan besaran mana yang tetap.
