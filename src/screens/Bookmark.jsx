import React from "react";
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from "react-native";
// Menggunakan alias 'BookmarkIcon' agar tidak bentrok dengan nama komponen
import { Bookmark as BookmarkIcon, BookOpen, Star } from "lucide-react-native"; 
import { SafeAreaView } from "react-native-safe-area-context";

// Data dummy untuk buku yang sudah disimpan (2 buku seperti di gambar)
const bukuTersimpan = [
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
  }
];

const Bookmark = () => {
  // Komponen untuk merender desain kartu buku
  const renderItemBuku = ({ item }) => (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.7}>
      <Image source={{ uri: item.gambar }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.kategoriText}>{item.kategori}</Text>
          <TouchableOpacity>
            {/* Ikon bookmark diberi warna solid (fill) untuk menandakan ini sudah 'disimpan' */}
            <BookmarkIcon size={20} color="#0284C7" fill="#0284C7" />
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
      {/* Header Halaman */}
      <View style={styles.header}>
        <Text style={styles.title}>Buku Tersimpan</Text>
        <BookmarkIcon color="#0F172A" size={24} />
      </View>
      
      {/* Daftar Buku (Menggantikan ScrollView dan Teks Kosong) */}
      <View style={styles.contentContainer}>
        <FlatList
          data={bukuTersimpan}
          keyExtractor={(item) => item.id}
          renderItem={renderItemBuku}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Bookmark;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFFFFF" 
  },
  header: { 
    paddingHorizontal: 24, 
    justifyContent: "space-between", 
    flexDirection: "row", 
    alignItems: "center", 
    height: 52 
  },
  title: { 
    fontSize: 20, 
    fontFamily: "Pjs-ExtraBold", 
    color: "#0F172A" 
  },
  contentContainer: { 
    flex: 1,
    paddingHorizontal: 24, 
    paddingTop: 15 
  },
  // Style Kartu Buku (Sama dengan halaman Discover agar konsisten)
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