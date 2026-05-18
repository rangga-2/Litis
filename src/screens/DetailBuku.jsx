// Mengimpor komponen-komponen dari React Native
import {
  StyleSheet, // Untuk membuat styling
  Text, // Untuk menampilkan teks
  View, // Sebagai container/tampilan
  TouchableOpacity, // Tombol yang bisa ditekan
  Image, // Untuk menampilkan gambar
  Animated, // Untuk membuat animasi
  ActivityIndicator, // Loading spinner
  Alert, // Popup alert
} from "react-native";

// SafeAreaView agar tampilan aman dari notch/status bar
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor React dan hook bawaan React
import React, {
  useState, // Untuk state/data dinamis
  useRef, // Untuk menyimpan referensi
  useEffect // Untuk menjalankan efek saat komponen dibuka
} from "react";

// Mengimpor icon dari lucide-react-native
import {
  ArrowLeft, // Icon panah kembali
  Bookmark, // Icon bookmark
  Share2, // Icon share
  MoreVertical, // Icon titik tiga
  Star, // Icon bintang/rating
  BookOpen, // Icon buku
  Trash2, // Icon hapus
  Edit, // Icon edit
} from "lucide-react-native";

// Mengambil fungsi navigasi
import { useNavigation } from "@react-navigation/native";

// Mengimpor data buku lokal
import { BookList } from "../Data/books";

// Mengimpor warna custom
import { colors } from "../../assets/theme";

// Mengimpor axios untuk request API
import axios from "axios";

