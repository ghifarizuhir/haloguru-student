---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Kemagnetan dan Induksi Elektromagnetik

Pernahkah kamu bertanya-tanya bagaimana mungkin sebuah magnet yang digerakkan bisa
menyalakan lampu tanpa baterai? Atau mengapa di pinggir jalan ada gardu listrik (trafo)?
Bab ini akan menjawab semua itu. Kita akan belajar bagaimana **listrik dan magnet saling
terhubung** — sebuah hubungan yang menjadi dasar hampir semua teknologi listrik modern:
pembangkit listrik, jaringan PLN, motor listrik, sampai kereta cepat maglev.

Sebelum mulai, ingat kembali beberapa hal dari pelajaran sebelumnya:
- **Arus listrik** (I) adalah aliran muatan listrik, satuannya ampere (A).
- **Magnet** punya dua kutub: utara (U) dan selatan (S). Kutub sejenis tolak-menolak,
  kutub berbeda tarik-menarik.
- Kita akan banyak memakai **sudut** dan fungsi **sin θ** serta **cos θ**, jadi siapkan
  kalkulatormu.

Materi ini tersusun bertahap, seperti anak tangga:

medan magnet → gaya magnetik (Lorentz) → fluks magnetik → induksi (Faraday-Lenz) →
induktansi → penerapan (generator, trafo, motor).

Ikuti pelan-pelan, satu per satu.

---

## 1. Medan Magnet di Sekitar Kawat Berarus

Pada tahun 1820, seorang ilmuwan bernama **Hans Christian Oersted** menemukan sesuatu yang
mengejutkan: ketika jarum kompas didekatkan ke kawat yang dialiri arus listrik, jarum itu
**menyimpang**. Artinya, **arus listrik menghasilkan medan magnet** di sekitarnya. Listrik
dan magnet ternyata bersaudara.

Medan magnet diberi simbol **B** dan satuannya **tesla (T)**. Medan magnet adalah besaran
**vektor** — punya besar dan arah.

### Cara menentukan arah: kaidah tangan kanan

Untuk kawat lurus, gunakan **kaidah tangan kanan**: acungkan ibu jari tangan kananmu ke
arah arus listrik (I), maka keempat jari yang menggenggam kawat menunjukkan **arah putaran
medan magnet** mengelilingi kawat.

Bayangkan kamu menggenggam sebuah pensil dengan ibu jari menunjuk ke atas — itulah arah
arus, dan jari-jarimu yang melingkar adalah arah medan magnetnya.

### Besar medan magnet

Besar medan magnet bergantung pada **bentuk** penghantarnya. Di sini muncul sebuah
konstanta penting bernama permeabilitas ruang hampa:

μ₀ = 4π × 10⁻⁷ T·m/A

Tiga bentuk yang perlu kamu kenal:

- **Kawat lurus panjang**, pada jarak a dari kawat:
  B = (μ₀ · I) / (2π · a)
  Makin jauh dari kawat (a besar), makin lemah medannya.

- **Kawat melingkar** berjari-jari R dengan N lilitan, diukur di pusatnya:
  B = (μ₀ · N · I) / (2R)

- **Solenoida** (kumparan panjang) dengan n lilitan tiap meter:
  B = μ₀ · n · I

Solenoida menghasilkan medan magnet yang **seragam dan kuat** di bagian dalamnya. Inilah
sebabnya solenoida dipakai sebagai **elektromagnet** — magnet yang bisa dinyalakan dan
dimatikan dengan saklar.

> **Tips arah:** Untuk kawat melingkar dan solenoida, genggam kumparan dengan tangan kanan
> searah arus. Ibu jarimu akan menunjuk ke arah **kutub utara** magnet yang dihasilkan.

---

## 2. Gaya Magnetik (Gaya Lorentz)

Tadi kita lihat arus menghasilkan medan magnet. Sekarang kebalikannya: apa yang terjadi
pada muatan atau kawat berarus **di dalam** medan magnet? Jawabannya: muncul gaya yang
disebut **gaya Lorentz**.

