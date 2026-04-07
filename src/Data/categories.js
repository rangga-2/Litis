// Mengekspor variabel 'CategoryList' sebagai array objek agar bisa digunakan di komponen lain
// Variabel ini didefinisikan sebagai 'const' karena datanya bersifat tetap (statis)
export const CategoryList = [
  { 
    id: 1, // Identitas unik (ID) untuk kategori pertama
    categoryName: 'Semua' // Nama kategori yang akan ditampilkan pada label tombol filter
  },
  { 
    id: 2, // ID unik untuk kategori kedua
    categoryName: 'Fiksi' // Digunakan untuk memfilter buku yang bergenre fiksi
  },
  { 
    id: 3, // ID unik untuk kategori ketiga
    categoryName: 'Sains' // Label untuk kategori ilmu pengetahuan
  },
  { 
    id: 4, // ID unik untuk kategori keempat
    categoryName: 'Sejarah' // Label untuk kategori buku-buku sejarah
  },
  { 
    id: 5, // ID unik untuk kategori kelima
    categoryName: 'Teknologi' // Label untuk kategori perkembangan teknologi
  },
]; // Penutup array daftar kategori