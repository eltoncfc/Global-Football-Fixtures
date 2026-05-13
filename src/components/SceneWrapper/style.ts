import styled from "styled-components/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../../theme/colors";

type ContainerProps = {
  $backgroundColor: string;
};

type ContentProps = {
  $withHorizontalPadding: boolean;
  $paddingHorizontal: number;
  $headerSpacing: boolean;
};

export const Container = styled(SafeAreaView)<ContainerProps>`
  flex: 1;
  background-color: ${({ $backgroundColor }: ContainerProps) =>
    $backgroundColor};
`;

export const Content = styled.View<ContentProps>`
  flex: 1;
  width: 100%;
  padding-top: ${({ $headerSpacing }: ContentProps) =>
    $headerSpacing ? 16 : 0}px;
  padding-horizontal: ${({
    $withHorizontalPadding,
    $paddingHorizontal,
  }: ContentProps) => ($withHorizontalPadding ? $paddingHorizontal : 0)}px;
`;

export const BodyLoadingContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const Footer = styled.View`
  width: 100%;
  padding: 16px 24px;
  background-color: ${theme.colors.surface};
  border-top-width: 1px;
  border-top-color: ${theme.colors.border};
`;
