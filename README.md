# Bot WhatsApp Auto Order (Free)

Script WhatsApp Bot Multi-Device sederhana yang dikhususkan untuk keperluan Auto Order / Store Bot. Script ini dibuat menggunakan library `@whiskeysockets/baileys`.

👤 **Creator:** Ronzz YT

---

🔥 **SLOT TERBATAS! FREE TRIAL PANEL BOT!** 🔥

Mau rasain sensasi nge-host server pake Panel Pterodactyl secara *GRATIS*? Pas banget, kami lagi buka open trial buat kamu yang mau tes kestabilan dan kecepatan panel kami.

Langsung gaskeun bikin server kamu sekarang sebelum kehabisan slot! Prosesnya otomatis lewat bot, tinggal klik link di bawah:

👇👇👇  
**[Ambil Free Trial Disini](https://wa.me/6285129936109?text=freetrial)**  
Atau beli jika kehabisan free trial: **[Beli Panel Plan](https://wa.me/6285129936109?text=plan)**

---

## 📋 Persyaratan (Prerequisites)

Sebelum menginstal dan menjalankan script ini, pastikan Anda telah menginstal:
- **Node.js** (Disarankan menggunakan versi 20+)
- **Git** (Opsional, untuk clone repository)

---

## 🛠️ Panduan Penginstalan

### 🪟 Penginstalan di Windows
1. **Instal Node.js & Git:**
   - Unduh dan instal [Node.js (Versi 20+)](https://nodejs.org/)
   - Unduh dan instal [Git](https://git-scm.com/downloads)
2. **Buka Command Prompt (CMD) / PowerShell:**
   - Arahkan ke folder tempat Anda mengekstrak script ini.
   ```cmd
   cd path\ke\folder\SC-AUTO-ORDER-FREE-ENC
   ```
3. **Instal Modul / Dependencies:**
   ```cmd
   npm install
   ```

### 🐧 Penginstalan di Linux (Ubuntu/Debian)
1. **Buka Terminal** dan jalankan perintah berikut untuk menginstal Node.js, Git, dan FFmpeg (biasanya dibutuhkan untuk fitur media bot):
   ```bash
   sudo apt update
   sudo apt install nodejs npm git ffmpeg -y
   ```
2. **Arahkan ke direktori script:**
   ```bash
   cd path/ke/folder/SC-AUTO-ORDER-FREE-ENC
   ```
3. **Instal Modul / Dependencies:**
   ```bash
   npm install
   ```

### 📱 Penginstalan di Termux (Android)
1. **Buka Termux** dan jalankan perintah berikut secara berurutan untuk menginstal Node.js, Git, dan FFmpeg:
   ```bash
   pkg update -y && pkg upgrade -y
   pkg install nodejs git ffmpeg -y
   ```
2. **Berikan Izin Akses Penyimpanan (Storage):**
   ```bash
   termux-setup-storage
   ```
3. **Arahkan ke direktori script** (Asumsikan folder berada di penyimpanan internal Anda):
   ```bash
   cd /sdcard/SC-AUTO-ORDER-FREE-ENC
   ```
   *(Catatan: Sesuaikan dengan letak folder script Anda disimpan di HP)*
4. **Instal Modul / Dependencies:**
   ```bash
   npm install
   ```

---

## ⚙️ Konfigurasi (`setting.js`)

Sebelum menjalankan bot, Anda wajib mengatur konfigurasi pada file `setting.js`. Buka file `setting.js` menggunakan text editor pilihan Anda (seperti VSCode, Notepad, dll) dan ubah bagian-bagian berikut sesuai kebutuhan:

```javascript
// 1. Metode Login (Pairing Code atau QR Code)
global.pairingCode = true // true = Menggunakan Pairing Code (cukup 1 HP), false = Scan QR Code (butuh 2 HP)

// 2. API Key Payment Gateway
global.api_key = "ISI_API_KEY_ANDA_DISINI" // API Key dari RonzzPay (https://pg.ronzzyt.id)

// 3. Database
global.mongoURL = "" // Isi URL MongoDB jika ingin menggunakan database cloud. Kosongkan jika pakai lokal.

// 4. Informasi Bot & Owner
global.botName = "VelzzyBotz" // Nama Bot
global.owner = ["628817861263", "628817839722"] // Ganti dengan nomor WhatsApp Anda (Gunakan format 62...)
global.ownerNomer = "628817861263" // Nomor utama owner
global.ownerName = "Nama Anda" // Nama owner

// 5. Informasi Grup
global.linkGroup = "https://chat.whatsapp.com/..." // Link grup WhatsApp Anda
```

> **Catatan:** Jangan lupa untuk menyimpan (`Ctrl + S`) file `setting.js` setelah selesai mengubah konfigurasi.

---

## 🚀 Cara Menjalankan Bot

Setelah semua dependensi terinstal dan konfigurasi selesai diatur, jalankan bot dengan perintah:

```bash
npm start
```
atau
```bash
node ronzz
```

### Panduan Login:
- **Jika `pairingCode = true`**: Bot akan meminta Anda memasukkan nomor WhatsApp bot di terminal/console. Setelah dimasukkan, bot akan memberikan **Kode Pairing**. Masukkan kode tersebut di aplikasi WhatsApp > **Tautkan Perangkat** > **Tautkan dengan nomor telepon saja**.
- **Jika `pairingCode = false`**: Bot akan memunculkan **QR Code** di terminal. Scan QR Code tersebut menggunakan aplikasi WhatsApp di HP yang akan dijadikan bot (WhatsApp > **Tautkan Perangkat**).

---

## 💡 Tips & Panduan Tambahan

**Trik jika gagal menautkan perangkat saat menggunakan Pairing Code:**
1. Masukkan kode pairing ke menu Tautkan Perangkat di WhatsApp.
2. Saat sedang loading proses penautan, hapus riwayat aplikasi (force close/tutup dari recent apps) WhatsApp Anda, lalu buka kembali.

> *Untuk bantuan lebih lanjut, silakan hubungi creator: [wa.me/628817861263](https://wa.me/628817861263)*

---

## 📜 Daftar Fitur Utama
- **Order Menu:** .stok, .buy.
- **Store Menu:** .list, .addlist, .dellist, .addtesti, .deltesti, .kalkulator, .proses, .done.
- **Group Menu:** .kick, .promote, .demote, .hidetag, .antilink, .welcome, dll.
- **Owner Menu:** .addproduk, .delproduk, .addstok, .delstok, .rekap, dll.
