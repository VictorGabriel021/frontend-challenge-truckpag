import styled from "styled-components";

export const Container = styled.div`
  height: 100%;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const Content = styled.div`
  margin: 0 auto;
  max-width: 1200px;
  padding: 2.5rem;

  header {
    color: ${({ theme }) => theme.colors.text};
  }
  h1 {
    color: ${({ theme }) => theme.colors.text};
  }

  p,
  span,
  div {
    color: ${({ theme }) => theme.colors.text};
  }

  @media (min-width: 768px) {
    padding: 3.5rem;
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 2rem;
    }

    p,
    span,
    div {
      font-size: 0.8rem;
    }
  }
`;
