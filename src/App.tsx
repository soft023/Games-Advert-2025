import { Box, Grid, GridItem, Show, Text } from "@chakra-ui/react";

function App() {
  return (
    <Grid
      templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
    >
      <GridItem area="nav" bg="green.400">
        <Text>Nav Area</Text>
      </GridItem>
      <Show above="lg">
        <GridItem area="aside" bg="blue.200">
          <Text>Aside Area</Text>
        </GridItem>
      </Show>
      <GridItem area="main" bg="red.300">
        <Text>Main Area</Text>
      </GridItem>
    </Grid>
  );
}

export default App;
