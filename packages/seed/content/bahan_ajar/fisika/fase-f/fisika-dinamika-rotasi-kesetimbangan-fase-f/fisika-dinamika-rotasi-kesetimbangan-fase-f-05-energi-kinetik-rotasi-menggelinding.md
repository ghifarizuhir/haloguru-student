---
source_slug: fisika-dinamika-rotasi-kesetimbangan-fase-f
part: 5
part_title: Energi Kinetik Rotasi dan Benda Menggelinding
label: "Fisika - Dinamika Rotasi & Kesetimbangan Benda Tegar (Fase F) — Bahan Ajar · Bag. 5: Energi Kinetik Rotasi dan Benda Menggelinding"
mata_pelajaran: Fisika
fase: Fase F
tingkat: "11"
bab_title: Dinamika Rotasi dan Kesetimbangan Benda Tegar
difficulty: Menantang (HOTS)
---

# Energi Kinetik Rotasi dan Benda Menggelinding

## Tujuan Bagian

Yuk kita bedah tuntas soal benda yang menggelinding. Setelah selesai bagian ini kamu bakal bisa:
- Menjelaskan **kenapa** benda berputar menyimpan energi, dan dari mana rumus ½·I·ω² itu datang.
- Memisahkan energi sebuah benda menggelinding jadi "jatah maju" (translasi) dan "jatah muter" (rotasi).
- Menurunkan sendiri rumus kecepatan di dasar bidang miring — bukan cuma hafal v = √(...).
- Menebak siapa pemenang lomba menggelinding cuma dari bentuknya, dan lolos dari jebakan yang sering bikin teman-temanmu salah.

## Konsep Mendalam: Energi yang "Ngumpet" di Putaran

Coba pikirkan dulu pertanyaan sederhana: roda gerinda yang berputar kencang itu — kalau kamu sentuh, kenapa bisa bikin terpental, padahal porosnya **diam di tempat**, nggak ke mana-mana? Pusatnya nggak pindah, tapi jelas ada energi di situ. Itulah **energi kinetik rotasi**: energi yang tersimpan murni dari gerak memutar.

**Dari mana rumusnya?** Bayangkan benda berputar sebagai kumpulan partikel kecil-kecil. Tiap partikel bermassa m bergerak melingkar dengan jari-jari r dari poros, jadi lajunya v = ω·r. Energi kinetik satu partikel = ½·m·v² = ½·m·(ω·r)² = ½·m·r²·ω². Sekarang jumlahkan semua partikel:

EK_rotasi = Σ ½·m·r²·ω² = ½·(Σ m·r²)·ω²

Nah, bagian Σ m·r² itu — "seberapa jauh massa tersebar dari poros" — persis definisi **momen inersia I**. Jadi:

EK_rotasi = ½ · I · ω²

Lihat polanya? Ini kembaran persis dari EK translasi = ½·m·v². Massa m diganti momen inersia I (peran "kelembaman" versi rotasi), laju v diganti laju sudut ω. Satuannya tetap **joule (J)**.

**Sekarang benda menggelinding — kenapa energinya dua-duanya?** Perhatikan roda yang melaju di jalan. Pusatnya pindah maju (itu **translasi**, v), sambil rodanya muter (itu **rotasi**, ω). Dua gerak ini terjadi bareng pada benda yang sama. Karena energi itu bisa dijumlahkan, total energinya ya tinggal dijumlah:

EK_total = ½·m·v² + ½·I·ω²
          (jatah maju)   (jatah muter)

Yang ngikat keduanya cuma satu syarat: **menggelinding tanpa slip** (nggak selip/ngepot). Kalau ban nggak selip, titik yang nyentuh tanah harus diam sesaat — dan itu memaksa:

v = ω · R

Artinya makin cepat muter, makin cepat maju, terkunci oleh jari-jari R. Inilah jembatan yang bikin kita bisa tukar ω jadi v/R kapan saja.

**Yuk turunkan kecepatan di dasar bidang miring.** Benda dilepas dari ketinggian h. Energi potensial m·g·h di atas berubah jadi EK_total di bawah (anggap nggak ada energi terbuang). Kekekalan energi:

