import { PropsWithChildren } from "react";
import { GestureResponderEvent, type TextProps, View } from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";

import { ContainerDescription } from "@/components/ContainerDescription";
import { ContainerTitle } from "@/components/ContainerTitle";
import { HorizontalSpacer } from "@/components/HorizontalSpacer";
import { MoreInfoButton } from "@/components/MoreInfoButton";
import { PrimaryContainer } from "@/components/PrimaryContainer";
import { VerticalSpacer } from "@/components/VerticalSpacer";

import { IconSymbol } from "@/components/ui/IconSymbol";

export type InfoContainerProps = TextProps & {
    descriptionText: string;
    moreInfoOnPress?: ((event: GestureResponderEvent) => void) | undefined;
    timerText?: string | null;
    titleText: string;
};

export function InfoContainer({
    descriptionText,
    onPress,
    moreInfoOnPress,
    style,
    timerText = null,
    titleText,
}: InfoContainerProps & PropsWithChildren) {
    const color = useThemeColor({ light: "", dark: "" }, "secondaryText");
    const card = useThemeColor({}, "card");
    const textColor = useThemeColor({}, "text");
    const cardBorder = useThemeColor({}, "cardBorder");

    return (
        <PrimaryContainer
            mainColor={"info"}
            onPress={onPress}
            style={[
                {
                    flex: 1,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignSelf: "stretch",
                    alignContent: "flex-start",
                    backgroundColor: card,
                    borderColor: cardBorder,
                    padding: 16,
                },
                style,
            ]}
        >
            <View
                style={{
                    alignItems: "center",
                    flexDirection: "row",
                    width: "100%",
                }}
            >
                <ContainerTitle
                    gradientLeft={textColor}
                    gradientRight={textColor}
                    style={{
                        fontSize: 18,
                        fontWeight: "700",

                        textAlign: "left",
                    }}
                >
                    {titleText}
                </ContainerTitle>
                {moreInfoOnPress && <MoreInfoButton onPress={moreInfoOnPress} />}
            </View>
            <VerticalSpacer gap={10} />

            <ContainerDescription>{descriptionText}</ContainerDescription>
            <VerticalSpacer gap={10} />
            {timerText && (
                <ContainerDescription>
                    <IconSymbol color={color} name="clock.fill" size={13} />
                    <HorizontalSpacer gap={5} />
                    {timerText}
                </ContainerDescription>
            )}
        </PrimaryContainer>
    );
}
