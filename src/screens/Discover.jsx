// Mengimpor berbagai komponen dasar dari React Native yang akan kita gunakan untuk membangun tampilan
import { StyleSheet, Text, View, FlatList, Animated, TextInput, TouchableOpacity } from "react-native";

// Mengimpor React dan hook useRef
// useRef digunakan untuk menyimpan nilai yang tidak berubah saat re-render (di sini untuk animasi)
import React, { useRef } from 'react';

// SafeAreaView digunakan agar tampilan tidak tertutup oleh notch, status bar, atau bagian layar khusus
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor data buku (biasanya berupa array object berisi informasi buku)
import { BookList } from "../Data/books";

// Mengimpor komponen custom untuk menampilkan kartu buku kecil
import KartuBukuKecil from "../components/KartuBukuKecil";

// Mengimpor icon Search dari library lucide-react-native
import { Search } from "lucide-react-native";


// Data kategori pencarian (ini akan ditampilkan sebagai tombol-tombol kecil)
const data = [
  { id: 1, label: "Fiksi" },       // Kategori Fiksi
  { id: 2, label: "Sains" },       // Kategori Sains
  { id: 3, label: "Sejarah" },     // Kategori Sejarah
  { id: 4, label: "Teknologi" },   // Kategori Teknologi
  { id: 5, label: "Misteri" },     // Kategori Misteri
];


// Komponen untuk menampilkan satu item kategori (button kecil)
const ItemRecent = ({ item }) => {
  return (
    // TouchableOpacity digunakan agar item bisa diklik (seperti tombol)
    <TouchableOpacity 
      style={recent.button}      // Menggunakan style button dari StyleSheet
      activeOpacity={0.7}        // Efek transparansi saat ditekan
    >
      {/* Menampilkan teks label kategori, misalnya "Fiksi", "Sains", dll */}
      <Text style={recent.label}>
        {item.label}
      </Text>
    </TouchableOpacity>
  );
};


// Komponen untuk menampilkan daftar kategori secara horizontal
const FlatListRecent = () => {

  // Fungsi untuk merender setiap item dalam FlatList
  const renderItem = ({ item }) => {
    return <ItemRecent item={item} />; // Memanggil komponen ItemRecent
  };

  return (
    <FlatList
      data={data} // Data yang akan ditampilkan

      // keyExtractor digunakan untuk memberikan key unik pada setiap item
      keyExtractor={(item) => item.id.toString()}

      // renderItem digunakan untuk menentukan bagaimana setiap item ditampilkan
      renderItem={(item) => renderItem({ ...item })}

      // Memberi jarak antar item (spasi horizontal)
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}

      // Padding di dalam list (jarak dari tepi layar)
      contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 10 }}

      horizontal // Mengaktifkan scroll horizontal (ke samping)
      showsHorizontalScrollIndicator={false} // Menghilangkan garis scroll
    />
  );
};


