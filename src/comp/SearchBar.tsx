import { Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { useRef } from "react";
import { BsSearch } from "react-icons/bs";

interface Props {
  onSearch: (txt: string) => void;
}

const SearchBar = ({ onSearch }: Props) => {
  const searchRef = useRef<HTMLInputElement>(null);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = searchRef.current?.value || ""; // get input value
    console.log(value);

    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      <InputGroup>
        <InputLeftElement pointerEvents="none">
          <BsSearch />
        </InputLeftElement>
        <Input ref={searchRef} placeholder="Search Games " borderRadius={20} />
      </InputGroup>
    </form>
  );
};

export default SearchBar;
