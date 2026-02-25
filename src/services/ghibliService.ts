import { Movie } from "@/app/movie/movie.model";

import { apiClient } from "@/infrastructure/http/axiosClient";

export async function fetchMovies(): Promise<Movie[]> {
  const { data } = await apiClient.get("/films");
  return data;
}
