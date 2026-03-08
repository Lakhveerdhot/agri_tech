import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import FlatCards from "../components/FlatCards";
import Slider from "../components/SliderImage";

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.logo}>AgriTech</Text>
      <Text style={styles.subtitle}>AI Plant Disease Detection</Text>

      {/* Crop Section */}
      <Text style={styles.sectionTitle}>Supported Crops</Text>
      <FlatCards />
       <Slider/>
      {/* Scan Button */}
      <TouchableOpacity style={styles.scanButton}>
        <Text style={styles.scanText}>📷 Scan Plant Leaf</Text>
      </TouchableOpacity>

      {/* Tips Section */}
      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>🌾 Farming Tip</Text>
        <Text style={styles.tipsText}>
          Water crops early morning to reduce evaporation and improve soil moisture.
        </Text>
      </View>

    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7F6",
    paddingTop: 40,
  },

  logo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E7D32",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  scanButton: {
    backgroundColor: "#4CAF50",
    margin: 20,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    elevation: 5,
  },

  scanText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  tipsCard: {
    backgroundColor: "white",
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },

  tipsTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
  },

  tipsText: {
    color: "#555",
  }

});