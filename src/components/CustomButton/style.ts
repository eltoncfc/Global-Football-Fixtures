import styled from "styled-components/native";

import { theme } from "../../theme/colors";

type ButtonContainerProps = {
  $disabled: boolean;
  $variant: "primary" | "secondary" | "ghost";
};

type ButtonTextProps = {
  $variant: "primary" | "secondary" | "ghost";
};

const backgroundByVariant = {
  ghost: "transparent",
  primary: theme.colors.pitch,
  secondary: theme.colors.surface,
} as const;

const borderByVariant = {
  ghost: theme.colors.border,
  primary: theme.colors.pitch,
  secondary: theme.colors.border,
} as const;

const textByVariant = {
  ghost: theme.colors.white,
  primary: theme.colors.black,
  secondary: theme.colors.black,
} as const;

export const Container = styled.View`
  width: 100%;
`;

export const ButtonContainer = styled.TouchableOpacity<ButtonContainerProps>`
  width: 100%;
  min-height: 52px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-radius: 14px;
  padding-horizontal: 16px;
  background-color: ${({ $variant }: ButtonContainerProps) =>
    backgroundByVariant[$variant]};
  border-color: ${({ $variant }: ButtonContainerProps) =>
    borderByVariant[$variant]};
  opacity: ${({ $disabled }: ButtonContainerProps) => ($disabled ? 0.6 : 1)};
`;

export const SideContent = styled.View`
  align-items: center;
  justify-content: center;
`;

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

export const ButtonText = styled.Text<ButtonTextProps>`
  color: ${({ $variant }: ButtonTextProps) => textByVariant[$variant]};
  font-size: 16px;
  font-weight: 700;
`;
