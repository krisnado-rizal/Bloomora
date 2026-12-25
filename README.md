# Bloomora · Layar Pulang

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** C (Collaborative Digital Enterprise Platform)

**Tim:** Izin Serius

**Perguruan Tinggi:** Universitas Negeri Surabaya

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Dalam kerja kelompok mahasiswa maupun tim proyek skala kecil, pembagian tugas, bukti hasil kerja, catatan revisi, dan pengingat tenggat sering tersebar di berbagai grup obrolan sehingga progres sulit dipantau dan beban antaranggota menjadi tidak seimbang. Sementara itu, aplikasi manajemen proyek konvensional kerap terasa kaku sehingga keterlibatan anggota dalam memperbarui progres masih rendah.

**Bloomora · Layar Pulang** adalah aplikasi web kolaborasi tim dan manajemen tugas berbasis game 3D di Pulau Sora. Ketua membagi tugas nyata beserta tenggat dan estimasi jam kerja, anggota mengerjakan misi serta mengirim laporan dan lampiran bukti melalui mini-game verifikasi, lalu peninjau menyetujui atau meminta revisi dengan catatan wajib. Setiap laporan yang disetujui menghasilkan komponen kapal (*Papan kayu*, *Poros besi*, atau *Kain kanvas*) yang dibutuhkan secara kolektif untuk merakit kapal dan berlayar pulang bersama — menjadikan koordinasi tim lebih transparan, akuntabel, dan memotivasi.

## 2. Kategori Studi Kasus

Pilih **satu** kategori yang sesuai:

- **A. Business & Enterprise Digitalization:** digitalisasi proses bisnis, produk, transaksi, dan persediaan.
- **B. Organizational Management & Governance:** pengajuan layanan, persetujuan, dan pemantauan administrasi organisasi.
- **C. Collaborative Digital Enterprise Platform:** manajemen proyek, kolaborasi, pembagian tugas, dan ringkasan aktivitas.

**Kategori terpilih:** **C — Collaborative Digital Enterprise Platform.** Bloomora berfokus langsung pada pengelolaan proyek kolaboratif: pembagian tugas terstruktur, pemantauan kapasitas tim, alur pengiriman bukti dan peninjauan berjenjang (setujui/revisi), peringatan tenggat waktu, ruang diskusi suara/chat dengan notulen rapat, serta ringkasan aktivitas tim secara menyeluruh.

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Navigasi multi-tampilan (Pulau 3D, Peta, Daftar, Papan Kanban, Galangan, Jurnal) | Ketua & Anggota | Seluruh layar berbagi satu aplikasi React dengan mesin gambar 3D HTML5 Canvas (WASD, ketuk daratan, joystick sentuh, kamera 360°, serta navigasi keyboard Tab/Enter/Esc). |
| 2 | Pencarian, penyaringan tugas, dan ringkasan aktivitas | Ketua & Anggota | Cari nama tugas, saring berdasarkan anggota atau status, pantau riwayat aktivitas, kapasitas kerja kru, dan saran pemerataan beban. |
| 3 | Pembagian tugas nyata, bukti lampiran & peninjauan berjenjang | Ketua & Anggota (Peninjau) | Ketua membagi tugas (termasuk opsi ketua ikut mengerjakan dengan menunjuk anggota sebagai peninjau). Pelaksana mengirim laporan + tautan/lampiran (JPG/PNG/WebP/PDF s.d. 5 MB di IndexedDB) + mini-game verifikasi; pemilik tugas tidak bisa menilai laporannya sendiri. |
| 4 | Sistem tenggat cerdas, jeda penilaian & visual kerusakan pulau | Ketua & Anggota | Jam tenggat lokal, tombol simulasi **+30 menit**, pop-up pengingat 1 jam sebelum/sesudah tenggat, jeda hitung mundur otomatis saat ditinjau, serta lokasi pulau yang layu saat terlambat (gersang >24 jam) dan pulih setelah disetujui. |
| 5 | Ruang suara api unggun & obrolan kru antartab | Ketua & Anggota | Diskusi visual di sekitar api unggun dengan audio dua arah (**WebRTC MediaStream**) dan chat sinkron antartab (**BroadcastChannel**, tetap jalan tanpa izin mic), lengkap dengan catatan rapat yang dapat diubah menjadi tugas baru. |
| 6 | Pertemanan mutual, simulasi multi-peran & dwibahasa (ID/EN) | Semua pengguna | Profil kru dengan 9 avatar, syarat pertemanan mutual, undangan ruang, pintasan **Buka / Main / Tinjau sebagai** dalam satu browser, mode ringan, responsif mobile, serta dukungan bahasa Indonesia & Inggris. |

