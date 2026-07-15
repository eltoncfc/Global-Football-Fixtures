import React, { ReactNode, useState } from "react";
import { TextInputProps } from "react-native";

import {
  Container,
  ErrorText,
  HelperText,
  Input,
  InputContainer,
  Label,
  SideContent,
} from "./style";

export type CustomInputProps = TextInputProps & {
  error?: string;
  helperText?: string;
  label?: string;
  leftContent?: ReactNode;
  rightContent?: ReactNode;
};

export default function CustomInput({
  editable = true,
  error,
  helperText,
  label,
  leftContent,
  onBlur,
  onFocus,
  placeholderTextColor = "#94A3B8",
  rightContent,
  ...rest
}: CustomInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  function handleFocus(event: Parameters<NonNullable<TextInputProps["onFocus"]>>[0]) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: Parameters<NonNullable<TextInputProps["onBlur"]>>[0]) {
    setIsFocused(false);
    onBlur?.(event);
  }

  return (
    <Container>
      {label ? <Label>{label}</Label> : null}

      <InputContainer
        $hasError={Boolean(error)}
        $isDisabled={!editable}
        $isFocused={isFocused}
      >
        {leftContent ? <SideContent>{leftContent}</SideContent> : null}

        <Input
          editable={editable}
          onBlur={handleBlur}
          onFocus={handleFocus}
          placeholderTextColor={placeholderTextColor}
          {...rest}
        />

        {rightContent ? <SideContent>{rightContent}</SideContent> : null}
      </InputContainer>

      {error ? <ErrorText>{error}</ErrorText> : null}
      {!error && helperText ? <HelperText>{helperText}</HelperText> : null}
    </Container>
  );
}
