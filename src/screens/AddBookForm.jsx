// Mengimpor React dan useState untuk membuat state/data dinamis
import React, { useState } from "react";

// Mengimpor komponen bawaan dari React Native
import {
  View, // Untuk membuat container/layout
  Text, // Untuk menampilkan teks
  TextInput, // Input teks
  Pressable, // Tombol yang bisa ditekan
  StyleSheet, // Untuk membuat style
  ScrollView, // Agar halaman bisa di-scroll
  Alert // Untuk menampilkan popup alert
} from "react-native";

// Mengimpor icon dari lucide-react-native
import {
  ArrowLeft, // Icon panah kembali
  BookOpen, // Icon buku
  Image as ImageIcon // Icon gambar
} from "lucide-react-native";

// Mengimpor hook navigation untuk berpindah halaman
import { useNavigation } from "@react-navigation/native";

// =======================
// PALETTE WARNA APLIKASI
// =======================

// Membuat object warna agar konsisten
const colors = {
  // Warna biru utama aplikasi
  blue: () => "#0284C7",

  // Warna putih
  white: () => "#FFFFFF",

  // Warna hitam gelap
  black: () => "#1E293B",

  // Warna abu-abu dengan opacity/transparansi
  grey: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
};

// =======================
// KOMPONEN FORM TAMBAH BUKU
// =======================

const AddBookForm = () => {

  // Mengambil object navigation
  const navigation = useNavigation();

  // =======================
  // DATA KATEGORI BUKU
  // =======================

  // Array kategori/genre buku
  const dataCategory = [
    { id: 1, name: "Fiksi" },
    { id: 2, name: "Edukasi" },
    { id: 3, name: "Sejarah" },
    { id: 4, name: "Teknologi" },
    { id: 5, name: "Misteri" },
    { id: 6, name: "Sains" },
    { id: 7, name: "Biografi" },
    { id: 8, name: "Komik" },
  ];

  // =======================
  // STATE DATA BUKU
  // =======================

  // State untuk menyimpan data input user
  const [bookData, setBookData] = useState({

    // Judul buku
    title: "",

    // Nama penulis
    author: "",

    // Sinopsis buku
    synopsis: "",

    // Jumlah halaman
    pages: "",

    // Kategori buku
    category: {},

    // URL gambar buku
    image: "",
  });

  // =======================
  // FUNGSI HANDLE INPUT
  // =======================

  // Fungsi untuk mengubah isi state
  const handleChange = (key, value) => {

    // Update state lama dengan data baru
    setBookData({

      // Menyalin data sebelumnya
      ...bookData,

      // Mengubah field tertentu
      [key]: value,
    });
  };

  // =======================
  // FUNGSI SIMPAN DATA
  // =======================

  const handleSave = () => {

    // Validasi input wajib
    // Jika judul, penulis, atau kategori kosong
    if (!bookData.title || !bookData.author || !bookData.category.id) {

      // Menampilkan alert error
      Alert.alert(
        "Error",
        "Mohon lengkapi judul, penulis, dan genre buku!"
      );

      // Menghentikan proses
      return;
    }

    // =======================
    // MEMBUAT OBJECT BUKU BARU
    // =======================

    const newBook = {

      // Mengambil semua data dari state
      ...bookData,

      // Membuat ID unik berdasarkan waktu sekarang
      id: Date.now().toString(),

      // Mengubah category menjadi string nama kategori
      category: bookData.category.name,

      // Rating default buku baru
      rating: "0.0",

      // Jika halaman diisi maka tambahkan tulisan Halaman
      pages: bookData.pages
        ? `${bookData.pages} Halaman`
        : "0 Halaman",

      // Jika gambar kosong gunakan gambar default
      image:
        bookData.image ||
        "https://images.unsplash.com/photo-1543004218-ee141104308e?w=500",
    };

    // =======================
    // NAVIGASI KE HOME
    // =======================

    // Pindah ke MainApp -> Home
    navigation.navigate("MainApp", {

      // Tujuan screen
      screen: "Home",

      // Mengirim data buku baru
      params: { newBookData: newBook },
    });
  };

  // =======================
  // TAMPILAN UI
  // =======================

  return (

    // Container utama
    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        {/* Tombol kembali */}
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >

          {/* Icon panah kiri */}
          <ArrowLeft color={colors.black()} size={24} />
        </Pressable>

        {/* Judul header */}
        <View
          style={{
            flex: 1,
            alignItems: "center",
            marginRight: 40
          }}
        >

          {/* Text judul */}
          <Text style={styles.headerTitle}>
            Tambah Koleksi Buku
          </Text>
        </View>
      </View>

      {/* ================= SCROLLVIEW ================= */}

      <ScrollView

        // Menyembunyikan scrollbar
        showsVerticalScrollIndicator={false}

        // Style isi scroll
        contentContainerStyle={styles.scrollContainer}
      >

        {/* ================= INPUT JUDUL ================= */}

        <View style={textInput.borderDashed}>

          <TextInput

            // Placeholder input
            placeholder="Judul Buku"

            // Value dari state
            value={bookData.title}

            // Saat text berubah
            onChangeText={(text) =>
              handleChange("title", text)
            }

            // Warna placeholder
            placeholderTextColor={colors.grey(0.6)}

            // Style input
            style={textInput.title}
          />
        </View>

        {/* ================= INPUT PENULIS ================= */}

        <View style={textInput.borderDashed}>

          <TextInput
            placeholder="Nama Penulis"

            value={bookData.author}

            onChangeText={(text) =>
              handleChange("author", text)
            }

            placeholderTextColor={colors.grey(0.6)}

            style={textInput.content}
          />
        </View>

        {/* ================= INPUT HALAMAN ================= */}

        <View style={textInput.borderDashed}>

          {/* Layout horizontal */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8
            }}
          >

            {/* Icon buku */}
            <BookOpen
              size={18}
              color={colors.grey(0.6)}
            />

            {/* Input jumlah halaman */}
            <TextInput

              placeholder="Jumlah Halaman (Contoh: 240)"

              value={bookData.pages}

              // Keyboard angka
              keyboardType="numeric"

              onChangeText={(text) =>
                handleChange("pages", text)
              }

              placeholderTextColor={colors.grey(0.6)}

              style={[
                textInput.content,
                { flex: 1 }
              ]}
            />
          </View>
        </View>

        {/* ================= INPUT SINOPSIS ================= */}

        <View
          style={[
            textInput.borderDashed,
            { minHeight: 180 }
          ]}
        >

          <TextInput

            placeholder="Tulis sinopsis buku secara lengkap di sini agar bisa di-scroll di halaman detail..."

            value={bookData.synopsis}

            onChangeText={(text) =>
              handleChange("synopsis", text)
            }

            placeholderTextColor={colors.grey(0.6)}

            // Input multi baris
            multiline

            // Text mulai dari atas
            textAlignVertical="top"

            style={textInput.content}
          />
        </View>

        {/* ================= INPUT GAMBAR ================= */}

        <View style={textInput.borderDashed}>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8
            }}
          >

            {/* Icon gambar */}
            <ImageIcon
              size={18}
              color={colors.grey(0.6)}
            />

            {/* Input URL gambar */}
            <TextInput

              placeholder="URL Gambar Sampul Buku"

              value={bookData.image}

              onChangeText={(text) =>
                handleChange("image", text)
              }

              placeholderTextColor={colors.grey(0.6)}

              style={[
                textInput.content,
                { flex: 1 }
              ]}
            />
          </View>
        </View>

        {/* ================= PILIH KATEGORI ================= */}

        <View style={textInput.borderDashed}>

          {/* Judul kategori */}
          <Text style={categoryStyle.title}>
            Pilih Genre Buku
          </Text>

          {/* Container kategori */}
          <View style={categoryStyle.container}>

            {/* Loop semua kategori */}
            {dataCategory.map((item, index) => {

              // Mengecek apakah kategori aktif
              const isActive =
                item.id === bookData.category.id;

              // Warna background aktif/tidak
              const bgColor = isActive
                ? colors.blue()
                : colors.grey(0.1);

              // Warna text aktif/tidak
              const textColor = isActive
                ? colors.white()
                : colors.grey(0.8);

              return (

                // Tombol kategori
                <Pressable
                  key={index}

                  onPress={() =>
                    handleChange("category", {
                      id: item.id,
                      name: item.name
                    })
                  }

                  style={[
                    categoryStyle.item,
                    { backgroundColor: bgColor }
                  ]}
                >

                  {/* Nama kategori */}
                  <Text
                    style={[
                      categoryStyle.name,
                      { color: textColor }
                    ]}
                  >
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* ================= TOMBOL SIMPAN ================= */}

      <View style={styles.bottomBar}>

        <Pressable

          // Efek opacity saat ditekan
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 }
          ]}

          // Saat tombol ditekan
          onPress={handleSave}
        >

          {/* Text tombol */}
          <Text style={styles.buttonLabel}>
            Simpan Koleksi
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

