---
source_slug: fisika-arus-bolak-balik-fase-f
part: 3
part_title: Komponen R, L, dan C pada Rangkaian AC
label: "Fisika - Arus Bolak-Balik (AC) (Fase F) — Bahan Ajar · Bag. 3: Komponen R, L, dan C pada Rangkaian AC"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Arus Bolak-Balik (AC)
difficulty: Menantang (HOTS)
---
# Komponen R, L, dan C pada Rangkaian AC

## Tujuan Bagian

Di bagian ini kita bedah satu-satu bagaimana tiga komponen — resistor, induktor, dan
kapasitor — bereaksi waktu dialiri arus bolak-balik. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** induktor bikin arus telat dan kapasitor bikin arus duluan — bukan
  cuma hafal "L telat, C duluan".
- Menurunkan dari mana asal rumus X_L = ωL dan X_C = 1/(ωC), bukan sekadar memasukkan angka.
- Menghitung reaktansi dan arus dari santai sampai soal yang bikin mikir (HOTS).
- Lolos dari jebakan klasik: nyangka reaktansi itu sama dengan hambatan biasa.

## Konsep Mendalam: Kenapa Arus Bisa "Telat" atau "Duluan"?

Di ringkasan kamu sudah dengar: resistor sefase, induktor bikin tegangan mendahului arus
90°, kapasitor kebalikannya. Tapi pertanyaan yang jarang dijawab: **kenapa** sih bisa ada
yang "telat" atau "duluan"? Bukannya tegangan dan arus itu pasangan yang harusnya jalan
bareng?

Kuncinya: pada AC, **semuanya berubah terus-terusan** mengikuti sinus. Dan setiap komponen
punya "kebiasaan" sendiri dalam menanggapi perubahan itu.

**Resistor — si jujur.** Resistor cuma peduli pada **nilai tegangan saat itu**, bukan pada
apakah tegangan lagi naik atau turun. Hukum Ohm berlaku tiap saat: i = v/R. Jadi pas v
maksimum, i juga maksimum; pas v nol, i nol. Mereka **sefase** — kompak kayak dua orang
jalan beriringan. Dan karena R nggak peduli seberapa cepat tegangan berubah, **frekuensi
nggak ngaruh** ke nilai R.

**Induktor — si pelawan perubahan.** Induktor itu kumparan. Sifat dasarnya (Hukum
Faraday–Lenz): ia melawan **perubahan arus** dengan membangkitkan GGL lawan,
v = L·(Δi/Δt). Perhatikan baik-baik — tegangan induktor nggak bergantung pada **besar**
arus, tapi pada **seberapa cepat arus berubah** (kemiringan grafik arus).

Nah coba pikirkan. Kapan arus sinus berubah paling cepat? Bukan di puncak — di puncak arus
lagi "ngerem", kemiringannya nol. Arus berubah paling cepat justru pas **melewati nol**.
Berarti tegangan induktor maksimum saat arus = 0, dan tegangan induktor = 0 saat arus
maksimum. Geser grafiknya, dan kamu dapati tegangan **mendahului** arus seperempat putaran =
**90°**. Itu sebabnya arus "telat": induktor selalu menahan arus naik dulu, baru
melepasnya.

Seberapa besar perlawanannya? Karena v = L·(Δi/Δt) dan untuk sinus i = I·sin(ωt) laju
perubahannya ikut ω, puncak tegangan jadi V = ωL·I. Bandingkan dengan bentuk V = I·X, maka:

> **X_L = ωL = 2π·f·L** (satuan Ω)

Makin tinggi frekuensi → arus berubah makin cepat → induktor makin "marah" → **X_L makin
besar**. Pada DC (f = 0), arus konstan, nggak ada perubahan, X_L = 0 — induktor cuma jadi
kawat biasa.

**Kapasitor — si pengumpul muatan.** Kapasitor menyimpan **muatan**: q = C·v. Arus itu
laju aliran muatan, i = Δq/Δt = C·(Δv/Δt). Jadi sekarang yang dibalik: **arus** kapasitor
bergantung pada seberapa cepat **tegangan** berubah. Pas tegangan melewati nol (berubah
tercepat), arus maksimum; pas tegangan di puncak (berhenti berubah), arus nol. Hasilnya
**arus mendahului tegangan 90°** — persis cermin dari induktor.

