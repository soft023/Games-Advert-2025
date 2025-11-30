"use client";

import {
  useToast,
  Portal,
  Spinner,
  Stack,
  Box,
  Button,
} from "@chakra-ui/react";
import * as React from "react";

export const Toaster = () => {
  const toast = useToast();

  // Example: show a toast on mount
  React.useEffect(() => {
    toast({
      position: "bottom-right",
      duration: 5000,
      isClosable: true,
      render: (props) => (
        <Box
          p={4}
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="md"
          boxShadow="md"
          display="flex"
          alignItems="center"
          minWidth="250px"
        >
          {props.status === "loading" && <Spinner size="sm" mr={2} />}
          <Stack flex="1" spacing={0}>
            {props.title && <Box fontWeight="bold">{props.title}</Box>}
            {props.description && <Box>{props.description}</Box>}
          </Stack>
          {props.isClosable && (
            <Button size="sm" ml={2} onClick={props.onClose}>
              Close
            </Button>
          )}
        </Box>
      ),
    });
  }, [toast]);

  return (
    <Portal>
      <Box p={4} bg="blue.100" borderRadius="md">
        I am rendered in a portal
      </Box>
    </Portal>
  );
};
