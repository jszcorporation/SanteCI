import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import * as DocumentPicker from "expo-document-picker";

import { Ionicons, MaterialIcons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import { auth, db } from "../services/firebase";

import { COLORS } from "../constants/colors";

export default function UploadMedicalDocumentScreen() {
  const navigation = useNavigation<any>();

  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "medicalDocuments"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: any[] = [];

        snapshot.forEach((doc) => {
          list.push({
            id: doc.id,
            ...doc.data(),
          });
        });

        setDocuments(list);
        setLoading(false);
      },
      (error) => {
        console.log(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const formatSize = (size?: number) => {
    if (!size) return "Taille inconnue";

    const mb = size / (1024 * 1024);

    return `${mb.toFixed(1)} MB`;
  };

  const pickDocument = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Erreur", "Utilisateur non connecté");
        return;
      }

      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "image/*"],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];

      setUploading(true);

      await addDoc(collection(db, "medicalDocuments"), {
        userId: user.uid,
        name: file.name,
        size: formatSize(file.size),
        type: file.mimeType?.includes("pdf") ? "PDF" : "IMAGE",
        mimeType: file.mimeType || "",
        uri: file.uri,
        createdAt: serverTimestamp(),
      });

      Alert.alert("Succès", "Document ajouté avec succès");
    } catch (error) {
      console.log(error);

      Alert.alert("Erreur", "Impossible d’ajouter le document");
    } finally {
      setUploading(false);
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
      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.black} />
          </TouchableOpacity>

          <Text style={styles.title}>Documents médicaux</Text>

          <Text style={styles.subtitle}>Gérez vos fichiers médicaux</Text>

          <TouchableOpacity
            style={styles.uploadCard}
            activeOpacity={0.8}
            onPress={pickDocument}
            disabled={uploading}
          >
            <View style={styles.uploadIcon}>
              {uploading ? (
                <ActivityIndicator size="large" color={COLORS.primary} />
              ) : (
                <Ionicons name="cloud-upload" size={36} color={COLORS.primary} />
              )}
            </View>

            <Text style={styles.uploadTitle}>
              {uploading ? "Ajout en cours..." : "Ajouter un document"}
            </Text>

            <Text style={styles.uploadSubtitle}>
              PDF, image, ordonnance, analyse...
            </Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Mes documents</Text>

          {documents.length === 0 ? (
            <View style={styles.emptyBox}>
              <Ionicons name="folder-open-outline" size={80} color="#CFCFCF" />

              <Text style={styles.emptyTitle}>Aucun document</Text>

              <Text style={styles.emptyText}>
                Vos documents médicaux apparaîtront ici.
              </Text>
            </View>
          ) : (
            documents.map((doc) => (
              <View key={doc.id} style={styles.documentCard}>
                <View style={styles.documentLeft}>
                  <View style={styles.fileIcon}>
                    <MaterialIcons
                      name="insert-drive-file"
                      size={28}
                      color={COLORS.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.documentName} numberOfLines={1}>
                      {doc.name}
                    </Text>

                    <Text style={styles.documentInfo}>
                      {doc.type} • {doc.size}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity>
                  <Ionicons name="ellipsis-vertical" size={20} color="#999" />
                </TouchableOpacity>
              </View>
            ))
          )}

          <View style={{ height: 80 }} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F4F7F5",
    justifyContent: "center",
    alignItems: "center",
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7F5",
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
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 8,
    color: COLORS.gray,
    fontSize: 14,
    marginBottom: 30,
  },

  uploadCard: {
    backgroundColor: COLORS.white,
    borderRadius: 32,
    paddingVertical: 38,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
  },

  uploadIcon: {
    width: 90,
    height: 90,
    borderRadius: 30,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  uploadTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.black,
  },

  uploadSubtitle: {
    marginTop: 10,
    color: COLORS.gray,
    textAlign: "center",
    lineHeight: 22,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 18,
  },

  emptyBox: {
    alignItems: "center",
    marginTop: 60,
  },

  emptyTitle: {
    marginTop: 18,
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.black,
  },

  emptyText: {
    marginTop: 8,
    color: COLORS.gray,
    textAlign: "center",
  },

  documentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 16,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  documentLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  fileIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  documentName: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.black,
  },

  documentInfo: {
    marginTop: 5,
    color: COLORS.gray,
    fontSize: 13,
  },
});