import styled from "styled-components/native";

type SpaceProp = {
  value: number;
};

const VerticalSpaceStyle = styled.View<SpaceProp>`
  height: ${(props) => props.value ?? 0}px;
`;

export const VerticalSpace = ({ value }: SpaceProp) => {
  return <VerticalSpaceStyle value={value} />;
};
