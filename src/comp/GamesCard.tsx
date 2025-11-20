import { Card, CardBody, Heading, HStack, Image } from "@chakra-ui/react";
import { Gamex } from "../types/Games";
import Platforms from "./Platforms";
import MetaCritics from "./MetaCritics";
import { imageCropper } from "../utilities/helper";

interface Props {
  eachGame: Gamex;
}

const GamesCard = ({ eachGame }: Props) => {
  return (
    <Card>
      <Image src={imageCropper(eachGame.background_image)} />
      <CardBody>
        <Heading size="md">{eachGame.name}</Heading>
        <HStack justifyContent="space-between">
          <Platforms
            plat={eachGame.parent_platforms.map(({ platform }) => platform)}
          />
          <MetaCritics score={eachGame.metacritic} />
        </HStack>
      </CardBody>
    </Card>
  );
};

export default GamesCard;
