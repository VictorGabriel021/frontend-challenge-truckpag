import { Navbar } from "@/components/layout/Navbar";

import { MoviePage } from "@/app/movie/page";

import "./global.css";

export function App() {
  return (
    <>
      <Navbar />
      <MoviePage />
    </>
  );
}
