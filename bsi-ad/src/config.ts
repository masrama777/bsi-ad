// Semua teks dan aset yang perlu kamu ganti ada di sini.
export const config = {
  brand: "BSI",
  brandFull: "Bank Syariah Indonesia",
  tagline: "Keuangan yang tenang.",
  disclaimer: "BSI berizin dan diawasi OJK.",

  // Nama file di folder /public, misalnya "logo-bsi.png". null = pakai teks.
  logo: null as string | null,

  // Musik latar di /public, misalnya "musik.mp3". null = tanpa musik.
  music: null as string | null,

  // Tiga klip di /public/footage, misalnya "footage/pedagang.mp4". null = placeholder.
  footage: [null, null, null] as (string | null)[],
  captions: [
    "Usaha kecil, transaksi lebih rapi",
    "Mahasiswa, tabungan lebih terencana",
    "Keluarga, rencana ibadah lebih tertata",
  ],

  // Isi dengan data resmi BSI. value = null berarti counter disembunyikan.
  stat: {value: null as number | null, suffix: "", label: ""},

  // Cocokkan dengan fitur yang benar-benar ada di aplikasi BSI.
  features: [
    {title: "Transfer", desc: "Kirim uang ke sesama rekening dan antarbank"},
    {title: "QRIS", desc: "Bayar dan terima pembayaran dengan satu kode"},
    {title: "Zakat", desc: "Hitung dan tunaikan zakat dari aplikasi"},
    {title: "Haji", desc: "Rencanakan tabungan haji dan umrah"},
  ],
};
