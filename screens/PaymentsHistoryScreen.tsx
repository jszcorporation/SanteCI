/* Page Historique Paiements */

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  Ionicons,
  FontAwesome5,
} from "@expo/vector-icons";

import { COLORS } from "../constants/colors";

export default function PaymentsHistoryScreen() {
  const payments = [
    {
      id: 1,
      doctor: "Dr. Yao Kouassi",
      amount: "15 000 FCFA",
      date: "12 Mai 2026",
      status: "Payé",
    },
    {
      id: 2,
      doctor: "Dr. Koné Mariam",
      amount: "10 000 FCFA",
      date: "08 Mai 2026",
      status: "Payé",
    },
    {
      id: 3,
      doctor: "Dr. Aka Jean",
      amount: "20 000 FCFA",
      date: "02 Mai 2026",
      status: "Payé",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Historique Paiements
        </Text>

        <Text style={styles.subtitle}>
          Retrouvez tous vos paiements
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {payments.map((item) => (
          <View
            key={item.id}
            style={styles.card}
          >
            <View style={styles.topRow}>
              <View style={styles.iconBox}>
                <FontAwesome5
                  name="credit-card"
                  size={20}
                  color={COLORS.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.doctor}>
                  {item.doctor}
                </Text>

                <Text style={styles.date}>
                  {item.date}
                </Text>
              </View>

              <Ionicons
                name="checkmark-circle"
                size={26}
                color="#22C55E"
              />
            </View>

            <View style={styles.bottomRow}>
              <Text style={styles.amount}>
                {item.amount}
              </Text>

              <View style={styles.statusBox}>
                <Text style={styles.status}>
                  {item.status}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F5",
    paddingTop: 20,
    paddingHorizontal: 20,
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.gray,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  doctor: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.black,
  },

  date: {
    marginTop: 5,
    color: COLORS.gray,
    fontSize: 13,
  },

  bottomRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  statusBox: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
  },

  status: {
    color: "#16A34A",
    fontWeight: "700",
    fontSize: 12,
  },
});