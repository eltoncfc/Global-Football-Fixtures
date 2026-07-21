import styled from "styled-components/native";

type SpaceProp = {
  value: number;
};

export const Space = styled.View<SpaceProp>`
  margin-bottom: ${(props) => props.value ?? 0}px;
`;

export const HorizontalSpace = styled.View<SpaceProp>`
  margin-right: ${(props) => props.value ?? 0}px;
`;

export const HorizontalView = styled.View`
  flex-direction: row;
`;

export const HorizontalViewSpaceBetween = styled(HorizontalView)`
  justify-content: space-between;
`;

export const ContentCenter = styled.View`
  align-items: center;
`;

export const HorizontalSeparator = styled.View`
  flex: 1;
  height: 2px;
  background-color: ${(props) => props.theme.colors.border.secondary};
`;
