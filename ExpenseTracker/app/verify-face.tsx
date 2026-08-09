import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { verifyFace } from '@/src/api/face.api';
import { useAuth } from '@/src/store/authStore';

export default function VerifyFace() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photo, setPhoto] = useState<any>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const { logout } = useAuth();

  const takePicture = async () => {
    if (!cameraRef.current || !isCameraReady) {
      Alert.alert('Please wait', 'Camera is still loading…');
      return;
    }
    try {
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
        skipProcessing: false,
      });
      if (result) {
        setPhoto(result);
      } else {
        Alert.alert('Error', 'Failed to capture photo. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture photo: ' + String(error));
    }
  };

  const handleVerify = async () => {
    if (!photo) return;

    try {
      setIsVerifying(true);
      const response = await verifyFace(photo.uri);

      if (response.verified) {
        // ✅ Face matched — go to the app
        router.replace('/(tabs)');
      } else {
        // ❌ Face did not match
        Alert.alert(
          'Access Denied',
          response.message || 'Face does not match. Please try again.',
          [
            { text: 'Retry', onPress: () => setPhoto(null) },
            {
              text: 'Back to Login',
              style: 'destructive',
              onPress: async () => {
                await logout();
                router.replace('/login');
              },
            },
          ]
        );
      }
    } catch (error: any) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        'Could not verify face. Please try again.';
      Alert.alert('Verification Failed', msg, [
        { text: 'Retry', onPress: () => setPhoto(null) },
        {
          text: 'Back to Login',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login');
          },
        },
      ]);
    } finally {
      setIsVerifying(false);
    }
  };

  // ── Permission loading ──────────────────────────────────────────────
  if (!permission) {
    return <View style={styles.loadingContainer} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Ionicons name="camera-outline" size={64} color="#fff" style={{ marginBottom: 20 }} />
        <Text style={styles.text}>Camera permission is required for face verification</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Preview + confirm ───────────────────────────────────────────────
  if (photo) {
    return (
      <View style={styles.fullScreen}>
        <Image source={{ uri: photo.uri }} style={styles.fullScreen} resizeMode="cover" />

        {/* Overlay header */}
        <View style={styles.overlayHeader}>
          <Ionicons name="shield-checkmark-outline" size={28} color="#fff" />
          <Text style={styles.overlayTitle}>Confirm your face</Text>
          <Text style={styles.overlaySubtitle}>Make sure your face is clearly visible</Text>
        </View>

        <View style={styles.bottomButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.retakeBtn]}
            onPress={() => setPhoto(null)}
            disabled={isVerifying}
          >
            <Ionicons name="refresh-outline" size={18} color="#fff" />
            <Text style={styles.captureText}>Retake</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.verifyBtn, isVerifying && styles.disabledButton]}
            onPress={handleVerify}
            disabled={isVerifying}
          >
            {isVerifying ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                <Text style={styles.captureText}>Verify Me</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Camera ──────────────────────────────────────────────────────────
  return (
    <View style={styles.fullScreen}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing="front"
        onCameraReady={() => setIsCameraReady(true)}
        onMountError={(e) =>
          Alert.alert('Camera Error', 'Failed to start camera: ' + e.message)
        }
      />

      {/* Oval face guide */}
      <View style={styles.faceGuideWrapper} pointerEvents="none">
        <View style={styles.faceOval} />
      </View>

      {/* Instruction header */}
      <View style={styles.overlayHeader}>
        <Ionicons name="scan-outline" size={28} color="#fff" />
        <Text style={styles.overlayTitle}>Face Verification</Text>
        <Text style={styles.overlaySubtitle}>
          {isCameraReady
            ? 'Position your face in the oval and tap Capture'
            : 'Starting camera…'}
        </Text>
      </View>

      {!isCameraReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Loading camera…</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.captureButton, !isCameraReady && styles.disabledButton]}
        onPress={takePicture}
        disabled={!isCameraReady}
      >
        <Ionicons name="camera" size={22} color="#fff" />
        <Text style={styles.captureText}>
          {isCameraReady ? 'Capture' : 'Loading…'}
        </Text>
      </TouchableOpacity>

      {/* Back to login */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={async () => {
          await logout();
          router.replace('/login');
        }}
      >
        <Ionicons name="arrow-back-outline" size={20} color="rgba(255,255,255,0.8)" />
        <Text style={styles.backText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#0f0f1a',
  },
  text: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  // ── Overlay ───────────────────────────────────────────────────────
  overlayHeader: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  overlayTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginTop: 10,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  overlaySubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 6,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },

  // ── Face oval guide ───────────────────────────────────────────────
  faceGuideWrapper: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceOval: {
    width: 220,
    height: 290,
    borderRadius: 110,
    borderWidth: 3,
    borderColor: 'rgba(99,102,241,0.8)',
    backgroundColor: 'transparent',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },

  // ── Loading ───────────────────────────────────────────────────────
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
  },

  // ── Buttons ───────────────────────────────────────────────────────
  captureButton: {
    position: 'absolute',
    bottom: 60,
    alignSelf: 'center',
    backgroundColor: '#6366F1',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  disabledButton: {
    backgroundColor: '#6b7280',
    opacity: 0.7,
    shadowOpacity: 0,
  },
  captureText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomButtons: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: 16,
  },
  actionButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minWidth: 130,
    justifyContent: 'center',
  },
  retakeBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  verifyBtn: {
    backgroundColor: '#6366F1',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  backBtn: {
    position: 'absolute',
    top: 56,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 8,
  },
  backText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
});
