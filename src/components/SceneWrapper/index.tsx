import React, { ReactNode } from "react";
import { StatusBar, StatusBarStyle, StyleProp, ViewStyle } from "react-native";
import { Edge } from "react-native-safe-area-context";

import { theme } from "../../theme/colors";
import SceneHeader, { SceneHeaderProps } from "./SceneHeader";
import { Container, Content } from "./style";

type SceneWrapperProps = {
  children: ReactNode;
  backgroundColor?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  edges?: Edge[];
  headerProps?: SceneHeaderProps;
  paddingHorizontal?: number;
  renderHeader?: ReactNode | (() => ReactNode);
  showHeader?: boolean;
  statusBarBackgroundColor?: string;
  statusBarStyle?: StatusBarStyle;
  withHorizontalPadding?: boolean;
};

export default function SceneWrapper({
  backgroundColor = theme.colors.background,
  children,
  contentContainerStyle,
  edges = ["top", "right", "bottom", "left"],
  headerProps,
  paddingHorizontal = 24,
  renderHeader,
  showHeader = Boolean(headerProps || renderHeader),
  statusBarBackgroundColor = backgroundColor,
  statusBarStyle = "dark-content",
  withHorizontalPadding = true,
}: SceneWrapperProps) {
  const header = typeof renderHeader === "function" ? renderHeader() : renderHeader;

  return (
    <Container $backgroundColor={backgroundColor} edges={edges}>
      <StatusBar
        backgroundColor={statusBarBackgroundColor}
        barStyle={statusBarStyle}
      />

      {showHeader ? header ?? <SceneHeader {...headerProps} /> : null}

      <Content
        $paddingHorizontal={paddingHorizontal}
        $withHorizontalPadding={withHorizontalPadding}
        style={contentContainerStyle}
      >
        {children}
      </Content>
    </Container>
  );
}

export type { SceneWrapperProps };
export { SceneHeader };
export type { SceneHeaderProps };
