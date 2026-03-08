import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import BottomNavBar from "./BottomNavBar";
import MarketScreen from "../screens/MarketScreen";
import ScanScreen from "../screens/ScanScreen";
import ShopScreen from "../screens/ShopScreen";
const Stack = createNativeStackNavigator();

const Navigation: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const renderScreen = () => {
    switch (activeTab) {
      case "Home":
        return <HomeScreen />;
      case "Scan":
        return <ScanScreen />;
      case "Market":
        return <MarketScreen />;
      case "Shop":
        return <ShopScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        {renderScreen()}
        <BottomNavBar active={activeTab} onPress={setActiveTab} />
      </NavigationContainer>
    </View>
  );
};

export default Navigation;
