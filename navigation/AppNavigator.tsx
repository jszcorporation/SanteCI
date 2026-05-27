import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";

import DoctorDetailsScreen from "../screens/DoctorDetailsScreen";
import DoctorDashboardScreen from "../screens/DoctorDashboardScreen";
import ChatDetailsScreen from "../screens/ChatDetailsScreen";
import VideoCallScreen from "../screens/VideoCallScreen";
import BookingScreen from "../screens/BookingScreen";
import PaymentScreen from "../screens/PaymentScreen";
import PaymentSuccessScreen from "../screens/PaymentSuccessScreen";
import PrescriptionScreen from "../screens/PrescriptionScreen";
import PharmacyScreen from "../screens/PharmacyScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import MedicalRecordScreen from "../screens/MedicalRecordScreen";
import PaymentsHistoryScreen from "../screens/PaymentsHistoryScreen";

import BottomTabs from "./BottomTabs";

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;

  DoctorDetails: {
    doctor: any;
  };

  DoctorDashboard: undefined;

  ChatDetails: {
    chat: any;
  };

  VideoCall: undefined;

  Booking: {
    doctor: any;
  };

  Payment: {
    doctor: any;
  };

  PaymentSuccess: undefined;

  Prescription: undefined;
  Pharmacy: undefined;
  Notifications: undefined;
  MedicalRecord: undefined;
  PaymentsHistory: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />

        <Stack.Screen name="Onboarding" component={OnboardingScreen} />

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="Register" component={RegisterScreen} />

        <Stack.Screen name="Home" component={BottomTabs} />

        <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />

        <Stack.Screen name="DoctorDashboard" component={DoctorDashboardScreen} />

        <Stack.Screen name="ChatDetails" component={ChatDetailsScreen} />

        <Stack.Screen name="VideoCall" component={VideoCallScreen} />

        <Stack.Screen name="Booking" component={BookingScreen} />

        <Stack.Screen name="Payment" component={PaymentScreen} />

        <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />

        <Stack.Screen name="Prescription" component={PrescriptionScreen} />

        <Stack.Screen name="Pharmacy" component={PharmacyScreen} />

        <Stack.Screen name="Notifications" component={NotificationsScreen} />

        <Stack.Screen name="MedicalRecord" component={MedicalRecordScreen} />

        <Stack.Screen name="PaymentsHistory" component={PaymentsHistoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}