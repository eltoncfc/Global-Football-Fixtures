import React, { useState } from "react";
import { Alert } from "react-native";
import { SceneHeader, SceneWrapper } from "../../components";
import { Container } from "./style";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SceneWrapper
      renderHeader={
        <SceneHeader
          title="Login"
          subtitle="Acesse sua conta"
          showLogoImage
          logoImageSource={require("../../assets/icon.png")}
        />
      }
    >
      <Container />
    </SceneWrapper>
  );
}
