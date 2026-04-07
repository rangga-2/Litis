// Import object colors dari file colors.js
// Berisi kumpulan fungsi warna yang sudah dibuat sebelumnya
import colors from "./colors";

// Import object fontType dari file fonts.js
// Berisi mapping berbagai jenis font Poppins
import fontType from "./fonts";

// Export kedua object (colors dan fontType)
// Agar bisa di-import sekaligus di file lain
export { colors, fontType };