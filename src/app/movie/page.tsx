import { showToast } from "@/lib/toasty";

import { useMovies } from "./movie.hook";

import { MovieView } from "./movie.view";
import { Button } from "@mui/material";
import { CardTeste } from "./movie.css";

import { useTranslation } from "react-i18next";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function MoviePage() {
  const { movies, isLoading, isError } = useMovies();
  const { t, i18n } = useTranslation();
  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar filmes</p>;

  return (
    <>
      <h1>{t("title")}</h1>
      <button onClick={() => i18n.changeLanguage("pt")}>PT</button>
      <button onClick={() => i18n.changeLanguage("en")}>EN</button>

      <ThemeToggle />
      <button onClick={() => showToast("Teste filme", "success")}>
        toasty
      </button>
      <Button variant="contained">Salvar</Button>
      <CardTeste>Teste</CardTeste>
      <MovieView movies={movies} />
    </>
  );
}
