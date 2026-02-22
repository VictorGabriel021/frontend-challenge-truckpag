import { Navbar } from "@/components/layout/Navbar";

import { MoviePage } from "@/app/movie/page";

import { Container, Content } from "./App.css";
import "./global.css";

export function App() {
  return (
    <Container>
      <Navbar />

      <Content>
        <MoviePage />
      </Content>
    </Container>
  );
}
