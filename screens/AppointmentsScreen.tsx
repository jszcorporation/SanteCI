/* Page Rendez-vous */

import React, { useCallback, useState } from "react";

import { useFocusEffect } from "@react-navigation/native";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { collection, query, where, getDocs } from "firebase/firestore";

import { auth, db } from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function AppointmentsScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<any[]>([]);

  const getAppointments = async () => {
    try {
      setLoading(true);

      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, "appointments"),
        where("userId", "==", user.uid)
      );

      const querySnapshot = await getDocs(q);

      const list: any[] = [];

      querySnapshot.forEach((doc) => {
        list.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setAppointments(list);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getAppointments();
    }, [])
  );

  const formatDate = (dateValue: string) => {
    if (!dateValue) return "Date non définie";

    if (dateValue === "Aujourd’hui" || dateValue === "Demain") {
      return dateValue;
    }

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) {
      return dateValue;
    }

    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusLabel = (status: string) => {
    if (!status) return "Confirmé";

    if (status.toLowerCase() === "confirmed") {
      return "Confirmé";
    }

    if (status.toLowerCase() === "confirmé") {
      return "Confirmé";
    }

    return status;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes rendez-vous</Text>

        <Text style={styles.subtitle}>
          Retrouvez vos consultations médicales
        </Text>
      </View>

      {appointments.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="calendar-outline" size={90} color="#BBB" />

          <Text style={styles.emptyTitle}>Aucun rendez-vous</Text>

          <Text style={styles.emptyText}>
            Vous n’avez encore réservé aucune consultation.
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {appointments.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
            >
              <View style={styles.topRow}>
                <View style={styles.avatarBox}>
                  <Text style={styles.avatar}>👨‍⚕️</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.doctorName}>{item.doctorName}</Text>

                  <Text style={styles.speciality}>{item.speciality}</Text>
                </View>

                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>
                    {getStatusLabel(item.status)}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="calendar" size={18} color={COLORS.primary} />

                <Text style={styles.infoText}>{formatDate(item.date)}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="time" size={18} color={COLORS.primary} />

                <Text style={styles.infoText}>{item.time}</Text>
              </View>

              <TouchableOpacity style={styles.detailsBtn}>
                <Text style={styles.detailsText}>Voir détails</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}

          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F5",
  },

  container: {
    flex: 1,
    backgroundColor: "#F4F7F5",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 6,
    color: COLORS.gray,
    fontSize: 14,
  },

  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },

  emptyTitle: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.black,
  },

  emptyText: {
    marginTop: 10,
    textAlign: "center",
    color: COLORS.gray,
    lineHeight: 22,
    paddingHorizontal: 30,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  avatarBox: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  avatar: {
    fontSize: 34,
  },

  doctorName: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.black,
  },

  speciality: {
    marginTop: 4,
    color: COLORS.primary,
    fontWeight: "600",
  },

  statusBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  statusText: {
    color: "#16A34A",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  infoText: {
    marginLeft: 10,
    color: "#333",
    fontSize: 14,
  },

  detailsBtn: {
    marginTop: 18,
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  detailsText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});