// import NavigationContainer dari react-navigation
// ini wajib dipakai agar navigasi antar halaman bisa berjalan
import { NavigationContainer } from "@react-navigation/native";

// import Router yang sudah dibuat
// Router berisi semua screen dan menu navigasi
import Router from "./src/navigation/Router";

// import data font custom dari folder assets/theme
// biasanya berisi nama file font seperti Plus Jakarta Sans
import { fontType } from "./assets/theme";

// import hook useFonts dari expo-font
// dipakai untuk load font sebelum app tampil
import { useFonts } from "expo-font";

// komponen utama aplikasi
export default function App() {
  
  // jalankan useFonts untuk memuat semua font
  // loaded = true jika font sudah siap dipakai
  const [loaded] = useFonts(fontType);

  // jika font belum selesai dimuat
  // jangan tampilkan isi aplikasi dulu
  if (!loaded) {
    return null;
  }

  // jika font sudah siap
  // tampilkan aplikasi
  return (

    // pembungkus utama navigasi
    <NavigationContainer>

      {/* panggil semua routing dari Router */}
      <Router />

    </NavigationContainer>
  );
}