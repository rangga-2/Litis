// Mengimpor komponen dan fungsi dari React Native
import {
  StyleSheet, // Untuk membuat style
  Text, // Untuk menampilkan teks
  View, // Untuk membuat container/layout
  TouchableOpacity, // Tombol yang bisa ditekan
  Image, // Untuk menampilkan gambar
  Animated, // Untuk membuat animasi
} from "react-native";

// SafeAreaView agar tampilan aman dari notch/statusbar
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor React dan hooks
import React, {
  useState, // Untuk state/data dinamis
  useRef // Untuk menyimpan referensi
} from "react";

// Mengimpor icon dari lucide-react-native
import {
  ArrowLeft, // Icon panah kembali
  Bookmark, // Icon bookmark
  Share2, // Icon share
  MoreVertical, // Icon titik tiga
  Star, // Icon bintang
  BookOpen, // Icon buku
} from "lucide-react-native";

// Mengimpor navigation
import { useNavigation } from "@react-navigation/native";

// Mengimpor data daftar buku
import { BookList } from "../Data/books";

// =======================
// KOMPONEN DETAIL BUKU
// =======================

const DetailBuku = ({ route }) => {

  // Mengambil parameter dari halaman sebelumnya
  const { bookId, item } = route.params || {};

  // Mengambil object navigation
  const navigation = useNavigation();

  // State bookmark
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Membuat animated value untuk scroll
  const scrollY = useRef(new Animated.Value(0)).current;

  // =======================
  // ANIMASI HEADER
  // =======================

  // Membatasi nilai scroll untuk header
  const diffClampHeader = Animated.diffClamp(
    scrollY,
    0,
    52
  );

  // Interpolasi animasi header
  const headerY = diffClampHeader.interpolate({

    // Nilai input scroll
    inputRange: [0, 52],

    // Output animasi
    outputRange: [0, -52],
  });

  // =======================
  // ANIMASI BOTTOM BAR
  // =======================

  // Membatasi nilai scroll untuk bottom bar
  const diffClampBottom = Animated.diffClamp(
    scrollY,
    0,
    85
  );

  // Interpolasi animasi bottom bar
  const bottomBarY = diffClampBottom.interpolate({
    inputRange: [0, 85],
    outputRange: [0, 85],
  });

  // =======================
  // MENCARI DATA BUKU
  // =======================

  // Jika ada item langsung gunakan item
  // Jika tidak cari berdasarkan ID
  const selectedBook =
    item ||
    BookList.find((book) => book.id === bookId);

  // =======================
  // FUNGSI BOOKMARK
  // =======================

  const toggleBookmark = () => {

    // Mengubah status bookmark
    setIsBookmarked(!isBookmarked);
  };

  // =======================
  // DATA SINOPSIS BUKU
  // =======================

  // Object sinopsis berdasarkan ID buku
  const kumpulanSinopsis = {

    // Buku ID 1
    "1":
      "Laskar Pelangi mengikuti kisah sepuluh murid di sekolah dasar Muhammadiyah di Belitung yang berjuang melawan kemiskinan dan keterbatasan untuk mendapatkan pendidikan. Melalui mata Ikal, kita melihat dedikasi luar biasa dari Bu Muslimah dan Pak Harfan dalam mengajar anak-anak yang penuh semangat mimpi, seperti Lintang sang jenius matematika dan Mahar yang berjiwa seni tinggi.\n\nKisah ini bukan sekadar tentang sekolah, melainkan sebuah perjuangan emosional tentang persahabatan sejati, harapan yang tak pernah padam, dan keberanian untuk menentang nasib. Ikal dan teman-temannya membuktikan bahwa semangat untuk belajar bisa mengalahkan segala rintangan fisik dan ekonomi yang menghadang mereka di desa terpencil Belitung.",

    // Buku ID 2
    "2":
      "Algoritma Pemrograman menyajikan konsep dasar hingga lanjutan dalam menyusun langkah-langkah logis untuk memecahkan masalah melalui komputer. Buku ini membedah berbagai struktur data, logika percabangan, perulangan, hingga optimasi kode agar berjalan efisien. Fokus utamanya adalah melatih cara berpikir komputasional bagi para pengembang perangkat lunas pemula maupun profesional.\n\nDengan penjelasan yang sistematis, pembaca akan dipandu untuk memahami bagaimana sebuah algoritma bekerja di balik layar aplikasi populer, serta cara mengimplementasikannya ke dalam berbagai bahasa pemrograman modern. Buku ini merupakan pondasi wajib bagi siapa saja yang ingin mendalami dunia informatika dan rekayasa perangkat lunak.",

    // Buku ID 3
    "3":
      "Sherlock Holmes: A Study in Scarlet (Penelusuran Benang Merah) merupakan debut ikonik dari detektif paling terkenal di dunia. Kisah ini dimulai dengan pertemuan pertama antara Dr. John Watson dan Sherlock Holmes di London. Penyelidikan bermula saat ditemukan sesosok mayat di sebuah rumah kosong dengan kata 'RACHE' tertulis dalam darah di dinding samping mayat tersebut.\n\nMelalui metode deduksi yang unik, Holmes mengungkap latar belakang balas dendam yang melintasi benua dari Amerika hingga Inggris. Buku ini tidak hanya menyajikan misteri pembunuhan yang rumit, tetapi juga memperkenalkan gaya investigasi ilmiah yang mengubah wajah sastra detektif selamanya.",

    // Buku ID 4
    "4":
      "Sejarah Dunia yang Disembunyikan mengajak pembaca menelusuri narasi alternatif dari sejarah manusia yang seringkali luput dari buku teks sekolah. Jonathan Black membedah pengetahuan esoteris, kepercayaan kuno, dan masyarakat rahasia yang telah membentuk jalannya peradaban dari balik layar sejak zaman Mesir Kuno hingga era modern.\n\nBuku ini memberikan perspektif berbeda tentang mitologi, filsafat, dan simbol-simbol tersembunyi yang tertanam dalam budaya kita. Dengan cakupan riset yang luas, penulis mengajak kita mempertanyakan kembali apa yang kita anggap sebagai fakta sejarah dan melihat benang merah mistis yang menghubungkan tokoh-tokoh besar dunia sepanjang masa.",

    // Buku ID 5
    "5":
      "Atomic Habits memberikan strategi praktis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk dengan memanfaatkan perubahan kecil yang konsisten sebesar satu persen setiap hari. James Clear menjelaskan bahwa perubahan besar dalam hidup bukanlah hasil dari satu tindakan heroik, melainkan sistem kecil yang dirancang untuk mendukung identitas baru kita.\n\nMelalui empat kaidah perubahan perilaku—menjadikannya terlihat, menarik, mudah, dan memuaskan—buku ini menawarkan cara ilmiah agar kita tidak lagi bergantung pada motivasi sesaat. Ini adalah panduan esensial bagi siapa pun yang ingin meningkatkan produktivitas, kesehatan, dan kebahagiaan jangka panjang melalui disiplin yang terukur.",
  };

  // =======================
  // SINOPSIS DEFAULT
  // =======================

  // Jika buku tidak punya sinopsis khusus
  const defaultSinopsis =
    selectedBook?.synopsis ||
    `Buku berjudul "${selectedBook?.title}" ini menyajikan wawasan mendalam mengenai topik yang diangkat oleh penulisnya. Melalui narasi yang tertata dan data yang akurat, pembaca akan dipandu untuk memahami inti dari setiap bab secara komprehensif. Karya ini sangat direkomendasikan bagi mereka yang ingin memperluas cakrawala berpikir dalam bidangnya masing-masing.`;

  // =======================
  // VALIDASI BUKU
  // =======================

  // Jika buku tidak ditemukan
  if (!selectedBook) {

    return (

      // Tampilan error
      <SafeAreaView style={styles.errorContainer}>

        {/* Text error */}
        <Text>Buku tidak ditemukan</Text>

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          {/* Text tombol */}
          <Text
            style={{
              color: "#0284C7",
              marginTop: 10
            }}
          >
            Kembali
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Mengambil sinopsis berdasarkan ID buku
  const teksSinopsis =
    kumpulanSinopsis[selectedBook.id] ||
    defaultSinopsis;

  // =======================
  // UI HALAMAN
  // =======================

  return (

    // Container utama
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER ================= */}

      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ translateY: headerY }]
          }
        ]}
      >

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          {/* Icon panah */}
          <ArrowLeft
            color="#64748B"
            size={24}
          />
        </TouchableOpacity>

        {/* Container icon kanan */}
        <View style={styles.headerRight}>

          {/* Icon share */}
          <Share2 color="#64748B" size={24} />

          {/* Icon menu */}
          <MoreVertical
            color="#64748B"
            size={24}
          />
        </View>
      </Animated.View>

      {/* ================= SCROLLVIEW ================= */}

      <Animated.ScrollView

        // Menyembunyikan scrollbar
        showsVerticalScrollIndicator={false}

        // Event saat scroll
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrollY
                }
              }
            }
          ],
          {
            useNativeDriver: true
          }
        )}

        // Kecepatan update scroll
        scrollEventThrottle={16}

        // Style isi scroll
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= GAMBAR BUKU ================= */}

        <View style={styles.imageContainer}>

          <Image

            // Style gambar
            style={styles.image}

            // Sumber gambar
            source={{
              uri:
                selectedBook.image ||
                "https://via.placeholder.com/150"
            }}

            // Mode gambar
            resizeMode="cover"
          />
        </View>

        {/* ================= META DATA ================= */}

        <View style={styles.metaContainer}>

          {/* Kategori buku */}
          <Text style={styles.kategori}>
            {selectedBook.category || "Umum"}
          </Text>

          {/* Rating buku */}
          <View style={styles.ratingContainer}>

            {/* Icon bintang */}
            <Star
              color="#F59E0B"
              fill="#F59E0B"
              size={16}
            />

            {/* Text rating */}
            <Text style={styles.ratingText}>
              {selectedBook.rating || "4.8"}
            </Text>
          </View>
        </View>

        {/* ================= JUDUL ================= */}

        <Text style={styles.title}>
          {selectedBook.title}
        </Text>

        {/* ================= PENULIS ================= */}

        <Text style={styles.authorText}>
          Penulis: {selectedBook.author || "Anonim"}
        </Text>

        {/* ================= INFO HALAMAN ================= */}

        <View style={styles.infoContainer}>

          {/* Icon buku */}
          <BookOpen
            size={16}
            color="#64748B"
          />

          {/* Jumlah halaman */}
          <Text style={styles.infoText}>
            {selectedBook.pages || "320"} Halaman
          </Text>
        </View>

        {/* ================= JUDUL SINOPSIS ================= */}

        <Text style={styles.sectionTitle}>
          Sinopsis
        </Text>

        {/* ================= ISI SINOPSIS ================= */}

        <Text style={styles.content}>
          {teksSinopsis}
        </Text>
      </Animated.ScrollView>

      {/* ================= BOTTOM BAR ================= */}

      <Animated.View
        style={[
          styles.bottomBar,
          {
            transform: [{ translateY: bottomBarY }]
          }
        ]}
      >

        {/* Tombol pinjam */}
        <TouchableOpacity style={styles.btnPinjam}>

          {/* Text tombol */}
          <Text style={styles.btnPinjamText}>
            Pinjam Buku
          </Text>
        </TouchableOpacity>

        {/* Tombol bookmark */}
        <TouchableOpacity
          style={styles.btnBookmark}
          onPress={toggleBookmark}
        >

          {/* Icon bookmark */}
          <Bookmark

            // Warna berubah jika aktif
            color={
              isBookmarked
                ? "#0284C7"
                : "#64748B"
            }

            // Fill icon
            fill={
              isBookmarked
                ? "#0284C7"
                : "none"
            }

            size={24}
          />
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

