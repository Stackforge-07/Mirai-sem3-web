function SearchBar({ search, setSearch }) {
  return (
    <div className="search-box">
      <label> Find a breed</label>
        <input
          type="text"
          placeholder="Try husky"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
     
    </div>
  );
}

export default SearchBar;