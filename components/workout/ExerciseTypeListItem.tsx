import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ExerciseType } from "@/lib/databases/db-types";
import { IconSymbol } from "../ui/IconSymbol";
import { useThemeColor } from "@/hooks/useThemeColor";

interface ExerciseTypeListItemProps {
    exercise: ExerciseType;
    onSelect?: () => void;
    isSelected?: boolean;
    onHelp?: () => void;
}

export const ExerciseTypeListItem: React.FC<ExerciseTypeListItemProps> = ({
    exercise,
    onSelect,
    isSelected,
    onHelp,
}) => {
    const backgroundColor = useThemeColor({ light: "#fff", dark: "#1c1c1e" }, "background");
    const textColor = useThemeColor({ light: "#000", dark: "#fff" }, "text");
    const borderColor = useThemeColor({ light: "#ccc", dark: "#444" }, "background");
    const helpBg = useThemeColor({ light: "#eee", dark: "#333" }, "secondary");
    const selectedBg = useThemeColor({ light: "#d6e4ff", dark: "#2e3b55" }, "secondary"); // more subtle

    return (
        <TouchableOpacity
            style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 12,
                borderBottomWidth: 0.5,
                borderColor,
                backgroundColor: isSelected ? selectedBg : backgroundColor,
            }}
            onPress={onSelect}
            activeOpacity={0.7}
        >
            <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "600", color: textColor }}>{exercise.name}</Text>
                <Text style={{ color: textColor }}>
                    {capitalize(exercise.primaryMuscles.join(", "))}
                </Text>
            </View>

            {isSelected ? (
                <IconSymbol name="checkmark" size={15} color="#4caf50" style={{ marginRight: 3 }} />
            ) : (
                <TouchableOpacity
                    onPress={onHelp}
                    style={{
                        marginLeft: "auto",
                        padding: 2,
                        borderRadius: 10,
                        backgroundColor: helpBg,
                    }}
                >
                    <IconSymbol name="info" size={15} color="#888" />
                </TouchableOpacity>
            )}
        </TouchableOpacity>
    );
};

function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
