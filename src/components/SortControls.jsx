function SortControls({ sortBy, setSortBy }) {
  return (
    <div className="sort">
      <button
        className={`sort__button ${sortBy === "price" ? "sort__button--active" : ""}`}
        onClick={() => setSortBy("price")}
      >
        Sort by Price
      </button>
      <button
        className={`sort__button ${sortBy === "abv" ? "sort__button--active" : ""}`}
        onClick={() => setSortBy("abv")}
      >
        Sort by ABV
      </button>
      <button
        className={`sort__button ${sortBy === "none" ? "sort__button--active" : ""}`}
        onClick={() => setSortBy("none")}
      >
        Clear Sort
      </button>
    </div>
  );
}

export default SortControls;
