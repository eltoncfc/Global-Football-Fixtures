import styled from "styled-components/native";

import { theme } from "../../theme/colors";

type InputContainerProps = {
  $isFocused: boolean;
  $hasError: boolean;
  $isDisabled: boolean;
};

export const Container = styled.View`
  width: 100%;
`;

export const Label = styled.Text`
  margin-bottom: 8px;
  color: ${theme.colors.white};
  font-size: 14px;
  font-weight: 600;
`;

export const InputContainer = styled.View<InputContainerProps>`
  width: 100%;
  min-height: 52px;
  flex-direction: row;
  align-items: center;
  border-width: 1px;
  border-radius: 14px;
  padding-horizontal: 16px;
  background-color: ${theme.colors.surface};
  border-color: ${({ $hasError, $isFocused }: InputContainerProps) =>
    $hasError
      ? theme.colors.error
      : $isFocused
        ? theme.colors.pitch
        : theme.colors.border};
  opacity: ${({ $isDisabled }: InputContainerProps) => ($isDisabled ? 0.6 : 1)};
`;

export const SideContent = styled.View`
  align-items: center;
  justify-content: center;
`;

export const Input = styled.TextInput`
  flex: 1;
  min-height: 52px;
  color: ${theme.colors.black};
  font-size: 16px;
`;

export const HelperText = styled.Text`
  margin-top: 8px;
  color: ${theme.colors.textSecondary};
  font-size: 12px;
`;

export const ErrorText = styled(HelperText)`
  color: ${theme.colors.error};
`;
