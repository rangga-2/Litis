import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell } from "lucide-react-native";

// Mengimpor komponen kartu notifikasi (Sudah diperbaiki menggunakan 'from')
import ItemNotification from "../components/ItemNotification";
import { NotificationData } from "../Data/notificationdata"; // Pastikan huruf D pada folder Data sesuai dengan struktur Anda

const Notification = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifikasi</Text>
        <Bell color="#0F172A" size={24} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {NotificationData.map((item, index) => (
            <ItemNotification item={item} key={index} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Notification;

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
  listContainer: { 
    paddingHorizontal: 24, 
    paddingVertical: 15 
  },
});