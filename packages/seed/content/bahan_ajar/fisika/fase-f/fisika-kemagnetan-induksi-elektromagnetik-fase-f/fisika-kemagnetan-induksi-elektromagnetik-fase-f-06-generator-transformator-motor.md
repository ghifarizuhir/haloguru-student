---
source_slug: fisika-kemagnetan-induksi-elektromagnetik-fase-f
part: 6
part_title: Penerapan — Generator, Transformator, dan Motor
label: "Fisika - Kemagnetan & Induksi Elektromagnetik (Fase F) — Bahan Ajar · Bag. 6: Penerapan — Generator, Transformator, dan Motor"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "12"
bab_title: Kemagnetan dan Induksi Elektromagnetik
difficulty: Menantang (HOTS)
---
# Penerapan — Generator, Transformator, dan Motor

## Tujuan Bagian

Di bagian ini kita bongkar tiga mesin yang bikin dunia modern nyala. Setelah selesai, kamu bakal bisa:
- Menjelaskan **kenapa** generator menghasilkan listrik AC yang berbentuk sinus — sampai turun ke rumus GGL-nya.
- Menurunkan dan memakai rumus trafo, plus paham **kenapa** listrik dikirim di tegangan tinggi (bukan biar lebih "kuat").
- Mengerti motor sebagai kebalikan generator, dan kenapa ada yang namanya **GGL lawan**.
- Lolos dari jebakan yang paling sering bikin teman-temanmu salah hitung trafo dan rugi daya.

## Konsep Mendalam: Satu Hukum, Tiga Wajah

Tiga alat ini kelihatan beda, tapi nyawanya cuma dua: **hukum Faraday** (perubahan fluks bikin GGL) dan **gaya Lorentz** (arus dalam medan magnet kena gaya). Yuk kita kupas satu-satu.

**Generator — kenapa keluarannya sinus?**

Bayangin satu kumparan N lilitan, luas A, diputar dengan kecepatan sudut ω di dalam medan magnet B yang tetap. Fluks yang nembus kumparan itu Φ = B·A·cos θ. Karena kumparannya muter, sudutnya nggak diam — dia tumbuh seiring waktu: θ = ω·t. Jadi:

Φ = B·A·cos(ω·t)

Nah, hukum Faraday bilang GGL = −N·(ΔΦ/Δt). Kalau kamu turunkan cos(ωt) terhadap waktu, hasilnya −ω·sin(ωt). Tanda minusnya saling makan, jadi:

ε = N·B·A·ω·sin(ω·t)

Lihat bentuknya — **sinus**! Itulah kenapa listrik PLN bolak-balik (AC) dan kalau diplot kelihatan gelombang naik-turun. Puncaknya, GGL maksimum, adalah:

ε_maks = N·B·A·ω

Coba pikirkan kapan GGL paling besar. Bukan saat kumparan tegak lurus medan (fluks maksimum), tapi justru saat kumparan **sejajar** medan — di situ fluksnya nol tapi **lajunya berubah** paling cepat. Ingat: yang bikin GGL itu **perubahan** fluks, bukan besar fluksnya. Intuisi ini sering kebalik di kepala siswa.

**Transformator — kenapa Vp/Vs = Np/Ns?**

Trafo dua kumparan dililit di inti besi yang sama, jadi fluks Φ yang sama lewat di kedua kumparan. Tiap satu lilitan ngerasain GGL yang sama besar, yaitu ΔΦ/Δt. Maka:
- Primer N_p lilitan → V_p = N_p · (ΔΦ/Δt)
- Sekunder N_s lilitan → V_s = N_s · (ΔΦ/Δt)

Bagi keduanya, faktor (ΔΦ/Δt) yang sama itu coret, tinggal:

V_p / V_s = N_p / N_s

Makanya tegangan cuma ikut **perbandingan lilitan**. Mau dinaikkan? Tambah lilitan sekunder. Mau diturunkan? Kurangi. Dan karena energi nggak boleh muncul dari ketiadaan, pada trafo ideal daya masuk = daya keluar:

V_p · I_p = V_s · I_s

Konsekuensi penting: kalau tegangan **naik**, arus pasti **turun** dengan perbandingan kebalikan. Trafo nggak ngasih daya gratis — dia cuma tukar tegangan dengan arus.

