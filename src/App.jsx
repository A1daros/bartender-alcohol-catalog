import { useCallback, useEffect, useState } from "react";
import useAlcohols from "./hooks/useAlcohols";
import "./App.scss";
import AlcoholCard from "./components/AlcoholCard";
import CategotyFilter from "./components/CategoryFilter";
import SortControls from "./components/SortControls";
import SearchAlcohol from "./components/SearchAlcohol";
import AnalyticsPanel from "./components/AnalyticsPanel";
import Modal from "./components/Modal";

function App() {
  const [alcohols, setAlcohols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [query, setQuery] = useState("");
  const [selectedAlcohol, setSelectedAlcohol] = useState(null);

  const categories = ["All", "Whiskey", "Gin", "Rum", "Tequila"];
  const sortedAlcohols = useAlcohols(alcohols, selectedType, sortBy, query);
  const handleSelectAlcohol = useCallback(
    (alcohol) => {
      setSelectedAlcohol(alcohol);
    },
    [setSelectedAlcohol],
  );
  const handleCloseModal = useCallback(() => {
    setSelectedAlcohol(null);
  }, [setSelectedAlcohol]);

  useEffect(() => {
    fetch("/data/alcohol.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setAlcohols(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  const sumPrice = sortedAlcohols.reduce(
    (total, alcohol) => total + alcohol.price,
    0,
  );
  const sumAbv = sortedAlcohols.reduce(
    (total, alcohol) => total + alcohol.abv,
    0,
  );
  return (
    <div className="app">
      <h1 className="app__title">Alcohol Catalog</h1>
      <CategotyFilter
        categories={categories}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
      <SortControls sortBy={sortBy} setSortBy={setSortBy} />
      <SearchAlcohol query={query} setQuery={setQuery} />
      <AnalyticsPanel
        sortedAlcohols={sortedAlcohols}
        sumPrice={sumPrice}
        sumAbv={sumAbv}
      />
      <div className="app__catalog">
        {sortedAlcohols.map((alcohol) => (
          <AlcoholCard
            key={alcohol.id}
            alcohol={alcohol}
            onClick={() => handleSelectAlcohol(alcohol)}
          />
        ))}
      </div>
      <Modal alcohol={selectedAlcohol} onClose={() => handleCloseModal(null)} />
    </div>
  );
}

export default App;
