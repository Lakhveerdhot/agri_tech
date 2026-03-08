import React, { useRef, useState } from "react";
import { View, Text, Image, Dimensions, StyleSheet, FlatList } from "react-native";

const { width } = Dimensions.get("window");

const sliderData = [
  { id: "1", image: require("../assets/images/crop1.png"), title: "Detect Diseases" },
  { id: "2", image: require("../assets/images/crop2.png"), title: "Track Growth" },
  { id: "3", image: require("../assets/images/crop3.png"), title: "Improve Yield" },
];


export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const onScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / (width * 0.8));
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        snapToInterval={width * 0.8}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        data={sliderData}
        keyExtractor={(item) => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
      />

      {/* Optional Pagination Dots */}
      <View style={styles.pagination}>
        {sliderData.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { opacity: i === currentIndex ? 1 : 0.3 },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", marginVertical: 20 },
  slide: {
    width: width * 0.8,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    marginHorizontal: 10,
  },
  image: { width: "100%", height: 120, resizeMode: "contain", marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "bold", color: "#4CAF50" },
  pagination: { flexDirection: "row", marginTop: 10 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
    marginHorizontal: 4,
  },
});