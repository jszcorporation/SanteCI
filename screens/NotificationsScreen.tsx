/* Page Notifications */

import React, { useEffect, useMemo, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useNavigation } from "@react-navigation/native";

import { onAuthStateChanged } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";

import { auth, db } from "../services/firebase";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import { COLORS } from "../constants/colors";

export default function NotificationsScreen() {
  const navigation = useNavigation<any>();

  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const toMillis = (createdAt: any) => {
    if (!createdAt) return 0;
    if (createdAt instanceof Date) return createdAt.getTime();
    if (typeof createdAt?.toDate === "function") {
      return createdAt.toDate().getTime();
    }
    return new Date(createdAt).getTime();
  };

  const formatTimeAgo = (createdAt: any) => {
    const ms = toMillis(createdAt);
    if (!ms) return "";

    const diff = Date.now() - ms;
    const minutes = Math.floor(diff / (1000 * 60));
    if (minutes < 1) return "À l’instant";
    if (minutes < 60) return `Il y a ${minutes} min`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Il y a ${hours} h`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `Il y a ${days} j`;

    try {
      return ms
        ? `Le ${new Date(ms).toLocaleDateString("fr-FR")}`
        : "";
    } catch {
      return "";
    }
  };

  const getVisuals = (item: any) => {
    // Si le doc contient déjà les champs UI, on les réutilise.
    if (item?.iconType && item?.icon && item?.color && item?.bg) {
      return {
        iconType: item.iconType,
        icon: item.icon,
        color: item.color,
        bg: item.bg,
      };
    }

    // Sinon, on dérive depuis le type Firestore.
    switch (item?.type) {
      case "appointment":
        return {
          iconType: "ion",
          icon: "calendar",
          color: COLORS.primary,
          bg: "#E8F7EF",
        };
      case "prescription":
        return {
          iconType: "material",
          icon: "description",
          color: COLORS.orange,
          bg: "#FFF2E6",
        };
      case "chat":
        return {
          iconType: "ion",
          icon: "chatbubble",
          color: "#2563EB",
          bg: "#EAF1FF",
        };
      case "pharmacy":
        return {
          iconType: "fontawesome",
          icon: "clinic-medical",
          color: "#16A34A",
          bg: "#DCFCE7",
        };
      default:
        return {
          iconType: "ion",
          icon: "notifications",
          color: COLORS.primary,
          bg: "#E8F7EF",
        };
    }
  };

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => n?.unread).length;
  }, [notifications]);

  useEffect(() => {
    let unsubscribeNotifications: null | (() => void) =
      null;

    const unsubscribeAuth = onAuthStateChanged(
      auth,
      (user) => {
        if (unsubscribeNotifications) {
          unsubscribeNotifications();
          unsubscribeNotifications = null;
        }

        if (!user) {
          setNotifications([]);
          setLoading(false);
          return;
        }

        const q = query(
          collection(db, "notifications"),
          where("userId", "==", user.uid)
        );

        unsubscribeNotifications = onSnapshot(
          q,
          (snapshot) => {
            const items: any[] = snapshot.docs.map((d) => ({
              id: d.id,
              ...d.data(),
            }));

            items.sort(
              (a, b) =>
                toMillis(b.createdAt) -
                toMillis(a.createdAt)
            );

            setNotifications(items);
            setLoading(false);
          },
          (error) => {
            console.log(error);
            setNotifications([]);
            setLoading(false);
          }
        );
      }
    );

    return () => {
      if (unsubscribeNotifications) {
        unsubscribeNotifications();
      }
      unsubscribeAuth();
    };
  }, []);

  const renderIcon = (item: any) => {
    if (item.iconType === "material") {
      return (
        <MaterialIcons
          name={item.icon}
          size={25}
          color={item.color}
        />
      );
    }

    if (item.iconType === "fontawesome") {
      return (
        <FontAwesome5
          name={item.icon}
          size={22}
          color={item.color}
        />
      );
    }

    return (
      <Ionicons
        name={item.icon}
        size={25}
        color={item.color}
      />
    );
  };

  const handleNotificationPress = (item: any) => {
    if (item?.type === "appointment") {
      navigation.navigate("Home", { screen: "Rendez-vous" });
      return;
    }

    // Fallback: retour accueil si on ne sait pas gérer le type.
    navigation.navigate("Home");
  };

  return (
    <>
      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Notifications</Text>

              <Text style={styles.subtitle}>
                Vos alertes médicales récentes
              </Text>
            </View>

            <TouchableOpacity
              style={styles.bellBox}
              onPress={() => navigation.navigate("Home")}
              activeOpacity={0.85}
            >
              <Ionicons
                name="home"
                size={24}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>
              {unreadCount === 0
                ? "Aucune notification"
                : unreadCount === 1
                  ? "1 nouvelle notification"
                  : `${unreadCount} nouvelles notifications`}
            </Text>

            <Text style={styles.summaryText}>
              Consultez vos alertes importantes SantéCI.
            </Text>
          </View>

          {loading ? (
            <View style={styles.loadingWrap}>
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
              />
            </View>
          ) : notifications.length === 0 ? (
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>
                Aucune notification pour le moment.
              </Text>
            </View>
          ) : (
            notifications.map((item) => {
              const visual = getVisuals(item);
              const timeLabel = formatTimeAgo(item.createdAt);

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.card,
                    item.unread && styles.unreadCard,
                  ]}
                  activeOpacity={0.85}
                  onPress={() =>
                    handleNotificationPress(item)
                  }
                >
                  <View
                    style={[
                      styles.iconBox,
                      {
                        backgroundColor: visual.bg,
                      },
                    ]}
                  >
                    {renderIcon(visual)}
                  </View>

                  <View style={styles.content}>
                    <View style={styles.topRow}>
                      <Text
                        style={styles.notificationTitle}
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>

                      {item.unread && <View style={styles.dot} />}
                    </View>

                    <Text style={styles.message}>{item.message}</Text>

                    <View style={styles.bottomRow}>
                      <Text style={styles.time}>
                        {timeLabel}
                      </Text>

                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color="#A1A1AA"
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7F5",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.black,
  },

  subtitle: {
    marginTop: 6,
    color: COLORS.gray,
    fontSize: 14,
  },

  bellBox: {
    width: 54,
    height: 54,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    padding: 22,
    marginBottom: 24,
  },

  summaryTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },

  summaryText: {
    marginTop: 8,
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    lineHeight: 20,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 16,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "flex-start",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  unreadCard: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  notificationTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.black,
    flex: 1,
    marginRight: 10,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.orange,
  },

  message: {
    marginTop: 7,
    color: COLORS.gray,
    fontSize: 13,
    lineHeight: 20,
  },

  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  time: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 12,
  },

  loadingWrap: {
    marginTop: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyWrap: {
    marginTop: 14,
    paddingVertical: 26,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    color: COLORS.gray,
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
});