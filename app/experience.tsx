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
import { DatePickerField } from "../components/DatePickerField";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";
import { useCVContext } from "../context/CVContext";
import { Experience } from "../types/cv.types";

const ONLY_LETTERS_REGEX = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s.,'-]+$/;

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

const EXPERIENCE_DEFAULT_VALUES: Omit<Experience, "id"> = {
  company: "",
  position: "",
  startDate: "",
  endDate: "",
  description: "",
};

export default function ExperienceScreen() {
  const router = useRouter();
  const { cvData, addExperience, deleteExperience } = useCVContext();

  const form = useForm({
    defaultValues: EXPERIENCE_DEFAULT_VALUES,
    onSubmit: async ({ value }) => {
      const newExperience: Experience = {
        id: Date.now().toString(),
        ...value,
      };

      addExperience(newExperience);
      form.reset(EXPERIENCE_DEFAULT_VALUES);
      Alert.alert("Éxito", "Experiencia agregada correctamente");
    },
  });

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteExperience(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Agregar Nueva Experiencia</Text>

        <form.Field
          name="company"
          validators={{
            onChange: ({ value }) => {
              if (!value.trim()) {
                return "La empresa es obligatoria";
              }

              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }

              if (!ONLY_LETTERS_REGEX.test(value)) {
                return "La empresa no debe contener numeros";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Empresa *"
              placeholder="Nombre de la empresa"
              value={field.state.value}
              onChangeText={(text) =>
                field.handleChange(text.replace(/[0-9]/g, ""))
              }
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="position"
          validators={{
            onChange: ({ value }) => {
              if (!value.trim()) {
                return "El cargo es obligatorio";
              }

              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }

              if (!ONLY_LETTERS_REGEX.test(value)) {
                return "El cargo no debe contener numeros";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Cargo *"
              placeholder="Tu posicion"
              value={field.state.value}
              onChangeText={(text) =>
                field.handleChange(text.replace(/[0-9]/g, ""))
              }
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="startDate"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return "La fecha de inicio es obligatoria";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Fecha de Inicio *"
              placeholder="Selecciona una fecha"
              value={field.state.value}
              onChangeText={field.handleChange}
              maximumDate={new Date()}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="endDate"
          validators={{
            onChange: ({ value }) => {
              const startDateValue = form.state.values.startDate;

              if (!value || !startDateValue) {
                return undefined;
              }

              if (new Date(value) < new Date(startDateValue)) {
                return "La fecha de fin no puede ser menor a la fecha de inicio";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Fecha de Fin"
              placeholder="Selecciona una fecha"
              value={field.state.value}
              onChangeText={field.handleChange}
              minimumDate={
                form.state.values.startDate
                  ? new Date(form.state.values.startDate)
                  : undefined
              }
              maximumDate={new Date()}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="description"
          validators={{
            onChange: ({ value }) => {
              if (value.length > 400) {
                return "La descripcion no debe superar 400 caracteres";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Descripcion"
              placeholder="Describe tus responsabilidades y logros..."
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              multiline
              numberOfLines={4}
              style={{ height: 100, textAlignVertical: "top" }}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <NavigationButton
          title="Agregar Experiencia"
          onPress={() => form.handleSubmit()}
        />

        {cvData.experiences.length > 0 && (
          <>
            <Text style={styles.listTitle}>Experiencias Agregadas</Text>
            {cvData.experiences.map((exp) => (
              <View key={exp.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{exp.position}</Text>
                  <Text style={styles.cardSubtitle}>{exp.company}</Text>
                  <Text style={styles.cardDate}>
                    {exp.startDate} - {exp.endDate || "Actual"}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(exp.id)}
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
    fontSize: 20,
    fontWeight: "bold",
    color: EPN_COLORS.primary,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: EPN_COLORS.primary,
    marginTop: 24,
    marginBottom: 12,
  },
  card: {
    backgroundColor: EPN_COLORS.card,
    borderRadius: EPN_UI.cardRadius,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: EPN_COLORS.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: EPN_COLORS.textMuted,
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 12,
    color: EPN_COLORS.textMuted,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: EPN_COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: EPN_COLORS.card,
    fontSize: 18,
    fontWeight: "bold",
  },
});
