// Mengimpor polyfill URL agar Supabase bisa berjalan normal di React Native
import 'react-native-url-polyfill/auto';

// Mengimpor AsyncStorage untuk menyimpan session/login secara lokal di HP
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mengimpor fungsi createClient dari Supabase
import { createClient } from '@supabase/supabase-js';

// URL project Supabase dari dashboard Supabase
const supabaseUrl =
  'https://iweimlsloflrnggwoiom.supabase.co';

// Anon/Public Key Supabase dari dashboard
// Key ini digunakan agar aplikasi bisa terhubung ke database Supabase
const supabaseAnonKey =
  'sb_publishable_LIUxqdd7dWFTmJ8C1Ebn7w_1ahjMuP3';

// Membuat koneksi/client Supabase
export const supabase = createClient(

  // URL project Supabase
  supabaseUrl,

  // Public API Key Supabase
  supabaseAnonKey,

  // Konfigurasi tambahan Supabase
  {

    // Pengaturan autentikasi/login
    auth: {

      // Menyimpan session/login ke AsyncStorage HP
      storage: AsyncStorage,

      // Refresh token otomatis jika session hampir habis
      autoRefreshToken: true,

      // Menyimpan session login agar user tidak logout saat app ditutup
      persistSession: true,

      // React Native tidak membutuhkan URL session seperti browser
      detectSessionInUrl: false,
    },
  }
);