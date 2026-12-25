# Bloomora · Layar Pulang

Game kolaborasi tim untuk AXIS 2026, kategori C. Ketua membagi tugas nyata. Laporan yang disetujui menghasilkan bahan untuk merakit kapal dan pulang bersama. Peran disimulasikan dalam satu browser. Buka tab kru dari menu Suara untuk mencoba obrolan dua arah.

## Mulai di VS Code

1. Ekstrak ZIP, lalu buka folder yang berisi `index.html` dengan **File → Open Folder**.
2. Klik kanan `index.html` dan pilih **Open with Live Server**. Pasang ekstensi Live Server jika pilihan itu belum muncul.
3. Pilih **Petualangan baru**, buat profil, lalu cari teman. Gunakan **Buka sebagai** untuk mencoba profil penerima. Terima pertemanan, buat ruang, undang teman, lalu terima undangannya dan berangkat.

Seluruh antarmuka memakai React 18.3.1. Pelabuhan, profil, teman, ruang, cerita, peta, papan tugas, tantangan, laporan dan ruang suara berbagi satu aplikasi. Mesin gambar 3D tetap menggambar ke Canvas. ZIP sudah berisi hasil build dan aset lokal, jadi kamu bisa langsung bermain lewat Live Server tanpa memasang paket Node.js.

**Mencoba suara** — Di pulau, pilih **Suara → Kru → Buka tab** untuk menjalankan dua peran sekaligus. Aktifkan mic pada tab yang ingin berbicara. Gunakan satu browser dan profil yang sama. Chat bisa digunakan tanpa izin mic. Baca bagian ruang suara di petunjuk bermain untuk batasan dan cara menutup sesi.

