import React from "react";
import { Container, Wrapper } from "./style";
import { theme } from "../../theme/colors";
import { storageImages } from "../../services/storageImages";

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
      <Container />
    </Wrapper>
  );
}
