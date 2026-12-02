<div align="center">

<!-- Header Typing Animation -->
<img src="https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=700&size=32&duration=3000&pause=1000&color=FFD93D&center=true&vCenter=true&width=650&lines=EduKita+%E2%80%94+Platform+Belajar+Interaktif;Belajar+Terarah+untuk+SD%2C+SMP%2C+SMA+%26+SMK;Karya+Kelompok+5+%E2%80%A2+Kelas+X+PPLG+1" alt="EduKita Banner" />

<p align="center">
  <b>Ruang belajar digital ringan dengan kuis adaptif, progres level, dan materi terstruktur untuk pelajar Indonesia.</b>
</p>

<!-- Badges -->
<p align="center">
  <a href="https://edukita-three.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
</p>

</div>

---

## Tentang Proyek

**EduKita** adalah aplikasi web pendidikan yang dirancang untuk membantu siswa memahami konsep pelajaran secara bertahap, bukan sekadar menghafal. Mengusung tampilan bergaya buku tulis kotak-kotak yang akrab dengan keseharian pelajar, platform ini menggabungkan ringkasan topik per jenjang dengan latihan soal harian yang diacak otomatis.

Proyek ini dikembangkan sebagai tugas pengembangan perangkat lunak oleh **Kelompok 5** dari kelas **X PPLG 1**.

---

## Tim Pengembang — Kelompok 5 (X PPLG 1)

| No. | Nama Lengkap | Nomor Absen | Kelas |
| :---: | :--- | :---: | :---: |
| 1 | **Muhammad Nizam Al Jabbar Hidayatulloh** | `23` | X PPLG 1 |
| 2 | **Dylan Favian Yardani** | `13` | X PPLG 1 |
| 3 | **Sean Alexander Maulana Rizqi** | `32` | X PPLG 1 |

---

## Fitur Utama

- **Materi Multi-Jenjang & Jurusan SMK**
  Mencakup kurikulum terstruktur mulai dari **SD**, **SMP**, **SMA**, **Umum**, hingga kompetensi keahlian **SMK (DKV, PPLG, dan Animasi)** lengkap dengan rincian topik tiap mata pelajaran.
- **Kuis Harian Dinamis**
  Bank soal lintas kategori dengan pengacakan soal dan urutan pilihan jawaban di setiap sesi, dilengkapi pembahasan langsung dan rekap skor harian.
- **Sistem Level, XP & Title (Lv. 1 – 100)**
  Setiap sesi kuis memberikan perolehan XP yang terakumulasi untuk menaikkan level dan membuka hingga 13 gelar (*title*) pencapaian.
- **Autentikasi & Kustomisasi Profil**
  Dukungan registrasi, login, pemulihan kata sandi, serta pengaturan avatar, warna tema profil, bio singkat, dan gelar pengguna.
- **Papan Peringkat (*Leaderboard*)**
  Menampilkan peringkat pelajar berdasarkan total XP tertinggi lengkap dengan fitur pencarian pengguna secara *real-time*.
- **Mode Terang & Gelap (*Light / Dark Mode*)**
  Antarmuka responsif yang nyaman digunakan di ponsel maupun desktop dengan peralihan tema instan.

---

## Struktur Direktori

```text
Edukita/
├── index.html              # Halaman utama aplikasi
├── README.md               # Dokumentasi proyek
├── css/
│   └── style.css           # Styling komponen, tema terang/gelap, dan layout responsif
├── js/
│   ├── config.js           # Konfigurasi koneksi Supabase
│   └── app.js              # Logika kuis, sistem XP/level, autentikasi, dan leaderboard
├── data/
│   ├── fitur.json          # Daftar fitur unggulan di beranda
│   ├── mapel.json          # Daftar jenjang dan mata pelajaran
│   ├── materi.json         # Rincian topik per mata pelajaran
│   ├── profil.json         # Opsi avatar dan palet warna profil
│   ├── soal.json           # Bank soal kuis lintas kategori
│   └── title.json          # Daftar title berdasarkan tingkatan level
└── database/
    └── schema.sql          # Skema tabel profiles dan kebijakan Row Level Security (RLS)
## Mengutak-Atik & Eksperimen di Lokal

Ingin mencoba mengubah tampilan, menambah soal, atau menguji fitur baru tanpa memengaruhi versi live? Ikuti alur berikut:

1. **Clone repository ke komputer:**
   ```bash
   git clone [https://github.com/Nizamsigma/Edukita.git](https://github.com/Nizamsigma/Edukita.git)
   cd Edukita
