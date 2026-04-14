import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
// Mengganti ikon BellRing menjadi BookText untuk nuansa perpustakaan
import { BookText } from "lucide-react-native";
import { colors } from "../../assets/theme";

const ItemNotifikasiPerpustakaan = ({ item }) => {
  return (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        {/* Menggunakan warna biru/navy sebagai fallback jika colors.primary tidak ada */}
        <BookText color={colors.primary ? colors.primary() : "#1E3A8A"} size={20} />
      </View>

      <View style={styles.textContainer}>
        {/* Menampilkan judul notifikasi (misal: "Buku Jatuh Tempo") */}
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        {/* Menampilkan pesan notifikasi (misal: "Harap kembalikan buku Laskar Pelangi...") */}
        <Text style={styles.message} numberOfLines={2}>
          {item.message}
        </Text>
        {/* Menampilkan waktu */}
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ItemNotifikasiPerpustakaan;

const styles = StyleSheet.create({
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF", // Latar belakang putih bersih
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    // Menambahkan sedikit bayangan agar terlihat seperti kartu elegan
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2, 
  },
  iconContainer: {
    backgroundColor: "#EFF6FF", // Warna latar ikon biru muda
    padding: 12,
    borderRadius: 50,
    marginRight: 16,
  },
  textContainer: { 
    flex: 1, 
    gap: 4 
  },
  title: { 
    fontSize: 14, 
    fontFamily: "Pjs-Bold", 
    color: "#1E293B" // Warna teks lebih tegas (Slate 800)
  },
  message: { 
    fontSize: 12, 
    fontFamily: "Pjs-Medium", 
    color: "#64748B", // Warna pesan sedikit redup (Slate 500)
    lineHeight: 18 
  },
  time: { 
    fontSize: 10, 
    fontFamily: "Pjs-Medium", 
    color: "#94A3B8", 
    marginTop: 4 
  },
});