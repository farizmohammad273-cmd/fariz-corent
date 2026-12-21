# Fariz | CoRent — repo website listing sewa

Website live: https://fariz-corentt.netlify.app/ (Netlify deploy dari branch `main`).

## Cara kerja (WAJIB)
- Netlify Free: 300 credits/bulan, setiap deploy production = 15 credits.
- Listing baru masuk ke branch `draf` sahaja. JANGAN push ke `main` setiap kali.
- Bila Fariz taip "deploy": merge `draf` ke `main` dan push sekali (1 deploy).
- Cadangan jadual: 2 kali seminggu.

## Fail
- `index.html`: page dan data listing (array `L`). Tambah entri sebelum `];` yang diikuti `const AREAS`.
- `img/<KOD>-<n>.jpg`: gambar (lebar 900px, JPEG q72).

## Peraturan kandungan
- Status Available sahaja. Tiada nombor/nama agent. Tiada alamat jalan atau nombor unit.
- Tiada syarat penyewa berasaskan kaum atau agama.
- Jangan guna gambar yang ada orang, plat kereta, nombor rumah, kunci/kad akses, nota peribadi, bersepah, kulat.
