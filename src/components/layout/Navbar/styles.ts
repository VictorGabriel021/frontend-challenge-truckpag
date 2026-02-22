import styled from "styled-components";

export const HeaderCustom = styled.header`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  gap: 5px;
`;

export const Container = styled.div`
  display: flex;
  flex-wrap: wrap-reverse;
  gap: 5px;
  justify-content: end;
`;
