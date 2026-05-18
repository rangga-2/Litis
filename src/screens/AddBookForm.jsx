// Mengimpor React dan beberapa hook bawaan React
import React, { useState, useEffect } from "react";

// Mengimpor komponen-komponen dari React Native
import { 
  View, // Untuk membuat container/tampilan
  Text, // Untuk menampilkan teks
  TextInput, // Untuk input teks
  TouchableOpacity, // Tombol yang bisa ditekan
  StyleSheet, // Untuk membuat styling
  ScrollView, // Agar halaman bisa di-scroll
  ActivityIndicator, // Loading spinner
  StatusBar, // Mengatur status bar HP
  Alert // Menampilkan popup alert
} from "react-native";

// SafeAreaView agar tampilan aman dari notch/status bar
import { SafeAreaView } from "react-native-safe-area-context";

// Icon panah kembali
import { ChevronLeft } from "lucide-react-native";

// Hook navigasi dari React Navigation
import { useNavigation, useRoute } from "@react-navigation/native";

// Import warna custom dari folder theme
import { colors } from "../../assets/theme";

// Import axios untuk request API
import axios from "axios";

// Komponen utama AddBookForm
export default function AddBookForm() {

  // Mengambil fungsi navigasi
  const navigation = useNavigation();

  // Mengambil data route/halaman sebelumnya
  const route = useRoute();

  // State loading untuk menampilkan spinner saat proses simpan
  const [loading, setLoading] = useState(false);

  // Mengambil data buku yang dikirim dari halaman sebelumnya
  // Jika ada data berarti mode edit
  const editModeData = route.params?.editBookData;

  // State untuk menyimpan input judul buku
  const [judul, setJudul] = useState("");

  // State untuk menyimpan input penulis
  const [penulis, setPenulis] = useState("");

  // State untuk menyimpan input kategori
  const [kategori, setKategori] = useState("");

  // State untuk menyimpan deskripsi buku
  const [deskripsi, setDeskripsi] = useState("");

  // State untuk menyimpan URL gambar cover
  const [coverImage, setCoverImage] = useState("");

  // useEffect akan berjalan ketika editModeData berubah
  useEffect(() => {

    // Jika data edit tersedia
    if (editModeData) {

      // Mengisi input dengan data lama buku
      setJudul(editModeData.judul || "");
      setPenulis(editModeData.penulis || "");
      setKategori(editModeData.kategori || "");
      setDeskripsi(editModeData.deskripsi || "");
      setCoverImage(editModeData.cover_image || "");
    }

  }, [editModeData]);

  // Fungsi untuk menyimpan data buku
  const handleSaveData = async () => {

    // Validasi jika input wajib kosong
    if (!judul || !penulis || !kategori) {

      // Menampilkan alert peringatan
      Alert.alert("Peringatan", "Judul, Penulis, dan Kategori wajib diisi!");

      // Menghentikan proses
      return;
    }

    // Mengaktifkan loading
    setLoading(true);

    try {

      // Jika mode edit
      if (editModeData) {

        // Request PUT untuk update data buku berdasarkan ID
        await axios.put(
          `https://6a09b3d4e7e3f433d4835949.mockapi.io/Buku/${editModeData.id}`,
          {
            judul: judul,
            penulis: penulis,
            kategori: kategori,
            deskripsi: deskripsi,
            cover_image: coverImage,
          }
        );

        // Alert sukses edit
        Alert.alert("Sukses", "Informasi buku berhasil diperbarui!");

        // Kembali 2 halaman
        navigation.pop(2);

      } else {

        // Jika mode tambah buku baru

        // Request POST untuk menambah data buku
        await axios.post(
          "https://6a09b3d4e7e3f433d4835949.mockapi.io/Buku",
          {
            judul: judul,
            penulis: penulis,
            kategori: kategori,
            deskripsi: deskripsi,
            cover_image: coverImage,
          }
        );

        // Alert sukses tambah buku
        Alert.alert("Sukses", "Buku baru berhasil ditambahkan ke Litis!");

        // Kembali ke halaman sebelumnya
        navigation.goBack();
      }

    } catch (error) {

      // Menampilkan error di console
      console.error(error);

      // Alert jika gagal request API
      Alert.alert("Error", "Gagal memproses data ke server API.");

    } finally {

      // Mematikan loading
      setLoading(false);
    }
  };

  // Tampilan utama aplikasi
  return (

    // SafeAreaView agar aman dari notch HP
    <SafeAreaView style={styles.container}>

      {/* Mengatur warna status bar */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      {/* Header halaman */}
      <View style={styles.header}>

        {/* Tombol kembali */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.navButton}
        >

          {/* Icon panah kiri */}
          <ChevronLeft color={colors.black()} size={28} />

        </TouchableOpacity>

        {/* Judul header */}
        <Text style={styles.headerTitle}>

          {/* Judul berubah sesuai mode */}
          {editModeData
            ? "Edit Informasi Buku"
            : "Tambah Buku Baru"}

        </Text>

        {/* Spacer kanan agar header seimbang */}
        <View style={{ width: 28 }} />

      </View>

      {/* ScrollView agar bisa di-scroll */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Input Judul Buku */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Judul Buku
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan judul buku"
            value={judul}
            onChangeText={setJudul}
          />

        </View>

        {/* Input Penulis */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Penulis
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nama penulis/pengarang"
            value={penulis}
            onChangeText={setPenulis}
          />

        </View>

        {/* Input Kategori */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Kategori
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Contoh: Edukasi, Fiksi, Teknologi"
            value={kategori}
            onChangeText={setKategori}
          />

        </View>

        {/* Input URL Cover Buku */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            URL Gambar Sampul
          </Text>

          <TextInput
            style={styles.input}
            placeholder="https://link-gambar.com/image.jpg"
            value={coverImage}
            onChangeText={setCoverImage}
          />

        </View>

        {/* Input Deskripsi Buku */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Sinopsis / Deskripsi
          </Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Tulis sinopsis singkat buku di sini..."
            value={deskripsi}
            onChangeText={setDeskripsi}
            multiline={true}
            numberOfLines={4}
          />

        </View>

        {/* Tombol Simpan */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSaveData}
          disabled={loading}
        >

          {/* Jika loading tampil spinner */}
          {loading ? (

            <ActivityIndicator color={colors.white()} />

          ) : (

            // Jika tidak loading tampil teks tombol
            <Text style={styles.submitButtonText}>

              {/* Teks tombol berubah sesuai mode */}
              {editModeData
                ? "Perbarui Buku"
                : "Simpan ke Litis"}

            </Text>
          )}

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
}

// Styling komponen
const styles = StyleSheet.create({

  // Container utama
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  // Header halaman
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#F0F0F0",
  },

  // Styling tombol navigasi
  navButton: {
    padding: 4,
  },

  // Styling judul header
  headerTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
    color: colors.black(),
  },

  // Container isi scroll
  scrollContent: {
    padding: 24,
  },

  // Group setiap input
  inputGroup: {
    marginBottom: 20,
  },

  // Label input
  label: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: colors.black(),
    marginBottom: 8,
  },

  // Styling input
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    backgroundColor: "#F9FAFB",
  },

  // Styling textarea
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  // Tombol submit
  submitButton: {
    backgroundColor: colors.green(),
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },

  // Teks tombol submit
  submitButtonText: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: colors.white(),
  },
});