// Export komponen agar bisa dipakai di file lain
export default AddBookForm;

// =======================
// STYLE UTAMA
// =======================

const styles = StyleSheet.create({

  // Style container utama
  container: {
    flex: 1,
    backgroundColor: colors.white()
  },

  // Style header
  header: {
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    backgroundColor: colors.white(),
    borderBottomWidth: 1,
    borderBottomColor: colors.grey(0.1),
  },

  // Style judul header
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: colors.black()
  },

  // Style tombol back
  backBtn: {
    padding: 4
  },

  // Style isi scrollview
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 15
  },

  // Style bottom bar
  bottomBar: {
    backgroundColor: colors.white(),
    paddingHorizontal: 24,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: colors.grey(0.1),
  },

  // Style tombol simpan
  button: {
    backgroundColor: colors.blue(),
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center"
  },

  // Style text tombol
  buttonLabel: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: colors.white()
  },
});

// =======================
// STYLE INPUT
// =======================

const textInput = StyleSheet.create({

  // Border dashed input
  borderDashed: {
    borderStyle: "dashed",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    borderColor: colors.grey(0.3),
    backgroundColor: "#FBFDFF",
  },

  // Style input judul
  title: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    padding: 0
  },

  // Style input biasa
  content: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    padding: 0
  },
});

// =======================
// STYLE KATEGORI
// =======================

const categoryStyle = StyleSheet.create({

  // Judul kategori
  title: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    marginBottom: 10
  },

  // Container kategori
  container: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 8
  },

  // Item kategori
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20
  },

  // Text kategori
  name: {
    fontSize: 11,
    fontFamily: "Poppins-Medium"
  },
});