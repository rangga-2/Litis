// Mengimpor React dan beberapa hook bawaan React
import React, {

  // useState digunakan untuk membuat state/data dinamis
  useState,

  // useEffect digunakan untuk menjalankan kode otomatis
  // saat komponen pertama kali dibuka atau data berubah
  useEffect

// Mengambil dari library react
} from "react";

// Mengimpor komponen-komponen bawaan React Native
import {

  // Container utama tampilan
  View,

  // Menampilkan teks
  Text,

  // Input text/form
  TextInput,

  // Tombol yang bisa ditekan
  TouchableOpacity,

  // Styling React Native
  StyleSheet,

  // Membuat halaman bisa discroll
  ScrollView,

  // Spinner loading
  ActivityIndicator,

  // Mengatur status bar HP
  StatusBar,

  // Menampilkan popup alert
  Alert,

  // Menampilkan gambar
  Image

// Mengambil semua dari react-native
} from "react-native";

// SafeAreaView agar aman dari notch/status bar HP
import { SafeAreaView } from "react-native-safe-area-context";

// Mengimpor icon dari lucide-react-native
import {

  // Icon panah kiri
  ChevronLeft,

  // Icon kamera
  Camera,

  // Icon silang/hapus
  X

// Mengambil icon dari library
} from "lucide-react-native";

// Mengimpor hook navigasi
import {

  // Untuk berpindah halaman
  useNavigation,

  // Untuk mengambil data parameter halaman
  useRoute

// Mengambil dari react-navigation
} from "@react-navigation/native";

// Mengimpor warna custom
import { colors } from "../../assets/theme";

// Mengimpor Supabase client
import { supabase } from "../libs/supabase";

// Mengimpor library kamera Expo
import * as ImagePicker from "expo-image-picker";

// Mengimpor library manipulasi gambar
import * as ImageManipulator from "expo-image-manipulator";

