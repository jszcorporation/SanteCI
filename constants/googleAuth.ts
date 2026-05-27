import type { AuthSessionResult } from "expo-auth-session";

/**
 * Google OAuth — SantéCI
 *
 * Expo Go :
 * utilise le Web Client OAuth
 * + proxy Expo auth.expo.io
 */

export const GOOGLE_WEB_CLIENT_ID =
  "1086147205445-uuvkt4hppeb6afu4s2cd3mjrirmftlvs.apps.googleusercontent.com";

/**
 * Plus tard pour APK / EAS
 */
export const GOOGLE_ANDROID_CLIENT_ID = "";
export const GOOGLE_IOS_CLIENT_ID = "";

export const GOOGLE_AUTH_REQUEST_CONFIG = {
  expoClientId: GOOGLE_WEB_CLIENT_ID,

  webClientId: GOOGLE_WEB_CLIENT_ID,

  ...(GOOGLE_ANDROID_CLIENT_ID
    ? {
        androidClientId:
          GOOGLE_ANDROID_CLIENT_ID,
      }
    : {}),

  ...(GOOGLE_IOS_CLIENT_ID
    ? {
        iosClientId:
          GOOGLE_IOS_CLIENT_ID,
      }
    : {}),

  scopes: ["profile", "email"],
};

export type GooglePromptAsync = (
  options?: Record<string, unknown>
) => Promise<AuthSessionResult>;

/**
 * Force Expo proxy auth.expo.io
 */
export const promptGoogleSignIn = (
  promptAsync: GooglePromptAsync
) =>
  promptAsync({
    useProxy: true,
  } as any);