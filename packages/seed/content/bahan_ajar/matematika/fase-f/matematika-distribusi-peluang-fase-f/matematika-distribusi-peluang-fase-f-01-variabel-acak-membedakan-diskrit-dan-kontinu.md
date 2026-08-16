---
source_slug: matematika-distribusi-peluang-fase-f
part: 1
part_title: Variabel Acak: Membedakan Diskrit dan Kontinu
label: "Matematika - Distribusi Peluang (Fase F) — Bahan Ajar · Bag. 1: Variabel Acak: Membedakan Diskrit dan Kontinu"
mata_pelajaran: Matematika
fase: Fase F
tingkat: "12"
bab_title: Distribusi Peluang (Binomial & Normal)
difficulty: Menantang (HOTS)
---
# Variabel Acak: Membedakan Diskrit dan Kontinu

## Tujuan Bagian

Bagian ini akan membantu kamu benar-benar *memahami* — bukan sekadar menghafal — apa yang membedakan variabel diskrit dan kontinu. Setelah selesai, kamu bakal bisa:
- Menjelaskan perbedaan diskrit vs kontinu dengan intuisi, bukan sekadar "ada yang dihitung, ada yang diukur".
- Mengidentifikasi jenis variabel dalam situasi dunia nyata dengan percaya diri.
- Mengenali jebakan umum: "waktu itu diskrit atau kontinu?" atau "nilai ujian itu apa?"
- Memahami mengapa perbedaan ini penting untuk memilih distribusi yang tepat.

---

## Konsep Mendalam: Dari "Ada Celah" hingga "Tidak Ada Celah"

Bayangkan kamu sedang mengorganisir data. Pertanyaan pertama yang perlu dijawab: **apa yang bisa nilainya terjadi?**

Mari kita mulai dengan pertanyaan konkret. Kamu menghitung berapa banyak siswa yang lulus ujian di kelas. Hasilnya bisa 0, 1, 2, ..., 30 siswa. Ada **jarak jelas** di antara setiap nilai — tidak ada "15,5 siswa". Ini adalah **variabel diskrit**: nilai-nilainya terpisah-pisah, seperti manik-manik di benang.

Sekarang, bandingkan dengan tinggi badan. Kamu bisa 160 cm, 160,1 cm, 160,15 cm, 160,153 cm — tidak ada batas "terkecil" untuk lompatan. Kurva nilainya **tidak putus** — antara 160 dan 161 ada *tak terhingga* kemungkinan. Ini adalah **variabel kontinu**: nilainya memenuhi seluruh interval, seperti cairan dalam gelas.

Perbedaan ini bukan hanya teknis — ini mengubah cara kita berpikir tentang peluang. Untuk diskrit, kita bisa tanya "peluang tepat 15 siswa lulus?" dan jawabannya bernilai positif. Tapi untuk kontinu, "peluang tinggi badan tepat 160 cm?" hasilnya **selalu nol**, karena "tepat" berarti satu titik tunggal dari tak terhingga kemungkinan. Kita hanya bisa tanya interval: "peluang tinggi antara 160 dan 162 cm?"

**Hitung vs Ukur:**

Cara paling praktis untuk membedakan: diskrit adalah hasil **menghitung** (berapa banyak?), kontinu adalah hasil **mengukur** (berapa panjang/berat/waktu?). Contoh diskrit: jumlah cacat produksi, banyak pertanyaan benar dalam ujian, jumlah kecelakaan. Contoh kontinu: berat badan, waktu reaksi, suhu ruangan.

---

## Contoh Bertingkat

**Contoh 1 (Mudah): Membedakan Jelas**

"Seorang dokter mencatat data pasien: (a) jumlah anak mereka, (b) tinggi badan mereka. Mana yang diskrit, mana kontinu?"

*Pembahasan:*

(a) Jumlah anak: 0, 1, 2, 3, ... — tidak ada "2,5 anak". Hasil menghitung. **Diskrit.**

