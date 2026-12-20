import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { PropsWithChildren } from "react";
import { StyleSheet, Text, type TextProps, TouchableOpacity, ViewStyle } from "react-native";

import { Colors } from "@/constants/Colors";
import { useThemeColor } from "@/hooks/useThemeColor";

export type MoreInfoButtonProps = TextProps & {
    lightColor?: string;
    darkColor?: string;
    mainColor?: keyof typeof Colors.light | keyof typeof Colors.dark;
    padding?: number;
};

export function MoreInfoButton({
    darkColor,
    lightColor,
    mainColor = "primary",
    onPress,
    style,
}: MoreInfoButtonProps & PropsWithChildren) {
    const color = useThemeColor({ light: lightColor, dark: darkColor }, "tertiaryText");

    return (
        <TouchableOpacity onPress={onPress} style={[styles.container, style as ViewStyle]}>
            <MaterialIcons name="more-horiz" size={22} color="#9CA3AF" />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        marginLeft: "auto",

        overflow: "visible",
    },
    text: {
        fontSize: 20,
        fontWeight: "800",

        includeFontPadding: false,

        lineHeight: 15,

        overflow: "visible",

        textAlign: "right",
    },
});
