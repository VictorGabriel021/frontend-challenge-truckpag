import { useMovieStore } from "@/stores/movie.store";
import { act } from "react";
import { beforeEach, describe, expect, it } from "vitest";

describe("Movie Store - Favorite Toggle", () => {
  beforeEach(() => {
    useMovieStore.setState({ movies: {} }); // reset store
  });

  it("should toggle favorite", () => {
    const store = useMovieStore.getState();

    act(() => {
      store.toggleFavorite("1");
    });

    expect(useMovieStore.getState().movies["1"].favorite).toBe(true);

    act(() => {
      store.toggleFavorite("1");
    });

    expect(useMovieStore.getState().movies["1"].favorite).toBe(false);
  });
});
