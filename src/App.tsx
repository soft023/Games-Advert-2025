import { Grid, GridItem, Show } from "@chakra-ui/react";
import NavBar from "./comp/NavBar";
import GamesList from "./comp/GamesList";
import GenreList from "./comp/GenreList";
import { useEffect, useState } from "react";
import { Genrex, PlatformFmt } from "./types/Games";
import PlatformList from "./comp/PlatformList";

function App() {
  const [selectedGenre, setSelectedGenre] = useState<Genrex | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFmt | null>(
    null
  );

  console.log("SELECTED PLATFORM =>", selectedPlatform);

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
            onSelectedGen={(selectedGenre) => {
              setSelectedGenre(selectedGenre);
            }}
          ></GenreList>
        </GridItem>
      </Show>
      <GridItem area="main" margin="10px">
        <PlatformList
          onPlatformSelect={(selectedPlatform) => {
            setSelectedPlatform(selectedPlatform);
          }}
          selectedPlat={selectedPlatform?.name}
        />
        <GamesList
          selectedGen={selectedGenre}
          selectedPlatform={selectedPlatform}
        ></GamesList>
      </GridItem>
    </Grid>
  );
}

export default App;
