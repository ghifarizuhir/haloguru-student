---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
part: 4
part_title: Induksi Elektromagnetik — Hukum Faraday-Lenz
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar · Bag. 4: Induksi Elektromagnetik — Hukum Faraday-Lenz"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Induksi Elektromagnetik — Hukum Faraday-Lenz

## Tujuan Bagian

Di bagian ini kita bongkar pelan-pelan bagaimana sebuah magnet yang digerakkan bisa
menyalakan lampu tanpa baterai. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** yang penting itu *perubahan* fluks, bukan sekadar adanya medan magnet.
- Menurunkan sendiri rumus GGL induksi ε = −N·(ΔΦ/Δt) dari makna fisisnya, bukan cuma hafal.
- Menentukan **arah** arus induksi pakai Hukum Lenz, dan paham kenapa selalu "melawan".
- Mengerjakan soal dari yang santai sampai HOTS, plus lolos dari jebakan yang sering bikin salah.

## Konsep Mendalam: Kenapa Harus *Berubah*?

Coba pikirkan dulu satu hal sederhana. Kamu punya kumparan kawat dan sebuah magnet kuat.
Magnetnya kamu taruh diam di tengah kumparan — medan magnetnya jelas ada, kuat malah.
Tapi galvanometer yang nyambung ke kumparan **diam, nggak gerak**. Nol. Kenapa?

Nah di sinilah kuncinya: yang bikin listrik muncul **bukan** medan magnetnya, tapi
**perubahan** jumlah garis medan yang menembus kumparan. Diam = nggak berubah = nggak ada
listrik. Begitu magnet kamu **dorong masuk atau tarik keluar**, jarum galvanometer langsung
menyimpang. Hentikan gerakannya, jarum balik ke nol lagi. Jadi listrik induksi itu anak
kandung dari **gerak**, dari *perubahan*.

Untuk mengukur "berapa banyak garis medan yang menembus kumparan", kita pakai besaran
**fluks magnetik**:

Φ = B · A · cos θ

dengan B = kuat medan magnet (tesla), A = luas bidang kumparan (m²), dan θ = sudut antara
arah medan dan **garis normal** (garis tegak lurus) bidang. Satuan fluks: weber (Wb).
Perhatikan — dari rumus ini kamu langsung lihat ada **tiga cara** mengubah fluks: ubah B,
ubah A, atau ubah θ (putar kumparannya). Tiga-tiganya bisa bikin listrik. Generator memakai
cara ketiga: kumparan diputar terus-menerus sehingga θ berubah, fluks naik-turun, listrik
mengalir.

**Yuk turunkan rumus GGL-nya.** Faraday mengamati: makin **banyak** lilitan, listriknya
makin besar — masuk akal, tiap lilitan ikut "merasakan" perubahan fluks, jadi N lilitan
seperti N sumber kecil yang ditumpuk seri. Lalu makin **cepat** fluks berubah (Δt makin
kecil untuk ΔΦ yang sama), makin besar juga listriknya. Gabungkan kedua pengamatan itu:
GGL sebanding dengan N dan dengan laju perubahan fluks ΔΦ/Δt. Jadi:

**ε = −N · (ΔΦ / Δt)**

Yang sering bikin bingung: **tanda minus** itu apa? Dia bukan hiasan matematika — itu
**Hukum Lenz** yang dititipkan ke dalam rumus. Bunyinya:

> Arah arus induksi selalu **melawan** perubahan yang menimbulkannya.

- Fluks **bertambah** → arus induksi bikin medan yang **mengurangi** pertambahan itu.
- Fluks **berkurang** → arus induksi bikin medan yang **menahan** pengurangan itu.

**Kenapa kok selalu melawan?** Ini soal **kekekalan energi**, bukan kebetulan. Listrik
nggak muncul gratis — energinya datang dari **usaha mekanik** yang kamu keluarkan saat
mendorong magnet. Bayangkan kalau arus induksi malah *membantu* magnet masuk: magnet ketarik
sendiri makin cepat, listriknya makin besar, dan itu menambah energi gerak tanpa ada yang
mendorong. Itu mesin gerak abadi — mustahil. Maka alam "memaksa" arus induksi selalu menahan,
sehingga kamu harus *kerja keras* mendorong magnet, dan kerja itulah yang berubah jadi listrik.

Analoginya: dorong pintu yang ada orang di seberangnya. Naluri orang itu menahan — melawan
doronganmu. Makin keras kamu dorong, makin keras dia tahan. Arus induksi persis begitu: dia
"petugas penjaga" yang tugasnya melawan setiap perubahan fluks.

