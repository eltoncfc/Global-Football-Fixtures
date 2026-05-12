import React from "react";
import { Container, Wrapper } from "./style";
import { theme } from "../../theme/colors";

export default function Login() {
  return (
    <Wrapper
      backgroundColor={theme.colors.background}
      title="Login"
      subtitle="Acesse sua conta"
      showLogoImage
      logoImageSource={require("../../assets/icon.png")}
      hideFooter
      headerSpacing={false}
      transparentHeader
    >
      <Container />
    </Wrapper>
  );
}
