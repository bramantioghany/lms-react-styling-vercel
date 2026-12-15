# SkillHub LMS

Aplikasi frontend LMS berbasis React yang terhubung dengan Dummy JSON API.

**Live demo vercel:** https://lms-react-styling-vercel.vercel.app/

**Repository:** https://github.com/bramantioghany/lms-react-styling-vercel

## Fitur Utama
- Daftar user dari API dengan pagination di halaman Home
- Halaman detail user
- Login dan register (simulasi) dengan token
- Protected route untuk halaman detail user
- Desain responsive (desktop dan mobile)

## Fitur Tambahan
- Loading dan error state di setiap request
- Navbar responsive dengan hamburger menu dan link aktif
- Redirect kembali ke halaman tujuan setelah login
- Sesi login tersimpan (localStorage)

## Library yang Digunakan
| Library           | Kegunaan                              |
|-------------------|---------------------------------------|
| React             | UI component                          |
| Vite              | Build tool dan dev server             |
| React Router DOM  | Routing dan protected routes          |
| Tailwind CSS      | Styling berbasis utility class        |
| gh-pages          | Deploy ke GitHub Pages                |

## API
Dummy JSON (https://dummyjson.com): `/users`, `/users/{id}`, `/users/add`, `/auth/login`.
Catatan: `/users/add` hanya simulasi, data tidak benar-benar tersimpan.

**Akun demo:** `emilys` / `emilyspass`

## Struktur Folder
(isi dengan struktur src/ Anda)

## Menjalankan Secara Lokal
    npm install
    npm run dev
