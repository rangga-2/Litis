// ==============================
// IMPORT REACT DAN HOOK
// ==============================

// Mengimpor React
import React, {

  // useRef digunakan untuk menyimpan value tetap
  // tanpa menyebabkan re-render
  useRef,

  // useEffect digunakan untuk menjalankan kode
  // saat komponen pertama kali dibuka
  useEffect

} from "react";

// ==============================
// IMPORT KOMPONEN REACT NATIVE
// ==============================

import {

  // Untuk membuat style
  StyleSheet,

  // Container/layout
  View,

  // Input text
  TextInput,

  // Untuk membuat animasi
  Animated,

  // Tombol yang bisa ditekan
  Pressable

} from "react-native";

// ==============================
// IMPORT ICON
// ==============================

import {

  // Icon search
  Search,

  // Icon panah kembali
  ArrowLeft,

  // Icon X / hapus
  X

} from "lucide-react-native";

// ==============================
// IMPORT NAVIGATION
// ==============================

// Hook navigasi React Navigation
import {
  useNavigation
} from "@react-navigation/native";

// ==============================
// KOMPONEN SEARCH BAR
// ==============================

// Komponen menerima props:
// searchPhrase = isi text pencarian
// setSearchPhrase = fungsi mengubah text
const SearchBar = ({
  searchPhrase,
  setSearchPhrase
}) => {

  // Mengambil object navigation
  const navigation = useNavigation();

  // ==============================
  // ANIMASI
  // ==============================

  // Membuat nilai animasi awal = 0
  const animation =
    useRef(
      new Animated.Value(0)
    ).current;

  // ==============================
  // USE EFFECT
  // ==============================

  // Menjalankan animasi saat komponen dibuka
  useEffect(() => {

    // Membuat animasi timing
    Animated.timing(

      // Target animasi
      animation,

      {

        // Nilai akhir animasi
        toValue: 1,

        // Durasi animasi
        duration: 400,

        // false karena animasi layout
        useNativeDriver: false,
      }

      // Menjalankan animasi
    ).start();

    // [] artinya hanya dijalankan sekali
  }, []);

  // ==============================
  // UI SEARCH BAR
  // ==============================

  return (

    // Container utama animasi
    <Animated.View

      // Menggabungkan style
      style={[

        // Style container
        styles.container,

        {

          // Gap antar tombol dan search
          gap: animation.interpolate({

            // Range input animasi
            inputRange: [0, 1],

            // Range output gap
            outputRange: [0, 12],
          }),
        },
      ]}
    >

      {/* ================= BUTTON BACK ================= */}

      <Animated.View

        // Style animasi tombol back
        style={{

          // Transform animasi
          transform: [

            {
              // Scale animasi
              scale: animation.interpolate({

                // Nilai input
                inputRange: [0, 0.8, 1],

                // Nilai output scale
                outputRange: [0, 1.2, 1],
              }),
            },
          ],
        }}
      >

        {/* Tombol back */}
        <Pressable

          // Saat ditekan kembali ke halaman sebelumnya
          onPress={() => navigation.goBack()}

          // Efek opacity saat ditekan
          style={({ pressed }) => ({
            opacity: pressed ? 0.6 : 1
          })}
        >

          {/* Icon panah kiri */}
          <ArrowLeft
            color="#64748B"
            size={24}
          />
        </Pressable>
      </Animated.View>

      {/* ================= SEARCH BOX ================= */}

      <View style={styles.bar}>

        {/* Icon search */}
        <Search

          // Ukuran icon
          size={18}

          // Jika ada text warnanya gelap
          // jika kosong warnanya abu
          color={
            searchPhrase
              ? "#1E293B"
              : "#64748B"
          }
        />

        {/* ================= INPUT TEXT ================= */}

        <TextInput

          // Style input
          style={styles.textinput}

          // Placeholder input
          placeholder="Cari judul buku, penulis..."

          // Warna placeholder
          placeholderTextColor="#94A3B8"

          // Value input
          value={searchPhrase}

          // Saat text berubah
          onChangeText={setSearchPhrase}

          // Menghapus border bawaan
          borderWidth={0}

          // Menghapus garis bawah Android
          underlineColorAndroid="transparent"

          // Mematikan auto correct
          autoCorrect={false}

          // Keyboard langsung muncul
          autoFocus={true}
        />

        {/* ================= BUTTON CLEAR ================= */}

        {/* Tombol X hanya muncul jika ada isi */}
        {searchPhrase !== "" && (

          <Pressable

            // Saat ditekan input dikosongkan
            onPress={() =>
              setSearchPhrase("")
            }

            // Efek opacity
            style={({ pressed }) => ({
              opacity: pressed ? 0.6 : 1
            })}
          >

            {/* Icon X */}
            <X
              size={18}
              color="#1E293B"
            />
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
};

// Export komponen SearchBar
export default SearchBar;

// ==============================
// STYLE
// ==============================

const styles = StyleSheet.create({

  // ==========================
  // CONTAINER UTAMA
  // ==========================

  container: {

    // Layout horizontal
    flexDirection: "row",

    // Posisi item mulai dari kiri
    justifyContent: "flex-start",

    // Posisi item tengah vertikal
    alignItems: "center",
  },

  // ==========================
  // SEARCH BOX
  // ==========================

  bar: {

    // Layout horizontal
    flexDirection: "row",

    // Padding dalam box
    padding: 10,

    // Jarak antar item
    gap: 10,

    // Posisi item tengah
    alignItems: "center",

    // Background abu terang
    backgroundColor: "#F8FAFC",

    // Membulatkan sudut
    borderRadius: 10,

    // Lebar penuh
    flex: 1,

    // Border tipis
    borderWidth: 1,

    // Warna border
    borderColor: "#E2E8F0",
  },

  // ==========================
  // INPUT TEXT
  // ==========================

  textinput: {

    // Ukuran text
    fontSize: 14,

    // Font custom
    fontFamily: "Pjs-Medium",

    // Warna text
    color: "#1E293B",

    // Tinggi baris
    lineHeight: 18,

    // Menghapus padding default Android
    padding: 0,

    // Lebar penuh
    flex: 1,
  },
});