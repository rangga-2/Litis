import { View, FlatList } from "react-native"; // Mengimpor View untuk kontainer dan FlatList untuk list berperforma tinggi
import React, { useState } from "react"; // Mengimpor React dan hook useState untuk mengelola status (state)
// Mengimpor komponen kartu buku horizontal yang sudah dibuat sebelumnya
import KartuBukuHorizontal from "./KartuBukuHorizontal"; 

// Membuat komponen 'ScrollBuku' yang menerima prop 'data' (array berisi data buku)
const ScrollBuku = ({ data }) => {
  
  // Mendefinisikan state 'favorite' sebagai array untuk menampung ID buku yang disukai
  // setFavorite adalah fungsi untuk memperbarui isi array tersebut
  const [favorite, setFavorite] = useState([]);

  // Fungsi untuk menambah/menghapus ID buku dari daftar favorit (Logika Toggle)
  const toggleFavorite = (itemId) => {
    // Mengecek apakah ID buku sudah ada di dalam array favorit
    if (favorite.includes(itemId)) {
      // Jika sudah ada, hapus ID tersebut dari array (menggunakan filter)
      setFavorite(favorite.filter((id) => id !== itemId));
    } else {
      // Jika belum ada, tambahkan ID tersebut ke dalam array favorit tanpa menghapus data lama
      setFavorite([...favorite, itemId]);
    }
  };

  // Fungsi pembantu untuk merender (menampilkan) setiap item buku di dalam FlatList
  const renderItem = ({ item }) => {
    // Mengecek apakah ID buku saat ini ada di dalam daftar favorit (menghasilkan true/false)
    const isFavorited = favorite.includes(item.id);
    
    return (
      // Memanggil komponen kartu buku dan mengirimkan data serta fungsi toggle
      <KartuBukuHorizontal 
        item={item} // Data buku (judul, gambar, dll)
        isFavorited={isFavorited} // Status apakah sudah difavoritkan atau belum
        onPress={() => toggleFavorite(item.id)} // Menjalankan fungsi toggle saat ikon jantung diklik
      />
    );
  };

  return (
    // Komponen terbaik di React Native untuk menampilkan daftar data dalam jumlah banyak
    <FlatList
      data={data} // Sumber data yang akan ditampilkan (array)
      keyExtractor={(item) => item.id.toString()} // Memberikan identitas unik untuk setiap item (wajib string)
      renderItem={renderItem} // Fungsi yang menentukan tampilan setiap item buku
      ItemSeparatorComponent={() => <View style={{ width: 15 }} />} // Memberikan jarak (gap) antar kartu
      contentContainerStyle={{ paddingHorizontal: 24 }} // Memberikan jarak di awal dan akhir list agar tidak mepet layar
      horizontal // Mengubah arah scroll menjadi mendatar (kanan-kiri)
      showsHorizontalScrollIndicator={false} // Menyembunyikan batang scroll di bagian bawah
    />
  );
};

export default ScrollBuku; // Mengekspor komponen agar bisa dipakai di ListBuku.js