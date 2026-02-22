import { useMovies } from "./hooks/userMovies";

import { MovieView } from "./movie.view";

export function MoviePage() {
  const { movies, isLoading, isError } = useMovies();

  return <MovieView movies={movies} isLoading={isLoading} isError={isError} />;
}
