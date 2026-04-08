import { useEffect, useState } from "react";
import "./App.scss";
import AlcoholCard from "./components/AlcoholCard";
import CategotyFilter from "./components/CategoryFilter";

function App() {
  const [alcohols, setAlcohols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState("All");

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

  const filteredAlcohols =
    selectedType === "All"
      ? alcohols
      : alcohols.filter((alcohol) => alcohol.type === selectedType);
  const categories = ["All", "Whiskey", "Gin", "Rum", "Tequila"];

  return (
    <div className="app">
      <h1 className="app__title">Alcohol Catalog</h1>
      <CategotyFilter
        categories={categories}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
      <div className="app__catalog">
        {filteredAlcohols.map((alcohol) => (
          <AlcoholCard key={alcohol.id} alcohol={alcohol} />
        ))}
      </div>
    </div>
  );
}

export default App;
