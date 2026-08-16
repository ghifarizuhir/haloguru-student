---
source_slug: fisika-fluida-statis-dinamis-fase-f
part: 5
part_title: Tegangan Permukaan dan Kapilaritas
label: "Fisika - Fluida Statis & Dinamis (Fase F) — Bahan Ajar · Bag. 5: Tegangan Permukaan dan Kapilaritas"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Fluida Statis dan Dinamis
difficulty: Sedang
---
# Tegangan Permukaan dan Kapilaritas

## Tujuan Bagian

Di ringkasan kamu sudah tahu *apa* itu tegangan permukaan dan kapilaritas. Di sini kita bedah *kenapa*-nya sampai ke rumus. Setelah selesai kamu bakal bisa:
- Menjelaskan dari mana tegangan permukaan muncul lewat ketidakseimbangan gaya antarmolekul — bukan cuma "permukaan menegang".
- Menurunkan dan memakai rumus γ = F/(2L) dan rumus kenaikan kapiler h = 2γ·cos θ / (ρ·g·r).
- Mengerjakan soal dari yang santai sampai HOTS, lengkap dengan satuan yang benar.
- Lolos dari jebakan klasik soal "selaput dua sisi" dan arah meniskus.

## Konsep Mendalam: Kenapa Permukaan Air Bisa "Menegang"?

Coba pikirkan satu molekul air yang berada jauh **di dalam** zat cair. Dia ditarik tetangganya (gaya **kohesi**) ke segala arah — atas, bawah, kiri, kanan — sama kuat, jadi tarikannya saling membatalkan. Resultannya nol. Molekul ini hidup tenang.

Sekarang pindah ke molekul yang ada **persis di permukaan**. Di atasnya cuma ada udara, yang tarikannya nyaris nol. Jadi dia ditarik ke bawah dan ke samping, **tapi tidak ada yang menarik ke atas**. Resultan gaya nettonya mengarah **ke dalam**. Akibatnya setiap molekul permukaan "ketarik" masuk, dan zat cair berusaha memperkecil luas permukaannya sekecil mungkin. Lapisan paling atas jadi terasa seperti membran karet yang dikencangkan.

Itulah kenapa tetesan air bebas berbentuk **bola**: di antara semua bentuk dengan volume sama, bola punya luas permukaan paling kecil. Alam itu malas — ia memilih bentuk yang energinya paling rendah.

**Yuk definisikan besarannya.** Tegangan permukaan γ (gamma) didefinisikan sebagai **gaya per satuan panjang** garis yang menahan selaput:

γ = F / L  (satuan N/m)

Bayangkan kamu mencelupkan kawat berbentuk U dengan kawat kecil yang bisa digeser sepanjang L, lalu kamu tarik selaput sabunnya. Selaput akan melawan tarikanmu. Tapi hati-hati di sini — selaput sabun punya **dua sisi** (depan dan belakang), jadi total panjang kontaknya 2L. Rumus jadi:

γ = F / (2L)

Untuk benda dengan satu permukaan (misalnya jarum di air), pakai L saja, bukan 2L. Inilah jebakan nomor satu yang nanti kita bahas lagi.

**Lalu kenapa air bisa naik di pipa sempit?** Masuk ke kapilaritas. Di sini ada dua gaya yang bertarung:
- **Kohesi** — tarikan air ke sesama air.
- **Adhesi** — tarikan air ke dinding pipa (zat lain).

Kalau adhesi menang (air "lebih suka" dinding kaca daripada sesama air), air merayap naik membasahi dinding, permukaannya jadi **cekung**. Kalau kohesi menang (seperti raksa, yang lebih suka berkumpul sendiri), air justru turun dan permukaannya **cembung**.

**Yuk turunkan rumus tinggi kenaikan h.** Air dalam pipa naik sampai gaya tegangan permukaan yang menarik kolom air ke atas seimbang dengan **berat** kolom air itu sendiri.

