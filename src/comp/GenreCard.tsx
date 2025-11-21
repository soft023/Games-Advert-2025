import {
  HStack,
  List,
  ListItem,
  Image,
  Text,
  Button,
  Link,
} from "@chakra-ui/react";
import { imageCropper } from "../utilities/helper";
import { Genrex } from "../types/Games";

interface Props {
  eachGenre: Genrex;
  onSelected: (genre: Genrex) => void;
}

const GenreCard = ({ eachGenre, onSelected }: Props) => {
  return (
    <ListItem paddingY={2}>
      <HStack>
        <Image
          src={imageCropper(eachGenre.image_background)}
          borderRadius={7}
          boxSize="35px"
        />
        <Button
          fontSize="md"
          variant="link"
          onClick={() => onSelected(eachGenre)}
        >
          {eachGenre.name}
        </Button>
      </HStack>
    </ListItem>
  );
};

export default GenreCard;
