
import { useState } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";
import {
  CameraView,
  useCameraPermissions,
  BarcodeScanningResult,
} from "expo-camera";
import { useRouter } from "expo-router";

export default function ScanScreen() {
  const router = useRouter();

  const [permission, requestPermission] =
    useCameraPermissions();

  const [scanned, setScanned] = useState(false);

  const handleBarcodeScanned = (
    result: BarcodeScanningResult
  ) => {
    if (scanned) return;

    setScanned(true);

    const qrData = result.data;

    Alert.alert(
      "Quét mã QR thành công",
      `Dữ liệu: ${qrData}`,
      [
        {
          text: "Quét lại",
          onPress: () => setScanned(false),
        },
        {
          text: "Tiếp tục",
          onPress: () => {
            // Chuyển sang màn hình tra cứu QR
            router.push({
              pathname: "/traceability",
              params: { code: qrData },
            });
          },
        },
      ]
    );
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <></>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <></>
        <Pressable
          style={styles.button}
          onPress={requestPermission}
        >
          <></>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={
          scanned ? undefined : handleBarcodeScanned
        }
      />

      <View style={styles.overlay}>
        <View style={styles.scanFrame} />

        <View style={styles.bottom}>
          <></>
          <Pressable
            style={styles.button}
            onPress={() => setScanned(false)}
          >
            <></>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  scanFrame: {
    width: 260,
    height: 260,
    borderWidth: 3,
    borderColor: "#22C55E",
    borderRadius: 20,
    backgroundColor: "transparent",
  },
  bottom: {
    position: "absolute",
    bottom: 60,
    alignItems: "center",
    gap: 16,
  },
  button: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
});
