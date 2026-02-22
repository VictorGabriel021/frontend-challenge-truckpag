import styled from "styled-components";

export const ContainerFilters = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;

  @media (max-width: 768px) {
    div {
      flex: 1;
    }
  }
`;

export const ContainerFiltersButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  p {
    flex-basis: 100%;
  }

  button {
    min-width: 180px;
  }
`;

export const ContentFiltersButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;

  button {
    min-width: 180px;
  }
`;

export const MovieFiltersActivesContainer = styled.div`
  margin-top: 1rem;
`;

export const MovieFiltersActivesContent = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;
