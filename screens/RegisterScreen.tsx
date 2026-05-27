import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

import {
  createUserWithEmailAndPassword,
  signInWithCredential,
  GoogleAuthProvider,
} from "firebase/auth";

import { doc, getDoc, setDoc } from "firebase/firestore";

import { auth, db } from "../services/firebase";
import { COLORS } from "../constants/colors";

import {
  GOOGLE_AUTH_REQUEST_CONFIG,
  promptGoogleSignIn,
} from "../constants/googleAuth";

import { getFirebaseErrorMessage } from "../constants/firebaseErrors";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

WebBrowser.maybeCompleteAuthSession();

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest(
    GOOGLE_AUTH_REQUEST_CONFIG
  );

  useEffect(() => {
    handleGoogleResponse();
  }, [response]);

  const ensureUserDocument = async (user: any) => {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        name: user.displayName || "Utilisateur",
        email: user.email || "",
        phone: "",
        role: "patient",
        city: "Abidjan",
        cmuNumber: "CMU-CI-000000",
        photo: "",
        createdAt: new Date(),
      });
    }
  };

  const handleGoogleResponse = async () => {
    if (response?.type !== "success") return;

    try {
      const idToken = response.params.id_token;

      const credential = GoogleAuthProvider.credential(idToken);

      const userCredential = await signInWithCredential(auth, credential);

      await ensureUserDocument(userCredential.user);

      navigation.replace("Home");
    } catch (error: any) {
      Alert.alert("Erreur", getFirebaseErrorMessage(error.code));
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Erreur", "Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        phone,
        role: "patient",
        city: "Abidjan",
        cmuNumber: "CMU-CI-000000",
        photo: "",
        createdAt: new Date(),
      });

      Alert.alert("Succès", "Compte créé avec succès");

      navigation.replace("Home");
    } catch (error: any) {
      Alert.alert("Erreur", getFirebaseErrorMessage(error.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.topSection}>
              <View style={styles.logoBox}>
                <View style={styles.crossVertical} />
                <View style={styles.crossHorizontal} />

                <View style={styles.orangeCircle}>
                  <View style={styles.whiteDot} />
                </View>
              </View>

              <Text style={styles.brand}>
                Santé<Text style={styles.brandOrange}>CI</Text>
              </Text>

              <Text style={styles.subtitle}>Créez votre compte SantéCI</Text>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.label}>Nom complet</Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="person"
                  size={22}
                  color="#888"
                  style={styles.inputIcon}
                />

                <TextInput
                  placeholder="Votre nom"
                  placeholderTextColor="#999"
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <Text style={styles.label}>Adresse e-mail</Text>

              <View style={styles.inputContainer}>
                <MaterialIcons
                  name="email"
                  size={22}
                  color="#888"
                  style={styles.inputIcon}
                />

                <TextInput
                  placeholder="exemple@gmail.com"
                  placeholderTextColor="#999"
                  style={styles.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <Text style={styles.label}>Téléphone</Text>

              <View style={styles.inputContainer}>
                <FontAwesome5
                  name="phone-alt"
                  size={18}
                  color="#888"
                  style={styles.inputIcon}
                />

                <TextInput
                  placeholder="+225 07 00 00 00 00"
                  placeholderTextColor="#999"
                  style={styles.input}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>

              <Text style={styles.label}>Mot de passe</Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed"
                  size={22}
                  color="#888"
                  style={styles.inputIcon}
                />

                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#999"
                  secureTextEntry
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={handleRegister}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Création..." : "Créer un compte"}
                </Text>
              </TouchableOpacity>

              <View style={styles.orContainer}>
                <View style={styles.line} />

                <Text style={styles.orText}>OU</Text>

                <View style={styles.line} />
              </View>

              <TouchableOpacity
                style={styles.googleButton}
                activeOpacity={0.8}
                disabled={!request}
                onPress={() => promptGoogleSignIn(promptAsync)}
              >
                <Image
                  source={require("../assets/google-logo.png")}
                  style={styles.googleImage}
                  resizeMode="contain"
                />

                <Text style={styles.googleText}>Continuer avec Google</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginText}>
                  Déjà un compte ? Se connecter
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  keyboardView: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    backgroundColor: COLORS.primary,
  },

  topSection: {
    alignItems: "center",
    paddingTop: 42,
    paddingBottom: 28,
  },

  logoBox: {
    width: 92,
    height: 92,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.14)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
    position: "relative",
  },

  crossVertical: {
    position: "absolute",
    width: 20,
    height: 56,
    borderRadius: 8,
    backgroundColor: "#fff",
  },

  crossHorizontal: {
    position: "absolute",
    width: 56,
    height: 20,
    borderRadius: 8,
    backgroundColor: "#fff",
  },

  orangeCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.orange,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
  },

  whiteDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#fff",
  },

  brand: {
    fontSize: 36,
    fontWeight: "900",
    color: "#fff",
  },

  brandOrange: {
    color: COLORS.orange,
  },

  subtitle: {
    marginTop: 10,
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    fontWeight: "500",
  },

  formCard: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 34,
    paddingBottom: 90,
    minHeight: 720,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 10,
  },

  inputContainer: {
    height: 58,
    backgroundColor: "#EFEFF1",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 22,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.black,
  },

  button: {
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#D1D5DB",
  },

  orText: {
    marginHorizontal: 14,
    color: COLORS.gray,
    fontWeight: "600",
  },

  googleButton: {
    height: 58,
    backgroundColor: "#fff",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.05,

    shadowRadius: 8,

    elevation: 3,
  },

  googleImage: {
    width: 24,
    height: 24,
  },

  googleText: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.black,
  },

  loginText: {
    marginTop: 26,
    textAlign: "center",
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 15,
  },
});