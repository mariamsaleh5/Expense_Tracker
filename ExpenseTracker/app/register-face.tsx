import { CameraView, useCameraPermissions } from "expo-camera";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRef, useState } from "react";
import { router } from "expo-router";
import { registerFace } from "@/src/api/face.api";
import { useAuth } from "@/src/store/authStore";

export default function RegisterFace() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photo, setPhoto] = useState<any>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { setFaceRegistered } = useAuth();

  const takePicture = async () => {
    if (!cameraRef.current) {
      Alert.alert("Error", "Camera not initialized yet.");
      return;
    }

    if (!isCameraReady) {
      Alert.alert("Please wait", "Camera is still loading...");
      return;
    }

    try {
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
        skipProcessing: false,
      });

      console.log("📸 Photo captured:", result);

      if (result) {
        setPhoto(result);
      } else {
        Alert.alert("Error", "Failed to capture photo. Please try again.");
      }
    } catch (error) {
      console.log("❌ Capture error:", error);
      Alert.alert("Error", "Failed to capture photo: " + String(error));
    }
  };

  const uploadFace = async () => {
    if (!photo) return;

    try {
      setIsUploading(true);
      const response = await registerFace(photo.uri);
      console.log("✅ Face registered:", response);

      // Mark face as registered in auth store (also saves to AsyncStorage)
      await setFaceRegistered(true);

      // Navigate to the main app
      router.replace("/(tabs)");
    } catch (error: any) {
      console.log("❌ Upload error:", error);
      Alert.alert(
        "Upload Failed",
        error?.response?.data?.message || error?.message || "Could not upload face. Please try again."
      );
    } finally {
      setIsUploading(false);
    }
  };

  if (!permission) {
    return <View style={styles.loadingContainer} />;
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

  if (photo) {
    return (
      <View style={styles.fullScreen}>
        <Image
          source={{ uri: photo.uri }}
          style={styles.fullScreen}
          resizeMode="cover"
        />

        <View style={styles.bottomButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setPhoto(null)}
          >
            <Text style={styles.captureText}>
              Retake
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, isUploading && styles.disabledButton]}
            onPress={uploadFace}
            disabled={isUploading}
          >
            {isUploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.captureText}>Continue</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.fullScreen}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing="front"
        onCameraReady={() => {
          console.log("✅ Camera is ready");
          setIsCameraReady(true);
        }}
        onMountError={(e) => {
          console.log("❌ Mount error:", e);
          Alert.alert("Camera Error", "Failed to start camera: " + e.message);
        }}
      />

      {!isCameraReady && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading camera...</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.captureButton, !isCameraReady && styles.disabledButton]}
        onPress={takePicture}
        disabled={!isCameraReady}
      >
        <Text style={styles.captureText}>
          {isCameraReady ? "Capture" : "Loading..."}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: "#000",
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#000",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#000",
  },

  text: {
    fontSize: 18,
    marginBottom: 20,
    color: "#fff",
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
    backgroundColor: "#6b7280",
    opacity: 0.7,
  },

  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#fff",
    fontSize: 16,
  },

  bottomButtons: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },

  actionButton: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 30,
  },

  captureText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});