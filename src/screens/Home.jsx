// Mengimpor React dan hooks dari React
import React, {
  useState, // Untuk membuat state/data dinamis
  useEffect // Untuk menjalankan efek saat data berubah
} from "react";

// Mengimpor komponen dari React Native
import {
  StyleSheet, // Untuk membuat style
  Text, // Untuk menampilkan teks
  View, // Untuk membuat layout/container
  StatusBar, // Untuk mengatur status bar HP
  TouchableOpacity, // Tombol yang bisa ditekan
  FlatList, // Untuk menampilkan list data
  Image // Untuk menampilkan foto profil
} from "react-native";

// SafeAreaView agar aman dari notch/status bar
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor icon dari lucide-react-native (Bell sudah dihapus)
import {
  BookOpen, // Icon buku
  Plus // Icon tambah
} from "lucide-react-native";

// Mengimpor warna dan font dari theme
import { colors, fontType } from "../../assets/theme";

// Mengimpor komponen daftar buku
import ListBuku from "../components/ListBuku";

// Mengimpor data kategori
import { CategoryList } from "../Data/categories";

// Mengimpor data buku awal
import { BookList as InitialBookList } from "../Data/books";

// Mengimpor hook untuk load font
import { useFonts } from "expo-font";

// Mengimpor navigation
import { useNavigation } from "@react-navigation/native";

// ==========================================
// 1. KOMPONEN INTERNAL: TOMBOL KATEGORI
// ==========================================

