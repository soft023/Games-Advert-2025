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
  selectedGenre: Genrex | null;
}

const GenreCard = ({ eachGenre, onSelected, selectedGenre }: Props) => {
  return (
    <ListItem paddingY={2}>
      <HStack>
        <Image
          src={imageCropper(eachGenre.image_background)}
          borderRadius={7}
          boxSize="32px"
          objectFit="cover"
        />
        <Button
          fontSize={selectedGenre?.id === eachGenre.id ? "lg" : "md"}
          fontWeight={
            selectedGenre?.id === eachGenre.id ? "semibold" : "normal"
          }
          variant="link"
          whiteSpace="normal"
          textAlign="left"
          onClick={() => onSelected(eachGenre)}
        >
          {eachGenre.name}
        </Button>
      </HStack>
    </ListItem>
  );
};

export default GenreCard;
