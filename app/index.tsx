import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EPN_COLORS } from "../constants/epn-theme";
import { useCVContext } from "../context/CVContext";

export default function HomeScreen() {
  const router = useRouter();
  const { cvData } = useCVContext();

  const isPersonalInfoComplete =
    cvData.personalInfo.fullName && cvData.personalInfo.email;
  const hasExperience = cvData.experiences.length > 0;
  const hasEducation = cvData.education.length > 0;
  const hasSkills = cvData.skills.length > 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Crea tu CV Profesional</Text>

      <View
        style={[
          styles.section,
          !isPersonalInfoComplete && styles.sectionPending,
        ]}
      >
        <View style={styles.sectionInfo}>
          <Text style={styles.sectionTitle}>
            1. Información Personal
          </Text>
          <Text
            style={[
              styles.status,
              isPersonalInfoComplete ? styles.statusComplete : styles.statusPending,
            ]}
          >
            {isPersonalInfoComplete ? "✓ Completado" : "Pendiente"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/personal-info")}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.section, !hasExperience && styles.sectionPending]}>
        <View style={styles.sectionInfo}>
          <Text style={styles.sectionTitle}>
            2. Experiencia
          </Text>
          <Text
            style={[
              styles.status,
              hasExperience ? styles.statusComplete : styles.statusPending,
            ]}
          >
            {hasExperience
              ? `✓ ${cvData.experiences.length} agregada(s)`
              : "Pendiente"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/experience")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.section, !hasEducation && styles.sectionPending]}>
        <View style={styles.sectionInfo}>
          <Text style={styles.sectionTitle}>
            3. Educación
          </Text>
          <Text
            style={[
              styles.status,
              hasEducation ? styles.statusComplete : styles.statusPending,
            ]}
          >
            {hasEducation
              ? `✓ ${cvData.education.length} agregada(s)`
              : "Pendiente"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/education")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.section, !hasSkills && styles.sectionPending]}>
        <View style={styles.sectionInfo}>
          <Text style={styles.sectionTitle}>
            4. Habilidades
          </Text>
          <Text
            style={[
              styles.status,
              hasSkills ? styles.statusComplete : styles.statusPending,
            ]}
          >
            {hasSkills
              ? `✓ ${cvData.skills.length} agregada(s)`
              : "Pendiente"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/skills")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.previewContainer}>
        <TouchableOpacity
          style={styles.previewButton}
          onPress={() => router.push("/preview")}
        >
          <Text style={styles.previewButtonText}>Ver Vista Previa del CV</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EPN_COLORS.background,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 44,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: EPN_COLORS.text,
  },
  section: {
    backgroundColor: EPN_COLORS.card,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: EPN_COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: EPN_COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionInfo: {
    flex: 1,
    paddingRight: 14,
  },
  sectionPending: {
    borderLeftColor: EPN_COLORS.danger,
    borderLeftWidth: 5,
    borderColor: EPN_COLORS.danger,
    backgroundColor: EPN_COLORS.dangerSoft,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: EPN_COLORS.text,
    marginBottom: 6,
  },
  status: {
    fontSize: 15,
    fontWeight: "600",
  },
  statusComplete: {
    color: EPN_COLORS.primary,
  },
  statusPending: {
    color: EPN_COLORS.danger,
    fontWeight: "700",
  },
  button: {
    backgroundColor: EPN_COLORS.primary,
    minWidth: 118,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: EPN_COLORS.card,
    fontSize: 17,
    textAlign: "center",
    fontWeight: "600",
  },
  previewContainer: {
    marginTop: 10,
  },
  previewButton: {
    backgroundColor: EPN_COLORS.accent,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EPN_COLORS.primary,
  },
  previewButtonText: {
    color: EPN_COLORS.text,
    fontSize: 17,
    textAlign: "center",
    fontWeight: "600",
  },
});


