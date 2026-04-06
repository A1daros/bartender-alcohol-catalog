import { useEffect, useState } from "react";
import "./App.css";
import AlcoholCard from "./components/AlcoholCard";

function App() {
  const [alcohols, setAlcohols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    <div className="App">
      <h1>Alcohol Catalog</h1>
      <div className="catalog">
        {alcohols.map((alcohol) => (
          <AlcoholCard key={alcohol.id} alcohol={alcohol} />
        ))}
      </div>
    </div>
  );
}

export default App;
