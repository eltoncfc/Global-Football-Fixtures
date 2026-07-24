import styled from "styled-components/native";
import { Dimensions } from "react-native";
import { SceneWrapper } from "../../components";
import { theme } from "../../theme/colors";

export const Wrapper = styled(SceneWrapper).attrs({
  headerStyles: {
    title: {
      color: theme.colors.text,
    },
    subtitle: {
      color: theme.colors.text,
    },
  },
})`
  flex: 1;
`;
