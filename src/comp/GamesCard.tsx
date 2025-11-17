import { Card, CardBody, Heading, HStack, Image, Text } from "@chakra-ui/react";
import React from "react";
import { Gamex } from "../types/Games";
import Platforms from "./Platforms";
import MetaCritics from "./MetaCritics";
import { imageCropper } from "../utilities/helper";

interface Props {
  eachGame: Gamex;
}

const GamesCard = ({ eachGame }: Props) => {
  return (
    <Card borderRadius={10} overflow="hidden  ">
      <Image src={imageCropper(eachGame.background_image)} />
      <CardBody>
        <Heading size="lg">{eachGame.name}</Heading>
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
