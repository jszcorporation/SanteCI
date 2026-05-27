/* Page Profil */

import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

import { auth, db } from "../services/firebase";

import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

export default function ProfileScreen() {
  const navigation = useNavigation<any>();

  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);

  const [stats, setStats] = useState({
    appointments: 0,
    chats: 0,
    payments: 0,
  });

  const menus = [
    {
      id: 1,
      title: "Modifier profil",
      icon: "person",
      screen: "EditProfile",
    },
    {
      id: 2,
      title: "Mes rendez-vous",
      icon: "calendar",
      screen: "Appointments",
    },
    {
      id: 3,
      title: "Historique paiements",
      icon: "card",
      screen: "PaymentsHistory",
    },
    {
      id: 4,
      title: "Documents médicaux",
      icon: "document-text",
      screen: "UploadMedicalDocument",
    },
    {
      id: 5,
      title: "Carte CMU",
      icon: "card-outline",
      screen: "CMUCard",
    },
    {
      id: 6,
      title: "Notifications",
      icon: "notifications",
      screen: "Notifications",
    },
    {
      id: 7,
      title: "Support",
      icon: "help-circle",
      screen: "Support",
    },
  ];

  useEffect(() => {
    getUserProfile();
  }, []);

  const getUserProfile = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }

      const appointmentsQuery = query(
        collection(db, "appointments"),
        where("userId", "==", user.uid)
      );

      const appointmentsSnap = await getDocs(appointmentsQuery);

      const chatsQuery = query(
        collection(db, "messages"),
        where("participants", "array-contains", user.uid)
      );

      const chatsSnap = await getDocs(chatsQuery);

      const paymentsQuery = query(
        collection(db, "payments"),
        where("userId", "==", user.uid)
      );

      const paymentsSnap = await getDocs(paymentsQuery);

      let totalPayments = 0;

      paymentsSnap.forEach((paymentDoc) => {
        const data = paymentDoc.data();
        totalPayments += Number(data.amount || 0);
      });

      setStats({
        appointments: appointmentsSnap.size,
        chats: chatsSnap.size,
        payments: totalPayments,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);

      navigation.replace("Login");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View style={styles.avatarBox}>
              <Text style={styles.avatar}>👨🏽</Text>
            </View>

            <Text style={styles.name}>
              {userData?.name || "Utilisateur"}
            </Text>

            <Text style={styles.email}>{userData?.email}</Text>

            <Text style={styles.phone}>{userData?.phone}</Text>

            <View style={styles.cityBox}>
              <Ionicons name="location" size={16} color="#fff" />

              <Text style={styles.cityText}>{userData?.city}</Text>
            </View>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation.navigate("EditProfile")}
            >
              <Text style={styles.editButtonText}>Modifier profil</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cmuCard}>
            <View>
              <Text style={styles.cmuTitle}>Carte CMU</Text>

              <Text style={styles.cmuNumber}>{userData?.cmuNumber}</Text>
            </View>

            <TouchableOpacity
              style={styles.cmuBtn}
              onPress={() => navigation.navigate("CMUCard")}
            >
              <Text style={styles.cmuBtnText}>Voir</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <FontAwesome5
                name="calendar-check"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>{stats.appointments}</Text>

              <Text style={styles.statLabel}>Consultations</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons
                name="chatbubble"
                size={22}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>{stats.chats}</Text>

              <Text style={styles.statLabel}>Discussions</Text>
            </View>

            <View style={styles.statCard}>
              <MaterialIcons
                name="payments"
                size={22}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>
                {stats.payments.toLocaleString()}
              </Text>

              <Text style={styles.statLabel}>Dépenses</Text>
            </View>
          </View>

          <View style={styles.menuContainer}>
            {menus.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuCard}
                activeOpacity={0.8}
                onPress={() => navigation.navigate(item.screen)}
              >
                <View style={styles.menuLeft}>
                  <View style={styles.iconBox}>
                    <Ionicons
                      name={item.icon as any}
                      size={22}
                      color={COLORS.primary}
                    />
                  </View>

                  <Text style={styles.menuTitle}>{item.title}</Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons
              name="log-out-outline"
              size={22}
              color={COLORS.white}
            />

            <Text style={styles.logoutText}>Déconnexion</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F5",
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7F5",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120,
  },

  header: {
    backgroundColor: COLORS.primary,
    borderRadius: 36,
    paddingVertical: 34,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 24,
  },

  avatarBox: {
    width: 110,
    height: 110,
    borderRadius: 34,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  avatar: {
    fontSize: 56,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.white,
  },

  email: {
    marginTop: 8,
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
  },

  phone: {
    marginTop: 5,
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    fontWeight: "600",
  },

  cityBox: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  cityText: {
    marginLeft: 6,
    color: "#fff",
    fontWeight: "600",
  },

  editButton: {
    marginTop: 22,
    backgroundColor: COLORS.orange,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 18,
  },

  editButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
  },

  cmuCard: {
    backgroundColor: "#0B8A43",
    borderRadius: 28,
    padding: 22,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cmuTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  cmuNumber: {
    marginTop: 8,
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  cmuBtn: {
    backgroundColor: COLORS.orange,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
  },

  cmuBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  statCard: {
    width: "31%",
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 22,
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.06,
    shadowRadius: 14,

    elevation: 5,
  },

  statValue: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.black,
  },

  statLabel: {
    marginTop: 6,
    color: COLORS.gray,
    fontSize: 11,
    textAlign: "center",
  },

  menuContainer: {
    marginBottom: 30,
  },

  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.05,
    shadowRadius: 12,

    elevation: 4,
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.black,
    flex: 1,
  },

  logoutButton: {
    height: 60,
    backgroundColor: "#EF4444",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  logoutText: {
    marginLeft: 10,
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 15,
  },
});