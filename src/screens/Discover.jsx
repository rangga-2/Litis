// Mengimpor berbagai komponen dasar dari React Native
import {
  StyleSheet, // Untuk membuat style
  Text, // Untuk menampilkan teks
  View, // Untuk membuat container/layout
  FlatList, // Untuk menampilkan list data
  Animated, // Untuk membuat animasi
  TextInput, // Input text
  TouchableOpacity // Tombol yang bisa ditekan
} from "react-native";

// Mengimpor React dan useRef
import React, {
  useRef // Untuk menyimpan nilai tetap tanpa re-render
} from 'react';

// SafeAreaView agar aman dari notch/status bar
import {
  SafeAreaView
} from "react-native-safe-area-context";

// Mengimpor data buku
import { BookList } from "../Data/books";

// Mengimpor komponen kartu buku kecil
import KartuBukuKecil from "../components/KartuBukuKecil";

// Mengimpor icon Search
import {
  Search
} from "lucide-react-native";

// Mengimpor navigation
import {
  useNavigation
} from '@react-navigation/native';

// ==============================
// DATA KATEGORI
// ==============================

// Array data kategori pencarian
const data = [

  // Kategori Fiksi
  {
    id: 1,
    label: "Fiksi"
  },

  // Kategori Sains
  {
    id: 2,
    label: "Sains"
  },

  // Kategori Sejarah
  {
    id: 3,
    label: "Sejarah"
  },

  // Kategori Teknologi
  {
    id: 4,
    label: "Teknologi"
  },

  // Kategori Misteri
  {
    id: 5,
    label: "Misteri"
  },
];

// ==============================
// KOMPONEN ITEM KATEGORI
// ==============================

// Komponen tombol kategori
const ItemRecent = ({ item }) => {

  return (

    // Tombol kategori
    <TouchableOpacity

      // Style tombol
      style={recent.button}

      // Efek opacity saat ditekan
      activeOpacity={0.7}
    >

      {/* Text kategori */}
      <Text style={recent.label}>

        {/* Menampilkan label kategori */}
        {item.label}
      </Text>
    </TouchableOpacity>
  );
};

// ==============================
// KOMPONEN LIST KATEGORI
// ==============================

// Komponen daftar kategori horizontal
const FlatListRecent = () => {

  // Fungsi render item
  const renderItem = ({ item }) => {

    // Memanggil komponen ItemRecent
    return <ItemRecent item={item} />;
  };

  return (

    // FlatList kategori
    <FlatList

      // Data kategori
      data={data}

      // Key unik setiap item
      keyExtractor={(item) =>
        item.id.toString()
      }

      // Fungsi render item
      renderItem={(item) =>
        renderItem({ ...item })
      }

      // Jarak antar item
      ItemSeparatorComponent={() => (
        <View style={{ width: 10 }} />
      )}

      // Padding dalam list
      contentContainerStyle={{
        paddingHorizontal: 24,
        paddingVertical: 10
      }}

      // Mode horizontal
      horizontal

      // Menghilangkan scrollbar horizontal
      showsHorizontalScrollIndicator={false}
    />
  );
};

// ==============================
// KOMPONEN UTAMA DISCOVER
// ==============================