m·g·h = ½·m·v² + ½·I·ω²

Ganti ω = v/R supaya semua dalam v:

m·g·h = ½·m·v² + ½·I·(v/R)² = ½·v²·(m + I/R²)

Keluarkan m: m·g·h = ½·m·v²·(1 + I/(m·R²)). Massa m coret di kedua ruas (lihat — m hilang!), lalu tinggal bereskan v:

v = √( 2·g·h / (1 + I/(m·R²)) )

**Makna fisisnya.** Bandingkan dengan benda yang cuma melorot tanpa muter: v = √(2·g·h). Bedanya cuma faktor (1 + I/(m·R²)) di penyebut. Faktor itu seperti "pajak rotasi" — sebagian energi gravitasi harus dipakai buat memutar benda, jadi sisa buat maju lebih sedikit, dan kecepatannya turun. Makin gemuk I/(m·R²)-nya, makin berat pajaknya, makin lambat.

Dan perhatikan: **m dan R lenyap** dari rumus akhir! Yang tersisa cuma I/(m·R²) — angka tak bersatuan yang cuma bergantung pada **bentuk** benda, bukan ukuran atau beratnya.

| Bentuk Benda | I/(m·R²) | Hasil |
|---|---|---|
| Bola pejal | 2/5 = 0,4 | Tercepat |
| Silinder pejal | 1/2 = 0,5 | Menengah |
| Cincin / silinder berongga | 1 | Terlambat |

**Penurunan percepatan linier:** Dari ΣF = m·a untuk translasi dan Στ = I·α untuk rotasi dengan α = a/R, kita dapat a = g·sin θ / (1 + I/(mR²)). Bola pejal: a = (5/7)g·sin θ. Cincin: a = ½g·sin θ.

## Contoh Bertingkat

**Contoh 1 — Mudah.** Piringan (silinder pejal) I = 0,02 kg·m² berputar ω = 10 rad/s. Berapa EK rotasi?

*Pembahasan:*
EK_rotasi = ½·I·ω² = ½·0,02·100 = **1 J**.

**Contoh 2 — Menengah.** Bola pejal 1 kg menggelinding tanpa slip dari h = 0,7 m. Cari v di dasar dan persentase energi untuk gerak maju.

*Pembahasan:*
I/(mR²) = 0,4. v = √(2·10·0,7 / 1,4) = √10 ≈ **3,16 m/s**.
Perbandingan EK translasi : rotasi = 1 : 0,4 = 5 : 2. Gerak maju = 5/7 ≈ **71%**, rotasi = 29%.

**Contoh 3 — Menantang (HOTS).** Cincin dan bola pejal, massa & jari-jari sama, dilepas bersamaan dari h = 1,4 m.

*Pembahasan:*
Cincin: v = √(28/2) = √14 ≈ 3,74 m/s. Bola: v = √(28/1,4) = √20 ≈ 4,47 m/s. Bola tiba duluan.

## Miskonsepsi Umum

- ❌ "Benda lebih berat menggelinding lebih cepat." → ✅ Massa coret dari rumus. Yang menentukan bentuk, bukan berat.
- ❌ "Menggelinding sama cepat dengan melorot bebas." → ✅ Lebih lambat karena sebagian energi dipakai memutar.
- ❌ "Jari-jari besar bikin lebih cepat." → ✅ R lenyap dari rumus. Bola kecil & besar (bentuk sama) tiba bersamaan.
- ❌ "Kalau ω = 0 di titik tertentu berarti energi rotasinya hilang." → ✅ Titik sentuh tanah diam sesaat, tapi EK rotasi tetap.

## Koneksi & Aplikasi

