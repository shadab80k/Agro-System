import { Text, View, StyleSheet, Image } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";

const EXPO_PUBLIC_BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

export default function Index() {
  console.log(EXPO_PUBLIC_BACKEND_URL, "EXPO_PUBLIC_BACKEND_URL");

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/language-select');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>AgroAI</Text>
      <Text style={styles.subText}>Field Intelligence</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A1628",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#4ADE80",
    marginBottom: 8,
  },
  subText: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.8,
  },
});
