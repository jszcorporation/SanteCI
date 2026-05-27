/* Page Paiement Réussi */

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

export default function PaymentSuccessScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.checkBox}>
        <Text style={styles.check}>✓</Text>
      </View>

      <Text style={styles.title}>Paiement réussi</Text>

      <Text style={styles.subtitle}>
        Votre rendez-vous a été confirmé avec succès.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Résumé</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Statut</Text>
          <Text style={styles.value}>Confirmé</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Consultation</Text>
          <Text style={styles.value}>Vidéo</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Paiement</Text>
          <Text style={styles.value}>5 500 FCFA</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Home")}
      >
        <Text style={styles.buttonText}>Retour à l’accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  checkBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  check: {
    color: COLORS.white,
    fontSize: 70,
    fontWeight: "bold",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.gray,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },

  card: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 22,
    marginBottom: 30,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  label: {
    color: COLORS.gray,
  },

  value: {
    color: COLORS.primary,
    fontWeight: "bold",
  },

  button: {
    width: "100%",
    height: 60,
    borderRadius: 20,
    backgroundColor: COLORS.orange,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});