import { HStack, Text, Switch } from "@chakra-ui/react";
import { useColorMode } from "@chakra-ui/react";

const ColorMode = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <HStack>
      <Switch colorScheme="red" onChange={toggleColorMode} size="lg"></Switch>
      <Text fontWeight="600" whiteSpace="nowrap">
        {colorMode === "dark" ? "Dark Mode" : "Light Mode"}
      </Text>
    </HStack>
  );
};

export default ColorMode;
