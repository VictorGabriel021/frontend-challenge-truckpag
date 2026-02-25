import { useQuery } from "@tanstack/react-query";

import { Movie } from "../movie.model";

import { fetchMovies } from "@/services/ghibliService";

export function useMovies() {
  const {
    data: movies,
    isLoading,
    isError,
  } = useQuery<Movie[]>({
    queryKey: ["movies"],
    queryFn: fetchMovies,
  });

  return { movies, isLoading, isError };
}