const Discover = () => {

  // Mengambil navigation
  const navigation = useNavigation();

  // ==============================
  // ANIMASI SCROLL
  // ==============================

  // Animated value untuk posisi scroll
  const scrollY =
    useRef(new Animated.Value(0)).current;

  // Membatasi nilai scroll
  const diffClampY =
    Animated.diffClamp(
      scrollY,
      0,
      142
    );

  // Interpolasi animasi
  const recentY =
    diffClampY.interpolate({

      // Range input scroll
      inputRange: [0, 142],

      // Output animasi translateY
      outputRange: [0, -142],

      // Agar tidak melebihi batas
      extrapolate: 'clamp',
    });

  // ==============================
  // UI HALAMAN
  // ==============================

  return (

    // Container utama
    <SafeAreaView style={styles.mainContainer}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        {/* Tombol search */}
        <TouchableOpacity

          // Lebar penuh
          style={{ flex: 1 }}

          // Efek opacity
          activeOpacity={0.8}

          // Navigasi ke halaman Search
          onPress={() =>
            navigation.navigate("SearchPage")
          }
        >

          {/* Container search */}
          <View style={styles.bar}>

            {/* Icon search */}
            <Search
              size={18}
              color="#64748B"
            />

            {/* Placeholder visual */}
            <Text style={styles.placeholder}>

              Cari judul buku, penulis...
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ================= KATEGORI ================= */}

      <Animated.View

        // Style animasi kategori
        style={[
          recent.container,
          {
            transform: [
              {
                translateY: recentY
              }
            ]
          }
        ]}
      >

        {/* Judul kategori */}
        <Text style={recent.text}>

          Pencarian Terakhir
        </Text>

        {/* Memanggil FlatList kategori */}
        <FlatListRecent />
      </Animated.View>

      {/* ================= LIST BUKU ================= */}

      <Animated.ScrollView

        // Menghilangkan scrollbar
        showsVerticalScrollIndicator={false}

        // Event scroll
        onScroll={Animated.event(

          // Mengambil posisi scroll Y
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: scrollY
                }
              }
            }
          ],

          // Menggunakan native driver
          {
            useNativeDriver: true
          }
        )}

        // Refresh scroll setiap 16ms
        scrollEventThrottle={16}

        // Style isi scroll
        contentContainerStyle={{

          // Jarak atas agar tidak tertutup header
          paddingTop: 142,

          // Jarak bawah agar tidak tertutup tab
          paddingBottom: 100
        }}
      >

        {/* Container daftar buku */}
        <View style={styles.listCard}>

          {/* Loop semua data buku */}
          {BookList.map((item, index) => (

            // Komponen kartu buku
            <KartuBukuKecil

              // Mengirim data item
              item={item}

              // Key unik
              key={index}
            />
          ))}

        </View>

      </Animated.ScrollView>

    </SafeAreaView>
  );
};

// Export komponen Discover
export default Discover;

// ==============================
// STYLE UTAMA
// ==============================

const styles = StyleSheet.create({

  // Container utama
  mainContainer: {

    // Memenuhi layar
    flex: 1,

    // Background putih
    backgroundColor: "#FFFFFF",
  },

  // Container list buku
  listCard: {

    // Jarak antar item
    gap: 10,

    // Padding kanan kiri
    paddingHorizontal: 24
  },

  // Header
  header: {

    // Padding kanan kiri
    paddingHorizontal: 24,

    // Layout horizontal
    flexDirection: 'row',

    // Posisi item tengah
    alignItems: 'center',

    // Tinggi header
    height: 52,

    // Padding atas
    paddingTop: 8,

    // Padding bawah
    paddingBottom: 4,

    // Posisi absolute
    position: 'absolute',

    // Posisi atas
    top: 0,

    // Layer paling atas
    zIndex: 1000,

    // Posisi kanan
    right: 0,

    // Posisi kiri
    left: 0,

    // Background putih
    backgroundColor: "#FFFFFF",
  },

  // Kotak search
  bar: {

    // Layout horizontal
    flexDirection: "row",

    // Padding isi
    padding: 10,

    // Jarak antar item
    gap: 10,

    // Posisi item tengah
    alignItems: "center",

    // Background
    backgroundColor: "#F8FAFC",

    // Radius sudut
    borderRadius: 10,

    // Lebar penuh
    flex: 1,

    // Border tipis
    borderWidth: 1,

    // Warna border
    borderColor: "#E2E8F0"
  },

  // Placeholder search
  placeholder: {

    // Ukuran text
    fontSize: 14,

    // Font
    fontFamily: "Pjs-Medium",

    // Warna text
    color: "#94A3B8",

    // Lebar penuh
    flex: 1,
  },
});

// ==============================
// STYLE RECENT / KATEGORI
// ==============================

const recent = StyleSheet.create({

  // Container kategori
  container: {

    // Posisi absolute
    position: 'absolute',

    // Background putih
    backgroundColor: "#FFFFFF",

    // Layer
    zIndex: 999,

    // Posisi atas
    top: 52,

    // Posisi kiri
    left: 0,

    // Posisi kanan
    right: 0,
  },

  // Tombol kategori
  button: {

    // Padding horizontal
    paddingHorizontal: 20,

    // Padding vertical
    paddingVertical: 10,

    // Membuat capsule
    borderRadius: 25,

    // Warna border
    borderColor: "#E2E8F0",

    // Ketebalan border
    borderWidth: 1,

    // Background
    backgroundColor: "#F8FAFC",
  },

  // Text kategori
  label: {

    // Ukuran text
    fontSize: 12,

    // Font
    fontFamily: "Pjs-Medium",

    // Warna text
    color: "#64748B",
  },

  // Judul pencarian terakhir
  text: {

    // Ukuran text
    fontSize: 14,

    // Font
    fontFamily: "Pjs-Bold",

    // Warna text
    color: "#0F172A",

    // Padding vertical
    paddingVertical: 5,

    // Padding horizontal
    paddingHorizontal: 24,
  },
});