## Contoh Bertingkat

**Contoh 1 — Santai.** Kumparan 300 lilitan mengalami perubahan fluks dari 0,05 Wb menjadi
0,01 Wb dalam 0,1 s. Berapa besar GGL induksinya?

*Pembahasan:*
Cari dulu perubahan fluks: ΔΦ = Φ_akhir − Φ_awal = 0,01 − 0,05 = −0,04 Wb.
Masukkan ke rumus:
ε = −N·(ΔΦ/Δt) = −300 · (−0,04 / 0,1) = −300 · (−0,4) = **120 V**.
Hasilnya positif 120 V. Tanda minus pada ΔΦ (fluks berkurang) ketemu tanda minus rumus →
jadi positif. Maknanya: arus induksi berusaha **menahan** fluks yang lagi berkurang. Besar
GGL = 120 V.

**Contoh 2 — Mulai mikir.** Sebuah kumparan persegi sisi 20 cm, 50 lilitan, tegak lurus
medan magnet. Medan dinaikkan merata dari 0,2 T menjadi 0,6 T dalam 0,4 s. Berapa GGL induksi?

*Pembahasan:*
Di sini yang berubah bukan magnetnya bergerak, tapi **kuat medan B**-nya yang naik. Luasnya
tetap: A = 0,2 · 0,2 = 0,04 m². Karena tegak lurus, cos θ = 1, jadi Φ = B·A.
Φ_awal = 0,2 · 0,04 = 0,008 Wb; Φ_akhir = 0,6 · 0,04 = 0,024 Wb.
ΔΦ = 0,024 − 0,008 = 0,016 Wb.
ε = −N·(ΔΦ/Δt) = −50 · (0,016 / 0,4) = −50 · 0,04 = **−2 V**, besarnya **2 V**.
Tanda minus artinya arus melawan **pertambahan** fluks. Perhatikan: fluks bisa berubah tanpa
ada yang bergerak — cukup medannya yang dikuatkan.

**Contoh 3 — Menantang (HOTS).** Kamu jatuhkan magnet batang lurus ke bawah menembus sebuah
cincin tembaga (tertutup) yang dipasang mendatar. Bandingkan kelajuan magnet saat melewati
cincin itu dengan kalau cincinnya **diputus** (ada celah). Di kasus mana magnet jatuh lebih
lambat, dan ke mana perginya energi yang "hilang"?

*Pembahasan:*
Cincin **tertutup**: saat magnet mendekat, fluks lewat cincin bertambah → muncul arus
induksi → (Lenz) arus itu bikin medan yang **menolak** magnet yang datang, seolah cincin jadi
magnet yang kutubnya berhadapan sama. Saat magnet sudah lewat dan menjauh, fluks berkurang →
arus berbalik arah → sekarang cincin **menarik** magnet yang kabur. Dua-duanya **memperlambat**
magnet. Jadi magnet jatuh **lebih lambat** lewat cincin tertutup.
Cincin **diputus**: ada celah, arus nggak bisa mengalir → nggak ada gaya lawan → magnet jatuh
**bebas seperti biasa** (lebih cepat).
Ke mana energinya? Energi gerak yang "hilang" tadi berubah jadi **energi listrik** di cincin,
yang lalu jadi **panas** karena hambatan tembaga. Persis kekekalan energi: magnet kehilangan
sebagian energi gerak, cincin jadi sedikit hangat. Inilah prinsip **rem magnetik** (eddy
brake) di kereta cepat dan wahana jatuh bebas.

## Miskonsepsi Umum

- ❌ "Asal ada magnet kuat di dalam kumparan, pasti ada listrik." → ✅ Yang bikin listrik itu
  **perubahan** fluks (ΔΦ/Δt), bukan besarnya fluks. Magnet super kuat tapi **diam** = ΔΦ = 0
  = GGL nol. Magnet lemah tapi digerakkan cepat malah menghasilkan listrik.
- ❌ "Tanda minus di rumus Faraday cuma artinya hasilnya bisa negatif." → ✅ Tanda minus itu
  **Hukum Lenz** — kode arah, bukan sekadar nilai. Dia memberitahu bahwa arus selalu melawan
  perubahan. Saat menghitung *besar* GGL, ambil nilai mutlaknya; tandanya buat menentukan arah.
