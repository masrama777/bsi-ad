# Iklan BSI dengan Remotion (±50 detik, 1920x1080, 30 fps)

Proyek tugas kuliah: iklan motion graphics "Keuangan yang Tenang" untuk Bank Syariah Indonesia.

## Cara pakai

1. Pasang Node.js 18 atau lebih baru.
2. `npm install`
3. `npm run dev` untuk membuka Remotion Studio dan melihat preview.
4. `npm run build` untuk merender ke `out/bsi-ad.mp4`.

## Yang perlu kamu ganti (semua di `src/config.ts`)

- `logo`: taruh file logo di `public/`, lalu isi namanya, misalnya `"logo-bsi.png"`.
- `music`: taruh musik di `public/`, lalu isi namanya. Pakai musik bebas hak cipta.
- `footage`: taruh 3 klip di `public/footage/`, lalu isi misalnya `"footage/pedagang.mp4"`.
- `stat`: isi angka resmi BSI (misalnya jumlah cabang) dari situs resmi mereka.
- `features`: cocokkan dengan fitur yang benar-benar ada di aplikasi BSI.

## Struktur adegan (`src/Video.tsx`)

| Detik | Adegan |
| --- | --- |
| 0-5 | Titik-titik naik membentuk bukit, teks "Keuangan yang tenang." |
| 5-12 | Daftar bergulir: Menabung, Berzakat, Berinvestasi, Berbagi |
| 12-22 | Ponsel melayang dan kartu fitur muncul bergantian |
| 22-30 | Peta titik Indonesia, "Dari Sabang sampai Merauke" |
| 30-40 | Tiga klip di carousel kartu |
| 40-46 | Transparan. Mudah. Sesuai prinsip syariah. |
| 46-50 | Logo, tagline, dan keterangan OJK |

Durasi tiap adegan bisa diubah di array `seconds` pada `src/Video.tsx`.

## Catatan

- Warna mengacu ke nuansa hijau-teal BSI. Sesuaikan di `src/theme.ts` jika ada panduan brand resmi.
- Peta Indonesia dibuat dari pendekatan kasar bentuk pulau, bukan data geografis presisi.
- Proyek ini belum dirender di sini, jadi cek hasilnya di Studio dulu.
