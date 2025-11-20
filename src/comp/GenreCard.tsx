import { HStack, List, ListItem, Image, Text } from "@chakra-ui/react";
import { imageCropper } from "../utilities/helper";
import { Genrex } from "../types/Games";

interface Props {
  eachGenre: Genrex;
}

const GenreCard = ({ eachGenre }: Props) => {
  return (
    <ListItem paddingY={2}>
      <HStack>
        <Image
          src={imageCropper(eachGenre.image_background)}
          borderRadius={7}
          boxSize="35px"
        />
        <Text fontSize="md">{eachGenre.name}</Text>
      </HStack>
    </ListItem>
  );
};

export default GenreCard;