(b) Tinggi badan: bisa 165 cm, 165,5 cm, 165,47 cm. Hasil mengukur. Kurva dari 0 hingga ∞ tanpa putus (dalam range manusia, 50–250 cm). **Kontinu.**

---

**Contoh 2 (Menengah): Jebakan "Hasil Hitung yang Rasanya Kontinu"**

"Dalam ujian, seorang siswa menjawab 40 soal dan mendapat skor akhir 87,5 dari 100. Apakah skor itu diskrit atau kontinu?"

*Pembahasan:*

Mungkin pertama kali terlihat kontinu ("87,5" punya desimal). Tapi tunggu — skor ini *dihasilkan dari menghitung* berapa banyak soal benar, lalu diubah ke persentase. Jumlah soal benar = 0, 1, 2, ..., 40 (diskrit). Skor asli yang dihitung adalah jumlah ini — **diskrit**. Desimal muncul hanya saat konversi ke persentase, tapi nilai aslinya tetap terbatas pada 41 nilai yang terpisah (0/40, 1/40, 2/40, ..., 40/40).

Jadi dalam konteks distribusi peluang, kita anggap **diskrit** (karena data asli dari menghitung).

---

**Contoh 3 (Menantang/HOTS): Jebakan "Waktu"**

"Seorang peneliti mencatat waktu yang dibutuhkan 100 siswa untuk menyelesaikan soal matematika. Apakah waktu itu variabel diskrit atau kontinu? Bagaimana kalau data dibulatkan ke menit terdekat?"

*Pembahasan:*

Waktu adalah besaran yang diukur — bisa 45 detik, 45,3 detik, 45,37 detik, dan seterusnya tanpa batas. Secara teoritis, **kontinu**.

Namun, di praktik, alat ukur punya keterbatasan. Kalau stopwatch hanya akurat hingga desimal kedua, atau peneliti membulatkan ke menit terdekat, data yang tercatat jadi **diskrit** (hanya nilai-nilai tertentu yang mungkin).

Poin penting: **jenis variabel tergantung konteks dan cara pengukuran**. Dalam teori probabilitas, kalau kita anggap waktu bisa mencapai presisi apa saja, gunakan model kontinu (distribusi normal, misalnya). Kalau data sudah dibulatkan/dibatasi oleh alat ukur, bisa diperlakukan diskrit.

---

## Miskonsepsi Umum

❌ **"Variabel diskrit pasti berupa bilangan bulat."**
✅ Diskrit berarti *ada jarak/gap* antar nilai, tapi bisa berbentuk pecahan asalkan jumlahnya terbatas. Contoh: skor pemain dalam game adalah {0, 5, 10, 15, 20, ...} (diskrit, tapi yang tercatat mungkin desimal dari sistem poin). Yang penting: nilai-nilainya terhitung jumlahnya, bukan ada tak terhingga kemungkinan di setiap interval.

❌ **"Kalau ada desimal, pasti variabel kontinu."**
✅ Tidak selalu. Skor 87,5 dari 100 soal multiple choice terlihat desimal, tapi hanya ada 101 kemungkinan nilai (dari 0,0 hingga 100,0 — seratus soal plus 1). Itu diskrit dengan "rupa" desimal.

❌ **"Distribusi binomial dan distribusi normal beda kategori; tidak bisa diubah satu ke lain."**
✅ Binomial adalah distribusi untuk variabel diskrit; normal untuk kontinu. Tapi ketika n sangat besar, distribusi binomial mulai "terlihat" seperti normal. Ini bukan perubahan jenis variabel — hanya perubahan bentuk distribusinya karena jumlah percobaan besar, sehingga nilai-nilai diskrit jadi "rapat" dan grafiknya halus seperti kurva kontinu.

---

## Koneksi & Aplikasi

