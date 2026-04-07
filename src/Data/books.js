// Mengekspor variabel 'BookList' agar bisa di-import (digunakan) oleh file lain (seperti ListBuku.js)
// Menggunakan 'export const' karena data ini berupa array objek yang tetap (konstan)
export const BookList = [
  {
    id: 1, // Identitas unik untuk setiap buku (sangat penting untuk 'keyExtractor' di FlatList)
    title: 'Laskar Pelangi', // Judul utama buku yang akan tampil di komponen Text
    category: 'Fiksi', // Kategori buku untuk label di bagian atas kartu
    author: 'Andrea Hirata', // Nama penulis yang akan ditampilkan di bawah judul
    // Menggunakan URL gambar dari Picsum dengan ID 24, ukuran lebar 500 dan tinggi 700
    image: 'https://picsum.photos/id/24/500/700', 
    pages: '529 Halaman', // Informasi jumlah halaman untuk ikon BookOpen
  },
  {
    id: 2, // ID unik kedua
    title: 'Algoritma Pemrograman',
    category: 'Edukasi',
    author: 'Budi Raharjo',
    // Menggunakan ID 1 dari Picsum (biasanya gambar laptop/kerja)
    image: 'https://picsum.photos/id/1/500/700',
    pages: '210 Halaman',
  },
  {
    id: 3,
    title: 'Filosofi Teras',
    category: 'Self-Improvement',
    author: 'Henry Manampiring',
    // Menggunakan ID 20 dari Picsum
    image: 'https://picsum.photos/id/20/500/700',
    pages: '320 Halaman',
  },
  {
    id: 4,
    title: 'Sherlock Holmes: A Study in Scarlet',
    category: 'Misteri',
    author: 'Adi Susilo',
    // Menggunakan sumber gambar dari Unsplash dengan lebar otomatis 500px
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
    pages: '150 Halaman',
  },
  {
    id: 5,
    title: 'Sejarah Dunia yang Disembunyikan',
    category: 'Sejarah',
    author: 'Putra Wijaya',
    // Menggunakan foto dari Unsplash (koleksi buku/perpustakaan)
    image: 'https://images.unsplash.com/photo-1467385829985-2b0fb82b5193?w=500',
    pages: '640 Halaman',
  },
  {
    id: 6,
    title: 'Atomic Habits',
    category: 'Pengembangan Diri',
    author: 'Kusuma Dewi',
    // Menggunakan foto bertema buku terbuka dari Unsplash
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
    pages: '320 Halaman',
  },
]; // Penutup array BookList