// Mengimpor React dan hook useState
import React, { useState } from "react";

// Mengimpor komponen-komponen dari React Native
import {

  // View digunakan sebagai container/tampilan
  View,

  // Text digunakan untuk menampilkan tulisan
  Text,

  // TextInput digunakan untuk input teks
  TextInput,

  // TouchableOpacity digunakan untuk membuat tombol yang bisa ditekan
  TouchableOpacity,

  // StyleSheet digunakan untuk membuat styling
  StyleSheet,

  // ScrollView agar halaman bisa di-scroll
  ScrollView,

  // ActivityIndicator digunakan sebagai loading spinner
  ActivityIndicator

} from "react-native";

// SafeAreaView agar tampilan aman dari notch/status bar HP
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor icon panah kiri
import { ChevronLeft } from "lucide-react-native";

// Mengimpor warna custom dari folder assets/theme
import { colors } from "../../assets/theme";

// Mengimpor axios untuk request API
import axios from "axios";

// Membuat komponen utama EditBookForm
export default function EditBookForm({ route, navigation }) {

  // Mengambil data buku lama dari halaman detail menggunakan route.params
  const { book } = route.params;

  // State untuk menyimpan judul buku
  // useState(book.judul) artinya nilai awal diambil dari data buku lama
  const [judul, setJudul] = useState(book.judul);

  // State untuk menyimpan nama penulis
  const [penulis, setPenulis] = useState(book.penulis);

  // State untuk menyimpan kategori buku
  const [kategori, setKategori] = useState(book.kategori);

  // State untuk menyimpan deskripsi/sinopsis buku
  const [deskripsi, setDeskripsi] = useState(book.deskripsi);

  // State untuk menyimpan URL gambar cover buku
  const [coverImage, setCoverImage] = useState(book.cover_image);

  // State loading untuk menandakan proses update sedang berjalan
  const [loading, setLoading] = useState(false);

  // Fungsi async untuk update data buku
  const handleUpdate = async () => {

    // Mengaktifkan loading saat proses dimulai
    setLoading(true);

    try {

      // Mengirim request PUT ke MockAPI
      // PUT digunakan untuk mengupdate data
      await axios.put(

        // URL API berdasarkan ID buku
        `https://6a09b3d1b2.mockapi.io/Buku/${book.id}`,

        // Data yang dikirim ke server API
        {

          // Mengirim judul buku
          judul,

          // Mengirim nama penulis
          penulis,

          // Mengirim kategori
          kategori,

          // Mengirim deskripsi
          deskripsi,

          // Mengirim gambar cover dengan nama field cover_image
          cover_image: coverImage,
        }
      );

      // Mematikan loading setelah berhasil
      setLoading(false);

      // Menampilkan alert sukses
      alert("Buku berhasil diperbarui!");

      // Kembali mundur 2 halaman
      navigation.pop(2);

    } catch (error) {

      // Menampilkan error di console jika gagal
      console.error(error);

      // Menampilkan alert gagal
      alert("Gagal memperbarui data.");

      // Mematikan loading jika error
      setLoading(false);
    }
  };

  // Return tampilan halaman
  return (

    // SafeAreaView agar aman dari notch HP
    <SafeAreaView style={styles.container}>

      {/* HEADER HALAMAN */}
      <View style={styles.header}>

        {/* Tombol kembali */}
        <TouchableOpacity onPress={() => navigation.goBack()}>

          {/* Icon panah kiri */}
          <ChevronLeft color={colors.black()} size={28} />

        </TouchableOpacity>

        {/* Judul halaman */}
        <Text style={styles.headerTitle}>
          Edit Buku
        </Text>

        {/* View kosong sebagai spacer agar posisi header seimbang */}
        <View style={{ width: 28 }} />

      </View>

      {/* ScrollView agar isi halaman bisa discroll */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* INPUT JUDUL BUKU */}
        <View style={styles.inputGroup}>

          {/* Label input */}
          <Text style={styles.label}>
            Judul Buku
          </Text>

          {/* Input judul buku */}
          <TextInput

            // Style input
            style={styles.input}

            // Value dari state judul
            value={judul}

            // Mengubah state saat user mengetik
            onChangeText={setJudul}
          />

        </View>

        {/* INPUT PENULIS */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            Penulis
          </Text>

          {/* Input penulis */}
          <TextInput
            style={styles.input}
            value={penulis}
            onChangeText={setPenulis}
          />

        </View>

        {/* INPUT KATEGORI */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            Kategori
          </Text>

          {/* Input kategori */}
          <TextInput
            style={styles.input}
            value={kategori}
            onChangeText={setKategori}
          />

        </View>

        {/* INPUT URL GAMBAR */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            URL Gambar Sampul
          </Text>

          {/* Input URL gambar */}
          <TextInput
            style={styles.input}
            value={coverImage}
            onChangeText={setCoverImage}
          />

        </View>

        {/* INPUT SINOPSIS */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            Sinopsis
          </Text>

          {/* Input textarea sinopsis */}
          <TextInput

            // Menggabungkan dua style sekaligus
            style={[styles.input, styles.textArea]}

            // Value sinopsis
            value={deskripsi}

            // Mengubah state saat user mengetik
            onChangeText={setDeskripsi}

            // Mengaktifkan multiline agar bisa banyak baris
            multiline

            // Jumlah baris awal textarea
            numberOfLines={4}
          />

        </View>

        {/* TOMBOL UPDATE */}
        <TouchableOpacity

          // Style tombol
          style={styles.submitButton}

          // Menjalankan fungsi update saat ditekan
          onPress={handleUpdate}

          // Tombol disable saat loading
          disabled={loading}
        >

          {/* Jika loading true maka tampil spinner */}
          {loading ? (

            <ActivityIndicator color="#FFF" />

          ) : (

            // Jika tidak loading tampil teks tombol
            <Text style={styles.submitButtonText}>
              Perbarui Buku
            </Text>
          )}

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
}

// Membuat styling menggunakan StyleSheet
const styles = StyleSheet.create({

  // Style container utama
  container: {

    // flex:1 agar memenuhi layar
    flex: 1,

    // Warna background putih
    backgroundColor: "#FFF"
  },

  // Style header
  header: {

    // Susunan horizontal
    flexDirection: "row",

    // Posisi item rata tengah vertikal
    alignItems: "center",

    // Jarak item kiri dan kanan
    justifyContent: "space-between",

    // Padding semua sisi
    padding: 20,

    // Garis bawah header
    borderBottomWidth: 1,

    // Warna garis
    borderColor: "#F0F0F0"
  },

  // Style judul header
  headerTitle: {

    // Font custom
    fontFamily: "Poppins-SemiBold",

    // Ukuran font
    fontSize: 18
  },

  // Style isi scroll
  scrollContent: {

    // Padding isi halaman
    padding: 24
  },

  // Group setiap input
  inputGroup: {

    // Jarak bawah antar input
    marginBottom: 20
  },

  // Style label input
  label: {

    // Font custom
    fontFamily: "Poppins-SemiBold",

    // Ukuran font
    fontSize: 14,

    // Jarak bawah label
    marginBottom: 8
  },

  // Style input
  input: {

    // Ketebalan border
    borderWidth: 1,

    // Warna border
    borderColor: "#D1D5DB",

    // Membuat sudut rounded
    borderRadius: 12,

    // Padding dalam input
    padding: 12,

    // Warna background input
    backgroundColor: "#F9FAFB"
  },

  // Style textarea
  textArea: {

    // Tinggi textarea
    height: 120,

    // Posisi teks mulai dari atas
    textAlignVertical: "top"
  },

  // Style tombol submit/update
  submitButton: {

    // Warna tombol
    backgroundColor: colors.green(),

    // Membuat sudut rounded
    borderRadius: 12,

    // Padding vertikal tombol
    padding: 14,

    // Isi tombol rata tengah
    alignItems: "center",

    // Margin atas tombol
    marginTop: 10
  },

  // Style teks tombol
  submitButtonText: {

    // Warna teks putih
    color: "#FFF",

    // Font custom
    fontFamily: "Poppins-Bold",

    // Ukuran font
    fontSize: 16
  }
});

// Export komponen agar bisa dipakai di file lain
export default EditBookForm;