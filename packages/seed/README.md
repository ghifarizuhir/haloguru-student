# @haloguru-student/seed

Konten seed (fisika + matematika) disalin dari repo haloguru `docs/seed/`.

- `content/modul_ajar/` — 52 modul (payung bab)
- `content/bahan_ajar/` — 268 bahan ajar (sub-topik; 52 file parent + 216 sub-bahan)
- `content/bank_soal/` — 39 bank soal

`manifest.json` (generated) memetakan relasi modul → bahan ajar → bank soal.
Path pada manifest relatif terhadap direktori paket ini.

Perbarui konten: copy ulang dari repo haloguru lalu `npm run build-manifest`.
