---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 2
part_title: Momen Inersia: "Massa" dalam Gerak Berputar
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 2: Momen Inersia: \"Massa\" dalam Gerak Berputar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---
# Momen Inersia: "Massa" dalam Gerak Berputar

## Tujuan Bagian

Di bagian ini kita kupas tuntas momen inersia — "massa"-nya benda berputar. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** letak massa, bukan cuma jumlahnya, yang menentukan susah-mudahnya benda diputar.
- Menurunkan sendiri rumus I = Σm·r² dan paham dari mana faktor seperti ½ atau 2/5 itu muncul.
- Memakai teorema sumbu sejajar untuk geser poros tanpa harus integral ulang.
- Mengerjakan soal dari yang santai sampai HOTS, dan lolos dari jebakan yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Kenapa Letak Massa yang Menentukan?

Coba pikirkan satu hal sederhana dulu. Kamu punya pintu. Kalau kamu dorong **dekat engsel**, susah banget kebuka. Tapi dorong di **gagang** — yang jauh dari engsel — enteng. Massanya pintu sama, gayanya bisa sama, tapi rasanya beda. Kenapa?

Karena dalam gerak berputar, yang penting bukan cuma *berapa* massanya, tapi *di mana* massa itu nempel relatif terhadap poros. Inilah inti momen inersia: ukuran seberapa "ngeyel" benda menolak diubah putarannya.

**Yuk turunkan rumusnya.** Bayangkan satu titik massa m yang muter mengelilingi poros pada jari-jari r. Saat benda berputar dengan kecepatan sudut ω, titik itu punya kecepatan linear v = ω·r. Energi kinetiknya:

Ek = ½·m·v² = ½·m·(ω·r)² = ½·(m·r²)·ω²

Nah, lihat baik-baik bagian dalam kurung: **m·r²**. Bentuknya persis kayak ½·m·v² di gerak lurus, cuma m diganti m·r² dan v diganti ω. Jadi besaran m·r² itulah yang berperan sebagai "massa" di dunia rotasi. Kita kasih nama **momen inersia**:

I = m·r²   (untuk satu titik massa)

Untuk benda nyata yang terdiri dari banyak titik massa, tinggal jumlahkan semuanya:

I = Σ m·r²

Perhatikan: r itu **dikuadratkan**. Artinya massa yang letaknya 2× lebih jauh menyumbang 4× lebih besar ke I. Itu sebabnya letak massa jauh lebih berpengaruh daripada sekadar jumlah massa — dan kenapa gagang pintu jauh "lebih berat" diputar dibanding dekat engsel meski pintunya itu-itu juga.

**Dari mana angka ½, 2/5, dan kawan-kawan?** Untuk benda padat, massanya tersebar kontinu, jadi Σ-nya jadi integral ∫r²dm. Kamu belum perlu hitung integralnya, tapi pahami maknanya: angka pecahan di depan rumus itu cuma "rata-rata" seberapa jauh massa tersebar dari poros. Makin kecil angkanya → massa makin numpuk dekat poros.

| Bentuk Benda (poros di pusat) | Momen Inersia | Massa terkumpul... |
| --- | --- | --- |
| Cincin / silinder tipis berongga | I = m·R² | semua di tepi (terjauh) |
| Silinder pejal / piringan | I = ½·m·R² | merata sampai pusat |
| Bola berongga tipis | I = (2/3)·m·R² | di kulit |
| Bola pejal | I = (2/5)·m·R² | paling padat ke pusat |
| Batang homogen (poros tengah) | I = (1/12)·m·L² | merata, dekat pusat |
| Batang homogen (poros ujung) | I = (1/3)·m·L² | merata, tapi poros di pinggir |

Jangan dihafal mati. Cukup ingat **urutannya**: untuk massa dan jari-jari sama, cincin paling besar (semua massa di tepi), bola pejal paling kecil (massa nimbun di tengah). Sisanya di antaranya.

**Momen inersia beberapa bentuk umum lainnya:**
| Bentuk Benda | Poros | Momen Inersia |
|---|---|---|
| Silinder berongga tipis | Sumbu silinder | m·R² |
| Silinder pejal | Sumbu silinder | ½·m·R² |
| Bola pejal | Diameter | (2/5)·m·R² |
| Bola berongga tipis | Diameter | (2/3)·m·R² |
| Batang tipis | Tengah | (1/12)·m·L² |
| Batang tipis | Ujung | (1/3)·m·L² |
| Pelat persegi (sisi a,b) | Tengah, tegak lurus | (1/12)·m·(a²+b²) |

**Intuisi di balik angka pecahan:** Bayangkan silinder pejal sebagai kumpulan cincin dari pusat hingga tepi. Cincin di dekat pusat (r kecil) menyumbang sedikit ke I, cincin di tepi (r besar) menyumbang banyak. Rata-rata dari semua kontribusi ini menghasilkan faktor ½. Untuk bola pejal, distribusi massanya 3D: massa lebih terkonsentrasi di dekat pusat dibanding silinder, sehingga faktornya lebih kecil (2/5 = 0,4).

