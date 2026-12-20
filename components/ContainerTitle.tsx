import { PropsWithChildren, useState } from "react";
import {
    DimensionValue,
    LayoutChangeEvent,
    StyleSheet,
    Text,
    type TextProps,
    View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";

import { Colors } from "@/constants/Colors";
import { useThemeColor } from "@/hooks/useThemeColor";
import { useColorScheme } from "@/hooks/useColorScheme";

export type ContainerTitleProps = TextProps & {
    lightColor?: string;
    darkColor?: string;
    gradientLeft?: string | keyof typeof Colors.light | keyof typeof Colors.dark;
    gradientRight?: string | keyof typeof Colors.light | keyof typeof Colors.dark;
    widthOverride?: string | null;
};

export function ContainerTitle({
    children,
    darkColor,
    gradientLeft = "text",
    gradientRight = "text",
    lightColor,
    style,
    widthOverride = null,
}: ContainerTitleProps & PropsWithChildren) {
    const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");
    const [textSize, setTextSize] = useState({ width: 0, height: 0 });
    const scheme = useColorScheme() ?? "light";

    const onTextLayout = (e: LayoutChangeEvent) => {
        const { width, height } = e.nativeEvent.layout;

        setTextSize({ width, height });
    };

    const gradLeft = () => {
        let finalGradient = gradientLeft;

        if (gradientLeft in Colors[scheme]) {
            finalGradient = Colors[scheme][gradientLeft as keyof typeof Colors.light];
        }

        return finalGradient;
    };

    const gradRight = () => {
        let finalGradient = gradientRight;

        if (gradientRight in Colors[scheme]) {
            finalGradient = Colors[scheme][gradientRight as keyof typeof Colors.light];
        }

        return finalGradient;
    };

    // A single-color title needs no gradient mask, so draw it directly
    if (gradLeft() === gradRight()) {
        return (
            <Text
                ellipsizeMode="tail"
                numberOfLines={1}
                style={[styles.text, { color: gradLeft() }, style]}
            >
                {children}
            </Text>
        );
    }

    if (textSize.width === 0 || textSize.height === 0) {
        // Render hidden text to measure
        return (
            <Text
                onLayout={onTextLayout}
                style={[
                    {
                        position: "absolute",
                        opacity: 0, // invisible but still renders
                    },
                    styles.text,
                ]}
            >
                {children}
            </Text>
        );
    }

    return (
        <MaskedView
            maskElement={
                <View
                    style={{
                        width: (widthOverride != null ? widthOverride : "auto") as DimensionValue,
                    }}
                >
                    <Text
                        ellipsizeMode="tail"
                        numberOfLines={1}
                        style={[styles.text, { color: gradLeft() }, style]}
                    >
                        {children}
                    </Text>
                </View>
            }
        >
            <LinearGradient
                colors={[gradLeft(), gradRight()]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                    width: textSize.width,
                    height: textSize.height,
                }}
            />
        </MaskedView>
    );
}

const styles = StyleSheet.create({
    maskedView: {
        alignItems: "center",
        flex: 1,
    },
    text: {
        backgroundColor: "transparent",

        color: "#000",

        fontSize: 23,
        fontWeight: "800",

        textAlign: "center",
    },
});
