import React, { useEffect, useState } from "react";
import apiClient, { CanceledError } from "../services/game-client-api";
import { GameProps, Gamex } from "../types/Games";
import useGames from "../hooks/useGames";

const GamesList = () => {
  const { errorMsg, games } = useGames();

  return (
    <>
      {errorMsg && <p> {errorMsg}</p>}
      <ul>
        {games.map((game, index) => (
          <li key={index}> {game.name} </li>
        ))}
      </ul>
    </>
  );
};

export default GamesList;
