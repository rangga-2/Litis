import React, { useState } from "react"; // Mengimpor React dan hook useState untuk mengelola kategori yang dipilih
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, FlatList, ScrollView } from "react-native"; // Mengimpor komponen UI standar React Native
import { SafeAreaView } from "react-native-safe-area-context"; // Mengimpor SafeAreaView agar tampilan tidak terpotong notch/kamera pada HP modern
// Mengimpor ikon Menu, BookOpen, dan Bell dari library lucide
import { Menu, BookOpen, Bell } from "lucide-react-native"; 
import { colors, fontType } from "./assets/theme"; // Mengimpor konfigurasi warna dan tipe font dari tema

// Mengimpor komponen ListBuku yang bertugas menampilkan daftar buku horizontal & vertikal
import ListBuku from "./src/components/ListBuku"; 
// Mengimpor data kategori (Semua, Fiksi, Sains, dll)
import { CategoryList } from "./src/Data/categories"; 

import { useFonts } from "expo-font"; // Hook untuk memuat font kustom (Poppins) agar bisa digunakan di aplikasi

// 1. Komponen Kecil: TombolKategori (Tampilan untuk setiap item di filter kategori)
const TombolKategori = ({item, onPress, color}) => {
  return (
    // TouchableOpacity agar tombol bisa diklik dan memberikan feedback visual
    <TouchableOpacity onPress={onPress}>
      <View style={category.item}>
        {/* Menampilkan nama kategori. Menggunakan logika '||' jika nama properti berbeda di database */}
        <Text style={{...category.title, color}}>{item.name || item.categoryName}</Text>
      </View>
    </TouchableOpacity>
  );
};

// 2. Komponen: DaftarKategori (Menyusun tombol-tombol kategori menjadi list horizontal)
const DaftarKategori = () => {
  // State 'selected' untuk menyimpan ID kategori mana yang sedang aktif (default: 1 / 'Semua')
  const [selected, setSelected] = useState(1);
  
  // Fungsi untuk menentukan tampilan setiap item dalam FlatList kategori
  const renderItem = ({item}) => {
    // Jika ID item sama dengan state 'selected', beri warna hijau, jika tidak beri warna abu-abu
    const color = item.id === selected ? colors.green() : colors.grey();
    return (
      <TombolKategori 
        item={item} 
        onPress={() => setSelected(item.id)} // Saat diklik, update state 'selected' dengan ID kategori ini
        color={color} 
      />
    );
  };

  return (
    // List horizontal untuk filter kategori
    <FlatList
      data={CategoryList} // Mengambil data dari file categories.js
      keyExtractor={item => item.id.toString()} // Key unik untuk setiap item
      renderItem={item => renderItem({...item})} // Memanggil fungsi renderItem di atas
      ItemSeparatorComponent={() => <View style={{width: 10}} />} // Memberi jarak 10 antar tombol
      contentContainerStyle={{paddingHorizontal: 24}} // Jarak list dari pinggir layar kiri & kanan
      horizontal // Membuat list berderet ke samping
      showsHorizontalScrollIndicator={false} // Menghilangkan bar scroll horizontal
    />
  );
};

// 3. KOMPONEN UTAMA (ENTRY POINT APLIKASI)
export default function App() {
  // Memuat font kustom menggunakan hook useFonts
  const [loaded] = useFonts(fontType);

  // Jika font belum selesai dimuat, jangan tampilkan apa-apa (mencegah error font missing)
  if (!loaded) {
    return null;
  }

  return (
    // Pembungkus utama yang aman dari area notch/status bar
    <SafeAreaView style={styles.container}>
      {/* Mengatur warna status bar (baterai/jam) di bagian paling atas HP */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      
      {/* HEADER: Bagian Logo dan Notifikasi */}
      <View style={styles.header}>
        {/* Bagian kiri header: Berisi Ikon Buku dan Teks "Litis." */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
           <BookOpen color={colors.green()} size={28} />
           <Text style={styles.title}>Litis.</Text>
        </View>

        {/* Bagian kanan header: Ikon Lonceng Notifikasi */}
        <Bell color={colors.black()} size={24} />
      </View>
      
      {/* FILTER: Menampilkan list kategori yang bisa diklik */}
      <View style={styles.listCategory}>
        <DaftarKategori />
      </View>
      
      {/* CONTENT: Memanggil ListBuku yang berisi ScrollBuku (Horizontal) dan KartuBukuKecil (Vertikal) */}
      {/* Prop 'styles' dikirim agar ListBuku bisa menggunakan styling yang didefinisikan di sini */}
      <ListBuku styles={styles} />
      
    </SafeAreaView>
  );
}

// ================= STYLING UTAMA =================

const styles = StyleSheet.create({
  container: {
    flex: 1, // Mengambil seluruh tinggi layar
    backgroundColor: colors.white(), // Warna dasar aplikasi putih
  },
  header: {
    paddingHorizontal: 24, // Jarak konten header dari pinggir layar
    justify: 'space-between', // Memisahkan logo (kiri) dan notifikasi (kanan)
    flexDirection: 'row', // Berderet secara horizontal
    alignItems: 'center', // Konten rata tengah secara vertikal
    height: 52, // Tinggi area header
    paddingTop: 8,
    paddingBottom: 4,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold', // Menggunakan font Poppins Tebal
    color: colors.black(),
  },
  listCategory: {
    paddingVertical: 10, // Jarak atas bawah area filter kategori
  },
  listBlog: {
    paddingVertical: 10,
    gap: 10,
  },
  listCard: {
    paddingHorizontal: 24, // Jarak daftar buku vertikal dari pinggir layar
    paddingVertical: 10,
    gap: 15, // Jarak antar kartu buku vertikal
  },
});

// ================= STYLING KHUSUS KATEGORI =================

const category = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25, // Membuat tombol kategori berbentuk lonjong (pill shape)
    alignItems: 'center',
    backgroundColor: colors.green(0.1), // Warna hijau sangat muda sebagai background tombol
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    lineHeight: 18,
    color: colors.grey(), // Warna teks default
  },
});