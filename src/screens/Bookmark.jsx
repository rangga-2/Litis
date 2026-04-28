// import React
import React from "react";

// import komponen dasar dari react-native
import {
  StyleSheet, // untuk styling
  Text, // menampilkan teks
  View, // wadah seperti div
  FlatList, // list data otomatis
  Image, // menampilkan gambar
  TouchableOpacity, // tombol bisa ditekan
} from "react-native";

// import icon
// Bookmark diberi alias BookmarkIcon agar tidak bentrok dengan nama komponen Bookmark
import {
  Bookmark as BookmarkIcon,
  BookOpen,
  Star,
} from "lucide-react-native";

// import SafeAreaView agar aman dari notch/statusbar
import { SafeAreaView } from "react-native-safe-area-context";

// import navigation
import { useNavigation } from "@react-navigation/native";

// ======================================
// DATA BUKU TERSIMPAN
// ======================================
const bukuTersimpan = [
  {
    id: "1",
    kategori: "FIKSI",
    judul: "Laskar Pelangi",
    halaman: "529 Hal",
    rating: "4.8",
    gambar:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    kategori: "SEJARAH",
    judul: "Sapiens: Riwayat Singkat Umat Manusia",
    halaman: "544 Hal",
    rating: "4.9",
    gambar:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=200&auto=format&fit=crop",
  },
];

// ======================================
// KOMPONEN HALAMAN BOOKMARK
// ======================================
const Bookmark = () => {
  
  // gunakan navigation
  const navigation = useNavigation();

  // ======================================
  // FUNCTION UNTUK MENAMPILKAN ITEM BUKU
  // ======================================
  const renderItemBuku = ({ item }) => (
    
    // card buku bisa ditekan
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("DetailBuku", {
          bookId: item.id, // kirim id buku ke detail
        })
      }
    >

      {/* gambar buku */}
      <Image
        source={{ uri: item.gambar }}
        style={styles.cardImage}
      />

      {/* isi kanan */}
      <View style={styles.cardContent}>

        {/* header kategori + bookmark */}
        <View style={styles.cardHeader}>

          {/* kategori */}
          <Text style={styles.kategoriText}>
            {item.kategori}
          </Text>

          {/* tombol bookmark */}
          <TouchableOpacity>
            <BookmarkIcon
              size={20}
              color="#0284C7"
              fill="#0284C7"
            />
          </TouchableOpacity>
        </View>

        {/* judul buku */}
        <Text
          style={styles.judulText}
          numberOfLines={2}
        >
          {item.judul}
        </Text>

        {/* info halaman dan rating */}
        <View style={styles.statsContainer}>

          {/* jumlah halaman */}
          <View style={styles.statItem}>
            <BookOpen size={14} color="#94A3B8" />
            <Text style={styles.statText}>
              {item.halaman}
            </Text>
          </View>

          {/* rating */}
          <View style={styles.statItem}>
            <Star
              size={14}
              color="#F59E0B"
              fill="#F59E0B"
            />
            <Text style={styles.statText}>
              {item.rating}
            </Text>
          </View>

        </View>
      </View>
    </TouchableOpacity>
  );

  // ======================================
  // TAMPILAN HALAMAN
  // ======================================
  return (
    <SafeAreaView style={styles.container}>

      {/* header atas */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Buku Tersimpan
        </Text>

        <BookmarkIcon
          color="#0F172A"
          size={24}
        />
      </View>

      {/* isi halaman */}
      <View style={styles.contentContainer}>

        {/* daftar buku */}
        <FlatList
          data={bukuTersimpan} // sumber data
          keyExtractor={(item) => item.id} // id unik
          renderItem={renderItemBuku} // desain item
          showsVerticalScrollIndicator={false} // hilangkan scroll bar
          contentContainerStyle={{
            paddingBottom: 20,
          }}
        />
      </View>
    </SafeAreaView>
  );
};

// export halaman
export default Bookmark;

// ======================================
// STYLE CSS
// ======================================
const styles = StyleSheet.create({

  // container utama
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // header
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
  },

  // judul header
  title: {
    fontSize: 20,
    fontFamily: "Pjs-ExtraBold",
    color: "#0F172A",
  },

  // isi halaman
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 15,
  },

  // kartu buku
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  // gambar buku
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: "#E2E8F0",
  },

  // isi kanan
  cardContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },

  // header item
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  // kategori
  kategoriText: {
    fontSize: 10,
    fontFamily: "Pjs-Bold",
    color: "#0284C7",
    letterSpacing: 0.5,
  },

  // judul buku
  judulText: {
    fontSize: 16,
    fontFamily: "Pjs-Bold",
    color: "#1E293B",
    marginTop: 4,
    marginBottom: 8,
    lineHeight: 22,
  },

  // bagian statistik
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  // item statistik
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  // text statistik
  statText: {
    fontSize: 12,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },
});