- Gaya ke atas: tegangan permukaan bekerja di sekeliling lingkaran dalam pipa (keliling = 2πr), dan komponen vertikalnya pakai cos θ (θ = sudut kontak). Jadi F_atas = γ · 2πr · cos θ.
- Gaya ke bawah: berat kolom air = ρ · g · V = ρ · g · (πr²·h).

Setimbangkan keduanya:

γ · 2πr · cos θ = ρ · g · πr² · h

Coret πr di kedua sisi, lalu pindahkan:

**h = 2γ·cos θ / (ρ·g·r)**

Perhatikan baik-baik bentuk akhirnya: h berbanding **terbalik dengan r**. Makin sempit pipanya, makin tinggi airnya naik. Ini bukan kebetulan — inilah kenapa air merayap tinggi sekali di pori tisu yang super halus, tapi cuma naik sedikit di sedotan biasa. Kalau cos θ negatif (θ > 90°, seperti raksa), h jadi negatif — artinya permukaan **turun**. Rumus yang sama menjelaskan naik dan turun sekaligus.

## Contoh Bertingkat

**Contoh 1 — Santai.** Sebuah kawat lurus panjang 5 cm diletakkan di permukaan air. Untuk mengangkatnya lepas dari permukaan dibutuhkan gaya tambahan 1,4 × 10⁻³ N (di luar beratnya). Berapa tegangan permukaan air? (selaput air menempel di dua sisi kawat)

*Pembahasan:*
L = 5 cm = 0,05 m. Karena selaput menarik dari dua sisi, panjang kontak = 2L = 0,1 m.
γ = F / (2L) = 1,4 × 10⁻³ / 0,1 = **1,4 × 10⁻² N/m** = 0,014 N/m.
Selesai — yang penting jangan lupa faktor 2-nya.

**Contoh 2 — Mulai mikir.** Air (γ = 0,072 N/m, ρ = 1000 kg/m³) naik dalam pipa kapiler kaca berjari-jari 0,2 mm. Sudut kontak air–kaca anggap 0° (cos 0° = 1), g = 10 m/s². Berapa tinggi air naik?

*Pembahasan:*
Ubah satuan dulu: r = 0,2 mm = 0,2 × 10⁻³ m = 2 × 10⁻⁴ m.
h = 2γ·cos θ / (ρ·g·r) = (2 · 0,072 · 1) / (1000 · 10 · 2 × 10⁻⁴)
Pembilang = 0,144. Penyebut = 1000 · 10 · 2 × 10⁻⁴ = 2.
h = 0,144 / 2 = **0,072 m = 7,2 cm**.
Masuk akal — pipa rambut tipis bikin air naik beberapa sentimeter.

**Contoh 3 — Menantang (HOTS).** Dua pipa kapiler kaca dicelup di air. Pipa B jari-jarinya **setengah** dari pipa A. Air di pipa A naik 4 cm. Tanpa hitung ulang dari nol, berapa kenaikan di pipa B? Lalu, kalau pipa A dipindah ke raksa (kohesi > adhesi, θ = 140°, cos 140° ≈ −0,77), apa yang terjadi pada permukaannya — naik atau turun?

*Pembahasan:*
Bagian 1: dari h = 2γcos θ/(ρgr), semua sama kecuali r. Jadi h berbanding terbalik dengan r → h ∝ 1/r. Kalau r dijadikan setengah, h jadi **dua kali lipat** → h_B = 2 · 4 = **8 cm**.
Bagian 2: cos 140° negatif, jadi h ikut negatif → permukaan raksa **turun** di bawah permukaan luar, dan meniskusnya **cembung**. Raksa "menolak" kaca karena lebih suka berkumpul sendiri.

## Miskonsepsi Umum

