import { useCallback, useState } from "react";

function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const addFavorite = useCallback((alcohol) => {
    setFavorites((prev) => [...prev, alcohol]);
  }, []);

  const removeFavorite = useCallback((alcoholId) => {
    setFavorites((prev) => prev.filter((alcohol) => alcohol.id !== alcoholId));
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
  };
}

export default useFavorites;
