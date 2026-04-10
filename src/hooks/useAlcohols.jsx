import { useMemo } from "react";

function useAlcohols(alcohols, selectedType, sortBy, query) {
  return useMemo(() => {
    const filteredAlcohols =
      selectedType === "All"
        ? alcohols
        : alcohols.filter((alcohol) => alcohol.type === selectedType);
    const searchedAlcohols = filteredAlcohols.filter((alcohol) =>
      alcohol.name.toLowerCase().includes(query.toLowerCase()),
    );

    const sortedAlcohols = [...searchedAlcohols].sort((a, b) => {
      if (sortBy === "price") {
        return a.price - b.price;
      }

      if (sortBy === "abv") {
        return a.abv - b.abv;
      }
      return 0;
    });
    return sortedAlcohols;
  }, [alcohols, selectedType, sortBy, query]);
}

export default useAlcohols;
