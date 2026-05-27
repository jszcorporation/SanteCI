/* Page Détails Médecin */

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { COLORS } from "../constants/colors";

export default function DoctorDetailsScreen() {
  const navigation = useNavigation<any>();

  const route = useRoute<any>();

  const { doctor } = route.params;

  return (
    <>
      <StatusBar
        barStyle="light-content"
      />

      <LinearGradient
        colors={[
          COLORS.primaryDark,
          COLORS.primary,
        ]}
        style={styles.headerGradient}
      >
        <SafeAreaView>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() =>
                navigation.goBack()
              }
            >
              <Ionicons
                name="arrow-back"
                size={22}
                color={COLORS.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.favoriteButton}
            >
              <Ionicons
                name="heart-outline"
                size={22}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.topDoctor}>
            <View style={styles.avatarBox}>
              <Text style={styles.avatar}>
                {doctor.avatar}
              </Text>
            </View>

            <Text style={styles.name}>
              {doctor.name}
            </Text>

            <Text style={styles.speciality}>
              {doctor.speciality}
            </Text>

            <View style={styles.ratingRow}>
              <Ionicons
                name="star"
                size={16}
                color="#FBBF24"
              />

              <Text style={styles.rating}>
                {doctor.rating}
              </Text>

              <Text style={styles.location}>
                • {doctor.location}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.scrollContent
          }
        >
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <FontAwesome5
                name="briefcase-medical"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>
                8 ans
              </Text>

              <Text style={styles.statLabel}>
                Expérience
              </Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons
                name="people"
                size={22}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>
                +2k
              </Text>

              <Text style={styles.statLabel}>
                Patients
              </Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons
                name="chatbubble"
                size={22}
                color={COLORS.primary}
              />

              <Text style={styles.statValue}>
                4.9
              </Text>

              <Text style={styles.statLabel}>
                Avis
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              À propos
            </Text>

            <Text style={styles.description}>
              Médecin professionnel avec
              plusieurs années
              d’expérience dans le
              domaine médical. Disponible
              pour consultation vidéo,
              chat et rendez-vous.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Services
            </Text>

            <View style={styles.services}>
              <View style={styles.service}>
                <Ionicons
                  name="videocam"
                  size={20}
                  color={COLORS.primary}
                />

                <Text
                  style={styles.serviceText}
                >
                  Vidéo
                </Text>
              </View>

              <View style={styles.service}>
                <Ionicons
                  name="chatbubble"
                  size={20}
                  color={COLORS.primary}
                />

                <Text
                  style={styles.serviceText}
                >
                  Chat
                </Text>
              </View>

              <View style={styles.service}>
                <MaterialIcons
                  name="event-note"
                  size={20}
                  color={COLORS.primary}
                />

                <Text
                  style={styles.serviceText}
                >
                  Rendez-vous
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>
              Prix consultation
            </Text>

            <Text style={styles.price}>
              {doctor.price}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate(
                "Booking",
                {
                  doctor,
                }
              )
            }
          >
            <Text
              style={styles.bookButtonText}
            >
              Prendre rendez-vous
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  headerGradient: {
    paddingBottom: 35,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7F5",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  backButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor:
      "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  favoriteButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor:
      "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  topDoctor: {
    alignItems: "center",
    marginTop: 24,
    paddingHorizontal: 20,
  },

  avatarBox: {
    width: 120,
    height: 120,
    borderRadius: 36,
    backgroundColor:
      "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  avatar: {
    fontSize: 60,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.white,
    textAlign: "center",
  },

  speciality: {
    marginTop: 8,
    color: "rgba(255,255,255,0.8)",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    flexWrap: "wrap",
    justifyContent: "center",
  },

  rating: {
    color: COLORS.white,
    marginLeft: 6,
    fontWeight: "700",
  },

  location: {
    color: "rgba(255,255,255,0.75)",
    marginLeft: 6,
    fontSize: 13,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 26,
  },

  statCard: {
    width: "31%",
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 20,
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
    marginTop: 5,
    color: COLORS.gray,
    fontSize: 12,
    textAlign: "center",
  },

  section: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 14,
  },

  description: {
    color: COLORS.gray,
    lineHeight: 24,
    fontSize: 14,
  },

  services: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },

  service: {
    width: "31%",
    backgroundColor: "#E8F7EF",
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: "center",
  },

  serviceText: {
    marginTop: 8,
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 12,
    textAlign: "center",
  },

  priceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    alignItems: "center",
  },

  priceLabel: {
    color: COLORS.gray,
    fontSize: 14,
  },

  price: {
    marginTop: 10,
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  bookButton: {
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },

  bookButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});