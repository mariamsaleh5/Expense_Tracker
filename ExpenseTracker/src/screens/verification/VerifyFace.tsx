import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { useRef, useState } from "react";

import { verifyFace } from "@/src/api/face.api";

export default function VerifyFace() {
  const [permission, requestPermission] =
    useCameraPermissions();

  const cameraRef = useRef<CameraView>(null);

  const [isCameraReady, setIsCameraReady] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const verify = async () => {
    if (!cameraRef.current || !isCameraReady) {
      return;
    }

    try {
      setLoading(true);

      const photo =
        await cameraRef.current.takePictureAsync({
          quality: 0.8,
          skipProcessing: false,
        });

      if (!photo?.uri) {
        return;
      }

      console.log("📸 Verification photo:", photo.uri);

      const response = await verifyFace(photo.uri);

      console.log("🔐 Verification response:", response);

      if (response.verified) {
        Alert.alert(
          "Success",
          "Face verified successfully ✅"
        );
      } else {
        Alert.alert(
          "Failed",
          "Face does not match ❌"
        );
      }
    } catch (error) {
      console.log("❌ Verification error:", error);

      Alert.alert(
        "Error",
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Camera permission is required
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.cameraContainer}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="front"
        onCameraReady={() => {
          console.log("✅ Camera ready");
          setIsCameraReady(true);
        }}
      />

      <TouchableOpacity
        style={[
          styles.captureButton,
          (!isCameraReady || loading) &&
            styles.disabledButton,
        ]}
        onPress={verify}
        disabled={!isCameraReady || loading}
      >
        <Text style={styles.captureText}>
          {loading ? "Verifying..." : "Verify Face"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  cameraContainer: {
    flex: 1,
    backgroundColor: "#000",
  },

  camera: {
    ...StyleSheet.absoluteFillObject,
  },

  text: {
    fontSize: 18,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  captureButton: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    backgroundColor: "#4F46E5",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
  },

  disabledButton: {
    opacity: 0.5,
  },

  captureText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});