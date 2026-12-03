<div align="center">

<!-- Animated Typing Header -->
<img src="https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=800&size=32&duration=3000&pause=1000&color=FACC15&center=true&vCenter=true&width=760&height=65&lines=EduKita+%E2%80%94+Ruang+Belajar+Interaktif;Interactive+Learning+Platform+for+Students" alt="EduKita Animated Title" />

<p align="center">
  <b>Platform Pembelajaran Web Multi-Jenjang &amp; Jurusan SMK</b><br />
  <i>Multi-Tier &amp; Vocational School Web Learning Platform (SD · SMP · SMA · SMK)</i>
</p>

<!-- Animated Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/Status-Active%20Development-22C55E?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20JS-FACC15?style=for-the-badge&logo=javascript&logoColor=111827" alt="Frontend" />
  <img src="https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Backend" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p align="center">
  <a href="#tentang-edukita--about">Tentang</a> •
  <a href="#fitur-utama--key-features">Fitur Utama</a> •
  <a href="#arsitektur--tech-stack">Teknologi</a> •
  <a href="#struktur-proyek--project-structure">Struktur File</a> •
  <a href="#konfigurasi-supabase--database-setup">Supabase Setup</a> •
  <a href="#tim-pengembang--contributors">Tim</a>
</p>

</div>

---

## Tentang EduKita / About
---

## Tim Pengembang / Contributors

Dikembangkan oleh **Kelompok 5** — **X PPLG 1 (SMKN 11 Semarang)**:

* **Muhammad Nizam Al Jabbar Hidayatulloh** (`ZamzxKalcer` / `ZamzxReall`) — Lead Developer &amp; UI/UX
* **Dylan Favian Yardani** — Anggota Tim / Kontributor
* **Sean Alexander Maulana Rizqi** — Anggota Tim / Kontributor

**Bahasa Indonesia:**
**EduKita** adalah aplikasi web pembelajaran interaktif yang dirancang untuk siswa **SD, SMP, SMA, dan SMK** (khususnya jurusan **PPLG, DKV, dan Animasi**). Fokus utamanya adalah membantu siswa memahami konsep secara bertahap lewat materi terstruktur, kuis acak harian berwaktu, sistem progres level 1–100, serta papan peringkat kompetitif.

**English:**
**EduKita** is an interactive web learning platform built for **Elementary (SD), Junior High (SMP), Senior High (SMA), and Vocational High School (SMK — PPLG, DKV, and Animation)** students. It combines structured study topics, timed daily randomized quizzes, a 1–100 level progression system, custom profiles, and real-time leaderboards.

---

## Fitur Utama / Key Features

| Fitur / Feature | Deskripsi (ID) | Description (EN) |
| :--- | :--- | :--- |
| **Jenjang &amp; Mapel** | Tab kurikulum per jenjang &amp; jurusan SMK dengan daftar topik materi dinamis. | Grade &amp; vocational major tabs with dynamic topic lists per subject. |
| **Kuis Harian** | 5 soal acak per sesi dengan timer, *streak* beruntun, efek partikel, dan *shortcut* keyboard (`1–4` / `A–D`, `Enter`, `Esc`). | 5 randomized questions per session with countdown timer, answer streaks, particle bursts, and keyboard shortcuts. |
| **Sistem Level &amp; XP** | Progres level **1 sampai 100**, perhitungan XP otomatis, *level-up* animasi, dan gelar (*title*) yang terbuka bertahap. | **Levels 1 to 100** progression, XP calculation, level-up animations, and unlockable titles. |
| **Custom Profil &amp; Avatar** | Edit nama, `@username`, bio, sekolah, jenjang/kelas, warna avatar, banner, serta unggah foto profil ke Supabase Storage. | Edit display name, `@username`, bio, school, grade/class, avatar color, banner, and upload avatar images to Supabase Storage. |
| **Papan Peringkat** | *Leaderboard* berbasis XP lengkap dengan fitur pencarian nama/username pelajar dan *detail modal* profil. | XP-based leaderboard with student search filtering and profile inspection modal. |
| **Mode Terang &amp; Gelap** | Pergantian tema *Light / Dark* yang mengikuti preferensi sistem atau tombol *toggle*. | Seamless Light and Dark theme switcher respecting system preference or manual toggle. |
| **Mode Demo &amp; Supabase** | Bisa berjalan di mode lokal (`localStorage`) jika `CFG` kosong, atau tersinkronisasi penuh dengan **Supabase Auth, Database, &amp; Storage**. | Supports local demo mode (`localStorage`) when `CFG` is unset, or full cloud persistence via **Supabase**. |

---

## Arsitektur &amp; Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=html,css,js,git,github,supabase,vscode&perline=7" alt="EduKita Tech Stack" />

</div>

* **Frontend:** HTML5, CSS3 (Light/Dark theme, responsive layout, animations), Vanilla JavaScript (`async/await`, DOM manipulation, Web Crypto PBKDF2 hashing for local demo mode).
* **Data Layer:** File JSON statis di folder `data/` (`mapel.json`, `materi.json`, `soal.json`, `title.json`, `profil.json`, `fitur.json`).
* **Backend &amp; Cloud:** Supabase (Authentication, PostgreSQL REST API untuk tabel `profiles`, dan Storage bucket `avatars`) serta deployment di Vercel.

---

## Struktur Proyek / Project Structure

```text
Edukita/
├── index.html          # Halaman utama, modal auth/profil/materi, & overlay kuis
├── schema.sql          # Skema tabel & kebijakan database Supabase
├── data/
│   ├── fitur.json      # Daftar keunggulan & fitur platform
│   ├── mapel.json      # Data jenjang, jurusan, dan mata pelajaran
│   ├── materi.json     # Daftar topik/materi per mapel atau sub-pilihan
│   ├── profil.json     # Opsi avatar emoji, warna, dan banner profil
│   ├── soal.json       # Bank soal kuis beserta jawaban & penjelasan
│   └── title.json      # Daftar gelar (title) berdasarkan level XP
└── js/
    ├── config.js       # Konfigurasi CFG (supabaseUrl & supabaseKey)
    └── app.js          # Logika utama: load JSON, kuis, auth, profil, leaderboard & tema
