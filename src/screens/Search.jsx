// Mengimpor React dan useState
import React, {
  useState // Untuk membuat state/data dinamis
} from 'react';

// Mengimpor komponen dari React Native
import {
  View, // Container/layout
  TextInput, // Input text
  StyleSheet, // Untuk membuat style
  FlatList, // Untuk menampilkan list data
  Text, // Menampilkan teks
  Image, // Menampilkan gambar
  TouchableOpacity, // Tombol yang bisa ditekan
  StatusBar // Mengatur status bar HP
} from 'react-native';

// Mengimpor navigation
import { useNavigation } from '@react-navigation/native';

// Mengimpor icon dari lucide-react-native
import {
  ArrowLeft, // Icon panah kembali
  Search as SearchIconX // Icon search
} from 'lucide-react-native';

// Mengimpor data buku dari books.js
import { BookList } from '../Data/books';

// ==============================
// KOMPONEN SEARCH
// ==============================

const Search = () => {

  // Mengambil object navigation
  const navigation = useNavigation();

  // ==============================
  // STATE INPUT PENCARIAN
  // ==============================

  // State untuk menyimpan text pencarian
  const [searchQuery, setSearchQuery] = useState('');

  // State untuk menyimpan hasil filter buku
  const [filteredBooks, setFilteredBooks] = useState([]);

  // ==============================
  // FUNGSI SEARCH
  // ==============================

  const handleSearch = (text) => {

    // Menyimpan text input ke state
    setSearchQuery(text);

    // Jika input kosong
    if (text.trim() === '') {

      // Kosongkan hasil pencarian
      setFilteredBooks([]);

      // Hentikan fungsi
      return;
    }

    // ==============================
    // FILTER DATA BUKU
    // ==============================

    // Mencari buku berdasarkan judul
    const filtered = BookList.filter((item) =>

      // Mengubah text menjadi lowercase
      // agar pencarian tidak sensitif huruf besar kecil
      item.title
        .toLowerCase()
        .includes(text.toLowerCase())
    );

    // Menyimpan hasil filter ke state
    setFilteredBooks(filtered);
  };

  // ==============================
  // UI HALAMAN SEARCH
  // ==============================

  return (

    // Container utama
    <View style={styles.container}>

      {/* Mengatur status bar */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff"
      />

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >

          {/* Icon panah kiri */}
          <ArrowLeft
            color="#1E293B"
            size={24}
          />
        </TouchableOpacity>

        {/* ================= SEARCH INPUT ================= */}

        <View style={styles.searchWrapper}>

          {/* Icon search */}
          <SearchIconX
            color="#94A3B8"
            size={20}
          />

          {/* Input pencarian */}
          <TextInput

            // Placeholder input
            placeholder="Cari buku..."

            // Style input
            style={styles.input}

            // Fokus otomatis saat halaman dibuka
            autoFocus={true}

            // Value input dari state
            value={searchQuery}

            // Saat text berubah
            onChangeText={handleSearch}

            // Warna placeholder
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      {/* ================= LIST HASIL SEARCH ================= */}

      <FlatList

        // Data hasil pencarian
        data={filteredBooks}

        // Key unik setiap item
        keyExtractor={(item) =>
          item.id.toString()
        }

        // Agar keyboard tetap aman saat tap item
        keyboardShouldPersistTaps="handled"

        // Padding bawah list
        contentContainerStyle={{
          paddingBottom: 30
        }}

        // Render setiap item buku
        renderItem={({ item }) => (

          // Tombol item buku
          <TouchableOpacity

            // Efek opacity saat ditekan
            activeOpacity={0.7}

            // Style card item
            style={styles.itemContainer}

            // Saat item ditekan
            onPress={() => {

              // Navigasi ke halaman detail buku
              navigation.navigate(
                'DetailBuku',

                // Mengirim ID buku
                { bookId: item.id }
              );
            }}
          >

            {/* ================= GAMBAR BUKU ================= */}

            <Image

              // Source gambar buku
              source={{ uri: item.image }}

              // Style gambar
              style={styles.bookImage}
            />

            {/* ================= INFO BUKU ================= */}

            <View style={styles.bookInfo}>

              {/* Judul buku */}
              <Text style={styles.bookTitle}>
                {item.title}
              </Text>

              {/* Penulis buku */}
              <Text style={styles.bookAuthor}>
                {item.author}
              </Text>

              {/* Kategori buku */}
              <Text style={styles.bookCategory}>
                {item.category}
              </Text>
            </View>
          </TouchableOpacity>
        )}

        // ==============================
        // TAMPILAN SAAT DATA KOSONG
        // ==============================

        ListEmptyComponent={() => (

          <View style={styles.emptyContainer}>

            <Text style={styles.emptyText}>

              {/* Jika ada input tapi tidak ditemukan */}
              {searchQuery.length > 0

                ? "Buku tidak ditemukan"

                // Jika belum mengetik
                : "Masukkan kata kunci..."
              }
            </Text>
          </View>
        )}
      />
    </View>
  );
};

// ==============================
// STYLE
// ==============================

const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },

  // Header halaman
  header: {

    // Layout horizontal
    flexDirection: 'row',

    // Posisi item vertikal
    alignItems: 'center',

    // Padding atas
    paddingTop: 50,

    // Padding bawah
    paddingBottom: 15,

    // Padding kanan kiri
    paddingHorizontal: 20,

    // Warna background
    backgroundColor: '#fff',

    // Bayangan Android
    elevation: 2,

    // Posisi layer
    zIndex: 10
  },

  // Tombol back
  backButton: {
    paddingRight: 10
  },

  // Wrapper search
  searchWrapper: {

    // Lebar penuh
    flex: 1,

    // Layout horizontal
    flexDirection: 'row',

    // Posisi item tengah
    alignItems: 'center',

    // Background input
    backgroundColor: '#F1F5F9',

    // Radius sudut
    borderRadius: 10,

    // Padding horizontal
    paddingHorizontal: 10,

    // Tinggi input
    height: 45
  },

  // Style input
  input: {
    flex: 1,
    marginLeft: 8,
    color: '#1E293B',
    fontSize: 15
  },

  // Card item buku
  itemContainer: {

    // Layout horizontal
    flexDirection: 'row',

    // Padding isi
    padding: 15,

    // Margin kanan kiri
    marginHorizontal: 20,

    // Margin atas
    marginTop: 10,

    // Background putih
    backgroundColor: '#fff',

    // Radius sudut
    borderRadius: 12,

    // Border tipis
    borderWidth: 1,

    // Warna border
    borderColor: '#F1F5F9',

    // Bayangan Android
    elevation: 1
  },

  // Style gambar buku
  bookImage: {
    width: 55,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#E2E8F0'
  },

  // Container info buku
  bookInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center'
  },

  // Judul buku
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  // Penulis buku
  bookAuthor: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2
  },

  // Kategori buku
  bookCategory: {
    fontSize: 12,
    color: '#0284C7',
    marginTop: 4,
    fontWeight: '600'
  },

  // Container kosong
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50
  },

  // Text kosong
  emptyText: {
    color: '#94A3B8'
  }
});

// Export komponen Search
export default Search;