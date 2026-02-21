import { useMovies } from "./movie.hook";

import { MovieView } from "./movie.view";

export function MoviePage() {
  const { movies, isLoading, isError } = useMovies();
  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar filmes</p>;

  return <MovieView movies={movies} />;
}
