import React, { ReactNode } from "react";
import { ActivityIndicator, TouchableOpacityProps } from "react-native";

import { theme } from "../../theme/colors";
import {
  ButtonContainer,
  ButtonText,
  Container,
  Content,
  SideContent,
} from "./style";

export type CustomButtonProps = TouchableOpacityProps & {
  leftContent?: ReactNode;
  loading?: boolean;
  rightContent?: ReactNode;
  title: string;
  variant?: "primary" | "secondary" | "ghost";
};

const loaderColorByVariant = {
  ghost: theme.colors.white,
  primary: theme.colors.black,
  secondary: theme.colors.black,
} as const;

export default function CustomButton({
  activeOpacity = 0.8,
  disabled = false,
  leftContent,
  loading = false,
  rightContent,
  title,
  variant = "primary",
  ...rest
}: CustomButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Container>
      <ButtonContainer
        $disabled={isDisabled}
        $variant={variant}
        activeOpacity={activeOpacity}
        disabled={isDisabled}
        {...rest}
      >
        <Content>
          {loading ? (
            <ActivityIndicator color={loaderColorByVariant[variant]} size="small" />
          ) : (
            <>
              {leftContent ? <SideContent>{leftContent}</SideContent> : null}
              <ButtonText $variant={variant}>{title}</ButtonText>
              {rightContent ? <SideContent>{rightContent}</SideContent> : null}
            </>
          )}
        </Content>
      </ButtonContainer>
    </Container>
  );
}
