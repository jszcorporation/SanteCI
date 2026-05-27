/* Page Splash */

import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Onboarding");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={[
          COLORS.primaryDark,
          COLORS.primary,
          COLORS.primaryLight,
        ]}
        style={styles.container}
      >
        {/* LOGO */}
        <View style={styles.iconBox}>
          <View style={styles.crossVertical} />
          <View style={styles.crossHorizontal} />

          <View style={styles.orangeCircle}>
            <View style={styles.whiteDot} />
          </View>
        </View>

        {/* TITLE */}
        <Text style={styles.title}>
          Santé<Text style={styles.orange}>CI</Text>
        </Text>

        <Text style={styles.appType}>
          PATIENT
        </Text>

        <Text style={styles.subtitle}>
          La santé connectée pour tous les Ivoiriens,{"\n"}
          partout en CI
        </Text>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  iconBox: {
    width: 160,
    height: 160,
    borderRadius: 42,
    backgroundColor: "#1A7A4C",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 35,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },

  crossVertical: {
    position: "absolute",
    width: 36,
    height: 105,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  crossHorizontal: {
    position: "absolute",
    width: 105,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  orangeCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.orange,
    justifyContent: "center",
    alignItems: "center",
  },

  whiteDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.white,
  },

  title: {
    fontSize: 44,
    fontWeight: "900",
    color: COLORS.white,
  },

  orange: {
    color: COLORS.orange,
  },

  appType: {
    marginTop: 8,
    fontSize: 13,
    color: "rgba(255,255,255,0.65)",
    letterSpacing: 3,
    textTransform: "uppercase",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 14,
    color: "rgba(255,255,255,0.75)",
    textAlign: "center",
    paddingHorizontal: 40,
    lineHeight: 24,
  },
});