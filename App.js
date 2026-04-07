// Import komponen dasar dari React Native
import { ScrollView, StyleSheet, Text, View, StatusBar } from 'react-native';

// Import SafeAreaView agar tampilan tidak tertutup notch / status bar
import { SafeAreaView } from 'react-native-safe-area-context';

// Import icon dari lucide-react-native
import { Bell, BookOpen } from 'lucide-react-native'; 

// Import warna dan font dari folder theme
import { colors, fontType } from './assets/theme';

// Import komponen ListBook (daftar buku)
import ListBook from './src/components/listbook'; 

// Import hook untuk load font
import { useFonts } from 'expo-font';

// Komponen utama App
export default function App() {

  // Load font yang sudah didefinisikan di fontType
  const [loaded] = useFonts(fontType);

  // Jika font belum selesai load, jangan tampilkan apa-apa
  if (!loaded) {
    return null;
  }

  // Tampilan utama aplikasi
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Mengatur status bar (warna icon atas) */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      
      {/* Header Bagian Atas */}
      <View style={styles.header}>
        
        {/* Bagian kiri (icon + judul) */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
           
           {/* Icon buku */}
           <BookOpen color={colors.green()} size={28} />

           {/* Judul aplikasi */}
           <Text style={styles.title}>Litis</Text>
        </View>

        {/* Icon notifikasi */}
        <Bell color={colors.black()} size={24} />
      </View>

      {/* Daftar Kategori Buku */}
      <View style={styles.listCategory}>
        
        {/* Scroll horizontal */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          
          {/* Kategori aktif */}
          <View style={{ ...category.item, marginLeft: 24 }}>
            <Text style={{ ...category.title, color: colors.green() }}>
              Rekomendasi
            </Text>
          </View>

          {/* Kategori lain */}
          <View style={category.item}>
            <Text style={category.title}>Fiksi</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Teknologi</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Sejarah</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Ensiklopedia</Text>
          </View>

          {/* Kategori terakhir (dikasih margin kanan) */}
          <View style={{ ...category.item, marginRight: 24 }}>
            <Text style={category.title}>Komik</Text>
          </View>

        </ScrollView>
      </View>

      {/* Komponen Daftar Buku */}
      <ListBook styles={styles} />
    </SafeAreaView>
  );
}

// ================= STYLE =================

// Style utama
const styles = StyleSheet.create({

  // Container utama aplikasi
  container: {
    flex: 1, // Mengisi seluruh layar
    backgroundColor: colors.white(), // Background putih
  },

  // Header atas
  header: {
    paddingHorizontal: 24, // Jarak kiri kanan
    justifyContent: 'space-between', // Spasi antara kiri & kanan
    flexDirection: 'row', // Layout horizontal
    alignItems: 'center', // Rata tengah vertikal
    height: 52, // Tinggi header
  },

  // Judul aplikasi
  title: {
    fontSize: 24, // Ukuran teks
    fontFamily: 'Pjs-ExtraBold', // Font (pastikan sesuai fontType ya ⚠️)
    color: colors.black(), // Warna teks
  },

  // Container kategori
  listCategory: {
    paddingVertical: 20, // Jarak atas bawah
  },

  // Style list blog / buku (dipakai di ListBook)
  listBlog: {
    paddingVertical: 10,
    flex: 1,
  },
});

// ================= STYLE KATEGORI =================

const category = StyleSheet.create({

  // Box kategori
  item: {
    paddingHorizontal: 16, // Jarak kiri kanan
    paddingVertical: 8, // Jarak atas bawah
    marginRight: 10, // Jarak antar item
    borderRadius: 20, // Membulatkan sudut
    backgroundColor: colors.grey(0.08), // Background abu transparan
  },

  // Teks kategori
  title: {
    fontFamily: 'Pjs-SemiBold', // Font kategori pastikan sesuai fontType
    fontSize: 14, // Ukuran teks
    color: colors.grey(0.5), // Warna teks
  },
});