- ❌ "Jarum terapung di air karena lebih ringan / massa jenisnya lebih kecil dari air." → ✅ Massa jenis besi jelas lebih besar dari air. Yang menahannya adalah **selaput tegangan permukaan** yang melengkung dan mendorong ke atas; begitu selaput pecah (air dikasih sabun atau jarum ditenggelamkan), jarum langsung tenggelam.
- ❌ "Tegangan permukaan itu sama saja dengan gaya apung Archimedes." → ✅ Beda total. Gaya apung berasal dari selisih tekanan zat cair dan butuh benda mencelup. Tegangan permukaan adalah gaya garis di **lapisan permukaan**, satuannya N/m, bukan N. Anggang-anggang tak ditahan oleh apung, tapi oleh selaput.
- ❌ "Dalam rumus kawat, pakai γ = F/L." → ✅ Untuk selaput yang punya **dua sisi** (lapisan tipis sabun/air di kawat U), panjang kontaknya 2L, jadi γ = F/(2L). Lupa faktor 2 bikin jawaban dobel dari seharusnya.
- ❌ "Kapilaritas selalu menaikkan zat cair." → ✅ Hanya kalau adhesi > kohesi (cos θ positif). Untuk raksa, kohesi menang, sudut kontak > 90°, cos θ negatif → zat cair malah **turun**.

## Koneksi & Aplikasi

- **Nyambung ke tekanan hidrostatis (Bag. sebelumnya):** kenaikan kapiler h sebenarnya muncul karena selisih tekanan di bawah permukaan lengkung (tekanan Laplace). Kolom setinggi h itu persis menghasilkan tekanan ρgh yang mengimbangi — jadi ini perpanjangan langsung dari konsep tekanan zat cair.
- **Biologi tumbuhan:** air naik puluhan meter dari akar ke pucuk pohon lewat pembuluh xilem yang super tipis. Kapilaritas membantu, walau pada pohon tinggi sebagian besar ditarik oleh penguapan di daun (transpirasi).
- **Sehari-hari:** tisu dan kain handuk menyerap tumpahan karena seratnya membentuk ribuan kanal kapiler halus; sumbu kompor minyak menyedot bahan bakar ke atas; tembok rumah bisa lembap dari bawah karena air tanah merayap naik di pori bata. Sabun cuci bekerja dengan **menurunkan** γ air sehingga ia gampang menyelinap ke serat kain dan mengangkat kotoran.
- **Serangga yang berjalan di air:** anggang-anggang (water strider) bisa "berjalan" di permukaan air karena kakinya dilapisi rambut halus yang bersifat hidrofobik (menolak air). Rambut-rambut ini membuat air tidak membasahi kaki, dan distribusi berat serangga yang ringan pada beberapa titik kontak tidak cukup untuk memecahkan selaput permukaan. Tegangan permukaan air membentuk cekungan di setiap titik tumpu kaki, yang menghasilkan gaya reaksi ke atas yang menopang berat serangga. Jika kamu menambahkan sabun ke air (yang menurunkan γ), anggang-anggang akan tenggelam karena selaputnya melemah.
- **Mengapa tetesan air berbentuk bola:** di gravitasi nol (stasiun luar angkasa), air membentuk bola sempurna. Di Bumi, tetesan air juga berusaha membentuk bola, namun gravitasi "menekan" tetesan sehingga ia agak gepeng. Bentuk bola adalah konfigurasi dengan **energi permukaan minimum** untuk volume tertentu — permukaan bola adalah yang terkecil di antara semua bentuk dengan volume sama. Karena tegangan permukaan "ingin" meminimalkan luas permukaan, tetesan bebas selalu berusaha mendekati bentuk bola. Semakin kecil tetesan, semakin dominan tegangan permukaan dibanding gravitasi, sehingga tetesan embun kecil hampir sempurna bulat.
- **Aplikasi kapilaritas dalam pengobatan — tes darah:** dalam tes diagnostik, setetes darah ditempatkan di ujung strip kertas atau gelas tipis. Kapilaritas menarik darah masuk ke dalam celah sempit (kapiler) yang telah dilapisi reagen kimia. Saat darah bergerak naik, sel-sel darah terpisah berdasarkan ukuran dan berat jenisnya — plasma paling cepat, sel darah merah lebih lambat. Kecepatan rambat dan jarak yang ditempuh oleh komponen darah yang berbeda memberikan informasi diagnostik tentang kondisi pasien.
- **Gejala kapiler pada tanah — irigasi dan drainase:** di dalam tanah, pori-pori kecil bertindak sebagai pipa kapiler yang menarik air tanah ke atas dari permukaan air tanah. Inilah yang membuat tanah lapisan atas tetap lembab meskipun permukaan air tanah berada jauh di bawah. Petani memanfaatkan fenomena ini saat merancang sistem irigasi tetes — air disalurkan perlahan melalui pipa berlubang kecil sehingga kapilaritas menyebarkannya ke seluruh area akar. Sebaliknya, drainase tanah rawa bekerja dengan memperbesar pori-pori tanah (misalnya dengan pasir atau kerikil) sehingga kapilaritas berkurang dan air lebih mudah turun.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Kawat sepanjang 8 cm diletakkan di permukaan air. Gaya tambahan untuk melepasnya 1,152 × 10⁻² N (selaput dua sisi). Hitung tegangan permukaan air.
2. Air naik dalam pipa kapiler berjari-jari 0,5 mm setinggi berapa? (γ = 0,072 N/m, ρ = 1000 kg/m³, g = 10 m/s², θ = 0°).
3. Sebuah pipa kapiler menaikkan air 6 cm. Kalau pipa lain berjari-jari tiga kali lipat dicelup di air yang sama, berapa kenaikannya?
4. Jelaskan kenapa tetesan embun di pagi hari berbentuk hampir bulat, tapi kalau diteteskan di kaca yang sangat bersih ia malah melebar tipis.
5. (HOTS) Raksa (γ = 0,49 N/m, ρ = 13600 kg/m³, θ = 140°, cos 140° = −0,77) dalam pipa kaca r = 0,5 mm. Hitung h dan jelaskan tanda hasilnya.

