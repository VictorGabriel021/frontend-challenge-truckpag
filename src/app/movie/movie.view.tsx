import { useTranslation } from "react-i18next";

import { Movie } from "./movie.model";

import {
  Container,
  Title,
  Description,
  TitleError,
  NotFoundText,
  CardsContainer,
} from "./movie.css";

import { LoadingScreen } from "@/components/ui/LoadingScreen";

import { MovieFilters, MovieCard } from "./components";

import { useMovieFilters } from "./hooks/useMovieFilters";

interface MovieViewProps {
  movies: Movie[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

export function MovieView({ movies, isLoading, isError }: MovieViewProps) {
  const { t } = useTranslation();
  const filters = useMovieFilters(movies);

  if (isLoading) return <LoadingScreen />;
  if (isError) return <TitleError>{t("errorLoadMovies")}</TitleError>;

  return (
    <Container>
      <Title>{t("title")}</Title>
      <Description>{t("description")}</Description>

      <MovieFilters {...filters} />

      {filters.filteredMovies.length === 0 && (
        <NotFoundText>
          {t("noResultsFor")} "{filters.search}"
        </NotFoundText>
      )}

      {filters.filteredMovies.length > 0 && (
        <CardsContainer>
          {filters.filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movies={movie} search={filters.search} />
          ))}
        </CardsContainer>
      )}
    </Container>
  );
}
