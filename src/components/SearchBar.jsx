import React from "react";

function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search events by title..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;