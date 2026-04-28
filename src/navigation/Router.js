import React from "react"; // import React

// import navigator stack dan animasi transisi
import {
  createStackNavigator,
  TransitionPresets,
} from "@react-navigation/stack";

// import navigator bottom tab
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// =======================
// IMPORT HALAMAN / SCREEN
// =======================

import Home from "../screens/Home"; // halaman beranda
import Discover from "../screens/Discover"; // halaman jelajahi
import Bookmark from "../screens/Bookmark"; // halaman bookmark
import Notification from "../screens/Notification"; // halaman notifikasi
import DetailBuku from "../screens/DetailBuku"; // halaman detail buku

// =======================
// IMPORT ICON
// =======================

import {
  Home as HomeIcon, // icon home
  Search, // icon pencarian
  Bookmark as BookmarkIcon, // icon bookmark
  Bell, // icon lonceng
} from "lucide-react-native";

// membuat navigator tab bawah
const Tab = createBottomTabNavigator();

// membuat navigator stack
const Stack = createStackNavigator();

// =======================================
// FUNGSI UNTUK MENU TAB BAWAH
// =======================================
function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={{
        // navbar hilang saat keyboard muncul
        tabBarHideOnKeyboard: true,

        // warna icon aktif
        tabBarActiveTintColor: "#0284C7",

        // warna icon tidak aktif
        tabBarInactiveTintColor: "#94A3B8",

        // style navbar bawah
        tabBarStyle: {
          paddingBottom: 10, // jarak bawah
          paddingTop: 8, // jarak atas
          height: 65, // tinggi navbar
          backgroundColor: "#FFFFFF", // warna putih
          borderTopWidth: 1, // garis atas
          borderTopColor: "#F1F5F9", // warna garis
        },

        // style tulisan tab
        tabBarLabelStyle: {
          marginTop: 2, // jarak teks dari icon
          fontSize: 10, // ukuran teks
          fontFamily: "Pjs-Medium", // font custom
        },
      }}
    >

      {/* ================= HOME ================= */}
      <Tab.Screen
        name="Home" // nama screen
        component={Home} // komponen halaman
        options={{
          tabBarLabel: "Beranda", // tulisan tab
          tabBarIcon: ({ color }) => (
            <HomeIcon color={color} size={24} />
          ), // icon
          headerShown: false, // header dimatikan
        }}
      />

      {/* ================= DISCOVER ================= */}
      <Tab.Screen
        name="Discover"
        component={Discover}
        options={{
          tabBarLabel: "Jelajahi",
          tabBarIcon: ({ color }) => (
            <Search color={color} size={24} />
          ),
          headerShown: false,
        }}
      />

      {/* ================= BOOKMARK ================= */}
      <Tab.Screen
        name="Bookmark"
        component={Bookmark}
        options={{
          tabBarLabel: "Tersimpan",
          tabBarIcon: ({ color }) => (
            <BookmarkIcon color={color} size={24} />
          ),
          headerShown: false,
        }}
      />

      {/* ================= NOTIFICATION ================= */}
      <Tab.Screen
        name="Notification"
        component={Notification}
        options={{
          tabBarLabel: "Notifikasi",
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
const Router = () => {
  return (
    <Stack.Navigator>

      {/* halaman utama berisi tab navigator */}
      <Stack.Screen
        name="MainApp"
        component={MainApp}
        options={{
          headerShown: false, // header dimatikan
        }}
      />

      {/* halaman detail buku */}
      <Stack.Screen
        name="DetailBuku"
        component={DetailBuku}
        options={{
          headerShown: false, // header dimatikan

          animationEnabled: true, // animasi aktif

          animationTypeForReplace: "pop", // animasi replace

          gestureEnabled: true, // swipe gesture aktif

          gestureDirection: "horizontal", // swipe kiri kanan

          // animasi slide dari kanan (seperti iPhone)
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
};

// export router agar dipakai App.js
export default Router;