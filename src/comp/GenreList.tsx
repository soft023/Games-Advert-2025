import { List, Spinner } from "@chakra-ui/react";
import GenreCard from "./GenreCard";
import useCustomHook from "../hooks/customhook";
import { Genrex } from "../types/Games";

interface Props {
  onSelectedGen: (genre: Genrex) => void;
  selectedGenre: Genrex | null;
}

const GenreList = ({ onSelectedGen, selectedGenre }: Props) => {
  // const { genres, errorMsg, isLoading } = useGenres();
  const { data, errorMsg, isLoading } = useCustomHook<Genrex>("genres");
  return (
    <List>
      {isLoading && <Spinner />}
      {errorMsg && null}
      {data.map((gen) => (
        <GenreCard
          selectedGenre={selectedGenre}
          key={gen.id}
          eachGenre={gen}
          onSelected={(gen) => onSelectedGen(gen)}
        />
      ))}
    </List>
  );
};

export default GenreList;
