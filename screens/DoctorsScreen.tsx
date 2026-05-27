/* Page Médecins */

import React, { useState } from "react";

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

import {
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import { COLORS } from "../constants/colors";

export default function DoctorsScreen() {
  const navigation = useNavigation<any>();

  const [search, setSearch] = useState("");

  const doctors = [
    {
      id: 1,
      name: "Dr. Bamba Seydou",
      speciality: "Médecin Généraliste",
      location: "Cocody, Abidjan",
      rating: "4.9",
      experience: "8 ans",
      price: "5 000 FCFA",
      avatar: "👨‍⚕️",
    },
    {
      id: 2,
      name: "Dr. Koné Aminata",
      speciality: "Pédiatre",
      location: "Plateau, Abidjan",
      rating: "4.8",
      experience: "6 ans",
      price: "7 000 FCFA",
      avatar: "👩‍⚕️",
    },
    {
      id: 3,
      name: "Dr. Yao Christian",
      speciality: "Cardiologue",
      location: "Marcory, Abidjan",
      rating: "4.7",
      experience: "10 ans",
      price: "10 000 FCFA",
      avatar: "👨‍⚕️",
    },
    {
      id: 4,
      name: "Dr. Ahou Jeanne",
      speciality: "Dermatologue",
      location: "Yopougon, Abidjan",
      rating: "4.9",
      experience: "7 ans",
      price: "8 000 FCFA",
      avatar: "👩‍⚕️",
    },
  ];

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      doctor.speciality
        .toLowerCase()
        .includes(search.toLowerCase())
  );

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
              <Text style={styles.title}>
                Médecins
              </Text>

              <TouchableOpacity
                style={styles.filterButton}
              >
                <Ionicons
                  name="options"
                  size={22}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.subtitle}>
              Trouvez rapidement un
              spécialiste.
            </Text>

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
                value={search}
                onChangeText={setSearch}
              />
            </View>

            <View style={styles.categories}>
              <TouchableOpacity
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor:
                      COLORS.primary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        COLORS.white,
                    },
                  ]}
                >
                  Généraliste
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.categoryCard}
              >
                <Text
                  style={styles.categoryText}
                >
                  Pédiatre
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.categoryCard}
              >
                <Text
                  style={styles.categoryText}
                >
                  Cardio
                </Text>
              </TouchableOpacity>
            </View>

            {filteredDoctors.map(
              (doctor) => (
                <TouchableOpacity
                  key={doctor.id}
                  style={
                    styles.doctorCard
                  }
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate(
                      "DoctorDetails",
                      {
                        doctor,
                      }
                    )
                  }
                >
                  <View
                    style={
                      styles.topRow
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
                        numberOfLines={
                          1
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
                        numberOfLines={
                          1
                        }
                      >
                        {
                          doctor.speciality
                        }
                      </Text>

                      <View
                        style={
                          styles.locationRow
                        }
                      >
                        <Ionicons
                          name="location"
                          size={13}
                          color={
                            COLORS.gray
                          }
                        />

                        <Text
                          style={
                            styles.location
                          }
                          numberOfLines={
                            1
                          }
                        >
                          {
                            doctor.location
                          }
                        </Text>
                      </View>
                    </View>

                    <View
                      style={
                        styles.ratingBox
                      }
                    >
                      <Ionicons
                        name="star"
                        size={14}
                        color="#F59E0B"
                      />

                      <Text
                        style={
                          styles.rating
                        }
                      >
                        {
                          doctor.rating
                        }
                      </Text>
                    </View>
                  </View>

                  <View
                    style={
                      styles.bottomRow
                    }
                  >
                    <View
                      style={
                        styles.infoRow
                      }
                    >
                      <MaterialIcons
                        name="work"
                        size={16}
                        color={
                          COLORS.primary
                        }
                      />

                      <Text
                        style={
                          styles.infoText
                        }
                      >
                        {
                          doctor.experience
                        }
                      </Text>
                    </View>

                    <Text
                      style={
                        styles.price
                      }
                    >
                      {
                        doctor.price
                      }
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
                        styles.consultText
                      }
                    >
                      Consulter
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              )
            )}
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
    paddingTop: 18,
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.black,
  },

  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  subtitle: {
    marginTop: 8,
    color: COLORS.gray,
    fontSize: 14,
    marginBottom: 24,
  },

  searchBox: {
    height: 58,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.black,
  },

  categories: {
    flexDirection: "row",
    marginBottom: 24,
  },

  categoryCard: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16,
    marginRight: 12,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.black,
  },

  doctorCard: {
    backgroundColor:
      "rgba(255,255,255,0.95)",
    borderRadius: 28,
    padding: 18,
    marginBottom: 20,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.08,
    shadowRadius: 18,

    elevation: 6,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  avatar: {
    fontSize: 38,
  },

  doctorName: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.black,
  },

  speciality: {
    marginTop: 5,
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 13,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  location: {
    marginLeft: 5,
    color: COLORS.gray,
    fontSize: 12,
    flex: 1,
  },

  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 10,
  },

  rating: {
    marginLeft: 4,
    color: "#B45309",
    fontWeight: "bold",
    fontSize: 12,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoText: {
    marginLeft: 6,
    color: COLORS.gray,
    fontSize: 13,
    fontWeight: "600",
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  consultButton: {
    marginTop: 18,
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  consultText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 15,
  },
});