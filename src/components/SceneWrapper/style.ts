import styled from "styled-components/native";
import { SafeAreaView } from "react-native-safe-area-context";

type ContainerProps = {
  $backgroundColor: string;
};

type ContentProps = {
  $withHorizontalPadding: boolean;
  $paddingHorizontal: number;
};

export const Container = styled(SafeAreaView)<ContainerProps>`
  flex: 1;
  background-color: ${({ $backgroundColor }: ContainerProps) =>
    $backgroundColor};
`;

export const Content = styled.View<ContentProps>`
  flex: 1;
  width: 100%;
  padding: 0
    ${({ $withHorizontalPadding, $paddingHorizontal }: ContentProps) =>
      $withHorizontalPadding ? $paddingHorizontal : 0}px;
`;
