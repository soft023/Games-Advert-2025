import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import { PlatformFmt } from "../types/Games";
import { HStack, Icon } from "@chakra-ui/react";
import { IconType } from "react-icons";

interface Props {
  plat: PlatformFmt[];
}

// let platformIcon = {
//   playstation: "fa",
// };
const Platforms = ({ plat }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    playstation: FaPlaystation,
    pc: FaWindows,
    xbox: FaXbox,
    nintendo: SiNintendo,
    mac: FaApple,
    andriod: FaAndroid,
    linus: FaLinux,
    ios: MdPhoneIphone,
    web: BsGlobe,
  };
  return (
    <HStack marginY={1}>
      {plat.map((platform, index) => (
        <Icon key={index} as={iconMap[platform.slug]} color="gray.500" />
      ))}
    </HStack>
  );
};

export default Platforms;
