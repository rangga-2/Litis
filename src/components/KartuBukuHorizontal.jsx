// import komponen dasar dari react-native
import {
  View, // seperti div / wadah
  Text, // menampilkan teks
  StyleSheet, // membuat style
  TouchableOpacity, // tombol yang bisa ditekan
} from "react-native";

// import Image dari expo-image
import { Image } from "expo-image";

// import icon bookmark
import { Bookmark } from "lucide-react-native";

// import navigation
import { useNavigation } from "@react-navigation/native";

// membuat komponen kartu buku horizontal
const KartuBukuHorizontal = ({
  item, // data buku
  isFavorited, // status bookmark
  onPress, // function saat bookmark ditekan
}) => {
  
  // gunakan navigation
  const navigation = useNavigation();

  return (

    // card utama bisa ditekan
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.8} // efek saat ditekan
      onPress={() =>
        navigation.navigate("DetailBuku", {
          bookId: item.id, // kirim id buku
        })
      }
    >

      {/* gambar buku */}
      <Image
        style={styles.cardImage}
        source={{ uri: item.image }} // ambil gambar dari data
        contentFit="cover" // gambar penuh
        transition={300} // animasi fade
      />

      {/* overlay gelap di atas gambar */}
      <View style={styles.overlayContainer}>

        {/* isi card */}
        <View style={styles.cardContent}>

          {/* tombol bookmark di kanan atas */}
          <View style={styles.cardIcon}>
            <TouchableOpacity onPress={onPress}>
              <Bookmark
                color="#FFFFFF" // warna garis icon
                fill={
                  isFavorited
                    ? "#FFFFFF" // jika favorit putih penuh
                    : "transparent" // jika belum kosong
                }
                size={18}
              />
            </TouchableOpacity>
          </View>

          {/* informasi buku di bawah */}
          <View style={styles.cardInfo}>

            {/* kategori */}
            <Text style={styles.cardCategory}>
              {item.category}
            </Text>

            {/* judul */}
            <Text
              style={styles.cardTitle}
              numberOfLines={1}
            >
              {item.title}
            </Text>

            {/* author jika ada */}
            {item.author && (
              <Text
                style={styles.cardAuthor}
                numberOfLines={1}
              >
                {item.author}
              </Text>
            )}

          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// export komponen
export default KartuBukuHorizontal;

// style css
const styles = StyleSheet.create({

  // card utama
  cardItem: {
    width: 200, // lebar card
    height: 250, // tinggi card
    marginRight: 15, // jarak kanan
    position: "relative", // agar overlay bisa absolute
    borderRadius: 15, // sudut bulat
    overflow: "hidden", // isi tidak keluar sudut
  },

  // gambar buku
  cardImage: {
    width: "100%", // penuh
    height: "100%", // penuh
  },

  // lapisan gelap
  overlayContainer: {
    position: "absolute", // menempel di atas gambar
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)", // hitam transparan
  },

  // isi card
  cardContent: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between", // atas & bawah
  },

  // bagian info bawah
  cardInfo: {
    gap: 2, // jarak antar text
  },

  // kategori
  cardCategory: {
    fontFamily: "Pjs-Bold",
    fontSize: 10,
    color: "#FFFFFF",
    opacity: 0.8,
    textTransform: "uppercase", // huruf besar
    letterSpacing: 0.5,
  },

  // judul buku
  cardTitle: {
    fontFamily: "Pjs-Bold",
    fontSize: 14,
    color: "#FFFFFF",
    marginBottom: 2,
  },

  // author
  cardAuthor: {
    fontSize: 11,
    color: "#FFFFFF",
    fontFamily: "Pjs-Medium",
    opacity: 0.9,
  },

  // tombol bookmark
  cardIcon: {
    alignSelf: "flex-end", // ke kanan
    backgroundColor: "rgba(255,255,255,0.2)", // putih transparan
    padding: 6,
    borderRadius: 20,
  },
});