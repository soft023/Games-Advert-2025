import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";
import { SortProps } from "../types/Games";

interface Props {
  onSortSelected: (sortType: SortProps) => void;
  selectedSort: SortProps | null;
}

const SortSelector = ({ onSortSelected, selectedSort }: Props) => {
  const sortOpt = [
    { label: "Relevance", value: "name" },
    { label: "Date added", value: "-released" },
    { label: "Name", value: "added" },
    { label: "Release date", value: "-created" },
    { label: "Popularity", value: "updated" },
    { label: "Average rating", value: "-metacritic" },
  ];

  return (
    <Menu>
      <MenuButton as={Button} margin="10px" rightIcon={<BsChevronDown />}>
        Sort by {selectedSort === null ? "" : selectedSort.label}
      </MenuButton>
      <MenuList>
        {sortOpt.map((srt, index) => (
          <MenuItem
            key={index}
            onClick={() => {
              onSortSelected(srt);
            }}
          >
            {srt.label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default SortSelector;
