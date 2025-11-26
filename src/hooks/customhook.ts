import { useEffect, useState } from "react";
import apiClient, { CanceledError } from "../services/game-client-api";
import { Genrex, PlatformFmt, SortProps } from "../types/Games";




const useCustomHook = <T>(
  url: string,
  selectedGen?: Genrex | null,
  selectedPlatform?: PlatformFmt | null,
  selectedSort?: SortProps | null,
  searchText?: string | null

) => {
  const [data, setData] = useState<T[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController(); // MUST BE FIRST

    const params: any = {};
    if (selectedGen) params.genres = selectedGen.id;
    if (selectedPlatform) params.platforms = selectedPlatform.id;
    if (selectedSort) params.ordering = selectedSort.value;
    if (searchText) params.search = searchText;

 

    setIsLoading(true);
    apiClient
      .get<{ results: T[] }>("/" + url, {
        signal: controller.signal,
        params: Object.keys(params).length ? params : undefined,
      })
      .then((res) => setData(res.data.results))
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setErrorMsg(err.message);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [url, selectedGen, selectedPlatform,selectedSort,searchText]);

  return { data, errorMsg, isLoading };
};

export default useCustomHook;
