import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { AddButton } from "./AddButton";
import { useThemeColor } from "@/hooks/useThemeColor";

interface AddSetFormProps {
    onAddSet: (weight: string, reps: string) => void;
    onCancel: () => void;
}

export const AddSetForm: React.FC<AddSetFormProps> = ({ onAddSet, onCancel }) => {
    const [weight, setWeight] = useState("");
    const [reps, setReps] = useState("");
    const text = useThemeColor({}, "text");
    const muted = useThemeColor({}, "tertiaryText");
    const row = useThemeColor({}, "row");
    const cardBorder = useThemeColor({}, "cardBorder");
    const primary = useThemeColor({}, "primary");
    const inputStyle = [
        styles.input,
        { color: text, backgroundColor: row, borderColor: cardBorder },
    ];

    const handleSubmit = () => {
        onAddSet(weight, reps);
        setWeight("");
        setReps("");
    };

    return (
        <View style={[styles.addSetForm, { borderTopColor: cardBorder }]}>
            <View style={styles.setInputRow}>
                <View style={styles.setInputContainer}>
                    <ThemedText style={[styles.label, { color: muted }]}>Weight (lb)</ThemedText>
                    <TextInput
                        style={inputStyle}
                        value={weight}
                        onChangeText={setWeight}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor={muted}
                    />
                </View>
                <View style={styles.setInputContainer}>
                    <ThemedText style={[styles.label, { color: muted }]}>Reps</ThemedText>
                    <TextInput
                        style={inputStyle}
                        value={reps}
                        onChangeText={setReps}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor={muted}
                    />
                </View>
            </View>
            <View style={styles.addSetButtons}>
                <AddButton
                    titleText="Cancel"
                    showIcon={false}
                    onPress={onCancel}
                    style={styles.flex}
                />
                <TouchableOpacity
                    onPress={handleSubmit}
                    disabled={!weight || !reps}
                    style={[
                        styles.submit,
                        { backgroundColor: primary, opacity: !weight || !reps ? 0.4 : 1 },
                    ]}
                >
                    <ThemedText style={styles.submitText}>Add Set</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    addSetForm: {
        marginTop: 6,
        paddingTop: 12,
        borderTopWidth: 1,
    },
    setInputRow: {
        flexDirection: "row",
        gap: 10,
    },
    setInputContainer: {
        flex: 1,
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
    },
    input: {
        height: 42,
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        marginTop: 4,
        fontSize: 17,
        fontWeight: "600",
    },
    addSetButtons: {
        flexDirection: "row",
        gap: 10,
        marginTop: 12,
    },
    flex: {
        flex: 1,
        marginTop: 0,
    },
    submit: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
        paddingVertical: 8,
    },
    submitText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
});

export default AddSetForm;
