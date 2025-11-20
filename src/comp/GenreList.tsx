import { List, Spinner } from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import GenreCard from "./GenreCard";
import useCustomHook from "../hooks/customhook";

const GenreList = () => {
  // const { genres, errorMsg, isLoading } = useGenres();
  const { data, errorMsg, isLoading } = useCustomHook("genres");
  return (
    <List>
      {isLoading && <Spinner />}
      {errorMsg && null}
      {data.map((genx) => (
        <GenreCard key={genx.id} eachGenre={genx} />
      ))}
    </List>
  );
};

export default GenreList;
