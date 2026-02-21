import { showToast } from "@/lib/toasty";

import { useMovies } from "./movie.hook";

import { MovieView } from "./movie.view";
import { Button } from "@mui/material";
import { CardTeste } from "./movie.css";

export function MoviePage() {
  const { movies, isLoading, isError } = useMovies();

  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar filmes</p>;

  return (
    <>
      <button onClick={() => showToast("Teste filme", "success")}>
        toasty
      </button>
      <Button variant="contained">Salvar</Button>
      <CardTeste>Teste</CardTeste>
      <MovieView movies={movies} />
    </>
  );
}
