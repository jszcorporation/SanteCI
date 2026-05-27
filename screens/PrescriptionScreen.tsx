/* Page Ordonnances */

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
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function PrescriptionScreen({
  navigation,
}: any) {
  const [loading, setLoading] =
    useState(true);

  const [prescriptions, setPrescriptions] =
    useState<any[]>([]);

  useEffect(() => {
    const user =
      auth.currentUser;

    if (!user) return;

    const q = query(
      collection(
        db,
        "prescriptions"
      ),

      where(
        "userId",
        "==",
        user.uid
      ),

      orderBy(
        "createdAt",
        "desc"
      )
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {
          const list: any[] = [];

          snapshot.forEach(
            (doc) => {
              list.push({
                id: doc.id,
                ...doc.data(),
              });
            }
          );

          setPrescriptions(
            list
          );

          setLoading(false);
        }
      );

    return () =>
      unsubscribe();
  }, []);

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
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text
              style={
                styles.title
              }
            >
              Ordonnances
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Vos prescriptions
              médicales
            </Text>
          </View>

          <TouchableOpacity
            style={
              styles.homeButton
            }
            onPress={() =>
              navigation.navigate(
                "Home"
              )
            }
          >
            <Ionicons
              name="home"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* SUMMARY */}
        <View
          style={
            styles.summaryCard
          }
        >
          <MaterialIcons
            name="description"
            size={42}
            color="#fff"
          />

          <View
            style={{
              marginLeft: 16,
              flex: 1,
            }}
          >
            <Text
              style={
                styles.summaryTitle
              }
            >
              {
                prescriptions.length
              }{" "}
              ordonnance(s)
            </Text>

            <Text
              style={
                styles.summaryText
              }
            >
              Retrouvez vos
              traitements
              médicaux.
            </Text>
          </View>
        </View>

        {/* EMPTY */}
        {prescriptions.length ===
        0 ? (
          <View
            style={
              styles.emptyBox
            }
          >
            <Ionicons
              name="document-text-outline"
              size={90}
              color="#CFCFCF"
            />

            <Text
              style={
                styles.emptyTitle
              }
            >
              Aucune ordonnance
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              Vos ordonnances
              médicales
              apparaîtront ici.
            </Text>
          </View>
        ) : (
          prescriptions.map(
            (item) => (
              <TouchableOpacity
                key={item.id}
                style={
                  styles.card
                }
                activeOpacity={
                  0.85
                }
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
                    <Ionicons
                      name="medical"
                      size={26}
                      color={
                        COLORS.primary
                      }
                    />
                  </View>

                  <View
                    style={{
                      flex: 1,
                    }}
                  >
                    <Text
                      style={
                        styles.doctor
                      }
                    >
                      {
                        item.doctorName
                      }
                    </Text>

                    <Text
                      style={
                        styles.speciality
                      }
                    >
                      {
                        item.speciality
                      }
                    </Text>
                  </View>

                  <View
                    style={
                      styles.statusBadge
                    }
                  >
                    <Text
                      style={
                        styles.statusText
                      }
                    >
                      Active
                    </Text>
                  </View>
                </View>

                {/* MEDICAMENTS */}
                <View
                  style={
                    styles.medicamentsBox
                  }
                >
                  {item.medicaments?.map(
                    (
                      med: any,
                      index: number
                    ) => (
                      <View
                        key={
                          index
                        }
                        style={
                          styles.medRow
                        }
                      >
                        <Ionicons
                          name="ellipse"
                          size={8}
                          color={
                            COLORS.orange
                          }
                        />

                        <Text
                          style={
                            styles.medText
                          }
                        >
                          {med}
                        </Text>
                      </View>
                    )
                  )}
                </View>

                {/* FOOTER */}
                <View
                  style={
                    styles.footer
                  }
                >
                  <View
                    style={
                      styles.dateRow
                    }
                  >
                    <Ionicons
                      name="calendar"
                      size={16}
                      color={
                        COLORS.primary
                      }
                    />

                    <Text
                      style={
                        styles.date
                      }
                    >
                      {
                        item.date
                      }
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={
                      styles.pharmacyBtn
                    }
                    onPress={() =>
                      navigation.navigate(
                        "Pharmacy"
                      )
                    }
                  >
                    <Text
                      style={
                        styles.pharmacyText
                      }
                    >
                      Pharmacie
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            )
          )
        )}

        <View
          style={{
            height: 100,
          }}
        />
      </ScrollView>
    </SafeAreaView>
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

    header: {
      flexDirection: "row",
      justifyContent:
        "space-between",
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
    },

    homeButton: {
      width: 54,
      height: 54,
      borderRadius: 20,
      backgroundColor:
        COLORS.primary,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    summaryCard: {
      backgroundColor:
        COLORS.primary,
      borderRadius: 28,
      padding: 22,
      marginBottom: 28,
      flexDirection: "row",
      alignItems:
        "center",
    },

    summaryTitle: {
      color: "#fff",
      fontSize: 20,
      fontWeight: "bold",
    },

    summaryText: {
      marginTop: 5,
      color:
        "rgba(255,255,255,0.8)",
      fontSize: 13,
      lineHeight: 20,
    },

    emptyBox: {
      marginTop: 100,
      alignItems:
        "center",
    },

    emptyTitle: {
      marginTop: 18,
      fontSize: 24,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    emptyText: {
      marginTop: 10,
      textAlign:
        "center",
      color:
        COLORS.gray,
      lineHeight: 22,
    },

    card: {
      backgroundColor:
        "#fff",
      borderRadius: 28,
      padding: 18,
      marginBottom: 18,
    },

    topRow: {
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 18,
    },

    iconBox: {
      width: 60,
      height: 60,
      borderRadius: 20,
      backgroundColor:
        "#E8F7EF",
      justifyContent:
        "center",
      alignItems:
        "center",
      marginRight: 14,
    },

    doctor: {
      fontSize: 17,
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

    statusBadge: {
      backgroundColor:
        "#DCFCE7",
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 14,
    },

    statusText: {
      color: "#16A34A",
      fontWeight: "bold",
      fontSize: 12,
    },

    medicamentsBox: {
      backgroundColor:
        "#F9FAFB",
      borderRadius: 20,
      padding: 16,
      marginBottom: 18,
    },

    medRow: {
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 10,
    },

    medText: {
      marginLeft: 10,
      color:
        COLORS.black,
      fontSize: 14,
      flex: 1,
    },

    footer: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
    },

    dateRow: {
      flexDirection: "row",
      alignItems:
        "center",
    },

    date: {
      marginLeft: 8,
      color:
        COLORS.gray,
      fontWeight: "600",
    },

    pharmacyBtn: {
      backgroundColor:
        COLORS.orange,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 14,
    },

    pharmacyText: {
      color: "#fff",
      fontWeight: "bold",
    },
  });