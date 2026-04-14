import React from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  FlatList 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Bookmark, BookOpen, Star } from "lucide-react-native";

// Dummy data buku (Nanti bisa dipindahkan ke src/Data/books.js)
const dataBuku = [
  {
    id: "1",
    kategori: "FIKSI",
    judul: "Laskar Pelangi",
    halaman: "529 Hal",
    rating: "4.8",
    gambar: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    kategori: "SEJARAH",
    judul: "Sapiens: Riwayat Singkat Umat Manusia",
    halaman: "544 Hal",
    rating: "4.9",
    gambar: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "3",
    kategori: "PENGEMBANGAN DIRI",
    judul: "Atomic Habits",
    halaman: "320 Hal",
    rating: "4.9",
    gambar: "https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "4",
    kategori: "NOVEL",
    judul: "Bumi Manusia",
    halaman: "535 Hal",
    rating: "4.8",
    gambar: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=200&auto=format&fit=crop",
  },
];

const Discover = () => {
  // Komponen untuk merender setiap item buku di daftar
  const renderItemBuku = ({ item }) => (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.7}>
      <Image source={{ uri: item.gambar }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.kategoriText}>{item.kategori}</Text>
          <TouchableOpacity>
            <Bookmark size={20} color="#94A3B8" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.judulText} numberOfLines={2}>
          {item.judul}
        </Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <BookOpen size={14} color="#94A3B8" />
            <Text style={styles.statText}>{item.halaman}</Text>
          </View>
          <View style={styles.statItem}>
            <Star size={14} color="#94A3B8" />
            <Text style={styles.statText}>{item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Area Search Bar */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Search size={18} color="#64748B" />
          <TextInput 
            placeholder="Cari judul buku, penulis..." 
            style={styles.placeholder}
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      {/* Area List Buku */}
      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Jelajahi Buku</Text>
        
        <FlatList
          data={dataBuku}
          keyExtractor={(item) => item.id}
          renderItem={renderItemBuku}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  header: { 
    paddingHorizontal: 24, 
    paddingTop: 10, 
    paddingBottom: 15 
  },
  searchBar: { 
    flexDirection: "row", 
    paddingHorizontal: 15, 
    height: 45, 
    gap: 10,
    alignItems: "center", 
    backgroundColor: "#F8FAFC", 
    borderRadius: 25, 
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  placeholder: { 
    fontSize: 14, 
    fontFamily: "Pjs-Medium", 
    color: "#1E293B", 
    flex: 1 
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: { 
    fontSize: 18, 
    fontFamily: "Pjs-Bold", 
    color: "#0F172A", 
    marginBottom: 16 
  },
  cardItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: "#E2E8F0", 
  },
  cardContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  kategoriText: {
    fontSize: 10,
    fontFamily: "Pjs-Bold",
    color: "#0284C7", 
    letterSpacing: 0.5,
  },
  judulText: {
    fontSize: 16,
    fontFamily: "Pjs-Bold",
    color: "#1E293B",
    marginTop: 4,
    marginBottom: 8,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
    fontSize: 12,
    fontFamily: "Pjs-Medium",
    color: "#64748B",
  },
});