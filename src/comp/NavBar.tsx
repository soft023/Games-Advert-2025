import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import ColorMode from "./ColorMode";
import SearchBar from "./SearchBar";

interface Props {
  onSearch: (txt: string | null) => void;
}

const NavBar = ({ onSearch }: Props) => {
  return (
    <HStack justify="space-between" padding="10px" align="center">
      <Image src={logo} boxSize="60px"></Image>
      <SearchBar onSearch={onSearch} />
      <ColorMode></ColorMode>
    </HStack>
  );
};

export default NavBar;
