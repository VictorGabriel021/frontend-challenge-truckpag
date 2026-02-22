import { useTranslation } from "react-i18next";

import { Movie } from "../../movie.model";

import {
  Actions,
  Card,
  Content,
  Info,
  MarkedFavorite,
  MarkedNote,
  MarkedRight,
  MarkedStar,
  MarkedWatched,
  Meta,
  NoteDescription,
  NotRated,
  Poster,
  PosterActions,
  PosterWrapper,
  Rating,
  RatingRow,
  Star,
  Title,
} from "./styles";

import VisibilityIcon from "@mui/icons-material/Visibility";
import NoteIcon from "@mui/icons-material/Note";
import FavoriteIcon from "@mui/icons-material/Favorite";
import GradeIcon from "@mui/icons-material/Grade";

import { Button, ReadMore } from "@/components/ui";

interface MovieCardProps {
  movies: Movie;
}

export function MovieCard({ movies }: MovieCardProps) {
  const { t } = useTranslation();

  function formatMinutes(min: number) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${h}h ${m}m`;
  }

  return (
    <Card>
      <MarkedFavorite>
        <FavoriteIcon fontSize="small" />
        Favorite
      </MarkedFavorite>

      <MarkedRight>
        <MarkedWatched>
          <VisibilityIcon fontSize="small" />
          Watched
        </MarkedWatched>
        <MarkedNote>
          <NoteIcon fontSize="small" />
          Notes
        </MarkedNote>
        <MarkedStar>
          <GradeIcon fontSize="small" />
          5/5
        </MarkedStar>
      </MarkedRight>

      <PosterWrapper>
        <Poster src={movies.image} alt={movies.title} />
        <PosterActions />
      </PosterWrapper>

      <Content>
        <Title>{movies.title}</Title>

        <Meta>
          {movies.release_date} • {formatMinutes(+movies.running_time)}
        </Meta>

        <RatingRow>
          <Star>⭐</Star>
          <Rating>{movies.rt_score}%</Rating>
          <NotRated>Not rated</NotRated>
        </RatingRow>

        <ReadMore text={movies.description} />

        <Info>
          <p>
            <strong>{t("director")}:</strong> {movies.director}
          </p>
          <p>
            <strong>{t("producer")}:</strong> {movies.producer}
          </p>
        </Info>

        <NoteDescription>
          {t("yourNotes")}:
          <p>
            {`Texto para testeexto para testeexto para testeexto para testeexto
            para testeexto para testeexto para testeexto para testeexto para
            testeexto para testeexto para testeexto para testeexto para
            testeexto para testeexto para testeexto para testeexto para
            testeexto para testeexto para testeexto para testeexto para teste`
              .length > 100
              ? "texto menor..."
              : "texto completo"}
          </p>
        </NoteDescription>
      </Content>

      <Actions>
        <Button.Root variant="outlined">
          <Button.Icon>
            <VisibilityIcon />
          </Button.Icon>
          <Button.Text>{t("markWatched")}</Button.Text>
        </Button.Root>
        <Button.Root variant="outlined" color="danger">
          <Button.Icon>
            <FavoriteIcon />
          </Button.Icon>
          <Button.Text>{t("addFavorite")}</Button.Text>
        </Button.Root>
        <Button.Root variant="outlined" color="info">
          <Button.Icon>
            <NoteIcon />
          </Button.Icon>
          <Button.Text>{t("addNotes")}</Button.Text>
        </Button.Root>
      </Actions>
    </Card>
  );
}
