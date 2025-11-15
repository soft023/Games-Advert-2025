import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import ColorMode from "./ColorMode";

const NavBar = () => {
  return (
    <HStack justify="space-between" padding="10px" align="center">
      <Image src={logo} boxSize="60px"></Image>
      <ColorMode></ColorMode>
    </HStack>
  );
};

export default NavBar;