## 4. Teknologi yang Digunakan

- **Teknologi frontend:** HTML5, CSS3 (modular tokens & responsive layout), JavaScript, **React 18.3.1**, **React DOM 18.3.1**, mesin render 3D **HTML5 Canvas** kustom, **WebRTC** (`MediaStream`), **BroadcastChannel**, dan **esbuild 0.25.12** (build JSX ke bundel klien).
- **Sumber data:** Data simulasi & penyimpanan lokal persisten di browser menggunakan `localStorage` (kunci `bloomora-v1`) dan `IndexedDB` (basis data `bloomora-reports` untuk lampiran berkas), tanpa ketergantungan backend.
- **Hosting:** [Nama layanan hosting, mis. Vercel / Netlify / GitHub Pages]

## 5. Alur Pengguna

1. **Bentuk Kru di Pelabuhan:** Pengguna membuka aplikasi, memilih **Petualangan baru**, membuat profil ketua, mencari/membuat profil teman pada tab **Cari**, menerima pertemanan lewat pintasan **Buka sebagai**, lalu membuat ruang, mengundang teman, menerima undangan, dan memulai pelayaran ke Pulau Sora.
2. **Bagi Tugas & Uji Tenggat:** Setelah kapal terdampar akibat badai, ketua membuka **Bagi tugas**, menentukan tugas nyata, pelaksana, jam tenggat lokal, estimasi jam, dan bahan kapal (*Papan kayu*, *Poros besi*, atau *Kain kanvas*). Tombol **+30 menit** dapat digunakan untuk melihat pengingat tenggat secara instan.
3. **Kerjakan Misi & Kirim Laporan:** Melalui **Tugas → Kerjakan** (atau **Main sebagai** anggota), karakter berjalan ke lokasi 3D. Anggota memilih **Kirim hasil**, menulis laporan, menambahkan tautan/lampiran opsional, menyelesaikan mini-game tantangan (mengurutkan papan, menyelaraskan kemudi, atau menjahit layar), lalu mengirim ke peninjau.
4. **Tinjau, Revisi & Setujui:** Melalui **Tinjau sebagai**, peninjau memeriksa laporan (hitung mundur otomatis dijeda). Peninjau dapat meminta revisi dengan catatan wajib (status *Pembuatan tertunda*, riwayat versi tersimpan) atau menyetujui hasil untuk memberikan 1 bahan kapal dan XP.
5. **Diskusi di Ruang Suara:** Dari pulau, buka **Suara** untuk masuk ke ruang api unggun, kirim pesan chat, atau pilih **Kru → Buka tab** untuk menguji percakapan suara/chat dua arah antartab dan menyimpan notulen rapat.
6. **Rakit Kapal & Pulang:** Setelah seluruh bahan terpenuhi dan semua tugas disetujui, buka **Galangan** dan pasang bagian kapal yang rusak pada tanda palu di pantai untuk berlayar pulang ke kota.

Panduan detail tersedia di [docs/bermain.md](docs/bermain.md) dan skenario demo 3 menit di [docs/demo-axis.md](docs/demo-axis.md).

## 6. Menjalankan Karya

Aplikasi sudah memuat hasil build (`src/`) dan seluruh aset lokal (`assets/`), sehingga dapat langsung dijalankan di browser tanpa instalasi paket tambahan.

### Cara 1 — Langsung via VS Code Live Server (Direkomendasikan)

1. Buka folder proyek yang berisi `index.html` di VS Code (**File → Open Folder**).
2. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
3. Gunakan browser modern (Chrome, Edge, atau Firefox) pada `localhost` atau `127.0.0.1` agar fitur WebRTC/suara dan penyimpanan lokal berjalan optimal.

### Cara 2 — Server Statis Python

```bash
# Windows
py -m http.server 8000 --bind 127.0.0.1

# macOS / Linux
python3 -m http.server 8000 --bind 127.0.0.1
```