## Kunci Jawaban

1. 2L = 0,16 m; γ = F/(2L) = 1,152 × 10⁻² / 0,16 = **0,072 N/m**.
2. r = 0,5 mm = 5 × 10⁻⁴ m; h = (2·0,072·1)/(1000·10·5 × 10⁻⁴) = 0,144/5 = **0,0288 m ≈ 2,88 cm**.
3. h ∝ 1/r, r jadi 3× → h jadi sepertiga → 6/3 = **2 cm**.
4. Embun bebas membentuk bola karena tegangan permukaan meminimalkan luas (energi terendah). Di kaca super bersih, adhesi air–kaca sangat kuat → air membasahi total (sudut kontak ≈ 0) → menyebar tipis, bukan menggumpal.
5. h = (2·0,49·(−0,77))/(13600·10·5 × 10⁻⁴) = (−0,7546)/(68) ≈ **−0,0111 m ≈ −1,11 cm**. Tanda negatif berarti raksa **turun** ~1,1 cm di bawah permukaan luar, meniskus cembung.

## Rangkuman

- Tegangan permukaan muncul karena molekul di permukaan ketarik ke dalam (gaya kohesi tak seimbang), bikin permukaan berlaku seperti selaput elastis; satuannya N/m.
- Rumus inti: γ = F/L (satu permukaan) atau **γ = F/(2L)** untuk selaput dua sisi — jangan lupa faktor 2.
- Kapilaritas = pertarungan kohesi vs adhesi: adhesi menang → air naik, meniskus cekung; kohesi menang (raksa) → turun, meniskus cembung.
- Tinggi kenaikan: **h = 2γ·cos θ / (ρ·g·r)** — berbanding terbalik dengan jari-jari, makin sempit pipa makin tinggi.
- cos θ negatif (θ > 90°) membuat h negatif → rumus yang sama menjelaskan naik **dan** turun.
