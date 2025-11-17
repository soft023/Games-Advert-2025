import React, { useEffect, useState } from "react";
import apiClient, { CanceledError } from "../services/game-client-api";
import { GameProps, Gamex } from "../types/Games";
import useGames from "../hooks/useGames";
import { SimpleGrid, Text, HStack } from "@chakra-ui/react";
import GamesCard from "./GamesCard";
import GamesCardSkeleton from "./GamesCardSkeleton";
import GameCardTemplate from "./GameCardTemplate";

const GamesList = () => {
  const { errorMsg, games, isLoading } = useGames();
  const skeleton = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <>
      {errorMsg && <p> {errorMsg}</p>}

      <SimpleGrid columns={{ base: 1, md: 4 }} spacing={10}>
        {isLoading &&
          skeleton.map((ske) => (
            <GameCardTemplate>
              <GamesCardSkeleton key={ske} />
            </GameCardTemplate>
          ))}

        {games.map((game) => (
          <GameCardTemplate>
            <GamesCard key={game.id} eachGame={game} />
          </GameCardTemplate>
        ))}
      </SimpleGrid>
    </>
  );
};

export default GamesList;