**Motor — generator yang dibalik.**

Kalau generator kasih arus karena diputar, motor diputar karena dikasih arus. Arus lewat kumparan dalam medan magnet → tiap sisi kumparan kena gaya Lorentz F = B·I·L, dua sisi yang berlawanan arah arusnya kena gaya berlawanan → terbentuk **torsi** → kumparan muter. Yang menarik: begitu motor muter, dia juga jadi generator dadakan yang bikin GGL melawan arus sumber — namanya **GGL lawan (back-EMF)**. Inilah kenapa motor yang macet (nggak bisa muter) gampang kebakar: tanpa putaran, nggak ada GGL lawan, arus membludak.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Trafo ideal punya N_p = 1.100 lilitan dan N_s = 100 lilitan. Tegangan primer 220 V. Cari tegangan sekunder dan tentukan jenisnya.

*Pembahasan:*
Pakai V_p/V_s = N_p/N_s → 220/V_s = 1.100/100.
V_s = (220 × 100) / 1.100 = 22.000 / 1.100 = **20 V**.
Karena N_p > N_s dan tegangan turun (220 → 20 V), ini **trafo step-down**. Tinggal masuk rumus.

**Contoh 2 — Menengah.** Generator sederhana: 200 lilitan, luas kumparan 0,01 m², medan B = 0,5 T, diputar 50 putaran per detik. Berapa GGL maksimumnya?

*Pembahasan:*
"50 putaran per detik" itu frekuensi f = 50 Hz, jadi ω = 2π·f = 2π·50 = 100π ≈ 314 rad/s.
ε_maks = N·B·A·ω = 200 · 0,5 · 0,01 · 314.
Hitung pelan: 200 · 0,5 = 100; 100 · 0,01 = 1; 1 · 314 = **314 V**.
Jadi tegangan puncaknya sekitar 314 V. (Catatan: tegangan efektif/rms-nya ε_maks/√2 ≈ 222 V — kebetulan mirip PLN, bukan kebetulan desain.)

**Contoh 3 — Menantang (HOTS).** Pembangkit menghasilkan daya 100 kW. Listrik dikirim lewat kabel ber-hambatan total 4 Ω. Bandingkan rugi daya di kabel kalau dikirim pada 1.000 V versus 100.000 V.

*Pembahasan:*
Kuncinya: rugi daya di kabel itu P_rugi = I²·R, jadi yang nentukan adalah **arus**, bukan tegangan langsung. Arus kita cari dari P = V·I → I = P/V.

Pada 1.000 V: I = 100.000 / 1.000 = 100 A → P_rugi = (100)² · 4 = 10.000 · 4 = **40.000 W = 40 kW**. Artinya 40% daya hangus jadi panas di kabel. Boros parah!

Pada 100.000 V: I = 100.000 / 100.000 = 1 A → P_rugi = (1)² · 4 = **4 W**. Nyaris nol.

Tegangan dinaikkan 100×, arus turun 100×, dan karena rugi ikut **kuadrat** arus, rugi turun 100² = 10.000×. Itulah alasan sebenarnya listrik dikirim di tegangan tinggi — bukan biar "lebih bertenaga", tapi biar arusnya kecil dan kabelnya nggak jadi pemanas raksasa.

## Miskonsepsi Umum

- ❌ "Trafo bisa nambah daya, makanya tegangan bisa naik." → ✅ Trafo **nggak menciptakan energi**. Saat tegangan naik (step-up), arus turun dengan perbandingan persis kebalikan, jadi V·I tetap. Yang dipertukarkan tegangan lawan arus, bukan daya yang nambah.
- ❌ "Trafo bisa dipakai buat baterai/aki (arus DC)." → ✅ Trafo cuma jalan dengan **AC**. Butuh fluks yang **berubah** supaya ada induksi. Arus DC yang konstan bikin fluks konstan → ΔΦ/Δt = 0 → nggak ada GGL di sekunder. Pasang trafo ke DC malah cuma bikin kumparan panas.
- ❌ "GGL generator paling besar pas fluks paling besar (kumparan tegak lurus medan)." → ✅ Justru sebaliknya. GGL maksimum saat fluks **nol** (kumparan sejajar medan), karena di situ **laju perubahan** fluks paling cepat. GGL ikut ΔΦ/Δt, bukan Φ.
- ❌ "Listrik dikirim tegangan tinggi biar sampainya 'lebih kuat'." → ✅ Tujuannya nurunin **arus**. Rugi kabel = I²R; arus kecil → rugi kecil. Tegangan tinggi cuma cara buat dapat arus kecil di daya yang sama.