- ❌ "GGL induksi cuma muncul kalau magnet/kumparannya bergerak." → ✅ Gerak hanya salah satu
  cara. Fluks Φ = B·A·cos θ bisa berubah karena B berubah (lihat Contoh 2), A berubah (kumparan
  dipencet/diperluas), atau θ berubah (kumparan diputar). Trafo malah bekerja **tanpa** ada
  bagian yang bergerak — yang berubah cuma arus, jadi medannya.
- ❌ "Hukum Lenz melanggar atau mengalahkan kekekalan energi." → ✅ Justru sebaliknya — Hukum
  Lenz **wujud** kekekalan energi. Kalau arusnya searah (membantu perubahan), kita dapat energi
  gratis; alam mencegahnya dengan memaksa arus melawan, jadi kamu harus berusaha dulu.

## Koneksi & Aplikasi

- **Nyambung ke Generator (Bag. berikut):** generator AC adalah Hukum Faraday yang dijalankan
  terus-menerus — kumparan diputar dalam medan magnet sehingga θ berubah, fluks naik-turun
  sinusoidal, dan keluar tegangan bolak-balik. Kuasai Faraday-Lenz, generator tinggal lanjutan.
- **Nyambung ke Trafo:** trafo memakai induksi tanpa gerak — arus AC di kumparan primer bikin
  fluks yang berubah-ubah, fluks itu menembus kumparan sekunder dan menginduksi GGL. Jumlah
  lilitan (N) yang menentukan naik-turunnya tegangan.
- **Di dunia nyata:** rem magnetik kereta dan wahana drop tower (arus eddy memperlambat tanpa
  gesekan), kompor induksi (medan bolak-balik memanaskan dasar panci), pengisian HP nirkabel,
  sampai mikrofon dinamik dan pickup gitar listrik — semua anak dari ε = −N·(ΔΦ/Δt).

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Kumparan 200 lilitan mengalami perubahan fluks 0,03 Wb dalam 0,2 s. Berapa besar GGL induksi?
2. Kumparan lingkaran luas 0,02 m², 100 lilitan, tegak lurus medan. Medan turun dari 0,5 T ke
   0,1 T dalam 0,1 s. Hitung GGL induksinya.
3. Sebuah GGL induksi 60 V dihasilkan kumparan 150 lilitan saat fluks berubah dalam 0,05 s.
   Berapa besar perubahan fluks ΔΦ?
4. (HOTS) Magnet didorong masuk ke kumparan dari arah kiri. Galvanometer menyimpang ke kanan.
   Tanpa membalik magnet, bagaimana caranya membuat jarum menyimpang ke **kiri** dengan magnet
   yang sama? Sebutkan dua cara dan jelaskan pakai Hukum Lenz.

### Kunci Jawaban

1. ε = −N·(ΔΦ/Δt) = −200·(0,03/0,2) = −200·0,15 = **−30 V**, besarnya **30 V**.
2. Φ_awal = 0,5·0,02 = 0,01 Wb; Φ_akhir = 0,1·0,02 = 0,002 Wb; ΔΦ = −0,008 Wb.
   ε = −100·(−0,008/0,1) = −100·(−0,08) = **+8 V**, besarnya **8 V** (arus menahan fluks yang turun).
3. ε = N·(ΔΦ/Δt) → 60 = 150·(ΔΦ/0,05) → ΔΦ = 60·0,05/150 = 3/150 = **0,02 Wb**.
4. Arah arus (dan simpangan jarum) ditentukan apakah fluks **naik atau turun**. Saat magnet
   *masuk* fluks naik → arus satu arah. Untuk membalik arah arus, balik arah perubahan fluks:
   **(a)** tarik magnet **keluar** lagi (fluks turun → arus berbalik), atau **(b)** lilit ulang/
   sambungkan kumparan dengan arah lilitan terbalik. Hukum Lenz: arus selalu melawan, jadi
   "masuk" dan "keluar" menghasilkan arus berlawanan → jarum menyimpang ke sisi berlawanan.

## Rangkuman

- Yang menimbulkan GGL induksi adalah **perubahan fluks**, bukan besar fluks — magnet diam
  tidak menghasilkan listrik sama sekali.
- Fluks Φ = B·A·cos θ bisa berubah lewat **tiga cara**: ubah B, ubah A, atau ubah θ.
- Rumus Faraday: ε = −N·(ΔΦ/Δt). GGL makin besar bila fluks berubah lebih cepat atau lilitan
  lebih banyak.
- Tanda minus = **Hukum Lenz**: arus induksi selalu melawan perubahan fluks yang menimbulkannya.
- Hukum Lenz adalah wujud **kekekalan energi** — listrik berasal dari usaha mekanik, tidak gratis.
