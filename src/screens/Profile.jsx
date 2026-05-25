// Mengimpor React dan beberapa hook dari React
import React, {
  // Hook untuk membuat state/data dinamis
  useState,

  // Hook untuk mengoptimalkan fungsi agar tidak dibuat ulang terus
  useCallback

// Mengambil React dari library react
} from 'react';

// Mengimpor berbagai komponen bawaan React Native
import {

  // Container utama untuk membungkus komponen
  View,

  // Komponen untuk menampilkan teks
  Text,

  // Digunakan untuk membuat styling
  StyleSheet,

  // Digunakan untuk menampilkan gambar
  Image,

  // Tombol yang bisa disentuh
  TouchableOpacity,

  // List yang efisien untuk data banyak
  FlatList,

  // Mengatur tampilan status bar HP
  StatusBar,

  // Mengambil ukuran layar device
  Dimensions,

  // Loading spinner
  ActivityIndicator

// Mengambil semua komponen dari react-native
} from 'react-native';

// SafeAreaView digunakan agar tampilan aman dari notch HP
import { SafeAreaView } from 'react-native-safe-area-context';

// Mengimpor hook navigasi dari React Navigation
import {

  // Hook untuk navigasi pindah halaman
  useNavigation,

  // Hook yang berjalan saat halaman fokus/dibuka kembali
  useFocusEffect

// Mengambil dari react-navigation
} from '@react-navigation/native';

// Mengimpor icon dari lucide-react-native
import {

  // Icon panah kiri
  ChevronLeft,

  // Icon edit
  Edit2,

  // Icon tambah
  Plus,

  // Icon user
  User

// Mengambil icon dari library
} from 'lucide-react-native';

// Mengimpor warna custom
import { colors } from '../../assets/theme';

// Mengimpor Supabase client
import { supabase } from '../libs/supabase';

// Mengambil lebar layar HP/device
const { width } = Dimensions.get('window');

