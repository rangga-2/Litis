// import komponen styling dan UI dasar dari react-native
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";

// import SafeAreaView agar UI aman dari notch/status bar HP
import { SafeAreaView } from "react-native-safe-area-context";

// import React, useState, dan useRef untuk animasi
import React, { useState, useRef } from "react";

// import icon dari lucide-react-native
import {
  ArrowLeft,
  Bookmark,
  Share2,
  MoreVertical,
  Star,
  BookOpen,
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

  // --- SETUP ANIMASI SCROLL ---
  const scrollY = useRef(new Animated.Value(0)).current;

  // Animasi untuk Header (bergerak 52px ke atas)
  const diffClampHeader = Animated.diffClamp(scrollY, 0, 52);
  const headerY = diffClampHeader.interpolate({
    inputRange: [0, 52],
    outputRange: [0, -52],
  });

  // Animasi untuk Bottom Bar (bergerak sekitar 85px ke bawah agar tertutup sempurna)
  const diffClampBottom = Animated.diffClamp(scrollY, 0, 85);
  const bottomBarY = diffClampBottom.interpolate({
    inputRange: [0, 85],
    outputRange: [0, 85],
  });
  // ---------------------------

  // cari buku sesuai id
  const selectedBook = BookList.find((book) => book.id === bookId);

  // function toggle bookmark
  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  // Kumpulan data sinopsis panjang berdasarkan ID buku (berbeda-beda tiap buku)
  const kumpulanSinopsis = {
    "1": "Laskar Pelangi menceritakan kisah inspiratif perjuangan 10 anak di Desa Gantung, Belitung Timur, yang berusaha meraih pendidikan di tengah keterbatasan. SD Muhammadiyah yang hampir ditutup karena kekurangan murid menjadi saksi bisu semangat mereka. Ikal, Lintang, Mahar, dan kawan-kawan menunjukkan bahwa kemiskinan bukanlah penghalang untuk bermimpi besar dan meraih cita-cita.\n\nDi tengah segala keterbatasan fasilitas, mereka menemukan kebahagiaan dalam persahabatan, cinta monyet, dan dedikasi luar biasa dari dua guru mereka, Bu Muslimah dan Pak Harfan. Novel ini bukan hanya cerita tentang sekolah, tapi juga refleksi mendalam tentang keadilan sosial dan keajaiban yang terjadi ketika kita menolak untuk menyerah pada nasib.",
    "2": "Sapiens mengajak kita menelusuri sejarah panjang umat manusia, dari kera purba yang tidak signifikan hingga menjadi penguasa planet Bumi. Yuval Noah Harari mengeksplorasi bagaimana revolusi kognitif, agrikultur, dan sains membentuk masyarakat, agama, dan ekonomi kita saat ini. Buku ini menantang kita untuk mempertanyakan segala hal yang kita ketahui tentang diri kita sendiri.\n\nHarari membedah mitos-mitos yang menyatukan miliaran manusia, seperti konsep uang, hukum, dan hak asasi manusia, yang pada dasarnya adalah fiksi yang disepakati bersama. Melalui narasi yang tajam dan provokatif, buku ini memaksa pembaca untuk merenungkan dampak eksistensi Homo sapiens terhadap ekosistem global.",
    "3": "Atomic Habits memberikan panduan praktis dan terbukti secara ilmiah tentang bagaimana kita dapat mengubah kebiasaan-kebiasaan kecil sehari-hari untuk mencapai hasil yang luar biasa. James Clear menjelaskan bahwa kesuksesan bukanlah hasil dari satu transformasi besar, melainkan akumulasi dari perbaikan-perbaikan kecil sebesar 1% yang dilakukan secara konsisten.\n\nBuku ini membongkar mitos tentang motivasi dan kemauan keras, menggantinya dengan sistem yang dirancang untuk membuat kebiasaan baik menjadi mudah dan kebiasaan buruk menjadi sulit. Dengan strategi yang jelas, Anda akan belajar bagaimana mendesain lingkungan Anda demi kesuksesan jangka panjang.",
    "4": "Bumi Manusia adalah sebuah epik sejarah yang berlatar belakang masa kolonial Hindia Belanda. Mengisahkan perjalanan hidup Minke, seorang pemuda pribumi cerdas yang bersekolah di HBS, sebuah sekolah elit Eropa. Minke harus berjuang melawan diskriminasi rasial dan sistem sosial yang tidak adil.\n\nDi tengah pergulatan tersebut, ia jatuh cinta pada Annelies, putri dari seorang nyai yang luar biasa bernama Nyai Ontosoroh. Buku ini merekam dengan indah benturan budaya, intrik kekuasaan, dan kebangkitan kesadaran nasional di awal abad ke-20, menjadikannya salah satu karya sastra paling penting di Indonesia."
  };

  // Sinopsis default jika ID buku tidak ada di kumpulanSinopsis
  const defaultSinopsis = `Buku ini menceritakan sebuah perjalanan panjang yang melintasi ruang dan waktu, mengungkap rahasia tersembunyi yang selama ini terkubur oleh peradaban. Di tengah hiruk-pikuk kota metropolis, karakter utama menemukan sebuah artefak kuno yang secara tak sengaja membangkitkan kekuatan yang telah lama tertidur.\n\nSeiring berjalannya waktu, ia harus berhadapan dengan berbagai faksi yang ingin menguasai artefak tersebut demi kepentingan mereka sendiri. Dalam pelariannya, ia bertemu dengan sekutu-sekutu yang tak terduga, mulai dari ilmuwan jenius hingga petarung jalanan yang tangguh. Bersama-sama, mereka harus memecahkan kode-kode rumit peninggalan masa lalu dan menghindari kejaran agen-agen bayangan.\n\nKisah ini tidak hanya penuh dengan aksi yang mendebarkan, tetapi juga menggali dalam-dalam tentang makna pengorbanan, persahabatan, dan batas antara kemanusiaan dan kekuatan luar biasa. Apakah mereka berhasil melindungi artefak tersebut? Temukan jawabannya di dalam buku ini.`;

  // jika buku tidak ditemukan
  if (!selectedBook) return null;

  // Tentukan sinopsis mana yang akan ditampilkan
  const teksSinopsis = selectedBook.sinopsis || selectedBook.content || kumpulanSinopsis[bookId] || defaultSinopsis;

  // tampilan UI
  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER DIUBAH MENJADI ANIMATED.VIEW */}
      <Animated.View style={[styles.header, { transform: [{ translateY: headerY }] }]}>
        {/* tombol kembali */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#64748B" size={24} />
        </TouchableOpacity>

        {/* icon kanan */}
        <View style={styles.headerRight}>
          <Share2 color="#64748B" size={24} />
          <MoreVertical color="#64748B" size={24} />
        </View>
      </Animated.View>

      {/* KONTEN BISA DISCROLL DIUBAH MENJADI ANIMATED.SCROLLVIEW */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16} // Ditambahkan agar animasi lebih mulus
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
          <Text style={styles.kategori}>
            {selectedBook.category}
          </Text>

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

        {/* isi sinopsis yang sudah diatur berbeda-beda */}
        <Text style={styles.content}>
          {teksSinopsis}
        </Text>
      </Animated.ScrollView>

      {/* BAGIAN BAWAH DIUBAH MENJADI ANIMATED.VIEW */}
      <Animated.View style={[styles.bottomBar, { transform: [{ translateY: bottomBarY }] }]}>
        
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
      </Animated.View>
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
    position: "absolute", // Tambahkan position absolute agar melayang
    top: 0,               // Nempel di atas
    left: 0,
    right: 0,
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
    paddingTop: 62, // Diperbesar dari 10 ke 62 agar konten tidak tertutup header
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
    zIndex: 1000, // Tambahkan zIndex agar selalu di atas konten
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