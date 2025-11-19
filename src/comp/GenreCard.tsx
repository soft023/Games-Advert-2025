import { HStack, List, ListItem, Image, Text } from "@chakra-ui/react";
import { imageCropper } from "../utilities/helper";
import { Genrex } from "../types/Games";

interface Props {
  eachGenre: Genrex;
}

const GenreCard = ({ eachGenre }: Props) => {
  return (
    <ListItem>
      <HStack>
        <Image
          src={imageCropper(eachGenre.image_background)}
          borderRadius={8}
          boxSize="20px"
        />
        <Text>{eachGenre.name}</Text>
      </HStack>
    </ListItem>
  );
};

export default GenreCard;
