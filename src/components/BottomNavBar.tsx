import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Home, Camera, ShoppingCart, Store } from "lucide-react-native";

type BottomNavBarProps = {
  active: string;
  onPress: (tabName: string) => void;
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ active, onPress }) => {
  const buttons: { name: string; Icon: React.FC<{ color: string; size: number }> }[] = [
    { name: "Home", Icon: Home },
    { name: "Scan", Icon: Camera },
    { name: "Market", Icon: ShoppingCart },
    { name: "Shop", Icon: Store },
  ];

  return (
    <View style={styles.container}>
      {buttons.map(({ name, Icon }) => {
        const color = active === name ? "#4CAF50" : "#555";
        return (
          <TouchableOpacity
            key={name}
            style={styles.button}
            onPress={() => onPress(name)}
          >
            <Icon color={color} size={24} />
            <Text style={[styles.label, { color }]}>{name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNavBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 60,
    backgroundColor: "#fff",
    elevation: 5,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    justifyContent: "space-around",
    alignItems: "center",
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    marginTop: 2,
  },
});