> **Trik geser poros — Teorema Sumbu Sejajar.** Rumus tabel di atas semuanya untuk poros lewat **pusat massa**. Kalau porosnya digeser sejajar sejauh d dari pusat massa, kamu nggak perlu hitung ulang dari nol:
> 
> I = I_pm + m·d²
> 
> Contoh: batang dengan poros di tengah I = (1/12)mL². Geser poros ke ujung berarti d = L/2, jadi I = (1/12)mL² + m·(L/2)² = (1/12)mL² + (1/4)mL² = (1/3)mL². Persis sama dengan baris "poros di ujung" di tabel. Keren kan — satu teorema, dua baris tabel langsung nyambung.

**Perbandingan momen inersia untuk bentuk yang sama dengan poros berbeda:**
| Benda | Poros | I |
|---|---|---|
| Batang homogen | Tengah | (1/12)mL² |
| Batang homogen | Ujung | (1/3)mL² |
| Piringan | Pusat, tegak lurus | ½mR² |
| Piringan | Diameter (tepi) | ¼mR² + mR² = (5/4)mR² |

**Aplikasi teorema sumbu sejajar pada piringan:** Piringan bermassa m, jari-jari R. Poros di pusat: I = ½mR². Kalau poros digeser ke tepi (d = R): I = ½mR² + mR² = (3/2)mR². Piringan jadi 3× lebih sulit diputar — sangat signifikan!

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah piringan (silinder pejal) bermassa 4 kg berjari-jari 0,2 m. Hitung momen inersianya terhadap poros di pusat.

*Pembahasan:*
Silinder pejal → I = ½·m·R².
I = ½ · 4 · (0,2)² = ½ · 4 · 0,04 = **0,08 kg·m²**.
Selesai — tinggal cocokkan bentuk benda dengan rumus tabelnya.

**Contoh 2 — Mulai mikir.** Dua titik massa, masing-masing 0,5 kg, dipasang di ujung-ujung batang **tak bermassa** sepanjang 2 m. Hitung momen inersia sistem terhadap poros (a) di tengah batang, lalu (b) di salah satu ujung.

*Pembahasan:*
Karena batangnya tak bermassa, kita cukup pakai I = Σm·r² untuk dua titik tadi.
(a) Poros di tengah → tiap massa berjarak r = 1 m dari poros.
I = m·r² + m·r² = 0,5·1² + 0,5·1² = **1 kg·m²**.
(b) Poros di ujung → satu massa di poros (r = 0, nggak nyumbang sama sekali!), satu lagi di r = 2 m.
I = 0,5·0² + 0,5·2² = 0 + 2 = **2 kg·m²**.
⚠️ Lihat: benda yang sama, massa sama, tapi I-nya **dua kali lipat** cuma karena poros pindah. Letak poros itu penting banget — massa yang tepat di poros (r = 0) sama sekali nggak nambah I.

**Contoh 3 — Menantang (HOTS).** Sebuah bola pejal dan sebuah cincin punya massa dan jari-jari sama, lalu dilepas menggelinding menuruni bidang miring yang sama dari ketinggian yang sama. Tanpa hitung angka, **mana yang sampai bawah lebih dulu**, dan kenapa?

*Pembahasan:*
Ini soal "ngerti konsep", bukan colok rumus. Saat menggelinding, energi potensial gravitasi berubah jadi **dua** bentuk: energi kinetik translasi (½mv²) **dan** energi kinetik rotasi (½Iω²). Jadi nggak semua energi jadi laju maju — sebagian "dipakai" buat memutar.
Cincin punya I lebih besar (m·R²) daripada bola pejal (2/5·m·R²). I lebih besar → porsi energi yang "kesedot" buat rotasi lebih banyak → sisa buat laju translasi lebih sedikit → cincin **lebih lambat**.
Jadi **bola pejal sampai duluan**. Asyiknya: jawabannya nggak bergantung pada massa atau jari-jari sama sekali — bola pejal selalu menang lawan cincin, sebab yang menentukan cuma **angka pecahan** di rumus I (2/5 vs 1). Makin kecil pecahannya, makin ngebut menggelinding.

## Miskonsepsi Umum

