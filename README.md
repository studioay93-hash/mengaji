# Mengaji

App web (PWA) Bahasa Melayu untuk dewasa yang baru belajar membaca Al-Quran.

- **Belajar**: 14 pelajaran dari huruf hijaiyah hingga mad asli, setiap satu dengan kuiz
- **Surah**: 114 surah, warna tajwid, terjemahan Basmeih dan audio empat pilihan bacaan
- **Tajwid**: nun mati, mim mati, ghunnah, qalqalah, mad, lam dan tanda waqaf dengan contoh sebenar
- **Hafazan**: kaburkan teks, ulang ayat, rakam bacaan sendiri dan jadual ulang kaji

Tiada langkah binaan. Jalankan dengan `python3 -m http.server` dan buka `http://localhost:8000`.
Audio perlukan internet; teks dan pelajaran boleh digunakan luar talian selepas dibuka sekali.
Naikkan `V` dalam `sw.js` setiap kali fail app berubah.

## Sumber data

| Kandungan | Sumber |
|---|---|
| Teks dan fon Hafs | KFGQPC, melalui `@quran.ws/text` 0.1.0 (CC BY 4.0) |
| Tanda tajwid | Quran.com, melalui `react-native-quran-tajweed` 0.1.3 (MIT) |
| Nama surah Melayu | `quran-meta` 7.1.0 |
| Terjemahan | Abdullah Muhammad Basmeih, Tanzil.net (kegunaan bukan komersial) |
| Audio | EveryAyah.com (ayat), Quran.com (perkataan) |
| Fon antara muka | Atkinson Hyperlegible Next (OFL) |

`tools/` mengandungi skrip yang membina fail dalam `data/`. Fail `data/` tidak patut disunting dengan tangan.
