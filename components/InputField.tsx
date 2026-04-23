import React from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";

interface InputFieldProps extends TextInputProps {
    label: string;
    error?: string;
}

export const InputField = ({ label, error, ...props }: InputFieldProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, error && styles.inputError]}
                placeholderTextColor="#999"
                {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: EPN_COLORS.primary,
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: EPN_COLORS.border,
        borderRadius: EPN_UI.inputRadius,
        padding: 12,
        fontSize: 16,
        color: EPN_COLORS.text,
        backgroundColor: EPN_COLORS.card,
    },
    inputError: {
        borderColor: EPN_COLORS.danger,
    },
    errorText: {
        color: EPN_COLORS.danger,
        fontSize: 12,
        marginTop: 4,
    },
    
});