import { useEffect, useState } from "react";
import { GenreProps, Genrex } from "../types/Games";
import apiClient, { CanceledError } from "../services/game-client-api";


const useGenres = ()=>{

const [genres, setGenres] = useState<Genrex[]>([]);
const [errorMsg, setErrorMsg] = useState("");
const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const Controller = new AbortController();
    setIsLoading(true);
    apiClient
      .get<GenreProps>("/genres", {
        signal: Controller.signal,
      })
      .then((res) => {
        setGenres(res.data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrorMsg(err.message);
        setIsLoading(false);
      });
    return () => Controller.abort();
  }, [])

  return {genres,errorMsg,isLoading}

}


export default useGenres;