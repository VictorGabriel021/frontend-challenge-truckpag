import { useMemo, useState } from "react";

import { Movie } from "../movie.model";

import { ActiveFilter, SortOption } from "../movie.type";

export function useMovieFilters(movies?: Movie[]) {
  const [filters, setFilters] = useState<ActiveFilter[]>([]);
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState(false);
  const [sort, setSort] = useState<SortOption>("default");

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

    return movies
      .filter((movie) => {
        const text = search.toLowerCase();
        return (
          movie.title.toLowerCase().includes(text) ||
          (checked && movie.description.toLowerCase().includes(text))
        );
      })
      .sort((a, b) => {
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
  }, [movies, search, checked, sort]);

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
