import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { EPN_COLORS, EPN_UI } from "../constants/epn-theme";

interface NavigationButtonProps {
    title: string;
    onPress: () => void;
    variant?: "primary" | "secondary" |"danger";
    style?: ViewStyle;
}

export const NavigationButton = ({ 
    title,
     onPress, 
     variant = "primary", 
     style,
    }: NavigationButtonProps) => {
    return (
        <TouchableOpacity
            style={[styles.button, styles[variant], style]}
            onPress={onPress}
            activeOpacity={0.8}
        >   
                        <Text
                            style={[
                                styles.text,
                                variant === "secondary" && styles.textSecondary,
                            ]}
            >{title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: EPN_UI.buttonRadius,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 6,
    },
    primary: {  
        backgroundColor: EPN_COLORS.primary,
    },
    secondary: {
        backgroundColor: EPN_COLORS.accent,
        borderWidth: 1,
        borderColor: EPN_COLORS.primary,
    },
    danger: {
        backgroundColor: EPN_COLORS.danger,
    },
    text: {
        color: EPN_COLORS.card,
        fontSize: 14,
        fontWeight: "600",
    },
    textSecondary: {
        color: EPN_COLORS.text,
    },
});