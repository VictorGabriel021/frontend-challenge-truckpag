import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MovieData {
  watched: boolean;
  favorite: boolean;
  note: string;
  rating: number;
}

interface MovieStore {
  movies: Record<string, MovieData>;
  toggleWatched: (id: string) => void;
  toggleFavorite: (id: string) => void;
  saveNote: (id: string, note: string, rating: number) => void;
  deleteNote: (id: string) => void;
}

export const useMovieStore = create<MovieStore>()(
  persist(
    (set) => ({
      movies: {},

      toggleWatched: (id) =>
        set((state) => ({
          movies: {
            ...state.movies,
            [id]: {
              ...state.movies[id],
              watched: !state.movies[id]?.watched,
            },
          },
        })),

      toggleFavorite: (id) =>
        set((state) => ({
          movies: {
            ...state.movies,
            [id]: {
              ...state.movies[id],
              favorite: !state.movies[id]?.favorite,
            },
          },
        })),

      saveNote: (id, note, rating) =>
        set((state) => ({
          movies: {
            ...state.movies,
            [id]: { ...state.movies[id], note, rating },
          },
        })),

      deleteNote: (id) =>
        set((state) => ({
          movies: {
            ...state.movies,
            [id]: { ...state.movies[id], note: null, rating: null },
          },
        })),
    }),
    { name: "movie-storage" },
  ),
);
