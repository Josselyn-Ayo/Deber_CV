// app/preview.tsx
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Share as NativeShare,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CVPreview } from "../components/CVPreview";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";
import { useCVContext } from "../context/CVContext";
import { buildCVPdfHtml } from "../utils/cv-pdf";

export default function CVPreviewScreen() {
  const { cvData } = useCVContext();
  const [isExporting, setIsExporting] = useState(false);

  const canExport = useMemo(() => {
    return Boolean(
      cvData.personalInfo.fullName ||
        cvData.personalInfo.email ||
        cvData.experiences.length ||
        cvData.education.length ||
        cvData.skills.length
    );
  }, [cvData]);

  const handleExportAndSharePdf = async () => {
    if (!canExport) {
      Alert.alert("Sin datos", "Completa tu CV antes de exportar el PDF.");
      return;
    }

    try {
      setIsExporting(true);
      const html = buildCVPdfHtml(cvData);

      if (Platform.OS === "web") {
        await Print.printAsync({ html });
        return;
      }

      const { uri } = await Print.printToFileAsync({ html });

      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        Alert.alert("PDF generado", `Se generó el PDF en: ${uri}`);
        return;
      }

      try {
        if (Platform.OS === "ios") {
          await Sharing.shareAsync(uri, {
            mimeType: "application/pdf",
            dialogTitle: "Compartir CV en PDF",
            UTI: "com.adobe.pdf",
          });
        } else {
          await Sharing.shareAsync(uri, {
            mimeType: "application/pdf",
            dialogTitle: "Compartir CV en PDF",
          });
        }
      } catch (shareError) {
        console.error("Error al compartir PDF:", shareError);

        try {
          // Fallback nativo para Android cuando expo-sharing no abre el chooser.
          await NativeShare.share({
            title: "Compartir CV en PDF",
            message: "Te comparto mi CV en PDF",
            url: uri,
          });
        } catch (nativeShareError) {
          console.error("Fallback de compartición falló:", nativeShareError);
          Alert.alert(
            "PDF generado",
            `Se generó el PDF, pero no se pudo abrir el menú de compartir. Archivo: ${uri}`
          );
        }
      }
    } catch (error) {
      console.error("Error al generar PDF:", error);
      Alert.alert(
        "Error",
        "No se pudo generar el PDF. Verifica que tengas datos en el CV e intenta nuevamente."
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <View style={styles.container}>
      <CVPreview cvData={cvData} />
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.shareButton, isExporting && styles.shareButtonDisabled]}
          onPress={handleExportAndSharePdf}
          disabled={isExporting}
        >
          <Text style={styles.shareButtonText}>
            {isExporting
              ? "Generando PDF..."
              : "Exportar y Compartir PDF"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EPN_COLORS.background,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: EPN_COLORS.background,
  },
  shareButton: {
    backgroundColor: EPN_COLORS.primary,
    borderRadius: EPN_UI.buttonRadius,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  shareButtonDisabled: {
    opacity: 0.6,
  },
  shareButtonText: {
    color: EPN_COLORS.card,
    fontSize: 16,
    fontWeight: "700",
  },
});
