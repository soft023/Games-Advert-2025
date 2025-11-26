import { SimpleGrid } from "@chakra-ui/react";
import GamesCard from "./GamesCard";
import GamesCardSkeleton from "./GamesCardSkeleton";
import GameCardTemplate from "./GameCardTemplate";
import { Gamex, Genrex, PlatformFmt, SortProps } from "../types/Games";
import useCustomHook from "../hooks/customhook";

interface Props {
  selectedGen?: Genrex | null;
  selectedPlatform?: PlatformFmt | null;
  selectedSort?: SortProps | null;
}

const GamesList = ({ selectedGen, selectedPlatform, selectedSort }: Props) => {
  const { errorMsg, data, isLoading } = useCustomHook<Gamex>(
    "games",
    selectedGen,
    selectedPlatform,
    selectedSort
  );
  const skeleton = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <>
      {errorMsg && <p> {errorMsg}</p>}

      <SimpleGrid columns={{ base: 1, md: 4 }} spacing={5}>
        {isLoading &&
          skeleton.map((ske) => (
            <GameCardTemplate key={ske}>
              <GamesCardSkeleton />
            </GameCardTemplate>
          ))}

        {data.map((game) => (
          <GameCardTemplate key={game.id}>
            <GamesCard eachGame={game} />
          </GameCardTemplate>
        ))}
      </SimpleGrid>
    </>
  );
};

export default GamesList;
