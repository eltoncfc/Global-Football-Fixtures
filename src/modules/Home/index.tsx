import { Text, View } from "react-native";
import { Wrapper } from "./style";
import { theme } from "../../theme/colors";
import { storageImages } from "../../services/storageImages";

export default function Home() {
  return (
    <Wrapper
      backgroundColor={theme.colors.background}
      title="Login"
      subtitle="Acesse sua conta"
      showLogoImage
      logoImageSource={storageImages.mainLogo}
      hideFooter={false}
      footerStyle={{
        backgroundColor: theme.colors.background,
        borderTopWidth: 0,
      }}
      headerSpacing={false}
      transparentHeader
    ></Wrapper>
  );
}
