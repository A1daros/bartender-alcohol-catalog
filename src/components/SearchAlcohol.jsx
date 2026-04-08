function SearchAlcohol({ query, setQuery }) {
  return (
    <div className="search">
      <input
        type="text"
        placeholder="Write a title"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchAlcohol;