// Membuat komponen utama AddBookForm
export default function AddBookForm() {

  // Mengambil fungsi navigasi
  const navigation = useNavigation();

  // Mengambil route/parameter halaman
  const route = useRoute();

  // State loading untuk spinner
  const [loading, setLoading] = useState(false);

  // Mengambil data edit buku dari halaman sebelumnya
  const editModeData = route.params?.editBookData;

  // State untuk input judul
  const [judul, setJudul] = useState("");

  // State untuk input penulis
  const [penulis, setPenulis] = useState("");

  // State untuk input kategori
  const [kategori, setKategori] = useState("");

  // State untuk input deskripsi
  const [deskripsi, setDeskripsi] = useState("");

  // State untuk menyimpan gambar cover
  const [coverImage, setCoverImage] = useState("");

  // useEffect berjalan ketika editModeData berubah
  useEffect(() => {

    // Jika ada data edit
    if (editModeData) {

      // Mengisi input judul dengan data lama
      setJudul(editModeData.judul || "");

      // Mengisi input penulis
      setPenulis(editModeData.penulis || "");

      // Mengisi input kategori
      setKategori(editModeData.kategori || "");

      // Mengisi input deskripsi
      setDeskripsi(editModeData.deskripsi || "");

      // Mengisi gambar cover
      setCoverImage(editModeData.cover_image || "");
    }

  // Dependency useEffect
  }, [editModeData]);

  // Fungsi membuka kamera
  const handleImagePick = async () => {

    // Meminta izin akses kamera
    const permissionResult =
      await ImagePicker.requestCameraPermissionsAsync();

    // Jika izin ditolak
    if (!permissionResult.granted) {

      // Tampilkan alert
      Alert.alert(
        "Izin Diperlukan",
        "Aplikasi membutuhkan akses kamera untuk mengambil foto sampul."
      );

      return;
    }

    // Membuka kamera HP
    let result = await ImagePicker.launchCameraAsync({

      // Hanya boleh mengambil gambar
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      // Mengizinkan crop/edit gambar
      allowsEditing: true,

      // Rasio gambar 3:4
      aspect: [3, 4],

      // Kualitas gambar
      quality: 0.8,
    });

    // Jika user berhasil mengambil gambar
    if (!result.canceled) {

      // Manipulasi/perkecil ukuran gambar
      const manipulatedResult =
        await ImageManipulator.manipulateAsync(

          // URI gambar asli
          result.assets[0].uri,

          // Resize gambar
          [{ resize: { width: 800 } }],

          // Opsi compress gambar
          {
            compress: 0.7,
            format: ImageManipulator.SaveFormat.JPEG
          }
        );

      // Menyimpan URI gambar ke state
      setCoverImage(manipulatedResult.uri);
    }
  };

  // Fungsi menyimpan data buku
  const handleSaveData = async () => {

    // Validasi input wajib
    if (!judul || !penulis || !kategori) {

      // Tampilkan alert
      Alert.alert(
        "Peringatan",
        "Judul, Penulis, dan Kategori wajib diisi!"
      );

      return;
    }

    // Menyalakan loading
    setLoading(true);

    try {

      // Variabel penampung URL final gambar
      let finalImageUrl = coverImage;

      // Jika gambar ada dan bukan URL internet
      if (
        coverImage &&
        !coverImage.startsWith("http")
      ) {

        // Membuat nama file unik
        const filename =
          `cover_${Date.now()}.jpg`;

        // Mengambil file lokal
        const response = await fetch(coverImage);

        // Mengubah file menjadi array buffer
        const arrayBuffer =
          await response.arrayBuffer();

        // Upload gambar ke Supabase Storage
        const { error: uploadError } =
          await supabase.storage

            // Nama bucket storage
            .from("Litis")

            // Upload file
            .upload(filename, arrayBuffer, {

              // Tipe file gambar
              contentType: "image/jpeg",

              // Jika nama sama akan ditimpa
              upsert: true,
            });

        // Jika upload gagal
        if (uploadError) {

          // Lempar error
          throw new Error(
            `Gagal upload gambar: ${uploadError.message}`
          );
        }

        // Mengambil URL publik gambar
        const { data: urlData } =
          supabase.storage
            .from("Litis")
            .getPublicUrl(filename);

        // Menyimpan URL publik
        finalImageUrl = urlData.publicUrl;
      }

      // Payload data yang akan dikirim ke database
      const payload = {

        // Judul buku
        judul: judul,

        // Penulis buku
        penulis: penulis,

        // Kategori buku
        kategori: kategori,

        // Deskripsi buku
        deskripsi: deskripsi,

        // URL gambar cover
        cover_image: finalImageUrl,
      };

      // Jika mode edit data
      if (editModeData) {

        // Update data buku
        const { error: updateError } =
          await supabase

            // Nama tabel
            .from("books")

            // Data yang diupdate
            .update(payload)

            // Berdasarkan ID
            .eq("id", editModeData.id);

        // Jika error update
        if (updateError) throw updateError;

        // Alert sukses
        Alert.alert(
          "Sukses",
          "Informasi buku berhasil diperbarui!"
        );

        // Kembali 2 halaman
        navigation.pop(2);

      } else {

        // Insert/tambah data baru
        const { error: insertError } =
          await supabase

            // Nama tabel
            .from("books")

            // Menambahkan data
            .insert([payload]);

        // Jika insert gagal
        if (insertError) throw insertError;

        // Alert sukses
        Alert.alert(
          "Sukses",
          "Buku baru berhasil ditambahkan ke Litis!"
        );

        // Kembali ke halaman sebelumnya
        navigation.goBack();
      }

    } catch (error) {

      // Menampilkan error di console
      console.error(error.message);

      // Menampilkan alert error
      Alert.alert(
        "Error",
        error.message ||
        "Gagal memproses data ke server database."
      );

    } finally {

      // Mematikan loading
      setLoading(false);
    }
  };

  // Return tampilan utama
  return (

    // SafeAreaView agar aman dari notch
    <SafeAreaView style={styles.container}>

      {/* Mengatur status bar */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      {/* Header halaman */}
      <View style={styles.header}>

        {/* Tombol kembali */}
        <TouchableOpacity

          // Fungsi kembali halaman
          onPress={() => navigation.goBack()}

          // Styling tombol
          style={styles.navButton}

          // Disable saat loading
          disabled={loading}
        >

          {/* Icon panah kiri */}
          <ChevronLeft
            color={colors.black()}
            size={28}
          />

        </TouchableOpacity>

        {/* Judul halaman */}
        <Text style={styles.headerTitle}>

          {/* Jika edit tampilkan Edit */}
          {editModeData
            ? "Edit Informasi Buku"
            : "Tambah Buku Baru"}

        </Text>

        {/* Spacer kosong */}
        <View style={{ width: 28 }} />

      </View>

      {/* ScrollView agar halaman bisa discroll */}
      <ScrollView

        // Styling isi scroll
        contentContainerStyle={styles.scrollContent}

        // Menghilangkan scrollbar
        showsVerticalScrollIndicator={false}
      >

        {/* Input Judul Buku */}
        <View style={styles.inputGroup}>

          {/* Label input */}
          <Text style={styles.label}>
            Judul Buku
          </Text>

          {/* Form input */}
          <TextInput

            // Styling input
            style={styles.input}

            // Placeholder
            placeholder="Masukkan judul buku"

            // Value state
            value={judul}

            // Update state
            onChangeText={setJudul}

            // Disable saat loading
            editable={!loading}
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
            editable={!loading}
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
            editable={!loading}
          />

        </View>

        {/* Input gambar cover */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            Gambar Sampul
          </Text>

          {/* Jika ada gambar */}
          {coverImage ? (

            // Container preview gambar
            <View
              style={{
                position: "relative",
                marginTop: 4
              }}
            >

              {/* Preview gambar */}
              <Image
                source={{ uri: coverImage }}
                style={{
                  width: "100%",
                  height: 220,
                  borderRadius: 12,
                  resizeMode: "cover"
                }}
              />

              {/* Tombol hapus gambar */}
              <TouchableOpacity

                // Styling tombol
                style={styles.removeImageBtn}

                // Hapus gambar
                onPress={() => setCoverImage("")}

                // Disable saat loading
                disabled={loading}
              >

                {/* Icon X */}
                <X
                  color={colors.white()}
                  size={20}
                />

              </TouchableOpacity>

            </View>

          ) : (

            // Jika belum ada gambar
            <TouchableOpacity

              // Membuka kamera
              onPress={handleImagePick}

              // Styling tombol
              style={styles.cameraPickerBtn}

              // Disable saat loading
              disabled={loading}
            >

              {/* Icon kamera */}
              <Camera
                color="#9CA3AF"
                size={42}
              />

              {/* Text tombol */}
              <Text style={styles.cameraPickerText}>
                Ambil Foto Sampul
              </Text>

            </TouchableOpacity>
          )}

        </View>

        {/* Input deskripsi */}
        <View style={styles.inputGroup}>

          {/* Label */}
          <Text style={styles.label}>
            Sinopsis / Deskripsi
          </Text>

          {/* Textarea */}
          <TextInput

            // Gabungan style
            style={[
              styles.input,
              styles.textArea
            ]}

            // Placeholder
            placeholder="Tulis sinopsis singkat buku di sini..."

            // Value state
            value={deskripsi}

            // Update state
            onChangeText={setDeskripsi}

            // Multi line
            multiline={true}

            // Jumlah baris
            numberOfLines={4}

            // Disable saat loading
            editable={!loading}
          />

        </View>

        {/* Tombol simpan */}
        <TouchableOpacity

          // Styling tombol
          style={[
            styles.submitButton,
            {
              opacity: loading ? 0.7 : 1
            }
          ]}

          // Fungsi simpan data
          onPress={handleSaveData}

          // Disable saat loading
          disabled={loading}
        >

          {/* Jika loading */}
          {loading ? (

            // Spinner loading
            <ActivityIndicator
              color={colors.white()}
            />

          ) : (

            // Text tombol
            <Text style={styles.submitButtonText}>

              {/* Text dinamis */}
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

  // Tombol navigasi
  navButton: {
    padding: 4,
  },

  // Judul header
  headerTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
    color: colors.black(),
  },

  // Isi ScrollView
  scrollContent: {
    padding: 24,
  },

  // Group input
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

  // Style input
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

  // Textarea
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  // Tombol kamera
  cameraPickerBtn: {
    borderStyle: "dashed",
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    marginTop: 4,
  },

  // Text tombol kamera
  cameraPickerText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 10,
  },

  // Tombol hapus gambar
  removeImageBtn: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: "#EF4444",
    borderRadius: 20,
    padding: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },

  // Tombol submit
  submitButton: {
    backgroundColor: colors.green(),
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
    elevation: 3,
  },

  // Text tombol submit
  submitButtonText: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: colors.white(),
  },
});