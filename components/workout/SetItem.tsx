import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { WorkoutSet } from "@/lib/databases/db-types";
import { useThemeColor } from "@/hooks/useThemeColor";

interface SetItemProps {
    set: WorkoutSet;
    onComplete: (setId: number, completed: boolean) => void;
    onDelete: (setId: number) => void;
    isTemplate?: boolean;
    number?: number;
}

export const SetItem: React.FC<SetItemProps> = ({
    set,
    onComplete,
    onDelete,
    isTemplate = false,
    number,
}) => {
    const row = useThemeColor({}, "row");
    const rowDone = useThemeColor({}, "rowDone");
    return (
        <Swipeable
            renderRightActions={() => (
                <TouchableOpacity style={styles.deleteSwipe} onPress={() => onDelete(set.id)}>
                    <Ionicons name="trash-outline" size={24} color="#fff" />
                </TouchableOpacity>
            )}
        >
            <ThemedView style={[styles.setRow, { backgroundColor: set.completed ? rowDone : row }]}>
                <ThemedText style={styles.number}>{number}</ThemedText>
                <ThemedText style={styles.setText}>
                    {set.weight} <ThemedText style={styles.unit}>lb</ThemedText>
                </ThemedText>
                <ThemedText style={styles.setText}>
                    {set.reps} <ThemedText style={styles.unit}>reps</ThemedText>
                </ThemedText>
                {!isTemplate && (
                    <TouchableOpacity
                        style={styles.checkbox}
                        onPress={() => onComplete(set.id, set.completed)}
                    >
                        <Ionicons
                            name={set.completed ? "checkmark-circle" : "ellipse-outline"}
                            size={27}
                            color={set.completed ? "#16A34A" : "#C3C8D0"}
                        />
                    </TouchableOpacity>
                )}
            </ThemedView>
        </Swipeable>
    );
};

const styles = StyleSheet.create({
    setRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginBottom: 6,
        borderRadius: 10,
    },
    number: {
        width: 34,
        fontSize: 15,
        fontWeight: "700",
        color: "#6B7280",
    },
    unit: {
        fontSize: 14,
        fontWeight: "400",
        color: "#6B7280",
    },
    checkbox: {},
    setText: {
        flex: 1,
        fontSize: 17,
        fontWeight: "600",
        fontVariant: ["tabular-nums"],
    },
    deleteSwipe: {
        backgroundColor: "#f44336",
        justifyContent: "center",
        alignItems: "flex-end",
        paddingHorizontal: 20,
        borderRadius: 8,
        height: "100%",
    },
});

export default SetItem;
