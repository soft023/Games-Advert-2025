import {
  Card,
  CardBody,
  Heading,
  HStack,
  Image,
  ImageProps,
} from "@chakra-ui/react";
import { Gamex } from "../types/Games";
import Platforms from "./Platforms";
import MetaCritics from "./MetaCritics";
import { imageCropper } from "../utilities/helper";
import placeholder from "../assets/no-image-placeholder-6f3882e0.webp";
import bull from "../assets/bulls-eye.webp";
import thumb from "../assets/thumbs-up.webp";
import meh from "../assets/meh.webp";
interface Props {
  eachGame: Gamex;
}

const GamesCard = ({ eachGame }: Props) => {
  const emojiSrc: { [key: number]: ImageProps } = {
    3: { src: meh, alt: "Meh", boxSize: "5px" },
    4: { src: thumb, alt: "Thumbup", boxSize: "25px" },
    5: { src: bull, alt: "Bull", boxSize: "27px" },
  };

  return (
    <Card>
      <Image
        src={
          eachGame.background_image == null
            ? placeholder
            : imageCropper(eachGame.background_image)
        }
      />
      <CardBody>
        <HStack justifyContent="space-between" marginBottom="10px">
          <Platforms
            plat={eachGame.parent_platforms.map(({ platform }) => platform)}
          />
          <MetaCritics score={eachGame.metacritic} />
        </HStack>
        <Heading size="md" marginBottom="10px">
          {eachGame.name}
        </Heading>
        <Image {...emojiSrc[eachGame.rating_top]} />
      </CardBody>
    </Card>
  );
};

export default GamesCard;
