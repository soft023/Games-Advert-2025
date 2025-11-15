import { Badge } from "@chakra-ui/react";

interface Meta {
  score: number;
}

const MetaCritics = ({ score }: Meta) => {
  let color = score > 90 ? "green" : "red";
  return (
    <>
      <Badge
        fontSize="14px"
        paddingX={2}
        borderRadius="4px"
        colorScheme={color}
      >
        {score}
      </Badge>
    </>
  );
};

export default MetaCritics;