### a. Gaya pada muatan yang bergerak

Sebuah muatan q yang bergerak dengan kecepatan v di dalam medan magnet B akan mengalami
gaya:

F = q · v · B · sin θ

di mana θ adalah sudut antara arah gerak muatan (v) dan arah medan magnet (B).

Perhatikan sifat penting dari sin θ:
- Gaya **paling besar** saat muatan bergerak **tegak lurus** medan (θ = 90°, sin 90° = 1).
- Gaya **nol** saat muatan bergerak **sejajar** medan (θ = 0°, sin 0° = 0). Kalau gerakmu
  searah medan, kamu tidak merasakan gaya magnetik sama sekali.

Arah gayanya selalu **tegak lurus** terhadap bidang yang dibentuk oleh v dan B.

### b. Gaya pada kawat berarus

Karena arus listrik sebenarnya adalah muatan yang bergerak, maka kawat berarus di dalam
medan magnet juga mengalami gaya:

F = B · I · L · sin θ

dengan I arus, L panjang kawat yang berada dalam medan, dan θ sudut antara arah arus dan
medan magnet.

**Cara menentukan arah gaya (kaidah tangan kanan):** arahkan keempat jari ke arah arus
(I), lalu tekuk jari ke arah medan (B), maka **ibu jari** menunjukkan arah gaya (F).

> **Analogi:** Bayangkan kamu mendorong sesuatu — arus, medan, dan gaya selalu saling tegak
> lurus, seperti tiga sisi sudut ruangan yang bertemu di satu pojok.

### Contoh Soal 1

Sebuah kawat lurus sepanjang 0,5 m dialiri arus 4 A dan berada **tegak lurus** di dalam
medan magnet 0,3 T. Hitung besar gaya Lorentz pada kawat.

**Penyelesaian:**
Karena kawat tegak lurus medan, θ = 90° sehingga sin θ = 1.

F = B · I · L · sin θ
F = 0,3 · 4 · 0,5 · 1
F = **0,6 N**

Arahnya tegak lurus terhadap kawat dan medan, sesuai kaidah tangan kanan.

### Contoh Soal 2

Sebuah partikel bermuatan 2 × 10⁻⁶ C bergerak dengan kecepatan 5 × 10⁴ m/s membentuk sudut
30° terhadap medan magnet 0,8 T. Hitung gaya Lorentz pada partikel.

**Penyelesaian:**
Ingat sin 30° = 0,5.

F = q · v · B · sin θ
F = (2 × 10⁻⁶) · (5 × 10⁴) · 0,8 · 0,5
F = **0,04 N**

---

## 3. Fluks Magnetik

Sebelum masuk ke induksi, kita perlu satu konsep jembatan: **fluks magnetik**.

Bayangkan medan magnet sebagai sekumpulan garis-garis yang menembus sebuah bidang (misalnya
permukaan sebuah lingkaran kawat). **Fluks magnetik** (simbol Φ, dibaca "fi", satuan
**weber/Wb**) adalah ukuran **berapa banyak garis gaya magnet yang menembus** bidang itu.

Φ = B · A · cos θ

dengan A luas bidang, dan θ sudut antara arah medan magnet dengan **garis normal** (garis
tegak lurus permukaan bidang).

- Fluks **paling besar** saat medan **tegak lurus bidang** (θ = 0°, cos 0° = 1) — semua
  garis menembus penuh.
- Fluks **nol** saat medan **sejajar bidang** (θ = 90°, cos 90° = 0) — garis hanya menyusur,
  tidak menembus.

> **Analogi:** Bayangkan hujan (garis medan) jatuh ke ember (bidang). Kalau ember menghadap
> lurus ke atas, banyak air masuk (fluks besar). Kalau ember dimiringkan menyamping,
> sedikit air masuk. Kalau ember dimiringkan sampai menghadap horizontal, hampir tidak ada
> air masuk (fluks nol).

