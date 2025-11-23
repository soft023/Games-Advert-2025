import { Grid, GridItem, Show, Spinner, Text } from "@chakra-ui/react";
import NavBar from "./comp/NavBar";
import GamesList from "./comp/GamesList";
import GenreList from "./comp/GenreList";
import { useState } from "react";
import { Genrex } from "./types/Games";

function App() {
  const [selectedGenre, setSelectedGenre] = useState<Genrex | null>(null);

  return (
    <Grid
      templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
      templateColumns={{
        base: "1fr",
        lg: "200px 1fr",
      }}
    >
      <GridItem area="nav">
        <NavBar></NavBar>
      </GridItem>
      <Show above="lg">
        <GridItem area="aside" padding="15px">
          <GenreList
            selectedGenre={selectedGenre}
            onSelectedGen={(selectedGenre) => setSelectedGenre(selectedGenre)}
          ></GenreList>
        </GridItem>
      </Show>
      <GridItem area="main">
        <GamesList selectedGen={selectedGenre}></GamesList>
      </GridItem>
    </Grid>
  );
}

export default App;
