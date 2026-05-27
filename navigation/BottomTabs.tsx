import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import DoctorsScreen from "../screens/DoctorsScreen";
import ChatScreen from "../screens/ChatScreen";
import AppointmentsScreen from "../screens/AppointmentsScreen";
import ProfileScreen from "../screens/ProfileScreen";

import { COLORS } from "../constants/colors";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          height: 75,
          borderTopWidth: 0,
          elevation: 15,
          backgroundColor: COLORS.white,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          paddingTop: 8,
          paddingBottom: 8,
        },

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#999",

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
        },

        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === "Accueil") {
            return (
              <Ionicons
                name={
                  focused
                    ? "home"
                    : "home-outline"
                }
                size={24}
                color={color}
              />
            );
          }

          if (route.name === "Médecins") {
            return (
              <FontAwesome5
                name="user-md"
                size={22}
                color={color}
              />
            );
          }

          if (route.name === "Chat") {
            return (
              <Ionicons
                name={
                  focused
                    ? "chatbubble"
                    : "chatbubble-outline"
                }
                size={23}
                color={color}
              />
            );
          }

          if (
            route.name === "Rendez-vous"
          ) {
            return (
              <MaterialIcons
                name="event-note"
                size={24}
                color={color}
              />
            );
          }

          if (route.name === "Profil") {
            return (
              <Ionicons
                name={
                  focused
                    ? "person"
                    : "person-outline"
                }
                size={24}
                color={color}
              />
            );
          }
        },
      })}
    >
      <Tab.Screen
        name="Accueil"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Médecins"
        component={DoctorsScreen}
      />

      <Tab.Screen
        name="Chat"
        component={ChatScreen}
      />

      <Tab.Screen
        name="Rendez-vous"
        component={AppointmentsScreen}
      />

      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}