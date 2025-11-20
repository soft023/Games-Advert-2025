import { List, Spinner } from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import GenreCard from "./GenreCard";

const GenreList = () => {
  const { genres, errorMsg, isLoading } = useGenres();
  return (
    <List>
      {isLoading && <Spinner />}
      {genres.map((genx) => (
        <GenreCard key={genx.id} eachGenre={genx} />
      ))}
    </List>
  );
};

export default GenreList;
