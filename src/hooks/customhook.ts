import { useEffect, useState } from "react";
import apiClient, { CanceledError } from "../services/game-client-api";
import { Genrex } from "../types/Games";

const useCustomHook = <T>(url: string, selectedGen?: Genrex | null) => {
  const [data, setData] = useState<T[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    apiClient
      .get<{ results: T[] }>("/" + url, {
        signal: controller.signal,
        params: selectedGen ? { genres: selectedGen.id } : {},
      })
      .then((res) => setData(res.data.results))
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrorMsg(err.message);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [url, selectedGen]); // ← include query if it can change

  return { data, errorMsg, isLoading };
};

export default useCustomHook;