## Koneksi & Aplikasi

- **Nyambung ke seluruh bab ini:** generator = penerapan langsung hukum Faraday (Bag. fluks & induksi), motor = penerapan langsung gaya Lorentz (Bag. gaya magnetik). Dua tema besar bab ini ketemu di sini.
- **Generator ⇄ motor itu satu alat yang sama** dijalankan dua arah. Pada mobil/motor listrik, saat ngerem, motornya "dibalik" jadi generator buat ngisi ulang baterai — namanya **pengereman regeneratif**. Energi gerak yang biasanya terbuang jadi panas rem, di sini ditangkap balik jadi listrik.
- **Di rumahmu:** charger HP, adaptor laptop, sampai trafo di tiang listrik depan rumah — semuanya step-down dari ribuan/ratusan volt ke level aman. Sementara dari pembangkit ke kota, jaringan SUTET 150–500 kV adalah step-up raksasa demi nekan rugi I²R sepanjang ratusan kilometer.

## Latihan Mandiri

Coba dulu sendiri, baru intip kunci ya.

1. Trafo step-up ideal: V_p = 110 V, N_p = 50, N_s = 1.500. Berapa V_s?
2. Trafo ideal dipakai charger: V_p = 220 V, V_s = 5 V, dan arus sekunder I_s = 2 A. Berapa arus primer I_p? (anggap ideal)
3. Generator 100 lilitan, luas 0,02 m², B = 0,4 T diputar pada ω = 100 rad/s. Hitung ε_maks.
4. Sebutkan kenapa trafo nggak bekerja pada sumber arus searah (DC).
5. (HOTS) Daya 50 kW dikirim lewat kabel 5 Ω. Bandingkan rugi daya pada 500 V vs 50.000 V, lalu jelaskan kenapa selisihnya sebesar itu.

## Kunci Jawaban

1. V_s/V_p = N_s/N_p → V_s = 110 · (1.500/50) = 110 · 30 = **3.300 V**.
2. Trafo ideal: V_p·I_p = V_s·I_s → I_p = (5 · 2)/220 = 10/220 ≈ **0,045 A** (45 mA). Arus primer kecil karena tegangannya jauh lebih tinggi.
3. ε_maks = N·B·A·ω = 100 · 0,4 · 0,02 · 100 = **80 V**.
4. DC bikin fluks **konstan** → ΔΦ/Δt = 0 → nggak ada GGL induksi di sekunder. Trafo butuh fluks berubah, jadi cuma jalan dengan AC.
5. Pada 500 V: I = 50.000/500 = 100 A → P_rugi = 100²·5 = **50.000 W**. Pada 50.000 V: I = 50.000/50.000 = 1 A → P_rugi = 1²·5 = **5 W**. Tegangan naik 100×, arus turun 100×, dan rugi ikut kuadrat arus → turun 10.000×.

## Rangkuman

- **Generator**: kumparan berputar bikin Φ = B·A·cos(ωt) → ε = N·B·A·ω·sin(ωt). Keluarannya AC (sinus), puncaknya ε_maks = N·B·A·ω. GGL maksimum saat fluks nol, karena yang penting laju perubahannya.
- **Trafo ideal**: V_p/V_s = N_p/N_s dan V_p·I_p = V_s·I_s. Tegangan naik → arus turun, daya tetap. Hanya jalan dengan AC.
- **Motor**: kebalikan generator — arus dalam medan magnet kena gaya Lorentz → torsi → putaran; muncul GGL lawan saat berputar.
- **Transmisi tegangan tinggi**: tujuannya nekan arus, karena rugi kabel = I²R. Naikkan tegangan → arus kecil → rugi turun secara kuadrat.
- Generator, trafo, dan motor adalah satu rantai: gerak → listrik → distribusi → gerak/lampu di rumahmu.