Fluks magnetik inilah kunci yang menghubungkan kemagnetan dengan kelistrikan.

---

## 4. Induksi Elektromagnetik — Hukum Faraday-Lenz

Inilah jawaban dari pertanyaan di awal bab: bagaimana magnet bisa menghasilkan listrik.

**Michael Faraday** menemukan bahwa **perubahan fluks magnetik** yang menembus sebuah
kumparan akan menimbulkan **gaya gerak listrik (GGL) induksi** — dan karenanya, arus
listrik. Kuncinya bukan ada-tidaknya medan magnet, tapi **berubahnya** fluks.

Kalau magnet diam di dalam kumparan, tidak ada listrik. Tapi begitu magnet **digerakkan**
(masuk atau keluar), fluks berubah, dan listrik pun muncul. Itulah mengapa magnet harus
**digerakkan**.

Besar GGL induksi dirumuskan oleh **hukum Faraday**:

ε = −N · (ΔΦ / Δt)

dengan N jumlah lilitan, ΔΦ perubahan fluks, dan Δt selang waktu. Artinya:
- Makin **cepat** fluks berubah (Δt kecil), makin besar GGL.
- Makin **banyak** lilitan (N besar), makin besar GGL.

### Apa arti tanda minus? — Hukum Lenz

Tanda negatif menyatakan **hukum Lenz**: arah arus induksi selalu **melawan** perubahan
yang menimbulkannya.
- Kalau fluks **bertambah**, arus induksi berusaha **mengurangi**-nya.
- Kalau fluks **berkurang**, arus induksi berusaha **mempertahankan**-nya.

Mengapa selalu melawan? Karena ini wujud **kekekalan energi**. Listrik tidak muncul gratis
— ia berasal dari usaha (kerja) kita melawan gaya magnetik. Kalau arus induksi malah
membantu perubahan, kita akan dapat energi tanpa usaha, dan itu mustahil.

### Contoh Soal 3

Sebuah kumparan dengan 300 lilitan mengalami perubahan fluks magnetik dari 0,05 Wb menjadi
0,01 Wb dalam waktu 0,1 s. Hitung besar GGL induksi yang timbul.

**Penyelesaian:**
Hitung dulu perubahan fluks:
ΔΦ = Φakhir − Φawal = 0,01 − 0,05 = −0,04 Wb

ε = −N · (ΔΦ / Δt)
ε = −300 · (−0,04 / 0,1)
ε = −300 · (−0,4)
ε = **120 V**

Jadi besar GGL induksi 120 V (arah arusnya melawan berkurangnya fluks).

---

## 5. Induktansi Diri

Ada gejala menarik: ketika arus pada sebuah kumparan **berubah**, fluks yang dihasilkannya
sendiri juga berubah. Akibatnya, muncul GGL induksi yang **melawan perubahan arus itu
sendiri**. Gejala ini disebut **induktansi diri** (simbol L, satuan **henry/H**).

ε = −L · (ΔI / Δt)

Komponen bernama **induktor** (yang bentuknya kumparan) memanfaatkan sifat ini untuk
**menyimpan energi** dalam bentuk medan magnet dan menjaga arus tetap stabil dalam
rangkaian. Energi yang tersimpan dalam induktor:

W = ½ · L · I²

---

## 6. Penerapan: Generator, Transformator, dan Motor

Sekarang bagian yang paling dekat dengan kehidupan sehari-hari.

### a. Generator — mesin pembuat listrik

Generator mengubah **energi gerak menjadi energi listrik** berdasarkan induksi. Caranya:
sebuah kumparan **diputar** di dalam medan magnet. Karena terus berputar, fluks yang
menembusnya berubah-ubah terus, sehingga timbul GGL induksi bolak-balik (AC).

Inilah prinsip semua pembangkit listrik: PLTA (tenaga air memutar turbin), PLTU (uap), dan
PLTB (angin). Apa pun sumbernya, intinya sama: **memutar kumparan dalam medan magnet**.

