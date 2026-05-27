/* Page Paiement */

import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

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

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const doctor =
    route.params?.doctor || {
      id: "doctor_1",
      name: "Dr. Bamba Seydou",
      speciality: "Médecin Généraliste",
      price: 5000,
      avatar: "👨‍⚕️",
    };

  const [selectedPayment, setSelectedPayment] =
    useState("orange");

  const [loading, setLoading] =
    useState(false);

  const payments = [
    {
      id: "orange",
      emoji: "🟧",
      title: "Orange Money",
      subtitle:
        "Paiement mobile sécurisé",
    },

    {
      id: "wave",
      emoji: "🌊",
      title: "Wave",
      subtitle:
        "Paiement rapide sans frais",
    },

    {
      id: "mtn",
      emoji: "🟨",
      title: "MTN Money",
      subtitle:
        "Mobile Money MTN",
    },

    {
      id: "moov",
      emoji: "🔵",
      title: "Moov Money",
      subtitle:
        "Paiement mobile Moov",
    },
  ];

  const consultationPrice =
    Number(doctor.price || 5000);

  const fees = 500;

  const total =
    consultationPrice + fees;

  const handlePayment =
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

        /**
         * ⚠️ Paiement simulé
         * Plus tard :
         * Orange Money API
         * Wave API
         * MTN API
         * Moov API
         */

        await addDoc(
          collection(
            db,
            "payments"
          ),
          {
            userId:
              user.uid,

            doctorId:
              doctor.id,

            doctorName:
              doctor.name,

            speciality:
              doctor.speciality,

            paymentMethod:
              selectedPayment,

            consultationPrice,

            fees,

            amount: total,

            status: "Payé",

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
              "Paiement effectué",

            message: `Votre paiement de ${total.toLocaleString()} FCFA a été validé.`,

            unread: true,

            type:
              "payment",

            createdAt:
              serverTimestamp(),
          }
        );

        navigation.replace(
          "PaymentSuccess"
        );
      } catch (error) {
        console.log(error);

        Alert.alert(
          "Erreur",
          "Impossible d’effectuer le paiement"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
      <StatusBar
        barStyle="dark-content"
      />

      <SafeAreaView
        style={styles.safeArea}
      >
        <View
          style={styles.container}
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
              <Text
                style={
                  styles.backText
                }
              >
                ←
              </Text>
            </TouchableOpacity>

            <Text
              style={
                styles.title
              }
            >
              Paiement 💳
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Finalisez votre
              consultation
            </Text>

            {/* DOCTOR */}
            <View
              style={
                styles.doctorCard
              }
            >
              <View
                style={
                  styles.avatar
                }
              >
                <Text
                  style={
                    styles.avatarText
                  }
                >
                  {
                    doctor.avatar
                  }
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
              </View>
            </View>

            {/* PRICE */}
            <View
              style={
                styles.priceCard
              }
            >
              <View
                style={
                  styles.priceRow
                }
              >
                <Text
                  style={
                    styles.priceLabel
                  }
                >
                  Consultation
                </Text>

                <Text
                  style={
                    styles.priceValue
                  }
                >
                  {consultationPrice.toLocaleString()} FCFA
                </Text>
              </View>

              <View
                style={
                  styles.priceRow
                }
              >
                <Text
                  style={
                    styles.priceLabel
                  }
                >
                  Frais service
                </Text>

                <Text
                  style={
                    styles.priceValue
                  }
                >
                  {fees.toLocaleString()} FCFA
                </Text>
              </View>

              <View
                style={
                  styles.separator
                }
              />

              <View
                style={
                  styles.priceRow
                }
              >
                <Text
                  style={
                    styles.totalLabel
                  }
                >
                  Total
                </Text>

                <Text
                  style={
                    styles.totalValue
                  }
                >
                  {total.toLocaleString()} FCFA
                </Text>
              </View>
            </View>

            {/* METHODS */}
            <Text
              style={
                styles.sectionTitle
              }
            >
              Méthode de paiement
            </Text>

            {payments.map(
              (item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.paymentCard,

                    selectedPayment ===
                      item.id &&
                      styles.selectedPaymentCard,
                  ]}
                  activeOpacity={
                    0.8
                  }
                  onPress={() =>
                    setSelectedPayment(
                      item.id
                    )
                  }
                >
                  <View
                    style={
                      styles.paymentLeft
                    }
                  >
                    <Text
                      style={
                        styles.paymentEmoji
                      }
                    >
                      {
                        item.emoji
                      }
                    </Text>

                    <View>
                      <Text
                        style={
                          styles.paymentTitle
                        }
                      >
                        {
                          item.title
                        }
                      </Text>

                      <Text
                        style={
                          styles.paymentSubtitle
                        }
                      >
                        {
                          item.subtitle
                        }
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.radio,

                      selectedPayment ===
                        item.id &&
                        styles.radioSelected,
                    ]}
                  />
                </TouchableOpacity>
              )
            )}

            <View
              style={{
                height: 120,
              }}
            />
          </ScrollView>

          {/* BUTTON */}
          <TouchableOpacity
            style={
              styles.payButton
            }
            activeOpacity={
              0.8
            }
            onPress={
              handlePayment
            }
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text
                style={
                  styles.payButtonText
                }
              >
                Payer{" "}
                {total.toLocaleString()} FCFA
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles =
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor:
        "#F4F7F5",
    },

    container: {
      flex: 1,
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 18,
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

    backText: {
      fontSize: 22,
      fontWeight: "bold",
      color:
        COLORS.black,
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
      fontSize: 14,
      marginBottom: 28,
    },

    doctorCard: {
      backgroundColor:
        COLORS.white,
      borderRadius: 28,
      padding: 18,
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 24,
    },

    avatar: {
      width: 70,
      height: 70,
      borderRadius: 24,
      backgroundColor:
        "#E8F7EF",
      justifyContent:
        "center",
      alignItems:
        "center",
      marginRight: 14,
    },

    avatarText: {
      fontSize: 36,
    },

    doctorName: {
      fontSize: 17,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    speciality: {
      marginTop: 4,
      color:
        COLORS.primary,
      fontWeight: "600",
    },

    priceCard: {
      backgroundColor:
        COLORS.white,
      borderRadius: 28,
      padding: 22,
      marginBottom: 28,
    },

    priceRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
      marginBottom: 14,
    },

    priceLabel: {
      color:
        COLORS.gray,
      fontSize: 14,
    },

    priceValue: {
      color:
        COLORS.black,
      fontWeight: "600",
    },

    separator: {
      height: 1,
      backgroundColor:
        "#E5E7EB",
      marginVertical: 12,
    },

    totalLabel: {
      fontSize: 18,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    totalValue: {
      fontSize: 20,
      fontWeight: "bold",
      color:
        COLORS.primary,
    },

    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color:
        COLORS.black,
      marginBottom: 18,
    },

    paymentCard: {
      backgroundColor:
        COLORS.white,
      borderRadius: 24,
      padding: 18,
      marginBottom: 16,
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
      borderWidth: 2,
      borderColor:
        "transparent",
    },

    selectedPaymentCard: {
      borderColor:
        COLORS.primary,
    },

    paymentLeft: {
      flexDirection: "row",
      alignItems:
        "center",
    },

    paymentEmoji: {
      fontSize: 34,
      marginRight: 14,
    },

    paymentTitle: {
      fontSize: 15,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    paymentSubtitle: {
      marginTop: 4,
      color:
        COLORS.gray,
      fontSize: 12,
    },

    radio: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor:
        "#D1D5DB",
    },

    radioSelected: {
      borderColor:
        COLORS.primary,
      backgroundColor:
        COLORS.primary,
    },

    payButton: {
      height: 64,
      backgroundColor:
        COLORS.primary,
      borderRadius: 22,
      marginHorizontal: 20,
      marginBottom: 24,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    payButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
  });