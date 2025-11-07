import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import ColorMode from "./ColorMode";

const NavBar = () => {
  return (
    <HStack justify="space-between" padding="15px" align="center">
      <Image src={logo} boxSize="80px"></Image>
      <ColorMode></ColorMode>
    </HStack>
  );
};

export default NavBar;
