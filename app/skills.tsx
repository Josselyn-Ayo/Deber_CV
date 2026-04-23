import { type AnyFieldApi, useForm } from "@tanstack/react-form";
import { useRouter } from "expo-router";
import React from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";
import { useCVContext } from "../context/CVContext";
import { Skill, SkillLevel } from "../types/cv.types";

const SKILL_LEVELS: SkillLevel[] = [
  "Básico",
  "Intermedio",
  "Avanzado",
  "Experto",
];

const SKILL_NAME_REGEX = /^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ+#().,\-\s/]{2,}$/;

const getFieldError = (field: AnyFieldApi) => {
  const shouldShowError = field.state.meta.isTouched || field.form.state.isSubmitted;

  if (
    !shouldShowError ||
    field.state.meta.errors.length === 0
  ) {
    return undefined;
  }

  const firstError = field.state.meta.errors[0];
  return typeof firstError === "string" ? firstError : undefined;
};

const SKILL_DEFAULT_VALUES: Omit<Skill, "id"> = {
  name: "",
  level: "Intermedio",
};

export default function SkillsScreen() {
  const router = useRouter();
  const { cvData, addSkill, deleteSkill } = useCVContext();

  const form = useForm({
    defaultValues: SKILL_DEFAULT_VALUES,
    onSubmit: async ({ value }) => {
      const newSkill: Skill = {
        id: Date.now().toString(),
        ...value,
      };

      addSkill(newSkill);
      form.reset(SKILL_DEFAULT_VALUES);
      Alert.alert("Éxito", "Habilidad agregada correctamente");
    },
  });

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta habilidad?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteSkill(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Agregar Nueva Habilidad</Text>

        <form.Field
          name="name"
          validators={{
            onChange: ({ value }) => {
              if (!value.trim()) {
                return "El nombre de la habilidad es obligatorio";
              }

              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }

              if (value.length > 50) {
                return "La habilidad no debe superar 50 caracteres";
              }

              if (!SKILL_NAME_REGEX.test(value)) {
                return "Ingresa un nombre de habilidad válido";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Habilidad Técnica *"
              placeholder="Ej: React Native, SQL, Docker"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="level"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return "Selecciona un nivel";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <View style={styles.levelContainer}>
              <Text style={styles.levelLabel}>Nivel *</Text>
              <View style={styles.levelOptions}>
                {SKILL_LEVELS.map((levelOption) => {
                  const isSelected = field.state.value === levelOption;
                  return (
                    <TouchableOpacity
                      key={levelOption}
                      style={[
                        styles.levelButton,
                        isSelected && styles.levelButtonSelected,
                      ]}
                      onPress={() => field.handleChange(levelOption)}
                    >
                      <Text
                        style={[
                          styles.levelButtonText,
                          isSelected && styles.levelButtonTextSelected,
                        ]}
                      >
                        {levelOption}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {getFieldError(field) && (
                <Text style={styles.errorText}>{getFieldError(field)}</Text>
              )}
            </View>
          )}
        </form.Field>

        <NavigationButton
          title="Agregar Habilidad"
          onPress={() => form.handleSubmit()}
        />

        {cvData.skills.length > 0 && (
          <>
            <Text style={styles.listTitle}>Habilidades Agregadas</Text>
            {cvData.skills.map((skill) => (
              <View key={skill.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{skill.name}</Text>
                  <View style={styles.levelBadge}>
                    <Text style={styles.levelBadgeText}>{skill.level}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(skill.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        <NavigationButton
          title="Volver"
          onPress={() => router.back()}
          variant="secondary"
          style={{ marginTop: 16 }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EPN_COLORS.background,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: EPN_COLORS.primary,
    marginBottom: 12,
  },
  levelContainer: {
    marginBottom: 12,
  },
  levelLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: EPN_COLORS.primary,
    marginBottom: 6,
  },
  levelOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  levelButton: {
    borderWidth: 1,
    borderColor: EPN_COLORS.border,
    borderRadius: EPN_UI.buttonRadius,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: EPN_COLORS.card,
  },
  levelButtonSelected: {
    borderColor: EPN_COLORS.primary,
    backgroundColor: EPN_COLORS.primary,
  },
  levelButtonText: {
    color: EPN_COLORS.text,
    fontWeight: "600",
    fontSize: 13,
  },
  levelButtonTextSelected: {
    color: EPN_COLORS.card,
  },
  errorText: {
    color: EPN_COLORS.danger,
    fontSize: 12,
    marginTop: 4,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: EPN_COLORS.primary,
    marginTop: 18,
    marginBottom: 10,
  },
  card: {
    backgroundColor: EPN_COLORS.card,
    borderRadius: EPN_UI.cardRadius,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: EPN_COLORS.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: EPN_COLORS.text,
    marginBottom: 4,
  },
  levelBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: EPN_COLORS.accent,
    borderColor: EPN_COLORS.primary,
    borderWidth: 1,
  },
  levelBadgeText: {
    color: EPN_COLORS.text,
    fontSize: 11,
    fontWeight: "600",
  },
  deleteButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: EPN_COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: EPN_COLORS.card,
    fontSize: 15,
    fontWeight: "bold",
  },
});
