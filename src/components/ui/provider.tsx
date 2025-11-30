"use client";

import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { ColorModeProvider } from "./color-mode";

// Optional: customize Chakra theme
const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
});

export function Provider(props: any) {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  );
}