Lalu buka `http://127.0.0.1:8000` di browser.

### Cara 3 — Pengembangan & Build Ulang (Opsional, Node.js 18+)

Edit sumber JSX pada folder `components/` (bukan file hasil kompilasi di `src/` yang diawali komentar `Generated from`), lalu jalankan:

```bash
npm ci
npm run build
npm test
npm run test:ui
```

Untuk membuat paket rilis ZIP: `py tools/package.py` (Windows) atau `python3 tools/package.py` (macOS/Linux).

## 7. Pengujian Fungsional

Pengujian otomatis (`npm test` & `npm run test:ui`) dan pengujian manual lintas tampilan telah dijalankan dengan hasil berikut:

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama & pelabuhan | Halaman awal, profil, teman, dan ruang tampil tanpa error | 78 tampilan React (ID & EN) serta 66 referensi lokal tervalidasi | Lulus |
| Coba fitur utama (tugas, revisi, setujui, galangan) | Siklus pembagian tugas, laporan, tantangan, revisi, persetujuan, dan rakit kapal berjalan utuh | Seluruh skenario `tests/gameplay.cjs` & 71 frame render 3D (`tests/render.cjs`) lulus | Lulus |
| Ruang suara & obrolan antartab | Chat sinkron dan aliran audio dua arah terhubung & tertutup bersih | Uji 2 tab & 3 tab (`tests/voice.cjs`) serta `tests/rtc.html` berjalan sesuai ekspektasi | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti (`Tab`, `Shift+Tab`, `Enter`, `Esc`, `WASD`, `E`, `M`, `Q`, `R`) | Fokus interaktif dan pintasan kendali berfungsi di seluruh panel | Lulus |
| Tampilan mobile & responsivitas | Antarmuka adaptif pada layar sempit tanpa tumpang tindih | Formulir kru, HUD, peta, daftar, dan papan tugas responsif (`styles/responsive.css`) | Lulus |

## 8. Tautan Karya

- **Website yang sudah di-deploy:** https://bloomora.gdg.my.id/
- **Repository source code:** https://github.com/krisnado-rizal/Bloomora
- **Video demo (maksimal 3 menit):** https://drive.google.com/file/d/1mTTsfW91KbnMz0bQZ-cmIzja8RfUBEja/view?usp=sharing

Dokumentasi pendukung di folder `docs/`:
- [docs/CHECKLIST-PENGUMPULAN.md](docs/CHECKLIST-PENGUMPULAN.md) — Checklist kelengkapan pengumpulan AXIS 2026
- [docs/PANDUAN-PENGGUNAAN.md](docs/PANDUAN-PENGGUNAAN.md) — Panduan template repository AXIS 2026
- [docs/bermain.md](docs/bermain.md) — Petunjuk bermain lengkap


Pastikan seluruh tautan dapat diakses oleh dewan juri selama penjurian.

## 9. Akun Demonstrasi untuk Juri

Bloomora **tidak memerlukan login atau kredensial akun server**. Seluruh peran (ketua, anggota, dan peninjau) disimulasikan langsung secara lokal di satu browser melalui pintasan **Buka sebagai**, **Main sebagai**, dan **Tinjau sebagai** (serta mode demo terpandu). Dewan juri dapat langsung menguji seluruh fitur menggunakan data contoh tanpa perlu mendaftar.

> Catatan: Apabila suatu saat digunakan pada lingkungan produksi multipengguna lintas perangkat, sistem memerlukan autentikasi, otorisasi peran, dan penyimpanan bersama di server.

## 10. Tim Pengembang

- **Gadang Jatu Mahiswara** 
- **Krisnado Rizal Kusuma W.**

## 11. Lisensi dan Atribusi

- **Pustaka & Font Pihak Ketiga:** Seluruh teks lisensi untuk **React**, **React DOM**, **Scheduler**, **Lucide Icons**, dan font **Nunito** disertakan secara lengkap di folder [`licenses/`](licenses/).
- **Aset Media & Grafis:** Video pembuka (`assets/video/voyage.mp4`) dirender dari geometri 3D permainan; aset grafis (`assets/images/`), musik instrumental, dan efek suara (`assets/audio/`) tersimpan lokal sebagai bagian dari proyek Bloomora.

---

**AXIS 2026**  
*Where Innovation Meets Web Technology.*
