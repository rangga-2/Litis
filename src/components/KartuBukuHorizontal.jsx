import { View, Text, StyleSheet, TouchableOpacity } from "react-native"; // Mengimpor komponen dasar UI dari React Native
import { colors } from "../../assets/theme"; // Mengimpor konfigurasi warna dari tema eksternal
import { Image } from "expo-image"; // Mengimpor komponen Image dari Expo untuk performa loading gambar yang lebih baik
import { Heart } from "lucide-react-native"; // Mengimpor ikon Heart dari library Lucide

// Mendefinisikan komponen functional KartuBukuHorizontal dengan props: item (data), isFavorited (status), dan onPress (fungsi klik)
const KartuBukuHorizontal = ({ item, isFavorited, onPress }) => {
  return (
    // Container utama kartu
    <View style={styles.cardItem}>
      {/* Komponen gambar buku */}
      <Image
        style={styles.cardImage} // Menerapkan style gambar
        source={{ uri: item.image }} // Mengambil alamat gambar dari data item
        contentFit="cover" // Memastikan gambar memenuhi area tanpa merusak rasio
        transition={300} // Efek animasi smooth saat gambar muncul (300 milidetik)
      />

      {/* Layer transparan hitam di atas gambar agar teks berwarna putih tetap mudah dibaca */}
      <View style={styles.overlayContainer}>
        
        {/* Container pembungkus konten di dalam overlay */}
        <View style={styles.cardContent}>
          
          {/* Section untuk tombol Favorite */}
          <View style={styles.cardIcon}>
            {/* TouchableOpacity memberikan efek feedback sentuhan saat diklik */}
            <TouchableOpacity onPress={onPress}>
              <Heart
                color={colors.white()} // Warna garis luar ikon
                fill={isFavorited ? colors.white() : "transparent"} // Jika favorit diisi warna putih, jika tidak kosong
                size={18} // Ukuran ikon
              />
            </TouchableOpacity>
          </View>

          {/* Section untuk informasi teks buku (diposisikan di bawah karena justifyContent: space-between) */}
          <View style={styles.cardInfo}>
            {/* Teks kategori buku */}
            <Text style={styles.cardCategory}>{item.category}</Text>
            
            {/* Teks judul buku, numberOfLines={1} memotong teks jadi "..." jika terlalu panjang */}
            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            
            {/* Teks nama penulis */}
            <Text style={styles.cardAuthor} numberOfLines={1}>{item.author}</Text>
          </View>

        </View>
      </View>
    </View>
  );
};

export default KartuBukuHorizontal; // Mengekspor komponen agar bisa digunakan di file lain

// Kumpulan style CSS-in-JS untuk komponen di atas
const styles = StyleSheet.create({
  cardItem: { 
    width: 200, // Menentukan lebar tetap kartu
    height: 250, // Menentukan tinggi tetap kartu
    marginRight: 15, // Memberi jarak antar kartu di dalam list horizontal
    position: "relative", // Diperlukan agar overlay posisi 'absolute' bisa menempel di sini
    borderRadius: 15, // Membuat sudut kartu melengkung
    overflow: 'hidden' // Memastikan gambar atau overlay tidak keluar dari batas lengkungan sudut
  },
  cardImage: { 
    width: "100%", // Gambar mengikuti lebar container
    height: "100%", // Gambar mengikuti tinggi container
  },
  overlayContainer: {
    position: "absolute", // Menempatkan layer tepat di atas gambar
    top: 0, left: 0, right: 0, bottom: 0, // Mengatur agar menutupi seluruh area kartu
    backgroundColor: "rgba(0,0,0,0.35)" // Warna hitam transparan (opacity 0.35)
  },
  cardContent: { 
    flex: 1, // Mengambil seluruh ruang yang tersedia di overlay
    padding: 12, // Memberi jarak dalam antara konten dengan pinggiran kartu
    justify: "space-between", // Mendorong ikon ke atas dan teks info ke bawah
  },
  cardInfo: { 
    gap: 2, // Memberi jarak otomatis antar teks (kategori, judul, penulis)
  },
  cardCategory: {
    fontFamily: "Poppins-SemiBold", // Menggunakan font custom Poppins Bold
    fontSize: 10, // Ukuran font kecil untuk kategori
    color: colors.white(), // Warna teks putih
    opacity: 0.8, // Membuat teks sedikit lebih pudar dibanding judul
    textTransform: 'uppercase' // Mengubah semua huruf menjadi kapital
  },
  cardTitle: { 
    fontFamily: "Poppins-Bold", 
    fontSize: 14, 
    color: colors.white(),
    marginBottom: 2 // Jarak kecil di bawah judul
  },
  cardAuthor: { 
    fontSize: 11, 
    color: colors.white(), 
    fontFamily: "Poppins-Medium",
    opacity: 0.9
  },
  cardIcon: { 
    alignSelf: 'flex-end', // Memposisikan container ikon di pojok kanan
    backgroundColor: "rgba(255,255,255,0.2)", // Background putih sangat transparan di balik ikon
    padding: 6, // Jarak dalam ikon ke lingkaran background
    borderRadius: 20, // Membuat background ikon berbentuk lingkaran
  },
});