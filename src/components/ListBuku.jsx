import { ScrollView, View } from "react-native";
import React from "react";
import ScrollBuku from './ScrollBook'; 
import KartuBukuKecil from './KartuBukuKecil'; 

// PERBAIKAN: Komponen sekarang menerima prop 'data' dari Home.jsx
export default function ListBuku({ styles, data }) {
  
  // Mengambil 3 data buku terbaru untuk ditampilkan secara horizontal (Carousel)
  // Jika data tidak ada, default ke array kosong agar tidak error
  const horizontalData = data ? data.slice(0, 3) : [];

  // Mengambil sisa data buku untuk daftar vertikal di bawahnya
  const verticalData = data ? data.slice(3) : [];

  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      // Memberikan ruang di bawah agar kartu terakhir tidak tertutup Bottom Tab
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      
      <View style={styles.listBlog}>
        
        {/* Menampilkan carousel horizontal */}
        <ScrollBuku data={horizontalData} />

        {/* Kontainer untuk daftar buku vertikal */}
        <View style={styles.listCard}>
          
          {/* Mapping data dinamis yang dikirim dari Home */}
          {verticalData.map((item, index) => (
            <KartuBukuKecil 
              item={item} 
              // Menggunakan item.id sebagai key lebih aman daripada index untuk data dinamis
              key={item.id ? item.id.toString() : index} 
            />
          ))}
          
        </View>
      </View>
    </ScrollView>
  );
}