// Komponen tombol kategori
const TombolKategori = ({
  item, // Data kategori
  onPress, // Fungsi saat tombol ditekan
  color // Warna text kategori
}) => {

  return (

    // Tombol kategori
    <TouchableOpacity onPress={onPress}>

      {/* Container kategori */}
      <View style={categoryStyles.item}>

        {/* Text nama kategori */}
        <Text
          style={{
            ...categoryStyles.title,
            color
          }}
        >

          {/* Menampilkan nama kategori */}
          {item.name || item.categoryName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// ==========================================
// 2. KOMPONEN INTERNAL: DAFTAR KATEGORI
// ==========================================

// Komponen daftar kategori
const DaftarKategori = () => {

  // State kategori yang dipilih
  const [selected, setSelected] = useState(1);

  // Fungsi render item kategori
  const renderItem = ({ item }) => {

    // Jika kategori aktif warnanya hijau
    // Jika tidak aktif warnanya abu-abu
    const color =
      item.id === selected
        ? colors.green()
        : colors.grey();

    return (

      // Memanggil komponen tombol kategori
      <TombolKategori

        // Mengirim data kategori
        item={item}

        // Saat ditekan ubah kategori aktif
        onPress={() => setSelected(item.id)}

        // Mengirim warna text
        color={color}
      />
    );
  };

  return (

    // FlatList untuk daftar kategori horizontal
    <FlatList

      // Data kategori
      data={CategoryList}

      // Key unik setiap item
      keyExtractor={item =>
        item.id.toString()
      }

      // Fungsi render item
      renderItem={renderItem}

      // Jarak antar item
      ItemSeparatorComponent={() => (
        <View style={{ width: 10 }} />
      )}

      // Padding isi list
      contentContainerStyle={{
        paddingHorizontal: 24
      }}

      // Mode horizontal
      horizontal

      // Menyembunyikan scrollbar horizontal
      showsHorizontalScrollIndicator={false}
    />
  );
};

// ==========================================
// 3. KOMPONEN UTAMA: HOME
// ==========================================

// Komponen halaman Home
export default function Home({ route }) {

  // Mengambil navigation
  const navigation = useNavigation();

  // Load font
  const [loaded] = useFonts(fontType);

  // ==========================
  // STATE DATA BUKU
  // ==========================

  // State utama untuk menyimpan semua buku
  const [allBooks, setAllBooks] =
    useState(InitialBookList);

  // ==========================
  // MENANGKAP DATA BUKU BARU
  // ==========================

  useEffect(() => {

    // Jika ada data buku baru dari route params
    if (route.params?.newBookData) {

      // Mengambil data buku baru
      const { newBookData } = route.params;

      // Update state buku
      setAllBooks((prevBooks) => {

        // Mengecek apakah buku sudah ada
        const isExist = prevBooks.find(
          b => b.id === newBookData.id
        );

        // Jika sudah ada jangan ditambahkan lagi
        if (isExist) return prevBooks;

        // Tambahkan buku baru di paling atas
        return [newBookData, ...prevBooks];
      });

      // Membersihkan params agar tidak duplikat
      navigation.setParams({
        newBookData: undefined
      });
    }

  }, [route.params?.newBookData]);

  // Jika font belum selesai load
  if (!loaded) return null;

  // ==========================
  // UI HALAMAN HOME
  // ==========================

  return (

    // Container utama
    <SafeAreaView style={styles.container}>

      {/* Mengatur status bar */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        {/* Logo dan judul */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8
          }}
        >

          {/* Icon buku */}
          <BookOpen
            color={colors.green()}
            size={28}
          />

          {/* Nama aplikasi */}
          <Text style={styles.title}>
            Litis.
          </Text>
        </View>

        {/* Bagian kanan header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12
          }}
        >

          {/* Tombol tambah buku */}
          <TouchableOpacity

            // Navigasi ke halaman AddBook
            onPress={() =>
              navigation.navigate("AddBook")
            }

            // Efek opacity saat ditekan
            activeOpacity={0.8}

            // Style tombol
            style={styles.addButtonCircle}
          >

            {/* Icon tambah */}
            <Plus
              color={colors.white()}
              size={20}
            />
          </TouchableOpacity>

          {/* ============================================== */}
          {/* TOMBOL FOTO PROFIL                             */}
          {/* ============================================== */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")} // Pastikan nama route ini sesuai di navigasi kamu
            activeOpacity={0.8}
          >
            <Image
              // Ganti link ini dengan foto user sungguhan jika sudah ada datanya
              source={{ uri: "https://i.pravatar.cc/150?img=11" }} 
              style={styles.profileImage}
            />
          </TouchableOpacity>

        </View>
      </View>

      {/* ================= LIST KATEGORI ================= */}

      <View style={styles.listCategory}>

        {/* Memanggil komponen daftar kategori */}
        <DaftarKategori />
      </View>

      {/* ================= LIST BUKU ================= */}

      <View style={{ flex: 1 }}>

        {/* Menampilkan daftar buku */}
        <ListBuku

          // Mengirim styles
          styles={styles}

          // Mengirim data buku
          data={allBooks}
        />
      </View>

    </SafeAreaView>
  );
}

// ==========================================
// STYLE UTAMA
// ==========================================

const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: colors.white()
  },

  // Header
  header: {
    paddingHorizontal: 24,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    paddingTop: 8,
    paddingBottom: 4,
  },

  // Judul aplikasi
  title: {
    fontSize: 20,
    fontFamily: "Poppins-Bold",
    color: colors.black()
  },

  // Tombol tambah buku
  addButtonCircle: {

    // Background tombol
    backgroundColor: colors.green(),

    // Lebar tombol
    width: 36,

    // Tinggi tombol
    height: 36,

    // Membuat tombol lingkaran
    borderRadius: 18,

    // Posisi isi tombol
    justifyContent: "center",
    alignItems: "center",

    // Bayangan Android
    elevation: 4,

    // Bayangan iOS
    shadowColor: "#000",

    // Posisi bayangan
    shadowOffset: {
      width: 0,
      height: 2
    },

    // Transparansi bayangan
    shadowOpacity: 0.2,

    // Blur bayangan
    shadowRadius: 2,
  },

  // ==============================================
  // STYLE FOTO PROFIL
  // ==============================================
  profileImage: {
    width: 32,
    height: 32,
    borderRadius: 16, // Agar bulat sempurna
    backgroundColor: colors.grey(), // Warna background default
    borderWidth: 1,
    borderColor: colors.green(0.3) // Menggunakan warna green dari theme
  },

  // Container kategori
  listCategory: {
    paddingVertical: 10
  },

  // List blog
  listBlog: {
    paddingVertical: 10,
    gap: 10,
  },

  // List card buku
  listCard: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    gap: 15,

    // Ruang bawah agar tidak tertutup tab
    paddingBottom: 100,
  },
});

// ==========================================
// STYLE KATEGORI
// ==========================================

const categoryStyles = StyleSheet.create({

  // Style item kategori
  item: {
    paddingHorizontal: 16,
    paddingVertical: 10,

    // Membuat bentuk capsule
    borderRadius: 25,

    // Posisi isi
    alignItems: "center",

    // Background kategori
    backgroundColor: colors.green(0.1),
  },

  // Style text kategori
  title: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    lineHeight: 18,
    color: colors.grey(),
  },
});