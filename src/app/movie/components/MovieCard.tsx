import { Movie } from "../movie.model";

export function MovieCard({ movies }: { movies: Movie[] }) {
  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.id}>
          <h2>{movie.title}</h2>
          <p>
            {movie.release_date} | {movie.running_time} min
          </p>
        </li>
      ))}
    </ul>
  );
}
