// Mengimpor React dan beberapa hook dari React
import React, {

  // useState digunakan untuk membuat state/data dinamis
  useState,

  // useCallback digunakan untuk mengoptimalkan fungsi agar tidak dibuat ulang terus
  useCallback

} from 'react';

// Mengimpor komponen-komponen dari React Native
import {

  // View digunakan sebagai container/tampilan
  View,

  // Text digunakan untuk menampilkan teks
  Text,

  // StyleSheet digunakan untuk membuat styling
  StyleSheet,

  // Image digunakan untuk menampilkan gambar
  Image,

  // TouchableOpacity digunakan untuk tombol yang bisa ditekan
  TouchableOpacity,

  // FlatList digunakan untuk menampilkan list/data dalam jumlah banyak
  FlatList,

  // StatusBar digunakan untuk mengatur status bar HP
  StatusBar,

  // Dimensions digunakan untuk mengambil ukuran layar device
  Dimensions,

  // ActivityIndicator digunakan sebagai loading spinner
  ActivityIndicator

} from 'react-native';

// SafeAreaView agar tampilan aman dari notch/status bar HP
import { SafeAreaView } from 'react-native-safe-area-context';

// Mengimpor hook navigasi dari React Navigation
import {

  // useNavigation digunakan untuk berpindah halaman
  useNavigation,

  // useFocusEffect dijalankan setiap halaman kembali fokus/dibuka
  useFocusEffect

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

} from 'lucide-react-native';

// Mengimpor warna custom
import { colors } from '../../assets/theme';

// Mengimpor axios untuk request API
import axios from 'axios';

// Mengambil lebar layar device
const { width } = Dimensions.get('window');

// Membuat komponen utama Profile
export default function Profile() {

  // Mengambil fungsi navigation
  const navigation = useNavigation();

  // State untuk menyimpan data buku dari API
  const [booksData, setBooksData] = useState([]);

  // State loading untuk indikator loading
  const [loading, setLoading] = useState(true);

  // FUNGSI GET DATA DARI MOCKAPI
  const getBooksData = async () => {

    try {

      // Mengambil data dari MockAPI menggunakan GET
      const response = await axios.get(
        "https://6a09b3d4e7e3f433d4835949.mockapi.io/Buku"
      );

      // Menyimpan data API ke state booksData
      setBooksData(response.data);

      // Mematikan loading
      setLoading(false);

    } catch (error) {

      // Menampilkan error di console
      console.error(error);

      // Mematikan loading jika error
      setLoading(false);
    }
  };

  // useFocusEffect dijalankan setiap halaman Profile dibuka/fokus
  useFocusEffect(

    // useCallback agar fungsi tidak dibuat ulang terus
    useCallback(() => {

      // Mengaktifkan loading
      setLoading(true);

      // Menjalankan fungsi ambil data
      getBooksData();

    }, [])
  );

  // Komponen Header Profile
  const ProfileHeader = () => (

    // Container utama header
    <View style={styles.headerWrapper}>

      {/* Background banner hijau */}
      <View style={styles.bannerBackground}>

        {/* SafeAreaView agar aman dari notch */}
        <SafeAreaView edges={['top']} style={styles.safeBanner}>

          {/* Navigasi atas */}
          <View style={styles.topNav}>

            {/* Tombol kembali */}
            <TouchableOpacity
              onPress={() => navigation.goBack()}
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

            // URL avatar dari DiceBear API
            source={{
              uri:
                "https://api.dicebear.com/9.x/adventurer/png?seed=RanggaDesta&accessoriesProbability=0&glassesProbability=0&backgroundColor=b6e3f4"
            }}

            // Style avatar
            style={styles.avatar}
          />

          {/* Informasi profile */}
          <View style={styles.profileInfo}>

            {/* Nama user */}
            <Text style={styles.nameText}>
              Rangga Desta
            </Text>

            {/* Tanggal bergabung */}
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

          {/* Jumlah karya */}
          <View style={styles.statItem}>

            {/* Total karya dari jumlah data buku */}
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

          {/* Jumlah pengikut */}
          <View style={styles.statItem}>

            <Text style={styles.statValue}>
              1.250
            </Text>

            <Text style={styles.statLabel}>
              Pengikut
            </Text>

          </View>

          {/* Garis pemisah */}
          <View style={styles.statDivider} />

          {/* Jumlah mengikuti */}
          <View style={styles.statItem}>

            <Text style={styles.statValue}>
              45
            </Text>

            <Text style={styles.statLabel}>
              Mengikuti
            </Text>

          </View>

        </View>

      </View>

      {/* Judul section */}
      <View style={styles.sectionTitleContainer}>

        <Text style={styles.sectionTitle}>
          Karya Saya
        </Text>

      </View>

    </View>
  );

  // Fungsi render item buku pada FlatList
  const renderItem = ({ item }) => (

    // Card buku
    <TouchableOpacity

      // Style card
      style={styles.bookCard}

      // Efek opacity saat ditekan
      activeOpacity={0.8}

      // Navigasi ke halaman DetailBuku
      onPress={() =>
        navigation.navigate(
          'DetailBuku',
          {
            bookId: item.id,
            isFromAPI: true
          }
        )
      }
    >

      {/* Cover buku */}
      <Image

        // Mengambil gambar cover dari API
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
          style={styles.bookTitle}

          // Maksimal 2 baris
          numberOfLines={2}
        >
          {item.judul}
        </Text>

        {/* Footer card */}
        <View style={styles.bookFooter}>

          {/* Item footer */}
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

  // Return tampilan utama halaman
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

        // Jika loading false tampilkan data buku
        <FlatList

          // Data yang ditampilkan
          data={booksData}

          // Key unik setiap item
          keyExtractor={(item) =>
            item.id.toString()
          }

          // Fungsi render item
          renderItem={renderItem}

          // Header FlatList
          ListHeaderComponent={ProfileHeader}

          // Style isi list
          contentContainerStyle={styles.listContent}

          // Menghilangkan scrollbar vertikal
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Tombol floating tambah buku */}
      <TouchableOpacity

        // Style tombol FAB
        style={styles.fab}

        // Navigasi ke halaman AddBook
        onPress={() => navigation.navigate('AddBook')}

        // Efek opacity saat ditekan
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

// Membuat styling aplikasi
const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },

  // Padding bawah list
  listContent: {
    paddingBottom: 100
  },

  // Wrapper header
  headerWrapper: {
    marginBottom: 10
  },

  // Background banner hijau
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

  // Judul navigasi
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

  // Avatar profile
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

  // Nama user
  nameText: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black()
  },

  // Teks member
  memberText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey()
  },

  // Tombol edit icon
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

  // Nilai statistik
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

  // Garis pemisah statistik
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

  // Teks kategori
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

  // Footer card buku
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

  // Teks footer
  footerText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey()
  },

  // Floating Action Button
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