### b. Transformator — pengubah tegangan

Transformator (trafo) mengubah besar tegangan AC. Ia punya dua kumparan — **primer** dan
**sekunder** — yang dililitkan pada inti besi yang sama. Pada trafo **ideal** berlaku:

Vp / Vs = Np / Ns

dengan Vp, Vs tegangan dan Np, Ns jumlah lilitan (p = primer, s = sekunder).

- Jika Np > Ns → **trafo step-down** (menurunkan tegangan).
- Jika Np < Ns → **trafo step-up** (menaikkan tegangan).

Pada trafo ideal, daya kekal:

Vp · Ip = Vs · Is

**Mengapa penting?** Listrik dari pembangkit dinaikkan tegangannya (step-up) agar bisa
dikirim jarak jauh dengan rugi daya kecil, lalu diturunkan lagi (step-down) di gardu dekat
rumahmu sebelum dipakai. Itulah fungsi trafo di pinggir jalan.

### c. Motor Listrik — kebalikan generator

Motor listrik adalah **kebalikan** generator: ia mengubah **energi listrik menjadi energi
gerak**, memanfaatkan gaya Lorentz. Arus yang mengalir dalam kumparan di dalam medan magnet
menghasilkan gaya yang **memutar rotor**.

Prinsip ini menggerakkan kipas angin, pompa air, mesin cuci, sampai motor dan mobil
listrik.

### Contoh Soal 4

Sebuah transformator ideal memiliki 1.100 lilitan primer dan 100 lilitan sekunder. Tegangan
primer 220 V. Hitung tegangan sekunder dan tentukan jenis trafonya.

**Penyelesaian:**
Vp / Vs = Np / Ns
220 / Vs = 1.100 / 100

Vs = (220 · 100) / 1.100
Vs = 22.000 / 1.100
Vs = **20 V**

Karena Np > Ns (lilitan primer lebih banyak) dan tegangan turun, ini adalah
**trafo step-down**.

---

## 7. Ringkasan Rumus

Simpan tabel ini sebagai contekan cepat saat mengerjakan soal.

| Konsep | Rumus |
| --- | --- |
| Medan magnet kawat lurus | B = (μ₀ · I) / (2π · a) |
| Medan magnet pusat lingkaran | B = (μ₀ · N · I) / (2R) |
| Medan magnet solenoida | B = μ₀ · n · I |
| Gaya Lorentz pada muatan | F = q · v · B · sin θ |
| Gaya Lorentz pada kawat | F = B · I · L · sin θ |
| Fluks magnetik | Φ = B · A · cos θ |
| GGL induksi (Faraday-Lenz) | ε = −N · (ΔΦ / Δt) |
| GGL induksi diri | ε = −L · (ΔI / Δt) |
| Transformator ideal | Vp / Vs = Np / Ns ; Vp · Ip = Vs · Is |

---

## Rangkuman Singkat

- **Arus menghasilkan medan magnet** (Oersted); arahnya pakai kaidah tangan kanan.
- **Muatan/kawat berarus dalam medan magnet mengalami gaya Lorentz** (F = q·v·B·sin θ atau
  F = B·I·L·sin θ).
- **Fluks magnetik** (Φ = B·A·cos θ) mengukur banyaknya garis medan yang menembus bidang.
- **Perubahan fluks menghasilkan listrik** — inilah induksi (Faraday). Tanda minus = hukum
  Lenz: arus induksi selalu melawan perubahan, demi kekekalan energi.
- **Generator, trafo, dan motor** adalah penerapan langsung dari prinsip-prinsip ini di
  kehidupan sehari-hari.

Selamat, kamu sudah menelusuri seluruh anak tangga dari magnet hingga listrik. Coba
sekarang perhatikan alat-alat listrik di rumahmu — kamu pasti bisa menebak konsep mana yang
bekerja di baliknya.
