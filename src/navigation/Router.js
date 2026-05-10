// Mengimpor React agar bisa menggunakan komponen React
import React from "react";

// Mengimpor createStackNavigator untuk navigasi bertumpuk (stack)
// dan TransitionPresets untuk animasi perpindahan halaman
import {
  createStackNavigator,
  TransitionPresets,
} from "@react-navigation/stack";

// Mengimpor createBottomTabNavigator
// untuk membuat navigasi tab di bagian bawah aplikasi
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// =======================
// IMPORT HALAMAN / SCREEN
// =======================

// Mengimpor halaman Home
import Home from "../screens/Home";

// Mengimpor halaman Discover
import Discover from "../screens/Discover";

// Mengimpor halaman Bookmark
import Bookmark from "../screens/Bookmark";

// Mengimpor halaman Notification
import Notification from "../screens/Notification";

// Mengimpor halaman Detail Buku
import DetailBuku from "../screens/DetailBuku";

// Mengimpor halaman Search
import Search from "../screens/Search";

// Mengimpor halaman form tambah buku
import AddBookForm from "../screens/AddBookForm";

// =======================
// IMPORT ICON
// =======================

// Mengimpor icon dari library lucide-react-native
import {
  Home as HomeIcon, // Icon rumah
  Search as SearchIcon, // Icon pencarian
  Bookmark as BookmarkIcon, // Icon bookmark
  Bell, // Icon lonceng
} from "lucide-react-native";

// Membuat object navigator untuk Bottom Tab
const Tab = createBottomTabNavigator();

// Membuat object navigator untuk Stack
const Stack = createStackNavigator();

// =======================================
// FUNGSI UNTUK MENU TAB BAWAH
// =======================================

// Komponen MainApp berisi navigasi tab bawah
function MainApp() {
  return (
    // Navigator tab bawah
    <Tab.Navigator
      // Pengaturan tampilan default semua tab
      screenOptions={{
        // Menyembunyikan tab saat keyboard muncul
        tabBarHideOnKeyboard: true,

        // Warna icon/tab yang aktif
        tabBarActiveTintColor: "#0284C7",

        // Warna icon/tab yang tidak aktif
        tabBarInactiveTintColor: "#94A3B8",

        // Style untuk tab bar
        tabBarStyle: {
          paddingBottom: 10, // Jarak bawah isi tab
          paddingTop: 8, // Jarak atas isi tab
          height: 65, // Tinggi tab bar
          backgroundColor: "#FFFFFF", // Warna background
          borderTopWidth: 1, // Ketebalan garis atas
          borderTopColor: "#F1F5F9", // Warna garis atas
        },

        // Style untuk tulisan label tab
        tabBarLabelStyle: {
          marginTop: 2, // Jarak atas tulisan
          fontSize: 10, // Ukuran font
          fontFamily: "Pjs-Medium", // Jenis font
        },
      }}
    >

      {/* ================= TAB HOME ================= */}
      <Tab.Screen
        // Nama route/tab
        name="Home"

        // Komponen yang ditampilkan
        component={Home}

        // Opsi tampilan tab
        options={{
          // Nama label di bawah icon
          tabBarLabel: "Beranda",

          // Icon tab
          tabBarIcon: ({ color }) => (
            <HomeIcon color={color} size={24} />
          ),

          // Menyembunyikan header bawaan
          headerShown: false,
        }}
      />

      {/* ================= TAB DISCOVER ================= */}
      <Tab.Screen
        name="Discover"
        component={Discover}
        options={{
          tabBarLabel: "Jelajahi",

          // Menampilkan icon search
          tabBarIcon: ({ color }) => (
            <SearchIcon color={color} size={24} />
          ),

          headerShown: false,
        }}
      />

      {/* ================= TAB BOOKMARK ================= */}
      <Tab.Screen
        name="Bookmark"
        component={Bookmark}
        options={{
          tabBarLabel: "Tersimpan",

          // Menampilkan icon bookmark
          tabBarIcon: ({ color }) => (
            <BookmarkIcon color={color} size={24} />
          ),

          headerShown: false,
        }}
      />

      {/* ================= TAB NOTIFICATION ================= */}
      <Tab.Screen
        // Nama route untuk notification
        name="NotificationTab"

        // Komponen notification
        component={Notification}

        options={{
          tabBarLabel: "Notifikasi",

          // Menampilkan icon lonceng
          tabBarIcon: ({ color }) => (
            <Bell color={color} size={24} />
          ),

          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

// =======================================
// ROUTER UTAMA APP
// =======================================

// Komponen Router sebagai pusat navigasi aplikasi
const Router = () => {
  return (
    // Stack navigator utama
    <Stack.Navigator
      // Pengaturan default semua halaman
      screenOptions={{
        // Menggunakan animasi slide dari kanan seperti iPhone
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >

      {/* ================= HALAMAN UTAMA ================= */}
      <Stack.Screen
        // Nama route
        name="MainApp"

        // Komponen yang dipanggil
        component={MainApp}

        // Menyembunyikan header
        options={{ headerShown: false }}
      />

      {/* ================= HALAMAN SEARCH ================= */}
      <Stack.Screen
        // Nama route pencarian
        name="SearchPage"

        // Komponen halaman search
        component={Search}

        options={{
          headerShown: false,
        }}
      />

      {/* ================= HALAMAN TAMBAH BUKU ================= */}
      <Stack.Screen
        // Nama route tambah buku
        name="AddBook"

        // Komponen form tambah buku
        component={AddBookForm}

        options={{
          headerShown: false,
        }}
      />

      {/* ================= HALAMAN DETAIL BUKU ================= */}
      <Stack.Screen
        // Nama route detail buku
        name="DetailBuku"

        // Komponen detail buku
        component={DetailBuku}

        options={{
          headerShown: false,
        }}
      />

      {/* ================= HALAMAN NOTIFICATION ================= */}
      <Stack.Screen
        // Route notification dari luar tab
        name="Notification"

        // Komponen notification
        component={Notification}

        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

// Mengekspor Router agar bisa digunakan di file lain
export default Router;