import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  db,
} from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function AdminDashboardScreen() {
  const [loading, setLoading] =
    useState(true);

  const [stats, setStats] =
    useState({
      users: 0,
      doctors: 0,
      pharmacies: 0,
      appointments: 0,
      revenue: 0,
    });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard =
    async () => {
      try {
        /**
         * USERS
         */

        const usersSnap =
          await getDocs(
            collection(
              db,
              "users"
            )
          );

        /**
         * DOCTORS
         */

        const doctorsSnap =
          await getDocs(
            collection(
              db,
              "doctors"
            )
          );

        /**
         * PHARMACIES
         */

        const pharmaciesSnap =
          await getDocs(
            collection(
              db,
              "pharmacies"
            )
          );

        /**
         * APPOINTMENTS
         */

        const appointmentsSnap =
          await getDocs(
            collection(
              db,
              "appointments"
            )
          );

        /**
         * PAYMENTS
         */

        const paymentsSnap =
          await getDocs(
            collection(
              db,
              "payments"
            )
          );

        let totalRevenue = 0;

        paymentsSnap.forEach(
          (doc) => {
            const data =
              doc.data();

            totalRevenue +=
              Number(
                data.amount || 0
              );
          }
        );

        setStats({
          users:
            usersSnap.size,

          doctors:
            doctorsSnap.size,

          pharmacies:
            pharmaciesSnap.size,

          appointments:
            appointmentsSnap.size,

          revenue:
            totalRevenue,
        });
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  if (loading) {
    return (
      <View
        style={
          styles.loadingContainer
        }
      >
        <ActivityIndicator
          size="large"
          color={
            COLORS.primary
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        <Text
          style={styles.title}
        >
          Dashboard Admin ⚙️
        </Text>

        <Text
          style={
            styles.subtitle
          }
        >
          Gestion complète SantéCI
        </Text>

        {/* STATS */}
        <View
          style={
            styles.statsGrid
          }
        >
          <View
            style={
              styles.statCard
            }
          >
            <Text
              style={
                styles.statValue
              }
            >
              {
                stats.users
              }
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Utilisateurs
            </Text>
          </View>

          <View
            style={
              styles.statCard
            }
          >
            <Text
              style={
                styles.statValue
              }
            >
              {
                stats.doctors
              }
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Médecins
            </Text>
          </View>

          <View
            style={
              styles.statCard
            }
          >
            <Text
              style={
                styles.statValue
              }
            >
              {
                stats.pharmacies
              }
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Pharmacies
            </Text>
          </View>

          <View
            style={
              styles.statCard
            }
          >
            <Text
              style={
                styles.statValue
              }
            >
              {
                stats.appointments
              }
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Rendez-vous
            </Text>
          </View>
        </View>

        {/* REVENUE */}
        <View
          style={
            styles.revenueCard
          }
        >
          <Text
            style={
              styles.revenueTitle
            }
          >
            Revenus plateforme
          </Text>

          <Text
            style={
              styles.revenueValue
            }
          >
            {stats.revenue.toLocaleString()} FCFA
          </Text>
        </View>

        {/* ACTIONS */}
        <Text
          style={
            styles.sectionTitle
          }
        >
          Administration
        </Text>

        <TouchableOpacity
          style={
            styles.actionCard
          }
        >
          <Text
            style={
              styles.actionEmoji
            }
          >
            👨‍⚕️
          </Text>

          <View
            style={{
              flex: 1,
            }}
          >
            <Text
              style={
                styles.actionTitle
              }
            >
              Gérer médecins
            </Text>

            <Text
              style={
                styles.actionSubtitle
              }
            >
              Ajouter ou modifier médecins
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.actionCard
          }
        >
          <Text
            style={
              styles.actionEmoji
            }
          >
            💊
          </Text>

          <View
            style={{
              flex: 1,
            }}
          >
            <Text
              style={
                styles.actionTitle
              }
            >
              Gérer pharmacies
            </Text>

            <Text
              style={
                styles.actionSubtitle
              }
            >
              Pharmacies partenaires
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.actionCard
          }
        >
          <Text
            style={
              styles.actionEmoji
            }
          >
            📄
          </Text>

          <View
            style={{
              flex: 1,
            }}
          >
            <Text
              style={
                styles.actionTitle
              }
            >
              Documents médicaux
            </Text>

            <Text
              style={
                styles.actionSubtitle
              }
            >
              Gestion des fichiers
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.actionCard
          }
        >
          <Text
            style={
              styles.actionEmoji
            }
          >
            💰
          </Text>

          <View
            style={{
              flex: 1,
            }}
          >
            <Text
              style={
                styles.actionTitle
              }
            >
              Revenus & paiements
            </Text>

            <Text
              style={
                styles.actionSubtitle
              }
            >
              Historique financier
            </Text>
          </View>
        </TouchableOpacity>

        <View
          style={{
            height: 40,
          }}
        />
      </ScrollView>
    </View>
  );
}

const styles =
  StyleSheet.create({
    loadingContainer: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
      backgroundColor:
        "#F4F7F5",
    },

    container: {
      flex: 1,
      backgroundColor:
        "#F4F7F5",
      paddingTop: 20,
      paddingHorizontal: 20,
    },

    title: {
      fontSize: 30,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    subtitle: {
      marginTop: 6,
      color:
        COLORS.gray,
      fontSize: 15,
      marginBottom: 28,
    },

    statsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent:
        "space-between",
    },

    statCard: {
      width: "48%",
      backgroundColor:
        COLORS.white,
      borderRadius: 28,
      paddingVertical: 28,
      alignItems:
        "center",
      marginBottom: 18,
    },

    statValue: {
      fontSize: 28,
      fontWeight: "bold",
      color:
        COLORS.primary,
    },

    statLabel: {
      marginTop: 10,
      color:
        COLORS.gray,
      fontWeight: "600",
      textAlign:
        "center",
    },

    revenueCard: {
      backgroundColor:
        COLORS.primary,
      borderRadius: 30,
      padding: 28,
      marginBottom: 28,
      marginTop: 10,
    },

    revenueTitle: {
      color:
        "rgba(255,255,255,0.8)",
      fontSize: 15,
    },

    revenueValue: {
      marginTop: 10,
      fontSize: 32,
      fontWeight: "bold",
      color: "#fff",
    },

    sectionTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color:
        COLORS.black,
      marginBottom: 18,
    },

    actionCard: {
      backgroundColor:
        COLORS.white,
      borderRadius: 26,
      padding: 18,
      marginBottom: 18,
      flexDirection: "row",
      alignItems:
        "center",
    },

    actionEmoji: {
      fontSize: 34,
      marginRight: 16,
    },

    actionTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    actionSubtitle: {
      marginTop: 5,
      color:
        COLORS.gray,
    },
  });