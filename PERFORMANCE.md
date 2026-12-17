# Audit Performa Front-End

## 1. Informasi Proyek

  ----------------------------------------------------------------------------------------------------------
  Item                                Detail
  ----------------------------------- ----------------------------------------------------------------------
  Proyek                              LMS React --- `lms-react-styling-vercel`

  Repositori                          [GitHub](https://github.com/bramantioghany/lms-react-styling-vercel)

  URL Produksi                        <https://lms-react-styling-vercel.vercel.app/>

  Rute yang Diaudit                   `/` (Beranda)

  Branch Awal                         `main`

  Commit Awal                         `069baab` --- `fix: resolve hero image loading`

  Kondisi Working Tree Awal           Bersih

  Commit Optimasi                     TODO: tambahkan hash dan pesan commit setelah melakukan commit
                                      optimasi
  ----------------------------------------------------------------------------------------------------------

## 2. Metode Audit

Laporan ini membandingkan satu audit Lighthouse Navigation sebelum
optimasi dengan satu audit setelah optimasi.

Proses yang direkomendasikan dalam tugas, yaitu tiga kali pengujian
untuk kondisi awal dan tiga kali pengujian setelah optimasi,
disederhanakan menjadi satu kali pengujian untuk setiap tahap guna
menghemat waktu.

Oleh karena itu, hasil di bawah ini merupakan perbandingan berdasarkan
satu kali pengujian, bukan nilai median, dan belum dapat membuktikan
konsistensi hasil dari beberapa kali pengujian.

### Lingkungan dan Pengaturan

  -----------------------------------------------------------------------
  Pengaturan                          Nilai yang Dicatat
  ----------------------------------- -----------------------------------
  Alat Audit                          Lighthouse 13.6.0

  Browser                             Chromium 159.0.0.0 dengan DevTools

  Profil Perangkat                    Desktop Emulasi

  Mode                                Navigation

  Throttling                          Custom throttling

  Sesi                                Satu sesi halaman; pemuatan halaman
                                      pertama

  Waktu Pengambilan Sebelum Optimasi  17 Desember 2026, pukul 21.39 WIB

  Waktu Pengambilan Setelah Optimasi  17 Desember 2026, pukul 22.21 WIB
  -----------------------------------------------------------------------

URL produksi, rute, versi Lighthouse, profil perangkat, mode, dan label
throttling yang sama digunakan pada kedua pengujian.

Parameter custom throttling secara spesifik dan kondisi cache browser
tidak dicatat. Hal ini menjadi keterbatasan dalam membandingkan kedua
hasil pengujian.

### Langkah-Langkah Reproduksi

1.  Buka [URL produksi](https://lms-react-styling-vercel.vercel.app/).
2.  Buka Chrome DevTools, kemudian pilih **Lighthouse**.
3.  Pilih **Navigation**, **Desktop**, serta kategori **Performance**,
    **Accessibility**, dan **SEO**. **Best Practices** juga disertakan
    dalam laporan yang dicatat.
4.  Gunakan konfigurasi custom throttling yang sama.
5.  Jalankan **Analyze page load** dan catat metrik yang ditampilkan.
6.  Untuk pengujian setelah optimasi, ulangi audit pada versi hasil
    optimasi yang sudah di-deploy menggunakan pengaturan yang sama.

## 3. Hasil Awal: Sebelum Optimasi

### Hasil Lighthouse --- Before-1

  Metrik                                 Hasil
  -------------------------------- -----------
  Performance                               90
  Accessibility                             92
  Best Practices                           100
  SEO                                       83
  First Contentful Paint (FCP)       0,4 detik
  Largest Contentful Paint (LCP)     0,5 detik
  Total Blocking Time (TBT)              70 ms
  Cumulative Layout Shift (CLS)              0
  Speed Index                        5,2 detik

### Bukti dan Identifikasi Masalah

Panel Network pada Chrome DevTools menunjukkan bahwa gambar hero
berhasil dimuat, tetapi sumber daya gambar PNG memiliki ukuran sekitar
205 kB.

Insight Lighthouse bernama **Improve image delivery** mengidentifikasi
aset hero sebagai berikut:

-   **Aset:** `hero-learning-DZQfMVIB.png`
-   **Ukuran sumber daya menurut Lighthouse:** sekitar 200,3 KiB
-   **Perkiraan potensi penghematan:** sekitar 170,8 KiB
-   **Dimensi sumber:** 500 × 469 piksel
-   **Dimensi tampilan:** sekitar 426 × 426 piksel
-   Lighthouse menyarankan penggunaan format gambar modern seperti WebP
    atau AVIF serta penyediaan gambar dengan ukuran yang sesuai.

Hasil production build juga menunjukkan bahwa aset gambar hero dalam
format PNG memiliki ukuran 205,12 kB.

Insight Lighthouse bernama **Layout shift culprits** melaporkan total
skor layout shift sebesar 0,144 dalam investigasi tambahan pada kondisi
awal. Insight tersebut mengidentifikasi elemen gambar yang belum
memiliki ukuran eksplisit:

``` html
<img class="mx-auto max-h-80 w-3/4 object-cover">
```

Selector elemen:

``` css
img.mx-auto.max-h-80.w-3/4.object-cover
```

Bagian terkait adalah:

``` css
section#courses.mx-auto.max-w-6xl.px-6.py-16
```

Investigasi **LCP breakdown** juga mengidentifikasi selector gambar hero
yang sama sebagai elemen LCP. Rincian yang diberikan adalah:

  Subbagian LCP              Durasi
  ------------------------ --------
  Time to First Byte          40 ms
  Resource Load Delay        260 ms
  Resource Load Duration     670 ms
  Element Render Delay        20 ms

**Catatan konsistensi data:** Total durasi dari seluruh subbagian LCP
tersebut adalah 990 ms. Nilai ini tidak sesuai dengan hasil LCP Before-3
yang tercatat secara terpisah, yaitu 0,6 detik.

Oleh karena itu, rincian tersebut tetap disimpan sebagai bukti
diagnostik saja dan tidak digunakan untuk menghitung perbandingan
Before-1 dengan After-1.

Temuan lain pada kondisi awal meliputi JavaScript yang tidak digunakan,
peluang minifikasi kode, tugas main thread yang berdurasi panjang,
kontras warna yang tidak memadai, tidak adanya main landmark, meta
description yang belum tersedia, serta file `robots.txt` yang tidak
valid.

## 4. Optimasi yang Diimplementasikan

### Konversi Format Gambar Hero

Gambar hero dikonversi dari format PNG menjadi WebP menggunakan Squoosh.

  Item                           Sebelum                        Sesudah
  ------------------------------ ------------------------------ ---------------
  Format Gambar                  PNG                            WebP
  Ukuran File                    205,12 kB (production build)   Sekitar 16 kB
  Perkiraan Pengurangan Ukuran   ---                            92,2%

Perhitungan berdasarkan ukuran file yang dilaporkan:

``` text
(205.12 - 16) / 205.12 × 100 ≈ 92.2%
```

Perubahan aset yang dimaksud adalah dari `hero-learning.png` menjadi
`hero-learning.webp`, yang kemudian direferensikan oleh komponen hero.

### Detail Implementasi yang Perlu Diverifikasi Sebelum Pengumpulan

Pastikan bahwa:

-   File `src/components/.../Hero.jsx` (jalur proyek sebenarnya mungkin
    berbeda) mengimpor `hero-learning.webp`.
-   Versi yang sudah di-deploy menggunakan aset gambar tersebut.
-   Periksa apakah atribut eksplisit `width="500"` dan `height="469"`
    sudah ditambahkan ke elemen `<img>`.

Nilai CLS After-1 yang dilaporkan adalah 0,005. Oleh karena itu, laporan
ini tidak mengaitkan nilai tersebut dengan perubahan kode tertentu
sebelum kode akhir komponen diverifikasi.

### Metrik yang Menjadi Target Optimasi

-   Mengurangi ukuran transfer gambar dan meningkatkan proses pengiriman
    gambar.
-   Mengurangi waktu yang diperlukan untuk memuat gambar hero, yang
    diidentifikasi Lighthouse sebagai elemen LCP.
-   Mempertahankan tampilan dan tata letak gambar hero seperti
    sebelumnya.

## 5. Hasil Setelah Optimasi

### Hasil Lighthouse --- After-1

Diambil pada 17 Desember 2026, pukul 22.21 WIB.

  Metrik                                 Hasil
  -------------------------------- -----------
  Performance                              100
  Accessibility                             92
  Best Practices                           100
  SEO                                       83
  First Contentful Paint (FCP)       0,3 detik
  Largest Contentful Paint (LCP)     0,4 detik
  Total Blocking Time (TBT)              10 ms
  Cumulative Layout Shift (CLS)          0,005
  Speed Index                        0,5 detik

Insight **Improve image delivery** tidak lagi muncul dalam laporan
Lighthouse After-1.

Namun, hasil diagnostik masih mengidentifikasi JavaScript yang tidak
digunakan, peluang minifikasi JavaScript, dan dua tugas main thread yang
berdurasi panjang.

Temuan pada Accessibility masih tetap ada, yaitu kontras warna yang
tidak memadai dan tidak adanya main landmark.

Temuan pada SEO juga masih tetap ada, yaitu meta description yang belum
tersedia dan `robots.txt` yang tidak valid.

## 6. Perbandingan Sebelum dan Sesudah Optimasi

Tabel berikut membandingkan satu hasil pengujian yang tercatat pada
setiap tahap.

  Metrik              Before-1     After-1 Perbedaan
  ---------------- ----------- ----------- -------------------------------
  Performance               90         100 +10 poin
  Accessibility             92          92 Tidak berubah
  Best Practices           100         100 Tidak berubah
  SEO                       83          83 Tidak berubah
  FCP                0,4 detik   0,3 detik 0,1 detik lebih cepat (25%)
  LCP                0,5 detik   0,4 detik 0,1 detik lebih cepat (20%)
  TBT                    70 ms       10 ms Berkurang 60 ms (85,7%)
  CLS                        0       0,005 Meningkat sebesar 0,005
  Speed Index        5,2 detik   0,5 detik 4,7 detik lebih cepat (90,4%)

### Interpretasi Hasil

-   Skor Performance meningkat dari 90 menjadi 100.
-   LCP menurun dari 0,5 detik menjadi 0,4 detik berdasarkan hasil
    pengujian yang tercatat.
-   TBT menurun dari 70 ms menjadi 10 ms.
-   Speed Index menurun dari 5,2 detik menjadi 0,5 detik.
-   CLS sedikit meningkat dari 0 menjadi 0,005. Nilai ini masih
    tergolong kecil, tetapi harus dilaporkan sebagai peningkatan
    pergeseran tata letak, bukan sebagai perbaikan.
-   Skor Accessibility, Best Practices, dan SEO tidak mengalami
    perubahan.
-   Ukuran file gambar hero berkurang sekitar 92,2%, dan Lighthouse
    tidak lagi menampilkan insight **Improve image delivery**.

Karena perbandingan ini hanya berdasarkan satu kali pengujian untuk
setiap tahap, perbedaan hasil juga dapat dipengaruhi oleh variasi
pengukuran Lighthouse yang normal.

Perbandingan ini menunjukkan adanya korelasi dengan optimasi yang
dilakukan, tetapi tidak membuktikan bahwa konversi gambar saja menjadi
penyebab seluruh perubahan metrik tersebut.

## 7. Validasi dan Pemeriksaan Regresi

Catat hasil sebenarnya sebelum melakukan pengumpulan tugas.

  -----------------------------------------------------------------------
  Pemeriksaan                         Hasil
  ----------------------------------- -----------------------------------
  Halaman beranda berhasil dimuat     TODO: verifikasi
  pada URL produksi                   

  Gambar hero terlihat dan tidak      TODO: verifikasi
  menampilkan indikator gambar rusak  

  Pemotongan gambar dan tata letak    TODO: verifikasi
  hero tetap sesuai                   

  Navigasi utama dan tombol hero      TODO: uji satu alur penggunaan
  berfungsi                           

  Pemeriksaan Accessibility (misalnya TODO: catat hasil sebenarnya
  navigasi keyboard atau pemeriksaan  
  landmark)                           

  Pemeriksaan SEO (meta description   Masalah sebelumnya masih ditemukan
  dan robots.txt)                     di Lighthouse; catat hasil validasi
                                      terpisah

  Production build setelah optimasi   TODO: jalankan `npm run build` dan
                                      catat hasilnya

  Permintaan jaringan memuat aset     TODO: verifikasi melalui Network di
  WebP                                DevTools
  -----------------------------------------------------------------------

Jangan tandai suatu pemeriksaan sebagai berhasil sebelum pemeriksaan
tersebut benar-benar dilakukan.

## 8. File dan Bukti Pendukung

Folder bukti yang disarankan:

``` text
evidence/
├── before-1.png
├── after-1.png
├── before-network-hero.png
├── before-image-delivery.png
├── layout-shift-culprits.png
└── lcp-breakdown.png
```

Sertakan tangkapan layar atau laporan Lighthouse yang benar-benar
tersedia.

Nama file di atas hanya merupakan rekomendasi. Jangan mencantumkan file
bukti yang belum disimpan.

## 9. Kesimpulan

Optimasi yang dipilih berhasil mengurangi ukuran gambar hero dari
sekitar 205,12 kB menjadi 16 kB, atau mengalami pengurangan sekitar
92,2%.

Berdasarkan hasil pengujian Lighthouse yang tercatat, skor Performance
meningkat dari 90 menjadi 100, LCP menurun dari 0,5 detik menjadi 0,4
detik, dan TBT menurun dari 70 ms menjadi 10 ms.

CLS sedikit meningkat dari 0 menjadi 0,005 dan dicantumkan secara
transparan sebagai konsekuensi dalam perbandingan ini.

Hasil optimasi ini cukup menjanjikan. Namun, evaluasi masih terbatas
pada satu kali pengujian Lighthouse sebelum optimasi dan satu kali
pengujian setelah optimasi.

Melakukan pengulangan sebanyak tiga kali audit untuk setiap tahap,
sesuai dengan ketentuan awal tugas, akan memberikan bukti yang lebih
kuat mengenai konsistensi hasil optimasi.

## 10. Informasi Commit Akhir

-   **Commit awal:** `069baab` --- `fix: resolve hero image loading`
-   **Commit optimasi:** TODO: tambahkan hash dan pesan commit akhir.
-   **Deployment:** <https://lms-react-styling-vercel.vercel.app/>
