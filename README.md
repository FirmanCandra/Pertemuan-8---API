## 🌐 API yang Digunakan
Projek ini mengintegrasikan dua sumber API publik:
1. **[JSONPlaceholder](https://jsonplaceholder.typicode.com/)**: Digunakan sebagai sumber data utama untuk profil anggota tim (Nama, Username, Email, ID).
   - Endpoint: `https://jsonplaceholder.typicode.com/users`
2. **[UI Avatars](https://ui-avatars.com/)**: Digunakan untuk men-generate foto profil secara otomatis berdasarkan inisial nama pengguna.
   - Endpoint: `https://ui-avatars.com/api/`

##  Fitur Utama
- **Real-time Data Fetching**: Mengambil data langsung dari internet saat halaman dimuat.
- **Responsive Design**: Tampilan otomatis menyesuaikan layar (Mobile, Tablet, Desktop).
- **Hard-coded Error Handling**: Mengamankan UI dengan pesan eror yang informatif jika koneksi ke API terputus.