import React, { useEffect } from "react";

import AppNavigator from "./navigation/AppNavigator";

import { auth, db } from "./services/firebase";

import { doc, updateDoc } from "firebase/firestore";

import { registerForPushNotificationsAsync } from "./services/notifications";

export default function App() {
  useEffect(() => {
    const setupNotifications = async () => {
      try {
        const token = await registerForPushNotificationsAsync();

        const user = auth.currentUser;

        if (token && user) {
          await updateDoc(doc(db, "users", user.uid), {
            expoPushToken: token,
          });
        }
      } catch (error) {
        console.log("Erreur notification:", error);
      }
    };

    setupNotifications();
  }, []);

  return <AppNavigator />;
}