- **Ke rumus yang akan datang:** Memilih antara distribusi binomial (diskrit) vs normal (kontinu) dimulai dari pertanyaan "variabel apa yang sedang saya pelajari?" Jika jumlah siswa yang lulus (hitung), pakai binomial. Jika rata-rata tinggi badan (ukur), pakai normal.
- **Dunia nyata:** Seorang manajer kontrol kualitas pabrik perlu tahu: "Banyak produk cacat dalam batch 1000 unit" adalah diskrit (binomial), "Berat masing-masing produk" adalah kontinu (normal). Dua pertanyaan berbeda, dua distribusi berbeda, dua cara kerja berbeda.

---

## Latihan Mandiri

1. Seorang guru mencatat: (a) jumlah siswa yang tidak masuk, (b) suhu ruangan kelas, (c) nilai ujian yang dibulatkan ke 0 hingga 100. Identifikasi mana diskrit, mana kontinu, dan jelaskan alasannya.

2. Dalam eksperimen fisika, seorang siswa mengukur periode osilasi dengan stopwatch berkualitas tinggi. Apakah periode itu variabel diskrit atau kontinu menurut model matematika? Bagaimana jika stopwatch hanya akurat hingga 0,01 detik?

3. Seorang peternak menghitung telur yang dipanen setiap hari selama 30 hari. "Rata-rata 42,5 telur per hari." Apakah banyak telur yang dipanen setiap hari itu diskrit atau kontinu? Apakah rata-ratanya bisa 42,5 meski data harian selalu bulat?

4. Jelaskan dalam satu kalimat mengapa untuk variabel kontinu, "peluang tepat satu nilai" selalu nol, tapi untuk diskrit bisa bernilai positif.

---

## Kunci Jawaban

1. (a) Diskrit — hasil menghitung siswa (0, 1, 2, ...). (b) Kontinu — hasil mengukur (bisa 23,45°C, 23,451°C, dst). (c) Diskrit — hanya 101 nilai yang mungkin (0, 1, 2, ..., 100), meski tampak sebagai skala kontinu.

2. Menurut teori, periode adalah waktu yang diukur, sehingga **kontinu** (bisa 1,2340... detik). Dalam praktik dengan stopwatch 0,01 detik akurasi, data yang tercatat **diskrit** (hanya 0,00; 0,01; 0,02; dst). Pilihan model bergantung pada konteks — jika ingin model realistis dengan keterbatasan alat, gunakan diskrit; jika ingin model ideal, gunakan kontinu.

3. Banyak telur setiap hari adalah **diskrit** (0, 1, 2, 3, ... telur, tidak ada "42,5 telur pada suatu hari"). Namun, rata-rata dari 30 hari bisa 42,5 karena rata-rata adalah jumlah keseluruhan dibagi 30 — hasilnya bisa desimal. Contoh: 1275 telur dalam 30 hari → rata-rata 42,5 telur/hari.

4. Variabel kontinu punya tak terhingga nilai dalam setiap interval, jadi peluang satu titik tunggal = 0. Diskrit punya nilai terbatas dan terpisah, sehingga satu nilai tertentu punya peluang positif.

---

## Rangkuman

- **Variabel diskrit:** nilainya terhitung (ada jarak/gap), hasil menghitung. Contoh: jumlah siswa, banyak cacat. Bisa pakai bilangan bulat atau terbatas desimal.
- **Variabel kontinu:** nilainya mengisi interval (tak terhingga kemungkinan), hasil mengukur. Contoh: tinggi, berat, waktu, suhu. Teori = infinite presisi; praktik = alat ukur punya batas.
- **Kenapa beda:** Untuk diskrit, peluang satu nilai bisa positif. Untuk kontinu, peluang satu titik = 0 (hanya interval punya peluang positif).
- **Implikasi distribusi:** Diskrit → binomial, Poisson, geometrik; Kontinu → normal, eksponensial, uniform.
- **Jebakan praktis:** Desimal bukan ciri kontinu. Hitung vs ukur adalah pembeda sejati.
