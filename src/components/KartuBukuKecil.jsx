// Mengimpor komponen UI dasar dari React Native: View (wadah), Text (tulisan), dan StyleSheet (pengatur gaya)
import { StyleSheet, Text, View } from "react-native";
// Mengimpor komponen Image dari expo-image untuk pengolahan gambar yang lebih optimal
import { Image } from "expo-image";
// Mengimpor ikon BookOpen dari Lucide React Native untuk indikator jumlah halaman
import { BookOpen } from "lucide-react-native"; 
// Mengimpor konfigurasi warna tema aplikasi
import { colors } from "../../assets/theme";

// Mendefinisikan komponen functional 'KartuBukuKecil' yang menerima data melalui props 'item'
const KartuBukuKecil = ({ item }) => {
  return (
    // Wadah luar kartu menggunakan style 'cardItem'
    <View style={styles.cardItem}>
      
      {/* Komponen gambar sampul buku di sisi kiri */}
      <Image
        style={styles.cardImage} // Menerapkan ukuran dan lengkungan sudut gambar
        source={{ uri: item.image }} // Mengambil URL gambar dari data item
        contentFit="cover" // Memastikan gambar memenuhi area tanpa gepeng (crop proporsional)
        transition={200} // Efek memudar selama 0.2 detik saat gambar selesai dimuat
      />

      {/* Wadah pembungkus teks informasi buku di sisi kanan gambar */}
      <View style={styles.cardContent}>
        {/* Teks kategori buku (misal: "Fiksi", "Edukasi") */}
        <Text style={styles.cardCategory}>{item.category}</Text>
        
        {/* Judul buku utama */}
        <Text style={styles.cardTitle}>{item.title}</Text>
        
        {/* Nama penulis buku */}
        <Text style={styles.cardAuthor}>{item.author}</Text>
        
        {/* Baris bawah yang berisi ikon dan informasi jumlah halaman */}
        <View style={styles.cardInfo}>
          {/* Menampilkan ikon buku kecil dengan warna abu-abu transparan */}
          <BookOpen size={12} color={colors.grey(0.6)} />
          {/* Teks jumlah halaman (misal: "250 pages") */}
          <Text style={styles.cardText}>{item.pages}</Text>
        </View>
      </View>
    </View>
  );
};

export default KartuBukuKecil; // Mengekspor komponen agar bisa di-import di file lain (misal: di List Screen)

const styles = StyleSheet.create({
  cardItem: {
    backgroundColor: colors.green(0.08),
    flexDirection: "row",
    borderRadius: 10,
    marginHorizontal: 24,
    marginVertical: 5,
    overflow: 'hidden', // TAMBAHKAN INI agar gambar mengikuti lengkungan pojok kartu
    alignItems: 'center', // Agar konten di dalamnya sejajar tengah secara vertikal
  },
  cardImage: {
    // Pastikan lebar dan tinggi gambar SAMA dengan ukuran area yang diinginkan
    width: 100, 
    height: 100, 
    // Jika masih ada sela, pastikan tidak ada margin di sini
    margin: 0, 
  },
  cardContent: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    justifyContent: "center",
    gap: 4,
  },
});