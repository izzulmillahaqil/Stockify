import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:4000/api/v1'});
const translatedErrors={
  'Authentication required':'Silakan masuk untuk melanjutkan.',
  'Invalid or expired token':'Sesi Anda tidak valid atau telah berakhir. Silakan masuk kembali.',
  'Insufficient permissions':'Anda tidak memiliki izin untuk melakukan tindakan ini.',
  'Valid email required':'Masukkan alamat email yang valid.',
  'Password required':'Kata sandi wajib diisi.',
  'Invalid email or password':'Email atau kata sandi tidak sesuai.',
  'Product not found':'Produk tidak ditemukan.',
  'Category not found':'Kategori tidak ditemukan.',
  'Transaction not found':'Transaksi tidak ditemukan.',
  'Invalid transaction type':'Jenis transaksi tidak valid.',
  'Quantity must be a positive integer':'Jumlah harus berupa bilangan bulat lebih dari nol.',
  'Insufficient stock':'Jumlah stok tidak mencukupi.',
  'SKU already exists':'SKU sudah digunakan.',
  'Email already exists':'Email sudah digunakan.',
  'Reassign or archive products before deleting this category':'Pindahkan atau arsipkan produk sebelum menghapus kategori ini.',
  'You cannot deactivate your own account':'Anda tidak dapat menonaktifkan akun sendiri.',
  'Route not found':'Halaman atau layanan tidak ditemukan.',
  'Internal server error':'Terjadi kesalahan pada server. Silakan coba lagi.',
  'Network Error':'Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.'
};
api.interceptors.request.use(config=>{const token=localStorage.getItem('stockify_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r.data,(error)=>{if(error.response?.status===401){localStorage.removeItem('stockify_token');localStorage.removeItem('stockify_user');if(location.pathname!=='/login')location.assign('/login');}const message=error.response?.data?.error||error.message;return Promise.reject(translatedErrors[message]||'Terjadi kesalahan saat memproses permintaan. Silakan coba lagi.');});
export default api;
