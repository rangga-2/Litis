// Object colors berisi kumpulan fungsi untuk menghasilkan warna dengan opacity
const colors = {

  // Warna abu-abu (grey)
  // opacity default = 1 (tidak transparan)
  grey: (opacity = 1) => `rgba(109, 125, 154, ${opacity})`,

  // Warna hijau utama (Sage Green)
  // Digunakan sebagai warna primary untuk tema Litis
  green: (opacity = 1) => `rgba(94, 140, 113, ${opacity})`,

  // Warna putih (white)
  // Umumnya untuk background atau teks terang
  white: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,

  // Warna hitam (black)
  // Digunakan untuk teks utama atau elemen penting
  black: (opacity = 1) => `rgba(34, 34, 34, ${opacity})`,

  // Warna hitam untuk dark mode
  // Lebih soft agar tidak terlalu kontras di mata
  darkModeBlack: (opacity = 1) => `rgba(27, 27, 27, ${opacity})`,

  // Warna hijau untuk dark mode
  // Dibuat lebih terang agar tetap terlihat di background gelap
  darkModeGreen: (opacity = 1) => `rgba(146, 186, 160, ${opacity})`,
}

// Export supaya bisa dipakai di file lain
export default colors;