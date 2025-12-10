const SearchBar = ({ search, setSearch }) => (
  <div className="search-container">
    <div className="search-icon"></div>
    <input
      className="search-input"
      type="text"
      placeholder="Search shows..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
);

export default SearchBar;