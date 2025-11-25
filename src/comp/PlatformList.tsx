import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { PlatformFmt } from "../types/Games";
import useCustomHook from "../hooks/customhook";
import { BsChevronDown } from "react-icons/bs";
import { useState } from "react";

interface Props {
  onPlatformSelect: (plat: PlatformFmt) => void;
}

const PlatformList = ({ onPlatformSelect }: Props) => {
  const [btname, setBtname] = useState("Platforms");
  const { data, errorMsg } = useCustomHook<PlatformFmt>(
    "platforms/lists/parents"
  );
  if (errorMsg) return null;

  return (
    <Menu>
      <MenuButton as={Button} marginY="10px" rightIcon={<BsChevronDown />}>
        {btname}
      </MenuButton>
      <MenuList>
        {data.map((platx) => (
          <MenuItem
            key={platx.id}
            onClick={() => {
              onPlatformSelect(platx);
              setBtname(platx.name);
            }}
          >
            {platx.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default PlatformList;
