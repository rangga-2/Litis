// Mengimpor React agar file ini bisa menggunakan komponen React
import React from "react";

// Mengimpor createStackNavigator untuk navigasi bertumpuk (pindah halaman)
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";

// Mengimpor createBottomTabNavigator untuk membuat menu tab bawah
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

// Mengimpor halaman Profile
import Profile from '../screens/Profile';

// =======================
// IMPORT ICON DARI LUCIDE
// =======================

// Mengimpor icon-icon dari lucide-react-native
import {

  // Icon Home
  Home as HomeIcon,

  // Icon Search
  Search as SearchIcon,

  // Icon Bookmark
  Bookmark as BookmarkIcon,

  // Icon User/Profile
  User as UserIcon,

} from "lucide-react-native";

// Membuat object navigator untuk Bottom Tab
const Tab = createBottomTabNavigator();

// Membuat object navigator untuk Stack Navigation
const Stack = createStackNavigator();

// =======================================
// FUNGSI UNTUK MENU TAB BAWAH
// =======================================

// Komponen utama untuk menu tab bawah
function MainApp() {

  // Return tampilan navigator tab
  return (

    // Navigator untuk menu tab bawah
    <Tab.Navigator

      // Pengaturan umum semua tab
      screenOptions={{

        // Menyembunyikan tab saat keyboard muncul
        tabBarHideOnKeyboard: true,

        // Warna icon/tab aktif
        tabBarActiveTintColor: "#08bb64",

        // Warna icon/tab tidak aktif
        tabBarInactiveTintColor: "#94A3B8",

        // Styling bagian tab bar
        tabBarStyle: {

          // Padding bawah tab
          paddingBottom: 10,

          // Padding atas tab
          paddingTop: 8,

          // Tinggi tab bar
          height: 65,

          // Warna background tab
          backgroundColor: "#FFFFFF",

          // Ketebalan border atas
          borderTopWidth: 1,

          // Warna border atas
          borderTopColor: "#F1F5F9",
        },

        // Styling label tab
        tabBarLabelStyle: {

          // Margin atas teks label
          marginTop: 2,

          // Ukuran font label
          fontSize: 10,

          // Font custom
          fontFamily: "Pjs-Medium",
        },
      }}
    >

      {/* ===================== */}
      {/* TAB HOME */}
      {/* ===================== */}

      <Tab.Screen

        // Nama route
        name="Home"

        // Komponen halaman
        component={Home}

        // Pengaturan halaman
        options={{

          // Nama label di tab bawah
          tabBarLabel: "Beranda",

          // Icon tab
          tabBarIcon: ({ color }) => (

            // Menampilkan icon Home
            <HomeIcon color={color} size={24} />
          ),

          // Menyembunyikan header bawaan
          headerShown: false,
        }}
      />

      {/* ===================== */}
      {/* TAB DISCOVER */}
      {/* ===================== */}

      <Tab.Screen

        // Nama route
        name="Discover"

        // Komponen halaman
        component={Discover}

        // Pengaturan halaman
        options={{

          // Label tab
          tabBarLabel: "Jelajahi",

          // Icon tab
          tabBarIcon: ({ color }) => (

            // Menampilkan icon Search
            <SearchIcon color={color} size={24} />
          ),

          // Menyembunyikan header
          headerShown: false,
        }}
      />

      {/* ===================== */}
      {/* TAB BOOKMARK */}
      {/* ===================== */}

      <Tab.Screen

        // Nama route
        name="Bookmark"

        // Komponen halaman
        component={Bookmark}

        // Pengaturan halaman
        options={{

          // Label tab
          tabBarLabel: "Tersimpan",

          // Icon tab
          tabBarIcon: ({ color }) => (

            // Menampilkan icon Bookmark
            <BookmarkIcon color={color} size={24} />
          ),

          // Menyembunyikan header
          headerShown: false,
        }}
      />

      {/* ===================== */}
      {/* TAB PROFILE */}
      {/* ===================== */}

      <Tab.Screen

        // Nama route
        name="Profile"

        // Komponen halaman
        component={Profile}

        // Pengaturan halaman
        options={{

          // Label tab
          tabBarLabel: "Profil",

          // Icon tab profile
          tabBarIcon: ({ color }) => (

            // Menampilkan icon User/Profile
            <UserIcon color={color} size={24} />
          ),

          // Menyembunyikan header
          headerShown: false,
        }}
      />

    </Tab.Navigator>
  );
}

// =======================================
// ROUTER UTAMA APP
// =======================================

// Komponen Router utama aplikasi
const Router = () => {

  // Return navigator utama
  return (

    // Stack Navigator untuk perpindahan halaman
    <Stack.Navigator

      // Pengaturan umum stack
      screenOptions={{

        // Animasi perpindahan halaman seperti iPhone
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >

      {/* ===================== */}
      {/* HALAMAN MAIN APP */}
      {/* ===================== */}

      <Stack.Screen

        // Nama route
        name="MainApp"

        // Komponen yang ditampilkan
        component={MainApp}

        // Pengaturan screen
        options={{

          // Menyembunyikan header
          headerShown: false
        }}
      />

      {/* ===================== */}
      {/* HALAMAN SEARCH */}
      {/* ===================== */}

      <Stack.Screen

        // Nama route
        name="SearchPage"

        // Komponen halaman Search
        component={Search}

        // Pengaturan halaman
        options={{

          // Menyembunyikan header
          headerShown: false
        }}
      />

      {/* ===================== */}
      {/* HALAMAN ADD BOOK */}
      {/* ===================== */}

      <Stack.Screen

        // Nama route
        name="AddBook"

        // Komponen halaman tambah buku
        component={AddBookForm}

        // Pengaturan halaman
        options={{

          // Menyembunyikan header
          headerShown: false
        }}
      />

      {/* ===================== */}
      {/* HALAMAN DETAIL BUKU */}
      {/* ===================== */}

      <Stack.Screen

        // Nama route
        name="DetailBuku"

        // Komponen halaman detail buku
        component={DetailBuku}

        // Pengaturan halaman
        options={{

          // Menyembunyikan header
          headerShown: false
        }}
      />

      {/* ===================== */}
      {/* HALAMAN NOTIFICATION */}
      {/* ===================== */}

      <Stack.Screen

        // Nama route
        name="Notification"

        // Komponen halaman notification
        component={Notification}

        // Pengaturan halaman
        options={{

          // Menyembunyikan header
          headerShown: false
        }}
      />

    </Stack.Navigator>
  );
};

// Export Router agar bisa dipakai di file lain
export default Router;