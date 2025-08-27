import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const CarouselComponent = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const data = [
    { id: "1", title: "Image 1", img: "https://picsum.photos/800/400?random=1" },
    { id: "2", title: "Image 2", img: "https://picsum.photos/800/400?random=2" },
    { id: "3", title: "Image 3", img: "https://picsum.photos/800/400?random=3" },
  ];

  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={width}
        height={250}
        autoPlay={false}
        data={data}
        scrollAnimationDuration={1000}
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={{ uri: item.img }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => setActiveIndex((prev) => (prev + 1) % data.length)}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => alert(`Viewing: ${data[activeIndex].title}`)}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CarouselComponent;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", marginTop: 30 },
  slide: { backgroundColor: "#fff", borderRadius: 12, height: 250, padding: 10, alignItems: "center" },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { marginTop: 10, fontSize: 16, fontWeight: "bold", textAlign: "center" },
  buttonRow: { flexDirection: "row", marginTop: 20 },
  button: { backgroundColor: "#007bff", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8, marginHorizontal: 10 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
