import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated 
} from "react-native";

const CounterApp = () => {
  const [count, setCount] = useState(0);
  const scaleAnim = useRef(new Animated.Value(1)).current; // for bounce animation
  const fadeAnim = useRef(new Animated.Value(1)).current;  // for fade animation

  // Trigger animation whenever count changes
  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [count, fadeAnim, scaleAnim]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to AGRLARK Counter App</Text>
      <Text style={styles.title}>Interactive Counter</Text>

      {/* Animated Counter */}
      <Animated.Text
        style={[
          styles.counter,
          { transform: [{ scale: scaleAnim }], opacity: fadeAnim },
        ]}
      >
        {count}
      </Animated.Text>

      {/* Custom Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#4CAF50" }]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>Increase</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#F44336" }]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>Decrease</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#2196F3" }]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CounterApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  heading: {
    fontSize: 22,
    marginBottom: 10,
    fontWeight: "800",
    color: "purple",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#444",
  },
  counter: {
    fontSize: 60,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#222",
  },
  buttonContainer: {
    width: "80%",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 4, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
