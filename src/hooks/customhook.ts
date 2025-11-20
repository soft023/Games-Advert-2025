import { useEffect, useState } from "react";
import { DataProps } from "../types/Games";
import apiClient, { CanceledError } from "../services/game-client-api";


const useCustomHook = (url:string)=>{

const [data, setData] = useState<any[]>([]);
const [errorMsg, setErrorMsg] = useState("");
const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const Controller = new AbortController();
    setIsLoading(true);
    apiClient
      .get<DataProps>("/"+ url, {
        signal: Controller.signal,
      })
      .then((res) => {
        setData(res.data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrorMsg(err.message);
        setIsLoading(false);
      });
    return () => Controller.abort();
  }, [])

return {data,errorMsg,isLoading}

}

export default useCustomHook;