import { Grid, GridItem, Show, Spinner, Text } from "@chakra-ui/react";
import NavBar from "./comp/NavBar";
import GamesList from "./comp/GamesList";
import GenreList from "./comp/GenreList";

function App() {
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
          <GenreList></GenreList>
        </GridItem>
      </Show>
      <GridItem area="main">
        <GamesList></GamesList>
      </GridItem>
    </Grid>
  );
}

export default App;
