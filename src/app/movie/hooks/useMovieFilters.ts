import { useMemo, useState } from "react";

import { Movie } from "../movie.model";

import { ActiveFilter, SortOption } from "../movie.type";

import { useMovieStore } from "@/stores/movie.store";

export function useMovieFilters(movies?: Movie[]) {
  const [filters, setFilters] = useState<ActiveFilter[]>([]);
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState(false);
  const [sort, setSort] = useState<SortOption>("default");

  const userMovies = useMovieStore((s) => s.movies);

  function toggleFilter(filter: ActiveFilter) {
    setFilters((prev) =>
      prev.some((f) => JSON.stringify(f) === JSON.stringify(filter))
        ? prev.filter((f) => JSON.stringify(f) !== JSON.stringify(filter))
        : [...prev, filter],
    );
  }

  function changeSort(value: SortOption) {
    setSort(value);
    setFilters((prev) => [
      ...prev.filter((f) => typeof f !== "object"),
      { sort: value },
    ]);
  }

  const filteredMovies = useMemo(() => {
    if (!movies) return [];

    let list = movies;

    if (search) {
      const text = search.toLowerCase();
      list = list.filter((movie) => {
        const matchTitle = movie.title.toLowerCase().includes(text);
        const matchDesc =
          checked && movie.description.toLowerCase().includes(text);

        return matchTitle || matchDesc;
      });
    }

    if (filters.includes("favorites")) {
      list = list.filter((m) => userMovies[m.id]?.favorite);
    }

    if (filters.includes("watched")) {
      list = list.filter((m) => userMovies[m.id]?.watched);
    }

    if (filters.includes("withNotes")) {
      list = list.filter((m) => !!userMovies[m.id]?.note);
    }

    if (filters.includes("rating")) {
      list = list.filter((m) => (userMovies[m.id]?.rating ?? 0) > 0);
    }

    return [...list].sort((a, b) => {
      switch (sort) {
        case "titleAZ":
          return a.title.localeCompare(b.title);
        case "titleZA":
          return b.title.localeCompare(a.title);

        case "durationAsc":
          return +a.running_time - +b.running_time;
        case "durationDesc":
          return +b.running_time - +a.running_time;

        case "scroreHighest":
          return +b.rt_score - +a.rt_score;
        case "scoreLowest":
          return +a.rt_score - +b.rt_score;

        default:
          return 0;
      }
    });
  }, [movies, search, checked, sort, filters, userMovies]);

  return {
    filters,
    search,
    checked,
    sort,
    filteredMovies,

    setSearch,
    setChecked,
    toggleFilter,
    changeSort,

    clearFilters: () => {
      setFilters([]);
      setSearch("");
      setChecked(false);
      setSort("default");
    },
  };
}
