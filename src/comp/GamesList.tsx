import React, { useEffect, useState } from "react";
import apiClient, { CanceledError } from "../services/game-client-api";
import { GameProps, Gamex } from "../types/Games";
import useGames from "../hooks/useGames";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GamesCard from "./GamesCard";

const GamesList = () => {
  const { errorMsg, games } = useGames();

  return (
    <>
      {errorMsg && <p> {errorMsg}</p>}
      <SimpleGrid columns={{ base: 1, md: 4 }} spacing={10}>
        {games.map((game) => (
          <>
            <GamesCard key={game.id} eachGame={game} />
          </>
        ))}
      </SimpleGrid>
    </>
  );
};

export default GamesList;
