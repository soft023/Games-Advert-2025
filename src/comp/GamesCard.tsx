import { Card, CardBody, Heading, Image } from "@chakra-ui/react";
import React from "react";
import { Gamex } from "../types/Games";

interface Props {
  eachGame: Gamex;
}

const GamesCard = ({ eachGame }: Props) => {
  return (
    <Card overflow="hidden  ">
      <Image src={eachGame.background_image} />
      <CardBody>
        <Heading size="lg">{eachGame.name}</Heading>
      </CardBody>
    </Card>
  );
};

export default GamesCard;
