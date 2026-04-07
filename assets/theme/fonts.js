// Import berbagai varian font Poppins dari expo google fonts
import {
  Poppins_200ExtraLight, // Font dengan ketebalan sangat tipis (Extra Light)
  Poppins_300Light,      // Font dengan ketebalan ringan (Light)
  Poppins_400Regular,    // Font normal (Regular)
  Poppins_500Medium,     // Font sedikit tebal (Medium)
  Poppins_600SemiBold,   // Font agak tebal (Semi Bold)
  Poppins_700Bold,       // Font tebal (Bold)
  Poppins_800ExtraBold,  // Font sangat tebal (Extra Bold)
} from '@expo-google-fonts/poppins';

// Object fontType untuk mapping nama font ke variannya
const fontType = {

  // Key adalah nama font yang akan dipanggil di style
  // Value adalah font yang sudah di-import dari expo
  'Poppins-ExtraLight': Poppins_200ExtraLight,

  // Font ringan
  'Poppins-Light': Poppins_300Light,

  // Font normal (paling sering dipakai)
  'Poppins-Regular': Poppins_400Regular,

  // Font medium (sedikit lebih tebal dari regular)
  'Poppins-Medium': Poppins_500Medium,

  // Font semi bold (untuk subjudul)
  'Poppins-SemiBold': Poppins_600SemiBold,

  // Font bold (untuk judul utama)
  'Poppins-Bold': Poppins_700Bold,

  // Font extra bold (untuk penekanan kuat)
  'Poppins-ExtraBold': Poppins_800ExtraBold,
};

// Export object fontType agar bisa digunakan di file lain
export default fontType;