Jika sudah memasang Python, kamu juga bisa menjalankan `py -m http.server 8000 --bind 127.0.0.1` di Windows atau `python3 -m http.server 8000 --bind 127.0.0.1` di macOS dan Linux. Buka [localhost](http://127.0.0.1:8000).

[Petunjuk bermain lengkap](docs/bermain.md) · [Rencana demo AXIS](docs/demo-axis.md)

## Ketua juga bisa mengerjakan tugas

Secara default, ketua meninjau tugas anggota. Untuk mengambil pekerjaan, pilih namamu yang bertanda **Ketua** di **Bagi tugas**. Pilih seorang anggota di **Peninjau laporan ketua**. Bila hanya ada satu anggota, namanya otomatis terpilih.

Buka **Tugas → Kerjakan → Kirim hasil**. Tulis laporan, selesaikan tantangan dan cek nama penerima. Setelah dikirim, gunakan **Tinjau sebagai** untuk mencoba sisi peninjau. Peninjau bisa meminta revisi dengan catatan atau menyetujui hasil. Semua tugas mengikuti aturan bahan, tenggat dan XP yang sama. Ketua yang ikut bekerja tidak menambah target minimum kapal.

Ini simulasi pergantian peran dalam satu browser. Aturan penilaian berlaku pada peran aktif. Siapa saja yang memakai browser tersebut bisa berganti profil. Untuk penilaian sungguhan antarpengguna, sistem perlu autentikasi, izin dan penyimpanan bersama di server.

## Mau mengubah bagian mana?

Semua jalur web di bawah mengacu ke folder tempat `index.html` berada. Di ZIP, folder itu adalah folder utama. Di repositori hosting, file web ada di `dist/`. Folder `components/` selalu berdampingan dengan `package.json`. Edit sumber JSX untuk file yang berawalan komentar `Generated from`. Hasil kompilasi akan ditimpa setiap build.

| Bagian | File yang perlu dibuka |
| --- | --- |
| Akar React, panel dan notifikasi | `components/App.jsx` |
| Warna, bayangan, dan tema tombol | `styles/tokens.css` dan `styles/theme.css` |
| Laut di layar ponsel, ikan dan terumbu | `components/crew/Lagoon.jsx` dan `styles/lagoon.css` |
| Halaman awal dan video | `components/crew/harbor.jsx` dan `styles/harbor.css` |
| Teman, pencarian, dan profil | `components/crew/friends.jsx` dan `styles/crew.css` |
| Syarat mutual, undangan, dan keanggotaan | `src/crew/social.js` |
| Ruang, kotak masuk, dan aksi tombolnya | `components/crew/room.jsx`, `inbox.jsx` dan `actions.jsx` |
| Pembagian tugas dan papan misi | `components/missions/assignment.jsx` dan `board.jsx` |
| Jam tenggat dan pop-up satu jam | `components/missions/deadlines.jsx` |
| Pengiriman, revisi, persetujuan, dan lampiran | `components/missions/delivery.jsx`, `reports.jsx` dan `src/missions/attachments.js` |
| Anggota, sesi suara, dan riwayat aktivitas | `components/team/members.jsx`, `meetings.jsx` dan `activity.jsx` |
| Ruang suara dan adegan api unggun | `components/Room.jsx`, `components/Camp.jsx` dan `styles/voice.css` |
| Penghubung ruang ke game dan tampilan cadangan | `components/team/session.jsx` |
| Audio dan koneksi antartab | `src/team/voice.js` (MediaStream, WebRTC) dan `src/team/channel.js` (BroadcastChannel) |
| Tampilan HP dan kartu pilihan tugas | `styles/responsive.css` dan `components/missions/assignment.jsx` |
| Kebutuhan perbaikan sesuai jumlah pemain | Fungsi `damagePlan` di `components/game/shipyard.jsx` |
| Tantangan, dialog, dan urutan adegan | `components/game/challenges.jsx`, `src/game/dialogues.js` dan `story.jsx` |
| Peta, perluasan pulau, dan bangunan | `components/game/island.jsx` dan `construction.jsx` |
| Bentuk kapal, karakter, alam, dan bangunan 3D | `src/game/models/` |
| Kamera, kontrol gerak, dan gambar 3D | `src/game/world.js`. Gunakan **Fold All Regions** di VS Code untuk melihat bagian utamanya. |
| Menu, panel permainan, dan pengaturan | `components/ui/components.jsx`, `hud.jsx` dan `settings.jsx` |
| Musik dan efek suara | `src/core/audio.js` dan `assets/audio/` |
| Video, gambar, dan font | `assets/video/`, `assets/images/` dan `assets/fonts/` |
| Bahasa dan label umum | `src/core/locale.js`. Teks khusus fitur ada di file fitur terkait dengan pola `t('Indonesia', 'English')`. |

## Alur kode

- `index.html` memuat script klasik dengan `defer` sesuai urutan yang tertulis. Semua script berbagi lingkup global. Gunakan nama unik untuk fungsi baru dan muat file baru sebelum `src/main.js`.
- `src/main.js` membuka pelabuhan dan menjalankan pemeriksaan waktu. `components/core/events.jsx` menangani klik, input dan formulir. Cari nilai `data-do` atau `data-form` untuk menelusuri aksi dari tombol ke fungsi.
- `src/core/state.js` menyimpan data dan progres. `db` memuat semua proyek, `p` adalah proyek aktif, dan `me` adalah anggota yang sedang dimainkan. Setelah perubahan data, panggil `save()`. Gunakan `render()` untuk memperbarui layar permainan.
- Progres menggunakan kunci localStorage `bloomora-v1`. Lampiran disimpan di IndexedDB `bloomora-reports`. Pertahankan nama ini ketika mengubah struktur data dan uji dengan simpanan lama. Browser memisahkan data berdasarkan protokol, host, dan port.
- Di CSS, jalur gambar dihitung dari file CSS, misalnya `../assets/images/avatars.webp`. Di JSX dan saat memanggil `Audio`, jalur dihitung dari `index.html`.

## Mengedit komponen React

Buka terminal di folder yang berisi `package.json`. Jalankan `npm ci` satu kali. Ubah JSX di `components/`, lalu jalankan `npm run build` dan muat ulang halaman. `tools/build.mjs` menggabungkan React, ReactDOM, App dan ruang suara ke `src/ui/react.js`. File JSX per fitur dikompilasi ke file JS di `src/` dengan jalur yang sama. Semua layar dirender melalui satu `createRoot`. Aksi formulir, input, dan tombol permainan diteruskan dari App ke `components/core/events.jsx`. Perubahan kecil di satu panel tidak memasang ulang video, lampiran, atau ruang suara.

Jalankan `npm run test:ui` setelah build untuk memeriksa hasil render React di kedua bahasa. Jalankan `npm test` untuk pengujian logika, berkas, suara dan gambar 3D.

## Setelah mengedit

Dari folder utama, jalankan `node tests/run.cjs` jika Node.js tersedia. Pengujian memakai modul bawaan Node.js. `tests/paths.cjs` memeriksa jalur file dan sintaks, `tests/gameplay.cjs` memeriksa aturan permainan, `tests/voice.cjs` menguji dua tab dengan mikrofon dan koneksi tiruan, dan `tests/render.cjs` menjalankan 12 frame dengan kanvas simulasi di memori. Uji tampilan, audio dan unggahan berkas juga di browser.

Di folder hasil ekstraksi ZIP, buka `tests/rtc.html` melalui Live Server. Klik **Buka tab uji** lalu pilih **Uji aliran balik** di tab kedua. Pengujian memeriksa pemutaran dua aliran senyap di browser serta penutupan keduanya. Tidak ada izin mikrofon yang diminta. Untuk memeriksa suara manusia, gunakan headset dan uji mikrofon langsung di game.

Untuk membuat ulang ZIP, jalankan `py tools/package.py` di Windows atau `python3 tools/package.py` di macOS dan Linux. Hasilnya ada di `release/Bloomora.zip`. Jika menambahkan jenis aset baru, perbarui daftar ekstensi di `tools/package.py`. Di repositori hosting, gunakan opsi `--output dist/Bloomora.zip` untuk memperbarui tombol unduh di dalam game.

## Kredit

Kode, ikon permainan dan avatar dikembangkan dengan bantuan AI. Video pembuka dirender dari geometri 3D permainan. Musik instrumental dan efek suara dibuat dengan bantuan AI untuk Bloomora. Lisensi React, React DOM, Scheduler, Lucide dan Nunito tersedia di `licenses/`. Periksa ketentuan orisinalitas lomba dan dokumentasikan kontribusi tim sebelum pengumpulan.
