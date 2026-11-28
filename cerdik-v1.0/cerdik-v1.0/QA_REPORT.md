# Laporan pengujian CERDIK! v1.0

Tarikh: 28 November 2026

## Keputusan

Semakan statik dan pemeriksaan aliran asas pada Chrome desktop berjaya untuk pakej semasa. Ini bukan pengesahan setiap interaksi atau semua kombinasi tahun/subjek. Kandungan dan skop kurikulum masih mempunyai jurang yang diterangkan dalam `QUESTION_BANK_REPORT.md` dan `CURRICULUM_ALIGNMENT.md`.

## Semakan yang dijalankan

- `node --check` untuk `app.js`, `content.js`, `legacy-bm.js`, `math-year1.js`, `extra.js`, `bm.js` dan `sw.js`: lulus.
- `qa-check.cjs`: 1,352 soalan dibaca; setiap rekod mempunyai empat pilihan, indeks jawapan yang sepadan, penerangan, tiada pilihan pendua dan tiada prompt berulang dalam pasangan subjek/tahun. Tiada ralat dilaporkan.
- Rujukan skrip dalam `index.html`: semua enam fail wujud.
- `manifest.webmanifest`: JSON sah.
- Pelayar Chrome desktop: aplikasi dimuatkan daripada fail setempat; pemilihan Tahun 6/Bahasa Arab, sesi latihan, maklum balas jawapan salah, butang ulang kaji dan kandungan jawapan dalam senarai ulang kaji diperiksa.
- Dashboard ibu bapa: jumlah soalan, ketepatan, masa/sesi, prestasi mengikut subjek, bahagian topik dan cadangan dipaparkan. Dalam data ujian (1 betul, 1 salah), jumlah 2 dan ketepatan 50% dipaparkan.
- Tahun 6 menunjukkan 225 soalan Matematik, butang latihan UASA ringkas dan penafian bahawa ia bukan kertas rasmi.

## Belum diuji atau belum disahkan

- Tidak semua butang, enam tahun, semua subjek, nota, cabaran harian, eksport, profil berasingan dan pemulihan data v0.4 diuji secara manual.
- Ujian offline/service worker tidak dapat dijalankan dalam sesi ini; pelayan HTTP setempat gagal dimulakan kerana sekatan soket.
- Paparan telefon dan tablet, Netlify live deploy serta semua browser console tidak disahkan.
- Bank kandungan belum disemak sepenuhnya oleh guru atau dipetakan satu per satu kepada dokumen KPM; rujuk laporan keselarasan.

## Risiko yang diketahui

- Jumlah soalan ialah 1,352, iaitu di bawah sasaran awal 3,000.
- Matematik Tahun 2-6 banyak menggunakan pola aritmetik yang terhad; bilangan rekod tidak bermaksud kepelbagaian setara.
- Kandungan rintis Pendidikan Islam dan Bahasa Arab perlu semakan guru bidang sebelum dianggap bahan rujukan yang disahkan.
- Data kemajuan hanya disimpan dalam storan pelayar pada peranti yang sama. Eksport JSON disediakan sebagai sandaran; ZIP ini tidak mengubah data pelayar lama.
