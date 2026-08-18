# XII TKJ 3 — Our Journey Among The Stars

Website kelas bertema Interactive Galaxy / Outer Space. Dibuat murni dengan HTML, CSS, dan JavaScript vanilla — tanpa framework, tanpa proses build. Tinggal buka file HTML di browser.

## Struktur folder

```
xii-tkj-3/
├── index.html         Halaman Home / Class (hero, Command Center, The Crew)
├── schedule.html       Halaman Mission Control (piket + roster pelajaran)
├── memories.html        Halaman Memories (galeri kenangan)
├── css/style.css        Semua styling (warna, font, animasi, responsive)
├── js/main.js            Loading screen, animasi galaxy, navbar, struktur kelas, 40 siswa
├── js/schedule.js        Data & render jadwal piket + roster pelajaran
├── js/memories.js        Data & render galeri kenangan + lightbox
└── assets/               Foto kelas, foto siswa, foto struktur, foto memories
```

## Cara menjalankan

Buka `index.html` langsung di browser, atau jalankan local server (disarankan agar semua fitur — termasuk gambar — berjalan mulus):

```
python3 -m http.server 8000
```

lalu buka `http://localhost:8000` di browser.

## Cara mengganti data (tanpa menyentuh HTML)

Semua nama, foto, dan jadwal disimpan sebagai data di JavaScript agar mudah diganti kapan saja.

| Yang ingin diganti | Edit di file | Nama variabel |
|---|---|---|
| Wali kelas, ketua kelas, dst | `js/main.js` | `classStructure` |
| Nama & foto 40 siswa | `js/main.js` | `students` |
| Jadwal piket (Senin–Jumat) | `js/schedule.js` | `piketSchedule` |
| Roster pelajaran per hari | `js/schedule.js` | `rosterSchedule` |
| Foto & caption galeri kenangan | `js/memories.js` | `memories` |
| Foto hero (foto kelas) | `assets/foto-kelas.jpeg` | ganti file dengan nama sama, atau ubah path di `css/style.css` bagian `.hero__bg` |

Contoh mengganti satu siswa di `students` (js/main.js):

```js
{
  id: 1,
  name: "Nama Asli Siswa",
  nickname: "Panggilan",
  photo: "assets/students/student01.jpeg", // kosongkan "" jika belum ada foto
  info: "Deskripsi singkat siswa ini.",
}
```

Selama foto belum ditambahkan, card akan otomatis menampilkan avatar inisial bergaya hologram — jadi tampilan tetap rapi meski data belum lengkap.

## Catatan

- Semua warna & efek (glassmorphism, neon glow, particle) diatur lewat CSS custom properties di bagian atas `css/style.css` — ubah di satu tempat untuk mengubah seluruh tema.
- Animasi menghormati preferensi `prefers-reduced-motion` pengguna.
- Grid siswa: 5 kolom (desktop) → 4 (tablet besar) → 3 (tablet) → 2 (mobile).
