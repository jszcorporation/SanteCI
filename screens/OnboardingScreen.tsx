/* Page Onboarding */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: 1,
    icon: "👨‍⚕️",
    title: "Trouvez un médecin rapidement",
    subtitle:
      "Consultez des médecins partout en Côte d’Ivoire facilement.",
  },

  {
    id: 2,
    icon: "💬",
    title: "Consultation en ligne",
    subtitle:
      "Discutez avec un professionnel de santé sans vous déplacer.",
  },

  {
    id: 3,
    icon: "💊",
    title: "Ordonnances et suivi",
    subtitle:
      "Recevez vos ordonnances et suivez votre santé directement.",
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      navigation.replace("Login");
    }
  };

  return (
    <LinearGradient
      colors={[
        COLORS.primaryDark,
        COLORS.primary,
        COLORS.primaryLight,
      ]}
      style={styles.container}
    >
      <View style={styles.slide}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            {slides[current].icon}
          </Text>
        </View>

        <Text style={styles.title}>
          {slides[current].title}
        </Text>

        <Text style={styles.subtitle}>
          {slides[current].subtitle}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                current === index &&
                  styles.activeDot,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={nextSlide}
        >
          <Text style={styles.buttonText}>
            {current === slides.length - 1
              ? "Commencer"
              : "Suivant"}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 80,
  },

  slide: {
    alignItems: "center",
    paddingHorizontal: 30,
  },

  iconContainer: {
    width: 170,
    height: 170,
    borderRadius: 45,
    backgroundColor:
      "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
  },

  icon: {
    fontSize: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.white,
    textAlign: "center",
  },

  subtitle: {
    marginTop: 20,
    fontSize: 15,
    color: "rgba(255,255,255,0.75)",
    textAlign: "center",
    lineHeight: 24,
  },

  footer: {
    paddingHorizontal: 30,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor:
      "rgba(255,255,255,0.3)",
    marginHorizontal: 5,
  },

  activeDot: {
    width: 28,
    backgroundColor: COLORS.orange,
  },

  button: {
    backgroundColor: COLORS.white,
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primaryDark,
  },
});