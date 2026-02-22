import styled from "styled-components";

export const Card = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.2s;
  position: relative;
`;

export const PosterWrapper = styled.div`
  position: relative;
  aspect-ratio: 2 / 3;
  overflow: hidden;
`;

export const Poster = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;

  ${PosterWrapper}:hover & {
    transform: scale(1.05);
  }
`;

export const PosterActions = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Content = styled.div`
  padding: 16px;
  flex-grow: 1;
`;

export const Title = styled.h2`
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Meta = styled.p`
  font-size: 0.75rem;
  opacity: 0.7;
  margin-bottom: 8px;
`;

export const RatingRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

export const Star = styled.span`
  font-size: 14px;
  margin-right: 4px;
`;

export const Rating = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
`;

export const NotRated = styled.span`
  font-size: 0.75rem;
  opacity: 0.7;
  margin-left: auto;
  font-style: italic;
`;

export const Info = styled.div`
  font-size: 0.75rem;
  opacity: 0.7;

  strong {
    font-weight: 600;
  }
`;

export const Actions = styled.div`
  padding: 0 16px 16px 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button {
    flex: 1;
    min-width: 150px;
  }
`;

export const NoteDescription = styled.p`
  font-size: 0.75rem;
  border: 1px solid ${(props) => props.theme.colors.primary};
  padding: 10px;
  margin-top: 10px;
  border-radius: 6px;
`;

const MarkedFilter = styled.div`
  position: absolute;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 5px;
  border-radius: 12px;
  padding: 2px 10px;
  text-align: center;
  font-size: 0.75rem;
`;

export const MarkedFavorite = styled(MarkedFilter)`
  left: 10px;
  top: 10px;
  background: ${(props) => props.theme.colors.danger};
`;

export const MarkedRight = styled(MarkedFilter)`
  right: 10px;
  top: 10px;
  flex-direction: column;
  align-items: end;
  border-radius: none;
  padding: 0;
`;

export const MarkedStyles = styled.div`
  border-radius: 12px;
  padding: 2px 10px;
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const MarkedStar = styled(MarkedStyles)`
  background: ${(props) => props.theme.colors.warning};
`;
export const MarkedNote = styled(MarkedStyles)`
  background: ${(props) => props.theme.colors.info};
`;
export const MarkedWatched = styled(MarkedStyles)`
  background: ${(props) => props.theme.colors.primary};
`;
