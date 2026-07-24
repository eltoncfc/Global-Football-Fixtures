import React from "react";
import { Wrapper } from "./style";
import { theme } from "../../theme/colors";
import { storageImages } from "../../services/storageImages";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { Space } from "../../components/Structure";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../routes";

type LoginNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Login() {
  const navigation = useNavigation<LoginNavigationProp>();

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
          onPress={() => navigation.navigate("Home")}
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
