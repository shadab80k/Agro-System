import { Text, View, StyleSheet, Dimensions } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";
import Animated, { FadeIn, FadeInDown, ZoomIn } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/language-select');
    }, 2800); // Slightly longer to let animations finish
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A1628', '#112540', '#0A1628']}
        style={StyleSheet.absoluteFill}
      />
      
      <Animated.View 
        entering={ZoomIn.duration(1000).springify()}
        style={styles.iconContainer}
      >
        <Ionicons name="leaf" size={70} color="#4ADE80" />
      </Animated.View>

      <Animated.Text 
        entering={FadeInDown.delay(300).duration(800).springify()}
        style={styles.logoText}
      >
        AgroAI
      </Animated.Text>
      
      <Animated.Text 
        entering={FadeInDown.delay(600).duration(800).springify()}
        style={styles.subText}
      >
        Field Intelligence
      </Animated.Text>

      <Animated.View
         entering={FadeIn.delay(1200).duration(1000)}
         style={styles.footer}
      >
        <Text style={styles.footerText}>EMPOWERING AGRICULTURE</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0A1628",
  },
  iconContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(74, 222, 128, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.2)',
    shadowColor: "#4ADE80",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: 52,
    fontWeight: "900",
    color: "#4ADE80",
    marginBottom: 8,
    letterSpacing: 1.5,
  },
  subText: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.85,
    letterSpacing: 3,
    fontWeight: "600",
    textTransform: 'uppercase',
  },
  footer: {
    position: 'absolute',
    bottom: 60,
  },
  footerText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "500",
  }
});
