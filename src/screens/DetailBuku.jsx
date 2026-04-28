// import komponen styling dan UI dasar dari react-native
import {
  StyleSheet, // untuk membuat style seperti CSS
  Text, // untuk menampilkan teks
  View, // seperti div di web
  ScrollView, // agar konten bisa di scroll
  TouchableOpacity, // tombol yang bisa ditekan
  Image, // untuk menampilkan gambar
} from "react-native";

// import SafeAreaView agar UI aman dari notch/status bar HP
import { SafeAreaView } from "react-native-safe-area-context";

// import React dan useState
import React, { useState } from "react";

// import icon dari lucide-react-native
import {
  ArrowLeft, // icon panah kiri
  Bookmark, // icon bookmark
  Share2, // icon share
  MoreVertical, // icon titik 3 vertikal
  Star, // icon bintang
  BookOpen, // icon buku terbuka
} from "lucide-react-native";

// import navigation
import { useNavigation } from "@react-navigation/native";

// import data buku
import { BookList } from "../Data/books";

// membuat komponen DetailBuku
const DetailBuku = ({ route }) => {
  // ambil bookId dari halaman sebelumnya
  const { bookId } = route.params;

  // gunakan navigation
  const navigation = useNavigation();

  // state untuk bookmark
  const [isBookmarked, setIsBookmarked] = useState(false);

  // cari buku sesuai id
  const selectedBook = BookList.find((book) => book.id === bookId);

  // function toggle bookmark
  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  // jika buku tidak ditemukan
  if (!selectedBook) return null;

  // tampilan UI
  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        
        {/* tombol kembali */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#64748B" size={24} />
        </TouchableOpacity>

        {/* icon kanan */}
        <View style={styles.headerRight}>
          <Share2 color="#64748B" size={24} />
          <MoreVertical color="#64748B" size={24} />
        </View>
      </View>

      {/* KONTEN BISA DISCROLL */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        
        {/* gambar buku */}
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={{ uri: selectedBook.image }}
            resizeMode="cover"
          />
        </View>

        {/* kategori dan rating */}
        <View style={styles.metaContainer}>
          
          {/* kategori */}
          <Text style={styles.kategori}>
            {selectedBook.category}
          </Text>

          {/* rating */}
          <View style={styles.ratingContainer}>
            <Star color="#F59E0B" fill="#F59E0B" size={16} />
            <Text style={styles.ratingText}>
              {selectedBook.rating || "4.8"}
            </Text>
          </View>
        </View>

        {/* judul buku */}
        <Text style={styles.title}>
          {selectedBook.title}
        </Text>

        {/* jumlah halaman */}
        <View style={styles.infoContainer}>
          <BookOpen size={16} color="#64748B" />
          <Text style={styles.infoText}>
            {selectedBook.pages}
          </Text>
        </View>

        {/* judul sinopsis */}
        <Text style={styles.sectionTitle}>
          Sinopsis
        </Text>

        {/* isi sinopsis */}
        <Text style={styles.content}>
          {
            selectedBook.content ||
            selectedBook.sinopsis ||
            "Sinopsis buku tidak tersedia."
          }
        </Text>
      </ScrollView>

      {/* BAGIAN BAWAH */}
      <View style={styles.bottomBar}>
        
        {/* tombol pinjam */}
        <TouchableOpacity style={styles.btnPinjam}>
          <Text style={styles.btnPinjamText}>
            Pinjam Buku
          </Text>
        </TouchableOpacity>

        {/* tombol bookmark */}
        <TouchableOpacity
          style={styles.btnBookmark}
          onPress={toggleBookmark}
        >
          <Bookmark
            color={isBookmarked ? "#0284C7" : "#64748B"}
            fill={isBookmarked ? "#0284C7" : "none"}
            size={24}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// export komponen
export default DetailBuku;

// STYLE CSS
const styles = StyleSheet.create({
  
  // container utama
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // header atas
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    backgroundColor: "#FFFFFF",
    zIndex: 1000,
  },

  // bagian kanan header
  headerRight: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },

  // isi scroll
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 100,
  },

  // tempat gambar
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
  },

  // style gambar
  image: {
    width: 180,
    height: 260,
    borderRadius: 12,
    backgroundColor: "#E2E8F0",
  },

  // kategori + rating
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  // text kategori
  kategori: {
    fontSize: 12,
    fontFamily: "Pjs-Bold",
    color: "#0284C7",
    letterSpacing: 0.5,
  },

  // rating container
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  // text rating
  ratingText: {
    fontSize: 14,
    fontFamily: "Pjs-Bold",
    color: "#1E293B",
  },

  // judul buku
  title: {
    fontSize: 22,
    fontFamily: "Pjs-ExtraBold",
    color: "#0F172A",
    marginTop: 12,
    lineHeight: 30,
  },

  // info halaman
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  // text info
  infoText: {
    fontSize: 14,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },

  // judul section
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Pjs-Bold",
    color: "#1E293B",
    marginTop: 20,
  },

  // isi sinopsis
  content: {
    color: "#64748B",
    fontFamily: "Pjs-Medium",
    fontSize: 14,
    lineHeight: 24,
    marginTop: 8,
    textAlign: "justify",
  },

  // bar bawah
  bottomBar: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },

  // tombol pinjam
  btnPinjam: {
    flex: 1,
    backgroundColor: "#0284C7",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 16,
  },

  // text tombol pinjam
  btnPinjamText: {
    color: "#FFFFFF",
    fontFamily: "Pjs-Bold",
    fontSize: 16,
  },

  // tombol bookmark
  btnBookmark: {
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
});