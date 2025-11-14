import { useState } from "react";
import { useSearchStore } from "../store/searchStore";

const Navbar = () => {
  const setSearchTerm = useSearchStore((state) => state.setSearchTerm);
  const [inputValue, setInputValue] = useState("");

  const handleSearch = () => {
    setSearchTerm(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full h-20 py-5">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-l from-blue-400 to-blue-800 w-10 h-10 text-white rounded-full flex items-center justify-center text-xl">
            S
          </div>
          <p className="text-blue-800 font-bold">Movie</p>
        </div>
        <div className="flex items-center gap-2 w-full pl-6">
          <input
            type="search"
            placeholder="Search for movies and more"
            className="p-1 px-3 rounded-md w-full focus:outline-none focus:border-blue-500 bg-white text-gray-600"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button 
            className="bg-gradient-to-l from-blue-400 to-blue-800 rounded-md text-white px-3 py-1 cursor-pointer"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