- **Nyambung ke momen inersia:** semua keunggulan di lomba menggelinding murni soal sebaran massa. Makin jauh massa dari poros → I makin besar → pajak rotasi makin mahal.
- **Nyambung ke kekekalan energi:** EP berubah jadi dua kantong EK (maju + muter) sekaligus — contoh paling bersih dari perubahan energi.
- **Di dunia nyata:** roda gila (flywheel) I besar untuk menyimpan energi. Roda sepeda balap I kecil agar mudah dipercepat. Yoyo meminjam energi ke rotasi lalu mengembalikannya.
- **Flywheel sebagai penyimpan energi:** stasiun luar angkasa dan beberapa mobil balap (seperti Formula 1) menggunakan sistem KERS (Kinetic Energy Recovery System) yang memanfaatkan flywheel. Saat mobil mengerem, energi kinetik translasi tidak dibuang sebagai panas di kampas rem — melainkan dipindahkan ke roda gila yang berputar. Energi tersimpan sebagai EK_rotasi = ½·I·ω². Saat akselerasi, putaran flywheel diperlambat dan energinya dikembalikan ke roda mobil. Sistem ini memungkinkan efisiensi bahan bakar yang jauh lebih tinggi.
- **Mengapa bola bowling melambat di lintasan:** saat bola bowling menggelinding di lintasan, ada dua jenis gesekan yang berperan: gesekan statis (yang membuatnya menggelinding tanpa slip) dan gesekan gelinding (rolling friction). Gesekan gelinding mengubah sebagian energi mekanik menjadi panas dan suara, sehingga baik kecepatan translasi maupun rotasi bola berkurang secara bertahap. Permukaan lintasan yang berminyak memperkecil gesekan sehingga bola mempertahankan energinya lebih lama.
- **Hubungan dengan tumbukan:** saat benda menggelinding menabrak benda lain, sebagian energi kinetik rotasi juga ikut "ditransfer" dalam tumbukan. Inilah yang membedakan tumbukan bola bilyar (menggelinding) dengan tumbukan kotak yang meluncur tanpa rotasi. Bola bilyar yang memiliki spin (backspin atau topspin) akan berperilaku berbeda setelah tumbukan karena energi rotasi ikut menentukan arah pantulnya.
- **Penerapan pada kendaraan:** mobil dan sepeda motor dirancang agar roda tidak selip saat akselerasi maupun pengereman. Sistem pengereman ABS (Anti-lock Braking System) bekerja dengan mencegah roda terkunci (berhenti berputar) saat pengereman mendadak — karena roda yang terkunci akan selip dan kehilangan kendali. ABS memastikan roda tetap menggelinding (tanpa slip) sehingga gaya gesek statis antara ban dan aspal tetap maksimal, memperpendek jarak pengereman.

## Latihan Mandiri

1. Roda I = 0,5 kg·m², ω = 4 rad/s. Berapa EK rotasi?
2. Silinder pejal (I/(mR²)=½) dari h = 1,5 m. Berapa v di dasar?
3. Bola pejal 2 kg, v_pusat = 3 m/s. Hitung EK total dan % rotasi.
4. (HOTS) Benda A massa & jari-jari 2× B, bentuk sama. Mana tiba duluan?
5. (HOTS) Cincin v = 2 m/s di dasar. Dari h berapa dilepas?

## Kunci Jawaban

1. EK = ½·0,5·16 = **4 J**.
2. v = √(30/1,5) = √20 ≈ **4,47 m/s**.
3. EK_total = ½·2·9·1,4 = **12,6 J**. Rotasi = 2/7 ≈ **29%**.
4. **Bersamaan** — massa & jari-jari coret, yang menentukan bentuk, dan bentuknya sama.
5. g·h = v² → h = 4/10 = **0,4 m**.

## Rangkuman

- **Energi kinetik rotasi** EK = ½·I·ω² adalah kembaran EK translasi (m → I, v → ω).
- Benda menggelinding: EK_total = ½·m·v² + ½·I·ω², dengan v = ω·R (tanpa slip).
- v di dasar: **v = √(2gh / (1 + I/(mR²)))** — massa & jari-jari coret, hanya bentuk yg menentukan.
- Faktor I/(mR²) = "pajak rotasi": bola pejal (0,4) tercepat, cincin (1) terlambat.
- Benda menggelinding selalu lebih lambat dari yang melorot bebas.
