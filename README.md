# Selenium SauceDemo Login Test

Tes otomatis alur **login** pada situs demo [SauceDemo](https://www.saucedemo.com) menggunakan **Selenium WebDriver** dan **TypeScript**. Proyek ini dibuat untuk tugas mata kuliah Software Testing (Study Case: Tools of Software Testing, Sesi 09).

> **Penulis:** Muhammad Paruk

## Skenario Pengujian

1. Membuka `https://www.saucedemo.com`.
2. Mengisi username `standard_user` dan password `secret_sauce` (akun demo publik yang tertera di halaman login).
3. Mengklik tombol **Login**.
4. Memverifikasi bahwa pengguna berhasil masuk ke halaman Products.

### Verifikasi (assertion)

| No | Yang diperiksa | Hasil yang diharapkan |
|----|----------------|-----------------------|
| 1 | URL halaman | Memuat `inventory.html` |
| 2 | Judul halaman | Bertuliskan `Products` |
| 3 | Daftar produk | Minimal satu produk tampil |

Skrip mencetak `HASIL TES: PASSED` jika semua verifikasi berhasil, atau `HASIL TES: FAILED` beserta pesan error jika ada yang gagal.

## Teknologi

- TypeScript
- Node.js
- Selenium WebDriver (`selenium-webdriver`)
- Google Chrome

## Struktur Proyek

```
.
├── src/
│   └── loginSauceDemo.ts    # skrip tes login
├── package.json
├── tsconfig.json
└── README.md
```

## Prasyarat

- [Node.js](https://nodejs.org) versi LTS
- Google Chrome (versi terbaru)

## Cara Menjalankan

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan tes (Chrome akan terbuka otomatis)
npm start
```

### Contoh Output

Angka pada baris `Produk` bisa berbeda mengikuti isi situs.

```
[LANGKAH 1] Membuka https://www.saucedemo.com
[LANGKAH 2] Mengisi username dan password
[LANGKAH 3] Mengklik tombol Login
[LANGKAH 4] Memverifikasi hasil
         URL    : https://www.saucedemo.com/inventory.html
         Judul  : Products
         Produk : 6 item tampil
[INFO] Screenshot disimpan sebagai evidence_browser_after_login.png
==================================================
HASIL TES: PASSED
==================================================
```

## Catatan

- Selenium Manager (bawaan `selenium-webdriver`) mengunduh ChromeDriver secara otomatis. Jika muncul error soal driver, perbarui Chrome dan pastikan koneksi internet aktif.
- Jika tes gagal, skrip menyimpan `evidence_browser_failed.png` dan mencetak baris `[DEBUG]` untuk membantu menelusuri penyebabnya.
- File `evidence_browser_after_login.png` dibuat otomatis di folder proyek saat tes berhasil dan tidak ikut di-commit (lihat `.gitignore`).
