import { Movie } from "./movie.model";

export function MovieView({ movies }: { movies: Movie[] | undefined }) {
  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h1>Studio Ghibli Movies</h1>
      <ul>
        {movies?.map((movie) => (
          <li key={movie.id}>
            <h2>{movie.title}</h2>
            <p>
              {movie.release_date} | {movie.running_time} min
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