// Membuat komponen utama Profile
export default function Profile() {

  // Mengambil fungsi navigation
  const navigation = useNavigation();

  // State untuk menyimpan data buku
  const [booksData, setBooksData] = useState([]);

  // State untuk loading spinner
  const [loading, setLoading] = useState(true);

  // Fungsi mengambil data buku dari Supabase
  const getBooksData = async () => {

    // Try digunakan untuk menangani error
    try {

      // Mengambil data dari tabel books
      const { data, error } = await supabase

        // Nama tabel database
        .from("books")

        // Mengambil semua kolom
        .select("*")

        // Mengurutkan data terbaru di atas
        .order("created_at", { ascending: false });

      // Jika ada error maka tampilkan error
      if (error) throw error;

      // Menyimpan data ke state booksData
      setBooksData(data || []);

      // Mematikan loading
      setLoading(false);

    } catch (error) {

      // Menampilkan error di console
      console.error(
        "Gagal memuat data dari Supabase:",
        error.message
      );

      // Mematikan loading walaupun gagal
      setLoading(false);
    }
  };

  // Hook yang berjalan setiap halaman Profile dibuka
  useFocusEffect(

    // useCallback agar fungsi lebih optimal
    useCallback(() => {

      // Menyalakan loading
      setLoading(true);

      // Menjalankan fungsi ambil data
      getBooksData();

    // Dependency kosong agar hanya dibuat sekali
    }, [])
  );

  // Komponen Header Profile
  const ProfileHeader = () => (

    // Container utama header
    <View style={styles.headerWrapper}>

      {/* Background banner hijau */}
      <View style={styles.bannerBackground}>

        {/* Safe area agar aman dari notch */}
        <SafeAreaView
          edges={['top']}
          style={styles.safeBanner}
        >

          {/* Navigasi atas */}
          <View style={styles.topNav}>

            {/* Tombol kembali */}
            <TouchableOpacity

              // Saat ditekan kembali ke halaman sebelumnya
              onPress={() => navigation.goBack()}

              // Style tombol
              style={styles.navButton}
            >

              {/* Icon panah kiri */}
              <ChevronLeft
                color={colors.white()}
                size={28}
              />

            </TouchableOpacity>

            {/* Judul halaman */}
            <Text style={styles.navTitle}>
              Profil Penulis
            </Text>

            {/* Spacer kosong agar posisi seimbang */}
            <View style={{ width: 28 }} />

          </View>

        </SafeAreaView>

      </View>

      {/* Card profile */}
      <View style={styles.profileCard}>

        {/* Baris atas profile */}
        <View style={styles.profileTopRow}>

          {/* Foto profile */}
          <Image

            // Sumber gambar avatar
            source={{
              uri:
                "https://api.dicebear.com/9.x/adventurer/png?seed=RanggaDesta&accessoriesProbability=0&glassesProbability=0&backgroundColor=b6e3f4"
            }}

            // Styling gambar
            style={styles.avatar}
          />

          {/* Informasi profile */}
          <View style={styles.profileInfo}>

            {/* Nama user */}
            <Text style={styles.nameText}>
              Rangga Desta
            </Text>

            {/* Tahun bergabung */}
            <Text style={styles.memberText}>
              Bergabung sejak 2026
            </Text>

          </View>

          {/* Tombol edit */}
          <TouchableOpacity style={styles.editButtonIcon}>

            {/* Icon edit */}
            <Edit2
              color={colors.green()}
              size={20}
            />

          </TouchableOpacity>

        </View>

        {/* Statistik profile */}
        <View style={styles.statsContainer}>

          {/* Statistik jumlah karya */}
          <View style={styles.statItem}>

            {/* Jumlah buku */}
            <Text style={styles.statValue}>
              {booksData.length.toString()}
            </Text>

            {/* Label */}
            <Text style={styles.statLabel}>
              Karya
            </Text>

          </View>

          {/* Garis pemisah */}
          <View style={styles.statDivider} />

          {/* Statistik pengikut */}
          <View style={styles.statItem}>

            {/* Jumlah pengikut */}
            <Text style={styles.statValue}>
              1.250
            </Text>

            {/* Label */}
            <Text style={styles.statLabel}>
              Pengikut
            </Text>

          </View>

          {/* Garis pemisah */}
          <View style={styles.statDivider} />

          {/* Statistik mengikuti */}
          <View style={styles.statItem}>

            {/* Jumlah mengikuti */}
            <Text style={styles.statValue}>
              45
            </Text>

            {/* Label */}
            <Text style={styles.statLabel}>
              Mengikuti
            </Text>

          </View>

        </View>

      </View>

      {/* Judul section */}
      <View style={styles.sectionTitleContainer}>

        {/* Text judul */}
        <Text style={styles.sectionTitle}>
          Karya Saya
        </Text>

      </View>

    </View>
  );

  // Fungsi untuk render setiap item buku
  const renderItem = ({ item }) => (

    // Card buku
    <TouchableOpacity

      // Styling card
      style={styles.bookCard}

      // Efek opacity saat ditekan
      activeOpacity={0.8}

      // Navigasi ke halaman detail
      onPress={() =>
        navigation.navigate(
          'DetailBuku',
          {

            // Mengirim ID buku
            bookId: item.id,

            // Penanda data dari API
            isFromAPI: true
          }
        )
      }
    >

      {/* Cover buku */}
      <Image

        // Gambar cover
        source={{
          uri:
            item.cover_image
            || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=150"
        }}

        // Style gambar
        style={styles.bookCover}
      />

      {/* Detail buku */}
      <View style={styles.bookDetails}>

        {/* Badge kategori */}
        <View style={styles.categoryBadge}>

          {/* Nama kategori */}
          <Text style={styles.categoryText}>
            {item.kategori}
          </Text>

        </View>

        {/* Judul buku */}
        <Text

          // Style judul
          style={styles.bookTitle}

          // Maksimal 2 baris
          numberOfLines={2}
        >
          {item.judul}
        </Text>

        {/* Footer buku */}
        <View style={styles.bookFooter}>

          {/* Container footer */}
          <View style={styles.footerItem}>

            {/* Icon user */}
            <User
              color={colors.grey()}
              size={14}
            />

            {/* Nama penulis */}
            <Text
              style={styles.footerText}
              numberOfLines={1}
            >
              {item.penulis}
            </Text>

          </View>

        </View>

      </View>

    </TouchableOpacity>
  );

  // Return tampilan utama aplikasi
  return (

    // Container utama
    <View style={styles.container}>

      {/* Mengatur status bar */}
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />

      {/* Jika loading true */}
      {loading ? (

        // Tampilan loading
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >

          {/* Spinner loading */}
          <ActivityIndicator
            size="large"
            color={colors.green()}
          />

        </View>

      ) : (

        // Jika loading selesai tampilkan data
        <FlatList

          // Data list buku
          data={booksData}

          // Key unik
          keyExtractor={(item) =>
            item.id.toString()
          }

          // Fungsi render item
          renderItem={renderItem}

          // Header profile
          ListHeaderComponent={ProfileHeader}

          // Styling isi list
          contentContainerStyle={styles.listContent}

          // Menghilangkan scrollbar
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Tombol tambah buku */}
      <TouchableOpacity

        // Style tombol FAB
        style={styles.fab}

        // Navigasi ke halaman tambah buku
        onPress={() => navigation.navigate('AddBook')}

        // Efek opacity
        activeOpacity={0.8}
      >

        {/* Icon tambah */}
        <Plus
          color={colors.white()}
          size={28}
        />

      </TouchableOpacity>

    </View>
  );
}

// Membuat styling
const styles = StyleSheet.create({

  // Style container utama
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },

  // Style isi FlatList
  listContent: {
    paddingBottom: 100
  },

  // Wrapper header
  headerWrapper: {
    marginBottom: 10
  },

  // Background banner
  bannerBackground: {
    backgroundColor: colors.green(),
    height: 180,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40
  },

  // Safe area banner
  safeBanner: {
    flex: 1
  },

  // Navigasi atas
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10
  },

  // Tombol navigasi
  navButton: {
    padding: 8,
    marginLeft: -8
  },

  // Judul navbar
  navTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
    color: colors.white()
  },

  // Card profile
  profileCard: {
    backgroundColor: colors.white(),
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 20,
    marginTop: -50,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5
  },

  // Baris atas profile
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  // Foto profile
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#F8F9FA',
    backgroundColor: '#FFF'
  },

  // Informasi profile
  profileInfo: {
    flex: 1,
    marginLeft: 16
  },

  // Nama profile
  nameText: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black()
  },

  // Text member
  memberText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey()
  },

  // Tombol edit
  editButtonIcon: {
    backgroundColor: colors.green(0.1),
    padding: 10,
    borderRadius: 12
  },

  // Container statistik
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderColor: '#F0F0F0'
  },

  // Item statistik
  statItem: {
    alignItems: 'center',
    flex: 1
  },

  // Angka statistik
  statValue: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black()
  },

  // Label statistik
  statLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey()
  },

  // Garis pembatas statistik
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: '#F0F0F0',
    alignSelf: 'center'
  },

  // Container judul section
  sectionTitleContainer: {
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 8
  },

  // Judul section
  sectionTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black()
  },

  // Card buku
  bookCard: {
    flexDirection: 'row',
    backgroundColor: colors.white(),
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 16,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3
  },

  // Cover buku
  bookCover: {
    width: 70,
    height: 90,
    backgroundColor: colors.grey(0.1),
    borderRadius: 10
  },

  // Detail buku
  bookDetails: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center'
  },

  // Badge kategori
  categoryBadge: {
    backgroundColor: colors.green(0.1),
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8
  },

  // Text kategori
  categoryText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 10,
    color: colors.green()
  },

  // Judul buku
  bookTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: colors.black(),
    marginBottom: 8,
    lineHeight: 22
  },

  // Footer buku
  bookFooter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  // Item footer
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },

  // Text footer
  footerText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey()
  },

  // Floating button tambah
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    backgroundColor: colors.green(),
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: colors.green(),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5
  },
});