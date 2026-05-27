/* Page Accueil */

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";

import {
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  const doctors = [
    {
      id: 1,
      name: "Dr. Bamba Seydou",
      speciality: "Médecin Généraliste",
      location: "Cocody, Abidjan",
      rating: "4.9",
      price: "5 000 FCFA",
      avatar: "👨‍⚕️",
    },
    {
      id: 2,
      name: "Dr. Koné Aminata",
      speciality: "Pédiatre",
      location: "Plateau, Abidjan",
      rating: "4.8",
      price: "7 000 FCFA",
      avatar: "👩‍⚕️",
    },
  ];

  return (
    <>
      <StatusBar
        barStyle="dark-content"
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              styles.scrollContent
            }
          >
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text style={styles.greeting}>
                  Bonjour 👋
                </Text>

                <Text style={styles.name}>
                  Jean Kouamé
                </Text>
              </View>

              <TouchableOpacity
                style={styles.avatarBox}
                onPress={() =>
                  navigation.navigate(
                    "Notifications"
                  )
                }
              >
                <Ionicons
                  name="notifications"
                  size={24}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.searchBox}>
              <Ionicons
                name="search"
                size={20}
                color="#999"
              />

              <TextInput
                placeholder="Rechercher médecin..."
                placeholderTextColor="#999"
                style={styles.searchInput}
              />
            </View>

            <LinearGradient
              colors={[
                COLORS.primaryDark,
                COLORS.primary,
              ]}
              style={styles.premiumCard}
            >
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    Consultation rapide
                  </Text>

                  <Text
                    style={
                      styles.cardSubtitle
                    }
                  >
                    Discutez avec un médecin
                    en quelques minutes.
                  </Text>
                </View>

                <View style={styles.iconCircle}>
                  <Ionicons
                    name="medical"
                    size={34}
                    color={COLORS.white}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.cardButton}
                onPress={() =>
                  navigation.navigate(
                    "Médecins"
                  )
                }
              >
                <Text
                  style={
                    styles.cardButtonText
                  }
                >
                  Commencer
                </Text>
              </TouchableOpacity>
            </LinearGradient>

            <Text style={styles.sectionTitle}>
              Services rapides
            </Text>

            <View style={styles.quickActions}>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  navigation.navigate(
                    "Médecins"
                  )
                }
              >
                <View
                  style={
                    styles.actionIconBox
                  }
                >
                  <Ionicons
                    name="videocam"
                    size={26}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.actionText}>
                  Vidéo
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  navigation.navigate("Chat")
                }
              >
                <View
                  style={
                    styles.actionIconBox
                  }
                >
                  <Ionicons
                    name="chatbubble"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.actionText}>
                  Chat
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  navigation.navigate(
                    "Rendez-vous"
                  )
                }
              >
                <View
                  style={
                    styles.actionIconBox
                  }
                >
                  <MaterialIcons
                    name="event-note"
                    size={26}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.actionText}>
                  Rendez-vous
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  navigation.navigate(
                    "Prescription"
                  )
                }
              >
                <View
                  style={
                    styles.actionIconBox
                  }
                >
                  <Ionicons
                    name="document-text"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>

                <Text style={styles.actionText}>
                  Ordonnances
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>
              Médecins populaires
            </Text>

            {doctors.map((doctor) => (
              <View
                key={doctor.id}
                style={styles.doctorCard}
              >
                <View
                  style={
                    styles.doctorAvatar
                  }
                >
                  <Text
                    style={
                      styles.doctorEmoji
                    }
                  >
                    {doctor.avatar}
                  </Text>
                </View>

                <View
                  style={{
                    flex: 1,
                    marginRight: 10,
                  }}
                >
                  <Text
                    style={
                      styles.doctorName
                    }
                    numberOfLines={1}
                  >
                    {doctor.name}
                  </Text>

                  <Text
                    style={
                      styles.doctorSpeciality
                    }
                    numberOfLines={1}
                  >
                    {doctor.speciality}
                  </Text>

                  <Text
                    style={
                      styles.doctorLocation
                    }
                    numberOfLines={1}
                  >
                    ⭐ {doctor.rating} •{" "}
                    {doctor.location}
                  </Text>
                </View>

                <TouchableOpacity
                  style={
                    styles.consultButton
                  }
                  onPress={() =>
                    navigation.navigate(
                      "DoctorDetails",
                      {
                        doctor,
                      }
                    )
                  }
                >
                  <Text
                    style={
                      styles.consultButtonText
                    }
                  >
                    Voir
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7F5",
  },

  container: {
    flex: 1,
    backgroundColor: "#F4F7F5",
    paddingHorizontal: 20,
  },

  scrollContent: {
    paddingTop: 20,
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  greeting: {
    color: COLORS.gray,
    fontSize: 14,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.black,
    marginTop: 4,
  },

  avatarBox: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },

  searchBox: {
    height: 58,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 24,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.black,
  },

  premiumCard: {
    borderRadius: 30,
    padding: 24,
    marginBottom: 28,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardTitle: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: "bold",
  },

  cardSubtitle: {
    marginTop: 8,
    color: "rgba(255,255,255,0.75)",
    lineHeight: 21,
    paddingRight: 10,
  },

  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor:
      "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },

  cardButton: {
    marginTop: 24,
    backgroundColor: COLORS.orange,
    height: 52,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  cardButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 18,
  },

  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 28,
  },

  actionCard: {
    width: "23%",
    minHeight: 120,
    backgroundColor:
      "rgba(255,255,255,0.92)",
    borderRadius: 24,
    paddingVertical: 18,
    paddingHorizontal: 6,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.06,
    shadowRadius: 14,

    elevation: 5,
  },

  actionIconBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  actionText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.black,
    textAlign: "center",
  },

  doctorCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor:
      "rgba(255,255,255,0.94)",
    padding: 18,
    borderRadius: 28,
    marginBottom: 18,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.08,
    shadowRadius: 18,

    elevation: 6,
  },

  doctorAvatar: {
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  doctorEmoji: {
    fontSize: 34,
  },

  doctorName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.black,
  },

  doctorSpeciality: {
    marginTop: 4,
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 13,
  },

  doctorLocation: {
    marginTop: 6,
    color: COLORS.gray,
    fontSize: 12,
  },

  consultButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },

  consultButtonText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13,
  },
});