import React from "react";
import { Wrapper } from "./style";
import { theme } from "../../theme/colors";
import { storageImages } from "../../services/storageImages";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { Space } from "../../components/Structure";

export default function Login() {
  return (
    <Wrapper
      backgroundColor={theme.colors.background}
      title="Login"
      subtitle="Acesse sua conta"
      showLogoImage
      logoImageSource={storageImages.mainLogo}
      hideFooter={false}
      footer={
        <CustomButton
          title="Continuar"
          variant="secondary"
          onPress={() => {}}
        />
      }
      footerStyle={{
        backgroundColor: theme.colors.background,
        borderTopWidth: 0,
      }}
      headerSpacing={false}
      transparentHeader
    >
      <CustomInput
        label="E-mail"
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Space value={16} />
      <CustomInput
        label="Senha"
        placeholder="Digite sua senha"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        secureTextEntry
      />
    </Wrapper>
  );
}