- ❌ "Benda yang lebih berat pasti lebih besar momen inersianya." → ✅ Belum tentu. Cincin ringan berjari-jari besar bisa punya I lebih besar dari bola berat yang padat dan kecil. Yang menentukan **massa DAN sebarannya** (lewat r²), bukan massa doang.
- ❌ "Momen inersia itu sifat tetap milik benda, kayak massa." → ✅ I **berubah** kalau porosnya pindah. Benda yang sama punya banyak nilai I tergantung di mana kamu taruh porosnya — lihat Contoh 2, dari 1 jadi 2 kg·m² cuma karena geser poros.
- ❌ "Massa yang dekat poros sama pengaruhnya dengan yang jauh." → ✅ Karena r dikuadratkan, massa yang 3× lebih jauh menyumbang **9×** lebih besar. Massa di tepi mendominasi; massa tepat di poros (r = 0) malah nol sumbangannya.
- ❌ "Satuan momen inersia itu kg atau kg·m." → ✅ Dari I = m·r², satuannya **kg·m²**. Ada r kuadratnya, jangan lupa.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya:** momen inersia adalah "m" dalam Hukum II Newton versi rotasi, τ = I·α (torsi = momen inersia × percepatan sudut). Tanpa I, kamu nggak bisa hitung seberapa cepat benda mempercepat putarannya. Kuasai I dulu, bagian dinamika rotasi nanti jauh lebih enteng.
- **Peran I dalam periode osilasi:** Pada bandul fisis (bandul yang bukan titik massa), periode ayunan bergantung pada I. Semakin besar I terhadap pusat ayunan, semakin lambat ayunannya. Prinsip ini digunakan dalam desain bandul jam — I yang tepat memastikan periode ayunan tepat 1 atau 2 detik.
- **Juga dipakai di energi & momentum sudut:** Ek rotasi = ½Iω² dan momentum sudut L = Iω. Keduanya butuh I sebagai bahan dasar.
- **Peran I dalam stabilitas:** Benda dengan I besar lebih stabil terhadap perubahan putaran. Roda gila (flywheel) pada mesin sengaja didesain dengan I besar (massa di tepi) untuk menjaga putaran tetap stabil dan meredam getaran. Sebaliknya, pesenam melipat tubuh untuk mengecilkan I agar putarannya cepat berubah.
- **Sehari-hari:** pesenam atau peseluncur es yang muter — saat dia tarik tangan ke badan, I mengecil (massa mendekat ke poros), dan karena L = Iω kekal, ω melonjak, putarannya makin kencang. Roda gila (flywheel) di mesin justru dirancang I-nya **besar** (massa di tepi) supaya putarannya stabil dan susah berubah mendadak.
- **Penerapan pada mobil dan sepeda:** Roda sepeda motor ringan (I kecil) agar mudah dipercepat dan direm. Flywheel mesin diesel berat (I besar) agar putarannya stabil walau pembakaran tidak kontinu. Perbedaan ini menunjukkan bagaimana pemilihan I memengaruhi performa.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Sebuah bola pejal bermassa 5 kg berjari-jari 0,3 m diputar pada poros lewat pusatnya. Hitung momen inersianya.
2. Cincin dan silinder pejal punya massa dan jari-jari sama persis. Berapa **perbandingan** momen inersia cincin terhadap silinder pejal?
3. Batang homogen panjang 1,2 m bermassa 3 kg. Hitung I terhadap poros di tengah, lalu pakai teorema sumbu sejajar untuk dapat I terhadap poros di salah satu ujung. Cocokkan dengan rumus tabel.
4. (HOTS) Dua piringan identik. Piringan A diputar pada poros di pusatnya; piringan B diputar pada poros di tepinya (menyinggung pinggir). Mana yang lebih sulit diputar, dan berapa kali lipat I-nya?

### Kunci Jawaban

1. Bola pejal → I = (2/5)·m·R² = (2/5)·5·(0,3)² = 2·0,09 = **0,18 kg·m²**.
2. I_cincin = m·R², I_silinder = ½·m·R². Perbandingan = m·R² : ½·m·R² = **2 : 1** (cincin dua kali lebih besar — wajar, massanya semua di tepi).
3. Poros tengah: I = (1/12)·3·(1,2)² = (1/12)·3·1,44 = **0,36 kg·m²**. Geser ke ujung, d = 0,6 m: I = 0,36 + 3·(0,6)² = 0,36 + 1,08 = **1,44 kg·m²**. Cek rumus tabel: (1/3)·3·(1,2)² = 1·1,44 = 1,44 kg·m² ✓ cocok.
4. A: I = ½·m·R². B (teorema sumbu sejajar, d = R): I = ½·m·R² + m·R² = (3/2)·m·R². Perbandingan B:A = (3/2) : (1/2) = **3 : 1**. Jadi piringan B **3 kali lebih sulit** diputar — geser poros ke tepi menambah I drastis.

## Rangkuman

- **Momen inersia (I)** adalah "massa" dalam gerak berputar: ukuran kelembaman rotasi. Muncul alami dari Ek = ½(m·r²)ω².
- Rumusnya I = Σm·r²; karena r **dikuadratkan**, letak massa jauh lebih berpengaruh daripada sekadar jumlah massa.
- I bukan sifat tetap benda — **berubah kalau poros pindah**. Massa tepat di poros (r = 0) tidak menyumbang sama sekali.
- **Teorema sumbu sejajar** I = I_pm + m·d² mengizinkan kamu geser poros tanpa hitung ulang.
- Untuk massa & jari-jari sama: cincin punya I terbesar, bola pejal terkecil — itu sebabnya bola pejal selalu menang menggelinding di bidang miring.
- Satuan I: **kg·m²** — menentukan seberapa besar torsi yang diperlukan untuk menghasilkan percepatan sudut tertentu. Makin besar I, makin besar torsi yang dibutuhkan.
- Ingat: I untuk benda yang sama bisa berbeda tergantung poros. Selalu periksa poros mana yang dipakai dalam soal.
