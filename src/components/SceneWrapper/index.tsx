import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  StatusBar,
  StatusBarStyle,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import { Edge } from "react-native-safe-area-context";

import { theme } from "../../theme/colors";
import SceneHeader, { SceneHeaderProps } from "./SceneHeader";
import { BodyLoadingContainer, Container, Content, Footer } from "./style";

type SceneWrapperProps = {
  children: ReactNode;
  backgroundColor?: string;
  centerTitle?: SceneHeaderProps["centerTitle"];
  contentContainerStyle?: StyleProp<ViewStyle>;
  edges?: Edge[];
  footer?: ReactNode | (() => ReactNode);
  footerStyle?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  headerProps?: SceneHeaderProps;
  headerStyles?: {
    container?: SceneHeaderProps["containerStyle"];
    subtitle?: SceneHeaderProps["subtitleStyle"];
    title?: SceneHeaderProps["titleStyle"];
  };
  headerSpacing?: boolean;
  hideFooter?: boolean;
  leftHeaderButton?: SceneHeaderProps["leftHeaderButton"];
  logoImageSource?: SceneHeaderProps["logoImageSource"];
  onBackPress?: SceneHeaderProps["onBackPress"];
  onClosePress?: SceneHeaderProps["onClosePress"];
  paddingHorizontal?: number;
  renderHeader?: ReactNode | (() => ReactNode);
  rightHeaderButton?: SceneHeaderProps["rightHeaderButton"];
  showBackButton?: SceneHeaderProps["showBackButton"];
  showBodyLoading?: boolean;
  showCloseButton?: SceneHeaderProps["showCloseButton"];
  showHeader?: boolean;
  showLogoImage?: SceneHeaderProps["showLogoImage"];
  statusBarBackgroundColor?: string;
  statusBarStyle?: StatusBarStyle;
  style?: StyleProp<ViewStyle>;
  subtitle?: SceneHeaderProps["subtitle"];
  subtitleStyle?: StyleProp<TextStyle>;
  title?: SceneHeaderProps["title"];
  titleStyle?: StyleProp<TextStyle>;
  transparentHeader?: SceneHeaderProps["transparent"];
  withHorizontalPadding?: boolean;
};

export default function SceneWrapper({
  backgroundColor = theme.colors.background,
  centerTitle,
  children,
  contentContainerStyle,
  edges = ["top", "right", "bottom", "left"],
  footer,
  footerStyle,
  fullWidth = false,
  headerProps,
  headerStyles,
  headerSpacing = true,
  hideFooter = true,
  leftHeaderButton,
  logoImageSource,
  onBackPress,
  onClosePress,
  paddingHorizontal = 24,
  renderHeader,
  rightHeaderButton,
  showBackButton,
  showBodyLoading = false,
  showCloseButton,
  showHeader,
  showLogoImage,
  statusBarBackgroundColor = backgroundColor,
  statusBarStyle = "dark-content",
  style,
  subtitle,
  subtitleStyle,
  title,
  titleStyle,
  transparentHeader,
  withHorizontalPadding = true,
}: SceneWrapperProps) {
  const header = typeof renderHeader === "function" ? renderHeader() : renderHeader;
  const footerContent = typeof footer === "function" ? footer() : footer;
  const shouldShowHeader =
    showHeader ??
    Boolean(
      renderHeader ||
        headerProps ||
        title ||
        subtitle ||
        showBackButton ||
        showCloseButton ||
        showLogoImage ||
        leftHeaderButton ||
        rightHeaderButton
    );
  const shouldUseHorizontalPadding = fullWidth ? false : withHorizontalPadding;

  return (
    <Container $backgroundColor={backgroundColor} edges={edges} style={style}>
      <StatusBar
        backgroundColor={statusBarBackgroundColor}
        barStyle={statusBarStyle}
      />

      {shouldShowHeader ? (
        header ?? (
          <SceneHeader
            centerTitle={centerTitle}
            containerStyle={headerStyles?.container}
            leftHeaderButton={leftHeaderButton}
            logoImageSource={logoImageSource}
            onBackPress={onBackPress}
            onClosePress={onClosePress}
            rightHeaderButton={rightHeaderButton}
            showBackButton={showBackButton}
            showCloseButton={showCloseButton}
            showLogoImage={showLogoImage}
            subtitle={subtitle}
            subtitleStyle={[headerStyles?.subtitle, subtitleStyle]}
            title={title}
            titleStyle={[headerStyles?.title, titleStyle]}
            transparent={transparentHeader}
            {...headerProps}
          />
        )
      ) : null}

      <Content
        $headerSpacing={headerSpacing && shouldShowHeader}
        $paddingHorizontal={paddingHorizontal}
        $withHorizontalPadding={shouldUseHorizontalPadding}
        style={contentContainerStyle}
      >
        {showBodyLoading ? (
          <BodyLoadingContainer>
            <ActivityIndicator color={theme.colors.pitch} size="large" />
          </BodyLoadingContainer>
        ) : (
          children
        )}
      </Content>

      {!hideFooter && footerContent ? (
        <Footer style={footerStyle}>{footerContent}</Footer>
      ) : null}
    </Container>
  );
}

export type { SceneWrapperProps };
export { SceneHeader };
export type { SceneHeaderProps };
