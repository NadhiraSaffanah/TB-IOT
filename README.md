# TB-IOT

Sistem Pemantauan Kualitas Air Minum Berbasis IOT di Kampus UNPAR.

## Menjalankan Frontend

Pastikan Node.js dan npm sudah terpasang. Dari folder utama repository, jalankan:

```bash
cd frontend
npm install
npm run dev
```

Setelah Vite berjalan, buka alamat yang ditampilkan di terminal (biasanya `http://localhost:5173`).

`npm install` cukup dijalankan saat pertama kali menyiapkan project atau setelah dependensi berubah. Untuk menjalankan frontend pada kesempatan berikutnya:

```bash
cd frontend
npm run dev
```

### Pemeriksaan opsional

Jalankan perintah berikut dari folder `frontend`:

```bash
npm run lint
npm run build
```

## Catatan

Frontend saat ini masih menggunakan data contoh dan belum terhubung ke backend. Login juga masih berupa simulasi: gunakan email dengan format valid dan password apa pun yang tidak kosong.
