import styled from "styled-components/native";

import { theme } from "../../../theme/colors";

type HeaderContainerProps = {
  $transparent: boolean;
};

type HeaderContentProps = {
  $centerTitle: boolean;
};

export const HeaderContainer = styled.View<HeaderContainerProps>`
  width: 100%;
  min-height: 64px;
  padding: 12px 24px;
  background-color: ${({ $transparent }: HeaderContainerProps) =>
    $transparent ? "transparent" : theme.colors.surface};
  border-bottom-width: ${({ $transparent }: HeaderContainerProps) =>
    $transparent ? 0 : 1}px;
  border-bottom-color: ${theme.colors.border};
`;

export const HeaderContent = styled.View<HeaderContentProps>`
  min-height: 40px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const HeaderSide = styled.View`
  width: 44px;
  min-height: 40px;
  align-items: center;
  justify-content: center;
`;

export const HeaderAction = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
`;

export const HeaderActionText = styled.Text`
  color: ${theme.colors.text};
  font-size: 24px;
  font-weight: 600;
`;

export const TitleWrapper = styled.View<HeaderContentProps>`
  flex: 1;
  align-items: ${({ $centerTitle }: HeaderContentProps) =>
    $centerTitle ? "center" : "flex-start"};
`;

export const LogoImage = styled.Image`
  width: 120px;
  height: 120px;
  margin-bottom: 6px;
`;

export const Title = styled.Text`
  color: ${theme.colors.text};
  font-size: 20px;
  font-weight: 700;
  text-align: center;
`;

export const Subtitle = styled.Text`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
  margin-top: 2px;
  text-align: center;
`;
