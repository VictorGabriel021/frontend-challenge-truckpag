import axios from "axios";

import { Movie } from "@/app/movie/movie.model";

const API_URL = "https://ghibliapi.vercel.app/films";

export async function fetchMovies(): Promise<Movie[]> {
  const { data } = await axios.get<Movie[]>(API_URL);
  return data;
}
