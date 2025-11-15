import { Card, CardBody, Heading, Image, Text } from "@chakra-ui/react";
import React from "react";
import { Gamex } from "../types/Games";
import Platforms from "./Platforms";

interface Props {
  eachGame: Gamex;
}

const GamesCard = ({ eachGame }: Props) => {
  return (
    <Card borderRadius={10} overflow="hidden  ">
      <Image src={eachGame.background_image} />
      <CardBody>
        <Heading size="lg">{eachGame.name}</Heading>
        <Platforms
          plat={eachGame.parent_platforms.map(({ platform }) => platform)}
        />
      </CardBody>
    </Card>
  );
};

export default GamesCard;
