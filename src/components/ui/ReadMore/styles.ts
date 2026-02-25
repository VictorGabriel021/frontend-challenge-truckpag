import styled from "styled-components";

export const Container = styled.div`
  margin-bottom: 8px;
`;

export const Description = styled.p<{ $expanded: string }>`
  ${({ $expanded }) =>
    $expanded === "false" &&
    `
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  `}
`;

export const ReadMoreContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
  cursor: pointer;
  width: fit-content;
  border-radius: 4px;
  padding: 2px 4px;
  font-size: 0.75rem;
  transition: all 0.2s ease;
  opacity: 0.7;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
  }
`;
