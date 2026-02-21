import { Movie } from "./movie.model";

import { Title, Description } from "./movie.css";

import { useTranslation } from "react-i18next";

export function MovieView({ movies }: { movies: Movie[] | undefined }) {
  const { t } = useTranslation();

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <Title>{t("title")}</Title>
      <Description>{t("description")}</Description>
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
