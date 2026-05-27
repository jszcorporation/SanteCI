/* Page Appel Vidéo Réel - Agora */

import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
} from "react-native";

import {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
  RtcSurfaceView,
  IRtcEngine,
} from "react-native-agora";

import { Ionicons, MaterialIcons } from "@expo/vector-icons";

import { COLORS } from "../constants/colors";

const APP_ID = "1e8f24d5a19b49508a28175c4862d5e7";
const CHANNEL_NAME = "santeci-consultation";
const TOKEN = "null";

export default function VideoCallScreen({ navigation }: any) {
  const agoraEngineRef = useRef<IRtcEngine | null>(null);

  const [joined, setJoined] = useState(false);
  const [remoteUid, setRemoteUid] = useState<number | null>(null);
  const [micMuted, setMicMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);

  useEffect(() => {
    setupVideoCall();

    return () => {
      leaveCall();
    };
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS === "android") {
      await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        PermissionsAndroid.PERMISSIONS.CAMERA,
      ]);
    }
  };

  const setupVideoCall = async () => {
    await requestPermissions();

    const engine = createAgoraRtcEngine();
    agoraEngineRef.current = engine;

    engine.initialize({
      appId: APP_ID,
      channelProfile: ChannelProfileType.ChannelProfileCommunication,
    });

    engine.registerEventHandler({
      onJoinChannelSuccess: () => {
        setJoined(true);
      },

      onUserJoined: (_connection, uid) => {
        setRemoteUid(uid);
      },

      onUserOffline: () => {
        setRemoteUid(null);
      },
    });

    engine.enableVideo();
    engine.startPreview();

    engine.joinChannel(TOKEN, CHANNEL_NAME, 0, {
      clientRoleType: ClientRoleType.ClientRoleBroadcaster,
    });
  };

  const toggleMic = () => {
    const newValue = !micMuted;
    setMicMuted(newValue);
    agoraEngineRef.current?.muteLocalAudioStream(newValue);
  };

  const toggleCamera = () => {
    const newValue = !cameraOff;
    setCameraOff(newValue);
    agoraEngineRef.current?.muteLocalVideoStream(newValue);
  };

  const leaveCall = () => {
    agoraEngineRef.current?.leaveChannel();
    agoraEngineRef.current?.release();
    agoraEngineRef.current = null;
  };

  const endCall = () => {
    leaveCall();
    navigation?.goBack?.();
  };

  return (
    <View style={styles.container}>
      {remoteUid ? (
        <RtcSurfaceView canvas={{ uid: remoteUid }} style={styles.remoteVideo} />
      ) : (
        <View style={styles.waitingBox}>
          <Text style={styles.waitingText}>En attente du médecin...</Text>
        </View>
      )}

      {joined && !cameraOff && (
        <View style={styles.localPreview}>
          <RtcSurfaceView canvas={{ uid: 0 }} style={styles.localVideo} />
        </View>
      )}

      <View style={styles.top}>
        <Text style={styles.callingText}>Consultation vidéo en cours</Text>
        <Text style={styles.time}>{joined ? "Connecté" : "Connexion..."}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={toggleMic}>
          <Ionicons
            name={micMuted ? "mic-off" : "mic"}
            size={26}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={toggleCamera}>
          <Ionicons
            name={cameraOff ? "videocam-off" : "videocam"}
            size={28}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.endCallButton} onPress={endCall}>
          <MaterialIcons name="call-end" size={30} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <Ionicons name="chatbubble" size={24} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <Ionicons name="volume-high" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  remoteVideo: {
    flex: 1,
  },

  waitingBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  waitingText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
  },

  top: {
    position: "absolute",
    top: 55,
    width: "100%",
    alignItems: "center",
  },

  callingText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 15,
  },

  time: {
    marginTop: 8,
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.white,
  },

  localPreview: {
    position: "absolute",
    top: 90,
    right: 20,
    width: 110,
    height: 160,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#1E293B",
  },

  localVideo: {
    flex: 1,
  },

  controls: {
    position: "absolute",
    bottom: 45,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  controlButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  endCallButton: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
  },
});