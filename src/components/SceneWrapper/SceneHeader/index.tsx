import React, { ReactNode } from "react";
import {
  ImageSourcePropType,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";

import {
  HeaderAction,
  HeaderActionText,
  HeaderContainer,
  HeaderContent,
  HeaderSide,
  LogoImage,
  Subtitle,
  Title,
  TitleWrapper,
} from "./style";

export type HeaderButtonRenderProps = {
  color?: string;
  size?: number;
};

export type SceneHeaderProps = {
  centerTitle?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  leftHeaderButton?: ReactNode | ((props: HeaderButtonRenderProps) => ReactNode);
  logoImageSource?: ImageSourcePropType;
  onBackPress?: () => void;
  onClosePress?: () => void;
  rightHeaderButton?:
    | ReactNode
    | ((props: HeaderButtonRenderProps) => ReactNode);
  showBackButton?: boolean;
  showCloseButton?: boolean;
  showLogoImage?: boolean;
  subtitle?: string;
  subtitleStyle?: StyleProp<TextStyle>;
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  transparent?: boolean;
};

function renderHeaderButton(
  button: SceneHeaderProps["leftHeaderButton"],
  props: HeaderButtonRenderProps
) {
  return typeof button === "function" ? button(props) : button;
}

export default function SceneHeader({
  centerTitle = true,
  containerStyle,
  leftHeaderButton,
  logoImageSource,
  onBackPress,
  onClosePress,
  rightHeaderButton,
  showBackButton = false,
  showCloseButton = false,
  showLogoImage = false,
  subtitle,
  subtitleStyle,
  title,
  titleStyle,
  transparent = false,
}: SceneHeaderProps) {
  const leftButton = leftHeaderButton ?? null;
  const rightButton = rightHeaderButton ?? null;

  return (
    <HeaderContainer $transparent={transparent} style={containerStyle}>
      <HeaderContent $centerTitle={centerTitle}>
        <HeaderSide>
          {showBackButton ? (
            <HeaderAction activeOpacity={0.75} onPress={onBackPress}>
              <HeaderActionText>{"<"}</HeaderActionText>
            </HeaderAction>
          ) : (
            renderHeaderButton(leftButton, { size: 24 })
          )}
        </HeaderSide>

        <TitleWrapper $centerTitle={centerTitle}>
          {showLogoImage && logoImageSource ? (
            <LogoImage resizeMode="contain" source={logoImageSource} />
          ) : null}

          {title ? <Title style={titleStyle}>{title}</Title> : null}
          {subtitle ? (
            <Subtitle style={subtitleStyle}>{subtitle}</Subtitle>
          ) : null}
        </TitleWrapper>

        <HeaderSide>
          {showCloseButton ? (
            <HeaderAction activeOpacity={0.75} onPress={onClosePress}>
              <HeaderActionText>X</HeaderActionText>
            </HeaderAction>
          ) : (
            renderHeaderButton(rightButton, { size: 24 })
          )}
        </HeaderSide>
      </HeaderContent>
    </HeaderContainer>
  );
}
