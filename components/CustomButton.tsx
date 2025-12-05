import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type CustomButtonProps = {
    title: string;
    onPress: () => void;
    variant?: "primary" | "secondary" | "danger";
};

export default function CustomButton({
    title,
    onPress,
    variant = "primary",
}: CustomButtonProps) {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                variant === "secondary" && styles.secondary,
                variant === "danger" && styles.danger,
            ]}
            onPress={onPress}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#3B82F6",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginVertical: 6,
        alignItems: "center",
    },
    text: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    secondary: {
        backgroundColor: "gray",
    },
    danger: {
        backgroundColor: "red",
    },
});

