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
  ActivityIndicator,
} from "react-native";

import {
  useNavigation,
} from "@react-navigation/native";

import {
  Ionicons,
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

export default function ChatScreen() {
  const navigation =
    useNavigation<any>();

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [conversations, setConversations] =
    useState<any[]>([]);

  useEffect(() => {
    const currentUser =
      auth.currentUser;

    if (!currentUser) {
      setLoading(false);
      return;
    }

    /**
     * ✅ SECURE QUERY
     * On lit seulement
     * les conversations
     * du user connecté
     */

    const q = query(
      collection(
        db,
        "messages"
      ),

      where(
        "participants",
        "array-contains",
        currentUser.uid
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
          const chatsMap =
            new Map();

          snapshot.forEach(
            (doc) => {
              const data =
                doc.data();

              const otherUserName =
                data.senderId ===
                currentUser.uid
                  ? data.receiverName
                  : data.senderName;

              if (
                !chatsMap.has(
                  data.conversationId
                )
              ) {
                chatsMap.set(
                  data.conversationId,
                  {
                    id: data.conversationId,

                    name:
                      otherUserName ||
                      "Médecin",

                    avatar:
                      "👨‍⚕️",

                    speciality:
                      data.speciality ||
                      "Médecin",

                    lastMessage:
                      data.text ||
                      "",

                    time:
                      "Maintenant",

                    doctorId:
                      data.doctorId ||
                      "",
                  }
                );
              }
            }
          );

          setConversations(
            Array.from(
              chatsMap.values()
            )
          );

          setLoading(false);
        },

        (error) => {
          console.log(error);

          setLoading(false);
        }
      );

    return () =>
      unsubscribe();
  }, []);

  const filteredChats =
    conversations.filter(
      (item) =>
        item.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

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
        {/* HEADER */}
        <View
          style={
            styles.header
          }
        >
          <View>
            <Text
              style={
                styles.title
              }
            >
              Messages
            </Text>

            <Text
              style={
                styles.subtitle
              }
            >
              Vos discussions
              médicales
            </Text>
          </View>

          <TouchableOpacity
            style={
              styles.newChatButton
            }
          >
            <Ionicons
              name="create-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View
          style={
            styles.searchBox
          }
        >
          <Ionicons
            name="search"
            size={18}
            color="#999"
          />

          <TextInput
            placeholder="Rechercher..."
            placeholderTextColor="#999"
            style={
              styles.searchInput
            }
            value={search}
            onChangeText={
              setSearch
            }
          />
        </View>

        {/* EMPTY */}
        {filteredChats.length ===
        0 ? (
          <View
            style={
              styles.emptyBox
            }
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={90}
              color="#CCC"
            />

            <Text
              style={
                styles.emptyTitle
              }
            >
              Aucun message
            </Text>

            <Text
              style={
                styles.emptyText
              }
            >
              Vos conversations
              apparaîtront ici.
            </Text>
          </View>
        ) : (
          filteredChats.map(
            (item) => (
              <TouchableOpacity
                key={item.id}
                style={
                  styles.chatCard
                }
                activeOpacity={
                  0.8
                }
                onPress={() =>
                  navigation.navigate(
                    "ChatDetails",
                    {
                      chat:
                        item,
                    }
                  )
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
                      item.avatar
                    }
                  </Text>
                </View>

                <View
                  style={{
                    flex: 1,
                  }}
                >
                  <View
                    style={
                      styles.topRow
                    }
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
                        styles.time
                      }
                    >
                      {
                        item.time
                      }
                    </Text>
                  </View>

                  <Text
                    style={
                      styles.speciality
                    }
                  >
                    {
                      item.speciality
                    }
                  </Text>

                  <Text
                    numberOfLines={
                      1
                    }
                    style={
                      styles.lastMessage
                    }
                  >
                    {
                      item.lastMessage
                    }
                  </Text>
                </View>
              </TouchableOpacity>
            )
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
        "#F4F7F5",
    },

    container: {
      flex: 1,
      backgroundColor:
        "#F4F7F5",
      paddingTop: 20,
      paddingHorizontal: 20,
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

    newChatButton: {
      width: 52,
      height: 52,
      borderRadius: 18,
      backgroundColor:
        COLORS.primary,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    searchBox: {
      height: 56,
      backgroundColor:
        "#fff",
      borderRadius: 18,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 26,
    },

    searchInput: {
      flex: 1,
      marginLeft: 10,
      color:
        COLORS.black,
    },

    emptyBox: {
      marginTop: 120,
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

    chatCard: {
      backgroundColor:
        "#fff",
      borderRadius: 24,
      padding: 16,
      flexDirection: "row",
      alignItems:
        "center",
      marginBottom: 16,
    },

    avatarBox: {
      width: 68,
      height: 68,
      borderRadius: 22,
      backgroundColor:
        "#E8F7EF",
      justifyContent:
        "center",
      alignItems:
        "center",
      marginRight: 14,
    },

    avatar: {
      fontSize: 34,
    },

    topRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems:
        "center",
    },

    name: {
      fontSize: 16,
      fontWeight: "bold",
      color:
        COLORS.black,
    },

    time: {
      color:
        COLORS.gray,
      fontSize: 12,
    },

    speciality: {
      marginTop: 4,
      color:
        COLORS.primary,
      fontWeight: "600",
      fontSize: 13,
    },

    lastMessage: {
      marginTop: 6,
      color:
        COLORS.gray,
      fontSize: 13,
    },
  });