Puncaknya: I = ωC·V, jadi V = I/(ωC). Bandingkan V = I·X:

> **X_C = 1/(ωC) = 1/(2π·f·C)** (satuan Ω)

Makin tinggi frekuensi → tegangan berubah makin cepat → arus makin gampang ngalir →
**X_C makin kecil**. Pada DC (f = 0), tegangan diam, nggak ada arus, X_C = ∞ — kapasitor
memblokir DC total.

**Satu peringatan penting soal makna fisis.** R itu **hambatan** yang membuang energi jadi
panas. X_L dan X_C itu **reaktansi** — mereka memang menghambat (satuannya sama, Ω), tapi
**nggak membuang energi**. Induktor dan kapasitor cuma **menyimpan lalu mengembalikan**
energi tiap setengah siklus: induktor di medan magnet, kapasitor di medan listrik. Itu
beda besar yang nanti jadi inti pembahasan daya AC.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Induktor 0,5 H disambung ke sumber AC dengan ω = 100 rad/s dan
tegangan efektif 100 V. Cari X_L dan arus efektifnya.

*Pembahasan:*
X_L = ωL = 100 × 0,5 = **50 Ω**.
I_ef = V_ef / X_L = 100 / 50 = **2 A**. Selesai — tinggal masukkan rumus.

**Contoh 2 — Menengah.** Kapasitor 50 μF (= 50 × 10⁻⁶ F) disambung ke sumber AC 220 V
dengan frekuensi 50 Hz. Cari X_C dan arus efektifnya. (pakai 2π·50 ≈ 314 rad/s)

*Pembahasan:*
Hitung ω dulu: ω = 2π·f = 2 × 3,14 × 50 = 314 rad/s.
X_C = 1/(ωC) = 1 / (314 × 50 × 10⁻⁶) = 1 / 0,0157 ≈ **63,7 Ω**.
I_ef = V_ef / X_C = 220 / 63,7 ≈ **3,45 A**.
Catatan: jangan lupa ubah μF ke F dulu — ini sumber salah paling sering.

**Contoh 3 — Menantang (HOTS).** Sebuah induktor dan sebuah kapasitor dipasang **terpisah**
ke sumber AC yang sama. Pada frekuensi 60 Hz keduanya kebetulan punya reaktansi sama
besar, 80 Ω. Kalau frekuensi sumber dinaikkan jadi 120 Hz, komponen mana yang sekarang
mengalirkan arus lebih besar, dan berapa perbandingan arusnya?

*Pembahasan:*
Frekuensi digandakan (×2). Ingat sifatnya:
- X_L sebanding f → X_L jadi 2 × 80 = **160 Ω**.
- X_C berbanding terbalik dengan f → X_C jadi 80 / 2 = **40 Ω**.
Arus ikut I = V/X, jadi arus berbanding terbalik dengan reaktansi.
Perbandingan arus: I_C : I_L = (V/40) : (V/160) = 160 : 40 = **4 : 1**.
Jadi **kapasitor** mengalirkan arus lebih besar — tepatnya 4 kali arus induktor. Masuk
akal: naikin frekuensi itu "ramah" buat kapasitor tapi "musuh" buat induktor.

## Miskonsepsi Umum

- ❌ "Reaktansi (X_L, X_C) itu sama saja dengan hambatan R, cuma beda nama." → ✅ Satuannya
  memang sama (Ω) dan dua-duanya menghambat arus, tapi maknanya beda. R **membuang** energi
  jadi panas; reaktansi **menyimpan lalu mengembalikan** energi tanpa kehilangan. Inilah
  kenapa nanti R dan X nggak boleh dijumlah langsung — harus lewat fasor (Pythagoras).
- ❌ "Di puncak tegangan, arus induktor juga maksimum." → ✅ Justru di puncak tegangan, arus
  induktor lagi **nol**. Mereka beda fase 90°. Yang menentukan tegangan induktor bukan besar
  arus, tapi **kecepatan perubahan** arus.
- ❌ "Frekuensi makin tinggi, semua komponen makin susah dilewati arus." → ✅ Cuma induktor
  yang begitu (X_L naik). Kapasitor malah **sebaliknya** — X_C turun, arus makin gampang
  lewat. Resistor cuek, R tetap.
