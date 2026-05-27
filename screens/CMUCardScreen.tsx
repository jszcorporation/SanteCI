/* Page Carte CMU */

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { COLORS } from "../constants/colors";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

export default function CMUCardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Ma Carte CMU
          </Text>

          <Text style={styles.subtitle}>
            Couverture Maladie Universelle
          </Text>
        </View>

        {/* CMU CARD */}
        <View style={styles.card}>
          {/* TOP */}
          <View style={styles.cardTop}>
            <View>
              <Text style={styles.country}>
                RÉPUBLIQUE DE CÔTE D’IVOIRE
              </Text>

              <Text style={styles.cmuText}>
                CARTE D’ASSURÉ
              </Text>
            </View>

            <View style={styles.flag}>
              <View
                style={styles.orange}
              />

              <View
                style={styles.white}
              />

              <View
                style={styles.green}
              />
            </View>
          </View>

          {/* PHOTO + INFOS */}
          <View style={styles.userSection}>
            <View style={styles.photoBox}>
              <Ionicons
                name="person"
                size={55}
                color="#999"
              />
            </View>

            <View style={styles.userInfos}>
              <Text style={styles.name}>
                JORDI STIFLER ZADI
              </Text>

              <Text style={styles.info}>
                N° CMU :
              </Text>

              <Text style={styles.value}>
                CMU-CI-0123456789
              </Text>

              <Text style={styles.info}>
                Né le :
              </Text>

              <Text style={styles.value}>
                07/03/2000
              </Text>
            </View>
          </View>

          {/* QR */}
          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.valid}>
                Valide jusqu’en
              </Text>

              <Text
                style={styles.validDate}
              >
                2028
              </Text>
            </View>

            <View style={styles.qrBox}>
              <MaterialIcons
                name="qr-code"
                size={70}
                color="#111"
              />
            </View>
          </View>
        </View>

        {/* ACTIONS */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="download"
              size={20}
              color={COLORS.primary}
            />

            <Text
              style={styles.actionText}
            >
              Télécharger
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="share-social"
              size={20}
              color={COLORS.primary}
            />

            <Text
              style={styles.actionText}
            >
              Partager
            </Text>
          </TouchableOpacity>
        </View>

        {/* INFOS */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Informations personnelles
          </Text>

          <View style={styles.infoRow}>
            <FontAwesome5
              name="map-marker-alt"
              size={16}
              color={COLORS.primary}
            />

            <Text
              style={styles.infoRowText}
            >
              Cocody, Abidjan
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="call"
              size={18}
              color={COLORS.primary}
            />

            <Text
              style={styles.infoRowText}
            >
              +225 07 00 00 00 00
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="mail"
              size={18}
              color={COLORS.primary}
            />

            <Text
              style={styles.infoRowText}
            >
              jordi@gmail.com
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 5,
    color: COLORS.gray,
    fontSize: 14,
  },

  card: {
    backgroundColor: "#E9F2E6",
    borderRadius: 28,
    padding: 20,
    marginBottom: 25,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.08,

    shadowRadius: 8,

    elevation: 4,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  country: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#333",
  },

  cmuText: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: "900",
    color: "#1D4E89",
  },

  flag: {
    width: 45,
    height: 28,
    flexDirection: "row",
    borderRadius: 6,
    overflow: "hidden",
  },

  orange: {
    flex: 1,
    backgroundColor: "#FF7A00",
  },

  white: {
    flex: 1,
    backgroundColor: "#fff",
  },

  green: {
    flex: 1,
    backgroundColor: "#0B8A43",
  },

  userSection: {
    flexDirection: "row",
    marginTop: 25,
  },

  photoBox: {
    width: 90,
    height: 110,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },

  userInfos: {
    flex: 1,
    justifyContent: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 10,
  },

  info: {
    fontSize: 12,
    color: "#666",
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },

  bottomRow: {
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  valid: {
    fontSize: 12,
    color: "#666",
  },

  validDate: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.primary,
    marginTop: 4,
  },

  qrBox: {
    width: 90,
    height: 90,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  actionBtn: {
    flex: 1,
    height: 58,
    backgroundColor: "#fff",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginHorizontal: 5,
  },

  actionText: {
    marginLeft: 8,
    fontWeight: "700",
    color: COLORS.primary,
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.black,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  infoRowText: {
    marginLeft: 12,
    color: "#333",
    fontSize: 15,
  },
});