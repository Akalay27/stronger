import { PropsWithChildren } from "react";
import { StyleSheet, type TextProps, TouchableOpacity, ViewStyle } from "react-native";

import { Colors } from "@/constants/Colors";
import { HexToRGBA } from "@/constants/ConvertColor";
import { useThemeColor } from "@/hooks/useThemeColor";
import { ThemedText } from "../ThemedText";

export type TitleProps = TextProps & {
    titleText?: string;
    lightColor?: string;
    darkColor?: string;
    padding?: number;
};

export function SmallButton({
    titleText,
    darkColor,
    children,
    lightColor,
    onPress,
    style,
}: TitleProps & PropsWithChildren) {
    const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, "primary");
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                {
                    backgroundColor: backgroundColor,
                },
                styles.container,
                style as ViewStyle,
            ]}
        >
            <ThemedText type="defaultSemiBold">{titleText}</ThemedText>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 8,
        borderRadius: 10,
        alignSelf: "flex-start",
        flexDirection: "row",
        width: "100%",
        justifyContent: "center",
    },
});
