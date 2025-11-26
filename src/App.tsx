import { Grid, GridItem, Show } from "@chakra-ui/react";
import NavBar from "./comp/NavBar";
import GamesList from "./comp/GamesList";
import GenreList from "./comp/GenreList";
import { useState } from "react";
import { Genrex, PlatformFmt, SortProps } from "./types/Games";
import PlatformList from "./comp/PlatformList";
import SortSelector from "./comp/SortSelector";

function App() {
  const [selectedSort, setSelectedSort] = useState<SortProps | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<Genrex | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFmt | null>(
    null
  );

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

        <SortSelector
          selectedSort={selectedSort}
          onSortSelected={(selectedSort) => {
            setSelectedSort(selectedSort);
          }}
        />

        <GamesList
          selectedGen={selectedGenre}
          selectedSort={selectedSort}
          selectedPlatform={selectedPlatform}
        ></GamesList>
      </GridItem>
    </Grid>
  );
}

export default App;
