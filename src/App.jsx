import { useEffect, useState } from "react";
import useAlcohols from "./hooks/useAlcohols";
import "./App.scss";
import AlcoholCard from "./components/AlcoholCard";
import CategotyFilter from "./components/CategoryFilter";
import SortControls from "./components/SortControls";
import SearchAlcohol from "./components/SearchAlcohol";
import AnalyticsPanel from "./components/AnalyticsPanel";
import Modal from "./components/Modal";
import useAnalytics from "./hooks/useAnalytics";
import useModal from "./hooks/useModal";
import useFavorites from "./hooks/useFavorites";

function App() {
  const [alcohols, setAlcohols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [query, setQuery] = useState("");

  const categories = ["All", "Whiskey", "Gin", "Rum", "Tequila"];
  const sortedAlcohols = useAlcohols(alcohols, selectedType, sortBy, query);
  const { sumPrice, sumAbv } = useAnalytics(sortedAlcohols);
  const { selectedAlcohol, openModal, closeModal } = useModal();
  const { favorites, addFavorite, removeFavorite } = useFavorites();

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
            onClick={() => openModal(alcohol)}
            onToggleFavorite={() =>
              favorites.some((fav) => fav.id === alcohol.id)
                ? removeFavorite(alcohol.id)
                : addFavorite(alcohol)
            }
            isFavorite={favorites.some((fav) => fav.id === alcohol.id)}
          />
        ))}
      </div>
      <Modal alcohol={selectedAlcohol} onClose={closeModal} />
    </div>
  );
}

export default App;