- ❌ "Kapasitor dan induktor sama-sama menghabiskan daya seperti resistor." → ✅ Nggak.
  Rata-rata daya yang dipakai induktor dan kapasitor ideal selama satu siklus = **nol**.
  Mereka cuma "meminjam" energi lalu mengembalikannya. Hanya R yang benar-benar menyerap.

## Koneksi & Aplikasi

- **Nyambung ke bagian berikutnya (rangkaian RLC seri):** karena V_R sefase, V_L mendahului
  90°, dan V_C tertinggal 90°, ketiganya **nggak bisa dijumlah biasa**. Kamu bakal pakai
  diagram fasor dan impedansi Z = √(R² + (X_L − X_C)²). Konsep beda fase di sini adalah
  fondasinya — kuasai dulu di sini.
- **Resonansi & radio:** karena X_L naik dan X_C turun terhadap frekuensi, pasti ada satu
  frekuensi di mana X_L = X_C. Di situlah terjadi **resonansi** — prinsip yang dipakai tombol
  tuning radio buat memilih satu stasiun dari sekian banyak.
- **Sehari-hari:** kapasitor yang "membuang DC tapi melewatkan AC" dipakai sebagai
  **filter** di speaker (tweeter cuma kebagian nada tinggi/frekuensi tinggi), sedangkan
  induktor sebaliknya menyalurkan nada rendah ke woofer. Itu reaktansi yang bekerja.

## Latihan Mandiri

Kerjakan dulu sendiri, baru intip kunci ya.

1. Resistor 220 Ω dipasang ke sumber AC 110 V (efektif). Berapa arus efektifnya, dan apakah
   nilainya berubah kalau frekuensi sumber dinaikkan dua kali? Jelaskan.
2. Induktor 0,2 H dipasang ke sumber AC 50 Hz, 120 V efektif. Hitung X_L dan I_ef.
   (pakai 2π·50 ≈ 314)
3. Kapasitor mengalirkan arus 0,5 A saat dipasang ke sumber 100 V dengan ω = 250 rad/s.
   Berapa kapasitansi C-nya?
4. (HOTS) Sebuah induktor pada frekuensi tertentu punya X_L = 30 Ω, dan sebuah kapasitor
   pada frekuensi yang sama punya X_C = 30 Ω. Kalau frekuensi diturunkan jadi setengahnya,
   komponen mana yang reaktansinya sekarang lebih besar, dan berapa kali lipat?

### Kunci Jawaban

1. I = V/R = 110/220 = **0,5 A**. **Tidak berubah** kalau frekuensi naik — R tidak
   bergantung pada frekuensi.
2. X_L = ωL = 314 × 0,2 = **62,8 Ω**; I_ef = 120/62,8 ≈ **1,91 A**.
3. X_C = V/I = 100/0,5 = 200 Ω; dari X_C = 1/(ωC) → C = 1/(ω·X_C) = 1/(250×200) =
   1/50000 = **2 × 10⁻⁵ F = 20 μF**.
4. Frekuensi jadi ½. X_L sebanding f → jadi 15 Ω. X_C berbanding terbalik f → jadi 60 Ω.
   Jadi **kapasitor** sekarang reaktansinya lebih besar, tepatnya **4 kali** induktor
   (60 : 15).

## Rangkuman

- **Resistor:** V dan I **sefase**; R tetap, **tidak** bergantung frekuensi; satu-satunya
  yang membuang energi jadi panas.
- **Induktor:** V **mendahului** I 90° (arus telat) karena melawan perubahan arus;
  X_L = ωL **naik** bila frekuensi naik; pada DC, X_L = 0.
- **Kapasitor:** I **mendahului** V 90° (arus duluan) karena arus = laju perubahan muatan;
  X_C = 1/(ωC) **turun** bila frekuensi naik; pada DC, X_C = ∞ (memblokir DC).
- Trik ingat fase: **"ELI the ICE man"** — pada L tegangan (E) duluan, pada C arus (I) duluan.
- Reaktansi (X_L, X_C) **bukan** hambatan biasa: induktor & kapasitor ideal hanya menyimpan
  lalu mengembalikan energi, rata-rata dayanya nol.
