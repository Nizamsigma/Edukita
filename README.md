# EduKita

Website belajar online untuk SD, SMP, SMA, dan SMK (DKV, PPLG, Animasi). Dibuat oleh **Kelompok 5**:

- Muhammad Nizam Al Jabbar H / 23
- Dylan Favian Yardani / 13
- Sean Alexander Maulana Rizqi

## Struktur folder

```
edukita-web/
  index.html           kerangka halaman
  css/style.css        seluruh gaya tampilan
  js/config.js         alamat dan key Supabase
  js/app.js            logika: kelas, kuis, login, profil, level, peringkat
  data/mapel.json      daftar jenjang dan mapel
  data/materi.json     topik materi tiap mapel
  data/soal.json       bank soal kuis harian
  data/title.json      daftar title berdasarkan level
  data/profil.json     pilihan avatar dan warna
  data/fitur.json      daftar fitur di beranda
  database/schema.sql  tabel dan aturan keamanan Supabase
```

## Cara menjalankan di komputer

Browser memblokir pembacaan file JSON kalau `index.html` dibuka dengan klik dua kali. Pakai server lokal:

1. Buka folder di VS Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, pilih **Open with Live Server**.

## Database (Supabase)

1. Buat proyek di supabase.com, lalu aktifkan login email di menu Authentication.
2. Jalankan isi `database/schema.sql` di SQL Editor.
3. Isi `supabaseUrl` dan `supabaseKey` (Publishable key) di `js/config.js`.

Kalau `js/config.js` dikosongkan, web berjalan dalam mode demo: akun hanya tersimpan di browser.

## Deploy

Unggah seluruh isi folder ini ke GitHub (`index.html` harus ada di halaman paling depan repo), lalu hubungkan repo ke Vercel. Setelah itu isi **Site URL** di Supabase (Authentication, URL Configuration) dengan alamat Vercel.
