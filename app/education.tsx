// app/education.tsx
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
import { Education } from "../types/cv.types";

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

const EDUCATION_DEFAULT_VALUES: Omit<Education, "id"> = {
  institution: "",
  degree: "",
  field: "",
  graduationYear: "",
};

export default function EducationScreen() {
  const router = useRouter();
  const { cvData, addEducation, deleteEducation } = useCVContext();
  const currentYear = new Date().getFullYear();

  const form = useForm({
    defaultValues: EDUCATION_DEFAULT_VALUES,
    onSubmit: async ({ value }) => {
      const newEducation: Education = {
        id: Date.now().toString(),
        ...value,
      };

      addEducation(newEducation);
      form.reset(EDUCATION_DEFAULT_VALUES);
      Alert.alert("Éxito", "Educación agregada correctamente");
    },
  });

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteEducation(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Agregar Nueva Educación</Text>

        <form.Field
          name="institution"
          validators={{
            onChange: ({ value }) => {
              if (!value.trim()) {
                return "La institucion es obligatoria";
              }

              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }

              if (!ONLY_LETTERS_REGEX.test(value)) {
                return "La institucion no debe contener numeros";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Institucion *"
              placeholder="Nombre de la universidad/institucion"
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
          name="degree"
          validators={{
            onChange: ({ value }) => {
              if (!value.trim()) {
                return "El titulo o grado es obligatorio";
              }

              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }

              if (!ONLY_LETTERS_REGEX.test(value)) {
                return "El titulo no debe contener numeros";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Titulo/Grado *"
              placeholder="Ej: Licenciatura, Maestria"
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
          name="field"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return undefined;
              }

              if (!/^$|^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s.,'-]+$/.test(value)) {
                return "El area de estudio no debe contener numeros";
              }

              if (value.length > 80) {
                return "El area de estudio no debe superar 80 caracteres";
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Area de Estudio"
              placeholder="Ej: Ingenieria en Sistemas"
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
          name="graduationYear"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return undefined;
              }

              const yearNumber = Number(value);
              if (Number.isNaN(yearNumber) || value.length !== 4) {
                return "Selecciona un anio valido";
              }

              if (yearNumber < 1950 || yearNumber > currentYear + 10) {
                return `El anio debe estar entre 1950 y ${currentYear + 10}`;
              }

              return undefined;
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Anio de Graduacion"
              placeholder="Selecciona un anio"
              value={field.state.value}
              onChangeText={field.handleChange}
              pickerMode="year"
              minimumDate={new Date(1950, 0, 1)}
              maximumDate={new Date(currentYear + 10, 11, 31)}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <NavigationButton
          title="Agregar Educacion"
          onPress={() => form.handleSubmit()}
        />

        {cvData.education.length > 0 && (
          <>
            <Text style={styles.listTitle}>Educación Agregada</Text>
            {cvData.education.map((edu) => (
              <View key={edu.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{edu.degree}</Text>
                  <Text style={styles.cardSubtitle}>{edu.field}</Text>
                  <Text style={styles.cardInstitution}>{edu.institution}</Text>
                  <Text style={styles.cardDate}>{edu.graduationYear}</Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(edu.id)}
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
  cardInstitution: {
    fontSize: 14,
    color: EPN_COLORS.textMuted,
    marginBottom: 2,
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

