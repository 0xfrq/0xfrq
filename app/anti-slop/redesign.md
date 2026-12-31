# Portofolio Fariq

Pengujian produksi lokal pada 31 Desember 2026 menggunakan Chromium melalui Playwright. Acuan visualnya [shanzhy.io](https://shanzhy.io/). Profil, kontak, buku, dan daftar proyek berasal dari repo Fariq.

## Pengukuran beranda versi awal

Dengan cache kosong dan layar 1366 × 768, jumlah `transferSize` entri Resource Timing sekitar delapan detik setelah membuka beranda adalah 1.081.341 byte pada referensi dan 205.560 byte pada build lokal. Aset turun 81%. HTML awal di luar perbandingan ini. Nilai transfer dipengaruhi kompresi server. Hasil ini tidak mengukur penghematan CPU atau baterai.

Beranda lokal meminta 11 aset, tanpa gambar Works. Canvas hanya mencakup area objek. Gambar ulang dibatasi sekitar 30 fps dengan rasio piksel maksimal 1,5. Saat tab tersembunyi atau dialog terbuka, komponen membatalkan jadwal gambar ulang.

## 1. Pemeriksaan utama

| Aturan | Hasil dan bukti |
| --- | --- |
| R-02 | PASS. Teks antarmuka yang ditulis untuk desain ini tidak memakai em dash. |
| R-03 | PASS. Lebar dokumen sama dengan lebar layar pada 320, 390, 768, 844, 1024, dan 1440 px. Galeri juga diuji dengan sentuhan. |
| R-17 | PASS. Bintang, bahasa, dan aktivitas GitHub berasal dari data repo. |
| R-18 | PASS. Tidak ada testimoni. |
| R-23 | PASS. Struktur mengikuti acuan pilihan pengguna. Ikon [afk.](https://github.com/0xfrq/afk.) dan sampul [Vynl](https://github.com/0xfrq/vynl) berasal dari proyek masing-masing. Pratinjau portofolio adalah tangkapan layar lokal. |
| R-24 | PASS. Keempat rute menu terbuka dalam pengujian. |
| R-25 | PASS. Teks utama hitam di atas putih atau putih di atas latar mendekati hitam. Abu-abu menu #767676 di putih mencapai 4,54 banding 1. Kontras terendah dari pasangan warna buku adalah 8,08 banding 1. |
| R-26 | PASS. Hasil interaksi tercatat di bawah. |
| R-27 | PASS. Blog memiliki tampilan memuat, daftar kosong, dan tautan ke blog ketika API gagal. Daftar repo lokal memiliki keadaan kosong. |
| R-28 | PASS. Tidak ada FAQ. |
| R-32 | PASS. Enter membuka dialog, Escape menutupnya, dan Spasi melanjutkan animasi. Fokus memiliki garis penanda. |
| R-33 | PASS. Perubahan antarmuka berada di sumber Next.js dan CSS. |
| R-34 | PASS. Beranda selalu gelap dan halaman baca selalu terang sesuai acuan. Pengalih tema lama dihapus. |
| R-35 | PASS. ESLint dan build Next.js berhasil. Pengujian browser selesai tanpa error konsol. |
| R-36 | PASS. Tidak menampilkan penghargaan situs referensi sebagai milik Fariq. |
| R-37 | PASS. Pengguna memilih shanzhy.io dengan data Fariq dan prioritas ukuran unduhan. |
| R-38 | PASS. Deskripsi berdasarkan profil, README proyek, dan perilaku portofolio lokal. |
| R-39 | PASS. Tombol dan tautan memakai elemen native. Dialog memiliki nama, dokumen memakai bahasa Inggris, dan animasi berhenti pada preferensi pengurangan gerak. |
| R-40 | PASS. Ukuran kanvas dan wadah gambar ditetapkan sebelum pemuatan. Font Inter Latin disajikan lokal dengan lisensi di app/fonts. |

## 2. Alasan visual

| Aturan | Hasil dan bukti |
| --- | --- |
| R-01 | PASS. Gradasi gelap membedakan volume kaca dari latar. |
| R-04 | PASS. Ikon penunjuk merupakan identitas afk. |
| R-06 | PASS. Inter mempertahankan proporsi huruf acuan dan dipakai untuk judul serta isi. |
| R-07 | PASS. Kisi memperlihatkan tanggal kontribusi di kalender dan susunan balok dalam permainan. |
| R-08 | PASS. Panah indeks menunjukkan tujuan eksternal atau jalan kembali. |
| R-09 | PASS. Tidak ada lencana promosi. |
| R-10 | PASS. Transparansi menunjukkan umur lintasan dan meredupkan arena saat jeda. |
| R-12 | PASS. Bayangan memberi kedalaman pada ikon dan piringan dalam ilustrasi karya. |
| R-13 | PASS. Kontrol tanpa efek cahaya. |
| R-14 | PASS. Tiga cuplikan karya berukuran sama sebelum fokus, lalu karya terpilih melebar. |
| R-19 | PASS. Gerak memperlihatkan lintasan Lorenz, pembukaan menu, dan perubahan pilihan karya. |
| R-22 | PASS. Piringan menghubungkan gambar sampul Vynl dengan aplikasi audio. |

## 3. Karakter dan komposisi

- PASS. Energy 2, Rhythm 2, Motion 3 ditetapkan sebelum implementasi.
- PASS. Komposisi tetap berpusat dari animasi pembuka ke navigasi dan galeri.
- PASS. Tiap layar memiliki satu fokus berupa objek, daftar, proyek, atau judul.
- PASS. Ruang kiri dan kanan disediakan untuk identitas dan navigasi.
- PASS. Garis dua sayap Lorenz menjadi aksen utama beranda.
- PASS. Motif Lorenz muncul lagi dalam galeri dan detail portofolio.
- PASS. Arah desain ditetapkan untuk pengunjung portofolio Fariq sesuai referensi terbaru.

## 4. Mutu

| Aturan | Hasil dan bukti |
| --- | --- |
| C-1 | PASS. Posisi teks tepi memberi ruang untuk rotasi. |
| C-2 | PASS. Galeri, kontak, dan menu diuji di browser. |
| C-3 | PASS. Arsip proyek, tulisan, dan buku tetap dapat diakses. |
| C-4 | PASS. Pemeriksaan meliputi keyboard, sentuhan, pengurangan gerak, dan layar lanskap. |
| C-5 | PASS. Tautan dan identitas mengikuti data Fariq. |
| R-05 | PASS. Halaman pembuka berisi satu objek interaktif dan akses menu. |
| R-11 | PASS. Bingkai gambar bersudut siku. Piringan berbentuk lingkaran. |
| R-15 | PASS. Label pembuka mengikuti acuan. All projects dan View project on GitHub menyebutkan tujuan. |
| R-16 | PASS. Deskripsi karya menyebutkan fungsi spesifik tiap proyek. |
| R-20 | PASS. Lintasan Lorenz dan karya Fariq menandai portofolio pada beranda dan galeri. |
| R-21 | PASS. Latar gelap untuk lintasan dan arena permainan, latar terang untuk membaca. |
| R-29 | PASS. Teks hitam dan putih, warna terbatas pada geometri, data bahasa, dan media karya. |
| R-30 | PASS. Kemiripan desain diminta secara eksplisit. Identitas, tautan, dan aset mengikuti Fariq. |
| R-31 | PASS. Alasan untuk huruf, warna, jarak, komposisi, media, dan gerak dicatat di atas. |

## Catatan interaksi

- Tombol Pause menghentikan perubahan piksel. Ketika fokus ada pada Lorenz, Spasi menjeda atau melanjutkan animasi. Mode pengurangan gerak menghasilkan dua frame identik.
- Click here to explore dan Menu membuka navigasi. Close dan Escape menutup dialog.
- Home, Works, About, dan Contact membuka rute masing-masing. Nama Fariq mengembalikan pengguna ke beranda.
- Galeri afk., 0xfrq, dan Vynl merespons hover. Klik dan sentuhan membuka masing-masing detail. Back kembali ke galeri.
- All projects membuka enam repo. Tautan Works mengembalikan pengguna ke galeri.
- Writing memuat sepuluh tulisan. Bookshelf memuat koleksi buku. Keduanya memiliki tautan kembali ke About.
- Klik alamat email menghasilkan hitme@fariqdoing.tech di clipboard.
- Pengujian memeriksa URL tab baru dari tiga detail, enam repo, sepuluh tulisan, GitHub, LinkedIn, X, dan Instagram. Permintaan eksternal dalam rangkaian tes ini disimulasikan setelah navigasi untuk memeriksa URL tujuan saja. Ketersediaan semua situs eksternal tidak diuji.

## Galeri All projects

Pada 31 Desember 2026, enam pin di [profil GitHub Fariq](https://github.com/0xfrq) cocok dengan `app/data/pinned-repos.json`. Situs memasangkan gambar berdasarkan URL repo. Urutan dan metadata mengikuti sinkronisasi GitHub. Pin baru tetap memiliki tautan dan deskripsi sampai ada screenshot untuk URL tersebut.

| Sumber | Cara mengambil gambar |
| --- | --- |
| [afk.](https://github.com/0xfrq/afk./tree/b8d14ef) | Render WPF dari AnswerOverlay.cs memakai pesan uji lokal tentang pintasan keyboard. |
| [Vynl](https://github.com/0xfrq/vynl/tree/b39af91) | Tes Robolectric Android 14 memakai VynlTheme, SectionTitle, CategoryGrid, gambar, dan terjemahan dari clone. |
| [OaSis](https://github.com/0xfrq/OaSis/tree/b4c4557) | Kompilasi kernel i386 dengan GCC dan NASM. QEMU tanpa jaringan merekam keluaran help dari VGA. |
| [Assetivo](https://github.com/renaro-labs/assetivo/tree/298c60c) | Chromium merender HTML, CSS, dan 21 gambar dari build Next.js yang tersimpan di repo. |
| [spo-taskbar](https://github.com/0xfrq/spo-taskbar/tree/73402f9) | Tangkapan label Tk milik mainv2.py dengan teks uji yang diproses parser LRC lokal. |
| [GitAuto](https://github.com/0xfrq/gitauto/tree/cf8f0dd) | Eksekusi gitauto.c hasil kompilasi dengan remote Git lokal. xterm.js menampilkan keluaran PowerShell. |

- PASS R-03, R-25, R-39. Lebar 320, 390, 768, 1366, dan 1440 px diperiksa. Teks metadata #595959 pada putih, fokus terlihat, dan tiap pratinjau memiliki nama serta teks alternatif.
- PASS R-14, R-20, R-31. Bingkai dua kolom memudahkan perbandingan. Rasio gambar asli dipertahankan dalam bingkai dan tampilan penuh. Pada ponsel galeri memakai satu kolom.
- PASS R-17, R-23, R-38. Sumber snapshot tercatat di atas. Keterangan afk., spo-taskbar, dan GitAuto menjelaskan penggunaan data uji.
- PASS R-24, R-26, R-32. Keenam gambar membuka penampil. Previous, Next, dan tombol panah berpindah gambar. Close dan Escape menutup dialog. URL keenam repo dan tautan profil sesuai tujuan.
- PASS R-35, R-40. ESLint dan build produksi berhasil. Playwright mendekode semua gambar tanpa error konsol. Total file gambar 245.292 byte. Galeri memuat dua gambar pertama secara langsung dan memakai lazy loading untuk sisanya.

## Lorenz, navigasi dan Commit Rally

Pemeriksaan produksi lokal, Chromium dan Playwright. Pengujian sentuh memakai emulasi browser.

- R-02, R-15, R-16, R-36 PASS. Launch, Pause, Resume, Play again dan Reset menyebutkan tindakan. Deskripsi proyek menjelaskan perilaku yang dapat dicoba di beranda.
- R-03 PASS. Beranda diuji pada 320, 390, 568, 667, 768, 844, 1366 dan 1440 px. Tombol memiliki area minimal 44 px. Papan permainan muat pada 320 × 568, 390 × 844, 568 × 320, 768 × 1024, 844 × 390 dan 1366 × 768.
- R-17, R-23, R-38 PASS. Data lokal GitHub mencakup 366 hari dengan 179 hari aktif dan 1.132 kontribusi. Kode memakai hari UTC untuk baris dan kelompok minggu untuk ronde. Gambar Works diperbarui dari tangkapan lokal 1366 × 768.
- R-24, R-26 PASS. Tes menunda permintaan rute 350 ms. Pada lima pergantian rute antara Home, Works, About dan Contact, pemeriksaan per frame tidak mendeteksi halaman lama terbuka sebelum pergantian rute atau dialog lama tersisa setelah pergantian. Pilihan halaman yang sudah aktif dan Escape menutup dialog.
- R-25, R-29 PASS. Tanggal dan nilai terbaca sebagai teks di bawah kisi. Warna biru menyatakan 0, 1–3, 4–9, 10–19 dan 20+ kontribusi. Arena menampilkan skor putih atau biru muda di atas latar #070912.
- R-27, R-32, R-39 PASS. Kalender menyediakan tombol hari sebelumnya dan berikutnya, panah, Home dan End. Data kosong mendapat keterangan. Dialog permainan menerima fokus di Launch. Tombol Escape menutup dialog. Setelah gerakan sentuh di kanvas Lorenz, Play menerima ketukan pertama.
- R-33, R-35 PASS. ESLint dan build Next.js lulus. Tes browser meliputi hover, sentuhan, keyboard, jeda, lanjut, penyimpanan skor lokal, dan membuka ulang permainan. Simulasi pada tiga rasio arena mencapai kemenangan 1.132 poin, serta menguji kehabisan nyawa dan mulai ulang.
- R-34, R-40 PASS. Gambar Lorenz berhenti saat menu terbuka atau pengurangan gerak aktif. Tes desktop mengukur 61 gambar dalam dua detik dan 33 dalam 1,1 detik dengan enam jejak aktif. Transfer aset beranda sekitar 207 KB di server produksi lokal. Tidak ada dependensi baru.
- R-01, R-07, R-13, R-19, R-20, R-31 PASS. Energy 2, Rhythm 2, Motion 3. Warna membedakan sayap dan sorot emas menandai jejak pengunjung. Setiap balok mewakili satu tanggal aktif. Empat ruas pemukul menandai kemajuan menuju pukulan yang membersihkan balok sekitar. Pengurangan gerak mematikan ekor bola dan serpihan.
- C-1 sampai C-5 PASS. Lintasan dan permainan merespons input pengguna. Grafik tetap dapat dibaca tanpa memulai permainan. Skor tertinggi tersimpan pada browser yang mendukung penyimpanan lokal.
- Bagian di luar perubahan ini mengikuti laporan awal.

## Kursor dan Writing

- R-02, R-15, R-16, R-36 PASS. Judul asli dari blog tetap utuh. Label About dan Open the blog menyebut tujuan.
- R-03, R-32 PASS. Playwright memeriksa lebar 320, 390, 640, 641, 768 dan 1366 px. Area tautan artikel setinggi minimal 44 px. Tidak ada luapan horizontal. Enter membuka tulisan pertama.
- R-17, R-23, R-38 PASS. Sepuluh judul dan tanggal diambil dari API. Rentang 2022 sampai 2026 mengikuti tanggal publikasi dalam zona Asia/Jakarta. Empat gambar SVG kursor dibuat untuk permintaan ini.
- R-24, R-26 PASS. Sepuluh tab baru menuju alamat artikel masing-masing. Browser tes menyimulasikan respons tujuan eksternal. Navigasi Writing ke About dan kembali berhasil, tanpa warna kertas tertinggal.
- R-25, R-29 PASS. Judul #241f19, kategori #676054 dan nomor #913b2b pada kertas #faf8f1. Kursor panah memakai kontur gelap dan putih.
- R-27, R-39 PASS. Judul dan tautan kembali tersedia selama pemuatan. Halaman di luar rentang dibatasi ke halaman terakhir. Kondisi kosong dan gagal memiliki pesan. Kursor zoom, game, kalender, teks dan tombol nonaktif diperiksa di Chromium.
- R-33, R-34, R-35, R-40 PASS. ESLint dan build produksi berhasil. Tidak ada error konsol pada tes Writing dan kursor. Empat berkas kursor berjumlah 1.787 byte. Halaman memakai font serif dari perangkat.
- R-06, R-19, R-20, R-31 PASS. Energy 1, Rhythm 2, Motion 1 untuk Writing. Nomor tepi dan titik penghubung membantu pembaca mencari tanggal. Di ponsel tanggal berada di samping kategori. Jejak biru dan merah muda mengikuti warna Lorenz, berhenti ketika mouse diam, dan nonaktif pada layar sentuh atau mode pengurangan gerak.
- C-1 sampai C-5 PASS. Teks panjang, halaman sempit, tautan, tampilan saat memuat, dan kontrol kursor diperiksa. Bagian lain mengikuti laporan sebelumnya.
