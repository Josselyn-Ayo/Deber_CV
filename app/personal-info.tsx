// app/personal-info.tsx
import { type AnyFieldApi, useForm } from "@tanstack/react-form";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPN_COLORS } from "../constants/epn-theme";
import { useCVContext } from "../context/CVContext";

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

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();

    const form = useForm({
        defaultValues: cvData.personalInfo,
        onSubmit: async ({ value }) => {
            updatePersonalInfo(value);
            Alert.alert("Éxito", "Información guardada correctamente.", [
                { text: "OK", onPress: () => router.back() },
            ]);
        },
    });

    useEffect(() => {
        form.reset(cvData.personalInfo);
    }, [cvData.personalInfo, form]);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.content}>
                <form.Field
                    name="fullName"
                    validators={{
                        onChange: ({ value }) => {
                            if (!value.trim()) {
                                return "El nombre completo es obligatorio";
                            }

                            if (value.trim().length < 3) {
                                return "Ingresa al menos 3 caracteres";
                            }

                            if (!ONLY_LETTERS_REGEX.test(value)) {
                                return "El nombre no debe contener numeros";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <InputField
                            label="Nombre Completo *"
                            placeholder="Juan Perez"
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
                    name="email"
                    validators={{
                        onChange: ({ value }) => {
                            if (!value.trim()) {
                                return "El correo es obligatorio";
                            }

                            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                                return "Ingresa un correo valido";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <InputField
                            label="Email *"
                            placeholder="juan@email.com"
                            value={field.state.value}
                            onChangeText={field.handleChange}
                            onBlur={field.handleBlur}
                            keyboardType="email-address"
                            autoCapitalize="none"
                              error={getFieldError(field)}
                        />
                    )}
                </form.Field>

                <form.Field
                    name="phone"
                    validators={{
                        onChange: ({ value }) => {
                            if (!value) {
                                return undefined;
                            }

                            if (!/^[+]?[(]?[0-9\s-]{7,20}$/.test(value)) {
                                return "Ingresa un telefono valido";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <InputField
                            label="Telefono"
                            placeholder="+593 99 999 9999"
                            value={field.state.value}
                            onChangeText={field.handleChange}
                            onBlur={field.handleBlur}
                            keyboardType="phone-pad"
                              error={getFieldError(field)}
                        />
                    )}
                </form.Field>

                <form.Field
                    name="location"
                    validators={{
                        onChange: ({ value }) => {
                            if (!value) {
                                return undefined;
                            }

                            if (!/^$|^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s.,'-]+$/.test(value)) {
                                return "La ubicacion no debe contener numeros";
                            }

                            if (value.length > 80) {
                                return "La ubicacion no debe superar 80 caracteres";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <InputField
                            label="Ubicacion"
                            placeholder="Quito, Ecuador"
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
                    name="summary"
                    validators={{
                        onChange: ({ value }) => {
                            if (value.length > 500) {
                                return "El resumen no debe superar 500 caracteres";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <InputField
                            label="Resumen Profesional"
                            placeholder="Describe brevemente tu perfil profesional..."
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
                    title="Guardar Informacion"
                    onPress={() => form.handleSubmit()}
                />
                <NavigationButton
                    title="Cancelar"
                    onPress={() => router.back()}
                    variant="secondary"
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
});
