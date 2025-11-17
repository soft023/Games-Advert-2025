import { useEffect, useState } from "react";
import { GameProps, Gamex } from "../types/Games";
import apiClient, { CanceledError } from "../services/game-client-api";


const useGames = ()=>{

const [games, setGames] = useState<Gamex[]>([]);
const [errorMsg, setErrorMsg] = useState("");
const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const Controller = new AbortController();
    setIsLoading(true);
    apiClient
      .get<GameProps>("/games", {
        signal: Controller.signal,
      })
      .then((res) => {
        setGames(res.data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrorMsg(err.message);
        setIsLoading(false);
      });
    return () => Controller.abort();
  }, [])

  return {games,errorMsg,isLoading}

}


export default useGames;