/* Page Détails Chat */

import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useNavigation, useRoute } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";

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

export default function ChatDetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const chat =
    route.params?.chat || {
      id: "doctor_default",
      name: "Dr. Bamba Seydou",
      avatar: "👨‍⚕️",
    };

  const user = auth.currentUser;

  const conversationId = user
    ? `${user.uid}_${chat.id || chat.name}`
    : `guest_${chat.id || chat.name}`;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      where("conversationId", "==", conversationId),
      orderBy("createdAt", "asc")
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

        setMessages(list);
        setLoading(false);
      },
      (error) => {
        console.log(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [conversationId]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    if (!user) {
      alert("Utilisateur non connecté");
      return;
    }

    const text = message.trim();
    setMessage("");

    await addDoc(collection(db, "messages"), {
      conversationId,
      senderId: user.uid,
      receiverName: chat.name,
      text,
      createdAt: serverTimestamp(),
    });
  };

  return (
    <>
      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.black} />
            </TouchableOpacity>

            <View style={styles.avatarBox}>
              <Text style={styles.avatar}>{chat.avatar}</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {chat.name}
              </Text>

              <Text style={styles.status}>● En ligne</Text>
            </View>

            <TouchableOpacity
              style={styles.callButton}
              onPress={() => navigation.navigate("VideoCall")}
            >
              <Ionicons name="videocam" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
          ) : (
            <ScrollView
              style={styles.messages}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <Text style={styles.date}>Aujourd’hui</Text>

              {messages.length === 0 ? (
                <Text style={styles.emptyText}>
                  Aucun message pour le moment.
                </Text>
              ) : (
                messages.map((item) => {
                  const isMe = item.senderId === user?.uid;

                  return (
                    <View
                      key={item.id}
                      style={isMe ? styles.messageRight : styles.messageLeft}
                    >
                      <Text
                        style={
                          isMe ? styles.messageTextWhite : styles.messageText
                        }
                      >
                        {item.text}
                      </Text>
                    </View>
                  );
                })
              )}
            </ScrollView>
          )}

          <View style={styles.inputBox}>
            <TouchableOpacity style={styles.attachButton}>
              <Ionicons name="add" size={24} color={COLORS.primary} />
            </TouchableOpacity>

            <TextInput
              placeholder="Écrire un message..."
              placeholderTextColor="#999"
              style={styles.input}
              value={message}
              onChangeText={setMessage}
            />

            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Ionicons name="send" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F0F4F2",
  },

  container: {
    flex: 1,
  },

  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  avatarBox: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatar: {
    fontSize: 28,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.black,
  },

  status: {
    marginTop: 2,
    fontSize: 12,
    color: "#22C55E",
    fontWeight: "600",
  },

  callButton: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  loadingBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  messages: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  date: {
    textAlign: "center",
    color: COLORS.gray,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 18,
  },

  emptyText: {
    textAlign: "center",
    color: COLORS.gray,
    marginTop: 50,
  },

  messageLeft: {
    maxWidth: "80%",
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 22,
    borderBottomLeftRadius: 6,
    marginBottom: 16,
  },

  messageRight: {
    maxWidth: "80%",
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 22,
    borderBottomRightRadius: 6,
    marginBottom: 16,
    alignSelf: "flex-end",
  },

  messageText: {
    color: COLORS.black,
    fontSize: 14,
    lineHeight: 22,
  },

  messageTextWhite: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 22,
  },

  inputBox: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 8,
  },

  attachButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#E8F7EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: "#F3F4F6",
    borderRadius: 25,
    paddingHorizontal: 18,
    fontSize: 14,
    color: COLORS.black,
  },

  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
});