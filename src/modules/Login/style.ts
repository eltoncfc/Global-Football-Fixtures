import styled from "styled-components/native";
import { Dimensions } from "react-native";
import { SceneWrapper } from "../../components";
import { theme } from "../../theme/colors";

const { width } = Dimensions.get("window");

type SpaceProp = {
  value: number;
};

export const Space = styled.View<SpaceProp>`
  margin-top: ${(props: SpaceProp) => props.value ?? 0}px;
`;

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

export const Container = styled.View``;

export const Header = styled.View`
  width: 100%;
  align-items: center;
  background-color: ${theme.colors.surface};
`;

export const HeaderImage = styled.Image`
  width: ${width * 0.4}px;
  height: ${width * 0.4}px;
  margin-bottom: 16px;
`;

export const Content = styled.View`
  justify-content: center;
  align-items: center;
  padding: 0 24px;
`;

export const Title = styled.Text`
  font-size: 22px;
  font-weight: bold;
  margin-top: 16px;
  margin-bottom: 24px;
  text-align: center;
  color: ${theme.colors.black};
`;

export const FormWrapper = styled.View`
  flex: 1;
  width: 100%;
  background-color: ${theme.colors.surface};
`;
