function CategotyFilter({ categories, selectedType, setSelectedType }) {
  return (
    <div className="filter">
      {categories.map((type) => (
        <button
          key={type}
          className={`filter__button ${selectedType === type ? "filter__button--active" : ""}`}
          onClick={() => setSelectedType(type)}
        >
          Show {type}
        </button>
      ))}
    </div>
  );
}

export default CategotyFilter;
