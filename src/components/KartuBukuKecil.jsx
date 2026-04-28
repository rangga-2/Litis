// import komponen dasar dari react-native
import {
  StyleSheet, // untuk membuat style
  Text, // menampilkan teks
  View, // seperti div
  TouchableOpacity, // tombol yang bisa ditekan
} from "react-native";

// import Image dari expo-image
// lebih ringan dan cepat dari Image biasa
import { Image } from "expo-image";

// import icon buku
import { BookOpen } from "lucide-react-native";

// import navigation
import { useNavigation } from "@react-navigation/native";

// membuat komponen kartu buku kecil
const KartuBukuKecil = ({ item }) => {
  
  // gunakan navigation
  const navigation = useNavigation();

  // tampilan komponen
  return (

    // card bisa ditekan
    <TouchableOpacity
      style={styles.cardItem} // style card
      activeOpacity={0.7} // efek transparan saat ditekan
      onPress={() =>
        navigation.navigate("DetailBuku", {
          bookId: item.id, // kirim id buku ke halaman detail
        })
      }
    >

      {/* gambar buku */}
      <Image
        style={styles.cardImage}
        source={{ uri: item.image }} // ambil gambar dari data
        contentFit="cover" // gambar memenuhi box
        transition={200} // animasi fade 200ms
      />

      {/* isi teks card */}
      <View style={styles.cardContent}>

        {/* kategori buku */}
        <Text style={styles.cardCategory}>
          {item.category}
        </Text>

        {/* judul buku */}
        <Text
          style={styles.cardTitle}
          numberOfLines={2} // maksimal 2 baris
        >
          {item.title}
        </Text>

        {/* author hanya tampil jika ada */}
        {item.author && (
          <Text
            style={styles.cardAuthor}
            numberOfLines={1} // maksimal 1 baris
          >
            {item.author}
          </Text>
        )}

        {/* info halaman */}
        <View style={styles.cardInfo}>

          {/* icon buku */}
          <BookOpen size={14} color="#94A3B8" />

          {/* jumlah halaman */}
          <Text style={styles.cardText}>
            {item.pages}
          </Text>

        </View>
      </View>
    </TouchableOpacity>
  );
};

// export komponen
export default KartuBukuKecil;

// style CSS
const styles = StyleSheet.create({

  // card utama
  cardItem: {
    backgroundColor: "#FFFFFF", // warna putih
    flexDirection: "row", // isi ke samping
    borderRadius: 16, // sudut bulat
    padding: 12, // jarak dalam
    marginBottom: 16, // jarak bawah
    borderWidth: 1, // garis pinggir
    borderColor: "#F1F5F9",
    shadowColor: "#000", // shadow ios
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2, // shadow android
    alignItems: "center", // posisi tengah vertikal
  },

  // gambar buku
  cardImage: {
    width: 85, // lebar gambar
    height: 85, // tinggi gambar
    borderRadius: 12, // sudut bulat
    backgroundColor: "#E2E8F0", // warna loading
  },

  // isi teks kanan
  cardContent: {
    flex: 1, // memenuhi sisa ruang
    marginLeft: 16, // jarak dari gambar
    justifyContent: "center",
    gap: 4, // jarak antar isi
  },

  // kategori
  cardCategory: {
    fontSize: 10,
    fontFamily: "Pjs-Bold",
    color: "#0284C7",
    letterSpacing: 0.5,
  },

  // judul buku
  cardTitle: {
    fontSize: 16,
    fontFamily: "Pjs-Bold",
    color: "#1E293B",
  },

  // nama author
  cardAuthor: {
    fontSize: 12,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },

  // info bawah
  cardInfo: {
    flexDirection: "row", // sejajar
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },

  // text halaman
  cardText: {
    fontSize: 12,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },
});