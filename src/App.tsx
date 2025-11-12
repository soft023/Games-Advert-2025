import { Grid, GridItem, Show, Text } from "@chakra-ui/react";
import NavBar from "./comp/NavBar";
import GamesList from "./comp/GamesList";

function App() {
  return (
    <Grid
      templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
    >
      <GridItem area="nav">
        <NavBar></NavBar>
      </GridItem>
      <Show above="lg">
        <GridItem area="aside" bg="blue.200">
          <Text>Aside Area</Text>
        </GridItem>
      </Show>
      <GridItem area="main" bg="red.300">
        <GamesList></GamesList>
      </GridItem>
    </Grid>
  );
}

export default App;
