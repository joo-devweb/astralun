astralune: Bot WhatsApp yang Kuat dan Dapat Dikembangkan
Bot WhatsApp yang kuat dan dapat dikembangkan menggunakan `nathr-bailku`, dirancang untuk otomatisasi dan pengalaman interaktif. Fitur-fitur utamanya termasuk sistem plugin yang tangguh, dasbor web real-time, dan pengaturan yang mudah.

Deskripsi
`astralune` adalah aplikasi bot WhatsApp yang komprehensif yang menggunakan pustaka `nathr-bailku` untuk menyediakan integrasi yang mulus dengan WhatsApp. Bot ini memungkinkan pengguna untuk mengotomatisasi tugas, merespons pesan, dan memperluas fungsionalitas melalui sistem plugin dinamis. Bot ini juga mencakup dasbor berbasis web untuk memantau status dan interaksinya secara real-time.

Fitur
- *Integrasi WhatsApp*: Terhubung ke WhatsApp menggunakan kode pairing untuk pengaturan yang mudah.
- *Sistem Plugin Dinamis*: Perluas fungsionalitas bot dengan menambahkan, memodifikasi, atau menghapus plugin tanpa perlu restart.
- *Dasbor Real-time*: Pantau status bot, waktu aktif, dan metrik lainnya melalui antarmuka web yang dapat diakses melalui browser web.
- *Penanganan Pesan*: Memproses pesan WhatsApp yang masuk dan mengirimkannya ke plugin yang sesuai.
- *Kustomisasi*: Tambahkan perintah dan fitur baru dengan mudah melalui plugin JavaScript.

Instalasi
Untuk mengatur dan menjalankan `astralune`, ikuti langkah-langkah berikut:

1. *Kloning repositori* (jika Anda belum melakukannya):
git clone https://github.com/joo-devweb/astralun

cd astralun

3. *Instal dependensi*: `astralune` memerlukan Node.js (versi 20 atau lebih tinggi disarankan). Navigasikan ke direktori proyek dan instal paket yang diperlukan:
npm install

Penggunaan
Untuk memulai bot `astralune`:

1. *Jalankan bot*: Jalankan skrip start dari terminal Anda:
npm start

2. *Pairing (Pengaturan Pertama Kali)*: Pada pertama kali dijalankan, bot akan meminta Anda untuk memasukkan nomor WhatsApp Anda untuk pairing.
Masukkan nomor WhatsApp (kode negara + nomor, cth: 62812...):

Masukkan nomor Anda (misalnya, `6281234567890`). Bot kemudian akan menampilkan kode pairing yang perlu Anda masukkan ke aplikasi WhatsApp Anda di ponsel (biasanya di bawah Perangkat yang Terhubung -> Hubungkan dengan nomor telepon saja).
Contoh keluaran terminal:
🔑 Kode Pairing Anda: JONATHAN

Setelah dipasangkan, bot akan terhubung dan mencatat pesan sukses:
✅ Berhasil terhubung ke WhatsApp!

3. *Mengakses Dasbor*: Dasbor berbasis web akan tersedia setelah bot dimulai, biasanya di `http://localhost:3000` (atau port yang ditentukan dalam variabel lingkungan Anda).
[DASHBOARD] Server http://localhost:3000

Buka URL ini di browser web Anda untuk memantau status dan aktivitas bot secara real-time.

Sistem Plugin
`astralune` menggunakan sistem plugin dinamis untuk mengelola perintah dan fiturnya. Plugin adalah file JavaScript sederhana yang terletak di direktori `plugins/`.

- *Menambahkan Plugin*: Letakkan file `.js` baru di direktori `plugins/`. Bot akan secara otomatis mendeteksi dan memuatnya tanpa perlu restart.
- *Memodifikasi Plugin*: Edit file plugin yang ada. Bot akan secara otomatis memuat ulang plugin yang diperbarui, menerapkan perubahan Anda secara langsung.
- *Menghapus Plugin*: Hapus file `.js` dari direktori `plugins/`. Bot akan membongkarnya, menghapus fungsinya.

Fitur pemuatan dan pembongkaran dinamis ini memungkinkan pengembangan dan penyebaran fitur dan perintah baru yang mulus.

Lisensi
Proyek ini dilisensikan di bawah Lisensi GPL-3.0. Lihat file `LICENSE` untuk detail lebih lanjut (jika tersedia di repositori).

Penulis
Nathan
