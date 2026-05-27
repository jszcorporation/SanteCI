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
  Alert,
} from "react-native";

import * as Location from "expo-location";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  db,
} from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function PharmacyScreen() {
  const [loading, setLoading] =
    useState(true);

  const [pharmacies, setPharmacies] =
    useState<any[]>([]);

  const getDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ) => {
    const R = 6371;

    const dLat =
      ((lat2 - lat1) *
        Math.PI) /
      180;

    const dLon =
      ((lon2 - lon1) *
        Math.PI) /
      180;

    const a =
      Math.sin(dLat / 2) *
        Math.sin(dLat / 2) +
      Math.cos(
        (lat1 * Math.PI) /
          180
      ) *
        Math.cos(
          (lat2 *
            Math.PI) /
            180
        ) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c =
      2 *
      Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
      );

    return (
      R * c
    ).toFixed(1);
  };

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies =
    async () => {
      try {
        setLoading(true);

        /**
         * LOCATION
         */

        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (
          status !==
          "granted"
        ) {
          Alert.alert(
            "Permission refusée",
            "La localisation est nécessaire."
          );

          setLoading(false);

          return;
        }

        const location =
          await Location.getCurrentPositionAsync(
            {}
          );

        const userLat =
          location.coords.latitude;

        const userLng =
          location.coords.longitude;

        /**
         * FIRESTORE
         */

        const querySnapshot =
          await getDocs(
            collection(
              db,
              "pharmacies"
            )
          );

        const list: any[] = [];

        querySnapshot.forEach(
          (doc) => {
            const data =
              doc.data();

            const distance =
              getDistance(
                userLat,
                userLng,
                data.latitude,
                data.longitude
              );

            list.push({
              id: doc.id,
              ...data,
              distance:
                distance +
                " km",
            });
          }
        );

        /**
         * SORT
         */

        list.sort(
          (a, b) =>
            parseFloat(
              a.distance
            ) -
            parseFloat(
              b.distance
            )
        );

        setPharmacies(
          list
        );
      } catch (error) {
        console.log(error);

        Alert.alert(
          "Erreur",
          "Impossible de charger les pharmacies"
        );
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
          Pharmacies proches 🏥
        </Text>

        <Text
          style={
            styles.subtitle
          }
        >
          Basé sur votre
          position actuelle
        </Text>

        {pharmacies.map(
          (item) => (
            <View
              key={item.id}
              style={styles.card}
            >
              <View
                style={
                  styles.topRow
                }
              >
                <View
                  style={
                    styles.iconBox
                  }
                >
                  <Text
                    style={
                      styles.icon
                    }
                  >
                    💊
                  </Text>
                </View>

                <View
                  style={{
                    flex: 1,
                  }}
                >
                  <Text
                    style={
                      styles.name
                    }
                  >
                    {
                      item.name
                    }
                  </Text>

                  <Text
                    style={
                      styles.location
                    }
                  >
                    📍{" "}
                    {
                      item.location
                    }
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,

                    item.status ===
                    "Ouvert"
                      ? styles.openBadge
                      : styles.closedBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,

                      item.status ===
                      "Ouvert"
                        ? styles.openText
                        : styles.closedText,
                    ]}
                  >
                    {
                      item.status
                    }
                  </Text>
                </View>
              </View>

              <View
                style={
                  styles.bottomRow
                }
              >
                <Text
                  style={
                    styles.distance
                  }
                >
                  🚗{" "}
                  {
                    item.distance
                  }
                </Text>

                <TouchableOpacity
                  style={
                    styles.sendButton
                  }
                >
                  <Text
                    style={
                      styles.sendText
                    }
                  >
                    Envoyer
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )
        )}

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
        COLORS.background,
    },

    container: {
      flex: 1,
      backgroundColor:
        COLORS.background,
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

    card: {
      backgroundColor:
        COLORS.white,
      borderRadius: 28,
      padding: 18,
      marginBottom: 18,
    },

    topRow: {
      flexDirection: "row",
      alignItems:
        "center",
    },

    iconBox: {
      width: 70,
      height: 70,
      borderRadius: 22,
      backgroundColor:
        "#E8F7EF",
      justifyContent:
        "center",
      alignItems:
        "center",
      marginRight: 14,
    },

    icon: {
      fontSize: 34,
    },

    name: {
      fontSize: 18,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    location: {
      marginTop: 5,
      color:
        COLORS.gray,
    },

    statusBadge: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 16,
    },

    openBadge: {
      backgroundColor:
        "#DCFCE7",
    },

    closedBadge: {
      backgroundColor:
        "#FEE2E2",
    },

    statusText: {
      fontWeight: "700",
      fontSize: 12,
    },

    openText: {
      color: "#16A34A",
    },

    closedText: {
      color: "#DC2626",
    },

    bottomRow: {
      marginTop: 18,
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
    },

    distance: {
      color:
        COLORS.gray,
      fontWeight: "600",
    },

    sendButton: {
      backgroundColor:
        COLORS.primary,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 16,
    },

    sendText: {
      color:
        COLORS.white,
      fontWeight: "bold",
    },
  });