// Komponen utama DetailBuku
const DetailBuku = ({ route }) => {

  // Mengambil parameter dari halaman sebelumnya
  const { bookId, item, isFromAPI } = route.params || {};

  // Mengambil fungsi navigasi
  const navigation = useNavigation();

  // State untuk menyimpan data buku yang dipilih
  const [selectedBook, setSelectedBook] = useState(null);

  // State loading
  const [loading, setLoading] = useState(true);

  // Menentukan apakah buku berasal dari lokal atau API
  const [isLocalBook, setIsLocalBook] = useState(!isFromAPI);

  // State bookmark
  const [isBookmarked, setIsBookmarked] = useState(false);

  // State animasi scroll
  const scrollY = useRef(new Animated.Value(0)).current;

  // useEffect berjalan saat halaman dibuka
  useEffect(() => {

    // FUNGSI UNTUK MENGAMBIL DATA DARI MOCKAPI
    const getDetailFromAPI = async () => {

      try {

        // Request GET ke MockAPI berdasarkan ID buku
        const response = await axios.get(
          `https://6a09b3d4e7e3f433d4835949.mockapi.io/Buku/${bookId}`
        );

        // Menyimpan data buku dari API
        setSelectedBook(response.data);

        // Menandai bahwa buku bukan buku lokal
        setIsLocalBook(false);

      } catch (error) {

        // Menampilkan error di console
        console.error(error);

        // Menampilkan alert error
        Alert.alert("Error", "Gagal memuat data dari server API.");

      } finally {

        // Mematikan loading
        setLoading(false);
      }
    };

    // FUNGSI UNTUK MENGAMBIL DATA BUKU LOKAL
    const checkLocalData = () => {

      // Mencari buku berdasarkan ID
      const localBook =
        item ||
        BookList.find(
          (b) => b.id?.toString() === bookId?.toString()
        );

      // Jika buku ditemukan
      if (localBook) {

        // Menyimpan data buku lokal
        setSelectedBook({

          // ID buku
          id: localBook.id,

          // Judul buku
          judul: localBook.title,

          // Nama penulis
          penulis: localBook.author,

          // Kategori buku
          kategori: localBook.category,

          // URL gambar cover
          cover_image: localBook.image,

          // Sinopsis buku
          deskripsi: localBook.synopsis,

          // Penanda buku lokal
          isLocal: true
        });

        // Menandai bahwa buku berasal dari lokal
        setIsLocalBook(true);
      }

      // Mematikan loading
      setLoading(false);
    };

    // LOGIKA PENENTU SUMBER DATA

    // Jika data berasal dari API
    if (isFromAPI) {

      // Ambil data dari API
      getDetailFromAPI();

    } else {

      // Ambil data lokal
      checkLocalData();
    }

  }, [bookId, item, isFromAPI]);

  // FUNGSI DELETE DATA BUKU
  const handleDeleteBuku = () => {

    // Menampilkan popup konfirmasi
    Alert.alert(
      "Hapus Buku",

      // Pesan konfirmasi
      `Yakin ingin menghapus buku "${selectedBook?.judul}"?`,

      // Tombol-tombol alert
      [

        // Tombol batal
        {
          text: "Batal",
          style: "cancel"
        },

        // Tombol hapus
        {
          text: "Hapus",
          style: "destructive",

          // Fungsi saat tombol hapus ditekan
          onPress: async () => {

            try {

              // Menampilkan loading
              setLoading(true);

              // Request DELETE ke API
              await axios.delete(
                `https://6a09b3d4e7e3f433d4835949.mockapi.io/Buku/${bookId}`
              );

              // Alert sukses
              Alert.alert("Sukses", "Buku berhasil dihapus.");

              // Kembali ke halaman sebelumnya
              navigation.goBack();

            } catch (error) {

              // Menampilkan error di console
              console.error(error);

              // Menampilkan alert gagal
              Alert.alert("Error", "Gagal menghapus data.");

              // Mematikan loading
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  // MEMBATASI NILAI ANIMASI HEADER
  const diffClampHeader =
    Animated.diffClamp(scrollY, 0, 90);

  // Animasi header naik saat scroll
  const headerY =
    diffClampHeader.interpolate({
      inputRange: [0, 90],
      outputRange: [0, -90]
    });

  // Membatasi animasi bottom bar
  const diffClampBottom =
    Animated.diffClamp(scrollY, 0, 85);

  // Animasi bottom bar turun saat scroll
  const bottomBarY =
    diffClampBottom.interpolate({
      inputRange: [0, 85],
      outputRange: [0, 85]
    });

  // Fungsi toggle bookmark
  const toggleBookmark = () =>
    setIsBookmarked(!isBookmarked);

  // Kumpulan sinopsis bawaan
  const kumpulanSinopsis = {

    // Sinopsis buku ID 1
    "1":
      "Laskar Pelangi mengikuti kisah sepuluh murid di sekolah dasar Muhammadiyah di Belitung...",

    // Sinopsis buku ID 2
    "2":
      "Algoritma Pemrograman menyajikan konsep dasar hingga lanjutan...",

    // Sinopsis buku ID 3
    "3":
      "Sherlock Holmes: A Study in Scarlet merupakan debut ikonik...",

    // Sinopsis buku ID 4
    "4":
      "Sejarah Dunia yang Disembunyikan mengajak pembaca menelusuri...",

    // Sinopsis buku ID 5
    "5":
      "Atomic Habits memberikan strategi praktis untuk membangun kebiasaan..."
  };

  // Jika loading tampil spinner
  if (loading) {

    return (

      <View style={styles.errorContainer}>

        {/* Loading spinner */}
        <ActivityIndicator
          size="large"
          color="#08bb64"
        />

      </View>
    );
  }

  // Jika buku tidak ditemukan
  if (!selectedBook) {

    return (

      <SafeAreaView style={styles.errorContainer}>

        {/* Pesan buku tidak ditemukan */}
        <Text>Buku tidak ditemukan</Text>

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          <Text
            style={{
              color: "#08bb64",
              marginTop: 10
            }}
          >
            Kembali
          </Text>

        </TouchableOpacity>

      </SafeAreaView>
    );
  }

  // Menentukan sinopsis yang akan ditampilkan
  const teksSinopsis = isLocalBook

    // Jika buku lokal
    ? (
        kumpulanSinopsis[selectedBook.id]
        || selectedBook.deskripsi
      )

    // Jika buku API
    : (
        selectedBook.deskripsi
        || "Tidak ada deskripsi sinopsis untuk buku baru ini."
      );

  // Tampilan utama aplikasi
  return (

    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.header,
          {
            transform: [
              { translateY: headerY }
            ]
          }
        ]}
      >

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          {/* Icon panah kiri */}
          <ArrowLeft
            color="#64748B"
            size={24}
          />

        </TouchableOpacity>

        {/* Container icon kanan */}
        <View style={styles.headerRight}>

          {/* Icon share */}
          <Share2
            color="#64748B"
            size={24}
          />

          {/* Tombol delete hanya muncul untuk buku API */}
          {!isLocalBook && (

            <TouchableOpacity
              onPress={handleDeleteBuku}
            >

              <Trash2
                color="red"
                size={24}
              />

            </TouchableOpacity>
          )}

          {/* Icon titik tiga */}
          <MoreVertical
            color="#64748B"
            size={24}
          />

        </View>

      </Animated.View>

      {/* SCROLLVIEW */}
      <Animated.ScrollView

        // Menghilangkan scrollbar
        showsVerticalScrollIndicator={false}

        // Event scroll untuk animasi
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
          { useNativeDriver: true }
        )}

        // Mengatur kecepatan event scroll
        scrollEventThrottle={16}

        // Style isi scroll
        contentContainerStyle={styles.scrollContent}
      >

        {/* Container gambar */}
        <View style={styles.imageContainer}>

          {/* Gambar cover buku */}
          <Image
            style={styles.image}

            // Mengambil gambar dari URL
            source={{
              uri:
                selectedBook.cover_image
                || "https://via.placeholder.com/150"
            }}

            // Mode gambar
            resizeMode="cover"
          />

        </View>

        {/* Container kategori dan rating */}
        <View style={styles.metaContainer}>

          {/* Kategori buku */}
          <Text style={styles.kategori}>
            {selectedBook.kategori || "Umum"}
          </Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>

            {/* Icon bintang */}
            <Star
              color="#F59E0B"
              fill="#F59E0B"
              size={16}
            />

            {/* Nilai rating */}
            <Text style={styles.ratingText}>
              4.8
            </Text>

          </View>

        </View>

        {/* Judul buku */}
        <Text style={styles.title}>
          {selectedBook.judul}
        </Text>

        {/* Nama penulis */}
        <Text style={styles.authorText}>
          Penulis:
          {" "}
          {selectedBook.penulis || "Anonim"}
        </Text>

        {/* Informasi halaman */}
        <View style={styles.infoContainer}>

          {/* Icon buku */}
          <BookOpen
            size={16}
            color="#64748B"
          />

          {/* Jumlah halaman */}
          <Text style={styles.infoText}>
            320 Halaman
          </Text>

        </View>

        {/* Judul section */}
        <Text style={styles.sectionTitle}>
          Sinopsis
        </Text>

        {/* Isi sinopsis */}
        <Text style={styles.content}>
          {teksSinopsis}
        </Text>

        {/* Tombol edit hanya muncul untuk buku API */}
        {!isLocalBook && (

          <TouchableOpacity
            style={styles.btnEditBuku}

            // Navigasi ke halaman edit
            onPress={() =>
              navigation.navigate(
                'AddBook',
                {
                  editBookData: selectedBook
                }
              )
            }

            // Efek opacity saat ditekan
            activeOpacity={0.8}
          >

            {/* Icon edit */}
            <Edit
              color="#08bb64"
              size={18}
            />

            {/* Teks tombol edit */}
            <Text style={styles.btnEditBukuText}>
              Edit Informasi Buku
            </Text>

          </TouchableOpacity>
        )}

      </Animated.ScrollView>

      {/* BOTTOM BAR */}
      <Animated.View
        style={[
          styles.bottomBar,
          {
            transform: [
              { translateY: bottomBarY }
            ]
          }
        ]}
      >

        {/* Tombol pinjam */}
        <TouchableOpacity style={styles.btnPinjam}>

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
            color={
              isBookmarked
                ? "#08bb64"
                : "#64748B"
            }

            fill={
              isBookmarked
                ? "#08bb64"
                : "none"
            }

            size={24}
          />

        </TouchableOpacity>

      </Animated.View>

    </SafeAreaView>
  );
};

// Styling aplikasi
const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF"
  },

  // Container loading/error
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  // Header aplikasi
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 90,
    paddingTop: 40,
    backgroundColor: "#FFFFFF",
    zIndex: 1000,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0
  },

  // Container icon kanan header
  headerRight: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center"
  },

  // Style isi scroll
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 100,
    paddingBottom: 160
  },

  // Container gambar
  imageContainer: {
    alignItems: "center",
    marginBottom: 20
  },

  // Style gambar buku
  image: {
    width: 180,
    height: 260,
    borderRadius: 12,
    backgroundColor: "#E2E8F0"
  },

  // Container kategori dan rating
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  // Style kategori
  kategori: {
    fontSize: 12,
    fontFamily: "Poppins-Bold",
    color: "#08bb64"
  },

  // Container rating
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },

  // Teks rating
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

  // Nama penulis
  authorText: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#64748B",
    marginTop: 4
  },

  // Container info buku
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9"
  },

  // Text info buku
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
    zIndex: 1000
  },

  // Tombol pinjam
  btnPinjam: {
    flex: 1,
    backgroundColor: "#08bb64",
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

  // Tombol edit buku
  btnEditBuku: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#08bb64',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 30,
    gap: 8
  },

  // Text tombol edit
  btnEditBukuText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#08bb64'
  }
});

// Export komponen agar bisa digunakan di file lain
export default DetailBuku;