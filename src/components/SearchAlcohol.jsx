function SearchAlcohol({ query, setQuery }) {
  return (
    <div className="search">
      <input
        type="text"
        placeholder="Wirte a title"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchAlcohol;
