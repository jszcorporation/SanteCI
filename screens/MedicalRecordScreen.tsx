/* Page Dossier Médical */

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
  TextInput,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import {
  auth,
  db,
} from "../services/firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { COLORS } from "../constants/colors";

export default function EditProfileScreen() {
  const navigation =
    useNavigation<any>();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [city, setCity] =
    useState("");

  const [cmuNumber, setCmuNumber] =
    useState("");

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData =
    async () => {
      try {
        const user =
          auth.currentUser;

        if (!user) {
          setLoading(false);
          return;
        }

        const userRef = doc(
          db,
          "users",
          user.uid
        );

        const userSnap =
          await getDoc(
            userRef
          );

        if (
          userSnap.exists()
        ) {
          const data =
            userSnap.data();

          setName(
            data.name || ""
          );

          setEmail(
            data.email || ""
          );

          setPhone(
            data.phone || ""
          );

          setCity(
            data.city ||
              ""
          );

          setCmuNumber(
            data.cmuNumber ||
              ""
          );
        }

        setLoading(false);
      } catch (error) {
        console.log(error);

        setLoading(false);
      }
    };

  const handleSave =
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

        if (
          !name.trim()
        ) {
          Alert.alert(
            "Erreur",
            "Veuillez entrer votre nom"
          );

          return;
        }

        setSaving(true);

        await updateDoc(
          doc(
            db,
            "users",
            user.uid
          ),
          {
            name,
            phone,
            city,
            cmuNumber,
            updatedAt:
              new Date(),
          }
        );

        Alert.alert(
          "Succès",
          "Profil mis à jour avec succès"
        );

        navigation.goBack();
      } catch (error) {
        console.log(error);

        Alert.alert(
          "Erreur",
          "Impossible de mettre à jour le profil"
        );
      } finally {
        setSaving(false);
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
    <>
      <StatusBar
        barStyle="dark-content"
      />

      <SafeAreaView
        style={
          styles.safeArea
        }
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
            Modifier profil
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Modifiez vos
            informations
            personnelles
          </Text>

          <View
            style={
              styles.avatarSection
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
                👨🏽
              </Text>
            </View>

            <TouchableOpacity
              style={
                styles.cameraButton
              }
            >
              <MaterialIcons
                name="photo-camera"
                size={20}
                color={
                  COLORS.white
                }
              />
            </TouchableOpacity>
          </View>

          <View
            style={
              styles.form
            }
          >
            <Text
              style={
                styles.label
              }
            >
              Nom complet
            </Text>

            <TextInput
              style={
                styles.input
              }
              value={name}
              onChangeText={
                setName
              }
              placeholder="Votre nom"
              placeholderTextColor="#999"
            />

            <Text
              style={
                styles.label
              }
            >
              Adresse e-mail
            </Text>

            <TextInput
              style={
                styles.input
              }
              value={email}
              editable={false}
              placeholder="Votre email"
              placeholderTextColor="#999"
              keyboardType="email-address"
            />

            <Text
              style={
                styles.label
              }
            >
              Téléphone
            </Text>

            <TextInput
              style={
                styles.input
              }
              value={phone}
              onChangeText={
                setPhone
              }
              placeholder="Téléphone"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
            />

            <Text
              style={
                styles.label
              }
            >
              Ville
            </Text>

            <TextInput
              style={
                styles.input
              }
              value={city}
              onChangeText={
                setCity
              }
              placeholder="Ville"
              placeholderTextColor="#999"
            />

            <Text
              style={
                styles.label
              }
            >
              Numéro CMU
            </Text>

            <TextInput
              style={
                styles.input
              }
              value={cmuNumber}
              onChangeText={
                setCmuNumber
              }
              placeholder="CMU-CI-000000"
              placeholderTextColor="#999"
            />

            <TouchableOpacity
              style={
                styles.saveButton
              }
              activeOpacity={
                0.8
              }
              onPress={
                handleSave
              }
              disabled={
                saving
              }
            >
              {saving ? (
                <ActivityIndicator
                  color="#fff"
                />
              ) : (
                <Text
                  style={
                    styles.saveButtonText
                  }
                >
                  Enregistrer
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles =
  StyleSheet.create({
    loadingContainer:
      {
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
      paddingBottom: 120,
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
      marginTop: 8,
      color:
        COLORS.gray,
      fontSize: 14,
      marginBottom: 28,
    },

    avatarSection: {
      alignItems:
        "center",
      marginBottom: 34,
    },

    avatarBox: {
      width: 130,
      height: 130,
      borderRadius: 40,
      backgroundColor:
        COLORS.primary,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    avatar: {
      fontSize: 66,
    },

    cameraButton: {
      width: 46,
      height: 46,
      borderRadius: 16,
      backgroundColor:
        COLORS.orange,
      justifyContent:
        "center",
      alignItems:
        "center",
      position:
        "absolute",
      bottom: 0,
      right: 110,
    },

    form: {
      backgroundColor:
        COLORS.white,
      borderRadius: 30,
      padding: 24,
    },

    label: {
      fontSize: 14,
      fontWeight: "700",
      color:
        COLORS.black,
      marginBottom: 10,
    },

    input: {
      height: 58,
      backgroundColor:
        "#F3F4F6",
      borderRadius: 18,
      paddingHorizontal: 18,
      marginBottom: 22,
      fontSize: 14,
      color:
        COLORS.black,
    },

    saveButton: {
      height: 60,
      backgroundColor:
        COLORS.primary,
      borderRadius: 22,
      justifyContent:
        "center",
      alignItems:
        "center",
      marginTop: 10,
    },

    saveButtonText: {
      color:
        COLORS.white,
      fontWeight: "bold",
      fontSize: 16,
    },
  });