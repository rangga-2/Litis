// Import komponen UI dari React Native
import { ScrollView, View, StyleSheet, Text, ImageBackground, Image } from "react-native";

// Import warna dari file theme
import { colors } from "../../assets/theme";

// Import icon yang digunakan
import { BookOpen, User, Star, Bookmark } from "lucide-react-native";

// Komponen ListBook menerima props styles dari parent (App.js)
export default function ListBook({ styles }) {

  // Return tampilan komponen
  return (

    // Scroll utama (vertical)
    <ScrollView>

      {/* Container utama list */}
      <View style={styles.listBlog}>
        
        {/* ================= SCROLL BUKU POPULER ================= */}

        {/* Scroll horizontal */}
        <ScrollView
          showsHorizontalScrollIndicator={false} // Hilangkan scrollbar
          horizontal // Aktifkan scroll horizontal
          contentContainerStyle={{ gap: 15 }} // Jarak antar item
        >

          {/* ===== ITEM 1 ===== */}

          {/* Card item pertama */}
          <View style={{ ...itemHorizontal.cardItem, marginLeft: 24 }}>

            {/* Background gambar */}
            <ImageBackground
              style={itemHorizontal.cardImage} // Style ukuran gambar
              resizeMode="cover" // Menyesuaikan gambar
              imageStyle={{ borderRadius: 15 }} // Membulatkan sudut gambar
              source={{ uri: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80" }} // URL gambar
            >

              {/* Container isi card */}
              <View style={itemHorizontal.cardContent}>

                {/* Informasi buku */}
                <View style={itemHorizontal.cardInfo}>

                  {/* Judul buku */}
                  <Text style={itemHorizontal.cardTitle}>The Art of Design</Text>

                  {/* Kategori dan jumlah halaman */}
                  <Text style={itemHorizontal.cardText}>Education • 320 Hal</Text>
                </View>

                {/* Container icon */}
                <View>

                  {/* Background icon */}
                  <View style={itemHorizontal.cardIcon}>

                    {/* Icon buku */}
                    <BookOpen color={colors.white()} size={20} />
                  </View>
                </View>

              </View>
            </ImageBackground>
          </View>

          {/* ===== ITEM 2 ===== */}

          {/* Card item kedua */}
          <View style={itemHorizontal.cardItem}>

            <ImageBackground
              style={itemHorizontal.cardImage}
              resizeMode="cover"
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80" }}
            >

              <View style={itemHorizontal.cardContent}>

                <View style={itemHorizontal.cardInfo}>
                  <Text style={itemHorizontal.cardTitle}>Classic Literature</Text>
                  <Text style={itemHorizontal.cardText}>Fiction • 450 Hal</Text>
                </View>

                <View>
                  <View style={itemHorizontal.cardIcon}>
                    <BookOpen color={colors.white()} size={20} />
                  </View>
                </View>

              </View>
            </ImageBackground>
          </View>

          {/* ===== ITEM 3 ===== */}

          {/* Card item ketiga */}
          <View style={{ ...itemHorizontal.cardItem, marginRight: 24 }}>

            <ImageBackground
              style={itemHorizontal.cardImage}
              resizeMode="cover"
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=800&q=80" }}
            >

              <View style={itemHorizontal.cardContent}>

                <View style={itemHorizontal.cardInfo}>
                  <Text style={itemHorizontal.cardTitle}>Modern History</Text>
                  <Text style={itemHorizontal.cardText}>Education • 280 Hal</Text>
                </View>

                <View>
                  <View style={itemHorizontal.cardIcon}>
                    <BookOpen color={colors.white()} size={20} />
                  </View>
                </View>

              </View>
            </ImageBackground>
          </View>

        </ScrollView>

        {/* ================= LIST REKOMENDASI ================= */}

        {/* Container list vertical */}
        <View style={itemVertical.listCard}>

          {/* Judul section */}
          <Text style={{ fontFamily: 'Pjs-Bold', fontSize: 18, color: colors.black(), marginBottom: 10 }}>
            Rekomendasi Untuk Kamu
          </Text>
          
          {/* ===== BUKU 1 ===== */}

          {/* Card buku */}
          <View style={itemVertical.cardItem}>
            
            {/* Gambar cover buku */}
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80" }}
            />

            {/* Konten teks */}
            <View style={itemVertical.cardContent}>

              {/* Baris atas (judul + bookmark) */}
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

                {/* Container teks */}
                <View style={{ gap: 5, width: "70%" }}>

                  {/* Kategori buku */}
                  <Text style={itemVertical.cardCategory}>TEKNOLOGI</Text>

                  {/* Judul buku */}
                  <Text style={itemVertical.cardTitle}>Belajar Machine Learning</Text>
                </View>

                {/* Icon bookmark */}
                <Bookmark color={colors.green(0.6)} size={20} />
              </View>

              {/* Info penulis dan rating */}
              <View style={itemVertical.cardInfo}>

                {/* Icon user */}
                <User size={14} color={colors.grey(0.6)} />

                {/* Nama penulis */}
                <Text style={itemVertical.cardText}>Rangga Desta</Text>

                {/* Icon rating */}
                <Star size={14} color="#FFD700" style={{marginLeft: 10}} />

                {/* Nilai rating */}
                <Text style={itemVertical.cardText}>4.8/5.0</Text>
              </View>

            </View>
          </View>

          {/* ===== BUKU 2 ===== */}

          <View style={itemVertical.cardItem}>

            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80" }}
            />

            <View style={itemVertical.cardContent}>

              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

                <View style={{ gap: 5, width: "70%" }}>
                  <Text style={itemVertical.cardCategory}>FIKSI</Text>
                  <Text style={itemVertical.cardTitle}>Misteri Kota Tua</Text>
                </View>

                <Bookmark color={colors.green(0.6)} size={20} />
              </View>

              <View style={itemVertical.cardInfo}>
                <User size={14} color={colors.grey(0.6)} />
                <Text style={itemVertical.cardText}>Pratama Putra</Text>

                <Star size={14} color="#FFD700" style={{marginLeft: 10}} />
                <Text style={itemVertical.cardText}>4.5/5.0</Text>
              </View>

            </View>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

// ================= STYLE HORIZONTAL (BUKU POPULER) =================
const itemHorizontal = StyleSheet.create({

  // Card utama (container)
  cardItem: {
    width: 300, // Lebar card
  },

  // Gambar background
  cardImage: {
    width: "100%", // Full lebar
    height: 180, // Tinggi gambar
    borderRadius: 15, // Sudut melengkung
  },

  // Container isi card
  cardContent: {
    flexDirection: "row", // Susun horizontal
    justifyContent: "space-between", // Kiri kanan
    padding: 20, // Padding dalam
    height: "100%", // Full tinggi
    backgroundColor: "rgba(0,0,0,0.35)", // Overlay gelap
    borderRadius: 15, // Rounded
  },

  // Info teks (judul + kategori)
  cardInfo: {
    justifyContent: "flex-end", // Rata bawah
    gap: 4, // Jarak antar teks
    maxWidth: "75%", // Biar tidak terlalu panjang
  },

  // Judul buku
  cardTitle: {
    fontFamily: "Poppins-Bold", // ⚠️ sesuaikan font kamu
    fontSize: 20,
    color: colors.white(), // Warna putih
  },

  // Text kecil (kategori)
  cardText: {
    fontSize: 13,
    color: colors.white(0.8),
    fontFamily: "Poppins-Medium",
  },

  // Icon container
  cardIcon: {
    backgroundColor: colors.white(0.2), // Transparan
    padding: 10,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto", // Taruh di bawah
    borderWidth: 1,
    borderColor: colors.white(0.3),
  },
});


// ================= STYLE VERTICAL (REKOMENDASI) =================
const itemVertical = StyleSheet.create({

  // Container list
  listCard: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    gap: 15,
  },

  // Card item
  cardItem: {
    backgroundColor: colors.white(),
    flexDirection: "row",
    borderRadius: 12,
    padding: 12,

    // Shadow (biar ada efek naik)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  // Kategori buku
  cardCategory: {
    color: colors.green(),
    fontSize: 10,
    fontFamily: "Poppins-SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  // Judul buku
  cardTitle: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    marginTop: 2,
  },

  // Text kecil (penulis, rating)
  cardText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.6),
  },

  // Gambar buku
  cardImage: {
    width: 70,
    height: 100,
    borderRadius: 8,
    resizeMode: "cover",
  },

  // Info (icon + text)
  cardInfo: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },

  // Container teks kanan
  cardContent: {
    justifyContent: "center",
    paddingLeft: 15,
    flex: 1,
  },
});