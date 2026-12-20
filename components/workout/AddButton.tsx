import { StyleSheet, type TextProps, TouchableOpacity, ViewStyle } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useThemeColor } from "@/hooks/useThemeColor";

export function AddButton({
    titleText = "Add",
    showIcon = true,
    onPress,
    style,
}: TextProps & { titleText?: string; showIcon?: boolean }) {
    const accentSoft = useThemeColor({}, "accentSoft");
    const primary = useThemeColor({}, "primary");
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, { backgroundColor: accentSoft }, style as ViewStyle]}
        >
            {showIcon && <IconSymbol name="plus" size={20} color={primary} />}
            <ThemedText style={[styles.text, { color: primary }]}>{titleText}</ThemedText>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        marginTop: 4,
        paddingVertical: 8,
        borderRadius: 10,
    },
    text: { fontSize: 15, fontWeight: "600" },
});
