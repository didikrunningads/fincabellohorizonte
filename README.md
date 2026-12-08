# Finca Bello Horizonte — Static HTML Landing Page

Website ini sudah berbentuk **HTML statis murni** (tanpa Node.js, tanpa build step).

## Cara Membuka di Chrome & Mengedit di VS Code (Mac)
1. Ekstrak file ZIP.
2. Klik ganda **`index.html`** untuk langsung membukanya di Chrome.
3. Untuk mengedit, buka folder ini di **Visual Studio Code** (**File → Open Folder...**), simpan perubahan (`Cmd + S`), lalu refresh Chrome.

## Struktur File Penting (yang perlu diunggah ke hosting / `public_html`)
- `index.html` — Halaman utama landing page
- `favicon.svg` — Ikon tab browser
- `assets/css/styles.css` — Seluruh gaya/desain halaman
- `assets/js/data.js` — Teks EN/ES, tautan Airbnb & sosial media, 30 slot foto galeri, dan daftar video Vimeo
- `assets/js/logic.js` — Validasi formulir & utilitas
- `assets/js/app.js` — Interaksi bahasa, galeri lightbox, dan pengiriman formulir
- `src/assets/images/` — Folder gambar properti

## Cara Menambahkan 30 Foto Anda Sendiri
1. Masukkan file foto Anda ke folder **`src/assets/images/`** (misalnya `foto-07.jpg`, `foto-08.jpg`, dst.).
2. Buka **`assets/js/data.js`**, cari bagian `ADDITIONAL_PHOTO_SLOTS`, lalu ubah `src: ''` menjadi:
   ```js
   src: './src/assets/images/foto-07.jpg'
   ```

## Aktivasi Form Inquiry (FormSubmit)
- Formulir "Want to Buy" mengirim langsung ke **`tatanvelez87@hotmail.com`** lewat **FormSubmit**.
- Setelah diunggah ke hosting (`https://domain-anda.com`), lakukan **1 kali pengiriman percobaan** lewat form tersebut.
- Buka inbox `tatanvelez87@hotmail.com` dan klik link **Activate Form** dari FormSubmit. Setelah itu, semua pesan dari pengunjung otomatis masuk ke email tujuan.
