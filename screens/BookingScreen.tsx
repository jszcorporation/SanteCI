/* prendre / réserver un rendez-vous */

import React, {
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function BookingScreen() {
  const navigation =
    useNavigation<any>();

  const route =
    useRoute<any>();

  const doctor =
    route.params
      ?.doctor || {};

  const [selectedDate, setSelectedDate] =
    useState(
      "2026-05-28"
    );

  const [selectedTime, setSelectedTime] =
    useState(
      "14:30"
    );

  const [loading, setLoading] =
    useState(false);

  const dates = [
    {
      label:
        "Aujourd'hui",
      value:
        "2026-05-27",
    },

    {
      label:
        "Demain",
      value:
        "2026-05-28",
    },

    {
      label:
        "Vendredi",
      value:
        "2026-05-29",
    },

    {
      label:
        "Samedi",
      value:
        "2026-05-30",
    },
  ];

  const times = [
    "09:00",
    "10:00",
    "11:30",
    "14:30",
    "16:00",
    "18:00",
  ];

  const handleBooking =
    async () => {
      try {
        const user =
          auth.currentUser;

        if (!user) {
          Alert.alert(
            "Erreur",
            "Utilisateur non connecté"
          );

          return;
        }

        setLoading(true);

        const appointmentDate =
          new Date(
            `${selectedDate}T${selectedTime}:00`
          );

        await addDoc(
          collection(
            db,
            "appointments"
          ),
          {
            userId:
              user.uid,

            doctorId:
              doctor.id ||
              "",

            doctorName:
              doctor.name ||
              "",

            speciality:
              doctor.speciality ||
              "",

            location:
              doctor.location ||
              "",

            date:
              selectedDate,

            time:
              selectedTime,

            appointmentDate,

            status:
              "Confirmé ✅",

            createdAt:
              serverTimestamp(),
          }
        );

        await addDoc(
          collection(
            db,
            "notifications"
          ),
          {
            userId:
              user.uid,

            title:
              "Rendez-vous confirmé",

            message: `Votre consultation avec ${doctor.name} est confirmée le ${selectedDate} à ${selectedTime}.`,

            type:
              "appointment",

            unread:
              true,

            createdAt:
              serverTimestamp(),
          }
        );

        Alert.alert(
          "Succès",
          "Rendez-vous enregistré avec succès",
          [
            {
              text: "OK",

              onPress:
                () =>
                  navigation.navigate(
                    "Home",
                    {
                      screen:
                        "Rendez-vous",
                    }
                  ),
            },
          ]
        );
      } catch (error) {
        console.log(error);

        Alert.alert(
          "Erreur",
          "Impossible d'enregistrer le rendez-vous"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <SafeAreaView
      style={styles.safeArea}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.scrollContent
        }
      >
        <TouchableOpacity
          style={
            styles.backButton
          }
          onPress={() =>
            navigation.goBack()
          }
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={
              COLORS.black
            }
          />
        </TouchableOpacity>

        <Text
          style={
            styles.title
          }
        >
          Réserver
        </Text>

        <Text
          style={
            styles.subtitle
          }
        >
          Prenez rendez-vous
          avec{" "}
          {
            doctor.name
          }
        </Text>

        {/* DOCTOR */}
        <View
          style={
            styles.doctorCard
          }
        >
          <View
            style={
              styles.avatarBox
            }
          >
            <Text
              style={
                styles.avatar
              }
            >
              👨‍⚕️
            </Text>
          </View>

          <View
            style={{
              flex: 1,
            }}
          >
            <Text
              style={
                styles.doctorName
              }
            >
              {
                doctor.name
              }
            </Text>

            <Text
              style={
                styles.speciality
              }
            >
              {
                doctor.speciality
              }
            </Text>

            <Text
              style={
                styles.location
              }
            >
              📍{" "}
              {
                doctor.location
              }
            </Text>
          </View>
        </View>

        {/* DATE */}
        <Text
          style={
            styles.sectionTitle
          }
        >
          Choisir une date
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          style={{
            marginBottom: 30,
          }}
        >
          {dates.map(
            (item) => (
              <TouchableOpacity
                key={
                  item.value
                }
                style={[
                  styles.dateCard,

                  selectedDate ===
                    item.value &&
                    styles.selectedDateCard,
                ]}
                onPress={() =>
                  setSelectedDate(
                    item.value
                  )
                }
              >
                <Text
                  style={[
                    styles.dateText,

                    selectedDate ===
                      item.value &&
                      styles.selectedDateText,
                  ]}
                >
                  {
                    item.label
                  }
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        {/* TIME */}
        <Text
          style={
            styles.sectionTitle
          }
        >
          Choisir une heure
        </Text>

        <View
          style={
            styles.timeContainer
          }
        >
          {times.map(
            (item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.timeCard,

                  selectedTime ===
                    item &&
                    styles.selectedTimeCard,
                ]}
                onPress={() =>
                  setSelectedTime(
                    item
                  )
                }
              >
                <Text
                  style={[
                    styles.timeText,

                    selectedTime ===
                      item &&
                      styles.selectedTimeText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={
            styles.confirmButton
          }
          activeOpacity={
            0.8
          }
          onPress={
            handleBooking
          }
          disabled={
            loading
          }
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text
              style={
                styles.confirmButtonText
              }
            >
              Confirmer rendez-vous
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor:
        "#F4F7F5",
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 100,
    },

    backButton: {
      width: 46,
      height: 46,
      borderRadius: 16,
      backgroundColor:
        COLORS.white,
      justifyContent:
        "center",
      alignItems:
        "center",
      marginBottom: 24,
    },

    title: {
      fontSize: 30,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    subtitle: {
      marginTop: 5,
      color:
        COLORS.gray,
      fontSize: 14,
      marginBottom: 30,
    },

    doctorCard: {
      backgroundColor:
        "#fff",
      borderRadius: 28,
      padding: 18,
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 34,
    },

    avatarBox: {
      width: 72,
      height: 72,
      borderRadius: 24,
      backgroundColor:
        "#E8F7EF",
      justifyContent:
        "center",
      alignItems:
        "center",
      marginRight: 16,
    },

    avatar: {
      fontSize: 38,
    },

    doctorName: {
      fontSize: 18,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    speciality: {
      marginTop: 4,
      color:
        COLORS.primary,
      fontWeight: "700",
    },

    location: {
      marginTop: 6,
      color:
        COLORS.gray,
    },

    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color:
        COLORS.black,
      marginBottom: 18,
    },

    dateCard: {
      backgroundColor:
        "#fff",
      paddingHorizontal: 22,
      paddingVertical: 16,
      borderRadius: 18,
      marginRight: 14,
    },

    selectedDateCard: {
      backgroundColor:
        COLORS.primary,
    },

    dateText: {
      color:
        COLORS.black,
      fontWeight: "700",
    },

    selectedDateText: {
      color: "#fff",
    },

    timeContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent:
        "space-between",
      marginBottom: 40,
    },

    timeCard: {
      width: "30%",
      backgroundColor:
        "#fff",
      paddingVertical: 18,
      borderRadius: 18,
      alignItems:
        "center",
      marginBottom: 16,
    },

    selectedTimeCard: {
      backgroundColor:
        COLORS.primary,
    },

    timeText: {
      color:
        COLORS.black,
      fontWeight: "700",
    },

    selectedTimeText: {
      color: "#fff",
    },

    confirmButton: {
      height: 62,
      backgroundColor:
        COLORS.primary,
      borderRadius: 24,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    confirmButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },
  });