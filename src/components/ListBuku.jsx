import { ScrollView, View } from "react-native"; // Mengimpor komponen dasar untuk scrolling dan kontainer
import React from "react"; // Mengimpor library React
import ScrollBuku from './ScrollBook'; // Mengimpor komponen custom untuk daftar buku horizontal (carousel)
import KartuBukuKecil from './KartuBukuKecil'; // Mengimpor komponen kartu buku kecil untuk daftar vertikal

// Mengimpor data array 'BookList' dari file eksternal dengan teknik destructuring { }
import { BookList } from '../Data/books'; 

// Mendefinisikan komponen utama 'ListBuku' yang menerima prop 'styles' dari parent-nya
export default function ListBuku({ styles }) {
  
  // Mengambil 3 data buku pertama (index 0, 1, 2) untuk ditampilkan secara horizontal
  // Menggunakan pengecekan (BookList ?) agar aplikasi tidak crash jika data kosong
  const horizontalData = BookList ? BookList.slice(0, 3) : [];

  // Mengambil sisa data buku mulai dari index ke-3 sampai terakhir untuk daftar vertikal
  const verticalData = BookList ? BookList.slice(3) : [];

  return (
    // Komponen agar seluruh layar bisa di-scroll ke bawah
    // showsVerticalScrollIndicator={false} digunakan untuk menyembunyikan batang scroll di sisi kanan
    <ScrollView showsVerticalScrollIndicator={false}>
      
      {/* Kontainer utama untuk seluruh daftar blog/buku */}
      <View style={styles.listBlog}>
        
        {/* Menampilkan bagian horizontal: Mengirimkan 3 data pertama ke komponen ScrollBuku */}
        <ScrollBuku data={horizontalData} />

        {/* Kontainer untuk daftar buku yang disusun secara vertikal (berurutan ke bawah) */}
        <View style={styles.listCard}>
          
          {/* Melakukan perulangan (mapping) pada sisa data buku */}
          {verticalData.map((item, index) => (
            /* Menampilkan komponen KartuBukuKecil untuk setiap item buku dalam array */
            /* 'key={index}' sangat penting bagi React untuk mengidentifikasi setiap elemen unik dalam list */
            <KartuBukuKecil item={item} key={index} />
          ))}
          
        </View>
      </View>
    </ScrollView>
  );
}