// Komponen utama halaman Discover (halaman pencarian / jelajah buku)
const Discover = () => {

  // scrollY akan menyimpan posisi scroll (naik turun)
  // Animated.Value digunakan untuk membuat nilai animasi
  const scrollY = useRef(new Animated.Value(0)).current;

  // diffClamp digunakan untuk membatasi nilai scroll agar tidak melebihi batas tertentu
  // Di sini dibatasi dari 0 sampai 142
  const diffClampY = Animated.diffClamp(scrollY, 0, 142);

  // interpolate digunakan untuk mengubah nilai scroll menjadi nilai transform (pergerakan)
  const recentY = diffClampY.interpolate({
    inputRange: [0, 142],     // nilai scroll dari 0 sampai 142
    outputRange: [0, -142],   // akan digerakkan ke atas sejauh -142
    extrapolate: 'clamp',     // agar tidak melebihi batas
  });

  return (
    // Container utama aplikasi
    <SafeAreaView style={styles.mainContainer}>
      
      {/* ================= HEADER (SEARCH BAR) ================= */}
      <View style={styles.header}>
        <View style={styles.bar}>
          
          {/* Icon kaca pembesar */}
          <Search size={18} color="#64748B" />
          
          {/* Input text untuk mengetik pencarian */}
          <TextInput
            placeholder="Cari judul buku, penulis..." // teks petunjuk
            style={styles.placeholder}               // style input
            placeholderTextColor="#94A3B8"           // warna teks placeholder
          />
        </View>
      </View>

      {/* ================= KATEGORI / RECENT SEARCH ================= */}
      <Animated.View
        style={[
          recent.container,
          { 
            // transform digunakan untuk menggerakkan posisi komponen
            transform: [{ translateY: recentY }] 
          }
        ]}
      >
        {/* Judul bagian */}
        <Text style={recent.text}>
          Pencarian Terakhir
        </Text>

        {/* Menampilkan list kategori */}
        <FlatListRecent />
      </Animated.View>

      {/* ================= LIST BUKU ================= */}
      <Animated.ScrollView

        // Menghilangkan scrollbar di samping
        showsVerticalScrollIndicator={false}
        
        // Event ketika user melakukan scroll
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: { y: scrollY } // Mengambil nilai scroll Y
              }
            }
          ],
          { useNativeDriver: true } // Agar animasi lebih smooth (pakai native)
        )}
        
        scrollEventThrottle={16} 
        // Artinya event scroll dipanggil setiap 16ms (~60fps), supaya animasi halus

        contentContainerStyle={{ 
          paddingTop: 142,  // Agar konten tidak tertutup header + kategori
          paddingBottom: 100 // Agar item terakhir tidak ketutup tab bar
        }}
      >
        
        {/* Container untuk daftar buku */}
        <View style={styles.listCard}>
          
          {/* Looping data buku */}
          {BookList.map((item, index) => (
            <KartuBukuKecil 
              item={item}  // Mengirim data buku ke komponen
              key={index}  // Key unik (meskipun idealnya pakai id)
            />
          ))}

        </View>

      </Animated.ScrollView>

    </SafeAreaView>
  );
};

export default Discover;


// ================= STYLE UTAMA =================
const styles = StyleSheet.create({

  // Container utama
  mainContainer: {
    flex: 1, // Membuat komponen memenuhi seluruh layar
    backgroundColor: "#FFFFFF", // Warna background putih
  },

  // Container list buku
  listCard: {
    gap: 10,              // Jarak antar item
    paddingHorizontal: 24 // Jarak kiri dan kanan
  },

  // Header (search bar)
  header: {
    paddingHorizontal: 24,
    flexDirection: 'row',     // Susunan horizontal
    alignItems: 'center',     // Rata tengah vertikal
    height: 52,
    paddingTop: 8,
    paddingBottom: 4,
    position: 'absolute',     // Posisi tetap (tidak ikut scroll)
    top: 0,
    zIndex: 1000,             // Supaya berada di atas komponen lain
    right: 0,
    left: 0,
    backgroundColor: "#FFFFFF",
  },

  // Kotak search
  bar: {
    flexDirection: "row",
    padding: 10,
    gap: 10,
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    flex: 1,
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },

  // Text input
  placeholder: {
    fontSize: 14,
    fontFamily: "Pjs-Medium",
    color: "#1E293B",
    flex: 1,
    paddingVertical: 0, // Supaya teks rata tengah di Android
  },
});


// ================= STYLE RECENT =================
const recent = StyleSheet.create({

  // Container kategori
  container: {
    position: 'absolute',   // Posisi tetap
    backgroundColor: "#FFFFFF",
    zIndex: 999,
    top: 52,                // Tepat di bawah header
    left: 0,
    right: 0,
  },

  // Tombol kategori
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,        // Membuat bentuk bulat
    borderColor: "#E2E8F0",
    borderWidth: 1,
    backgroundColor: "#F8FAFC",
  },

  // Text kategori
  label: {
    fontSize: 12,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },

  // Judul "Pencarian Terakhir"
  text: {
    fontSize: 14,
    fontFamily: "Pjs-Bold",
    color: "#0F172A",
    paddingVertical: 5,
    paddingHorizontal: 24,
  },
});