// =======================
// STYLE
// =======================

const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF"
  },

  // Container error
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  // Header
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    backgroundColor: "#FFFFFF",
    zIndex: 1000,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },

  // Icon kanan header
  headerRight: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center"
  },

  // Isi scroll
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 120
  },

  // Container gambar
  imageContainer: {
    alignItems: "center",
    marginBottom: 20
  },

  // Style gambar
  image: {
    width: 180,
    height: 260,
    borderRadius: 12,
    backgroundColor: "#E2E8F0"
  },

  // Container meta
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  // Text kategori
  kategori: {
    fontSize: 12,
    fontFamily: "Poppins-Bold",
    color: "#0284C7"
  },

  // Container rating
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },

  // Text rating
  ratingText: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: "#1E293B"
  },

  // Judul buku
  title: {
    fontSize: 22,
    fontFamily: "Poppins-Bold",
    color: "#0F172A",
    marginTop: 12
  },

  // Penulis buku
  authorText: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#64748B",
    marginTop: 4
  },

  // Container info
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  // Text info
  infoText: {
    fontSize: 14,
    fontFamily: "Poppins-Medium",
    color: "#64748B"
  },

  // Judul section
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: "#1E293B",
    marginTop: 20
  },

  // Isi sinopsis
  content: {
    color: "#64748B",
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    lineHeight: 24,
    marginTop: 8,
    textAlign: "justify"
  },

  // Bottom bar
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
    zIndex: 1000,
  },

  // Tombol pinjam
  btnPinjam: {
    flex: 1,
    backgroundColor: "#0284C7",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 16
  },

  // Text tombol pinjam
  btnPinjamText: {
    color: "#FFFFFF",
    fontFamily: "Poppins-Bold",
    fontSize: 16
  },

  // Tombol bookmark
  btnBookmark: {
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
});

// Export komponen
export default DetailBuku;