import React from "react";
import { Container, Wrapper } from "./style";
import { theme } from "../../theme/colors";
import { storageImages } from "../../services/storageImages";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

export default function Login() {
  return (
    <Wrapper
      backgroundColor={theme.colors.background}
      title="Login"
      subtitle="Acesse sua conta"
      showLogoImage
      logoImageSource={storageImages.mainLogo}
      hideFooter
      headerSpacing={false}
      transparentHeader
    >
      <CustomInput
        label="E-mail"
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <CustomInput
        label="Senha"
        placeholder="Digite sua senha"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        secureTextEntry
      />
      <CustomButton title="Continuar" variant="secondary" onPress={() => {}} />

      <Container />
    </Wrapper>
  );
}
