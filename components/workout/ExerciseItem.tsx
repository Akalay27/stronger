import React, { useState } from "react";
import { StyleSheet, FlatList, View, TouchableOpacity, Button } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import SetItem from "./SetItem";
import AddSetForm from "./AddSetForm";
import { IconSymbol } from "../ui/IconSymbol";
import { ExerciseWithSetsAndTypeName } from "@/app/active";
import { AddButton } from "./AddButton";
import { useThemeColor } from "@/hooks/useThemeColor";

interface ExerciseItemProps {
    exercise: ExerciseWithSetsAndTypeName;
    onDeleteExercise: (exerciseId: number) => void;
    onAddSet: (exerciseId: number, weight: string, reps: string) => void;
    onSetCompletion: (setId: number, completed: boolean) => void;
    onDeleteSet: (setId: number) => void;
    onHelp: () => void;
    isTemplate?: boolean;
    isReorderMode?: boolean;
    onMoveUp?: (exerciseId: number) => void;
    onMoveDown?: (exerciseId: number) => void;
    isFirst?: boolean;
    isLast?: boolean;
}

export const ExerciseItem: React.FC<ExerciseItemProps> = ({
    exercise,
    onDeleteExercise,
    onAddSet,
    onSetCompletion,
    onDeleteSet,
    onHelp,
    isTemplate = false,
    isReorderMode = false,
    onMoveUp,
    onMoveDown,
    isFirst = false,
    isLast = false,
}) => {
    const [addingSet, setAddingSet] = useState(false);
    const card = useThemeColor({}, "card");
    const cardBorder = useThemeColor({}, "cardBorder");

    const handleAddSet = (weight: string, reps: string) => {
        onAddSet(exercise.id, weight, reps);
        setAddingSet(false);
    };

    return (
        <View style={styles.container}>
            <ThemedView
                style={[styles.exerciseItem, { backgroundColor: card, borderColor: cardBorder }]}
            >
                <View style={[styles.exerciseHeader]}>
                    <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                        {isReorderMode && (
                            <View style={styles.reorderButtons}>
                                <TouchableOpacity
                                    onPress={() => onMoveUp && onMoveUp(exercise.id)}
                                    disabled={isFirst}
                                    style={[styles.reorderButton, isFirst && styles.disabledButton]}
                                >
                                    <IconSymbol
                                        name="chevron.up"
                                        size={20}
                                        color={isFirst ? "#ccc" : "#1e88e5"}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => onMoveDown && onMoveDown(exercise.id)}
                                    disabled={isLast}
                                    style={[styles.reorderButton, isLast && styles.disabledButton]}
                                >
                                    <IconSymbol
                                        name="chevron.down"
                                        size={20}
                                        color={isLast ? "#ccc" : "#1e88e5"}
                                    />
                                </TouchableOpacity>
                            </View>
                        )}
                        <ThemedText style={styles.name} ellipsizeMode="tail">
                            {exercise.type_name}
                        </ThemedText>
                        {!isReorderMode && (
                            <TouchableOpacity onPress={onHelp} style={styles.helpIcon}>
                                <IconSymbol name="info" size={18} color="#9CA3AF" />
                            </TouchableOpacity>
                        )}
                    </View>
                    {!isReorderMode && (
                        <TouchableOpacity onPress={() => onDeleteExercise(exercise.id)}>
                            <IconSymbol name="trash" size={21} color="#9CA3AF" />
                        </TouchableOpacity>
                    )}
                </View>

                {!isReorderMode && (
                    <>
                        {/* Render sets for this exercise */}
                        {exercise.sets.length > 0 ? (
                            <FlatList
                                data={exercise.sets}
                                keyExtractor={(set) => set.id.toString()}
                                renderItem={({ item: set, index }) => (
                                    <SetItem
                                        number={index + 1}
                                        set={set}
                                        onComplete={onSetCompletion}
                                        onDelete={onDeleteSet}
                                        isTemplate={isTemplate}
                                    />
                                )}
                                scrollEnabled={false}
                            />
                        ) : (
                            <ThemedText style={styles.noSetsText}>
                                No sets added yet. Add your first set below.
                            </ThemedText>
                        )}

                        {/* Add set form or button */}
                        {addingSet ? (
                            <AddSetForm
                                onAddSet={handleAddSet}
                                onCancel={() => setAddingSet(false)}
                            />
                        ) : (
                            <AddButton
                                titleText="Add Set"
                                style={styles.addSetButton}
                                onPress={() => setAddingSet(true)}
                            />
                        )}
                    </>
                )}
            </ThemedView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 14,
    },
    exerciseItem: {
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
    },
    name: {
        flexShrink: 1,
        fontSize: 18,
        fontWeight: "700",
        letterSpacing: -0.2,
    },
    exerciseHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    reorderHeader: {
        backgroundColor: "#f8f8f8",
        paddingVertical: 12,
        borderRadius: 8,
    },
    reorderButtons: {
        flexDirection: "row",
        marginRight: 6,
    },
    reorderButton: {
        padding: 8,
        marginHorizontal: 1,
    },
    disabledButton: {
        opacity: 0.5,
    },
    noSetsText: {
        fontStyle: "italic",
        color: "#999",
        marginVertical: 8,
    },
    helpIcon: {
        padding: 2,
        marginLeft: 6,
        borderRadius: 10,
    },
    addSetButton: {
        marginTop: 8,
        backgroundColor: "#1e88e5",
        padding: 10,
        borderRadius: 5,
    },
});

export default ExerciseItem;
