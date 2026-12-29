# Kode dan identifier memakai Bahasa Inggris, teks UI tetap Bahasa Indonesia

Nama file, komponen, fungsi, tipe, route, dan kunci internal memakai Bahasa Inggris, sedangkan teks yang dilihat pengguna tetap Bahasa Indonesia. Kode lama yang masih berbahasa Indonesia diganti sekaligus, tidak bertahap. Istilah bisnis dipetakan ke nama Inggris di `GLOSSARY.md`, dengan istilah Indonesia sebagai alias.

## Konsekuensi

- Komentar dan data mock masih banyak yang berbahasa Indonesia. Itu tidak diganti dan tidak perlu diganti.
- Path URL berubah. Link lama seperti `/premi` tidak lagi berfungsi kecuali ditambahkan redirect.
- Nama bot Telegram (`@ChakraPremiBot`) dan parameter query `alasan`/`dari` tetap, karena bagian dari nilai eksternal.
